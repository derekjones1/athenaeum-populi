#!/usr/bin/env python3
"""Parent-prep extraction for an OpenStax University Physics Volume 1 chapter
run (site name "Physics 1").

The Physics analog of tools/source/chemistry-prep.py. Three read-only
subcommands over the pinned checkout (default
`sources/openstax/osbooks-university-physics-bundle`, resolved from the repo
root, so the tool runs from any directory; override with the PHYS_BUNDLE
environment variable):

  inventory <chapter> [--json <out.json>]
      Per-module inventory of one chapter, in collection order: one summary
      line, the headings, the Interactive links, each keyed exercise and each
      Check Your Understanding (question and source key, truncated), and the
      images inside exercises. After the module that holds them, the
      chapter-level sets (Key Equations, Additional and Challenge Problems)
      as counts only. With --json the facts are also written to that file.

  keys <moduleId>
      Per-module source extract: objectives, section titles, feature boxes,
      equation callouts, figures, images outside figures, images inside
      exercises, tables, worked examples, Check Your Understanding, summary,
      glossary, every exercise (keyed ones in full, unkeyed stems truncated),
      counts, and, only where the module holds them, the chapter-level sets.

  review <chapter>
      The chapter-level sets of one chapter, for its Chapter Review page:
      the module or modules that hold them, every Key Equations row, every
      Additional and Challenge Problem (keyed ones in full, unkeyed stems
      truncated) with its printed number, images, and lettered parts, the
      exercises that lean on another one, and the counts the footer needs.

Every number printed is the PRINTED one, computed for the whole chapter:
exercises run Conceptual Questions (section by section), then Problems, then
Additional, then Challenge; examples, Check Your Understanding, numbered
equations, and body figures each run through the chapter, and figures inside
the exercises follow the body's.

What a keyed unit is follows tools/lib/keyed-units.mjs: an <exercise> with a
<problem>, in a section of one of the four review classes or in a
`check-understanding` note, keyed when it has a <solution>. Three places the
two can differ:
  - the gates split an exercise into one unit per lettered part; this tool
    counts the exercise once and prints its parts' count;
  - the gates may read one exercise's parts as the options of a closed set
    (`closedSet`), one unit; this tool still prints the parts' count.

The output is a convenience for authors and checkers, never the authority:
the raw CNXML is.
"""
import collections
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DEFAULT_BUNDLE = os.path.join(REPO_ROOT, "sources", "openstax", "osbooks-university-physics-bundle")
BUNDLE = os.environ.get("PHYS_BUNDLE", DEFAULT_BUNDLE)
COLLECTION = "university-physics-volume-1.collection.xml"

# Section class -> kind, in the order the printed book numbers them.
KINDS = {
    "review-conceptual-questions": "CQ",
    "review-problems": "P",
    "review-additional-problems": "AP",
    "review-challenge": "CH",
}
SECTION_KINDS = ("CQ", "P")
CHAPTER_KINDS = ("AP", "CH")
CHAPTER_CLASSES = ("key-equations", "review-additional-problems", "review-challenge")
EXAMPLE_PARTS = ("Strategy", "Solution", "Significance")
CHAPTER_HEADING = "## CHAPTER-LEVEL (Chapter Review page — not this section's)"


# --- reading the XML ------------------------------------------------------

def name_of(node):
    return node.tag.split("}")[-1] if isinstance(node.tag, str) else ""


def find_all(node, *names):
    return [child for child in node.iter() if name_of(child) in names]


def child_of(node, name):
    return next((child for child in node if name_of(child) == name), None)


def collapse_space(text):
    return re.sub(r"[\s\u200b]+", " ", text).strip()


def truncate(text, limit):
    return text if len(text) <= limit else text[:limit].rstrip() + "…"


# --- text -----------------------------------------------------------------

# What an <m:mover> sets over its base, as cnxml-preview.py reads it
# (\vec, \hat, \dot, \ddot; anything else is its \overline, "bar" here).
ACCENTS = {
    "→": "vec", "⟶": "vec", "\u20d7": "vec",
    "^": "hat", "ˆ": "hat", "\u0302": "hat",
    ".": "dot", "˙": "dot", "\u0307": "dot",
    "..": "ddot", "¨": "ddot", "\u0308": "ddot",
}
LIMIT_OPERATORS = {"lim", "max", "min", "∑", "∏", "∫", "∬", "∭", "∮"}


