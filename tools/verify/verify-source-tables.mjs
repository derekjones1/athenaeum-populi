#!/usr/bin/env node
/**
 * verify-source-tables — hold every table cell of a reference page to the
 * pinned CNXML.
 *
 *   node tools/verify/verify-source-tables.mjs [--min-cells N]
 *
 * A reference page is data: Chemistry 2e's Appendix G is 403 rows that the
 * keyed exercises of chapters 5 and 16 are worked from, Appendix L 136
 * half-cell potentials. Nothing on such a page is graded, so no answer gate
 * reads it, and a digit that drifts — in transcription, or in a later hand
 * edit — would be a wrong answer chapters away with every gate green. This
 * tool is the agent-free reading: for every appendix page in the source map
 * it lays the module's `<table>`s beside the page's Markdown tables and
 * requires each source row to be a page row, in order, cell for cell.
 *
 * Cells are compared as skeletons (tools/lib/source-tables.mjs): the
 * characters with the typesetting taken away and every raised or lowered one
 * marked, so `10<sup>−27</sup>` matches `$10^{-27}$`, while `1024` cannot
 * stand for `10²⁴`, nor `Al₃₊` for `Al³⁺`. (Until December 23, 2026 a math
 * cell was read without its `^` and `_`: a changed digit or sign of an
 * exponent failed, `10^{24}` typed `1024` did not.)
 *
 * What a page may do to a source table, and how the tool follows it
 * (docs/subjects/chemistry.md "Appendices"):
 *   - a cell a `morerows` span carries down is repeated on each row;
 *   - a cell the source breaks across lines is one row per line, the row's
 *     other cells repeated, or one cell that keeps the lines, broken by
 *     `<br>` or an `aligned` row (Physics Appendix C's Planck constant);
 *   - a full-width group row is a row whose only filled cell is the group;
 *   - a table the print folds into side-by-side column sets is one list
 *     (`unfold` below), in the page's own order when the print's order is
 *     only its pagination (`anyOrder`: the rows are matched as a set);
 *   - an image in a cell is typed as text, or shown as a figure outside the
 *     table (`images`, a stem → the text, or '' for a figure);
 *   - a column of figures leaves the table with its heading (`droppedHeads`);
 *   - a footnote is a sentence below the table.
 * A cell the page writes differently ON PURPOSE — a corrected source defect,
 * a notation the skeleton cannot fold — is listed in `deviations` with its
 * reason; one that no longer applies fails as stale. A page table the source
 * does not have is named in `added` by its bold title. Appendix A's list of
 * the elements is such a table — the source's periodic table is an image —
 * and it is not left unread: `elements` holds it, cell for cell, to
 * `data/chemistry/elements.json`, the file the periodic-table figure is
 * drawn from and every molar mass is computed from
 * (tools/source/elements-table.mjs writes it).
 *
 * With a bundle absent the tool says which pages it could not read and
 * applies no rule, as verify-source-keys does; ATHENAEUM_REQUIRE_SOURCES=1
 * (CI) makes that a failure. `--min-cells` is a FLOOR on the cells confirmed,
 * so a run that silently reads nothing cannot pass.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { integerFlag, parseCliArgs } from '../lib/cli.mjs';
import { loadElements } from '../lib/elements.mjs';
import { KEY_EQUATIONS_CLASS, descendants, loadSourceLock, localName, parseXml } from '../lib/openstax-source.mjs';
import {
  compareLists, mediaStem, moduleTables, pageSkeleton, pageTables, referenceTables, sourceFootnotes, sourceSkeleton,
} from '../lib/source-tables.mjs';
import { ELEMENTS_TABLE_TITLE, compareElementsTable } from '../source/elements-table.mjs';
import { compareConstantsTable, constantDeviations, loadConstants } from '../source/constants-table.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * Per-module reading notes, keyed "<bundle>:<moduleId>".
 *
 * `deviations` are [source skeleton, page skeleton, reason], the plain
 * reading for a math cell and the `marks` one for any other; one that moves
 * a script on or off the line is written in the `scripts` reading. The reason of a
 * corrected source defect names its erratum in docs/openstax-errata.md.
 */
