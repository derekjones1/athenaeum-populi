#!/usr/bin/env python3
"""Parent-prep extraction for an OpenStax Calculus chapter run.

The Calculus analog of tools/source/chemistry-prep.py, used at step 1
("Prep") of docs/briefs/calculus/run.md: it lets the parent scan a chapter
for element classes and answer shapes the book playbook
(docs/subjects/calculus.md) does not cover, and find the PDF page ranges,
from compact tables instead of reading whole exercise sets.

Paths are resolved from the repo root, so the tool runs from any directory.
The bundle defaults to `sources/openstax/osbooks-calculus-bundle`; override
it with the CALC_BUNDLE environment variable. PDFs are read from
`sources/Math/calculus-volume-<V>_-_WEB.pdf` (override the directory with
CALC_PDF_DIR). Standard library only, plus poppler's `pdftotext` and
`pdftoppm` for `pages`. MathML is rendered by tools/source/cnxml-preview.py's
converter (imported, with `\\lim_{…}` and function names added on top).

Subcommands (all read-only except `pages --out`, which writes PNGs):

  inventory <volume> <chapter>
      The chapter's modules in collection order; for each section module ONE
      summary line: objectives, `##` sections, examples, checkpoints, every
      note class with its count, class-less notes by title, figures, tables,
      equations, glossary entries, section exercises keyed/total, review
      exercises keyed/total (never mixed into the section's counts). Any note
      class, section class, class-less note title, or CNXML element kind that
      the table "The CNXML, element by element" in docs/subjects/calculus.md
      does not name is flagged UNMAPPED (the classes are read from that table
      at run time; `key-concepts`/`key-equations` are the end matter the
      paragraph after the table names). Checkpoint, example, and exercise
      numbers are the printed ones (continuous through the chapter).

  shapes <moduleId> [--volume <V>]
      For each checkpoint and each instruction group of the section exercises
      (and, in the chapter's last module, the review exercises, reported
      apart): the instruction on one line, then one line per KEYED item —
      printed number, lettered-part count, the solution's SHAPE CLASS, and the
      solution text truncated to ~110 characters (a worked chain is classed by
      its final value, shown after `=>`). Unkeyed exercises are only counted.
      Shape classes: integer, decimal, fraction, radical, pi-or-log-exact,
      infinite, dne, interval, equation (x=…, k=…), inequality (δ≤0.25),
      expression, lettered (each part classed), true-false, prose, proof
      (begins "Let", or prose under a prove/show group), figure-only,
      answers-vary, number-with-unit, other. Closes with a tally per class, a WATCH list
      (instructions and problems holding "if possible", "does not exist",
      "set up but do not evaluate", "do not evaluate", "prove", "show that",
      "explain", "justify", "sketch", "draw", "answers may vary", "general
      antiderivative", "preceding exercise", "previous exercise", "[T]", with
      the numbers each governs), and the keyed exercises that refer to an
      unkeyed preceding/previous exercise. The chapter and numbering come from
      the collection; a module shared by two volumes is read in the lowest
      volume unless --volume is given.

  pages <volume> <chapter> [--out <dir>]
      Each section's PDF index range from `pdftotext -layout` (a section runs
      from the page its numbered title and Learning Objectives appear on to
      the next section's first page, both inclusive; the last section runs to
      the page before "Chapter Review"), the chapter introduction and review
      pages, and the chapter's answer-key pages with the headings each holds
      (Checkpoint, Section N.M Exercises, Review Exercises). With --out, renders
      them with `pdftoppm -r 110 -png` to <dir>/p-NNN.png (sections),
      <dir>/r-NNN.png (the chapter review, where the Chapter Review Exercises
      a Knowledge Check draws on are printed) and <dir>/ak-NNN.png (the answer
      key and the page after its last heading; NNN = PDF index).

  run-facts <volume> <chapter>
      The section rows for docs/briefs/calculus/run-facts-template.md
      (section and title, module id, page file `NN-slug/MM-slug.md` — an
      existing chapter folder or page file is reused — and the PDF range from
      `pages`), then each section's openstax.org URL slug `N-M-slug`.

The output is a reading aid for the parent, never the authority: the pinned
CNXML is the text, and the shape classes are heuristics to rule from, not
rulings.
"""
import collections
import glob
import html
import importlib.util
import os
import re
import shutil
import subprocess
import sys
import unicodedata
import xml.etree.ElementTree as ET

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DEFAULT_BUNDLE = os.path.join(REPO_ROOT, "sources", "openstax", "osbooks-calculus-bundle")
BUNDLE = os.environ.get("CALC_BUNDLE", DEFAULT_BUNDLE)
PDF_DIR = os.environ.get("CALC_PDF_DIR", os.path.join(REPO_ROOT, "sources", "Math"))
PLAYBOOK = os.path.join(REPO_ROOT, "docs", "subjects", "calculus.md")
CONTENT = os.path.join(REPO_ROOT, "content", "math")

C = "{http://cnx.rice.edu/cnxml}"
M = "{http://www.w3.org/1998/Math/MathML}"
MD = "{http://cnx.rice.edu/mdml}"
MATH_OPEN, MATH_CLOSE = "\x01", "\x02"
TRUNCATE = 110


class PrepError(Exception):
    """A clean, user-facing failure (missing module, missing tool, bad id)."""


# ---------------------------------------------------------------- MathML