def math_text(node):
    """MathML flattened token by token, as Chemistry's tool flattens it, but
    with the layout that changes the meaning kept: exponents, subscripts,
    fractions, roots, limits, accents, and struck terms."""
    name = name_of(node)
    kids = list(node)

    def kid(index):
        return collapse_space(math_text(kids[index])) if index < len(kids) else ""

    def joined():
        return collapse_space(" ".join([node.text or ""] + [math_text(child) for child in kids]))

    if name == "mphantom":  # an invisible spacer: never printed
        return ""
    if name == "mfrac":
        return f"({kid(0)})/({kid(1)})"
    if name == "msqrt":
        return f"sqrt({joined()})"
    if name == "mroot":
        return f"root[{kid(1)}]({kid(0)})"
    if name == "msup":
        return f"{kid(0)}°" if kid(1) in ("°", "∘") else f"{kid(0)}^{{{kid(1)}}}"
    if name == "msub":
        return f"{kid(0)}_{{{kid(1)}}}"
    if name == "msubsup":
        return f"{kid(0)}_{{{kid(1)}}}^{{{kid(2)}}}"
    if name == "mover" and len(kids) > 1:
        return f"{ACCENTS.get(kid(1).replace(' ', ''), 'bar')}({kid(0)})"
    if name in ("munder", "munderover") and kid(0).replace(" ", "") in LIMIT_OPERATORS:
        over = f"^{{{kid(2)}}}" if name == "munderover" else ""
        return f"{kid(0)}_{{{kid(1)}}}{over}"
    if name == "menclose" and "strike" in node.get("notation", ""):
        return f"cancel({joined()})"
    if name == "mfenced":
        separator = (node.get("separators", ",") or ",")[0]
        return node.get("open", "(") + f"{separator} ".join(math_text(child) for child in kids) + node.get("close", ")")
    if name == "mtable":
        return "; ".join(filter(None, (collapse_space(math_text(row)) for row in kids)))
    return joined()


def image_stem(image):
    return re.sub(r"\.\w+$", "", image.get("src", "").rsplit("/", 1)[-1])


def list_label(parent, index):
    """The label an enumerated list prints on its item, or a bullet."""
    if parent.get("list-type") == "enumerated":
        style = parent.get("number-style", "")
        if style == "lower-alpha" and index < 26:
            return f"({chr(97 + index)})"
        if style == "lower-roman" and index < 10:
            return f"({('i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x')[index]})"
        return f"{index + 1}."
    return "•"


BLOCKS = {"para", "list", "table", "row", "equation", "figure", "media", "problem", "solution", "caption", "note", "title", "newline"}


def text_of(node, numbers=None, skip=(), plain=False):
    """A CNXML node's text. `numbers` maps an id to the label it prints
    ("Exercise 2.43"), `skip` names elements left out, `plain` drops the
    emphasis and term marks (titles)."""
    numbers = numbers or {}

    def visit(element):
        name = name_of(element)
        if name in skip or not name:
            return " "
        if name == "math":
            return f" ⟦math: {collapse_space(math_text(element))}⟧ "
        if name == "image":
            return f" [IMAGE {image_stem(element)}] "
        if name == "iframe":
            return f" [IFRAME {element.get('src', '')}] "
        parts = [element.text or ""]
        for index, child in enumerate(element):
            if name == "list" and name_of(child) == "item":
                position = sum(1 for other in list(element)[:index] if name_of(other) == "item")
                parts.append(f" {list_label(element, position)} ")
            parts.append(visit(child))
            parts.append(child.tail or "")
        inner = "".join(parts)
        if name == "sup":
            return f"^{{{inner.strip()}}}"
        if name == "sub":
            return f"_{{{inner.strip()}}}"
        if name == "emphasis" and element.get("effect", "italics") == "italics" and not plain and inner.strip():
            return f"*{inner}*"
        if name == "term" and not plain:
            return f"**{inner}**"
        if name == "footnote":
            return f" [footnote: {inner}] "
        if name == "entry":
            return f" {inner} | "
        if name == "link":
            if element.get("url"):
                return f"[{collapse_space(inner)}]({element.get('url')})"
            target = element.get("target-id") or element.get("document") or "?"
            label = numbers.get(target)
            reference = f"[xref {target}{' = ' + label if label else ''}]"
            return f"{inner} {reference}" if inner.strip() else reference
        return f" {inner} " if name in BLOCKS else inner

    return collapse_space(visit(node))


def title_of(node, default="(untitled)"):
    title = child_of(node, "title")
    return text_of(title, plain=True) if title is not None else default


