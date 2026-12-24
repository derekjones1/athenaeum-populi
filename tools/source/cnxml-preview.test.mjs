import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// cnxml-preview.py is what every author and checker reads a module through.
// Until December 23, 2026 (Physics 1 gate rulings) it printed every
// <m:mover> as \overline, so University Physics's vectors read as means.

const here = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = path.join(here, 'cnxml-preview.py');
const PHYSICS = path.resolve(here, '../../sources/openstax/osbooks-university-physics-bundle/modules');
const skipPhysics = !existsSync(PHYSICS) && !process.env.ATHENAEUM_REQUIRE_SOURCES && 'run npm run source:fetch -- --bundle university-physics-bundle first';

const run = (file) => execFileSync('python3', [SCRIPT, file], { encoding: 'utf8' });
function preview(content) {
  const dir = mkdtempSync(path.join(tmpdir(), 'cnxml-preview-'));
  try {
    const file = path.join(dir, 'index.cnxml');
    writeFileSync(file, `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content>${content}</content></document>`);
    return run(file).trim();
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
const math = (body) => preview(`<para><m:math>${body}</m:math></para>`);
const over = (mark, tag = 'mo') => math(`<m:mover accent="true"><m:mi>A</m:mi><m:${tag} stretchy="false">${mark}</m:${tag}></m:mover>`);

test('an arrow over a letter is a vector, a caret a unit vector, dots a time derivative', () => {
  for (const arrow of ['→', '⟶', '\u20d7', '&#x2192;', ' → ']) assert.equal(over(arrow), '$\\vec{A}$', arrow);
  assert.equal(over('<m:mo>→</m:mo>', 'mrow'), '$\\vec{A}$', 'College Algebra wraps the arrow in a row');
  for (const hat of ['^', '\u02c6', '\u0302']) assert.equal(over(hat), '$\\hat{A}$', hat);
  assert.equal(over('˙'), '$\\dot{A}$');
  assert.equal(over('¨'), '$\\ddot{A}$');
});

test('a bar, and any mark not named, still prints as an overline', () => {
  for (const bar of ['–', '¯', '—', '−', '˜']) assert.equal(over(bar), '$\\overline{A}$', bar);
  assert.equal(over('–', 'mtext'), '$\\overline{A}$');
});

test('limits stand under and over their operator; another base prints its parts as before', () => {
  const row = (text) => `<m:mrow><m:mi>${text}</m:mi></m:mrow>`;
  assert.equal(math(`<m:munder><m:mtext>lim</m:mtext><m:mrow><m:mi>t</m:mi><m:mo>→</m:mo><m:mn>0</m:mn></m:mrow></m:munder><m:mi>v</m:mi>`), '$\\lim_{t\\to0}v$');
  assert.equal(math(`<m:munder><m:mo>∑</m:mo>${row('i')}</m:munder>`), '$\\sum_{i}$');
  assert.equal(math(`<m:munderover><m:mo>∑</m:mo>${row('i')}${row('N')}</m:munderover>`), '$\\sum_{i}^{N}$');
  assert.equal(math(`<m:munderover><m:mo>∫</m:mo>${row('a')}${row('b')}</m:munderover>`), '$\\int_{a}^{b}$');
  assert.equal(math(`<m:munder><m:mn>12</m:mn><m:mo>_</m:mo></m:munder>`), '$12_$', 'the rule under a column sum is no limit');
});

test('a struck-through term prints as cancelled', () => {
  for (const notation of ['updiagonalstrike', 'downdiagonalstrike', 'horizontalstrike']) {
    assert.equal(math(`<m:menclose notation="${notation}"><m:mtext>km</m:mtext></m:menclose>`), '$\\cancel{\\text{km}}$');
  }
  assert.equal(math('<m:menclose notation="longdiv"><m:mn>12</m:mn></m:menclose>'), '$12$');
});

test('a linked address and an embedded simulation print their addresses', () => {
  assert.equal(preview('<para>Visit <link url="https://openstax.org/l/21SIUnits">SI units</link> now.</para>'), 'Visit SI units [LINK https://openstax.org/l/21SIUnits] now.');
  assert.equal(preview('<para>In <link target-id="fig"/>.</para>'), 'In .', 'a cross-reference has no address');
  const frame = '<media alt="springs"><iframe width="660" src="https://openstax.org/l/21hookeslaw"/></media>';
  assert.match(preview(`<note class="media-2"><para>${frame}</para></note>`), /alt: springs\][^]*\[IFRAME https:\/\/openstax\.org\/l\/21hookeslaw\]/);
  assert.match(preview(`<figure id="f">${frame}</figure>`), /\[FIGURE f [^]*\[IFRAME https:\/\/openstax\.org\/l\/21hookeslaw\]/);
});

test('University Physics 2.2 reads as vectors', { skip: skipPhysics }, () => {
  const text = run(path.join(PHYSICS, 'm58278/index.cnxml'));
  assert.ok(text.includes('\\vec{A}_{x}=A_{x}\\hat{i}'));
  assert.doesNotMatch(text, /\\overline\{/, 'the section prints no bar');
});

test('a University Physics module cancels its units, and another prints its simulation', { skip: skipPhysics }, () => {
  assert.match(run(path.join(PHYSICS, 'm58271/index.cnxml')), /\\cancel\{\\text\{m\}\}/);
  assert.ok(run(path.join(PHYSICS, 'm58300/index.cnxml')).includes('[IFRAME https://openstax.org/l/21hookeslaw]'));
});
