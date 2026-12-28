/** The arithmetic a Physics page prints (printed-arithmetic.mjs): the two examples of Section 9.6 as they stood, and what must stay silent. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { chainsOf, printedArithmeticHits, valueOf } from './printed-arithmetic.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const raw = String.raw;
const hits = (tex) => printedArithmeticHits(`Text.\n\n$$${tex}$$\n`);
const MOON = raw`\begin{aligned} R &= \frac{\begin{aligned} &(5.97 \times 10^{24}\ \text{kg})(0\ \text{m}) \\ &\quad + (7.36 \times 10^{22}\ \text{kg})(3.82 \times 10^{8}\ \text{m}) \end{aligned}}{5.97 \times 10^{24}\ \text{kg} + 7.36 \times 10^{22}\ \text{kg}} \\[6pt] &= 4.64 \times 10^{6}\ \text{m} \end{aligned}`;
const SALT = raw`\begin{aligned} &|\vec{\mathbf{r}}_{\text{CM},x}| = \frac{1}{M}\sum_{j=1}^{8} m_j(r_x)_j \\[6pt] &= \frac{1}{M}(m_1r_{1x} + m_2r_{2x} + m_3r_{3x} \\ &\quad + m_4r_{4x} + m_5r_{5x} + m_6r_{6x} \\ &\quad + m_7r_{7x} + m_8r_{8x}) \\[6pt] &= \frac{1}{3.8804 \times 10^{-25}\ \text{kg}} \\ &\quad \times [(5.885 \times 10^{-26}\ \text{kg})(0\ \text{m}) \\ &\quad + (3.816 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + (5.885 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + (3.816 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + 0 + 0 \\ &\quad + (3.816 \times 10^{-26}\ \text{kg})(2.36 \times 10^{-10}\ \text{m}) \\ &\quad + 0] \\[6pt] &= 1.18 \times 10^{-10}\ \text{m} \end{aligned}`;

test('Section 9.6: the Earth-Moon example and the salt crystal, as they stood', () => {
  assert.equal(hits(MOON).length, 1);
  assert.match(hits(MOON)[0].message, /does not come to "4\.64/);
  assert.equal(hits(MOON.replace('4.64', '4.65')).length, 0, 'what 3.82 × 10⁸ gives');
  assert.equal(hits(MOON.replace('3.82', '3.84').replace('4.64', '4.68')).length, 0, 'as the page now has it');
  assert.equal(hits(SALT).length, 1);
  assert.equal(hits(SALT.replace('1.18', '1.05')).length, 0);
});

test('a sum, a product, a quotient, a root, a power, and a sine are worked out', () => {
  for (const [right, wrong] of [
    [raw`p = (0.20\ \text{kg})(3.0\ \text{m/s}) = 0.60\ \text{kg} \cdot \text{m/s}`, ['0.60', '0.61']],
    [raw`v = \frac{(3{,}000\ \text{kg})}{1{,}200\ \text{kg}}\left(11.03\ \frac{\text{m}}{\text{s}}\right) = 27.6\ \text{m/s}`, ['27.6', '27.5']],
    [raw`v = \sqrt{2(0.62)\left(9.81\ \frac{\text{m}}{\text{s}^2}\right)(10\ \text{m})} = 11.0\ \text{m/s}`, ['11.0', '11.1']],
    [raw`K = \frac{1}{2}(72.73\ \text{kg})(10\ \text{m/s})^2 = 3{,}640\ \text{J}`, ['3{,}640', '3{,}740']],
    [raw`F_x = (20.0\ \text{N})\cos 30^\circ = 17.3\ \text{N}`, ['17.3', '13.7']],
    [raw`\theta = \tan^{-1}\left(\frac{3.0}{4.0}\right) = 37^\circ`, ['37', '53']],
    [raw`d = 7.0\ \text{m} - 4.0\ \text{m} = 3.0\ \text{m}`, ['3.0', '11.0']],
    [raw`x = (20.0\ \text{m})\cos \pi/9 = 18.8\ \text{m}`, ['18.8', '6.8']],
    [raw`\Delta\vec{\mathbf{p}} = (3.0\hat{\mathbf{i}} + 8.0\hat{\mathbf{j}}) + (5.0\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}}) = 8.0\hat{\mathbf{i}} + 12.0\hat{\mathbf{j}}`, ['12.0', '4.0']],
  ]) {
    assert.equal(hits(right).length, 0, right);
    assert.equal(hits(right.replace(...wrong)).length, 1, `${wrong[1]} for ${wrong[0]}`);
  }
});

test('a change of unit is a change of number', () => {
  assert.equal(hits(raw`R = 1.69 \times 10^{6}\ \text{m} = 1{,}690\ \text{km}`).length, 0);
  assert.equal(hits(raw`R = 1.69 \times 10^{6}\ \text{m} = 169\ \text{km}`).length, 1);
  assert.equal(hits(raw`v = 90\ \text{km/h} = 25\ \text{m/s}`).length, 0);
  assert.equal(hits(raw`v = 80\ \cancel{\text{m}} \times \frac{1\ \text{km}}{1{,}000\ \cancel{\text{m}}} = 0.080\ \text{km}`).length, 0);
});

test('a chain is broken where it is not one', () => {
  for (const silent of [
    raw`x = 3.0\ \text{m},\ y = 4.0\ \text{m}`, // two statements
    raw`\begin{aligned} m_\text{e} &= 5.97 \times 10^{24}\ \text{kg} \\ m_\text{m} &= 7.36 \times 10^{22}\ \text{kg} \end{aligned}`, // two rows
    raw`2.0\ \text{m} < 3.0\ \text{m}`,
    raw`x = 2t = 5.0\ \text{m}`, // a letter
    raw`v \approx \frac{100\ \text{m}}{9.8\ \text{s}} \approx 10\ \text{m/s}`,
    raw`x = 2 - 4 = -2\ \text{m}`, // units left out of the working
    raw`T = 20\ ^\circ\text{C} = 293\ \text{K}`, // a temperature
    raw`W = 210\ \text{N} \to 200\ \text{N}`,
  ]) assert.equal(hits(silent).length, 0, silent);
});

test('the result is held to half a unit in its last place', () => {
  assert.equal(hits(raw`v = \frac{10.0\ \text{m}}{3.00\ \text{s}} = 3.33\ \text{m/s}`).length, 0);
  assert.equal(hits(raw`v = \frac{10.0\ \text{m}}{3.00\ \text{s}} = 3.34\ \text{m/s}`).length, 1);
  assert.equal(hits(raw`v = \frac{10.0\ \text{m}}{4.00\ \text{s}} = 3\ \text{m/s}`).length, 0, 'a tie, rounded up');
});

test('a member that is not numbers alone has no value', () => {
  assert.equal(valueOf(raw`mv`), null);
  assert.equal(valueOf(raw`3.0\ \text{widgets}`), null);
  assert.equal(valueOf(raw`\pm 1`), null);
  assert.equal(chainsOf(raw`a = b = c`)[0].members.length, 3);
});

test('it reads Physics alone', () => {
  const page = `Text.\n\n$$${MOON}$$\n`;
  const run = (file) => lintLeaks(page, file).errors.filter((error) => /does not come to/.test(error)).length;
  assert.equal(run('content/physical-sciences/physics-1/09-linear-momentum-and-collisions/06-center-of-mass.md'), 1);
  assert.equal(run('content/physical-sciences/chemistry/09-gases/01-gas-pressure.md'), 0);
});
