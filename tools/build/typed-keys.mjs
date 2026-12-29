/**
 * Type every graded item's key into the real component, the way a learner
 * with a plain keyboard would, and report what the page says.
 *
 * verify-section and verify:replay grade a key through the grader in Node.
 * What only a browser shows is what the FIELD makes of the keystrokes before
 * the grader sees them: MathLive leaving an exponent after one digit, a "/"
 * swallowing a number into a fraction, a typed letter x for the times sign
 * read as a unit (November 14, 2026: 55 scientific-notation fill-ins
 * answered a right number with a bare "Not quite"). The browser suite types
 * one page's keys (1.6); this types a whole book's, and is run at a
 * chapter's close-out rather than in CI, since its time grows with the book.
 *
 *   npm run build
 *   npm run serve:public &                         # port 1315
 *   npm run verify:typed -- [routeFilter] [--variants] [--book <path>] [--out file.json]
 *
 * Default pass: each fill-in's key as digits, sign, point and `*10^n`; each
 * formula or equation by the field's own typing guide (`TeO3^2-`, `->`,
 * `^23_11Na`), and each `accept` member of an equation field the same way
 * (one record each, kind "accept-member …"); each plain text-in as keyed; each multiple choice by its
 * keyed option; each sort-into-bins by picking up every label and placing
 * it in its keyed bin, then Check (one item per sortbins, as the solve and
 * the ledger count it). Items inside a follow-up are reached by answering
 * their gate first, in page order. Exit 1 when any key is not graded
 * correct.
 *
 * An electron configuration, an ordering, a set of quantum numbers, or a
 * rate law is typed as typed-writings.mjs says: pass A as its stem's closing sentence
 * asks, --variants every second writing in turn (unspaced, caret, shell
 * order; `>`, a comma list; the other spin, another mₗ, a comma list, the
 * labelled writing, a decimal spin, and four wrong sets whose messages are
 * listed — a kind that starts "wrong-"; a rate law's factors reversed with no
 * "rate =" and each order a plain number, `k[Cl2][NO]2`).
 *
 * A condensed structural formula (`answerForm="condensed"`, chapter 20) is
 * typed as its guide says in pass A (`CH3CH=CHCH3`, `#` for ≡); --variants
 * types another writing of the same structure (typed-writings.mjs
 * `condensedWritings`: its bonds left out, or a branch moved), which must
 * also be right.
 *
 * A nuclear equation (`answerForm="nuclear"`, chapter 21), and a particle
 * keyed alone in a formula item, is typed as its guide says in pass A
 * (`^27_13Al + ^4_2He -> ^30_15P + ^1_0n`); --variants types the atomic
 * number first, `p` for ¹₁H, and the words `alpha` and `beta`
 * (typed-writings.mjs `nuclearWritings`), which must also be right.
 *
 * A charge fill-in (`whole-number charge`) is typed number first ("4+");
 * --variants types it sign first ("+4"), which the field calls an oxidation
 * number's writing (form).
 *
 * A symbolic key (`A+B`) and a vector in angle brackets are typed by
 * type-keys.mjs's rules (`keystrokesFor`). --variants types Physics's answer
 * shapes in several writings each (`shapeVariants`; docs/subjects/physics.md,
 * "Answer shapes"), one record a writing, each with the verdict the playbook
 * promises: one that gets another is listed as a FINDING.
 *
 * --variants: a second ordinary way of writing each answer instead — the
 * letter x for the times sign, a logarithm's name before it ("pH=4.74"), a whole-number zero as "0.000", an en dash for a negative key's minus, a leading "+" on an oxidation state, no
 * leading zero, a thousands comma, a charge typed bare with no state
 * symbols (and a fractional coefficient as its decimal, 1.5 for 3⁄2), a name in lower case (a sortbins has no second writing: it is
 * placed as keyed in both passes). Not every variant must be right (that is a
 * judgment); each one that is not is listed with the page's feedback, so a
 * bare "Not quite" on a reasonable writing is seen.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { cellWritings, changeInXWritings, chargeWritings, condensedWritings, configurationWritings, massActionWritings, nuclearWritings, orderingWritings, quantumWritings, rateLawWritings } from './typed-writings.mjs';
import { keystrokesFor } from './type-keys.mjs';
import { CHAPTER_REVIEW_FILE } from '../lib/books.mjs';
import { isParticleKey } from '../../assets/js/lib/text/check-nuclear.mjs';

/** The forms typed in several writings, each by its writer. */
const WRITINGS = { configuration: configurationWritings, ordering: orderingWritings, 'quantum-numbers': quantumWritings, 'rate-law': rateLawWritings, 'mass-action': massActionWritings, cell: cellWritings };
const REPO = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '');
const BASE = process.env.BASE_URL || 'http://127.0.0.1:1315';
const args = process.argv.slice(2);
const flag = (name) => { const at = args.indexOf(name); return at < 0 ? null : args.splice(at, 2)[1]; };
const book = (flag('--book') || 'physical-sciences/chemistry').replace(/^\/|\/$/g, '');
const outFile = flag('--out');
const variants = args.includes('--variants');
const pass = variants ? 'B' : 'A';
const filter = args.find((arg) => !arg.startsWith('--')) || '';