export const TABLE_NOTES = Object.freeze({
  // Appendix A: the source's periodic table is an image. The page draws its
  // own from data/chemistry/elements.json and lists the same file as a table,
  // which is read against that file (`elements`), not against the CNXML.
  'chemistry-bundle:m68859': { added: [ELEMENTS_TABLE_TITLE], elements: true },
  // Appendix D: the source's table mixes the exact SI values of 2019 with
  // measured values of older adjustments. The page prints one adjustment
  // throughout, from data/chemistry/constants.json (NIST's CODATA listing).
  // The table is still read against the CNXML: `constants` supplies one
  // deviation per value the data file changes, from the source's number
  // recorded there to the number the page must print.
  // Appendix C: the source truncates a cubic foot, 28.3168… L, to 28.316;
  // Section 1.6's own table (m68683) prints the rounded 28.317. It also marks
  // two relations to the millimeter of mercury "(exact, definition)" that
  // are not exact; the page prints them without the mark.
  'chemistry-bundle:m68861': {
    deviations: [
      ['=28.316L', '=28.317L', 'erratum 3043: 1 ft³ = (0.3048 m)³ = 28.3168… L, which is 28.317 L at five figures; the source truncates'],
      ['=1mmHg(exact,definition)', '=1mmHg', 'erratum 3233: a torr is 1/760 atm, a millimeter of mercury about one part in seven million more; Section 9.1 says the two no longer correspond exactly'],
      ['=760mmHg(exact,definition)', '=760mmHg', 'erratum 3233: an atmosphere is exactly 760 torr, not exactly 760 mm Hg'],
      ['=0.9144m', '=0.9144m(exact,definition)', 'erratum 6367 (C): the yard is defined as exactly 0.9144 m; the source leaves the mark off'],
      ['=1thermochemicalcalorie(cal)', '=1thermochemicalcalorie(cal)(exact,definition)', 'erratum 6367 (C): the thermochemical calorie is defined as exactly 4.184 J; the source leaves the mark off'],
      ['=4.184×107erg', '=4.184×107erg(exact,definition)', 'erratum 6367 (C): exact, since the calorie is exactly 4.184 J and the erg exactly 10⁻⁷ J'],
    ],
  },
  'chemistry-bundle:m68862': { constants: true },
  'chemistry-bundle:m68863': {
    deviations: [
      ['6.088', '6.01', 'erratum 3299: the enthalpy of melting of ice is 6.01 kJ/mol, the value Section 10.3 of the source itself prints; 6.088 is a misprint'],
      ['K_w10^-^1^4', 'K_w(×10^-^1^4)', 'the source runs the power of ten into the symbol; the page says how it applies'],
      ['SpecificHeatCapacityforWater', 'Quantityandvalue', 'the one-column table’s only heading is its title, which the page sets as the bold line above'],
      ['WaterCryoscopic(FreezingPointDepression)andEbullioscopic(BoilingPointElevation)Constants', 'Quantityandvalue', 'the one-column table’s only heading is its title, which the page sets as the bold line above'],
    ],
  },
  // Appendix G: the calcite row prints the values of dissolved calcium
  // carbonate (the NBS tables' "ai" row, the entropy's sign dropped); the
  // page prints the tables' calcite row.
  // Seven more rows disagree with themselves (free energy recomputed from
  // the row's enthalpy and entropy) and are corrected from the same tables.
  // Four more (November 23, 2026): two transposed enthalpies, an entropy of
  // 0.00, and a liquid's row carrying the solid's entropy; and Al(g), one
  // digit of the enthalpy, found by reading every row against the tables.
  'chemistry-bundle:m68865': {
    deviations: [
      ['-1220.0', '-1206.9', 'erratum 3377: −1219.97 kJ/mol is the enthalpy of formation of the dissolved ions; calcite is −1206.92 (NBS tables, 1982, p. 2-272)'],
      ['-1081.4', '-1128.8', 'erratum 3377: −1081.39 kJ/mol is the free energy of formation of the dissolved ions; calcite is −1128.79'],
      ['110.0', '92.9', 'erratum 3377: −110.0 J/(K·mol) is the entropy of the dissolved ions, printed without its sign; calcite is 92.9'],
      ['11.13', '111.3', 'erratum 3378: the entropy of I⁻(aq) is 111.3 J/(K·mol) (NBS tables, 1982, p. 2-52); the decimal point slipped'],
      ['95.65', '-95.65', 'erratum 3379: the enthalpy of formation of IF(g) is −95.65 kJ/mol (NBS tables, p. 2-53); the sign was dropped'],
      ['H_2PO_4^2-(aq)', 'H_2PO_4^-(aq)', 'erratum 3380: dihydrogen phosphate carries one negative charge; the values are those of H₂PO₄⁻ (NBS tables, p. 2-73)'],
      ['Hg^2+(aq)', 'Hg_2^2+(aq)', 'erratum 3381: 172.4, 153.9, 84.5 are the values of the mercury(I) ion Hg₂²⁺ (NBS tables, p. 2-150); the row above is Hg²⁺'],
      ['-3445.06', '-3440.84', 'erratum 3382: the enthalpy of formation of Al₂(SO₄)₃(s) is −3440.84 kJ/mol (NBS tables, p. 2-129)'],
      ['-3506.61', '-3099.94', 'erratum 3382: the free energy of formation of Al₂(SO₄)₃(s) is −3099.94 kJ/mol; the printed value is about 400 kJ/mol from the row’s own enthalpy and entropy'],
      ['-492.4', '-', 'erratum 3383: −492.4 is 221 kJ/mol from the free energy the Al₂S₃ row’s own enthalpy and entropy give; the NBS tables (p. 2-129) print no free energy, and the page prints a dash'],
      ['CaSO_3·H_2O(s)', 'CaSO_3·2H_2O(s)', 'erratum 3384: −1752.68, −1555.19, 184.10 are self-consistent only for the dihydrate (−1554.7 computed), not the monohydrate (−1624.3)'],
      ['-576.27', '-567.27', 'erratum 3385: the enthalpy of formation of KF(s) is −567.27 kJ/mol (NBS tables, p. 2-329); two digits are exchanged'],
      ['-1378.83', '-1387.83', 'erratum 3386: the enthalpy of formation of Mn₃O₄(s) is −1387.8 kJ/mol (NBS tables, p. 2-191); two digits are exchanged'],
      ['0.00', '-', 'erratum 3387: an entropy of 0.00 for HgSO₄(s) is impossible for a compound at 298 K; the NBS tables (p. 2-151) print no entropy, and the page prints a dash'],
      ['-1124.3', '-', 'erratum 3388: −1124.3 is 17.5 kJ/mol from the free energy the H₃PO₄(l) row’s own enthalpy and entropy give; the NBS tables (p. 2-73) print no free energy for the liquid'],
      ['110.5', '-', 'erratum 3388: 110.5 J/(K·mol) is the entropy of solid H₃PO₄ (110.50, the row above); the NBS tables print no entropy for the liquid'],
      ['149.43', '149.34', 'erratum 4267 (December 13, 2026): the free energy of formation of N₂H₄(l) is 149.34 kJ/mol (NBS tables, 1982, p. 2-65); two digits are exchanged'],
      ['324.4', '326.4', 'erratum 3389: the enthalpy of formation of Al(g) is 326.4 kJ/mol (NBS tables, p. 2-127); the row’s own free energy and entropy give 326.3'],
      ['HNO_3', 'HNO_3(aq)', 'erratum 6368 (G): −206.64 kJ/mol is nitric acid in solution (NBS tables, 1982, p. 2-65: −206.51 in 15 H₂O, −206.82 in 25 H₂O); the source names no state'],
      ['', '-', 'the source leaves three missing values blank (H₃O⁺ free energy; Hg²⁺ enthalpy and entropy); the page prints the table’s dash'],
    ],
  },
  // Appendix H: nine formulas are printed as images; the Lewis structures
  // leave the table and follow it as figures.
  'chemistry-bundle:m68866': {
    images: {
      CNX_Chem_00_HH_chemform1_img: 'H_2AsO_4^-',
      CNX_Chem_00_HH_chemform2_img: 'HAsO_4^2-',
      CNX_Chem_00_HH_chemform3_img: 'HCO_3^-',
      CNX_Chem_00_HH_chemform4_img: 'HSO_4^-',
      CNX_Chem_00_HH_chemform5_img: 'HC_2O_4^-',
      CNX_Chem_00_HH_chemform6_img: 'H_2PO_4^-',
      CNX_Chem_00_HH_chemform7_img: 'HPO_4^2-',
      CNX_Chem_00_HH_chemform8_img: 'H_2PO_3^-',
      CNX_Chem_00_HH_chemform9_img: 'HSO_3^-',
    },
    figures: /^CNX_Chem_00_HH_1s/,
    droppedHeads: ['LewisStructure'],
    deviations: [
      ['HCNO', 'HNCO', 'erratum 6371 (H): isocyanic acid is H–N=C=O, HNCO, as the source draws it; HCNO is fulminic acid'],
    ],
  },
  'chemistry-bundle:m68867': { figures: /^CNX_Chem_00_II_ls/, droppedHeads: ['LewisStructure'] },
  'chemistry-bundle:m68868': {
    deviations: [
      ['CaSO4·2H_2O', 'CaSO_4·2H_2O', 'erratum 2914: the source leaves the 4 of CaSO₄ on the line'],
      ['^1_2Ag_2O(Ag^++OH^-)', '1/2Ag_2O(Ag^++OH^-)', 'the source stacks the ½ as a bare sub- and superscript; the page writes 1/2'],
      ['1.5×10-15', '7.40×10-14', 'erratum 3495 (November 24, 2026): the solubility product of PbCO₃ is 7.40 × 10⁻¹⁴ (CRC Handbook, 84th ed.); the source’s value is about fifty times too small'],
      ['9×10-15', '3.6×10-17', 'erratum 3495 (November 24, 2026): the solubility product of Hg₂CO₃ is 3.6 × 10⁻¹⁷ (CRC Handbook, 84th ed.); the source’s value is about two hundred fifty times too large'],
    ],
  },
  // Rows moved to their places by the element's symbol (Ce, N, [Cu(CN)₂]⁻).
  'chemistry-bundle:m68870': {
    anyOrder: true,
    deviations: [
      ['[Ag(S2O3)2]3++e-→Ag+2S2O32-', '[Ag(S2O3)2]3-+e-→Ag+2S2O32-', 'erratum 2915: the complex is an anion'],
      ['Ce3+3e-→Ce', 'Ce3++3e-→Ce', 'erratum 2915: the ion is printed without its plus sign'],
      ['Cr3+3e-→Cr', 'Cr3++3e-→Cr', 'erratum 2915: the ion is printed without its plus sign'],
      ['Pu3+3e-→Pu', 'Pu3++3e-→Pu', 'erratum 2915: the ion is printed without its plus sign'],
      ['[Zn(OH)4]2+2e-→Zn+4OH-', '[Zn(OH)4]2-+2e-→Zn+4OH-', 'erratum 2915: the ion is printed without its minus sign'],
      ['Zr4+4e-→Zr', 'Zr4++4e-→Zr', 'erratum 2915: the ion is printed without its plus sign'],
      ['+0.558', '+0.595', 'erratum 3496 (November 24, 2026): 0.558 V is the CRC potential of MnO₄⁻ + e⁻ → MnO₄²⁻; the electrochemical series of the CRC Handbook of Chemistry and Physics (P. Vanýsek) gives 0.595 V for MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻'],
      ['+0.10', '+0.01', 'erratum 3496 (November 24, 2026): the CRC electrochemical series gives 0.01 V for NO₃⁻ + H₂O + 2e⁻ → NO₂⁻ + 2OH⁻'],
      ['-0.3505', '-0.3588', 'erratum 3896 (December 3, 2026): −0.3505 V is the CRC potential of PbSO₄ + 2e⁻ → Pb(Hg) + SO₄²⁻, the lead-amalgam electrode; the electrochemical series of the CRC Handbook of Chemistry and Physics (P. Vanýsek) gives −0.3588 V for PbSO₄ + 2e⁻ → Pb + SO₄²⁻'],
      ['Co3++e-→Co2+(2mol//H2SO4)', 'Co3++e-→Co2+(2MH2SO4)', 'erratum 3496 (November 24, 2026): the CRC electrochemical series gives the condition as 2 molar H₂SO₄; “2 mol //” is garbled'],
      ['+0.76', '-0.83', 'erratum 3500 (November 25, 2026): NiS + 2e⁻ → Ni + S²⁻ is −0.83 V for α-NiS (Bard, Parsons & Jordan, Standard Potentials in Aqueous Solution, 1985; Latimer, Oxidation Potentials, 1952); a sulfide lies below its metal’s −0.257 V, and no reference prints 0.76 with either sign'],
      ['+1.628', '+1.645', 'erratum 6373 (L): 1.628 V is the CRC potential of HClO₂ + 3H⁺ + 3e⁻ → ½Cl₂ + 2H₂O; the electrochemical series of the CRC Handbook of Chemistry and Physics (P. Vanýsek) gives 1.645 V for HClO₂ + 2H⁺ + 2e⁻ → HClO + H₂O'],
    ],
  },
  // Appendix M: one three-column list printed as two side-by-side sets, on
  // two pages; the page lists it once, by atomic number and mass number.
  'chemistry-bundle:m68871': {
    unfold: 3,
    anyOrder: true,
    deviations: [
      ['23994Pu', '24094Pu', 'erratum 2916: the second plutonium-239 row carries plutonium-240’s half-life'],
      ['260105Ha', '260105Db', 'erratum 2917: element 105 is dubnium'],
      ['5.1×1015y', '4.41×1014y', 'erratum 3497 (November 24, 2026): the half-life of indium-115 is 4.41 × 10¹⁴ y (ENSDF, IAEA LiveChart); the source’s exponent is one too high'],
      ['23.54m', '23.45m', 'erratum 3497 (November 24, 2026): the half-life of uranium-239 is 23.45 min (ENSDF, IAEA LiveChart); two digits are exchanged'],
      ['2.3d', '2.356d', 'erratum 4264 (December 12, 2026): the half-life of neptunium-239 is 2.356 d (ENSDF, IAEA LiveChart), which is 2.4 d at two figures; Section 21.4 of the source prints 2.36 days'],
      ['5×1015y', '>5×1016y', 'erratum 6376 (M): no α decay of cerium-142 has been observed; ENSDF (IAEA LiveChart) lists only a lower limit, 5 × 10¹⁶ y'],
      ['(βorE.C.)', '(β^-orE.C.)', 'erratum 6375 (M): potassium-40 emits β⁻ (89.28% of decays, IAEA LiveChart); the source prints no sign'],
    ],
  },
  // Physics 1's seven appendices (December 24, 2026). `splitHeads`,
  // `headRow`, `summaryRows`, and `lineTables` are read by `referenceTables`
  // (tools/lib/source-tables.mjs), `lists` by `compareLists`.
  // Appendix A: the print indents six rows under the row that names them; the
  // page names the group in each, so a row read or filtered alone is whole.
  'university-physics-bundle:m58777': {
    deviations: [
      ['Line', 'Chargedensity:line', 'the print indents the row under “Charge density:”; the page repeats the group’s name'],
      ['Surface', 'Chargedensity:surface', 'the print indents the row under “Charge density:”; the page repeats the group’s name'],
      ['Volume', 'Chargedensity:volume', 'the print indents the row under “Charge density:”; the page repeats the group’s name'],
      ['Displacement', 'Length:displacement', 'the print indents the row under “Length:”; the page repeats the group’s name'],
      ['Distance', 'Length:distance', 'the print indents the row under “Length:”; the page repeats the group’s name'],
      ['Position', 'Length:position', 'the print indents the row under “Length:”; the page repeats the group’s name'],
      ['N·J/T', 'J/T', 'erratum 5435: a magnetic dipole moment is in N·m/T, which is J/T = A·m², the row’s own base units'],
      ['pascal(P)=(N/m2)', 'pascal(Pa)=(N/m2)', 'erratum 5436: the symbol of the pascal is Pa'],
      ['ν', 'v', 'erratum 5437: the symbol of speed is the letter v; the source types the Greek letter nu'],
    ],
  },
  // Appendix B: the lengths and the energies are each one table printed in
  // two halves, the second under a heading row of its own.
  'university-physics-bundle:m58615': {
    splitHeads: true,
    lineTables: ['Area', 'Volume', 'Acceleration', 'Power', 'Angle'],
    deviations: [
      ['9.460×1012', '9.461×1012', 'erratum 5438: a light-year is 9.4607 × 10¹² km'],
      ['5.259×105', '5.260×105', 'erratum 5439: 365.25 days, the table’s own year, are 525,960 min'],
      ['6.024×1026', '6.022×1026', 'erratum 5440: 1 kg is 6.022 × 10²⁶ u'],
      ['6.024×1023', '6.022×1023', 'erratum 5440: 1 g is 6.022 × 10²³ u'],
      ['ft.lb', 'ft·lb', 'erratum 5444: the foot-pound is a product, ft·lb, as the module prints it under Power'],
      ['7.779×102', '7.782×102', 'erratum 5441: 1 Btu = 1055.06 J is 778.17 ft·lb; no one Btu fits the source’s row'],
      ['3.088', '3.087', 'erratum 5455: the table’s calorie, 4.186 J, over 1.35582 J is 3.0874 ft·lb'],
      ['9.481×10-4', '9.478×10-4', 'erratum 5441: 1 J is 9.478 × 10⁻⁴ Btu of 1055.06 J'],
      ['9.481×10-11', '9.478×10-11', 'erratum 5441: 1 erg is 9.478 × 10⁻¹¹ Btu of 1055.06 J'],
      ['8.464×1018', '8.462×1018', 'erratum 5442: 1.35582 J over 1.602177 × 10⁻¹⁹ J is 8.462 × 10¹⁸'],
      ['=0.02832m3=28.32liters=7.477gallons', '=0.02832m3=28.32liters=7.481gallons', 'erratum 5443: 1 ft³ is 1728 in.³ and a gallon 231 in.³, so 7.481 gallons'],
      ['=3.788liters', '=3.785liters', 'erratum 5443: a gallon is 231 in.³ = 3.7854 liters'],
    ],
  },
  // Appendix C: 2022 CODATA values, as Chemistry's Appendix D; the rows are
  // data/physics/constants.json's and the values the one store's.
  'university-physics-bundle:m58616': { constants: 'physics-1', lineTables: ['Useful combinations of constants for calculations:'] },
  'university-physics-bundle:m58617': {
    splitHeads: true,
    // Erratum 5448: the table's last two rows are only in its text description.
    summaryRows: [['Neptune', '49,528', '17.15', '1.6'], ['Earth’s Moon', '3476', '0.01', '3.3']],
    lineTables: ['Other Data:'],
    deviations: [
      ['149.6(0.386fromEarth)', '149.6(0.384fromEarth)', 'erratum 5447: the mean distance is 0.3844 million km; the row’s own period gives 0.3845, and Section 13.4 of the source, citing this appendix, uses 384,000 km'],
    ],
  },
  // Appendix E: the geometry table's first row is set as its header, and the
  // formulas are lists.
  'university-physics-bundle:m58618': {
    headRow: true,
    lists: true,
    deviations: [
      ['sin(90^0-θ)=cosθ', 'sin(90°-θ)=cosθ', 'erratum 5449: a raised zero stands for the degree sign'],
      ['cos(90^0-θ)=sinθ', 'cos(90°-θ)=sinθ', 'erratum 5449: a raised zero stands for the degree sign'],
      ['tan(90^0-θ)=cotθ', 'tan(90°-θ)=cotθ', 'erratum 5449: a raised zero stands for the degree sign'],
    ],
  },
  // Appendix F: the site's own periodic table and the list of its elements,
  // as Chemistry's Appendix A.
  'university-physics-bundle:m58619': { added: [ELEMENTS_TABLE_TITLE], elements: true },
  'university-physics-bundle:m58620': {
    unfold: 3,
    deviations: [
      ['lota', 'Iota', 'erratum 5453: the name is typed with a lowercase L'],
      ['ψ', 'Ψ', 'erratum 5454: the capital of psi is Ψ; the source prints the lowercase letter in both columns'],
    ],
  },
});

