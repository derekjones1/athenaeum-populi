// The lints the readings of Chemistry 2e 18.8–18.9 asked for (chemistry-ch18b.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CH18B_LINTS, CH18B_LINTS_ON, contradictedStateSymbol, formulasOfName, geometryAcceptSet, landingDescriptionSections, sectionPageExists, staleUnwrittenClause, stateTies, statedSpecies } from './chemistry-ch18b.mjs';
import { shortcodes } from '../lib/content.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const itemsOf = (text) => ['fillin', 'multiplechoice', 'textin', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const run = (rule, text) => rule(text, itemsOf(text));
const BODY = 'The chlorides PCl₃ and PCl₅ are the most important halides of phosphorus. Phosphorus trichloride is a colorless liquid that is prepared by passing chlorine over molten phosphorus. Phosphorus pentachloride is an off-white solid that is prepared by oxidizing the trichloride with excess chlorine.\n\n';
const selfcheck = (model, ...checks) => `{{< selfcheck question="Write a balanced equation for the reaction of P₄ with Cl₂." hint="h" >}}\n${model}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;
const textin = (question, answer, accept) => `{{< textin\n  question="${question}"\n  answer="${answer}"${accept === undefined ? '' : `\n  accept="${accept}"`}\n>}}\n`;

test('a name is read as the formula Section 2.6 builds, or an element\'s', () => {
  assert.deepEqual(formulasOfName('phosphorus pentachloride'), ['PCl₅']);
  assert.deepEqual(formulasOfName('dinitrogen tetroxide'), ['N₂O₄']);
  assert.deepEqual(formulasOfName('carbon monoxide'), ['CO']);
  assert.deepEqual(formulasOfName('tetraphosphorus decoxide'), ['P₄O₁₀']);
  assert.deepEqual(formulasOfName('bromine'), ['Br', 'Br₂']);
  assert.deepEqual(formulasOfName('white phosphorus'), []);
});

test('a state symbol in a key is read with its formula', () => {
  assert.deepEqual(statedSpecies('$\\ce{P4(s) + 10Cl2(g) -> 4PCl5(l)}$'), [{ formula: 'P₄', state: 's' }, { formula: 'Cl₂', state: 'g' }, { formula: 'PCl₅', state: 'l' }]);
  assert.deepEqual(statedSpecies('2Na[Al(OH)₄](s) and Ca(OH)₂(aq)'), [{ formula: 'Na[Al(OH)₄]', state: 's' }]);
});

test('a body sentence ties a substance to a state', () => {
  const ties = stateTies(BODY);
  assert.deepEqual(ties.map((t) => [t.formula, t.state]), [['PCl₃', 'l'], ['PCl₅', 's']]);
  assert.deepEqual(stateTies('Bromine, a dark red liquid, fumes.\n').map((t) => [t.formula, t.state]), [['Br', 'l'], ['Br₂', 'l']], 'an appositive');
  assert.deepEqual(stateTies('Hydrogen peroxide, H₂O₂, is a pale blue liquid.\n').map((t) => t.formula), ['H₂O₂'], 'a formula after its name');
  assert.deepEqual(stateTies('N₂O₄ and NO₂ are colorless and brown gases, respectively.\n').map((t) => t.formula), ['N₂O₄', 'NO₂'], 'a plural subject');
  assert.deepEqual(stateTies([
    'PCl₅ is not a liquid.', 'Liquid bromine fumes.', 'PCl₅ is denser than a liquid.', 'The reaction of PCl₅ is a gas-phase reaction.',
    'White phosphorus is a solid.', 'A solution of NaCl is a liquid.', 'NaCl is a solid solution former.',
  ].join(' ') + '\n'), [], 'a negation, a modifier, a comparison, a state word as a modifier, an allotrope, a preposition before the formula');
  assert.deepEqual(stateTies(`---\ntitle: PCl₅ is a liquid\n---\n\n${textin('PCl₅ is a liquid. Enter X.', 'x')}<small>PCl₅ is a liquid.</small>\n`), [], 'the front matter, items, and the footer are not the body');
});

test('a key, an answer display, a model answer, and a rubric clause against the body (18.8)', () => {
  // As the fix check found it: the model answer names the flaw; the clause still checks PCl₅(l).
  const named = selfcheck('$\\ce{P4(s) + 10Cl2(g) -> 4PCl5(l)}$. The source’s second equation writes phosphorus pentachloride as a liquid; this section describes it as an off-white solid.', 'P₄(s) + 10Cl₂(g) ⟶ 4PCl₅(l)');
  const hits = run(contradictedStateSymbol, BODY + named);
  assert.equal(hits.length, 1, 'the clause, not the model answer');
  assert.match(hits[0].message, /rubric clause writes PCl₅\(l\).*an off-white solid/);
  assert.deepEqual(run(contradictedStateSymbol, BODY + selfcheck('$\\ce{P4(s) + 10Cl2(g) -> 4PCl5(l)}$. The source’s second equation writes phosphorus pentachloride as a liquid; this section describes it as an off-white solid.', 'P₄(s) + 10Cl₂(g) ⟶ 4PCl₅')), [], '18.8 as fixed');
  assert.equal(run(contradictedStateSymbol, BODY + selfcheck('$\\ce{P4(s) + 10Cl2(g) -> 4PCl5(l)}$', 'P₄ and Cl₂ react')).length, 1, 'a model answer that does not name the flaw');
  assert.equal(run(contradictedStateSymbol, BODY + textin('Write the equation. Enter the equation.', 'P4(s) + 10Cl2(g) -> 4PCl5(l)', '4PCl5(l)')).length, 2, 'a textin key and an accept member');
  assert.equal(run(contradictedStateSymbol, `${BODY}{{< fillin question="q" answer="2" answerDisplay="$\\ce{P4(s) + 10Cl2(g) -> 4PCl5(l)}$" >}}\n`).length, 1, 'an answer display');
  assert.deepEqual(run(contradictedStateSymbol, BODY + textin('Write the equation.', 'P4(s) + 6Cl2(g) -> 4PCl3(l)') + selfcheck('PCl₅(s) forms.', 'PCl₅(s) forms')), [], 'states the body agrees with');
  assert.deepEqual(run(contradictedStateSymbol, 'Some body.\n\n' + selfcheck('$\\ce{P4(s) + 10Cl2(g) -> 4PCl5(l)}$', 'PCl₅(l)')), [], 'no tie on the page');
});

test('a geometry field accepts the adjective and the noun of its shape, and nothing else (18.8)', () => {
  const field = (answer, accept) => textin('Draw the Lewis structure and describe the geometry for the following: PF₅. Enter the geometry.', answer, accept);
  assert.deepEqual(run(geometryAcceptSet, field('trigonal bipyramid', 'trigonal bipyramidal') + field('tetrahedral', 'tetrahedron') + field('linear')), [], '18.8 as ruled; a shape with one form');
  assert.deepEqual(run(geometryAcceptSet, textin('Predict the structure. Enter the molecular structure.', 'seesaw', 'sawhorse|see saw|saw horse|sawhorse or seesaw|seesaw shaped') + textin('x. Enter the molecular structure.', 'bent', 'angular|bent or angular')), [], 'the module\'s second names and figure labels (7.6)');
  const plural = run(geometryAcceptSet, field('tetrahedral', 'tetrahedron|tetrahedrons'));
  assert.equal(plural.length, 1);
  assert.match(plural[0].message, /"tetrahedrons", a plural/);
  assert.match(run(geometryAcceptSet, field('tetrahedral', 'tetrahedron|tetrahedral geometry'))[0].message, /"tetrahedral geometry", a name with a word after it/);
  assert.match(run(geometryAcceptSet, field('octahedral'))[0].message, /lacks accept="octahedron"/);
  assert.match(run(geometryAcceptSet, field('trigonal bipyramid'))[0].message, /lacks accept="trigonal bipyramidal"/);
  assert.match(run(geometryAcceptSet, field('seesaw', 'sawhorse'))[0].message, /lacks accept="see saw"/);
  assert.match(run(geometryAcceptSet, field('tetrahedral', 'tetrahedron|square planar'))[0].message, /another shape's name/);
  assert.match(run(geometryAcceptSet, field('tetrahedral', 'Tetrahedron|tetrahedron'))[0].message, /a capital/);
  assert.match(run(geometryAcceptSet, field('pyramidal', 'pyramid'))[0].message, /no shape name the table knows/);
  assert.deepEqual(run(geometryAcceptSet, textin('Enter the oxidation state.', 'linear', 'straight') + textin('Enter the geometry.', 'octahedral', 'x').replace('accept', 'answerForm')), [], 'not a geometry field');
  assert.match(run(geometryAcceptSet, textin('What is the shape of the molecule?', 'tetrahedral'))[0].message, /lacks accept="tetrahedron"/, 'a paired shape name is a geometry key whatever its closing (the older pair rule, retired December 10, 2026)');
});

test('a geometry field accepts the second name an answer image prints beside its key, and no other (20.4, IMAGE_LABELS)', () => {
  const pyridine = (accept) => textin('What are the hybridizations, electron domain geometries, and molecular geometries about the nitrogen atoms in pyridine and in the pyridinium ion? Enter the molecular geometry about the nitrogen atom in pyridine.', 'bent', accept);
  assert.deepEqual(run(geometryAcceptSet, pyridine('nonlinear')), [], 'the image prints "nonlinear or bent"');
  assert.deepEqual(run(geometryAcceptSet, pyridine('nonlinear|angular')), [], 'and the table\'s other name of the bent shape (the keys gate reads the same table)');
  assert.match(run(geometryAcceptSet, pyridine('nonlinear|linear'))[0].message, /"linear", another shape's name/);
  assert.match(run(geometryAcceptSet, pyridine('non-linear'))[0].message, /"non-linear", no form of the shape/, 'a spelling the image does not print');
  assert.match(run(geometryAcceptSet, textin('x. Enter the molecular structure.', 'linear', 'nonlinear'))[0].message, /"nonlinear", no form of the shape/, 'the second name of another key');
});

test('a landing\'s description names every section of its Sections list (18.10)', () => {
  const LANDING = 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/_index.md';
  const landing = (description, ...titles) => `---\ntitle: X\ndescription: Representative Metals — ${description}\n---\n\nIntro.\n\n## Sections\n\n${titles.map((title) => `- **${title}** — describing it.`).join('\n')}\n\n---\n\n<small>Footer.</small>\n`;
  const titles = ['Periodicity', 'Occurrence, Preparation, and Properties of Nitrogen', 'Occurrence, Preparation, and Properties of Phosphorus', 'Occurrence, Preparation, and Properties of Sulfur'];
  assert.deepEqual(landingDescriptionSections(landing('periodicity, nitrogen, phosphorus, and sulfur.', ...titles), [], LANDING), []);
  const short = landingDescriptionSections(landing('periodicity, nitrogen, and phosphorus, their occurrence, preparation, and properties.', ...titles), [], LANDING);
  assert.equal(short.length, 1, 'the words every title shares do not name a section');
  assert.match(short[0].message, /names nothing of the section "Occurrence, Preparation, and Properties of Sulfur"/);
  assert.deepEqual(landingDescriptionSections(landing('periodicity, nitrogen, phosphorus, and the halogen.', 'Periodicity', 'Nitrogen', 'Phosphorus', 'Occurrence of Halogens (Group 17)'), [], LANDING), [], 'a plural matches its singular; a parenthesis is not read');
  assert.deepEqual(landingDescriptionSections(landing('periodicity.', ...titles), [], LANDING.replace('_index.md', '01-periodicity.md')), [], 'a section page is not a landing');
  const { errors } = lintLeaks(landing('periodicity, nitrogen, and phosphorus.', ...titles), LANDING);
  assert.ok(errors.some((e) => /names nothing of the section/.test(e)), 'on: lints-leaks.mjs runs it on a landing');
});

