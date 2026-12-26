/**
 * <text-in> — short TEXT answer (a term, a name, a short phrase) with instant,
 * client-side feedback. The word-grading counterpart of <fill-in>: the math
 * component cannot take words at all (MathLive parses `undefined` as
 * `def\in ed`), so a vocabulary item is graded here by normalized exact match
 * against the keyed answer and its author-listed alternates
 * (assets/js/lib/text/check-text.mjs). No MathLive, no Compute Engine, no lazy
 * bundle: everything this element needs is in the shared components bundle.
 *
 * The shortcode (layouts/shortcodes/textin.html) renders the static shell:
 *   <text-in data-answer="hypothesis" data-accept="hypotheses" data-question="…">
 *     <div class="ap-textin">
 *       <p class="ap-textin-question">…</p>
 *       <noscript>…</noscript>
 *       <template data-slot="answer-display">…</template>
 *       <template data-slot="hint">…</template>
 *     </div>
 *   </text-in>
 * and this element adds the input row, feedback, and hint toggle. The
 * accessibility contract is <fill-in>'s: a named control before it is
 * interactive, `role=status` feedback, and focus retained on success.
 */
import { gradeText } from '../../lib/text/check-text.mjs';
import { equationHasStructure, previewChem } from '../../lib/text/check-chem.mjs';
import { plainMathText } from '../../lib/shared/speakable-label.mjs';
import { mountHintToggle } from '../../lib/shared/hint-toggle.mjs';
import { TONE } from '../../lib/shared/colors.mjs';
import { focusGuard } from '../../lib/shared/focus.mjs';
import { announceCorrect } from '../../lib/shared/item-events.mjs';


const MESSAGES = {
  idle: '',
  empty: 'Type an answer first.',
  incorrect: 'Not quite — try again.',
  form: 'Nearly — check the form of your answer.',
};