/** Where a scripted skeleton stands on the line, raised, and lowered, in order: `10^2^3kg` → `·^·`. */
const scriptOrder = (scripts) => scripts.replace(/((?:\^|_)+)[^\^_]|[^\^_]/g, (whole, level) => (level ? level[0] : '·')).replace(/(.)\1+/g, '$1');

/** A source entry split at its top-level `<newline/>`s: one pseudo-entry per printed line. */
function entryLines(node) {
  const lines = [[]];
  for (const child of node.children || []) {
    if (typeof child !== 'string' && localName(child) === 'newline') lines.push([]);
    else lines.at(-1).push(child);
  }
  return lines.map((children) => ({ name: node.name, attributes: node.attributes, children }));
}

/** A source table's body as the rows a page is expected to carry; `pageRows` says which rows keep a cell's lines together. */
function expectedRows(table, notes, images, pageRows) {
  const empty = { plain: '', marked: '', scripts: '' };
  const skeletons = (node) => (node ? {
    plain: sourceSkeleton(node, { images }), marked: sourceSkeleton(node, { marks: true, images }), scripts: sourceSkeleton(node, { scripts: true, images }),
  } : empty);
  const rows = [];
  // Fewer page rows than printed lines: some rows keep their lines in one
  // cell. Such a row is expected whole unless the page row standing there
  // reads as its first line alone. Whichever is expected, every line of it is
  // compared, so a wrong choice can only fail.
  const linesOf = (row) => row.cells.map((cell) => (cell?.node ? entryLines(cell.node) : [null]));
  const printed = table.body.reduce((sum, row) => sum + Math.max(...linesOf(row).map((parts) => parts.length)), 0);
  const mayKeepLines = !notes.unfold && !notes.anyOrder && pageRows.length < printed;
  const reads = (cells) => {
    const want = cells.filter((cell) => cell.plain).map((cell) => cell.scripts).join('\u0001');
    return want === (pageRows[rows.length] ?? []).filter((text) => text.trim()).map((text) => pageSkeleton(text, { scripts: true })).join('\u0001');
  };
  for (const row of table.body) {
    const cells = linesOf(row);
    const lines = Math.max(...cells.map((parts) => parts.length));
    if (mayKeepLines && lines > 1 && !reads(cells.map((parts) => skeletons(parts[0])))) {
      rows.push(row.cells.map((cell) => skeletons(cell?.node)));
      continue;
    }
    for (let line = 0; line < lines; line += 1) {
      rows.push(cells.map((parts) => {
        const node = parts.length === 1 ? parts[0] : parts[line];
        return skeletons(node);
      }));
    }
  }
  if (!notes.unfold) return rows;
  const unfolded = [];
  for (let set = 0; set < table.columns / notes.unfold; set += 1) {
    for (const row of rows) {
      const cells = row.slice(set * notes.unfold, (set + 1) * notes.unfold);
      if (cells.some((cell) => cell.plain)) unfolded.push(cells);
    }
  }
  return unfolded;
}