def lettered_parts(text, answer=False):
    """How many lettered parts a stem "(a) … (b) …" or an answer "a. …; b. …"
    has, read in sequence as keyed-units.mjs `sequentialParts` reads them:
    fewer than two is none. A stem's math is set aside, so no symbol in
    parentheses is a label; an answer's is read, as the gates read it (8.21
    sets its whole key, labels included, as one expression)."""
    text = collapse_space(re.sub(r"⟦math: (.*?)⟧", r" \1 " if answer else " § ", text))
    before, after = (r"(?:^|[\s;,])", r"(?:[,:.]?\s+|$|(?=\d))") if answer else (r"(?:^|\s)", r"\s+")

    def count(pattern):
        position = found = 0
        for letter in "abcdefghijklmnopqrstuvwxyz":
            match = re.compile(pattern(letter)).search(text[position:])
            if not match:
                break
            position += match.end()
            found += 1
        return found if found > 1 else 0

    parts = count(lambda letter: rf"{before}\({letter}\){after}")
    if not parts and answer and re.match(r"a\.,?(?:\s|$)", text):
        parts = count(lambda letter: rf"(?:(?:^|[\s;,])(?:\({letter}\)|{letter}\.)|[.;]\s*{letter.upper()}\.)(?:,?\s+|$)")
    return parts


# --- the module and its chapter -------------------------------------------

class Module:
    def __init__(self, bundle, module_id):
        self.id = module_id
        self.root = ET.parse(f"{bundle}/modules/{module_id}/index.cnxml").getroot()
        self.title = title_of(self.root)
        self.content = child_of(self.root, "content")
        self.parents = {child: parent for parent in self.root.iter() for child in parent}
        self.order = {node: index for index, node in enumerate(self.root.iter())}
        self.objectives = [text_of(item) for abstract in find_all(self.root, "abstract") for item in find_all(abstract, "item")]

    def ancestors(self, node):
        while node in self.parents:
            node = self.parents[node]
            yield node

    def within(self, node, *names):
        return next((parent for parent in self.ancestors(node) if name_of(parent) in names), None)

    def chapter_level(self, node):
        return any(parent.get("class") in CHAPTER_CLASSES for parent in (node, *self.ancestors(node)))

    def kind(self, exercise):
        """CQ, P, AP, CH, or CYU; "?" for an exercise no gate reads."""
        for parent in self.ancestors(exercise):
            if name_of(parent) == "section" and parent.get("class") in KINDS:
                return KINDS[parent.get("class")]
            if name_of(parent) == "note" and parent.get("class") == "check-understanding":
                return "CYU"
        return "?"

    def exercises(self, *kinds):
        found = [exercise for exercise in find_all(self.content, "exercise") if child_of(exercise, "problem") is not None]
        return [exercise for exercise in found if self.kind(exercise) in kinds] if kinds else found

    def section(self, class_name):
        return next((node for node in find_all(self.content, "section") if node.get("class") == class_name), None)

    def body(self, *names):
        """Elements of the section itself: the chapter-level sets left out."""
        return [node for node in find_all(self.content, *names) if not self.chapter_level(node)]


def chapter_list(bundle):
    """[(title, [module id, …]), …] in book order. A chapter is a
    subcollection that holds modules directly; a unit holds chapters."""
    root = ET.parse(f"{bundle}/collections/{COLLECTION}").getroot()
    chapters = []
    for node in find_all(root, "subcollection"):
        content = child_of(node, "content")
        modules = [child.get("document") for child in (content if content is not None else []) if name_of(child) == "module"]
        if modules:
            chapters.append((title_of(node), modules))
    return chapters


class Chapter:
    """One chapter's modules and the printed number of everything in it."""

    def __init__(self, bundle, number, title, module_ids):
        self.number = number
        self.title = title
        self.modules = [Module(bundle, module_id) for module_id in module_ids]
        self.printed = {}  # element -> printed number within the chapter
        self.labels = {}  # id -> "Exercise 2.43"
        for kinds in (("CQ",), ("P",), ("AP",), ("CH",)):
            self._run("Exercise", [exercise for module in self.modules for exercise in module.exercises(*kinds)])
        self._run("Check Your Understanding", [exercise for module in self.modules for exercise in module.exercises("CYU")])
        self._run("Example", [example for module in self.modules for example in find_all(module.content, "example")])
        self._run("Equation", [equation for module in self.modules for equation in find_all(module.content, "equation")
                               if equation.get("class") != "unnumbered" and module.kind(equation) in ("?", "CYU")])
        figures = [(module, figure) for module in self.modules for figure in find_all(module.content, "figure") if figure.get("class") != "unnumbered"]
        self._run("Figure", [figure for module, figure in figures if module.kind(figure) in ("?", "CYU")])
        for kind in KINDS.values():
            self._run("Figure", [figure for module, figure in figures if module.kind(figure) == kind])

    def _run(self, label, elements):
        start = sum(1 for known in self.printed.values() if known[0] == label)
        for number, element in enumerate(elements, start + 1):
            self.printed[element] = (label, number)
            if element.get("id"):
                self.labels[element.get("id")] = f"{label} {self.number}.{number}"

    def number_of(self, element):
        return self.printed.get(element, (None, None))[1]

    def label(self, element, default="unnumbered"):
        known = self.printed.get(element)
        return f"{known[0]} {self.number}.{known[1]}" if known else default