def _load_preview():
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cnxml-preview.py")
    spec = importlib.util.spec_from_file_location("cnxml_preview", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


PREVIEW = _load_preview()
_PREVIEW_MML = PREVIEW.mml
FUNCTIONS = {"lim", "sin", "cos", "tan", "sec", "csc", "cot", "ln", "log", "exp", "arcsin", "arccos",
             "arctan", "sinh", "cosh", "tanh", "max", "min"}


def _mml(element):
    """cnxml-preview's converter with munder (\\lim_{…}) and function names;
    installed as the module's `mml`, so its own recursion comes through here."""
    tag = element.tag.replace(M, "")
    kids = list(element)
    if tag == "munder" and len(kids) >= 2:
        base = _mml(kids[0]).strip()
        under = _mml(kids[1])
        if base in (r"\lim", "lim"):
            return r"\lim_{" + under + "}"
        return r"\underset{" + under + "}{" + base + "}"
    if tag == "mtext":
        text = (element.text or "").strip()
        if text in FUNCTIONS:
            return "\\" + text + " "
        return r"\text{" + text + "}" if text else ""
    if tag == "mo" and (element.text or "").strip() in ("∪", "∩", "∅", "δ", "ε"):
        return {"∪": r"\cup ", "∩": r"\cap ", "∅": r"\varnothing "}.get(element.text.strip(), element.text.strip())
    return _PREVIEW_MML(element)


PREVIEW.mml = _mml


def tex(math_element):
    out = _mml(math_element)
    out = out.replace(r"\tfrac", r"\frac").replace("−", "-")
    # \text{/}, \text{+}, \text{,…}: punctuation set as text is punctuation.
    out = re.sub(r"\\text\{([^A-Za-z0-9{}]*)\}", r"\1", out)
    return re.sub(r"\s+", " ", out).strip()


# ---------------------------------------------------------------- CNXML text

def local(tag):
    return re.sub(r"\{[^}]*\}", "", tag)


def marked_text(element, skip=()):
    """Element -> one line; math wrapped in MATH_OPEN/MATH_CLOSE markers,
    media as [IMG], a lower-alpha list as `a. … b. …`."""
    parts = []

    def walk(node):
        name = local(node.tag)
        if node.tag.startswith(M):
            parts.append(MATH_OPEN + tex(node) + MATH_CLOSE)
            return
        if name in skip:
            return
        if name == "media":
            parts.append(" [IMG] ")
            return
        if name == "link" and not (node.text or "").strip() and len(node) == 0:
            parts.append(" [link] ")
            return
        if name in ("footnote", "label"):
            return
        if name == "list":
            lettered = node.get("number-style") == "lower-alpha"
            items = [kid for kid in node if local(kid.tag) == "item"]
            parts.append((node.text or "") if not items else " ")
            for index, item in enumerate(items):
                parts.append(f" {chr(97 + index)}. " if lettered else " • ")
                walk_children(item)
            return
        if name in ("para", "title", "newline", "item", "row", "entry"):
            parts.append(" ")
        walk_children(node)
        if name in ("para", "entry"):
            parts.append(" ")

    def walk_children(node):
        parts.append(node.text or "")
        for kid in node:
            walk(kid)
            parts.append(kid.tail or "")

    walk_children(element)
    text = html.unescape("".join(parts)).replace("−", "-")
    return re.sub(r"\s+", " ", text).strip()


def plain(marked):
    return marked.replace(MATH_OPEN, "").replace(MATH_CLOSE, "")


def prose_only(marked):
    return re.sub(MATH_OPEN + ".*?" + MATH_CLOSE, " ", marked, flags=re.S)


def truncate(text, width=TRUNCATE):
    return text if len(text) <= width else text[: width - 1] + "…"


# ---------------------------------------------------------------- collections

def collection_path(bundle, volume):
    return os.path.join(bundle, "collections", f"calculus-volume-{volume}.collection.xml")


def chapters(bundle, volume):
    """[(chapter number, title, [module ids])] in collection order."""
    path = collection_path(bundle, volume)
    if not os.path.exists(path):
        raise PrepError(f"no collection for Volume {volume}: {path} does not exist")
    root = ET.parse(path).getroot()
    col = "{http://cnx.rice.edu/collxml}"
    content = root.find(col + "content")
    out = []
    for sub in content.findall(col + "subcollection"):
        title = (sub.find(MD + "title").text or "").strip()
        modules = [module.get("document") for module in sub.iter(col + "module")]
        out.append((len(out) + 1, title, modules))
    return out


def chapter(bundle, volume, number):
    for entry in chapters(bundle, volume):
        if entry[0] == number:
            return entry
    raise PrepError(f"Volume {volume} has no Chapter {number}")


def locate(bundle, module_id, volume=None):
    """(volume, chapter number, chapter title, modules) holding module_id."""
    volumes = [volume] if volume else [1, 2, 3]
    for vol in volumes:
        if not os.path.exists(collection_path(bundle, vol)):
            continue
        for number, title, modules in chapters(bundle, vol):
            if module_id in modules:
                return vol, number, title, modules
    raise PrepError(f"module {module_id} is in no chapter of Volume(s) {', '.join(map(str, volumes))}")


def load(bundle, module_id):
    path = os.path.join(bundle, "modules", module_id, "index.cnxml")
    if not os.path.exists(path):
        raise PrepError(f"module {module_id} is not checked out ({path} is missing); "
                        "the checkout holds only the modules the pinned volumes' collections name")
    try:
        return ET.parse(path).getroot()
    except ET.ParseError as error:
        raise PrepError(f"module {module_id} does not parse: {error}")


def require(bundle, modules):
    """Fail before printing anything when a chapter module is not checked out."""
    for module_id in modules:
        if not os.path.exists(os.path.join(bundle, "modules", module_id, "index.cnxml")):
            load(bundle, module_id)


def module_title(root):
    node = root.find(C + "title")
    return marked_text(node) if node is not None else "?"


# ---------------------------------------------------------------- module facts

def exercise_sets(root):
    """{'section': [section elements], 'review': [...]} by class."""
    out = {"section": [], "review": []}
    for section in root.iter(C + "section"):
        cls = section.get("class")
        if cls == "section-exercises":
            out["section"].append(section)
        elif cls == "review-exercises":
            out["review"].append(section)
    return out


def checkpoints(root):
    return [note for note in root.iter(C + "note") if note.get("class") == "checkpoint"]


def examples(root):
    return list(root.iter(C + "example"))


def is_keyed(exercise):
    return exercise.find(C + "solution") is not None


def set_exercises(sections):
    return [exercise for section in sections for exercise in section.iter(C + "exercise")]


def numbering(bundle, modules, upto):
    """Printed-number offsets before module `upto`: checkpoints, examples,
    exercises (section and review sets share one count)."""
    offsets = collections.Counter()
    for module_id in modules:
        if module_id == upto:
            break
        root = load(bundle, module_id)
        offsets["checkpoint"] += len(checkpoints(root))
        offsets["example"] += len(examples(root))
        sets = exercise_sets(root)
        offsets["exercise"] += len(set_exercises(sets["section"])) + len(set_exercises(sets["review"]))
    return offsets


# ---------------------------------------------------------------- the playbook table

def playbook_mapping(path=PLAYBOOK):
    """Read the classes the table "The CNXML, element by element" names."""
    if not os.path.exists(path):
        raise PrepError(f"the book playbook is missing: {path}")
    text = open(path, encoding="utf-8").read()
    match = re.search(r"## The CNXML, element by element\n(.*?)\n## ", text, flags=re.S)
    if not match:
        raise PrepError("docs/subjects/calculus.md has no section 'The CNXML, element by element'")
    block = match.group(1)
    table = "\n".join(line for line in block.splitlines() if line.startswith("|"))
    after = "\n".join(line for line in block.splitlines() if not line.startswith("|"))
    mapping = dict(
        note=set(re.findall(r'note class="([^"]+)"', table)),
        section=set(re.findall(r'section class="([^"]+)"', table)),
        note_titles=set(re.findall(r'`<note>` titled "([^"]+)"', table)),
        elements=set(re.findall(r"`<([a-z:]+)>", table)),
    )
    # The end matter the paragraph after the table names.
    if "## Key concepts" in after:
        mapping["section"].add("key-concepts")
    if "## Key equations" in after:
        mapping["section"].add("key-equations")
    if "<glossary>" in after:
        mapping["elements"].add("glossary")
    return mapping


# Structural CNXML kinds every module carries; any other element kind the
# playbook table does not name is UNMAPPED.
STRUCTURAL = {
    "document", "title", "metadata", "content", "para", "emphasis", "term", "link", "list", "item",
    "exercise", "problem", "solution", "commentary", "media", "image", "caption", "newline", "sub", "sup",
    "label", "equation", "glossary", "definition", "meaning", "tgroup", "colspec", "thead", "tbody", "row",
    "entry", "footnote", "space",
}


# ---------------------------------------------------------------- inventory

def inventory(bundle, volume, number):
    mapping = playbook_mapping()
    chapter_number, chapter_title, modules = chapter(bundle, volume, number)
    require(bundle, modules)
    print(f"Calculus Volume {volume}, Chapter {chapter_number}: {chapter_title} — modules {' '.join(modules)}")
    print(f"mapped (docs/subjects/calculus.md): note {sorted(mapping['note'])}; section {sorted(mapping['section'])}; "
          f"class-less note titles {sorted(mapping['note_titles'])}")
    counts = collections.Counter()
    for index, module_id in enumerate(modules):
        root = load(bundle, module_id)
        title = module_title(root)
        if index == 0:
            print(f"{chapter_number}.0 {module_id} {title} (chapter introduction)")
            continue
        content = root.find(C + "content")
        abstract = root.find(f"{C}metadata/{MD}abstract")
        objectives = len(abstract.findall(f".//{C}item")) if abstract is not None else 0
        plain_sections = [s for s in content.iter(C + "section") if not s.get("class")]
        exs = examples(root)
        cps = checkpoints(root)
        note_classes = collections.Counter(n.get("class") for n in root.iter(C + "note") if n.get("class"))
        titled = collections.Counter()
        for note in root.iter(C + "note"):
            if not note.get("class"):
                head = note.find(C + "title")
                titled[(marked_text(head) if head is not None else "(untitled)").split(":")[0]] += 1
        sets = exercise_sets(root)
        section_ex = set_exercises(sets["section"])
        review_ex = set_exercises(sets["review"])
        section_classes = collections.Counter(s.get("class") for s in root.iter(C + "section") if s.get("class"))
        kinds = {local(e.tag) for e in content.iter() if not e.tag.startswith(M)}
        unmapped = [f'note class="{c}"' for c in note_classes if c not in mapping["note"]]
        unmapped += [f'section class="{c}"' for c in section_classes if c not in mapping["section"]]
        unmapped += [f'note titled "{t}"' for t in titled if t not in mapping["note_titles"]]
        unmapped += [f"<{k}>" for k in sorted(kinds) if k not in STRUCTURAL and k not in mapping["elements"]
                     and k not in ("note", "section")]
        cp_first = counts["checkpoint"] + 1
        ex_first = counts["example"] + 1
        sx_first = counts["exercise"] + 1
        counts["checkpoint"] += len(cps)
        counts["example"] += len(exs)
        counts["exercise"] += len(section_ex)
        rx_first = counts["exercise"] + 1
        counts["exercise"] += len(review_ex)

        def span(first, total):
            return f"{first}–{first + total - 1}" if total else "none"

        line = (
            f"{chapter_number}.{index} {module_id} {title}: obj {objectives} | ## {len(plain_sections)} | "
            f"examples {len(exs)} ({chapter_number}.{span(ex_first, len(exs))}) | "
            f"checkpoints {len(cps)} ({chapter_number}.{span(cp_first, len(cps))}) | "
            f"notes {dict(sorted(note_classes.items()))} | class-less notes {dict(titled)} | "
            f"fig {len(list(content.iter(C + 'figure')))} tbl {len(list(content.iter(C + 'table')))} "
            f"eq {len(list(content.iter(C + 'equation')))} | gloss {len(list(root.iter(C + 'definition')))} | "
            f"section ex {sum(map(is_keyed, section_ex))}/{len(section_ex)} ({span(sx_first, len(section_ex))})"
        )
        if review_ex:
            line += f" | review ex {sum(map(is_keyed, review_ex))}/{len(review_ex)} ({span(rx_first, len(review_ex))})"
        if unmapped:
            line += " | UNMAPPED " + ", ".join(unmapped)
        print(line)


# ---------------------------------------------------------------- shapes

def value_class(value):
    """Class one value (a final result or a lettered part's text)."""
    v = re.sub(r"\\(?:begin|end)\{array\}(?:\{[a-z]*\})?|\\\\", " ", value)
    v = v.strip().rstrip(".,;:").strip()
    v = re.sub(r"^(?:≈|\\approx)\s*", "", v)
    compact = re.sub(r"\s+|\\[,;!]|\\text\{\s*\}", "", v)
    if not compact:
        return "other"
    if re.fullmatch(r"[+-]?(?:\+?\\infty|∞)", compact) or re.fullmatch(r"\+?\\infty|\+∞", compact):
        return "infinite"
    if re.fullmatch(r"[+-]?\d{1,3}(?:,\d{3})+|[+-]?\d+", compact):
        return "integer"
    if re.fullmatch(r"[+-]?(?:\d{1,3}(?:,\d{3})+|\d*)\.\d+(?:\.\.\.|…)?", compact):
        return "decimal"
    if re.fullmatch(r"[+-]?(?:\\frac\{[+-]?\d+\}\{\d+\}|\d+/\d+)", compact):
        return "fraction"
    if re.fullmatch(r"[\[(][^,\[\]()]*,[^,\[\]()]*[\])](?:(?:∪|\\cup)[\[(][^,]*,[^\])]*[\])])*", compact):
        return "interval"
    unit = re.fullmatch(r"[+-]?(\$?)\d[\d.,]*(\s*)(?:\\text\{([^}]*)\}|((?:[A-Za-z]{2,}[A-Za-z/²³\d]*|[A-Za-z]/[A-Za-z/²³\d]+"
                        r"|[A-Za-z]|°|%)(?=$|\s|[.,;()])))?(.*)", v)
    if unit:
        dollar, space, text_unit, word, rest = unit.groups()
        if dollar and not word and not text_unit:
            return "number-with-unit"
        if text_unit and text_unit.strip():
            return "number-with-unit"
        if word and not re.match(r"(?:" + "|".join(sorted(FUNCTIONS, key=len, reverse=True)) + r")\b", word):
            if len(word) > 1 or space or word in "°%":
                return "number-with-unit"
    if re.fullmatch(r"\\?[A-Za-zα-ωθ]+(?:_\{?\w+\}?)?(?:<|>|≤|≥|\\le|\\ge|\\lt|\\gt)[^<>=]+", compact):
        return "inequality"
    # Letters left once commands and constants are removed are variables.
    # (From the spaced value: compact "\cos x" would read as one command.)
    stripped = re.sub(r"\\(?:text|mathrm)\{[^}]*\}", " ", v)
    has_pi = bool(re.search(r"\\pi|π", stripped))
    has_log = bool(re.search(r"\\(?:ln|log|exp)|\be\b|(?<![A-Za-z\\])e(?![A-Za-z])", stripped))
    has_trig = bool(re.search(r"\\(?:sin|cos|tan|sec|csc|cot|arc\w+)", stripped))
    letters = re.sub(r"\\[A-Za-z]+", " ", stripped)
    letters = re.sub(r"(?<![A-Za-z])e(?![A-Za-z])", " ", letters)
    variables = re.findall(r"[A-Za-zα-ωΑ-Ω]", letters.replace("π", ""))
    if variables:
        return "expression"
    if has_pi or has_log or has_trig:
        return "pi-or-log-exact"
    if re.search(r"\\sqrt", stripped):
        return "radical"
    if re.fullmatch(r"[\d+\-*/().^{}\\a-z]+", compact) and re.search(r"\d", compact):
        return "other"
    return "other"


def split_top(text, sep="="):
    """Split at `sep` outside braces/brackets/parentheses."""
    depth, out, start = 0, [], 0
    for i, ch in enumerate(text):
        if ch in "{([":
            depth += 1
        elif ch in "})]":
            depth -= 1
        elif ch == sep and depth == 0:
            out.append(text[start:i])
            start = i + 1
    out.append(text[start:])
    return out


def lettered_parts(marked):
    """[(letter, text)] when the text runs a., b., … in order, else []."""
    text = marked.strip()
    if not re.match(r"\(?a[.)]\s", text):
        return []
    positions, cursor = [0], 0
    for letter in "bcdefgh":
        match = re.compile(r"(?:(?<=[\s;,.])|(?<=" + MATH_CLOSE + r"))\(?" + letter + r"[.)]\s").search(text, cursor + 2)
        if not match:
            break
        positions.append(match.start())
        cursor = match.start()
    if len(positions) < 2:
        return []
    positions.append(len(text))
    parts = []
    for i in range(len(positions) - 1):
        chunk = text[positions[i]:positions[i + 1]].strip().rstrip(";,").strip()
        chunk = re.sub(r"^\(?[a-h][.)]\s*", "", chunk)
        parts.append((chr(97 + i), chunk))
    return parts


PROVE = re.compile(r"\b(?:prove|show that|verify)\b", re.I)


def classify(marked, context="", allow_lettered=True):
    """(shape class, final value or None, part classes) for a solution."""
    if not plain(marked).replace("[IMG]", "").strip():
        return ("figure-only" if "[IMG]" in marked else "other"), None, []
    if allow_lettered:
        # A graph printed before the key ("[IMG] a. 9; b. 7") does not hide the letters.
        parts = lettered_parts(re.sub(r"^(?:\s*\[IMG\])+\s*", "", marked))
        if parts:
            return "lettered", None, [(letter, classify(chunk, context, False)[0]) for letter, chunk in parts]
    marked = re.sub(r"\s+", " ", marked.replace("[IMG]", " ")).strip()
    text = plain(marked)
    low = text.lower()
    if re.search(r"answers? (?:may|will) vary", low):
        return "answers-vary", None, []
    if re.match(r"(?:\[t\]\s*)?(?:true|false)\b", low):
        return "true-false", None, []
    maths = re.findall(MATH_OPEN + "(.*?)" + MATH_CLOSE, marked, flags=re.S)
    tail = marked.rstrip(" .;,").strip()
    ends_in_math = tail.endswith(MATH_CLOSE)
    # Words outside math, less a lead-in ending in a colon right before the
    # final math ("Use root law: …") and connectives ("…= 0/0; then, …").
    outside = prose_only(marked)
    if ends_in_math:
        last_open = marked.rfind(MATH_OPEN)
        before = prose_only(marked[:last_open]).rstrip()
        if before.endswith(":"):
            clause = before[:-1]
            cut = max(clause.rfind("."), clause.rfind(";"))
            outside = clause[:cut] if cut >= 0 else ""
    words = [w for w in re.findall(r"[A-Za-z]{2,}", outside)
             if w.lower() not in ("then", "so", "thus", "hence", "therefore", "and")]
    if re.match(r"let\b", low) or (PROVE.search(context) and len(re.findall(r"[A-Za-z]{2,}", prose_only(marked))) >= 3):
        return "proof", None, []
    if re.search(r"does not exist|\bdne\b", low):
        return "dne", None, []
    if not maths:
        shape = value_class(text)
        if words and shape in ("expression", "other"):
            return "prose", None, []
        return shape, None, []
    if len(words) >= 2:
        return "prose", None, []
    if not ends_in_math:
        # Math followed by a word: a number with its unit, or prose.
        if len(maths) == 1 and words and value_class(maths[0]) in ("integer", "decimal", "fraction"):
            return "number-with-unit", None, []
        return ("prose" if words else value_class(text)), None, []
    last = re.sub(r"\\(?:begin|end)\{array\}(?:\{[a-z]*\})?|\\\\", " ", maths[-1])
    pieces = split_top(last, "=")
    if len(pieces) == 2:
        left = pieces[0].strip()
        if re.fullmatch(r"\\?[A-Za-zα-ωθ]+(?:_\{?\w+\}?)?", left) and left != "\\lim":
            return "equation", pieces[1].strip(), []
    final = pieces[-1].strip()
    shape = value_class(final)
    shown = final if (len(pieces) > 1 or words or len(maths) > 1) else None
    return shape, shown, []


def instruction_groups(section):
    """[(instruction marked text, [exercise elements])] in source order."""
    groups, pending, current = [], [], None
    for kid in section:
        name = local(kid.tag)
        if name == "title":
            continue
        if name == "exercise":
            if current is None or pending:
                current = (" ".join(pending), [])
                groups.append(current)
                pending = []
            current[1].append(kid)
        elif name == "media":
            pending.append("[IMG]")
        elif name == "table":
            pending.append("[TABLE]")
        else:
            pending.append(marked_text(kid))
    return groups


def lettered_count(problem):
    best = 0
    for lst in problem.iter(C + "list"):
        if lst.get("number-style") == "lower-alpha":
            best = max(best, len([i for i in lst if local(i.tag) == "item"]))
    return max(best, len(lettered_parts(marked_text(problem))))


WATCH = ["if possible", "does not exist", "set up but do not evaluate", "do not evaluate", "prove", "show that",
         "explain", "justify", "sketch", "draw", "answers may vary", "general antiderivative",
         "preceding exercise", "previous exercise", "[T]"]


def watch_hits(text):
    low = plain(text).lower()
    hits = []
    for phrase in WATCH:
        if phrase == "[T]":
            if "[T]" in plain(text):
                hits.append(phrase)
        elif phrase in ("preceding exercise", "previous exercise"):
            # "the preceding two exercises", "the previous exercises"
            if re.search(r"\b" + phrase.split()[0] + r" (?:\w+ )?exercises?\b", low):
                hits.append(phrase)
        elif re.search(r"\b" + re.escape(phrase) + (r"" if phrase.endswith("]") else r"(?:s|n|ing)?\b"), low):
            if phrase == "do not evaluate" and "set up but do not evaluate" in low:
                continue
            hits.append(phrase)
    return hits


def ranges(numbers):
    numbers = sorted(numbers)
    out, start, prev = [], None, None
    for n in numbers:
        if start is None:
            start = prev = n
        elif n == prev + 1:
            prev = n
        else:
            out.append(f"{start}" if start == prev else f"{start}–{prev}")
            start = prev = n
    if start is not None:
        out.append(f"{start}" if start == prev else f"{start}–{prev}")
    return ", ".join(out)


def item_line(label, problem, solution, context, tally):
    marked = marked_text(solution)
    shape, final, parts = classify(marked, context + " " + (marked_text(problem) if problem is not None else ""))
    tally[shape] += 1
    for _, part in parts:
        tally[f"  (part) {part}"] += 1
    count = lettered_count(problem) if problem is not None else 0
    shown = shape
    if parts:
        shown = "lettered[" + " ".join(f"{letter}:{cls}" for letter, cls in parts) + "]"
    text = plain(marked)
    arrow = f" => {final}" if final and final != text else ""
    return f"  {label:>8}  parts {count}  {shown:<18} {truncate(text)}{arrow if len(text) > TRUNCATE or arrow else ''}"


def shapes(bundle, module_id, volume=None):
    vol, chapter_number, chapter_title, modules = locate(bundle, module_id, volume)
    index = modules.index(module_id)
    root = load(bundle, module_id)
    offsets = numbering(bundle, modules, module_id)
    print(f"{chapter_number}.{index} {module_id} {module_title(root)} — Calculus Volume {vol}, Chapter {chapter_number}: "
          f"{chapter_title}")
    print("Columns: number, lettered parts in the problem, shape class, solution (=> the final value a worked chain is "
          "classed by). Unkeyed exercises are counted, not listed. A reading aid, not the authority.")
    tally = collections.Counter()
    watch = collections.OrderedDict()
    chains = []

    def note_watch(text, where):
        for phrase in watch_hits(text):
            watch.setdefault(phrase, []).append(where)

    print("\n## CHECKPOINTS")
    cps = checkpoints(root)
    if not cps:
        print("  (none)")
    for k, note in enumerate(cps, offsets["checkpoint"] + 1):
        exercise = note.find(C + "exercise")
        label = f"{chapter_number}.{k}"
        problem = exercise.find(C + "problem") if exercise is not None else None
        solution = exercise.find(C + "solution") if exercise is not None else None
        if problem is not None:
            note_watch(marked_text(problem), f"Checkpoint {label}")
        if solution is None:
            print(f"  {label:>8}  (no solution)")
            continue
        print(item_line(label, problem, solution, "", tally))

    number = offsets["exercise"]
    sets = exercise_sets(root)
    for kind, heading in (("section", "SECTION EXERCISES"), ("review", "REVIEW EXERCISES (chapter review; not used on pages — reported apart)")):
        if kind == "review" and not sets["review"]:
            continue
        print(f"\n## {heading}")
        set_tally = collections.Counter()
        keyed_total = total = 0
        previous = None
        for section in sets[kind]:
            for instruction, exercises in instruction_groups(section):
                first = number + 1
                numbers = list(range(first, first + len(exercises)))
                keyed = [e for e in exercises if is_keyed(e)]
                print(f"\n  [{ranges(numbers)}] {truncate(plain(instruction) or '(no instruction)', 160)}  "
                      f"— keyed {len(keyed)}/{len(exercises)}")
                if instruction:
                    hits = watch_hits(instruction)
                    for phrase in hits:
                        watch.setdefault(phrase, []).append(f"instruction governing {ranges(numbers)}")
                for exercise in exercises:
                    number += 1
                    total += 1
                    problem = exercise.find(C + "problem")
                    problem_text = marked_text(problem) if problem is not None else ""
                    note_watch(problem_text, str(number))
                    solution = exercise.find(C + "solution")
                    refers = re.search(r"(?:preceding|previous) (?:two |three )?(?:exercises?|problems?)", plain(problem_text).lower())
                    if solution is not None:
                        keyed_total += 1
                        print(item_line(str(number), problem, solution, instruction, set_tally if kind == "review" else tally))
                        if refers and previous is not None and not previous[1]:
                            chains.append(f"{number} (keyed) builds on {previous[0]} (unkeyed): "
                                          f"{truncate(plain(problem_text), 90)}")
                    previous = (number, solution is not None)
        print(f"\n  {kind} exercises: keyed {keyed_total} of {total}")
        if kind == "review" and set_tally:
            print("  review shape tally: " + ", ".join(f"{k} {v}" for k, v in sorted(set_tally.items(), key=lambda kv: (kv[0].startswith(" "), -kv[1], kv[0]))))

    print("\n## TALLY (checkpoints and section exercises; lettered parts listed under their whole)")
    for shape, count in sorted(tally.items(), key=lambda kv: (kv[0].startswith(" "), -kv[1], kv[0])):
        print(f"  {shape:<28} {count}")
    print("\n## WATCH")
    if not watch:
        print("  (none)")
    for phrase, places in watch.items():
        print(f'  "{phrase}": {"; ".join(places)}')
    print("\n## KEYED EXERCISES THAT BUILD ON AN UNKEYED PRECEDING ONE")
    for line in chains or ["(none)"]:
        print("  " + line)


# ---------------------------------------------------------------- pages

def pdf_path(volume):
    path = os.path.join(PDF_DIR, f"calculus-volume-{volume}_-_WEB.pdf")
    if not os.path.exists(path):
        raise PrepError(f"no PDF for Volume {volume}: {path} is missing")
    return path


def pdf_pages(volume):
    if not shutil.which("pdftotext"):
        raise PrepError("pdftotext is not installed (brew install poppler); `pages` and `run-facts` need it")
    result = subprocess.run(["pdftotext", "-layout", pdf_path(volume), "-"], capture_output=True, text=True)
    if result.returncode != 0:
        raise PrepError(f"pdftotext failed: {result.stderr.strip()[:200]}")
    pages = result.stdout.split("\f")
    if pages and not pages[-1].strip():
        pages.pop()
    return pages  # pages[i] is PDF index i + 1


def head(page):
    for line in page.splitlines()[:3]:
        if line.strip():
            return line.strip()
    return ""


def find_ranges(volume, number, section_count, pages=None):
    """{'intro': (a, b), 'N.M': (a, b), …, 'review': (a, b), 'answer_key': [(page, [headings])]}."""
    pages = pages if pages is not None else pdf_pages(volume)
    chapter_head = re.compile(rf"(?<![\d.]){number}(?:\.\d+)? •")
    in_chapter = [i + 1 for i, page in enumerate(pages) if chapter_head.search(head(page)) and "Answer Key" not in head(page)]
    if not in_chapter:
        raise PrepError(f"no page of the Volume {volume} PDF carries a Chapter {number} running head")
    first, last = min(in_chapter), max(in_chapter)
    # The chapter opener (an unheaded page) precedes the first headed page.
    out = {}
    starts = {}
    for m in range(1, section_count + 1):
        pattern = re.compile(rf"^\s*{number}\.{m}\s+\S[^\n]*\n(?:[^\n]*\n){{0,2}}\s*Learning Objectives", re.M)
        for index in range(first - 1, last + 1):
            if pattern.search(pages[index - 1]):
                starts[m] = index
                break
    review = next((i for i in range(first, last + 2) if re.search(r"^\s*Chapter Review\s*$", pages[i - 1], re.M)), None)
    intro_start = first - 1 if first > 1 and not head(pages[first - 2]) else first
    if 1 in starts:
        out["intro"] = (intro_start, starts[1])
    for m in range(1, section_count + 1):
        if m not in starts:
            out[f"{number}.{m}"] = None
            continue
        if m + 1 in starts:
            end = starts[m + 1]
        elif review:
            end = review - 1
        else:
            end = last
        out[f"{number}.{m}"] = (starts[m], end)
    if review:
        out["review"] = (review, last)
    # Answer key: the page holding "Chapter N" and "Checkpoint" after the chapter.
    key_start = None
    for index in range(last + 1, len(pages) + 1):
        page = pages[index - 1]
        if re.search(rf"^\s*Chapter {number}\s*$", page, re.M) and re.search(r"^\s*Checkpoint\s*$", page, re.M):
            key_start = index
            break
    keys = []
    if key_start:
        for index in range(key_start, len(pages) + 1):
            page = pages[index - 1]
            if index > key_start and (re.search(rf"^\s*Chapter {number + 1}\s*$", page, re.M) or re.search(r"^\s*Index\s*$", page, re.M)
                                      and "Answer Key" not in page):
                # A page that opens the next chapter's key also ends this one.
                headings = re.findall(rf"^\s*(Section {number}\.\d+ Exercises|Review Exercises)", page.split(f"Chapter {number + 1}")[0], re.M)
                if headings:
                    keys.append((index, [h.strip() for h in headings]))
                break
            headings = re.findall(rf"^\s*(Checkpoint|Section {number}\.\d+ Exercises|Review Exercises)\s*$", page, re.M)
            keys.append((index, [h.strip() for h in headings]))
    out["answer_key"] = keys
    return out


def pages_command(bundle, volume, number, out_dir):
    chapter_number, title, modules = chapter(bundle, volume, number)
    found = find_ranges(volume, number, len(modules) - 1)
    print(f"Calculus Volume {volume}, Chapter {chapter_number}: {title} — PDF index ranges (index = printed folio + 8 in Volume 1)")
    print(f"{'part':<14} {'module':<8} PDF index")
    if "intro" in found:
        print(f"{'introduction':<14} {modules[0]:<8} {found['intro'][0]}–{found['intro'][1]}")
    for m, module_id in enumerate(modules[1:], 1):
        rng = found.get(f"{number}.{m}")
        print(f"{number}.{m:<12} {module_id:<8} {f'{rng[0]}–{rng[1]}' if rng else 'NOT FOUND (title + Learning Objectives)'}")
    if "review" in found:
        print(f"{'chapter review':<14} {'':<8} {found['review'][0]}–{found['review'][1]}")
    keys = found["answer_key"]
    if keys:
        print(f"{'answer key':<14} {'':<8} {keys[0][0]}–{keys[-1][0]}")
        for page, headings in keys:
            print(f"  ak {page}: {', '.join(headings) if headings else '(continues)'}")
    else:
        print("answer key     NOT FOUND")
    if out_dir:
        if not shutil.which("pdftoppm"):
            raise PrepError("pdftoppm is not installed (brew install poppler)")
        os.makedirs(out_dir, exist_ok=True)
        pdf = pdf_path(volume)
        spans = [r for k, r in found.items() if k not in ("answer_key", "review") and r]
        if spans:
            render(pdf, min(a for a, _ in spans), max(b for _, b in spans), os.path.join(out_dir, "p"))
        if "review" in found:
            render(pdf, found["review"][0], found["review"][1], os.path.join(out_dir, "r"))
        if keys:
            # The review set's key often runs onto the page after the one its
            # heading is on (Volume 1: 699 after 698, 707 after 706).
            render(pdf, keys[0][0], keys[-1][0] + 1, os.path.join(out_dir, "ak"))
        print(f"rendered to {out_dir} (p-NNN.png sections, r-NNN.png chapter review, ak-NNN.png answer key and the page after it)")


def render(pdf, first, last, prefix):
    result = subprocess.run(["pdftoppm", "-f", str(first), "-l", str(last), "-r", "110", "-png", pdf, prefix],
                            capture_output=True, text=True)
    if result.returncode != 0:
        raise PrepError(f"pdftoppm failed: {result.stderr.strip()[:200]}")


# ---------------------------------------------------------------- run-facts

def slugify(title):
    text = unicodedata.normalize("NFKD", title)
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    text = re.sub(r"[’'`]", "", text.lower())
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


def run_facts(bundle, volume, number):
    chapter_number, title, modules = chapter(bundle, volume, number)
    require(bundle, modules)
    book = os.path.join(CONTENT, f"calculus-volume-{volume}")
    existing = sorted(glob.glob(os.path.join(book, f"{chapter_number:02d}-*")))
    folder = os.path.basename(existing[0]) if existing else f"{chapter_number:02d}-{slugify(title)}"
    try:
        found = find_ranges(volume, number, len(modules) - 1)
    except PrepError as error:
        print(f"(PDF ranges unavailable: {error})", file=sys.stderr)
        found = {}
    print("| Section | Module | Page file | PDF pages |")
    print("|---|---|---|---|")
    urls = []
    for m, module_id in enumerate(modules[1:], 1):
        section_title = module_title(load(bundle, module_id))
        slug = slugify(section_title)
        pages_existing = glob.glob(os.path.join(book, folder, f"{m:02d}-*.md"))
        page = f"{folder}/{os.path.basename(pages_existing[0]) if pages_existing else f'{m:02d}-{slug}.md'}"
        rng = found.get(f"{number}.{m}")
        print(f"| {number}.{m} {section_title} | {module_id} | `{page}` | {f'{rng[0]}–{rng[1]}' if rng else '?'} |")
        urls.append(f"- {number}.{m}: https://openstax.org/books/calculus-volume-{volume}/pages/{number}-{m}-{slug}")
    print(f"\nChapter landing: `{folder}/_index.md` ({modules[0]}, https://openstax.org/books/calculus-volume-{volume}/pages/{number}-introduction)")
    print("OpenStax URL slugs (footer links):")
    print("\n".join(urls))


# ---------------------------------------------------------------- main

USAGE = (
    "usage: calculus-prep.py inventory <volume> <chapter>\n"
    "       calculus-prep.py shapes <moduleId> [--volume <V>]\n"
    "       calculus-prep.py pages <volume> <chapter> [--out <dir>]\n"
    "       calculus-prep.py run-facts <volume> <chapter>"
)


def integer(text):
    if not re.fullmatch(r"\d+", text):
        raise PrepError(f"not a number: {text!r}\n{USAGE}")
    return int(text)


def main(argv):
    args = argv[1:]
    if not args:
        sys.exit(USAGE)
    command = args[0]
    if command == "inventory" and len(args) == 3:
        inventory(BUNDLE, integer(args[1]), integer(args[2]))
    elif command == "shapes" and len(args) in (2, 4):
        volume = None
        if len(args) == 4:
            if args[2] != "--volume":
                sys.exit(USAGE)
            volume = integer(args[3])
        if not re.fullmatch(r"m\d+", args[1]):
            raise PrepError(f"not a module id: {args[1]!r}")
        shapes(BUNDLE, args[1], volume)
    elif command == "pages" and len(args) in (3, 5):
        out_dir = None
        if len(args) == 5:
            if args[3] != "--out":
                sys.exit(USAGE)
            out_dir = args[4]
        pages_command(BUNDLE, integer(args[1]), integer(args[2]), out_dir)
    elif command == "run-facts" and len(args) == 3:
        run_facts(BUNDLE, integer(args[1]), integer(args[2]))
    else:
        sys.exit(USAGE)


if __name__ == "__main__":
    try:
        main(sys.argv)
    except PrepError as error:
        print(f"calculus-prep: {error}", file=sys.stderr)
        sys.exit(2)
    except BrokenPipeError:
        sys.exit(0)