/**
 * Compare one page with its module. Returns `{ cells, errors, usedDeviations }`.
 * Exported for the tests, which build both sides from fixtures.
 */
export function compareTables(moduleXml, markdown, notes = {}) {
  const errors = [];
  let cells = 0;
  const used = new Set();
  const deviations = notes.deviations || [];
  const deviates = (source, page) => {
    const index = deviations.findIndex(([from, to]) => from === source && to === page);
    if (index === -1) return false;
    used.add(index);
    return true;
  };
  const document = parseXml(moduleXml);
  const source = referenceTables(document, notes);
  // What each image in a cell stands for: the text the page types for it, or
  // '' for a drawing the page shows as a figure outside the table.
  const images = { ...(notes.images || {}) };
  for (const image of descendants(document, (node) => localName(node) === 'image')) {
    const stem = mediaStem(image.attributes.src);
    if (!Object.hasOwn(images, stem) && notes.figures?.test(stem)) images[stem] = '';
  }
  const added = new Set((notes.added || []).map((title) => pageSkeleton(title)));
  const page = pageTables(markdown).tables.filter((table) => !added.has(pageSkeleton(table.title)));
  const addedSeen = pageTables(markdown).tables.length - page.length;
  if (addedSeen !== added.size) errors.push(`${added.size} added table(s) are listed but ${addedSeen} found on the page — an added table is named by its bold title`);
  if (source.length !== page.length) {
    errors.push(`the module has ${source.length} table(s) and the page ${page.length}${added.size ? ` (beside ${added.size} added)` : ''}`);
    return { cells, errors, usedDeviations: used };
  }
  const pageText = pageSkeleton(markdown.replace(/^---[\s\S]*?\n---/, ''), { scripts: true });

  source.forEach((table, tableIndex) => {
    const local = page[tableIndex];
    const where = `table ${tableIndex + 1} (page line ${local.line})`;
    const dropped = new Set(notes.droppedHeads || []);

    // Title: the spanning head row is the bold line above the table.
    for (const row of table.head.filter((head) => head.spanning)) {
      const title = sourceSkeleton(row.cells[0].node, { scripts: true });
      const pageTitle = pageSkeleton(local.title, { scripts: true });
      if (title !== pageTitle) errors.push(`${where}: the source titles it ${JSON.stringify(title)}, the page ${JSON.stringify(pageTitle)}`);
      else cells += 1;
    }
    // Header: the last head row, in order, inside the page's header.
    const headRow = table.head.filter((head) => !head.spanning).at(-1);
    if (headRow) {
      let wanted = headRow.cells.map((cell) => (cell?.node ? sourceSkeleton(cell.node, { scripts: true }) : '')).filter((text) => text && !dropped.has(text));
      if (notes.unfold) wanted = wanted.slice(0, notes.unfold);
      const have = local.header.map((text) => pageSkeleton(text, { scripts: true }));
      let cursor = 0;
      for (const text of wanted) {
        const found = have.findIndex((other, at) => at >= cursor && (other === text || deviates(text, other)));
        if (found === -1) errors.push(`${where}: header ${JSON.stringify(text)} is not in the page's header ${JSON.stringify(have)}`);
        else { cursor = found + 1; cells += 1; }
      }
    }
    // Body: row for row.
    let expected = expectedRows(table, notes, images, local.rows);
    let localRows = local.rows;
    if (expected.length !== localRows.length) {
      errors.push(`${where}: the source has ${expected.length} row(s), the page ${localRows.length}`);
    }
    if (notes.anyOrder) {
      // The page lists the rows in its own order. Rows that agree whole pair
      // off first; what is left pairs by its other cells, so a row whose
      // first cell the page corrects still meets its source row.
      const rowKey = (cellsOf) => cellsOf.join('\u0001');
      const sourceKeys = expected.map((row) => rowKey(row.filter((cell) => cell.plain).map((cell) => cell.plain)));
      const pageKeys = localRows.map((row) => rowKey(row.filter((text) => text.trim()).map((text) => pageSkeleton(text))));
      const pairs = [];
      const pageLeft = new Set(pageKeys.keys());
      const sourceLeft = [];
      sourceKeys.forEach((key, index) => {
        const match = [...pageLeft].find((candidate) => pageKeys[candidate] === key);
        if (match === undefined) sourceLeft.push(index);
        else { pageLeft.delete(match); pairs.push([index, match]); }
      });
      // Next, a row the page corrects pairs by its listed deviations.
      const readsAs = (from, to) => from === to || deviations.some(([one, other]) => one === from && other === to);
      for (const index of [...sourceLeft]) {
        const want = sourceKeys[index].split('\u0001');
        const match = [...pageLeft].find((candidate) => {
          const have = pageKeys[candidate].split('\u0001');
          return have.length === want.length && want.every((text, column) => readsAs(text, have[column]));
        });
        if (match === undefined) continue;
        pageLeft.delete(match);
        sourceLeft.splice(sourceLeft.indexOf(index), 1);
        pairs.push([index, match]);
      }
      const tail = (key) => key.split('\u0001').slice(1).join('\u0001');
      const bySourceTail = [...sourceLeft].sort((a, b) => tail(sourceKeys[a]).localeCompare(tail(sourceKeys[b])));
      const byPageTail = [...pageLeft].sort((a, b) => tail(pageKeys[a]).localeCompare(tail(pageKeys[b])));
      bySourceTail.forEach((index, position) => { if (byPageTail[position] !== undefined) pairs.push([index, byPageTail[position]]); });
      expected = pairs.map(([index]) => expected[index]);
      localRows = pairs.map(([, index]) => localRows[index]);
    }
    for (let index = 0; index < Math.min(expected.length, localRows.length); index += 1) {
      const want = expected[index].filter((cell) => cell.plain);
      // A cell the source leaves blank may be the page's dash, listed as `['', '-', reason]`.
      const got = localRows[index].filter((text, column) => text.trim()
        && !(expected[index][column] && !expected[index][column].plain && pageSkeleton(text) === '-' && deviates('', '-')));
      if (want.length !== got.length) {
        errors.push(`${where} row ${index + 1}: the source has ${want.length} filled cell(s) ${JSON.stringify(want.map((cell) => cell.plain))}, the page ${got.length} ${JSON.stringify(got)}`);
        continue;
      }
      want.forEach((cell, column) => {
        const text = got[column];
        const plain = pageSkeleton(text);
        const marked = pageSkeleton(text, { marks: true });
        const isMath = /\$/.test(text);
        const scripts = pageSkeleton(text, { scripts: true });
        if (cell.scripts === scripts) { cells += 1; return; }
        // A listed correction changes what it names, never the rest of the
        // cell: a math cell, whose plain reading says nothing of its scripts,
        // raises and lowers in the source's order, or else the correction is
        // written in the `scripts` reading itself.
        if (deviates(cell.scripts, scripts)
          || ((!isMath || scriptOrder(cell.scripts) === scriptOrder(scripts)) && deviates(isMath ? cell.plain : cell.marked, isMath ? plain : marked))) { cells += 1; return; }
        // Said as a deviation is written, or in the reading that differs.
        const [from, to] = isMath ? [cell.plain, plain] : [cell.marked, marked];
        const listed = from === to || deviations.some(([one, other]) => one === from && other === to);
        errors.push(`${where} row ${index + 1}: the source reads ${JSON.stringify(listed ? cell.scripts : from)}, the page ${JSON.stringify(listed ? scripts : to)} (${JSON.stringify(text)})`);
      });
    }
  });

  // Footnotes: each is a sentence somewhere on the page.
  for (const table of source) {
    for (const row of [...table.head, ...table.body]) {
      for (const cell of row.cells) {
        if (!cell?.node || cell.carried) continue;
        for (const footnote of sourceFootnotes(cell.node, { scripts: true })) {
          if (pageText.includes(footnote)) cells += 1;
          else errors.push(`a table footnote is not on the page: ${JSON.stringify(footnote.slice(0, 60))}`);
        }
      }
    }
  }
  if (notes.lists) {
    const lists = compareLists(document, markdown, deviates);
    cells += lists.items;
    errors.push(...lists.errors);
  }
  deviations.forEach(([from, to], index) => {
    if (!used.has(index)) errors.push(`stale deviation ${JSON.stringify(from)} → ${JSON.stringify(to)}: no cell of the page differs that way`);
  });
  return { cells, errors, usedDeviations: used };
}

