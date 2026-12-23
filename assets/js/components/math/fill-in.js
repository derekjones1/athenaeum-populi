/**
 * <fill-in> — free-response math question with instant, client-side feedback.
 * Vanilla Web Component for free-response grading. It keeps the interaction
 * framework-free and progressively enhances the build-time HTML shell.
 *
 * The shortcode (layouts/shortcodes/fillin.html) renders the static shell:
 *   <fill-in data-answer="\frac{5}{6}" data-answer-form="lowest-terms" ...>
 *     <div class="ap-fillin">
 *       <p class="ap-fillin-question"><!-- build-time KaTeX --></p>
 *       <template data-slot="answer-display">…</template>
 *       <template data-slot="hint">…</template>
 *     </div>
 *   </fill-in>
 * This element upgrades that shell with a MathLive field, a Check button and
 * feedback. If JS never loads, the question still renders — progressive
 * enhancement.
 *
 * MathLive and the answer checker (which pulls in the Compute Engine, ~1.9 MB)
 * live in a SEPARATE bundle (assets/js/engines/fillin-engine.js). This element loads it
 * at runtime by URL — injected at build time via js.Build `params` (@params) —
 * so it never touches the shared components bundle and loads only on pages that
 * actually use a <fill-in>.
 */
import { engineUrl } from '@params';
import { plainMathText, speakableMathText } from '../../lib/shared/speakable-label.mjs';
import { mountHintToggle } from '../../lib/shared/hint-toggle.mjs';
import { TONE } from '../../lib/shared/colors.mjs';
import { focusGuard } from '../../lib/shared/focus.mjs';
import { announceCorrect } from '../../lib/shared/item-events.mjs';
import { fractionHoldsSeparator, FRACTION_CARET_HELP } from '../../lib/math/fraction-caret.mjs';


const MESSAGES = {
  idle: '',
  empty: 'Type an answer first.',
  invalid: 'Couldn’t read that as math — fill in any empty boxes.',
  // `form` carries no default: the wording always comes from
  // describeAnswerForm(), so it names the shape the exercise actually asks for.
  form: '',
  incorrect: 'Not quite — try again.',
  // A right number with a unit word typed after it (checkAnswer 'unit'): the
  // question names the unit, so the learner enters the number alone.
  unit: 'Right number — enter it without the unit.',
  // `correct` is built per-instance (may include the answerDisplay).
};

// Status → shared feedback tone (colors.mjs owns the palette fallbacks).
const COLOR = {
  correct: TONE.success,
  incorrect: TONE.error,
  invalid: TONE.error,
  form: TONE.warning,
  unit: TONE.warning,
  empty: TONE.muted,
};

