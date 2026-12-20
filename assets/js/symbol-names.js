/**
 * Site chrome: the name of a Greek letter or a sign, shown over it.
 *
 * A learner who meets θ in a formula and does not know it is "theta" cannot
 * say the line to themselves, ask about it, or search for it (Derek,
 * December 13, 2026) — and the same holds for ∑, ∂, and ∈. The page where a
 * book first prints one names it in a box (layouts/_partials/symbol-intro.html),
 * but it is used on every page after that one. So: rest the pointer on any
 * Greek letter or named sign, or tap it, and its name and how to say or
 * read it appear over it —
 *
 *     theta · say “THAY-tuh”
 *     summation sign · read “the sum of” (a large capital sigma)
 *
 * No markup carries this. The characters are found where they are — a
 * KaTeX glyph, a word of prose ("β-lactam"), a table cell, a label drawn in
 * a figure — by asking which character is under the pointer, so nothing is
 * added to a page and nothing an exercise is hashed or graded by changes.
 * The names are data/greek-letters.json and data/math-symbols.json, the
 * files the box reads, handed to this bundle through js.Build's params.
 *
 * Finding the character. `elementFromPoint` gives the element under the
 * pointer, and a character is one of its text nodes' whose own box (a
 * one-character Range) holds the point. Three cases need more than the
 * element's own text:
 *   - In a formula the element is often not the glyph. KaTeX stacks a
 *     fraction or an exponent from rows that carry tall invisible struts,
 *     and a strut painted later wins the hit test over the glyph beside it
 *     (custom.css tells the same story for a multiple-choice button). So
 *     inside `.katex-html` every glyph of that one formula is measured.
 *   - A multiple-choice option takes no pointer events below the button,
 *     so the element is the button and the character is deeper.
 *   - KaTeX has no single character for some signs. It prints ≠ as a
 *     stroke and an equals sign, ∉ as ∈ and a slash, Å as an A under a
 *     ring, ℝ as an R in a double-struck face. So the glyphs of the formula
 *     are read in order and a composed sign is recognised from its parts
 *     (nameSpans, lib/shared/symbol-names.mjs): the pointer on any part
 *     shows the sign's name, never the name of a part.
 * All are one rule: read the characters of the small subtree under the
 * pointer in order, and give up on a large one (the pointer is over a
 * margin of the article, not over text).
 *
 * Who gets it. A mouse or pen after a short rest, so a pointer crossing a
 * line of trigonometry does not flicker; a finger on tap, except on a link
 * or a control, where the tap already means something. Screen readers are
 * not told: they read θ as "theta" and ∑ as "sum" from the MathML already,
 * and the name box is `aria-hidden`. Escape, a scroll, or a press anywhere
 * takes the name away; the pointer can move onto the name itself without
 * losing it (WCAG 1.4.13).
 *
 * The name is a `popover` where the browser has one, so it is drawn over an
 * open dialog (the figure viewer, an appendix opened in place) rather than
 * under it; elsewhere it is a fixed box with a high z-index.
 */

import { greekLetters, mathSymbols } from '@params';
import { ZERO_WIDTH, nameSpans, placeTip, symbolIndex } from './lib/shared/symbol-names.mjs';

/** How long the pointer rests on a letter before its name appears. */
const REST_MS = 300;
/** How long the name outlasts the pointer leaving the letter — time to reach the name. */
const LINGER_MS = 200;
/** A subtree with more text nodes than this is not "the text under the
 * pointer". The longest display block of the library's math is well inside it. */
const MAX_TEXT_NODES = 1500;
/** A touch that ends this near where it began, this soon, is a tap. */
const TAP_SLOP_PX = 10;
const TAP_MS = 600;
/** Where a character is never looked for: fields the learner types in, and the name itself. */
const NEVER = 'input, textarea, select, math-field, [contenteditable]:not([contenteditable="false"]), .ap-symbol-tip';
/** Where a tap already means something. */
const TAPPABLE = 'a[href], button, summary, label, [role="button"], [role="option"], [role="radio"], [role="checkbox"], [role="tab"]';
/** The layers of a formula a reader does not see. */
const UNSEEN = '.katex-mathml, annotation, script, style, template';