/*
 * A SECTION page's tables (the readings of 17.3, December 3, 2026). The
 * author dropped the last of the 37 rows of 17.3's table of reduction
 * potentials and every gate passed: the reading above holds appendix pages
 * only, and `source:diff` strips table rows. A section page reorders rows,
 * rewords cells, and folds tables into prose and worked layouts far more
 * freely than an appendix, so it is held to less — to what a dropped or
 * drifted row breaks:
 *   - each source table is paired with the page table that carries its
 *     printed title, or else the one carrying the most of its rows (whole,
 *     or by first cell; at least half), the best pairs first;
 *   - the page has at least the source's data rows (a row of two or more
 *     filled cells; a cell a `morerows` span carries is the page's to leave
 *     blank or to repeat, its number exactly, on each row the span covers; a row the page sets as its header, or that prints the page
 *     header's first cell and no number, is the header);
 *   - every source data row is a page row — matched whole, by its first
 *     cell, by its last number, or else in order among the rows left — whose
 *     every NUMERIC cell (one that opens with a number, on either side)
 *     prints the source's numbers: column on column when the two rows have
 *     as many filled cells, else the numeric cells in order
 *     (`numericCellDifferences`; an exponent of ten is read as one,
 *     `withPowers`; widened from the last numeric cell
 *     December 12, 2026, when 21.4's corrected atomic number of meitnerium
 *     was found unread).
 * The rows are a set: a page may move a row (17.3 moves Zn²⁺ to its
 * numerical place) and correct a formula (17.3's Mg²⁺), since neither
 * changes a number. A number the page corrects is listed in
 * `SECTION_TABLE_NOTES` as [source numbers, page numbers, reason] and needs
 * a `*Source note:*` directly under its table (`sourceNoteUnder`); a deviation
 * no row uses fails as stale.
 */
// Physics 1 joined on December 23, 2026 (gate rulings): 45 tables, many numeric.
export const SECTION_TABLE_BOOKS = Object.freeze(['chemistry', 'physics-1']);
// Each entry is a correction the page's Source note under the table states
// (measured December 3, 2026: these sixteen, and no other difference; 21.3's
// Tc-99m added December 12, 2026). Measured again December 12, 2026, when the
// reading was widened from a row's last numeric cell to every numeric cell:
// nine cell differences in earlier columns, on 3.1, 10.4, 12.4, 14.7, 18.5,
// and 21.4, each a disclosed correction, and listed here.
export const SECTION_TABLE_NOTES = Object.freeze({
  'university-physics-bundle:m58292': { deviations: [['0.233', '0.224', '4.4: erratum 5941, the centripetal acceleration of a satellite in geosynchronous orbit; the orbit\'s radius and period give 0.224 m/s² (Source note)']] },
  'university-physics-bundle:m58283': { deviations: [['56', '55', '3.2: erratum 5542, the rural speed limit in miles per hour; 24.6 m/s is 55.0 mi/h (Source note)']] },
  'chemistry-bundle:m68683': { deviations: [['1 28.349', '1 28.350', '1.6: erratum 6106, one avoirdupois ounce is 28.3495 g, which rounds to 28.350 (Source note)']] },
  'chemistry-bundle:m68761': { deviations: [['238', '239', '10.1: erratum 6184, chlorine boils at 239 K (Source note)']] },
  // 3.1's table of the elements prints the atomic and molar masses of this
  // book's periodic table (Appendix A; the chemistry playbook's atomic-mass
  // rule), where the source rounds to four figures. Not a source defect.
  'chemistry-bundle:m68700': {
    deviations: [
      ['12.01', '12.011', '3.1: carbon, atomic and molar mass from this book\'s periodic table (Appendix A), the source\'s four-figure value replaced (footer)'],
      ['1.008', '1.0080', '3.1: hydrogen, from this book\'s periodic table (Appendix A) (footer)'],
      ['16.00', '15.999', '3.1: oxygen, from this book\'s periodic table (Appendix A) (footer)'],
      ['22.99', '22.990', '3.1: sodium, from this book\'s periodic table (Appendix A) (footer)'],
    ],
  },
  'chemistry-bundle:m68724': {
    deviations: [
      ['2.376', '2.440', '5.1: ethanol, computed from the NIST Chemistry WebBook heat capacity (Source note)'],
      ['2.093 -10', '2.093 0', '5.1: the ice value is labeled near 0 °C, not at −10 °C (Source note)'],
      ['0.853', '0.844', '5.1: carbon dioxide, from the NIST Chemistry WebBook (Source note)'],
      ['0.522', '0.520', '5.1: argon, from the NIST Chemistry WebBook (Source note)'],
    ],
  },
  'chemistry-bundle:m68727': { deviations: [['-5465.5', '-5461.3', '5.3: isooctane, the measured enthalpy of combustion in the NIST Chemistry WebBook (Source note)']] },
  'chemistry-bundle:m68764': { deviations: [['458.48', '485.48', '10.2: mercury, two digits exchanged (Jasper, 1972; Source note)']] },
  'chemistry-bundle:m68769': {
    deviations: [
      ['7800', '7900', '10.4: erratum 3486, the critical pressure of sulfur dioxide (Source note)'],
      ['-147.2', '-147.0', '10.4: erratum 3486, the critical temperature of nitrogen, 126.19 K in the NIST Chemistry WebBook (Source note)'],
      ['-118.9', '-118.6', '10.4: erratum 3486, the critical temperature of oxygen, 154.58 K in the NIST Chemistry WebBook (Source note)'],
    ],
  },
  'chemistry-bundle:m68783': { deviations: [['8.1', '6.90', '11.4: nitrobenzene\'s freezing point depression constant (Kaye and Laby; Source note)']] },
  'chemistry-bundle:m68791': {
    deviations: [
      ['-2.772', '-2.773', '12.4: ln 0.0625 to three decimal places (Source note)'],
      ['-5.289', '-5.290', '12.4: ln[C₄H₆] at 1600 s, computed from the table\'s concentration (Source note)'],
      ['-5.692', '-5.693', '12.4: ln[C₄H₆] at 3200 s (Source note)'],
      ['-5.978', '-5.980', '12.4: ln[C₄H₆] at 4800 s (Source note)'],
      ['296', '297', '12.4: erratum 3585, 1/[C₄H₆] at 3200 s, computed from the table\'s concentration (Source note)'],
    ],
  },
  'chemistry-bundle:m68809': {
    deviations: [
      ['6.13', '6.12', '14.7: acetic acid at 24.0 mL, worked with the pKa unrounded (Source note)'],
      ['6.44', '6.43', '14.7: acetic acid at 24.5 mL (Source note)'],
      ['2.20', '2.19', '14.7: erratum 3702, hydrochloric acid at 22.0 mL, worked with the hydronium concentration unrounded (Source note)'],
    ],
  },
  // 17.3 prints Appendix L's corrected values for permanganate in base and
  // for lead sulfate.
  'chemistry-bundle:m68823': {
    deviations: [
      ['+0.558', '+0.595', '17.3: erratum 3496, the value Appendix L of this book prints (TABLE_NOTES m68870; Source note)'],
      ['-0.3505', '-0.3588', '17.3: erratum 3896, the value Appendix L of this book prints (TABLE_NOTES m68870; Source note)'],
    ],
  },
  // 18.5's first row: the source prints MH or MH₂ ⟶ MOH or M(OH)₂ + H₂, an
  // ionic hydride with water and the water left out; the page writes the
  // reaction of hydrogen with the metal, 2M + H₂ ⟶ 2MH or M + H₂ ⟶ MH₂. The
  // cell's numbers are its coefficients and subscripts.
  'chemistry-bundle:m68833': {
    deviations: [
      ['2 2 2', '2 2 2 2 2', '18.5: erratum 3964, the first row written as the reaction of hydrogen with the metal (Source note)'],
    ],
  },
  'chemistry-bundle:m68854': {
    deviations: [
      ['8.01', '6.01', '21.3: erratum 4159, the half-life of Tc-99m is 6.01 hours, as Section 21.5 of the source prints twice and the IAEA Live Chart gives (6.0072 h) (Source note)'],
    ],
  },
  'chemistry-bundle:m68856': {
    deviations: [
      ['23994 +10 24095 +0 -1', '23994 +210 24195 +0 -1', '21.4: erratum 6353, americium was first made as Am-241, by plutonium-239 taking up two neutrons and a beta decay (Source note)'],
      ['107', '109', '21.4: erratum 4192, meitnerium\'s atomic number; 107 is bohrium\'s (Source note)'],
    ],
  },
});