class FillInElement extends HTMLElement {
  connectedCallback() {
    if (this._built) return;
    this._built = true;

    this.answer = this.dataset.answer || '';
    this.answerMode = this.dataset.answerMode || 'expression';
    this.answerForm = this.dataset.answerForm || '';
    this.placeholder = this.dataset.placeholder || 'Your answer';
    this.status = 'idle';
    this.done = false;

    const wrap = this.querySelector('.ap-fillin');
    this.wrap = wrap;

    // Pull optional slotted content out of <template>s.
    const adTpl = this.querySelector('template[data-slot="answer-display"]');
    this.answerDisplayHTML = adTpl ? adTpl.innerHTML : '';
    const hintTpl = this.querySelector('template[data-slot="hint"]');
    this.hintHTML = hintTpl ? hintTpl.innerHTML : '';

    // --- input row: math-field + Check button -----------------------------
    const form = document.createElement('form');
    form.className = 'ap-fillin-row';

    const field = document.createElement('math-field');
    field.className = 'ap-fillin-field';
    // The template always emits data-question, so this fallback should
    // never be reached. It used to reuse the PLACEHOLDER string, which would
    // have labelled the field "Your answer" — a description of the box, not of
    // what it is for. Name the control instead.
    const fieldLabel = plainMathText(this.dataset.question || '') || 'Math answer';
    field.setAttribute('aria-label', fieldLabel);
    // MathLive focuses a separate textbox inside its shadow root. Label that
    // sink when MathLive mounts so it has the same accessible name as the host.
    // Keep this listener for reconnects because MathLive can rebuild the sink.
    field.addEventListener('mount', () => this._labelKeyboardSink());
    // ...and again on focus, because MathLive BLANKS the sink's aria-label as
    // it takes focus — the same reaction it has to `readonly` below. Labelling
    // only at mount left the element that actually receives the caret unnamed
    // from the first click onward, and it never self-healed on blur: a screen
    // reader announced an unnamed edit box for the rest of the session, on the
    // site's primary exercise type. `focusin` (not `focus`) because the event
    // is retargeted to the host as it crosses the shadow boundary, and after a
    // microtask so the re-label lands after MathLive's own handler has run.
    field.addEventListener('focusin', () => {
      queueMicrotask(() => this._labelKeyboardSink());
    });
    // MathLive reads the placeholder as LaTeX \text{...}.
    field.setAttribute('placeholder', `\\text{${this.placeholder}}`);
    this.field = field;

    const button = document.createElement('button');
    button.type = 'submit';
    button.className = 'ap-fillin-check';
    button.textContent = 'Check';
    button.disabled = true; // until MathLive + checker load
    this.button = button;

    form.append(field, button);

    const feedback = document.createElement('p');
    feedback.className = 'ap-fillin-feedback';
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    this.feedback = feedback;

    // --- typing help -------------------------------------------------------
    // One line, shown only while it applies: a comma, an equals sign,
    // or an inequality sign typed with the caret still under a fraction's bar
    // (lib/math/fraction-caret.mjs).
    // Its own polite region, so it is said once when it appears and the
    // verdict line stays the verdict's.
    const help = document.createElement('p');
    help.className = 'ap-fillin-help';
    help.setAttribute('role', 'status');
    this.help = help;

    wrap.append(form, help, feedback);

    // --- optional hint toggle --------------------------------------------
    // --- optional hint toggle (shared; see lib/shared/hint-toggle.mjs) ----
    mountHintToggle(wrap, this.hintHTML);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._runCheck();
    });

    this._loadEngine();
  }

  async _loadEngine() {
    // Runtime import of the separate engine bundle (MathLive + grader). The
    // URL is a build-time constant, so esbuild leaves this as a real import().
    try {
      const engine = await import(engineUrl);
      const { mathlive, checkAnswer, ce, describeAnswerForm, describeFormFeedback, describeIncorrectFeedback } = engine;
      // The form requirement is phrased next to the predicates that enforce
      // it, so the feedback and the rule can never drift apart.
      if (this.answerForm) this._formMessage = describeAnswerForm(this.answerForm);
      // A 'form' verdict is phrased for the response in hand: an unworked
      // calculation is told to finish it, any other shape gets the sentence above.
      this._describeForm = describeFormFeedback;
      // An 'incorrect' verdict the grader can say something about: a measured
      // quantity a unit or two outside its allowance.
      this._describeMiss = describeIncorrectFeedback;
      // No sound assets are shipped — silence the virtual keyboard.
      mathlive.MathfieldElement.soundsDirectory = null;
      // Field and grader share ONE Compute Engine so they can never disagree
      // about how input parses.
      mathlive.MathfieldElement.computeEngine = ce;
      this._check = checkAnswer;
      // A measured quantity is one numeral, and the only superscript in it is
      // a power of ten — usually of two digits (10²³, 10⁻¹⁹). MathLive's smart
      // superscript leaps out of an exponent after ONE digit, which suits
      // `x^2+3x` and turns a typed `6.022*10^23` into 10² followed by a 3.
      // Here every digit typed after `^` stays in the exponent. Set after the
      // import, when <math-field> is defined and the property is its own.
      if (/(?:^|\s)(?:sig-figs|decimal-places):/.test(this.answerForm)) this.field.smartSuperscript = false;

      // MathLive has a shortcut for five of the six hyperbolic functions and
      // none for the cosecant: a typed `csch` became `\csc h`.
      // It also reads a shortcut that straddles a function and its argument:
      // `xsint` came out as x, s and an integral sign (`int`), `arcsint` the
      // same, and `sinnt`, `tannt`, `lnnt` as an intersection (`nn`). Each
      // function with that letter after it is a longer match, so it wins.
      this.field.inlineShortcuts = {
        ...this.field.inlineShortcuts,
        csch: '\\operatorname{csch}',
        sint: '\\sin t', sintheta: '\\sin\\theta', sinn: '\\sin n',
        arcsint: '\\arcsin t', arcsintheta: '\\arcsin\\theta', arcsinn: '\\arcsin n',
        tann: '\\tan n', arctann: '\\arctan n', lnn: '\\ln n',
      };

      // Replace the interim label (raw TeX minus delimiters) with spoken
      // math now the serializer is here — BEFORE the Check button enables,
      // so "ready" implies the accessible name is final.
      try {
        const spoken = speakableMathText(
          this.dataset.question || '',
          mathlive.convertLatexToSpeakableText,
        );
        if (spoken) {
          this.field.setAttribute('aria-label', spoken);
          this._labelKeyboardSink();
        }
      } catch (error) {
        // The interim label is imperfect but present; never block grading
        // on speech serialization.
        console.warn('Fill-in spoken label failed', error);
      }

      // Enter inside the field (incl. virtual keyboard) fires an input event
      // with data "insertLineBreak" — route it to a check.
      this.field.addEventListener('input', (e) => {
        if (e.data === 'insertLineBreak') {
          this._runCheck();
          return;
        }
        if (this.status !== 'idle') this._setStatus('idle');
        this._showTypingHelp();
      });

      this.button.disabled = false;
    } catch (error) {
      console.error('Fill-in exercise failed to load', error);
      this.feedback.setAttribute('role', 'alert');
      this.feedback.textContent = 'This exercise could not load. Please reload the page and try again.';
      this.feedback.style.color = COLOR.invalid;
    }
  }

  /** Show the typing help while the field holds what it describes; empty otherwise. */
  _showTypingHelp() {
    const text = !this.done && fractionHoldsSeparator(this.field.value ?? '') ? FRACTION_CARET_HELP : '';
    if (this.help.textContent !== text) this.help.textContent = text;
  }

  _runCheck() {
    if (this.done || !this._check) return;
    const latex = this.field.value ?? '';
    // Shape is judged only after value equality, inside checkAnswer. An earlier
    // short-circuit here (the retired `requireExpanded`) reported 'form' before
    // the value was ever compared, so a learner with a WRONG answer containing
    // parentheses was told "That value is right". Keep the ordering in one
    // place.
    // The question goes along: a measured quantity's field does not answer a
    // number of its own stem "that value is right" (check-answer.mjs stemEcho).
    // `accept` holds further keys, `;;`-separated, graded as the key is.
    const status = this._check(latex, this.answer, { mode: this.answerMode, form: this.answerForm, question: this.dataset.question || '', accept: this.dataset.accept || '', variables: this.dataset.variables || '' });
    // The key goes along too: a right solution set typed in the other
    // notation earns 'form' with no answerForm declared, and its sentence
    // ("now write it in interval notation") is read off the key.
    this._setStatus(
      status,
      status === 'form' && this._describeForm
        ? this._describeForm(latex, this.answerForm, this.answer) || this._formMessage
        : this._formMessage,
      status === 'incorrect' && this._describeMiss ? this._describeMiss(latex, this.answerForm, this.answer) : '',
    );
  }

  /**
   * Give MathLive's shadow keyboard sink the same accessible name as the host.
   * MathLive focuses that separate span rather than the host, so without this
   * the thing that actually takes focus is unnamed.
   */
  _labelKeyboardSink() {
    const label = this.field?.getAttribute('aria-label');
    if (!label) return;
    this.field.shadowRoot
      ?.querySelector('[part~="keyboard-sink"]')
      ?.setAttribute('aria-label', label);
    this._labelShadowControls();
  }

  /**
   * MathLive's two icon buttons inside the shadow root — the virtual-keyboard
   * toggle and the menu — carry `role="button"` and no accessible name at
   * all: no text, no `aria-label`, no `title`. Their tooltip lives in a custom
   * `data-tooltip` attribute, which the accessible-name computation does not
   * read, so assistive tech announced an unnamed button. They are out of the
   * desktop tab order (`tabindex="-1"`), but they are visible 34x34 controls
   * that grow on touch, where the keyboard toggle is the only way to open the
   * math keyboard — exactly the population that needs the name. Borrow the
   * tooltip MathLive already localized rather than inventing a second string.
   */
  _labelShadowControls() {
    for (const part of ['virtual-keyboard-toggle', 'menu-toggle']) {
      const control = this.field?.shadowRoot?.querySelector(`[part~="${part}"]`);
      const tooltip = control?.getAttribute('data-tooltip');
      if (control && tooltip && !control.getAttribute('aria-label')) {
        control.setAttribute('aria-label', tooltip);
      }
    }
  }

  /**
   * Turn the answered field from an input into a rendered result.
   *
   * `readonly` alone leaves MathLive in an incoherent accessible state, and it
   * was never scanned because no axe run had ever graded an exercise first:
   *
   *   - the host `<math-field>` carries no role of its own, so once it is no
   *     longer editable its `aria-label` is a prohibited attribute and the
   *     name is dropped entirely;
   *   - MathLive BLANKS the shadow keyboard sink's `aria-label` in reaction to
   *     `readonly`, leaving a `role="textbox"` with no accessible name exactly
   *     where the learner had been typing.
   *
   * A finished exercise is a rendered answer, not an input: name the host with
   * `role="math"`, and take the sink out of the accessibility tree and the tab
   * order so the host is not a non-interactive element wrapping a focusable
   * one. Re-applied on the next frame because MathLive's own reaction to
   * `readonly` lands after this synchronous call.
   */
  _lockFieldForDisplay() {
    const apply = () => {
      if (!this.field) return;
      this.field.setAttribute('role', 'math');
      const sink = this.field.shadowRoot?.querySelector('[part~="keyboard-sink"]');
      if (!sink) return;
      sink.setAttribute('contenteditable', 'false');
      sink.removeAttribute('role');
      sink.removeAttribute('tabindex');
      // Every ARIA attribute MathLive put there describes a textbox
      // (`aria-autocomplete`, `aria-multiline`, the blanked `aria-label`).
      // With the role gone they are all prohibited, so drop the set rather
      // than chase the members one by one as MathLive changes them.
      for (const attribute of [...sink.attributes]) {
        if (attribute.name.startsWith('aria-')) sink.removeAttribute(attribute.name);
      }
    };
    apply();
    requestAnimationFrame(apply);
  }

  _setStatus(status, formMessage, missMessage = '') {
    this.status = status;
    if (status === 'correct') {
      this.done = true;
      // Capture focus containment BEFORE readonly/lock tears the focused
      // MathLive sink down, then hand focus to the verdict (focus.mjs).
      const restoreFocus = focusGuard(this);
      this.field.setAttribute('readonly', '');
      this._lockFieldForDisplay();
      // One right answer is named: the key, as its answerDisplay writes it.
      this.feedback.innerHTML = this.answerDisplayHTML
        ? `Correct — ${this.answerDisplayHTML}.`
        : 'Correct!';
      restoreFocus(this.feedback);
      this.button.disabled = true;
    } else {
      this.feedback.textContent = (status === 'form' && formMessage) || (status === 'incorrect' && missMessage) || MESSAGES[status] || '';
    }
    this.feedback.style.color = COLOR[status] || 'inherit';
    this._showTypingHelp();
    if (status === 'correct') announceCorrect(this);
  }
}

if (!customElements.get('fill-in')) {
  customElements.define('fill-in', FillInElement);
}