test('a clause that calls a landed section "not yet written" is stale (17.7, 18.10)', () => {
  const PAGE = 'content/physical-sciences/chemistry/17-electrochemistry/07-electrolysis.md';
  const footer = (clause) => `Body.\n\n---\n\n<small>Changes: ${clause}; and nothing else.</small>\n`;
  const landed = (file, chapter, section) => chapter === 18 && section === 11;
  const stale = staleUnwrittenClause(footer('a Source note citing Section 18.11 of the source (not yet on this site, so plain text)'), [], PAGE, landed);
  assert.equal(stale.length, 1);
  assert.match(stale[0].message, /Section 18\.11 … .*on the site now/);
  assert.equal(staleUnwrittenClause(footer('Section 18.11 Occurrence, Preparation, and Properties of Halogens named in plain text, since that page is not yet written'), [], PAGE, landed).length, 1);
  assert.deepEqual(staleUnwrittenClause(footer('the reference to Section 21.3 Radioactive Decay, in plain text since that page is not yet written'), [], PAGE, landed), [], 'a section still to come');
  assert.deepEqual(staleUnwrittenClause(footer('citing Section 18.11, linked to its page; Section 21.3 is not yet written'), [], PAGE, landed), [], 'the clause is read to its own semicolon');
  assert.equal(sectionPageExists(PAGE, 17, 7), true, 'the real tree: 17.7 is on disk');
  assert.equal(sectionPageExists(PAGE, 17, 99), false);
  assert.equal(sectionPageExists('elsewhere/page.md', 17, 7), false);
});

