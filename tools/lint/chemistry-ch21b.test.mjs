// The lints the readings of Sections 21.5–21.6 asked for (Chemistry 2e,
// December 12, 2026): a half-life a page prints against Appendix M, and a
// reference to a written section that is not a link.
import test from 'node:test';
import assert from 'node:assert/strict';
import { agreesWithRow, appendixMRows, CH21B_LINTS, CH21B_LINTS_ON, chemistrySections, halfLifeAgainstAppendixM, sectionReferenceUnlinked } from './chemistry-ch21b.mjs';

const PAGE = 'content/physical-sciences/chemistry/21-nuclear-chemistry/05-uses-of-radioisotopes.md';
const M_LINK = '[Appendix M](/physical-sciences/chemistry/appendices/m-half-lives-for-several-radioactive-isotopes/)';
const half = (body, file = PAGE) => halfLifeAgainstAppendixM(`---\ntitle: x\n---\n\n${body}\n`, [], file);

test('Appendix M is read: 58 rows, minutes written "m", powers of ten', () => {
  const rows = appendixMRows();
  assert.equal(rows.size, 58);
  assert.deepEqual([rows.get('241Am').value, rows.get('241Am').unit], [432.2, 'y']);
  assert.deepEqual([rows.get('239U').value, rows.get('239U').unit], [23.45, 'min']);
  assert.equal(rows.get('238U').value, 4.47e9);
});

test('a half-life that differs from Appendix M at the page\'s figures is a hit', () => {
  const hits = half('Americium-241, an α emitter with a half-life of 458 years, is used in smoke detectors.');
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /458 years for Am-241/);
  assert.match(hits[0].message, /432\.2 y/);
  assert.equal(half('  question="I-131 has a half-life of 8.70 days. How much remains after 24 days?"').length, 1, 'a stem, X-A');
  assert.equal(half('Cobalt-60 ($t_{1/2}$ = 5.26 y) is used in radiation therapy.').length, 1, 'the nuclide before the parenthesis');
  assert.equal(half('The half-life of $\\ce{^{226}_{88}Ra}$ is 1660 years.').length, 1, '\\ce symbol bound by "of … is"; 1.7 × 10³ at the row\'s two figures');
  assert.equal(half('Neptunium-239 is also radioactive, with a half-life of 2.3 days, and it decays into plutonium-239.').length, 1, 'the one nuclide before the cue; the source\'s own row, corrected to 2.356 d (erratum 4264)');
  assert.equal(half('- **radium-226** — an α emitter with a half-life of 1700 years.').length, 1, 'a Key term');
  assert.equal(half('Uranium-238 has a half-life of 4.6 billion years.').length, 1, 'a scale word');
});

test('a half-life that agrees at the page\'s figures, after converting units, is not', () => {
  assert.deepEqual(half('Americium-241, an α emitter with a half-life of 432 years, is used in smoke detectors.'), []);
  assert.deepEqual(half('Radon-222 is an α emitter with a half-life of 3.82 days.'), []);
  assert.deepEqual(half('Iodine-131 has a half-life of 193 hours.'), [], 'days to hours');
  assert.deepEqual(half('The reaction creates unstable uranium-239, with a half-life of 23.5 minutes, which then decays into neptunium-239.'), [], 'a half read either way');
  assert.deepEqual(half('Neptunium-239 is also radioactive, with a half-life of 2.36 days, and it decays into plutonium-239.'), [], '21.4\'s sentence beside the corrected row, 2.356 d');
  assert.deepEqual(half('Uranium-238 has a half-life of 4.5 billion years.'), []);
  assert.deepEqual(half('Uranium-238 has a half-life of $4.5 \\times 10^{9}$ y.'), []);
  assert.deepEqual(half('Strontium-90 has a half-life of 1.06 × 10⁴ days.'), [], 'years to days, either year');
  assert.ok(agreesWithRow({ value: 5700, unit: 'y', figures: 2 }, { value: 5730, unit: 'y' }));
  assert.ok(!agreesWithRow({ value: 5.26, unit: 'y', figures: 3 }, { value: 5.27, unit: 'y' }));
});