function routes() {
  const root = `${REPO}/public/${book}`;
  const out = [];
  for (const chapter of fs.readdirSync(root, { withFileTypes: true })) {
    if (!chapter.isDirectory()) continue;
    if (/^knowledge-check/.test(chapter.name)) out.push(`/${book}/${chapter.name}/`);
    if (!/^\d\d-/.test(chapter.name)) continue;
    for (const section of fs.readdirSync(path.join(root, chapter.name), { withFileTypes: true })) {
      if (section.isDirectory() && (/^\d\d-/.test(section.name) || section.name === CHAPTER_REVIEW_FILE.replace(/\.md$/, ''))) out.push(`/${book}/${chapter.name}/${section.name}/`);
    }
  }
  return out.sort().filter((r) => r.includes(filter));
}

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** A formula or equation key in Unicode print, typed on a plain keyboard. */
// A fractional coefficient (5.3's formation equations) is typed as the
// equation field's stem says, "1/2"; the variant pass types its decimal.
const GLYPHS = { '½': [1, 2], '⅓': [1, 3], '⅔': [2, 3], '¼': [1, 4], '¾': [3, 4] };
function asciiChem(key, { caret = true, states = true, decimal = false } = {}) {
  const fraction = (top, bottom) => (decimal ? String(Number(top) / Number(bottom)) : `${top}/${bottom}`);
  let text = key
    .replace(/[½⅓⅔¼¾]/g, (glyph) => fraction(...GLYPHS[glyph]))
    .replace(/(\d+)\u2044(\d+)/g, (_, top, bottom) => fraction(top, bottom))
    // A nuclide with both numbers: ²³₁₁Na is typed ^23_11Na.
    .replace(/([⁰¹²³⁴-⁹]+)([₀-₉]+)(?=[A-Z])/g, (_, a, b) => '^' + [...a].map((c) => SUP.indexOf(c)).join('') + '_' + [...b].map((c) => SUB.indexOf(c)).join(''))
    .replace(/[₀-₉]/g, (c) => SUB.indexOf(c))
    .replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, (run, offset, whole) => {
      const plain = [...run].map((c) => (c === '⁺' ? '+' : c === '⁻' ? '-' : SUP.indexOf(c))).join('');
      // A mass number stands before its symbol and is typed as plain digits.
      const before = whole[offset - 1];
      if (/^\d+$/.test(plain) && (offset === 0 || /[\s(+]/.test(before))) return plain;
      return (caret ? '^' : '') + plain;
    })
    .replace(/⟶|→/g, '->').replace(/⇌/g, '<=>').replace(/[·•]/g, '.').replace(/−/g, '-')
    // A triple bond (chapter 20's condensed formulas) is typed as #, as the field's guide says.
    .replace(/≡/g, '#');
  if (!states) text = text.replace(/\((?:s|l|g|aq)(?:, ?[a-z]+)?\)/g, '');
  return text;
}