test('the lints are registered and on', () => {
  assert.deepEqual(Object.keys(CH18B_LINTS), ['contradicted-state-symbol', 'geometry-accept-set', 'landing-description-sections', 'stale-unwritten-clause']);
  for (const name of CH18B_LINTS_ON) assert.ok(CH18B_LINTS[name], name);
  assert.ok(CH18B_LINTS_ON.includes('contradicted-state-symbol'), 'on since December 9, 2026');
  assert.ok(CH18B_LINTS_ON.includes('geometry-accept-set'), 'on since December 9, 2026, the member "tetrahedral geometry" cut');
  const page = `---\ntitle: X\n---\n\n${BODY}${textin('Predict the geometry. Enter the electron-pair geometry.', 'tetrahedral', 'tetrahedron|tetrahedral geometry')}`;
  const { errors } = lintLeaks(page, 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/08-occurrence-preparation-and-properties-of-phosphorus.md');
  assert.ok(errors.some((e) => /"tetrahedral geometry", a name with a word after it/.test(e)), 'on: lints-leaks.mjs runs it');
  const { errors: ruled } = lintLeaks(page.replace('|tetrahedral geometry', ''), 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/08-occurrence-preparation-and-properties-of-phosphorus.md');
  assert.ok(!ruled.some((e) => /a name with a word after it/.test(e)), 'the field as ruled is clean');
});