test('a page that prints more figures than Appendix M agrees where it rounds to the row at the row\'s figures', () => {
  assert.deepEqual(half('  question="Radon-222, $\\ce{^{222}_{86}Rn}$, has a half-life of 3.823 days. How long will it take?"'), [], '3.823 d beside 3.82 d');
  assert.deepEqual(half('Radon-222 has a half-life of 91.76 hours.'), [], 'converted first: 91.76 h is 3.823 d');
  const hits = half('Protactinium-233 has a half-life of 27.6 days.');
  assert.equal(hits.length, 1, '27.6 d is 28 at two figures, beside 27 d');
  assert.match(hits[0].message, /27 d/);
  assert.ok(agreesWithRow({ value: 3.823, unit: 'd', figures: 4 }, { value: 3.82, unit: 'd', figures: 3 }));
  assert.ok(!agreesWithRow({ value: 2.36, unit: 'd', figures: 3 }, { value: 2.3, unit: 'd', figures: 2 }));
  assert.ok(!agreesWithRow({ value: 3.823, unit: 'd', figures: 4 }, { value: 3.82, unit: 'd' }), 'a row with no figures is read at the page\'s');
});

test('a reading the lint cannot bind is passed, never guessed', () => {
  assert.deepEqual(half('Thorium-229 ($t_{1/2}$ = 7340 y) is in the sample.'), [], 'no row in Appendix M');
  assert.deepEqual(half('Uranium-238 decays to thorium-234, with a half-life of 24 days.'), [], 'two nuclides before the cue');
  assert.deepEqual(half('The daughter of uranium-238 has a half-life of 24.1 days.'), [], 'a nuclide after "of"');
  assert.deepEqual(half('Tritium ($t_{1/2}$ = 12.32 y) glows.'), [], 'no nuclide named');
  assert.deepEqual(half('The half-life of carbon-14 dating is limited to about 10 half-lives, about 57,000 years.'), [], 'no value bound to the cue');
  assert.deepEqual(half('{{< mediafigure src="chemistry/x" kind="diagram" alt="A curve where 1 half-life of cobalt-60 = 5.0 y." >}}'), [], 'an alt');
  assert.deepEqual(half('Americium-241 has a half-life of 458 years.', 'content/physical-sciences/chemistry/appendices/m-half-lives-for-several-radioactive-isotopes.md'), [], 'an appendix');
});

test('a Source note that names the nuclide and links Appendix M or names an authority clears it', () => {
  const body = 'Americium-241, an α emitter with a half-life of 458 years, is used in smoke detectors.';
  assert.deepEqual(half(`${body}\n\n*Source note:* ${M_LINK} of this book gives 432.2 y for americium-241.`), []);
  assert.deepEqual(half(`${body}\n\n*Source note:* the IAEA’s [Live Chart of Nuclides](https://www-nds.iaea.org/) lists 432.6 y for Am-241.`), [], 'an authority');
  assert.equal(half(`${body}\n\n*Source note:* ${M_LINK} of this book gives another value for curium-242.`).length, 1, 'another nuclide');
  assert.equal(half(`${body}\n\n*Source note:* this book gives 432.2 y for americium-241.`).length, 1, 'no link and no authority');
  assert.deepEqual(half(`Cobalt-60 ($t_{1/2}$ = 5.26 y) is used.\n\n*Source note:* ${M_LINK} lists a slightly different half-life for cobalt-60.`), [], 'a closing period after the mass number');
  assert.deepEqual(half(`${body}\n\n<small>Changes: americium-241's half-life of 458 years kept.</small>`).length, 1, 'the footer is not a Source note');
});

const SECTIONS = new Map([
  ['5.1', { url: '/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/', title: 'Energy Basics' }],
  ['21.3', { url: '/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay/', title: 'Radioactive Decay' }],
  ['21.5', { url: '/physical-sciences/chemistry/21-nuclear-chemistry/05-uses-of-radioisotopes/', title: 'Uses of Radioisotopes' }],
]);
const ref = (body, options = {}, file = PAGE) => sectionReferenceUnlinked(`---\ntitle: x\ndescription: a — adapted from OpenStax Chemistry 2e, Section 21.5.\n---\n\n${body}\n`, [], file, { sections: SECTIONS, ...options });
const FOOTER = '<small>This section is adapted from [Chemistry 2e, Section 21.5: Uses of Radioisotopes](https://openstax.org/books/chemistry-2e/pages/21-5-uses-of-radioisotopes) by …. Changes: the figures re-encoded as WebP.</small>';

