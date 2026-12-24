#!/usr/bin/env python3
"""Render an OpenStax CNXML module as readable text with approximate LaTeX.

Authoring aid for the OpenStax source workflow: the pinned CNXML is the
semantic/transcription authority, but raw CNXML interleaves presentation
MathML that is hard to read while transcribing. This prints the module's
content with math converted to compact LaTeX-ish strings and the document
structure (sections, examples, Try Its, tables, figures) labelled. A linked
address and an embedded simulation print theirs as [LINK …] and [IFRAME …].

Usage:
    python3 tools/source/cnxml-preview.py sources/openstax/<bundle>/modules/<id>/index.cnxml

The output is a *preview*, not an authority: always reconcile the authored
page against the actual CNXML and the PDF. Math conversion is approximate by
design (it exists so a human can read the source, not so a machine can copy
it). Uses only the Python standard library.
"""
import re
import sys
import xml.etree.ElementTree as ET

M = '{http://www.w3.org/1998/Math/MathML}'

# What an <m:mover> sets over its base. Until December 23, 2026 (Physics 1
# gate rulings) every one printed as \overline, so University Physics's
# D = −5.0 î − 3.0 ĵ read as three overlined letters: a mean, or a segment.
# Anything not listed (a bar, a tilde, a label) still prints as \overline.
ACCENTS = {'→': r'\vec', '⟶': r'\vec', '\u20d7': r'\vec',
           '^': r'\hat', 'ˆ': r'\hat', '\u0302': r'\hat',
           '.': r'\dot', '˙': r'\dot', '\u0307': r'\dot',
           '..': r'\ddot', '¨': r'\ddot', '\u0308': r'\ddot'}
# The operators that take limits below and above. Another base (a column sum
# with a rule under it, a reaction arrow with its conditions) has no limits
# and prints its parts one after another.
LIMIT_OPERATORS = {'lim': r'\lim', 'max': r'\max', 'min': r'\min',
                   '∑': r'\sum', '∏': r'\prod', '∫': r'\int', '∬': r'\iint',
                   '∭': r'\iiint', '∮': r'\oint'}


def bare(e):
    """An element's characters with every space, printed or zero-width, gone."""
    return re.sub(r'[\s\u200b]+', '', ''.join(e.itertext()))


def mml(e):
    """Presentation MathML -> approximate LaTeX."""
    t = e.tag.replace(M, '')
    kids = list(e)
    txt = (e.text or '').strip()

    def kid(i):
        return mml(kids[i]) if i < len(kids) else ''

    def all_kids():
        return ''.join(mml(k) for k in kids)

    if t in ('math', 'mrow', 'mstyle', 'semantics', 'mpadded'):
        return all_kids()
    if t in ('mi', 'mn'):
        return txt
    if t == 'mo':
        rep = {'−': '-', '⁢': '', '⁡': '', '×': r'\times',
               '≤': r'\le', '≥': r'\ge', '≠': r'\ne',
               '±': r'\pm', '→': r'\to', '∞': r'\infty',
               '≅': r'\approx', '≈': r'\approx', '÷': r'\div',
               '∈': r'\in', '∣': r'\mid', '′': "'"}
        return rep.get(txt, txt)
    if t == 'mtext':
        return r'\text{' + txt + '}'
    if t == 'mspace':
        return ' '
    if t == 'mphantom':  # an invisible spacer: never printed
        return ''
    if t == 'mfrac':
        return r'\tfrac{' + kid(0) + '}{' + kid(1) + '}'
    if t == 'msqrt':
        return r'\sqrt{' + all_kids() + '}'
    if t == 'mroot':
        return r'\sqrt[' + kid(1) + ']{' + kid(0) + '}'
    if t == 'msup':
        return kid(0) + '^{' + kid(1) + '}'
    if t == 'msub':
        return kid(0) + '_{' + kid(1) + '}'
    if t == 'msubsup':
        return kid(0) + '_{' + kid(1) + '}^{' + kid(2) + '}'
    if t == 'mover':
        accent = ACCENTS.get(bare(kids[1])) if len(kids) > 1 else None
        return (accent or r'\overline') + '{' + kid(0) + '}'
    if t in ('munder', 'munderover') and kids and bare(kids[0]) in LIMIT_OPERATORS:
        over = '^{' + kid(2) + '}' if t == 'munderover' else ''
        return LIMIT_OPERATORS[bare(kids[0])] + '_{' + kid(1) + '}' + over
    if t == 'menclose' and 'strike' in e.get('notation', ''):  # a cancelled term
        return r'\cancel{' + all_kids() + '}'
    if t == 'mfenced':
        op, cl = e.get('open', '('), e.get('close', ')')
        sep = e.get('separators', ',') or ','
        return op + sep.join(mml(k) for k in kids) + cl
    if t == 'mtable':
        return (r' \begin{array}{l} '
                + r' \\ '.join(mml(r) for r in kids)
                + r' \end{array} ')
    if t == 'mtr':
        return ' & '.join(mml(c) for c in kids)
    return all_kids()