/** A formula's glyph is a text node of a character or two. A longer node
 * with nothing outside ASCII is prose, and is not read. */
const NOT_ASCII = /[^\x00-\x7f]/;
const GLYPH_LENGTH = 2;
/** Stands where prose was passed over, so no sign is composed across it. */
const GAP = { char: ' ', node: null, offset: 0, length: 0 };

const names = symbolIndex(greekLetters, mathSymbols);

let tip = null;
let range = null;
/** The letter or sign whose name is showing: { entry, rect }. */
let shown = null;
/** The letter the pointer is resting on, waiting out REST_MS. */
let pending = null;
let restTimer = 0;
let lingerTimer = 0;
let frame = 0;
let pointer = null;
/** The touch now down: { id, x, y, at }. */
let touch = null;

function within(rect, x, y, slack = 1) {
  return x >= rect.left - slack && x <= rect.right + slack && y >= rect.top - slack && y <= rect.bottom + slack;
}

/** The printed characters of a text node, one entry each: a double-struck
 * letter as the character it stands for, KaTeX's zero-width space left out. */
function glyphsOf(node, into) {
  const data = node.data;
  const struck = node.parentElement.classList.contains('mathbb');
  if (!struck && data.length > GLYPH_LENGTH && !NOT_ASCII.test(data)) {
    into.push(GAP);
    return;
  }
  for (let offset = 0; offset < data.length;) {
    const char = String.fromCodePoint(data.codePointAt(offset));
    if (char !== ZERO_WIDTH) into.push({ char: (struck && names.bb.get(char)) || char, node, offset, length: char.length });
    offset += char.length;
  }
}

/** The named letter or sign drawn at a point of the window, or null: { entry, rect }. */
function letterAt(x, y) {
  const top = document.elementFromPoint(x, y);
  if (!top || top.closest(NEVER)) return null;
  const scope = top.closest('.katex-html') || top;

  // Every printed character of the subtree, in order — unless the subtree
  // is large, when only the element's own text is read.
  let glyphs = [];
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => (node.nodeType === Node.ELEMENT_NODE && node.matches(UNSEEN)
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  let visited = 0;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    visited += 1;
    if (visited > MAX_TEXT_NODES) {
      glyphs = [];
      for (const child of top.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) glyphsOf(child, glyphs);
      }
      break;
    }
    glyphsOf(node, glyphs);
  }

  range ||= document.createRange();
  for (const span of nameSpans(glyphs.map((glyph) => glyph.char), names)) {
    for (const glyph of glyphs.slice(span.start, span.start + span.length)) {
      range.setStart(glyph.node, glyph.offset);
      range.setEnd(glyph.node, glyph.offset + glyph.length);
      for (const rect of range.getClientRects()) {
        if (rect.width > 0 && rect.height > 0 && within(rect, x, y)) return { entry: span.entry, rect };
      }
    }
  }
  return null;
}

function build() {
  const box = document.createElement('div');
  box.className = 'ap-symbol-tip';
  box.setAttribute('aria-hidden', 'true');
  if ('popover' in HTMLElement.prototype) box.popover = 'manual';
  else box.hidden = true;
  const name = document.createElement('span');
  name.className = 'ap-symbol-tip-name';
  const say = document.createElement('span');
  say.className = 'ap-symbol-tip-say';
  box.append(name, say);
  document.body.append(box);
  return { box, name, say };
}

function show(letter) {
  tip ||= build();
  clearTimeout(lingerTimer);
  tip.name.textContent = letter.entry.name;
  tip.say.textContent = letter.entry.how;
  if (tip.box.popover) {
    // Shown again each time, so the name is above a dialog opened since.
    if (tip.box.matches(':popover-open')) tip.box.hidePopover();
    tip.box.showPopover();
  } else {
    tip.box.hidden = false;
  }
  const place = placeTip(
    letter.rect,
    { width: tip.box.offsetWidth, height: tip.box.offsetHeight },
    { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight },
  );
  tip.box.style.left = `${place.left}px`;
  tip.box.style.top = `${place.top}px`;
  shown = letter;
}

