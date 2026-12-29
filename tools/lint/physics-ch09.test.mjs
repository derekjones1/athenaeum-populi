/** The forms the readings of Chapter 9 asked for (physics-ch09.mjs): each fault as its reader found it, and what must stay silent. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { appendixDataHits, appendixQuantities, bareNumberHits, brokenRowHits, captionPanelHits, clozeNounHits, earlierExampleHits, keyTermSymbolHits, physicsCh09Hits, pointClosingHits, rubricUnderscoreHits, twoLetterEnergyHits, typingLineFooterHits } from './physics-ch09.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { lintHugo } from './lints.mjs';

const raw = String.raw;
const PAGE = 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/06-center-of-mass.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';

const APPENDIX = raw`| Celestial Object | Mean Distance from Sun (million km) | Period (d = days) |
|---|---|---|
| Earth | 149.6 | 365.25 d |
| Earth’s Moon | 149.6 (0.384 from Earth) | 27.3 d |

| Celestial Object | Equatorial Diameter (km) |
|---|---|
| Sun | 1,392,000 |

| Quantity | Value |
|---|---|
| Mass of Earth | $5.97 \times 10^{24}\ \text{kg}$ |
| Mass of the Moon | $7.36 \times 10^{22}\ \text{kg}$ |
`;
const LINK = '[Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/)';
const fromAppendix = (text) => appendixDataHits(text, { read: (link) => (/d-astronomical-data$/.test(link) ? APPENDIX : null) });
const DATA = raw`$$\begin{aligned} m_\text{e} &= 5.97 \times 10^{24}\ \text{kg} \\ m_\text{m} &= 7.36 \times 10^{22}\ \text{kg} \\ r_\text{m} &= 3.82 \times 10^{8}\ \text{m} \end{aligned}$$`;

test('a datum "from Appendix D" is one that appendix prints (9.6)', () => {
  const page = (data) => `From ${LINK},\n\n${data}\n\nThen $v$ = 5 m/s.\n`;
  assert.equal(fromAppendix(page(DATA)).length, 1);
  assert.match(fromAppendix(page(DATA))[0].message, /3\.82/);
  assert.equal(fromAppendix(page(DATA.replace('3.82', '3.84'))).length, 0);
  assert.equal(fromAppendix(page(DATA.replace('3.82', '3.84').replace('5.97', '5.98'))).length, 1);
});

test('the appendix is read in math, in a header’s unit, to the figures given', () => {
  assert.ok(appendixQuantities(APPENDIX).length >= 6);
  const said = (tex) => fromAppendix(`From ${LINK}, the value is $${tex}$.\n`).length;
  assert.equal(said(raw`1.392 \times 10^{9}\ \text{m}`), 0, 'a diameter in meters');
  assert.equal(said(raw`6.0 \times 10^{24}\ \text{kg}`), 0, 'to two figures');
  assert.equal(said(raw`1.49 \times 10^{11}\ \text{m}`), 1);
  assert.equal(said(raw`1.496 \times 10^{11}\ \text{m}`), 0);
  assert.equal(said(raw`m = \rho V`), 0, 'no datum');
});

test('only what the sentence takes from the appendix is held to it', () => {
  assert.equal(fromAppendix(raw`From ${LINK}, the mass is $5.97 \times 10^{24}\ \text{kg}$. The ball has a mass of $3.0\ \text{kg}$.`).length, 0);
  assert.equal(fromAppendix(raw`The ball moves at $3.0\ \text{m/s}$. (The units are in ${LINK}.)`).length, 0, 'a pointer');
  assert.equal(fromAppendix(raw`From [Appendix B](/no/such/page/), it is $3.0\ \text{kg}$.`).length, 0, 'a page that is not there');
});

test('the live appendix is read through its link', () => {
  assert.equal(appendixDataHits(`From ${LINK},\n\n${DATA}\n`).length, 1);
  assert.equal(appendixDataHits(`From ${LINK},\n\n${DATA.replace('3.82', '3.84')}\n`).length, 0);
});

test('a row that finishes the side the row above began is another equation (9.4)', () => {
  const wrong = raw`$$\begin{aligned} v_\text{p} - v_\text{n} &= 2v_\text{d} \\ 7.0 \times 10^{6}\ \text{m/s} \\ {} - 4.0 \times 10^{6}\ \text{m/s} &= 2v_\text{d} \end{aligned}$$`.replace('{} -', '-');
  assert.equal(brokenRowHits(wrong).length, 1);
  for (const right of [
    raw`$$\begin{gathered} 7.0 \times 10^{6}\ \text{m/s} - 4.0 \times 10^{6}\ \text{m/s} = 2v_\text{d} \\ v_\text{d} = 1.5 \times 10^{6}\ \text{m/s} \end{gathered}$$`,
    raw`$$\begin{aligned} R &= \frac{1}{M}(m_1r_1 \\ &\quad + m_2r_2) \\ &= 3.0\ \text{m} \end{aligned}$$`, // the right side runs on
    raw`$$\begin{aligned} v &= 3 \\ -v &= -3 \end{aligned}$$`, // a row of its own
  ]) assert.equal(brokenRowHits(right).length, 0, right);
});

test('a key term’s symbol is the page’s (9.7)', () => {
  const page = (symbol, note = '') => raw`It burns from $m_0$ down to $m$.

## Key terms

- **rocket equation** — the change of velocity as the mass goes from $${symbol}$ down to $m$.

${note}

## Practice

Text.`;
  assert.equal(keyTermSymbolHits(page(raw`m_\text{i}`)).length, 1);
  assert.equal(keyTermSymbolHits(page('m_0')).length, 0);
  assert.equal(keyTermSymbolHits(page('m_{0}')).length, 0, 'braces are no other symbol');
  assert.equal(keyTermSymbolHits(page('m_0', raw`*Source note:* the source has $m_\text{i}$ here.`)).length, 0, 'the source’s symbol, in a note');
});

test('an earlier example is named and placed (9.4)', () => {
  assert.equal(earlierExampleHits('**Example.** *Ice Hockey 2.* (This is a variation of an earlier example.)').length, 1);
  assert.equal(earlierExampleHits('(This is a variation of an earlier example, “Ice Hockey 1” in [Section 9.3 Conservation of Linear Momentum](/x/).)').length, 0);
  assert.equal(earlierExampleHits('An earlier example of a tightrope walker, in Section 5.6, had this shape.').length, 0);
  assert.equal(earlierExampleHits('<small>Changes: an earlier example linked.</small>').length, 0);
});

test('a caption’s letters are in the alt or in a note (9.2)', () => {
  const figure = (caption, alt, note = '') => `{{< mediafigure src="p/x" kind="diagram" alt="${alt}" >}}\n${caption}\n{{< /mediafigure >}}\n\n${note}\n`;
  const CAPTION = '(a) The initial velocity. (b) The final velocity. (c) The change.';
  assert.equal(captionPanelHits(figure(CAPTION, 'Three drawings of a car, one above the other.')).length, 1);
  assert.equal(captionPanelHits(figure(CAPTION, 'Three drawings.', '*Source note:* the caption’s parts (a) to (c) are the three drawings, from top to bottom.')).length, 0);
  assert.equal(captionPanelHits(figure(CAPTION, 'Three panels. In (b), a car.')).length, 0);
  assert.equal(captionPanelHits(figure('Using the parallelogram rule to solve (a) (the resultant) and (b) (the difference).', 'Three drawings.')).length, 0, 'the parts of a problem (2.1)');
});

test('the footer lists the vector typing line (9.2, 9.3)', () => {
  const page = (footer) => `*To enter a vector, type it with the unit vectors, as in 3i-4j.*\n\n<small>Changes: ${footer}</small>\n`;
  assert.equal(typingLineFooterHits(page('two items added.')).length, 1);
  assert.equal(typingLineFooterHits(page('two items added, and a line on how to type a vector above the first item that asks for one.')).length, 0);
  assert.equal(typingLineFooterHits('<small>Changes: none.</small>').length, 0);
});

test('a rubric clause prints no underscore (9.3)', () => {
  const page = (clause) => `{{< selfcheck question="q" hint="h" >}}\nModel.\n===CHECKS===\n${clause}\n{{< /selfcheck >}}`;
  assert.equal(rubricUnderscoreHits(page('(m₁ + m₂)v_f = m₁v₁î − m₂v₂î')).length, 1);
  assert.equal(rubricUnderscoreHits(page('the final speed $v_\\text{f}$ is 2 m/s')).length, 0);
});

test('a kinetic energy is K, and a number has its unit (9.4)', () => {
  const wrong = raw`$$KE_\text{i} = \frac{1}{2}(1{,}200)(27.57^2) = 4.6 \times 10^{5}\ \text{J}$$`;
  const right = raw`$$K_\text{i} = \frac{1}{2}(1{,}200\ \text{kg})(27.57\ \text{m/s})^2 = 4.6 \times 10^{5}\ \text{J}$$`;
  assert.equal(twoLetterEnergyHits(wrong).length, 1);
  assert.equal(bareNumberHits(wrong).length, 1);
  assert.equal(twoLetterEnergyHits(right).length + bareNumberHits(right).length, 0);
  assert.equal(bareNumberHits(raw`$$n = 3(1{,}200)(2) = 7{,}200$$`).length, 0, 'a result with no unit');
  assert.equal(twoLetterEnergyHits(raw`$\Delta K = E$`).length, 0);
});

test('an energy in two upright letters is refused outside a subscript (9.4)', () => {
  for (const wrong of [raw`$$\begin{aligned} \text{KE}_\text{i} &= 4.6 \times 10^{5}\ \text{J} \end{aligned}$$`, raw`$\text{PE} = mgh$`, raw`$E = \mathrm{KE} + U$`, raw`$E_\text{i} = K + \mathrm{PE}_{\text{f}}$`]) {
    const hits = twoLetterEnergyHits(wrong);
    assert.equal(hits.length, 1, wrong);
    assert.match(hits[0].message, /^\$\\(?:text|mathrm)\{[KP]E\}\$/);
  }
  for (const right of [raw`$E_\text{KE}$`, raw`$E_{\text{KE}}$`, raw`$v_{x,\mathrm{PE}} = 2$`, raw`$\vec{\mathbf{v}}_\text{PE} = \vec{\mathbf{v}}_\text{PT} + \vec{\mathbf{v}}_\text{TE}$`, raw`$K_\text{i}$ where the source prints KE`]) {
    assert.equal(twoLetterEnergyHits(right).length, 0, right);
  }
  assert.equal(physicsCh09Hits(raw`$$\text{KE}_\text{i} = 4.6 \times 10^{5}\ \text{J}$$`, []).length, 1, 'the page lint runs it');
});

test('a number with a decimal part is grouped above the band of years too (9.5)', () => {
  const errors = (tex, file = PAGE) => lintHugo(`---\ntitle: "x"\n---\n\nIt is $${tex}$ here.\n`, file).errors.filter((error) => /ungrouped/.test(error)).length;
  assert.equal(errors(raw`6894.8\ \text{Pa}`), 1);
  assert.equal(errors(raw`6{,}894.8\ \text{Pa}`), 0);
  assert.equal(errors(raw`1173.15\ \text{K}`), 1, 'once, not twice');
  assert.equal(errors(raw`0.68948\ \text{Pa}`), 0);
  assert.equal(errors('2565.0', 'content/math/intermediate-algebra/01-foundations/04-decimals.md'), 0, 'not a mathematics book');
});

test('a point in letters has a tuple or an order in its closing (9.6)', () => {
  const at = (question, answer) => pointClosingHits([{ kind: 'fillin', index: 0, params: { question, answer } }]).length;
  assert.equal(at('Where is it? Enter the center of mass as a point.', '(a/2,b/3)'), 1);
  assert.equal(at(raw`Where is it? Enter the center of mass as a point $(x_\text{CM}, y_\text{CM})$.`, '(a/2,b/3)'), 0);
  assert.equal(at('Where is it? Enter the polar coordinates as a pair, the radial coordinate first.', raw`(r,\pi-\varphi)`), 0);
  assert.equal(at('Where is it? Enter the point.', raw`(\frac{1}{2},3)`), 0, 'numbers');
});

test('a blank before a noun takes the phrase with the noun (9.6)', () => {
  const at = (question, answer, accept) => clozeNounHits([{ kind: 'textin', index: 0, params: { question, answer, accept } }]).length;
  assert.equal(at('Complete it: “Newton’s ________ law gives the force.”', 'second', '2nd'), 1);
  assert.equal(at('Complete it: “Newton’s ________ law gives the force.”', 'second', '2nd|second law|2nd law'), 0);
  assert.equal(at('Complete it: “by applying the ________ twice.”', 'Pythagorean theorem', ''), 0);
  assert.equal(at('Complete it: “a force of ________ pointing away.”', 'tension', ''), 0);
  assert.equal(at('Complete it: “the ________ of the object.”', 'mass', ''), 0);
});

test('they are on for Physics, and for no other book', () => {
  const page = 'This is a variation of an earlier example.\n';
  const run = (file) => lintLeaks(page, file).errors.filter((error) => /named and placed nowhere/.test(error)).length;
  assert.equal(run(PAGE), 1);
  assert.equal(run(CHEMISTRY), 0);
  assert.equal(physicsCh09Hits('Text.', []).length, 0);
});