/**
 * A cell as the section pass reads it: plain, but for the exponent of a power
 * of ten, `6.02×10^23` — the pass compares numbers, and plain, a dropped
 * exponent read as the one number 1023 (December 23, 2026). Any other script
 * is a formula's or a unit's, which a section page may set its own way.
 */
const withPowers = (scripts) => scripts
  .replace(/(?<![\d.])10((?:\^[+\-\d])+)/g, (whole, run) => `10\ue020${run.replace(/\^/g, '')}`)
  .replace(/[_^⏎]/g, '').replace(/\ue020/g, '^');
const sourceCell = (node, images = {}) => withPowers(sourceSkeleton(node, { scripts: true, images }));
const pageCell = (text) => withPowers(pageSkeleton(text, { scripts: true }));

const NUMERIC_CELL = /^[~≈<>±+-]?\d/;
/** A number, an exponent's `^` with it. */
const NUMBERS = /\^?[+-]?\d+(?:\.\d+)?/g;
/** The numbers of a row's last numeric cell, signs as printed, or null. */
export const rowNumbers = (cells) => {
  const cell = [...cells].reverse().find((text) => NUMERIC_CELL.test(text));
  return cell ? cell.match(NUMBERS).join(' ') : null;
};
const numbersOf = (text) => (text.match(NUMBERS) || []).join(' ');
const unsigned = (numbers) => numbers.split(' ').map((number) => number.replace(/^\+/, '')).join(' ');
const sameNumbers = (a, b) => a !== null && b !== null && unsigned(a) === unsigned(b);
/**
 * Every numeric cell of a source row held to the page row it is paired
 * with: the `[source numbers, page numbers, column]` of each that differs.
 * When the two rows have as many filled cells, they are laid column on
 * column and every column where either side opens with a number is
 * compared, its numbers whole (a reaction's coefficients and nuclides
 * included). When the page sets the row in a different number of cells,
 * the numeric cells are compared in order, and a different count of them
 * is one difference of the whole row (column null).
 */
export function numericCellDifferences(want, got) {
  const differences = [];
  let compared = 0;
  if (want.length === got.length) {
    want.forEach((text, column) => {
      if (!NUMERIC_CELL.test(text) && !NUMERIC_CELL.test(got[column])) return;
      compared += 1;
      const [a, b] = [numbersOf(text), numbersOf(got[column])];
      if (!sameNumbers(a, b)) differences.push([a, b, column]);
    });
    return { compared, differences };
  }
  const [a, b] = [want, got].map((cells) => cells.filter((text) => NUMERIC_CELL.test(text)).map(numbersOf));
  if (a.length !== b.length) return { compared: 1, differences: [[a.join(' | '), b.join(' | '), null]] };
  a.forEach((numbers, at) => {
    compared += 1;
    if (!sameNumbers(numbers, b[at])) differences.push([numbers, b[at], null]);
  });
  return { compared, differences };
}
const KEY = '\u0001';

/**
 * Whether a `*Source note:*` paragraph sits directly under a table whose
 * last line is `lines[last]`: the paragraphs after it are read in turn —
 * the table's own footnote lines (`\*`, `†`, `‡`, `§`) passed over — until
 * the first that is not a Source note (a heading, a table, a figure, a body
 * paragraph). Exported for the tests.
 */
export function sourceNoteUnder(lines, last) {
  let line = last + 1;
  while (line < lines.length) {
    while (line < lines.length && !lines[line].trim()) line += 1;
    if (line >= lines.length) return false;
    const text = lines[line].trim();
    if (text.startsWith('*Source note:*')) return true;
    if (!/^(?:\\\*|[†‡§])/.test(text)) return false;
    while (line < lines.length && lines[line].trim()) line += 1;
  }
  return false;
}