function hide() {
  clearTimeout(restTimer);
  clearTimeout(lingerTimer);
  pending = null;
  if (!shown || !tip) return;
  shown = null;
  if (tip.box.popover) {
    if (tip.box.matches(':popover-open')) tip.box.hidePopover();
  } else {
    tip.box.hidden = true;
  }
}

/** What the pointer is over now, read once per frame. */
function probe() {
  frame = 0;
  if (!pointer) return;
  const { x, y } = pointer;
  if (shown && within(shown.rect, x, y)) {
    clearTimeout(lingerTimer);
    lingerTimer = 0;
    return;
  }
  // On the name itself: it stays.
  if (shown && tip.box.contains(document.elementFromPoint(x, y))) {
    clearTimeout(lingerTimer);
    lingerTimer = 0;
    return;
  }
  const letter = letterAt(x, y);
  if (!letter) {
    clearTimeout(restTimer);
    pending = null;
    if (shown && !lingerTimer) lingerTimer = setTimeout(() => { lingerTimer = 0; hide(); }, LINGER_MS);
    return;
  }
  // From one letter straight to the next: no second wait.
  if (shown) {
    show(letter);
    return;
  }
  if (pending && within(pending.rect, x, y)) return;
  clearTimeout(restTimer);
  pending = letter;
  restTimer = setTimeout(() => {
    const resting = pending;
    pending = null;
    if (resting && pointer && within(resting.rect, pointer.x, pointer.y)) show(resting);
  }, REST_MS);
}

function init() {
  if (!names.byChar.size) return;
  // The box that introduces a letter says the name can be had again by
  // pointing; that is true from here on.
  for (const line of document.querySelectorAll('.ap-symbol-intro-tip')) line.hidden = false;

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    pointer = { x: event.clientX, y: event.clientY };
    if (!frame) frame = requestAnimationFrame(probe);
  }, { passive: true });
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') {
      touch = event.isPrimary ? { id: event.pointerId, x: event.clientX, y: event.clientY, at: event.timeStamp } : null;
      return;
    }
    // A press starts a selection, a drag, or a click: the name is in the way.
    if (!(tip && tip.box.contains(event.target))) hide();
  }, { passive: true });
  // The mouse has left the window. A finger "leaves" every element the
  // moment it lifts, which is when a tap has just shown a name.
  document.documentElement.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    pointer = null;
    hide();
  });
  window.addEventListener('blur', () => { pointer = null; hide(); });
  // The letter moves and the name would not: capture, to hear a scroll
  // inside a table or a dialog as well as the page's.
  document.addEventListener('scroll', hide, { passive: true, capture: true });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') hide(); });

  // A finger has no rest state: a tap on a letter shows its name, a tap on
  // the same letter or anywhere else takes it away. The tap is read from the
  // touch's own pointer events, not from `click`: Safari on a phone sends no
  // click to the document for a tap on plain text. A touch that became a
  // scroll ends in `pointercancel`, never here.
  document.addEventListener('pointerup', (event) => {
    if (event.pointerType !== 'touch') return;
    const began = touch;
    touch = null;
    if (!began || began.id !== event.pointerId || event.timeStamp - began.at > TAP_MS
      || Math.hypot(event.clientX - began.x, event.clientY - began.y) > TAP_SLOP_PX) return;
    const was = shown;
    hide();
    const target = document.elementFromPoint(event.clientX, event.clientY);
    if (!target || target.closest(TAPPABLE)) return;
    const letter = letterAt(event.clientX, event.clientY);
    if (letter && !(was && was.entry === letter.entry && within(was.rect, event.clientX, event.clientY))) show(letter);
  }, { passive: true });
  document.addEventListener('pointercancel', () => { touch = null; }, { passive: true });
}

if (typeof document !== 'undefined') init();
