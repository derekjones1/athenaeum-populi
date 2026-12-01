// "The figure of <what it shows> above": the ONE picture those words pick
// out, or the binding the item has unread — never a guess. Chemistry 2e
// 14.2's lime-juice items bound to the indicator photograph under "the figure
// of the pH and pOH scales above" (gate round 6, November 30, 2026); the
// first reading of the name then bound ten of the 27 items it moved to the
// wrong picture (the nearest of several that shared the most words). Each
// case below is the real page's words and descriptions, shortened, with its
// nearest sound case.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dependencyOf, figureLikeBlocks, NAMED_PICTURE_ABOVE_ON, referencesContext } from './exercise-context.mjs';
import { shortcodes } from './content.mjs';

const figure = (src, alt, caption = '') => `{{< mediafigure src="book/${src}" kind="diagram" alt="${alt}" >}}\n${caption}\n{{< /mediafigure >}}`;
/** The file name of the picture `hint` binds to on a page of `figures` (in page order) above the item, or null. */
const boundTo = (figures, hint, options = {}) => {
  const source = `Body.\n\n${figures.join('\n\nMore body.\n\n')}\n\n{{< selfcheck\n  question="Answer it."\n  hint="${hint}"\n>}}\nModel answer.\n{{< /selfcheck >}}\n`;
  const [sc] = [...shortcodes(source, 'selfcheck')].map((found) => ({ kind: 'selfcheck', ...found }));
  const block = dependencyOf(sc, figureLikeBlocks(source, { exerciseSpans: [sc] }), referencesContext(sc, options));
  return block ? /src="book\/([^"]+)"/.exec(block.raw)?.[1] ?? block.kind : null;
};
const unread = (figures, hint) => boundTo(figures, hint, { namedAbove: false });

test('the switch is on', () => {
  assert.equal(NAMED_PICTURE_ABOVE_ON, true);
});

test('Chemistry 14.2: the chart the name describes, past the nearer photograph', () => {
  const page = [
    figure('CNX_Chem_14_02_phscale', 'A chart with a column of [H₃O⁺] (M), a pH column from −1 to 15, and a pOH column from 15 to −1.', 'The pH and pOH scales represent concentrations of H₃O⁺ and OH⁻.'),
    figure('CNX_Chem_14_02_indicator', 'Eight vials of colored liquid in a row, and a card of indicator papers.', 'Indicators change color with pH.'),
  ];
  const hint = 'See the figure of the pH and pOH scales above for useful information.';
  assert.equal(boundTo(page, hint), 'CNX_Chem_14_02_phscale');
  assert.equal(unread(page, hint), null, 'unread, the named phrase binds nothing');
  assert.equal(boundTo(page, 'See the figure of the colored vials and indicator papers above.'), 'CNX_Chem_14_02_indicator');
  assert.equal(boundTo(page, 'See the figure of a rainbow above.'), unread(page, 'See the figure of a rainbow above.'), 'a name that describes no picture binds as unread');
  assert.equal(boundTo(page, 'Use the figure above.'), 'CNX_Chem_14_02_indicator', 'an unnamed figure: the nearest, as before');
});

test('Chemistry 7.6: words every picture says pick out nothing; the alt that opens with the name does', () => {
  const page = [
    figure('CNX_Chem_07_06_molgeom', 'A table of molecular structures. Its rows are the number of electron regions, two to six; its columns the number of lone pairs.', 'The molecular structures are identical to the electron-pair geometries when there are no lone pairs present.'),
    figure('CNX_Chem_07_06_Axeq', 'Four panels, each drawn on a green trigonal bipyramid.', 'In a trigonal bipyramid, the molecular structure depends on where the lone pairs go.'),
    figure('CNX_Chem_07_06_H2Omol', 'Two panels, each a green triangular pyramid with an oxygen atom at its center.', 'The molecular structure of water is bent.'),
  ];
  const hint = 'Write the Lewis structure of the ion, then use the figure of molecular structures above.';
  assert.equal(boundTo(page, hint), 'CNX_Chem_07_06_molgeom', 'not the nearest drawing whose caption says molecular structure');
  // Sound neighbour: without the table, three captions say it and no title
  // does — nothing, as unread.
  assert.equal(boundTo(page.slice(1), hint), null);
  assert.equal(unread(page.slice(1), hint), null);
});