// How a formula or an equation is typed on a plain keyboard. The line sits
// under the field and is its description (aria-describedby): no stem has to
// spend a sentence on it, and it says nothing about the answer — so its
// examples are no item's key (a test reads every formula and equation key
// of the content against them: the first example, Mn3(PO4)2, was the key
// of a Check Your Learning item of Chemistry 2.7, and the second, SO4^2-,
// of an item of 14.1's conjugate-pair exercise: TeO3^2- is in no module of
// the book, November 30, 2026). The equation example
// shows every piece a learner is unsure how to type — a subscript, a group
// in parentheses, a charge, a coefficient, a state symbol (the first one,
// 2H2 + O2 -> 2H2O, showed neither a charge nor a state: chapter 4). An
// example that shows states reads as a demand for them, so the line says
// they are optional, which is how the grader reads a response (check-chem:
// a state is compared only where the learner typed one; November 14, 2026).
const GUIDE = {
  formula: 'Type subscripts as plain numbers and a charge after ^: Ca3(PO4)2, TeO3^2-.',
  'formula-complex': 'Type subscripts as plain numbers, a complex in square brackets, and its charge after ^: Na3[CrF6], [Ni(H2O)6]^2+.',
  'formula-nuclide': 'Type the mass number after ^ and the atomic number after _, before the symbol: ^14_6C.',
  'formula-nuclide-charge': 'Type the mass number after ^ and the atomic number after _, before the symbol, and the charge after ^ following the symbol: ^24_12Mg^2+.',
  'charge-after-symbol': 'Type the charge after ^ following the symbol: 24Mg^2+.',
  'formula-isotope': 'Type the mass number before the symbol: 14C.',
  'formula-isotope-charge': 'Type the mass number before the symbol and the charge after ^ following the symbol: 24Mg^2+.',
  'formula-complex-ligand': 'Type subscripts as plain numbers, a complex in square brackets with a ligand’s abbreviation as printed, and its charge after ^: [Ni(en)3]^2+.',
  equation: 'Type subscripts as plain numbers, a charge after ^, and the arrow as ->: Cu^2+(aq) + 2OH^-(aq) -> Cu(OH)2(s). The state symbols (s), (l), (g), and (aq) are optional.',
  'equation-condensed': 'Type subscripts as plain numbers, a double bond as = and a triple bond as #, and the arrow as ->: CH3CH=CH2 + Br2 -> CH3CHBrCH2Br. The state symbols (s), (l), (g), and (aq) are optional.',
  'equation-condensed-ionic': 'Type subscripts as plain numbers, a double bond as = and a triple bond as #, a charge after ^, and the arrow as ->: CH3CH2NH2 + H3O^+ -> CH3CH2NH3^+ + H2O. The state symbols (s), (l), (g), and (aq) are optional.',
  nuclear: 'Type each mass number after ^ and each atomic number after _, before the symbol, and the arrow as ->: ^9_4Be + ^4_2He -> ^12_6C + ^1_0n. Type a coefficient before the ^ and an electron’s or positron’s atomic number with its sign: 2^2_1H, ^0_-1.',
  'nuclear-greek': 'Type each mass number after ^ and each atomic number after _, before the symbol, and the arrow as ->: ^9_4Be + ^4_2He -> ^12_6C + ^1_0n. Type a coefficient before the ^ and an electron’s or positron’s atomic number with its sign: 2^2_1H, ^0_-1. A Greek letter may be typed as a word (alpha, beta, gamma).',
  condensed: 'Type subscripts as plain numbers, a branch in parentheses after its carbon, a double bond as = and a triple bond as #: CH3CH(CH3)CH=CH2.',
  'rate-law': 'Type each concentration in square brackets and an order after ^: rate = k[X]^3[Y]. Subscripts are plain numbers and a charge follows its ion: [S2O8^2-].',
  'mass-action': 'Type each concentration in square brackets, a power after ^, and a quotient with /: [X]^3[Y]/[Z]^(1/2). Subscripts are plain numbers and a charge follows its ion: [S2O8^2-].',
  'mass-action-rate-constants': 'Type each concentration in square brackets, a power after ^, and a quotient with /: [X]^3[Y]/[Z]^(1/2). Subscripts are plain numbers: k1, k-1.',
  'mass-action-constants': 'Type a power after ^ and a quotient with /: X^3/Y^(1/2). Subscripts are plain letters: Kc, KP.',
};
// A mass-action field's guide is the one for the symbols its key is written
// in — rate constants with number subscripts (12.6's k₁, k₋₁), equilibrium
// constants related to each other (13.2's "Write KP in terms of Kc, R, and
// T", which has no concentration to bracket), or concentrations alone. The
// line "Subscripts are plain numbers: k1, k-1" once stood under all three
// (November 29, 2026). The stem already names the symbols, so the choice
// says nothing the question does not.
// A formula key holding a complex's square brackets (19.2's coordination
// formulas) gets the line that shows a bracket, and every other formula field
// keeps the shorter one (December 10, 2026). A key printed with a ligand's
// abbreviation — (en), (ox), (EDTA), read by check-chem.mjs's LIGANDS — gets
// the line whose example holds one.
// An equation key whose species are condensed structural formulas with a
// bond drawn (chapter 20: CH₃CH₂OH ⟶ CH₂=CH₂ + H₂O) gets the line that says
// how to type a bond; its arrow is ⟶, so an = or ≡ in it is a bond. So does
// one with no bond drawn whose species the grader reads as a structure
// (check-chem.mjs's equationHasStructure: 20.1's CH₃CH₂CH₂CH₂CH₃ + 8O₂ ⟶
// 5CO₂ + 6H₂O), unless the key carries a charge or a state symbol: 14.1's
// CH₃CO₂H(aq) ⟶ H⁺(aq) + CH₃CO₂⁻(aq) needs the line that shows a charge, and
// 18.9's ZnCO₃(s) + 2CH₃COOH(aq) ⟶ … is an inorganic reaction printed with
// states (gate, December 10, 2026).
// Such a key that also carries a charge (20.4's CH₃NH₂ + H₃O⁺ ⟶ CH₃NH₃⁺ +
// H₂O, under a stem that asks for condensed formulas) gets the one line that
// says both: how to type a condensed formula and how to type a charge. Each
// of the two lines above left out what the other says (gate, December 11,
// 2026). A key with a state symbol and no bond is not read as condensed, as
// above: 14.1's CH₃CO₂H(aq) ⟶ H⁺(aq) + CH₃CO₂⁻(aq) keeps the ionic line.
// A nuclear equation key that prints a Greek letter (α, β, γ) gets the line
// that says it may be typed as a word; every other nuclear field keeps the
// shorter one, as a formula field without a bracket does (chapter 21,
// December 11, 2026).
// A formula key that is a nuclide or a particle — printed with a mass number
// before its symbol (2.3's ¹³³Cs⁺, 2.5's ²³₁₁Na, 21.1's ⁴⁵₂₅Mn⁺, 21.2's ¹₀n)
// — gets the line that says how a nuclide is typed, as the stem's closing
// does: both numbers where the key prints both, the mass number alone where
// it prints that, and the charge after the symbol where it carries one. The
// compound line ("Ca3(PO4)2, TeO3^2-") contradicted the closing (rendered-
// page readers of 21.1 and 21.2, December 11, 2026).
function guideFor(form, answer = '') {
  const key = String(answer);
  if (form === 'nuclear') return GUIDE[/[αβγ]/.test(key) ? 'nuclear-greek' : 'nuclear'];
  if (form === 'equation' && /[⁺⁻^]/.test(key) && (/[=≡]/.test(key) || (!/\((?:s|l|g|aq)\)/.test(key) && equationHasStructure(key)))) return GUIDE['equation-condensed-ionic'];
  if (form === 'equation' && /[=≡]/.test(key)) return GUIDE['equation-condensed'];
  if (form === 'equation' && !/[⁺⁻^]|\((?:s|l|g|aq)\)/.test(key) && equationHasStructure(key)) return GUIDE['equation-condensed'];
  if (form === 'formula' && /^[⁰¹²³⁴-⁹]/.test(key)) return GUIDE[`formula-${/^[⁰¹²³⁴-⁹]+[₊₋]?[₀-₉]/.test(key) ? 'nuclide' : 'isotope'}${/[⁺⁻]$/.test(key) ? '-charge' : ''}`];
  if (form === 'formula' && /\[/.test(key)) return GUIDE[/\((?:en|ox|EDTA)\)|(?:en|ox|EDTA)[\]\u2082-\u2089]/.test(key) ? 'formula-complex-ligand' : 'formula-complex'];
  if (form !== 'mass-action') return GUIDE[form];
  if (/k[\u2080-\u2089\u208B]/.test(key)) return GUIDE['mass-action-rate-constants'];
  if (/=.*K[A-Za-z]/.test(key)) return GUIDE['mass-action-constants'];
  return GUIDE[form];
}
// Every form whose field reads back what it has read ("Read as: 1s²2s²2p⁶").
const READ_BACK = ['formula', 'condensed', 'nuclear', 'equation', 'configuration', 'ordering', 'quantum-numbers', 'rate-law', 'mass-action', 'cell'];
// The pieces of a guide a line must not break inside: the arrow as typed,
// and each example (what follows the colon, up to its comma or period; a
// rate constant typed with its subscript, k-1, is one too).
const GUIDE_UNBROKEN = /->(?=:)|(?<=: |, )(?:[A-Z0-9[^]|rate = |k(?=[-\d]))[^,]*?[,.](?= |$)/g;
let guideCount = 0;

// Status → shared feedback tone (colors.mjs owns the palette fallbacks).
const COLOR = {
  correct: TONE.success,
  incorrect: TONE.error,
  empty: TONE.muted,
  form: TONE.warning,
};

class TextInElement extends HTMLElement {
  connectedCallback() {
    if (this._built) return;
    this._built = true;

    this.answer = this.dataset.answer || '';
    this.accept = this.dataset.accept || '';
    this.form = this.dataset.answerForm || '';
    this.guideText = guideFor(this.form, this.answer);
    // A nuclide's stem closes with how its numbers are typed, so the guide
    // does not say it again (outside review, December 24, 2026): it gives the
    // charge's place where the key carries one, and otherwise stands aside.
    if (this.guideText?.startsWith('Type the mass number') && /Type the mass number/.test(this.dataset.question || '')) {
      this.guideText = /[⁺⁻]$/.test(this.answer) ? GUIDE['charge-after-symbol'] : '';
    }
    this.status = 'idle';
    this.done = false;

    const wrap = this.querySelector('.ap-textin');
    this.wrap = wrap;

    const hintTpl = this.querySelector('template[data-slot="hint"]');
    this.hintHTML = hintTpl ? hintTpl.innerHTML : '';

    const form = document.createElement('form');
    form.className = 'ap-textin-row';

    const field = document.createElement('input');
    field.type = 'text';
    field.className = 'ap-textin-field';
    field.autocomplete = 'off';
    field.autocapitalize = 'off';
    field.spellcheck = false;
    field.placeholder = 'Your answer';
    // The question names the control (a description of the box — "Your
    // answer" — is not a name). Questions are prose by lint, so the plain
    // form is the final name; no speech serializer is needed.
    field.setAttribute('aria-label', plainMathText(this.dataset.question || '') || 'Text answer');
    field.addEventListener('input', () => {
      if (this.status !== 'idle') this._setStatus('idle');
      this._showReading();
    });
    this.field = field;

    const button = document.createElement('button');
    button.type = 'submit';
    button.className = 'ap-textin-check';
    button.textContent = 'Check';
    this.button = button;

    form.append(field, button);

    const feedback = document.createElement('p');
    feedback.className = 'ap-textin-feedback';
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    this.feedback = feedback;

    wrap.append(form);
    if ((READ_BACK.includes(this.form) || this.form === 'formula') && !this.guideText) {
      // A configuration, an ordering, a set of quantum numbers, or a cell
      // schematic has no guide: its stem closes with how to type it (the
      // lint holds the sentence), and the field reads back what it has
      // read, as a formula field does ("Read as: n = 4, l = 0, mₗ = 0,
      // mₛ = +1/2", "Read as: Mg | Mg²⁺ ‖ Ni²⁺ | Ni").
      field.autocorrect = 'off';
      const reading = document.createElement('p');
      reading.className = 'ap-textin-reading';
      reading.setAttribute('aria-hidden', 'true');
      this.reading = reading;
      wrap.append(reading);
    }
    if (this.guideText) {
      // A formula field shows what it has read, in the book's print, as the
      // learner types: "SO42-" is read back as SO₄²⁻ before it is checked.
      // The reading is not announced on every keystroke (aria-hidden); the
      // typing guide is the field's description.
      field.autocorrect = 'off';
      field.inputMode = 'text';
      const guide = document.createElement('p');
      guide.className = 'ap-textin-guide';
      guideCount += 1;
      guide.id = `ap-textin-guide-${guideCount}`;
      // The arrow and each example stay on one line: a browser breaks after
      // a hyphen, and the guide once showed "O2 -" over "> 2H2O" (found by
      // the rendered-page reading of Chemistry 4.1). The text is unchanged.
      const text = this.guideText;
      let done = 0;
      for (const match of text.matchAll(GUIDE_UNBROKEN)) {
        guide.append(text.slice(done, match.index));
        const whole = document.createElement('span');
        whole.className = 'ap-textin-example';
        whole.textContent = match[0];
        guide.append(whole);
        done = match.index + match[0].length;
      }
      guide.append(text.slice(done));
      field.setAttribute('aria-describedby', guide.id);
      const reading = document.createElement('p');
      reading.className = 'ap-textin-reading';
      reading.setAttribute('aria-hidden', 'true');
      this.reading = reading;
      wrap.append(reading, guide);
    }
    wrap.append(feedback);

    mountHintToggle(wrap, this.hintHTML);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this._runCheck();
    });
  }

  _runCheck() {
    if (this.done) return;
    const verdict = gradeText(this.field.value, this.answer, { accept: this.accept, form: this.form, question: this.dataset.question || '' });
    this._setStatus(verdict.status, verdict.message);
  }

  _showReading() {
    if (!this.reading) return;
    const read = previewChem(this.field.value, this.form);
    this.reading.textContent = read ? `Read as: ${read}` : '';
  }

  _setStatus(status, message) {
    this.status = status;
    if (status === 'correct') {
      this.done = true;
      // Capture focus containment before the lock, then hand focus to the
      // verdict so a keyboard or screen-reader user stays put (focus.mjs).
      const restoreFocus = focusGuard(this);
      this.field.readOnly = true;
      this.field.setAttribute('aria-readonly', 'true');
      this.feedback.textContent = 'Correct!';
      restoreFocus(this.feedback);
      this.button.disabled = true;
    } else {
      this.feedback.textContent = message || MESSAGES[status] || '';
    }
    this.feedback.style.color = COLOR[status] || 'inherit';
    if (status === 'correct') announceCorrect(this);
  }
}

if (!customElements.get('text-in')) {
  customElements.define('text-in', TextInElement);
}