/** Hold a section page's tables to its module's (see above). Returns `{ tables, rows, cells, errors, usedDeviations }`. */
export function compareSectionTables(moduleXml, markdown, notes = {}) {
  const errors = [];
  const used = new Set();
  const deviations = notes.deviations || [];
  const images = notes.images || {};
  let tables = 0;
  let rowsHeld = 0;
  let cellsHeld = 0;
  const page = pageTables(markdown).tables;
  const lines = markdown.split('\n');
  const pageRows = page.map((local) => local.rows.map((cells) => cells.filter((text) => text.trim()).map(pageCell)));
  const pageHeaders = page.map((local) => local.header.filter((text) => text.trim()).map(pageCell));
  const source = moduleTables(parseXml(moduleXml)).map((table) => {
    const titleRow = table.head.find((head) => head.spanning);
    const minimum = table.columns > 1 ? 2 : 1;
    // A source row is one row however many lines its cells break into: a
    // section page writes those lines with <br> as often as it splits them.
    // A cell a `morerows` span carries down is the page's to leave blank OR
    // to repeat on each row the span covers (the appendix rule above; a
    // screen reader reads each row whole — 21.6's exposures 1000 and 2000):
    // the row is kept as the source prints it, and its `repeated` reading,
    // the carried cells filled in, is the other form a page row may match.
    // Whether a row is a data row is read without its carried cells: 21.6's
    // 2000 says morerows="3" over two rows and the note row "rem = RBE × rad"
    // after them, which a carried 2000 must not make a data row.
    const rows = table.body.map((row) => {
      const cells = row.cells.map((cell) => (cell?.node && !cell.carried ? sourceCell(cell.node, images) : '')).filter(Boolean);
      if (row.cells.some((cell) => cell?.node && cell.carried)) {
        cells.repeated = row.cells.map((cell) => (cell?.node ? sourceCell(cell.node, images) : '')).filter(Boolean);
      }
      return cells;
    }).filter((cells) => cells.length >= minimum);
    return { title: titleRow?.cells[0]?.node ? sourceSkeleton(titleRow.cells[0].node) : '', minimum, rows };
  }).filter((table) => table.rows.length);
  // Pair the tables: by title, then by the rows they share, best first.
  // A row inside a `morerows` span counts in either form, as printed or
  // with its carried cells repeated (`repeated` above).
  const score = (table, index) => {
    const whole = new Set(pageRows[index].map((cells) => cells.join(KEY)));
    const firsts = new Set(pageRows[index].map((cells) => cells[0]));
    const held = (cells, has) => has(cells) || (Boolean(cells.repeated) && has(cells.repeated));
    const wholeCount = table.rows.filter((cells) => held(cells, (form) => whole.has(form.join(KEY)))).length;
    return Math.max(wholeCount, table.rows.filter((cells) => held(cells, (form) => firsts.has(form[0]))).length) / table.rows.length
      + wholeCount / table.rows.length / 100;
  };
  const pairOf = new Map();
  const taken = new Set();
  source.forEach((table, tableIndex) => {
    const index = table.title ? page.findIndex((local, at) => !taken.has(at) && pageSkeleton(local.title) === table.title) : -1;
    if (index !== -1) { pairOf.set(tableIndex, index); taken.add(index); }
  });
  const candidates = [];
  source.forEach((table, tableIndex) => {
    if (pairOf.has(tableIndex)) return;
    page.forEach((local, index) => { if (!taken.has(index)) candidates.push({ tableIndex, index, score: score(table, index) }); });
  });
  for (const { tableIndex, index, score: value } of candidates.sort((a, b) => b.score - a.score)) {
    if (value < 0.5 || pairOf.has(tableIndex) || taken.has(index)) continue;
    pairOf.set(tableIndex, index);
    taken.add(index);
  }
  source.forEach((table, tableIndex) => {
    if (!pairOf.has(tableIndex)) {
      if (table.title) errors.push(`the source's table ${JSON.stringify(table.title)} is not on the page (no page table carries its title or half its rows)`);
      return;
    }
    const index = pairOf.get(tableIndex);
    const local = page[index];
    tables += 1;
    const header = pageHeaders[index];
    // A source body row that repeats the page's header — whole, or holding
    // its cells and no number (4.2's "contain these ions | exceptions" under
    // each group) — is the header.
    const isHeader = (cells) => cells.join(KEY) === header.join(KEY)
      || (rowNumbers(cells) === null && (cells[0] === header[0] || header.filter(Boolean).every((text) => cells.includes(text))));
    const expected = table.rows.filter((cells) => !isHeader(cells));
    const localRows = pageRows[index].filter((cells) => cells.length >= table.minimum);
    const where = `table ${JSON.stringify(table.title || pageSkeleton(local.title) || local.header.join(' | '))} (page line ${local.line})`;
    if (localRows.length < expected.length) errors.push(`${where}: the source has ${expected.length} data row(s), the page ${localRows.length}`);
    const left = new Set(localRows.keys());
    const pairs = new Map();
    const pairBy = (same) => expected.forEach((cells, at) => {
      if (pairs.has(at)) return;
      const match = [...left].find((candidate) => same(localRows[candidate], cells));
      if (match !== undefined) { left.delete(match); pairs.set(at, match); }
    });
    // Punctuation is a page's to set ("NH₄⁺; group I cations: Li⁺, Na⁺").
    const loose = (text) => text.replace(/[,;:.]/g, '');
    pairBy((a, b) => a.join(KEY) === b.join(KEY) || (Boolean(b.repeated) && a.join(KEY) === b.repeated.join(KEY)));
    pairBy((a, b) => a[0] === b[0]);
    pairBy((a, b) => loose(a.join(KEY)) === loose(b.join(KEY)));
    pairBy((a, b) => sameNumbers(rowNumbers(a), rowNumbers(b)));
    // In order among the rows left, when as many are left on each side: a
    // reworded row (8.4's "forms σ or π bonds").
    const sourceLeft = expected.keys().filter((at) => !pairs.has(at)).toArray();
    if (sourceLeft.length === left.size) sourceLeft.forEach((at, position) => pairs.set(at, [...left][position]));
    // Its Source note directly under the table (ruled December 12, 2026: a
    // Source note further down — 3.1's potassium note — is not the table's).
    const noted = sourceNoteUnder(lines, local.line + 1 + local.rows.length);
    expected.forEach((cells, at) => {
      const want = rowNumbers(cells);
      if (!pairs.has(at)) {
        errors.push(`${where}: the source's row ${JSON.stringify(cells.join(' | ').slice(0, 80))} (${want ?? 'no number'}) is not on the page`);
        return;
      }
      // Every numeric cell, not the last alone (December 12, 2026: 21.4's
      // meitnerium corrects its atomic number, an earlier column).
      // A row inside a `morerows` span is held to the source's row, or else to
      // its `repeated` reading — the carried cell printed again, its number
      // exactly; any other number there still differs, and a row outside
      // every span has no `repeated` reading to fall back on.
      let { compared, differences } = numericCellDifferences(cells, localRows[pairs.get(at)]);
      if (differences.length && cells.repeated) {
        const repeated = numericCellDifferences(cells.repeated, localRows[pairs.get(at)]);
        if (!repeated.differences.length) ({ compared, differences } = repeated);
      }
      let failed = 0;
      for (const [from, to, column] of differences) {
        const cell = column === null ? '' : ` (column ${column + 1})`;
        const deviation = deviations.findIndex(([source, corrected]) => sameNumbers(source, from) && sameNumbers(corrected, to));
        if (deviation === -1) {
          errors.push(`${where}: the row ${JSON.stringify(cells[0].slice(0, 60))}${cell} — the source prints ${from || 'no number'}, the page ${to || 'no number'}`);
          failed += 1;
          continue;
        }
        used.add(deviation);
        if (!noted) errors.push(`${where}: the row ${JSON.stringify(cells[0].slice(0, 60))}${cell} corrects ${from} to ${to}, and there is no Source note under the table`);
      }
      cellsHeld += compared - failed;
      if (!failed) rowsHeld += 1;
    });
  });
  deviations.forEach(([from, to], index) => {
    if (!used.has(index)) errors.push(`stale deviation ${JSON.stringify(from)} → ${JSON.stringify(to)}: no row of the page differs that way`);
  });
  return { tables, rows: rowsHeld, cells: cellsHeld, errors, usedDeviations: used };
}

/*
 * A CHAPTER REVIEW page's `## Key equations` table (Physics 1, December 24,
 * 2026). It is read as a reference page is, cell for cell and in order: the
 * page row n is the source row n, its name and its equation. A cell that
 * stacks equations under a brace is one cell, a `cases` display, since the
 * words before the brace ("A = B ⇔") belong to all its lines. Four things
 * are typesetting here and are folded on both sides (`keyEquationFold`):
 * where the print breaks a name across lines, the comma or period that ends
 * an equation or a line of one, the Greek capitals Τ and Β the source types
 * for the Latin T and B, and a break before a relation sign, where a line goes
 * on with the one above it (Chapter 8's last equation, set on two aligned rows
 * to fit a phone). A break anywhere else parts two equations and is held.
 */
const keyEquationFold = (skeleton, { name = false } = {}) => (name ? skeleton.replace(/⏎/g, '')
  : skeleton.split('⏎').map((line) => line.replace(/(?<!\.)[.,]$/, '')).join('⏎').replace(/⏎(?=[=≈≡<>≤≥≠∝])/g, '')).replace(/Τ/g, 'T').replace(/Β/g, 'B');

/**
 * Hold a review page's key equations to the module's `key-equations`
 * section. Returns `{ rows, cells, errors, usedDeviations }`; `notes` as in
 * `TABLE_NOTES`, its `deviations` written in the folded `scripts` reading.
 */
export function compareKeyEquations(moduleXml, markdown, notes = {}) {
  const errors = [];
  const used = new Set();
  const deviations = notes.deviations || [];
  let rows = 0;
  let cells = 0;
  const [section] = descendants(parseXml(moduleXml), (node) => localName(node) === 'section' && node.attributes.class === KEY_EQUATIONS_CLASS);
  const source = section ? moduleTables(section).flatMap((table) => table.body).map((row) => row.cells.filter((cell) => cell?.node && sourceSkeleton(cell.node))) : [];
  const heading = /^##\s+Key equations\s*$/m.test(markdown);
  const tables = pageTables(markdown).tables.filter((table) => table.heading === 'Key equations');
  const finish = () => ({ rows, cells, errors, usedDeviations: used });
  if (!source.length) {
    if (heading) errors.push('the page has a `## Key equations` heading, and the source chapter prints no key-equations table');
    return finish();
  }
  if (tables.length !== 1) {
    errors.push(`the source prints a table of ${source.length} key equations, and the page has ${tables.length} table(s) under \`## Key equations\` — draft it with tools/source/appendix-draft.mjs --key-equations`);
    return finish();
  }
  const [table] = tables;
  const lines = String(markdown).split('\n');
  const noted = sourceNoteUnder(lines, table.line + 1 + table.rows.length);
  if (source.length !== table.rows.length) errors.push(`key equations: the source has ${source.length} row(s), the page ${table.rows.length}`);
  source.slice(0, table.rows.length).forEach((want, index) => {
    const where = `key equations row ${index + 1} (page line ${table.line + 2 + index})`;
    const got = table.rows[index].filter((text) => text.trim());
    if (want.length !== got.length) {
      errors.push(`${where}: the source has ${want.length} filled cell(s), the page ${got.length}`);
      return;
    }
    let held = 0;
    want.forEach((cell, column) => {
      const name = column === 0;
      const from = keyEquationFold(sourceSkeleton(cell.node, { scripts: true }), { name });
      const to = keyEquationFold(pageSkeleton(got[column], { scripts: true }), { name });
      const listed = from === to ? -1 : deviations.findIndex(([one, other]) => one === from && other === to);
      if (from !== to && listed === -1) {
        errors.push(`${where}: the source reads ${JSON.stringify(from)}, the page ${JSON.stringify(to)} (${JSON.stringify(got[column])})`);
        return;
      }
      if (listed !== -1) {
        used.add(listed);
        if (!noted) errors.push(`${where}: ${JSON.stringify(deviations[listed][2])} — the page corrects the source, and there is no Source note under the table`);
      }
      held += 1;
    });
    cells += held;
    if (held === want.length) rows += 1;
  });
  deviations.forEach(([from, to], index) => {
    if (!used.has(index)) errors.push(`stale deviation ${JSON.stringify(from)} → ${JSON.stringify(to)}: no key-equations cell of the page differs that way`);
  });
  return finish();
}