/** A hybridization label as the page keys it: sp, sp², sp³, sp³d, sp³d². */
const HYBRID_LABEL = /^sp[²³]?(?:d²?)?$/;

/** MathLive keystrokes for a fill-in's key; `→` is the right arrow. null for a key with none. */
export function keysFor(answer) {
  let m = answer.match(/^(-?[\d.]+)\\times10\^\{(-?\d+)\}$/);
  if (m) return `${m[1]}*10^${m[2]}`;
  m = answer.match(/^10\^\{(-?\d+)\}$/);
  if (m) return `10^${m[1]}`;
  // A change in an ICE table, an expression in x (13.4): "-2x", "4x/3".
  const change = changeInXWritings(answer);
  if (change) return change.keys;
  if (/^-?[\d.]+$/.test(answer)) return answer;
  // A symbolic key, or a vector in angle brackets (Physics 1, 2.1 and 2.2).
  return answer ? keystrokesFor(answer) : null;
}

/** How many decimals a number is printed with: 1 for 7.3, 0 for 40. */
const places = (number) => (number.split('.')[1] ?? '').length;

/**
 * The writings of one of Physics's answer shapes, `{ keys, kind, expect }`
 * each, `expect` the verdict docs/subjects/physics.md promises; [] for an
 * item of any other shape. `closing` is the stem's last sentence.
 */