def load_chapter(bundle, number):
    chapters = chapter_list(bundle)
    if not 1 <= number <= len(chapters):
        sys.exit(f"no chapter {number}: the collection has {len(chapters)}")
    title, modules = chapters[number - 1]
    return Chapter(bundle, number, title, modules)


def chapter_of(bundle, module_id):
    for number, (title, modules) in enumerate(chapter_list(bundle), 1):
        if module_id in modules:
            return Chapter(bundle, number, title, modules)
    sys.exit(f"{module_id} is in no chapter of the collection")


# --- one exercise ---------------------------------------------------------

def exercise_facts(chapter, module, exercise):
    problem = child_of(exercise, "problem")
    solution = child_of(exercise, "solution")
    kind = module.kind(exercise)
    number = chapter.number_of(exercise)
    stem = text_of(problem, chapter.labels)
    answer = text_of(solution, chapter.labels) if solution is not None else None
    facts = dict(
        number=number, kind=kind, keyed=solution is not None, id=exercise.get("id", "?"), stem=stem, answer=answer,
        stem_images=[image_stem(image) for image in find_all(problem, "image")],
        answer_images=[image_stem(image) for image in find_all(solution, "image")] if solution is not None else [],
        stem_parts=lettered_parts(stem),
        answer_parts=lettered_parts(answer, answer=True) if answer is not None else None,
        notes=[],
    )
    name = f"{chapter.number}.{number} ({kind})"
    if kind in KINDS.values() and facts["keyed"] != (number % 2 == 1):
        facts["notes"].append(f"NOTE {name}: printed number {number} is {'odd' if number % 2 else 'even'} but the exercise is "
                              f"{'keyed' if facts['keyed'] else 'unkeyed'} — a source irregularity, or the numbering rule is wrong here")
    if facts["keyed"] and facts["stem_parts"] != facts["answer_parts"]:
        facts["notes"].append(f"NOTE {name}: {facts['stem_parts']} lettered parts in the stem, {facts['answer_parts']} in the answer")
    if facts["keyed"] and not answer:
        facts["notes"].append(f"NOTE {name}: the <solution> is empty")
    if kind == "CYU" and not facts["keyed"]:
        facts["notes"].append(f"NOTE {name}: a Check Your Understanding with no <solution>")
    return facts


def emit_exercises(chapter, module, kinds):
    for exercise in module.exercises(*kinds):
        facts = exercise_facts(chapter, module, exercise)
        print(f"\n [{facts['number']}] {facts['kind']} | {'KEYED' if facts['keyed'] else 'unkeyed'} | exercise id {facts['id']}")
        if facts["keyed"]:
            print(f"   PROBLEM: {facts['stem']}\n   SOLUTION (source key): {facts['answer']}")
            print(f"   lettered parts: stem {facts['stem_parts']}, answer {facts['answer_parts']}")
        else:
            print(f"   PROBLEM: {truncate(facts['stem'], 300)}")
        for note in facts["notes"]:
            print(f"   {note}")


def emit_exercise_images(chapter, module, kinds, indent=" "):
    """Every image of an exercise: whose it is, and whether it is the
    question's or the answer's."""
    found = False
    for exercise in module.exercises(*kinds):
        for side in ("problem", "solution"):
            holder = child_of(exercise, side)
            for media in find_all(holder, "media") if holder is not None else []:
                for image in find_all(media, "image"):
                    found = True
                    where = "stem" if side == "problem" else "ANSWER (the keyed answer is a drawing)"
                    number = f"{chapter.number}.{chapter.number_of(exercise)}"
                    figure = module.within(image, "figure")
                    label = f" | {chapter.label(figure)}" if figure is not None else ""
                    print(f"{indent}- {image_stem(image)} | {module.kind(exercise)} {number}, {where}{label} | alt: {collapse_space(media.get('alt', ''))}")
    if not found:
        print(f"{indent}(none)")


def tally(module, *kinds):
    exercises = module.exercises(*kinds)
    keyed = sum(1 for exercise in exercises if child_of(exercise, "solution") is not None)
    return len(exercises), keyed


def number_range(chapter, module, kind):
    numbers = [chapter.number_of(exercise) for exercise in module.exercises(kind)]
    return f"printed {numbers[0]}–{numbers[-1]}" if numbers else "none"


# --- examples, Check Your Understanding, boxes ----------------------------