test('Anatomy and Physiology 5.1: five captions say the name; the file name picks one', () => {
  const page = [
    figure('503_Epidermis', 'A low-power light micrograph. A thin, dark purple layer runs along the top.', 'The epidermis is epithelium composed of multiple layers of cells.'),
    figure('502_Layers_of_epidermis', 'A drawing of a column of epidermis above a pink mound of dermis.', 'The epidermis of thick skin has five layers; its cells flatten toward the top.'),
    figure('505_Cells_of_the_Epidermis', 'A grayscale electron micrograph of the epidermis, shown inside a slide-viewer window.', 'The cells in the different layers of the epidermis originate from basal cells.'),
  ];
  assert.equal(boundTo(page, 'In the micrograph of the cells of the epidermis above, what is distinctive?'), '505_Cells_of_the_Epidermis');
  // Sound neighbour: two titles that both say the name — nothing, not the nearer.
  const twin = [...page.slice(0, 2), figure('505b_Cells_of_the_Epidermis', 'A second micrograph of the epidermis.', 'More cells of the epidermis.'), page[2]];
  assert.equal(boundTo(twin, 'In the micrograph of the cells of the epidermis above, what is distinctive?'), null);
  // One word is not a name: "the micrograph of the epidermis" binds as unread.
  assert.equal(boundTo(page, 'In the micrograph of the epidermis above, what do you notice?'), unread(page, 'In the micrograph of the epidermis above, what do you notice?'));
});

test('Chemistry 9.2: the photograph the source links, by its file name and its alt, past the nearer reef', () => {
  const scuba = figure('CNX_Chem_09_02_Scuba', 'A diver in a black wetsuit swims face down above a sandy seabed.', 'Scuba divers use compressed air to breathe while underwater.');
  const reef = figure('CNX_Chem_09_02_GreatBarri', 'A reef under blue water crowded with corals.', 'Scuba divers, whether at the Great Barrier Reef or in the Caribbean, must be aware of buoyancy.');
  const hint = 'Look at the bubbles in the photograph of a scuba diver above.';
  assert.equal(boundTo([scuba, reef], hint), 'CNX_Chem_09_02_Scuba');
  // Sound neighbour: the diver's photograph filed and described without the
  // name's words — the two captions cannot be told apart, so nothing.
  assert.equal(boundTo([figure('CNX_Chem_09_02_Photo1', 'A person swims face down above a sandy seabed.', 'Scuba divers use compressed air.'), reef], hint), null);
});

test('Chemistry 9.5 and 9.6: two pictures that say the name equally, and none says all of it — nothing, not the nearer', () => {
  const speeds = [
    figure('CNX_Chem_09_05_MolSpeed1', 'A graph of Number of molecules against Speed u (m/s).', 'The molecular speed distribution for oxygen at 300 K.'),
    figure('CNX_Chem_09_05_MolSpeed2', 'A graph of Fraction of molecules against Speed u (m/s), labeled N₂.', 'The molecular speed distribution for nitrogen gas shifts to the right at higher temperatures.'),
    figure('CNX_Chem_09_05_MolSpeed3', 'A graph of Fraction of molecules against Speed u (m/s). Five blue curves, labeled Xe, Kr, Ar, Ne, and He.', 'Molecular speed is directly related to molecular mass.'),
  ];
  assert.equal(boundTo(speeds, 'Compare the curves in the figure of the speed distributions of the noble gases above.'), null);
  const z = [
    figure('CNX_Chem_09_06_ZvsPgraph', 'A graph of Z, from 0 to 2.0, against P (atm), from 0 to 1000.', 'A graph of the compressibility factor (Z) vs. pressure shows that gases deviate from ideal behavior.'),
    figure('CNX_Chem_09_06_Exercise1_img', 'Six graphs, two to a row. Gas C: Z against pressure, a curve.', ''),
  ];
  assert.equal(boundTo(z, 'Read the graph of $Z$ against pressure above, at low and at high pressures.'), null);
  // The names as reworded (December 1, 2026), each in words only its own
  // picture's description says: "five … curves labeled", "five gases".
  assert.equal(boundTo(speeds, 'It is shown in the graph of the five speed curves labeled Xe, Kr, Ar, Ne, and He above.'), 'CNX_Chem_09_05_MolSpeed3');
  const zFull = [
    figure('CNX_Chem_09_06_ZvsPgraph', 'A graph of Z, from 0 to 2.0, against P (atm), from 0 to 1000. Five colored curves start at Z = 1.0 at zero pressure. A legend at the right names the five gases by color.', 'A graph of the compressibility factor (Z) vs. pressure shows that gases deviate from ideal behavior.'),
    z[1],
  ];
  assert.equal(boundTo(zFull, 'Read the graph of $Z$ against pressure for five gases above, at low and at high pressures.'), 'CNX_Chem_09_06_ZvsPgraph');
  // Sound neighbour (9.2): one picture says every word, past a nearer one
  // that says only "two graphs".
  const syringe = [
    figure('CNX_Chem_09_03_BoylesLaw1', 'A syringe with a pressure gauge on top, and beside it two graphs of its volume against pressure.', 'When a gas occupies a smaller volume, it exerts a higher pressure.'),
    figure('CNX_Chem_09_02_Boyleslaw2', 'Two graphs on a pale peach background, with no numbers on their axes.', 'The relationship between pressure and volume is inversely proportional.'),
  ];
  assert.equal(boundTo(syringe, 'Read the volume from the figure of the syringe and its two graphs above.'), 'CNX_Chem_09_03_BoylesLaw1');
});