export function shapeVariants(answer, { form = '', closing = '' } = {}) {
  const vector = /^\\langle ?(-?[\d.]+(?:,-?[\d.]+){1,2})\\rangle$/.exec(answer);
  if (vector && /(?:^|\s)sig-figs:/.test(form)) {
    const parts = vector[1].split(',');
    const unitVectors = (numbers) => numbers.map((number, at) => (Number(number) === 0 ? '' : `${number.startsWith('-') ? '' : '+'}${number}${'ijk'[at]}`)).join('').replace(/^\+/, '');
    // One figure more than the key, rounding back to it: 8.7 as 8.72, -10 as -10.2.
    const longer = parts.map((number) => (Number(number) === 0 ? number : `${number}${number.includes('.') ? '' : '.'}2`));
    return [
      { keys: unitVectors(parts), kind: 'unit-vectors', expect: 'correct' },
      { keys: `<${parts.join(',')}>`, kind: 'angle-brackets', expect: 'correct' },
      { keys: `<${parts.join(', ')}>`, kind: 'space-after-comma', expect: 'correct' },
      { keys: unitVectors(longer), kind: 'more-figures', expect: 'form' },
    ];
  }
  // A function of a letter whose closing names its unit: the unit typed after it.
  const unit = /\bin (meters per second|meters|newtons)\b/.exec(closing)?.[1];
  if (unit && !vector && /(?<![\\a-zA-Z])[a-df-hj-zA-Z](?![a-zA-Z])/.test(answer)) {
    const symbol = { 'meters per second': 'm/s', meters: 'm', newtons: 'N' }[unit];
    const keys = answer.replace(/\\[a-zA-Z]+/g, '').includes(symbol[0]) ? null : keystrokesFor(answer);
    return keys ? [{ keys: `(${keys})${symbol}`, kind: 'unit-after-expression', expect: 'unit' }] : [];
  }
  if (!/^-?[\d.]+$/.test(answer)) return [];
  const value = Number(answer);
  if (/the unit vector in the positive direction/.test(closing)) return [{ keys: `${answer}u`, kind: 'unit-vector-letter', expect: 'unit' }];
  if (/\bin radians, as a decimal\b/.test(closing)) {
    const twelfths = Math.round((value / Math.PI) * 12);
    let multiple = `${(value / Math.PI).toFixed(3)}pi`;
    if (twelfths && Math.abs((twelfths * Math.PI) / 12 - value) <= 0.5 * 10 ** -places(answer)) {
      const shared = [12, 6, 4, 3, 2, 1].find((n) => twelfths % n === 0 && 12 % n === 0);
      const top = twelfths / shared;
      multiple = `${top === 1 ? '' : top === -1 ? '-' : top}pi${shared === 12 ? '' : `/${12 / shared}`}`;
    }
    return [{ keys: multiple, kind: 'multiple-of-pi', expect: 'form' }];
  }
  if (/(?:^|\s)drawn(?:\s|$)/.test(form)) {
    const scale = 10 ** places(answer);
    const units = Math.round(value * scale);
    const allowed = Number(/last-digit:(\d+)/.exec(form)?.[1] ?? 0);
    const print = (count) => (count / scale).toFixed(places(answer));
    // The nearest round number outside the allowance: 40 for 36, 7 for 7.3.
    const round = [Math.floor(units / 10) * 10 - 10, Math.floor(units / 10) * 10, Math.ceil(units / 10) * 10, Math.ceil(units / 10) * 10 + 10]
      .filter((count) => Math.abs(count - units) > allowed)
      .sort((a, b) => Math.abs(a - units) - Math.abs(b - units))[0];
    return [
      { keys: print(units + 1), kind: 'one-place-up', expect: 'correct' },
      { keys: print(units - 1), kind: 'one-place-down', expect: 'correct' },
      { keys: String(round / scale), kind: 'round-number', expect: 'incorrect' },
    ];
  }
  return [];
}
/** A second way an ordinary learner writes the same number, or null. */
function variantFor(answer, question, form = '') {
  let m = answer.match(/^(-?[\d.]+)\\times10\^\{(-?\d+)\}$/);
  if (m) return { keys: `${m[1]} x 10^${m[2]}`, kind: 'letter-x' };
  const change = changeInXWritings(answer);
  if (change) return change.variant;
  // A logarithm typed with its name before it, as the book's answers print
  // it: "pH=4.74" (decimal-places, chapter 14).
  const logarithm = /(?:^|\s)decimal-places:/.test(form) ? /\bEnter the (pOH|pH|pK[ab]?)\b/.exec(question) : null;
  if (logarithm) return { keys: `${logarithm[1]}=${answer}`, kind: 'logarithm-label' };
  // A bond order's half typed as the fraction it is: 0.5 as 1/2, 2.5 as 5/2.
  if (/decimal-or-fraction/.test(form) && /^\d*\.5$/.test(answer)) return { keys: `${Math.round(Number(answer) * 2)}/2`, kind: 'fraction' };
  // A zero count typed with decimals, as a page prints 0.000 V (17.4): the
  // same exact zero, graded correct under `whole-number`.
  if (answer === '0' && /(?:^|\s)whole-number(?:\s|$)/.test(form) && !/(?:^|\s)charge(?:\s|$)/.test(form) && !/oxidation/i.test(question)) return { keys: '0.000', kind: 'zero-decimals' };
  // A negative key with its minus typed as an en dash (U+2013), which MathLive
  // passes to the grader as typed.
  if (/^-[\d.]+$/.test(answer)) return { keys: `–${answer.slice(1)}`, kind: 'en-dash-minus' };
  if (/^\d+$/.test(answer) && /oxidation/i.test(question)) return { keys: `+${answer}`, kind: 'plus-sign' };
  if (/^0\.\d+$/.test(answer)) return { keys: answer.slice(1), kind: 'no-leading-zero' };
  if (/^\d{5,}$/.test(answer)) return { keys: answer.replace(/\B(?=(\d{3})+$)/g, ','), kind: 'thousands-comma' };
  if (/^\d{4}$/.test(answer)) return { keys: answer.replace(/\B(?=(\d{3})+$)/g, ','), kind: 'thousands-comma-4' };
  return null;
}