def example_facts(chapter, module, example):
    """Title and parts: in this book both are <title>s of <para>s, the first
    the example's own name ("A Ladybug Walker"), then Strategy, Solution, and
    Significance."""
    titles = [text_of(title, plain=True) for title in find_all(example, "title") if module.within(title, "note", "exercise", "example") is example]
    is_part = [title.rstrip(":.") in EXAMPLE_PARTS for title in titles]
    named = bool(titles) and not is_part[0]
    parts = titles[1:] if named else titles
    figures = [f"{chapter.label(figure)} ({', '.join(image_stem(image) for image in find_all(figure, 'image'))})" for figure in find_all(example, "figure")]
    figures += [f"image outside a figure ({image_stem(image)})" for image in find_all(example, "image") if module.within(image, "figure") is None]
    missing = [part for part in EXAMPLE_PARTS if part not in [title.rstrip(":.") for title in parts]]
    return dict(label=chapter.label(example), id=example.get("id", "?"), title=titles[0] if named else "(untitled)", parts=parts, missing=missing, figures=figures)


def describe(chapter, element):
    name = name_of(element)
    if name == "example":
        title = next((text_of(node, plain=True) for node in find_all(element, "title")), "?")
        return f"{chapter.label(element)}, “{title}”"
    if name == "para":
        return f"the paragraph “{truncate(text_of(element, chapter.labels), 90)}”"
    if name in ("figure", "equation"):
        return f"{chapter.label(element, f'an unnumbered {name}')} (id {element.get('id', '?')})"
    if name == "note":
        return f"a note, class {element.get('class', '(none)')} (id {element.get('id', '?')})"
    return f"a {name} (id {element.get('id', '?')})"


def position_of(chapter, module, note):
    section = module.within(note, "section")
    heading = title_of(section) if section is not None else "(before the first heading)"
    siblings = list(module.parents[note])
    earlier = [node for node in siblings[: siblings.index(note)] if name_of(node) not in ("title", "")]
    if not earlier:
        return f"under “{heading}”, opening it"
    where = f"under “{heading}”, after {describe(chapter, earlier[-1])}"
    if name_of(earlier[-1]) not in ("para", "example"):
        anchor = next((node for node in reversed(earlier) if name_of(node) in ("para", "example")), None)
        if anchor is not None:
            where += f", which follows {describe(chapter, anchor)}"
    return where


def headings(module):
    return [title_of(section) for section in module.body("section") if child_of(section, "title") is not None]


def interactives(module):
    found = []
    for note in module.body("note"):
        if note.get("class") == "media-2":
            links = [link.get("url") for link in find_all(note, "link") if link.get("url")]
            found.append((note, links, [frame.get("src", "") for frame in find_all(note, "iframe")]))
    return found


def key_equation_count(module):
    section = module.section("key-equations")
    return None if section is None else len(find_all(section, "row")) or len(find_all(section, "equation"))


def holds_chapter_sets(module):
    return any(module.section(name) is not None for name in CHAPTER_CLASSES)


# --- the subcommands ------------------------------------------------------