test('Chemistry 8.4: a name word no picture says picks out nothing', () => {
  const page = [
    figure('CNX_Chem_08_04_X2MOs-bb74', 'Eight gray columns side by side, headed Li₂ to Ne₂. Each column holds the same eight valence molecular orbitals.', 'This shows the MO diagrams for each homonuclear diatomic molecule in the second period.'),
    figure('CNX_Chem_08_04_O2MO-912b', 'An energy arrow labeled E points up at the left; the molecular orbitals of O₂.', 'The molecular orbital energy diagram for O₂ predicts two unpaired electrons.'),
  ];
  assert.equal(boundTo(page, 'Compare the Li₂ and F₂ columns in the figure of the third-period molecular orbital diagrams above.'), null, 'not O₂\'s diagram, the nearest that says "molecular orbital diagram"');
  // A hyphenated word is its parts (December 1, 2026): "second-period" is
  // the caption's "in the second period". Read as one word it was in no
  // description, and 8.4's three items and 5.2's three bound nothing.
  assert.equal(boundTo(page, 'Compare the Li₂ and F₂ columns in the figure of the second-period molecular orbital diagrams above.'), 'CNX_Chem_08_04_X2MOs-bb74');
  assert.equal(boundTo(page, 'Compare the order of the levels in the figure of the second-period diagrams above.'), 'CNX_Chem_08_04_X2MOs-bb74');
  assert.equal(boundTo(page, 'Compare the columns in the figure of the homonuclear diatomic molecules above.'), 'CNX_Chem_08_04_X2MOs-bb74');
});

test('Anatomy and Physiology 15.3 and 14.2: the name ends where the figure\'s name ends', () => {
  const page = [
    figure('1509_Pupillary_Reflex_Pathways', 'Light shone into one eye makes both pupils constrict.', 'The pupil is under competing autonomic control in response to light levels hitting the retina.'),
    figure('1510_Fiber_Tracts_of_the_Central_Autonomic_System', 'Two panels. A brain cut down the midline, just above the brain stem.', 'The hypothalamus is the control center for many homeostatic mechanisms; its pathways descend.'),
  ];
  const hint = 'Reread the caption of the figure of the pupillary reflex pathways and the last sentence of the paragraph just above the figure of the fiber tracts.';
  assert.equal(boundTo(page, hint), null, '"above" is said of the paragraph');
  assert.equal(referencesContext({ kind: 'selfcheck', params: { hint } }), null);
  assert.equal(boundTo(page, 'Reread the caption of the figure of the pupillary reflex pathways above.'), '1509_Pupillary_Reflex_Pathways', 'the sound neighbour: the figure itself named');
  const homunculus = [figure('1421_Sensory_Homunculus', 'A cartoon of the sensory homunculus.', 'A cartoon representation of the sensory homunculus.')];
  assert.equal(boundTo(homunculus, 'Look at the figure of the sensory homunculus and the end of the paragraph above it.'), null);
  assert.equal(boundTo(homunculus, 'Look at the figure of the sensory homunculus above.'), '1421_Sensory_Homunculus');
});