async function main() {
  const browser = await chromium.launch({ executablePath: `${REPO}/tools/build/chrome-stdio-shim.sh` });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(`${page.url()} :: ${msg.text()}`); });
  page.on('pageerror', (err) => consoleErrors.push(`${page.url()} :: PAGEERROR ${err.message}`));

  /**
   * Type into the focused field; `→` is the right arrow. A bar is pressed with
   * Shift held: `type` sends its key without, which MathLive reads as the
   * backslash that key also is, and the field stays empty.
   */
  async function press(keys, delay) {
    for (const run of keys.split(/([→|])/).filter(Boolean)) {
      if (run === '→') await page.keyboard.press('ArrowRight');
      else if (run === '|') await page.keyboard.press('Shift+|');
      else await page.keyboard.type(run, { delay });
    }
  }
  /** Press Check and read what the field held, the verdict, and the page's words. */
  async function check(item, field) {
    const fieldValue = await field.evaluate((el) => el.value);
    await item.getByRole('button', { name: /check/i }).click();
    let status;
    for (let tries = 0; tries < 40; tries += 1) {
      status = await item.evaluate((el) => el.status);
      if (status && status !== 'idle' && status !== 'checking') break;
      await page.waitForTimeout(100);
    }
    const feedback = (await item.locator('.ap-fillin-feedback').textContent()).trim().slice(0, 260);
    return { fieldValue, status, feedback, result: status === 'correct' ? 'correct' : 'NOT-CORRECT' };
  }
  /** Empty a fill-in's field for another writing, unlocked and focused. */
  async function clearField(item, field) {
    await item.evaluate((el) => {
      el.done = false;
      el.field.removeAttribute('readonly');
      el.button.disabled = false;
      el.field.focus();
      el.field.executeCommand('selectAll');
      el.field.executeCommand('deleteBackward');
    });
    await field.click();
    await page.waitForTimeout(60);
  }

  const results = [];
  for (const route of routes()) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    const GRADED = 'fill-in, text-in, multiple-choice, sort-bins';
    const count = await page.locator(GRADED).count();
    const started = Date.now();
    for (let index = 0; index < count; index += 1) {
      const item = page.locator(GRADED).nth(index);
      const info = await item.evaluate((el) => ({
        tag: el.localName,
        answer: el.dataset.answer ?? '',
        form: el.dataset.answerForm ?? '',
        accept: el.dataset.accept ?? '',
        config: el.dataset.config ?? '',
        question: (el.dataset.question ?? el.querySelector('.ap-sortbins-question')?.textContent ?? '').trim().slice(0, 140),
        // The closing sentence whole (the question above is cut at 140): a variant reads what it asks.
        closing: (el.dataset.question ?? '').trim().split(/(?<=[.?!])\s+/).pop(),
        hidden: !el.getClientRects().length,
        inFollowup: Boolean(el.closest('ap-followup')),
      }));
      const { config, ...shown } = info;
      const record = { route, index, ...shown };
      try {
        if (info.hidden) { record.result = 'HIDDEN'; results.push(record); continue; }
        if (info.tag === 'sort-bins') {
          // Each label into its keyed bin, by the component's own two-step
          // keyboard path (pick up the label, then "Place here" under the
          // bin), then Check. The key is the config's bin indexes.
          const cfg = JSON.parse(config);
          record.answer = cfg.items.map((entry) => `${entry.label} → ${cfg.bins[entry.bin]}`).join('; ');
          record.kind = 'as-keyed';
          await item.locator('.ap-sortbins-item:not([disabled])').first().waitFor({ timeout: 20000 });
          for (const [at, entry] of cfg.items.entries()) {
            const label = item.locator(`.ap-sortbins-item[data-item="${at}"]`);
            await label.scrollIntoViewIfNeeded();
            await label.click({ timeout: 8000 });
            await item.locator(`.ap-sortbins-place[data-bin="${entry.bin}"]`).click({ timeout: 8000 });
          }
          record.typed = `${cfg.items.length} labels placed`;
          await item.locator('.ap-sortbins-check').click();
          await page.waitForTimeout(60);
          record.feedback = (await item.locator('.ap-sortbins-feedback').textContent()).trim();
          record.result = record.feedback.startsWith('Correct!') ? 'correct' : 'NOT-CORRECT';
        } else if (info.tag === 'multiple-choice') {
          const options = item.locator('.ap-mc-option');
          const values = await options.evaluateAll((els) => els.map((b) => b.dataset.value ?? `graph:${b.dataset.index}`));
          record.options = values.length;
          const at = values.indexOf(info.answer);
          if (at < 0) { record.result = 'NO-OPTION-EQUALS-KEY'; record.values = values; results.push(record); continue; }
          if (values.filter((v) => v === info.answer).length > 1) record.duplicateKeyOption = true;
          if (new Set(values).size !== values.length) record.duplicateOptions = true;
          record.keyPosition = at;
          await options.nth(at).scrollIntoViewIfNeeded();
          await options.nth(at).click({ timeout: 8000 });
          record.feedback = (await item.locator('.ap-mc-feedback').textContent()).trim();
          record.result = record.feedback.startsWith('Correct!') ? 'correct' : 'NOT-CORRECT';
        } else if (info.tag === 'text-in' && WRITINGS[info.form]) {
          // Each writing in turn (typed-writings.mjs), one record each. A
          // right answer locks the field, so it is unlocked for the next
          // writing; the key's own writing is typed last, so a follow-up opens.
          const write = WRITINGS[info.form];
          const writings = write(info.answer, { variants: pass === 'B' });
          await item.locator('.ap-textin-check').waitFor({ timeout: 20000 });
          const field = item.locator('.ap-textin-field');
          await field.scrollIntoViewIfNeeded();
          for (const [at, writing] of writings.entries()) {
            const one = at === 0 ? record : { ...record };
            one.typed = writing.typed; one.kind = writing.kind;
            await item.evaluate((el) => { el.done = false; el.field.readOnly = false; el.button.disabled = false; });
            await field.fill(writing.typed);
            one.reading = (await item.locator('.ap-textin-reading').textContent().catch(() => '')) ?? '';
            await field.press('Enter');
            await page.waitForTimeout(60);
            one.status = await item.evaluate((el) => el.status);
            one.feedback = (await item.locator('.ap-textin-feedback').textContent()).trim();
            one.result = one.status === 'correct' ? 'correct' : 'NOT-CORRECT';
            if (at > 0) results.push(one);
          }
          if (pass === 'B') {
            await item.evaluate((el) => { el.done = false; el.field.readOnly = false; el.button.disabled = false; });
            await field.fill(write(info.answer)[0].typed);
            await field.press('Enter');
          }
        } else if (info.tag === 'text-in') {
          let typed = info.answer;
          let kind = 'as-keyed';
          if (info.form === 'nuclear' || (info.form === 'formula' && isParticleKey(info.answer))) {
            // A nuclear equation, or a particle keyed alone (chapter 21): pass A
            // as the guide says (^A_Z then the symbol); pass B the atomic
            // number first, p for ¹₁H, the words alpha and beta (nuclearWritings).
            const writings = nuclearWritings(info.answer);
            typed = pass === 'A' ? writings.guide : writings.variant;
            kind = pass === 'A' ? 'guide-style' : writings.variantKind;
          } else if (info.form === 'formula' || info.form === 'equation') {
            typed = pass === 'A' ? asciiChem(info.answer) : asciiChem(info.answer, { caret: false, states: false, decimal: true });
            kind = pass === 'A' ? 'guide-style' : 'bare-charge-no-states';
          } else if (info.form === 'condensed') {
            // A condensed structural formula (chapter 20): pass A as the guide
            // says (plain digits, = and #); pass B another writing of the same
            // structure — the chain read from its other end, its bonds left
            // out where the hydrogens decide them (condensedWritings).
            const writings = condensedWritings(info.answer);
            typed = pass === 'A' ? writings.guide : writings.variant;
            kind = pass === 'A' ? 'guide-style' : writings.variantKind;
          } else if (HYBRID_LABEL.test(info.answer)) {
            // A hybridization label is keyed in print (sp³d); a learner types
            // its superscripts as digits (pass A) or after a caret (pass B).
            const plain = info.answer.replace(/²/g, '2').replace(/³/g, '3');
            typed = pass === 'A' ? plain : plain.replace(/(\d)/g, '^$1');
            kind = pass === 'A' ? 'plain-digits' : 'caret';
          } else if (pass === 'B') {
            typed = info.answer.toLowerCase(); kind = 'lowercase';
          }
          record.typed = typed; record.kind = kind;
          await item.locator('.ap-textin-check').waitFor({ timeout: 20000 });
          const field = item.locator('.ap-textin-field');
          await field.scrollIntoViewIfNeeded();
          // An equation field's `accept` members are equations (the key under
          // its other arrow, or the water / H⁺ form of one proton transfer):
          // each is typed as the key is, one record each, and one not graded
          // correct fails the run. They are typed before the key, so the
          // key's own writing is the last and any follow-up opens.
          if (info.form === 'equation' && info.accept) {
            for (const member of info.accept.split('|').map((entry) => entry.trim()).filter(Boolean)) {
              const one = { ...record, kind: `accept-member ${kind}`, member };
              one.typed = pass === 'A' ? asciiChem(member) : asciiChem(member, { caret: false, states: false, decimal: true });
              await item.evaluate((el) => { el.done = false; el.field.readOnly = false; el.button.disabled = false; });
              await field.fill(one.typed);
              one.reading = (await item.locator('.ap-textin-reading').textContent().catch(() => '')) ?? '';
              await field.press('Enter');
              await page.waitForTimeout(60);
              one.status = await item.evaluate((el) => el.status);
              one.feedback = (await item.locator('.ap-textin-feedback').textContent()).trim();
              one.result = one.status === 'correct' ? 'correct' : 'NOT-CORRECT';
              results.push(one);
            }
            await item.evaluate((el) => { el.done = false; el.field.readOnly = false; el.button.disabled = false; });
          }
          await field.fill(typed);
          if (info.form) record.reading = (await item.locator('.ap-textin-reading').textContent().catch(() => '')) ?? '';
          await field.press('Enter');
          await page.waitForTimeout(60);
          record.status = await item.evaluate((el) => el.status);
          record.feedback = (await item.locator('.ap-textin-feedback').textContent()).trim();
          record.result = record.status === 'correct' ? 'correct' : 'NOT-CORRECT';
          if (record.status !== 'correct' && kind !== 'guide-style' && kind !== 'as-keyed') {
            // Open the gate for any follow-up, the canonical way.
            await field.fill(info.form ? asciiChem(info.answer) : info.answer);
            await field.press('Enter');
          }
        } else {
          // A charge (`whole-number charge`) is typed as Section 4.2 writes it,
          // number first ("4+", "3-"); pass B types it sign first ("+4"), the
          // oxidation-number writing, which the field answers with a form message.
          const charge = /(?:^|\s)charge(?:\s|$)/.test(info.form) ? chargeWritings(info.answer) : null;
          const canonical = charge ? charge.numberFirst : keysFor(info.answer);
          const variant = pass === 'B' ? (charge ? { keys: charge.signFirst, kind: 'sign-first' } : variantFor(info.answer, `${info.question} ${info.closing}`, info.form)) : null;
          const keys = variant ? variant.keys : canonical;
          record.kind = variant ? variant.kind : 'as-keyed';
          if (keys === null) { record.result = 'UNTYPEABLE-KEY'; results.push(record); continue; }
          record.typed = keys;
          const field = item.locator('math-field');
          await field.waitFor({ timeout: 20000 });
          for (let tries = 0; tries < 100; tries += 1) {
            if (await field.evaluate((el) => typeof el.executeCommand === 'function')) break;
            await page.waitForTimeout(200);
          }
          await field.scrollIntoViewIfNeeded();
          await field.click();
          for (let tries = 0; tries < 50; tries += 1) {
            if (await field.evaluate((el) => document.activeElement === el)) break;
            await page.waitForTimeout(100);
          }
          await page.waitForTimeout(60);
          const shapes = pass === 'B' ? shapeVariants(info.answer, info) : [];
          if (shapes.length) {
            // One record a writing. A right answer locks the field, so the
            // lock is held off and undone for the next writing.
            await item.evaluate((el) => { el._lockFieldForDisplay = () => {}; });
            for (const { keys: typed, kind, expect } of shapes) {
              const one = { ...record, typed, kind, expect };
              await clearField(item, field);
              await press(typed, 12);
              Object.assign(one, await check(item, field));
              one.finding = one.status !== expect;
              results.push(one);
            }
            // The key's own writing last, so a follow-up opens; and the
            // ordinary second writing (an en dash) below, where there is one.
            await clearField(item, field);
            if (!variant) {
              await press(canonical, 8);
              await item.getByRole('button', { name: /check/i }).click();
              await page.waitForTimeout(100);
              continue;
            }
          }
          await press(keys, 12);
          Object.assign(record, await check(item, field));
          if (record.status !== 'correct' && variant && canonical) {
            await field.evaluate((el) => { el.focus(); el.executeCommand('selectAll'); el.executeCommand('deleteBackward'); });
            await field.click();
            await press(canonical, 8);
            await item.getByRole('button', { name: /check/i }).click();
            await page.waitForTimeout(300);
          }
        }
      } catch (error) {
        record.result = 'ERROR';
        record.error = String(error.message).split('\n')[0].slice(0, 200);
      }
      results.push(record);
    }
    const mine = results.filter((r) => r.route === route);
    const bad = mine.filter((r) => r.result !== 'correct');
    console.log(`${route} items ${count} not-correct ${bad.length} (${Math.round((Date.now() - started) / 1000)} s)`);
  }
  await browser.close();
  if (outFile) fs.writeFileSync(outFile, JSON.stringify({ pass, results, consoleErrors }, null, 1));
  const bad = results.filter((r) => r.result !== 'correct');
  for (const r of bad) {
    console.log(`  ${r.route} #${r.index} ${r.tag} key ${r.answer} — typed ${JSON.stringify(r.typed ?? '')} (${r.kind ?? r.result}) → ${r.status ?? r.result}: ${r.feedback ?? r.error ?? ''}${r.expect && !r.finding ? ' [as the playbook says]' : ''}`);
  }
  for (const r of results.filter((entry) => entry.finding)) {
    console.log(`  FINDING ${r.route} #${r.index} key ${r.answer} — typed ${JSON.stringify(r.typed)} (${r.kind}), field ${r.fieldValue}: ${r.status}, the playbook says ${r.expect}`);
  }
  for (const line of consoleErrors) console.log(`  console: ${line}`);
  console.log(`${variants ? 'variants' : 'keys as typed'}: ${results.length} items, ${bad.length} not graded correct, ${consoleErrors.length} console error(s)`);
  if (!results.length) { console.error('no graded items found — is the built site served at ' + BASE + '?'); process.exit(1); }
  if (!variants && (bad.length || consoleErrors.length)) process.exit(1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