def inventory(bundle, number, json_path):
    chapter = load_chapter(bundle, number)
    out = {}
    parity_notes = []
    print(f"CHAPTER {number} {chapter.title}: {len(chapter.modules)} modules")
    for index, module in enumerate(chapter.modules):
        examples = module.body("example")
        checks, checks_keyed = tally(module, "CYU")
        questions, questions_keyed = tally(module, "CQ")
        problems, problems_keyed = tally(module, "P")
        notes = dict(collections.Counter(note.get("class", "(no class)") for note in module.body("note")))
        info = dict(
            module=module.id, title=module.title, objectives=module.objectives,
            examples=len(examples), cyu=checks, cyu_keyed=checks_keyed,
            cq=questions, cq_keyed=questions_keyed, problems=problems, problems_keyed=problems_keyed,
            figures=len(module.body("figure")), images=len(module.body("image")), tables=len(module.body("table")),
            equations=len(module.body("equation")), math=len(module.body("math")), glossary=len(find_all(module.root, "definition")),
            notes=notes, headings=headings(module), chars=len(text_of(module.content)),
        )
        print(
            f"\n{number}.{index} {module.id} {module.title}: obj {len(module.objectives)} | "
            f"examples {len(examples)} | CYU {checks} keyed {checks_keyed} | CQ {questions} keyed {questions_keyed} "
            f"({number_range(chapter, module, 'CQ')}) | P {problems} keyed {problems_keyed} ({number_range(chapter, module, 'P')}) | "
            f"fig {info['figures']} img {info['images']} tbl {info['tables']} eq {info['equations']} math {info['math']} | "
            f"gloss {info['glossary']} | notes {notes} | chars {info['chars']}"
        )
        print("    headings:", info["headings"])
        for note, links, frames in interactives(module):
            print(f"    INTERACTIVE {note.get('id', '?')}: links {links or '(none)'} | iframe: {', '.join(frames) if frames else 'no'}")
        for example in examples:
            facts = example_facts(chapter, module, example)
            print(f"    {facts['label']}: {facts['title']} | parts: {', '.join(facts['parts'])}{' | MISSING ' + ', '.join(facts['missing']) if facts['missing'] else ''}")
        info["items"] = []
        for exercise in module.exercises(*KINDS.values(), "CYU", "?"):
            facts = exercise_facts(chapter, module, exercise)
            info.setdefault("chapter_items" if facts["kind"] in CHAPTER_KINDS else "items", []).append(facts)
            if facts["kind"] == "?":
                parity_notes.append(f"NOTE {module.id} {facts['id']}: an exercise in no class the gates read")
            parity_notes += facts["notes"]
            if facts["keyed"] and facts["kind"] not in CHAPTER_KINDS:
                print(f"    {facts['kind']} {number}.{facts['number']}: Q: {truncate(facts['stem'], 150)}\n         A: {truncate(facts['answer'], 170)}")
        if any(facts["stem_images"] or facts["answer_images"] for facts in info["items"]):
            print("    images in this section's exercises:")
            emit_exercise_images(chapter, module, ("CYU",) + SECTION_KINDS, "      ")
        if holds_chapter_sets(module):
            additional, additional_keyed = tally(module, "AP")
            challenge, challenge_keyed = tally(module, "CH")
            equations = key_equation_count(module)
            print(f"\n{CHAPTER_HEADING}\n    held in {module.id}")
            print(f"    Key Equations: {equations if equations is not None else 'none'} rows")
            print(f"    Additional Problems: {additional} keyed {additional_keyed} ({number_range(chapter, module, 'AP')})")
            print(f"    Challenge Problems: {challenge} keyed {challenge_keyed} ({number_range(chapter, module, 'CH')})")
            info["chapter_level"] = dict(key_equations=equations, additional=additional, additional_keyed=additional_keyed,
                                         challenge=challenge, challenge_keyed=challenge_keyed)
        out[f"{number}.{index}"] = info
    print("\n## NOTES (keyed against odd printed number; lettered parts of stem against answer)")
    for note in parity_notes:
        print(" ", note)
    broken = sum("the numbering rule" in note for note in parity_notes)
    print(f"  keyed ⇔ odd: {'holds for every numbered exercise of the chapter' if not broken else f'{broken} exceptions'}")
    if json_path:
        with open(json_path, "w", encoding="utf8") as handle:
            json.dump(out, handle, indent=1, ensure_ascii=False)


def emit_table(chapter, table):
    print(" - id", table.get("id", "?"), "| summary:", truncate(collapse_space(table.get("summary", "")), 160))
    for row in find_all(table, "row"):
        print("     |", " | ".join(text_of(cell, chapter.labels).rstrip(" |") for cell in row if name_of(cell) == "entry"), "|")