/**
 * Corrections a Chapter Review page makes to its key equations, keyed
 * "<bundle>:<moduleId>" by the module that prints the table: `deviations`
 * as in `TABLE_NOTES`, each naming its erratum. `typeset` and `note` are for
 * the draft (tools/source/appendix-draft.mjs): the row's name with the TeX it
 * replaces, and the Source note under the table, which the gate asks for.
 */
export const KEY_EQUATION_NOTES = Object.freeze({
  'university-physics-bundle:m58293': {
    deviations: [
      ['a⃗(t)=lim_t_→_0v⃗(t+Δt)-v⃗(t)/Δt=dv⃗(t)/dt', 'a⃗(t)=lim_Δ_t_→_0v⃗(t+Δt)-v⃗(t)/Δt=dv⃗(t)/dt',
        'erratum 5940: the limit that defines the instantaneous acceleration is taken as Δt → 0, as Section 4.2 prints it; the table prints t → 0'],
    ],
    typeset: [['Instantaneous acceleration', '\\lim_{t\\to0}', '\\lim_{\\Delta t\\to0}']],
    note: '*Source note:* in the row for the instantaneous acceleration, the source prints the limit as $t \\to 0$. It is taken as $\\Delta t \\to 0$, as in Section 4.2.',
  },
  'university-physics-bundle:m58661': {
    deviations: [
      ['W_c_l_o_s_e_d_p_a_t_h=∫F⃗_c_o_n_s·dr⃗=0', 'W_c_l_o_s_e_d_p_a_t_h=∮F⃗_c_o_n_s·dr⃗=0',
        'erratum 6563: the work over a closed path is an integral with the circle of a closed path, as Section 8.2 prints it; the table prints a plain integral sign'],
    ],
    typeset: [['Work done by conservative force over a closed path', '\\int', '\\oint']],
    note: '*Source note:* in the row for the work done over a closed path, the source prints a plain integral sign. The circle that marks a closed path is added here, as in Section 8.2.',
  },
});

function main(argv) {
  const cli = parseCliArgs(argv, { valueFlags: ['min-cells', 'min-section-cells'] });
  const minCells = integerFlag(cli, 'min-cells');
  const minSectionCells = integerFlag(cli, 'min-section-cells');
  const lock = loadSourceLock(repositoryRoot);
  const map = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8'));
  const strict = process.env.ATHENAEUM_REQUIRE_SOURCES === '1';
  let cells = 0;
  let pages = 0;
  const failures = [];
  const skipped = new Set();
  for (const entry of map.appendices || []) {
    const sourceRoot = path.resolve(repositoryRoot, lock.bundles[entry.bundle].sourceDir);
    const modulePath = path.join(sourceRoot, 'modules', entry.moduleId, 'index.cnxml');
    if (!existsSync(modulePath)) { skipped.add(entry.bundle); continue; }
    let notes = TABLE_NOTES[`${entry.bundle}:${entry.moduleId}`] || {};
    const markdown = readFileSync(path.join(repositoryRoot, entry.localPath), 'utf8');
    const constants = notes.constants ? loadConstants(repositoryRoot, notes.constants) : null;
    if (constants) {
      notes = {
        ...notes,
        deviations: [...(notes.deviations || []), ...constantDeviations(constants).map(([from, to, name]) => [
          pageSkeleton(from, { scripts: true }), pageSkeleton(to, { scripts: true }), `2022 CODATA value of the ${name} (data/chemistry/constants.json)`,
        ])],
      };
    }
    const result = compareTables(readFileSync(modulePath, 'utf8'), markdown, notes);
    cells += result.cells;
    pages += 1;
    for (const error of result.errors) failures.push(`${entry.localPath}: ${error}`);
    if (notes.elements) {
      const table = compareElementsTable(markdown, loadElements(repositoryRoot));
      cells += table.cells;
      for (const error of table.errors) failures.push(`${entry.localPath}: table of the elements, ${error} (node tools/source/elements-table.mjs --write)`);
    }
    if (constants) {
      // The same cells as above, said in the data file's terms; not counted twice.
      const table = compareConstantsTable(markdown, constants);
      for (const error of table.errors) failures.push(`${entry.localPath}: table of constants, ${error} (node tools/source/constants-table.mjs --write)`);
    }
  }
  // The section pages' tables (SECTION_TABLE_BOOKS): counted apart, so the
  // appendix floor keeps its meaning.
  let sectionTables = 0;
  let sectionRows = 0;
  let sectionCells = 0;
  for (const entry of (map.sections || []).filter((section) => SECTION_TABLE_BOOKS.includes(section.book))) {
    const sourceRoot = path.resolve(repositoryRoot, lock.bundles[entry.bundle].sourceDir);
    const modulePath = path.join(sourceRoot, 'modules', entry.moduleId, 'index.cnxml');
    const pagePath = path.join(repositoryRoot, entry.localPath);
    if (!existsSync(modulePath)) { skipped.add(entry.bundle); continue; }
    if (!existsSync(pagePath)) continue;
    const result = compareSectionTables(readFileSync(modulePath, 'utf8'), readFileSync(pagePath, 'utf8'), SECTION_TABLE_NOTES[`${entry.bundle}:${entry.moduleId}`] || {});
    sectionTables += result.tables;
    sectionRows += result.rows;
    sectionCells += result.cells;
    for (const error of result.errors) failures.push(`${entry.localPath}: ${error}`);
  }
  // The Chapter Review pages' key equations: a reference-page reading, so its
  // cells count toward `--min-cells`.
  let reviewPages = 0;
  let reviewCells = 0;
  const equationModules = new Set();
  for (const entry of map.reviews || []) {
    const moduleId = entry.keyEquationsModuleId ?? entry.moduleId;
    equationModules.add(`${entry.bundle}:${moduleId}`);
    const modulePath = path.join(path.resolve(repositoryRoot, lock.bundles[entry.bundle].sourceDir), 'modules', moduleId, 'index.cnxml');
    if (!existsSync(modulePath)) { skipped.add(entry.bundle); continue; }
    const result = compareKeyEquations(readFileSync(modulePath, 'utf8'), readFileSync(path.join(repositoryRoot, entry.localPath), 'utf8'), KEY_EQUATION_NOTES[`${entry.bundle}:${moduleId}`] || {});
    cells += result.cells;
    reviewCells += result.cells;
    reviewPages += 1;
    for (const error of result.errors) failures.push(`${entry.localPath}: ${error}`);
  }
  for (const key of Object.keys(KEY_EQUATION_NOTES)) {
    if (!equationModules.has(key)) failures.push(`KEY_EQUATION_NOTES names ${key}, which no mapped Chapter Review page uses`);
  }
  for (const key of Object.keys(SECTION_TABLE_NOTES)) {
    const [bundle, moduleId] = key.split(':');
    if (!(map.sections || []).some((entry) => entry.bundle === bundle && entry.moduleId === moduleId)) {
      failures.push(`SECTION_TABLE_NOTES names ${key}, which no mapped section page uses`);
    }
  }
  for (const key of Object.keys(TABLE_NOTES)) {
    const [bundle, moduleId] = key.split(':');
    if (!(map.appendices || []).some((entry) => entry.bundle === bundle && entry.moduleId === moduleId)) {
      failures.push(`TABLE_NOTES names ${key}, which no mapped reference page uses`);
    }
  }
  for (const bundle of skipped) {
    console.error(`verify-source-tables: bundle ${bundle} is not fetched — its reference pages were NOT read (npm run source:fetch -- --bundle ${bundle})`);
  }
  if (failures.length) {
    console.error(`✖ ${failures.length} table difference(s) from the pinned CNXML:\n`);
    for (const failure of failures) console.error(`  · ${failure}`);
    process.exit(1);
  }
  if (skipped.size && strict) {
    console.error('✖ ATHENAEUM_REQUIRE_SOURCES=1 and a bundle is absent');
    process.exit(1);
  }
  if (!skipped.size && minCells !== null && cells < minCells) {
    console.error(`✖ ${cells} table cells confirmed, below the floor of ${minCells} — the gate has stopped reading something`);
    process.exit(1);
  }
  if (!skipped.size && minSectionCells !== null && sectionCells < minSectionCells) {
    console.error(`✖ ${sectionCells} numeric cells of section-page tables held, below the floor of ${minSectionCells} — the gate has stopped reading something`);
    process.exit(1);
  }
  console.log(`✓ source tables: ${cells} cells on ${pages} reference page(s)${reviewPages ? ` and ${reviewPages} Chapter Review page(s) (${reviewCells} cells of key equations)` : ''} match the pinned CNXML; ${sectionRows} rows of ${sectionTables} section-page table(s) keep the source's rows and the numbers of their ${sectionCells} numeric cells`
    + (skipped.size ? ` (${skipped.size} bundle(s) not fetched, no floor applied)` : ''));
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`verify-source-tables: ${error.message}`);
    process.exit(2);
  }
}