test('a plain reference to a written section is a hit, in the body, a stem, a Source note, a caption, and (when asked) the footer', () => {
  const hits = ref('The specific heats are in Section 5.1 Energy Basics.');
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /\[Section 5\.1 Energy Basics\]\(\/physical-sciences\/chemistry\/05-thermochemistry\/01-energy-basics\/\)/);
  assert.match(hits[0].message, /in the page/);
  assert.equal(ref('  question="Using the specific heats of Section 5.1, find the heat."').length, 1, 'a stem');
  assert.equal(ref('*Source note:* the decay law is in Section 21.3 Radioactive Decay.').length, 1, 'a Source note');
  assert.equal(ref('{{< mediafigure src="chemistry/x" kind="photo" alt="A photo." >}}\nAs Section 21.3 shows.\n{{< /mediafigure >}}').length, 1, 'a caption');
  const footer = ref(`Body.\n\n${FOOTER.replace('WebP.', 'WebP; the chapter on thermochemistry followed by a link to Section 5.1 Energy Basics.')}`, { footer: true });
  assert.equal(footer.length, 1, 'the footer changes-list, with `{ footer: true }`');
  assert.match(footer[0].message, /in the footer/);
});

test('a linked reference, an unwritten section, a plural, and the page\'s own section are not', () => {
  assert.deepEqual(ref('The specific heats are in [Section 5.1 Energy Basics](/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/).'), []);
  assert.deepEqual(ref('The table of specific heats in [the first section, Section 5.1 Energy Basics](/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/).'), [], 'inside other link text');
  assert.deepEqual(ref('Fuel cells are in Section 17.6 Batteries and Fuel Cells.'), [], 'no page on disk');
  assert.deepEqual(ref('Sections 5.1 and 21.3 discuss it.'), [], 'a plural');
  assert.deepEqual(ref('As this page, Section 21.5, shows.'), [], 'the page\'s own section');
});

test('a hint, a parameter that cannot hold a link, the front matter, and the footer\'s source line are exempt', () => {
  assert.deepEqual(ref('  hint="Use the specific heats in Section 5.1 Energy Basics."'), [], 'a hint');
  assert.deepEqual(ref('{{< mediafigure src="chemistry/x" kind="photo" alt="A page of Section 5.1." >}}\n{{< /mediafigure >}}'), [], 'an alt');
  assert.deepEqual(ref('  answer="Section 5.1"\n  accept="Section 21.3"'), [], 'a key');
  assert.deepEqual(ref(`Body.\n\n${FOOTER}`), [], 'the front matter\'s description and the footer\'s adapted-from line');
  assert.deepEqual(sectionReferenceUnlinked('---\ntitle: x\ndescription: Heat, as in Section 5.1.\n---\n\nBody.\n', [], PAGE, { sections: SECTIONS }), [], 'another section in the front matter');
});

test('a section the footer says is left unlinked is exempt', () => {
  const stem = '  question="Using Section 21.3, find the half-life."';
  assert.equal(ref(`${stem}\n\n${FOOTER}`).length, 1);
  assert.deepEqual(ref(`${stem}\n\n${FOOTER.replace('WebP.', 'WebP; the reference to Section 21.3 in the half-life exercise left unlinked, since that page prints its answer.')}`), []);
});

test('the footer is not read unless asked: rule 9 names the body, examples, Source notes, and stems', () => {
  const page = `Body.\n\n${FOOTER.replace('WebP.', 'WebP; a link to Section 5.1 Energy Basics.')}`;
  assert.deepEqual(ref(page), []);
  assert.equal(ref(page, { footer: true }).length, 1);
});

test('the book\'s written sections are read from disk with their titles and paths', () => {
  const sections = chemistrySections();
  assert.equal(sections.get('5.1').url, '/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/');
  assert.equal(sections.get('5.1').title, 'Energy Basics');
  assert.ok(sections.size >= 100);
});

test('both lints are named and on', () => {
  assert.deepEqual(Object.keys(CH21B_LINTS), ['half-life-against-appendix-m', 'section-reference-unlinked']);
  assert.deepEqual([...CH21B_LINTS_ON], ['half-life-against-appendix-m', 'section-reference-unlinked']);
});