def render(e):
    """CNXML element -> readable labelled text."""
    t = re.sub(r'\{[^}]*\}', '', e.tag)

    if e.tag.startswith(M):
        return ' $' + mml(e).strip() + '$ '

    def inner():
        return (e.text or '') + ''.join(render(k) + (k.tail or '') for k in e)

    if t == 'title':
        return '\n\n### ' + inner().strip() + '\n'
    if t == 'figure':
        alt = next((m.get('alt', '') for m in e.iter()
                    if re.sub(r'\{[^}]*\}', '', m.tag) == 'media'), '')
        cap = next((((c.text or '') + ''.join(render(k) + (k.tail or '') for k in c)).strip()
                    for c in e if re.sub(r'\{[^}]*\}', '', c.tag) == 'caption'), '')
        frames = ''.join(render(k) for k in e.iter()
                         if re.sub(r'\{[^}]*\}', '', k.tag) == 'iframe')
        return f'\n[FIGURE {e.get("id", "")} | alt: {alt} | caption: {cap}]\n' + frames
    if t == 'media':
        # an image outside a <figure> — an exercise's own drawing, an answer
        # graph — printed nothing before December 20, 2026, and Calculus
        # Volume 1's 6.3 was ruled "the source prints no figure" from it
        src = next((i.get('src', '').rsplit('/', 1)[-1] for i in e
                    if re.sub(r'\{[^}]*\}', '', i.tag) == 'image'), '')
        frames = ''.join(render(k) for k in e.iter()
                         if re.sub(r'\{[^}]*\}', '', k.tag) == 'iframe')
        return f'\n[MEDIA {src} | alt: {e.get("alt", "")}]\n' + frames
    if t == 'iframe':  # an embedded simulation: its address is all there is to read
        return f'\n[IFRAME {e.get("src", "")}]\n'
    if t == 'link' and e.get('url'):  # an Interactive's redirect, which the author follows
        return f'{inner()} [LINK {e.get("url")}]'
    if t == 'table':
        return (f'\n[TABLE {e.get("id", "")} | summary: {e.get("summary", "")}]\n'
                + inner() + '\n[/TABLE]\n')
    if t == 'entry':
        return ' | ' + inner().strip()
    if t == 'row':
        return '\n' + inner()
    if t == 'note':
        return (f'\n\n>>> NOTE[{e.get("class", "")}] id={e.get("id", "")}\n'
                + inner().strip() + '\n<<< /NOTE\n')
    if t == 'example':
        return (f'\n\n=== EXAMPLE id={e.get("id", "")} ===\n'
                + inner().strip() + '\n=== /EXAMPLE ===\n')
    if t == 'exercise':
        return f'\n[EXERCISE id={e.get("id", "")}]\n' + inner().strip() + '\n'
    if t == 'problem':
        return '\nPROBLEM: ' + inner().strip() + '\n'
    if t == 'solution':
        return '\nSOLUTION: ' + inner().strip() + '\n'
    if t == 'section':
        return '\n' + inner()
    if t in ('term', 'emphasis'):
        return '**' + inner().strip() + '**'
    if t == 'list':
        return '\n' + inner()
    if t == 'item':
        return '\n  - ' + inner().strip()
    if t == 'footnote':
        return ''
    if t == 'newline':
        return '\n'
    if t == 'para':
        return '\n' + inner().strip() + '\n'
    return inner()


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__.strip())
    root = ET.parse(sys.argv[1]).getroot()
    body = next((c for c in root if c.tag.endswith('content')), None)
    if body is None:
        sys.exit('no <content> element found — is this a CNXML module?')
    text = render(body)
    text = re.sub(r'\n{3,}', '\n\n', text)
    text = re.sub(r'[ \t]{2,}', ' ', text)
    print(text)


if __name__ == '__main__':
    main()