def keys(bundle, module_id):
    chapter = chapter_of(bundle, module_id)
    module = next(candidate for candidate in chapter.modules if candidate.id == module_id)
    labels = chapter.labels
    print("MODULE", module.id, "—", f"{chapter.number}.{chapter.modules.index(module)}", module.title)

    print("\n## OBJECTIVES (md:abstract)")
    for objective in module.objectives:
        print(" -", objective)
    if not module.objectives:
        print(" (none: the module has no objectives)")

    print("\n## SECTION TITLES, in order")
    for section in module.body("section"):
        if child_of(section, "title") is not None:
            print(" -", title_of(section), "|", f"id {section.get('id', '?')}", f"| class {section.get('class')}" if section.get("class") else "")

    print("\n## FEATURE BOXES (<note>), in order; Check Your Understanding and equation callouts have their own lists")
    boxes = [note for note in module.body("note") if note.get("class") not in ("check-understanding", "equation-callout")]
    frames = {note: (links, sources) for note, links, sources in interactives(module)}
    for note in boxes:
        print(" -", note.get("class", "(no class)"), "| id", note.get("id", "?"), "| title:", title_of(note), "|", text_of(note, labels, skip=("title",)))
        if note in frames:
            links, sources = frames[note]
            print("     links:", ", ".join(links) or "(none)", "| iframe:", ", ".join(sources) or "no")
    if not boxes:
        print(" (none)")

    print("\n## EQUATION CALLOUTS (boxed equations), in order")
    callouts = [note for note in module.body("note") if note.get("class") == "equation-callout"]
    for order, note in enumerate(callouts, 1):
        print(f" {order}. id {note.get('id', '?')} | {', '.join(chapter.label(equation) for equation in find_all(note, 'equation')) or 'no equation'} | {text_of(note, labels)}")
    if not callouts:
        print(" (none)")

    print("\n## FIGURES (stem | alt | caption)")
    for figure in module.body("figure"):
        holder = module.within(figure, "exercise", "example")
        where = f"in {chapter.label(holder)}" if holder is not None else "body"
        caption = child_of(figure, "caption")
        print(
            " -", ", ".join(image_stem(image) for image in find_all(figure, "image")), "|", chapter.label(figure), "| id", figure.get("id", "?"), "|", where,
            "\n     alt:", " / ".join(collapse_space(media.get("alt", "")) for media in find_all(figure, "media")),
            "\n     caption:", text_of(caption, labels) if caption is not None else "(none)",
        )

    print("\n## IMAGES OUTSIDE ANY <figure>, not in an exercise (stem | where | alt)")
    loose = [image for image in module.body("image") if module.within(image, "figure", "exercise") is None]
    for image in loose:
        holder = module.within(image, "example", "note")
        media = module.within(image, "media")
        print(" -", image_stem(image), "|", describe(chapter, holder) if holder is not None else "body", "|", collapse_space(media.get("alt", "")) if media is not None else "")
    if not loose:
        print(" (none)")

    print("\n## IMAGES INSIDE EXERCISES (stem | whose, and in the stem or the answer | alt)")
    emit_exercise_images(chapter, module, ("CYU",) + SECTION_KINDS)

    print("\n## TABLES")
    tables = module.body("table")
    for table in tables:
        emit_table(chapter, table)
    if not tables:
        print(" (none)")

    print("\n## WORKED EXAMPLES")
    examples = module.body("example")
    for example in examples:
        facts = example_facts(chapter, module, example)
        print(f" - {facts['label']} | id {facts['id']} | title: {facts['title']}")
        print(f"     parts: {', '.join(facts['parts']) or '(none titled)'}{' | MISSING ' + ', '.join(facts['missing']) if facts['missing'] else ''}")
        print(f"     figures: {'; '.join(facts['figures']) or '(none)'}")
    if not examples:
        print(" (none)")

    print("\n## CHECK YOUR UNDERSTANDING")
    checks = module.exercises("CYU")
    for exercise in checks:
        facts = exercise_facts(chapter, module, exercise)
        note = module.within(exercise, "note")
        print(f"\n - {chapter.label(exercise)} | {'KEYED' if facts['keyed'] else 'unkeyed'} | note id {note.get('id', '?')} | exercise id {facts['id']}")
        print(f"   POSITION: {position_of(chapter, module, note)}")
        print(f"   PROBLEM: {facts['stem']}\n   ANSWER (source key): {facts['answer'] if facts['keyed'] else '(none)'}")
        print(f"   lettered parts: stem {facts['stem_parts']}, answer {facts['answer_parts'] or 0}")
        for line in facts["notes"]:
            print(f"   {line}")
    if not checks:
        print(" (none)")

    print("\n## SUMMARY section")
    summary = module.section("key-concepts")
    print(text_of(summary, labels, skip=("title",)) if summary is not None else "(none)")

    print("\n## GLOSSARY, in source order (term — meaning)")
    for definition in find_all(module.root, "definition"):
        term, meaning = child_of(definition, "term"), child_of(definition, "meaning")
        print(" -", text_of(term, labels).strip("*") if term is not None else "?", "—", text_of(meaning, labels) if meaning is not None else "?")

    print("\n## EXERCISES, in source order ([N] = the printed number in the chapter; KEYED ones reach the page, unkeyed ones are omitted)")
    emit_exercises(chapter, module, SECTION_KINDS)
    for exercise in module.exercises("?"):
        print(f"\n NOTE exercise id {exercise.get('id', '?')}: in no class the gates read | {truncate(text_of(exercise, labels), 300)}")

    questions, questions_keyed = tally(module, "CQ")
    problems, problems_keyed = tally(module, "P")
    checks_total, checks_keyed = tally(module, "CYU")
    print(
        f"\n## COUNTS: examples {len(examples)}, Check Your Understanding {checks_total} (keyed {checks_keyed}), "
        f"CQ {questions} (keyed {questions_keyed}), P {problems} (keyed {problems_keyed}), "
        f"unkeyed {questions + problems - questions_keyed - problems_keyed}"
    )

    if holds_chapter_sets(module):
        print(f"\n{CHAPTER_HEADING}")
        print("\n### KEY EQUATIONS")
        section = module.section("key-equations")
        if section is None:
            print("(none)")
        else:
            rest = text_of(section, labels, skip=("title", "table"))
            if rest:
                print(rest)
            for table in find_all(section, "table"):
                emit_table(chapter, table)
        for heading, kind in (("ADDITIONAL PROBLEMS", "AP"), ("CHALLENGE PROBLEMS", "CH")):
            total, keyed = tally(module, kind)
            print(f"\n### {heading}: {total}, keyed {keyed}, unkeyed {total - keyed}")
            emit_exercises(chapter, module, (kind,))
        print("\n### IMAGES INSIDE THESE EXERCISES")
        emit_exercise_images(chapter, module, CHAPTER_KINDS)


# A stem that needs another exercise's data ("Repeat the preceding problem …").
LEANS = re.compile(
    r"\b(?:preceding|previous|earlier|last|above)\s+(?:\w+\s+)?(?:problems?|exercises?|questions?)\b"
    r"|\b(?:problem|exercise|question)s?\s+(?:above|before|\d)"
    r"|=\s(?:Exercise|Check Your Understanding)\s\d+\.\d+\]", re.IGNORECASE)


def review(bundle, number):
    chapter = load_chapter(bundle, number)
    holders = [module for module in chapter.modules if holds_chapter_sets(module)]
    print(f"CHAPTER {number} REVIEW — {chapter.title}")
    print(f"numbered sections in the source: {len(chapter.modules) - 1}; the page's weight: {len(chapter.modules)}")
    if not holders:
        print("(the chapter has no chapter-level set)")
        return
    for module in holders:
        held = [name for name in CHAPTER_CLASSES if module.section(name) is not None]
        print(f"held in {module.id} ({number}.{chapter.modules.index(module)} {module.title}): {', '.join(held)}")

    print("\n## KEY EQUATIONS (draft the page's table: node tools/source/appendix-draft.mjs --book physics-1 "
          f"--key-equations {number})")
    equations = 0
    for module in holders:
        section = module.section("key-equations")
        if section is None:
            continue
        equations += key_equation_count(module)
        rest = text_of(section, chapter.labels, skip=("title", "table"))
        if rest:
            print(rest)
        for table in find_all(section, "table"):
            emit_table(chapter, table)
    if not equations:
        print("(none)")

    counts, leaning, drawn, parts = {}, [], [], []
    for heading, kind in (("ADDITIONAL PROBLEMS", "AP"), ("CHALLENGE PROBLEMS", "CH")):
        found = [tally(module, kind) for module in holders]
        total, keyed = sum(row[0] for row in found), sum(row[1] for row in found)
        counts[kind] = (total, keyed)
        print(f"\n## {heading}: {total}, keyed {keyed}, unkeyed {total - keyed}")
        for module in holders:
            emit_exercises(chapter, module, (kind,))
            for exercise in module.exercises(kind):
                facts = exercise_facts(chapter, module, exercise)
                name = f"[{facts['number']}] {kind} {'KEYED' if facts['keyed'] else 'unkeyed'}"
                said = LEANS.search(facts["stem"])
                if said:
                    leaning.append(f"{name}: “{said.group(0)}”")
                if facts["keyed"] and facts["answer_images"]:
                    drawn.append(name)
                if facts["keyed"] and facts["stem_parts"]:
                    parts.append(f"{name}: {facts['stem_parts']}")

    print("\n## IMAGES INSIDE THESE EXERCISES")
    for module in holders:
        if module.exercises(*CHAPTER_KINDS):
            emit_exercise_images(chapter, module, CHAPTER_KINDS)
    for heading, rows in (
        ("EXERCISES THAT LEAN ON ANOTHER ONE (restate its data, never its answer)", leaning),
        ("KEYED EXERCISES WHOSE ANSWER HOLDS A DRAWING", drawn),
        ("KEYED EXERCISES WITH LETTERED PARTS (one item per part at least)", parts),
    ):
        print(f"\n## {heading}")
        for row in rows or ["(none)"]:
            print(f" - {row}" if rows else f" {row}")

    (additional, additional_keyed), (challenge, challenge_keyed) = counts["AP"], counts["CH"]
    keyed = additional_keyed + challenge_keyed
    print(f"\n## COUNTS FOR THE FOOTER: key equations {equations}; keyed exercises {keyed} (Additional Problems {additional_keyed}, "
          f"Challenge Problems {challenge_keyed}); omitted, with no printed answer, {additional + challenge - keyed} "
          f"(Additional Problems {additional - additional_keyed}, Challenge Problems {challenge - challenge_keyed})")


def main(argv):
    usage = (
        "usage: physics-prep.py inventory <chapter> [--json <out.json>]\n"
        "       physics-prep.py keys <moduleId>\n"
        "       physics-prep.py review <chapter>"
    )
    if len(argv) >= 3 and argv[1] == "inventory" and argv[2].isdigit():
        json_path = None
        if len(argv) == 5 and argv[3] == "--json":
            json_path = argv[4]
        elif len(argv) != 3:
            sys.exit(usage)
        inventory(BUNDLE, int(argv[2]), json_path)
    elif len(argv) == 3 and argv[1] == "keys":
        keys(BUNDLE, argv[2])
    elif len(argv) == 3 and argv[1] == "review" and argv[2].isdigit():
        review(BUNDLE, int(argv[2]))
    else:
        sys.exit(usage)


if __name__ == "__main__":
    main(sys.argv)
