import test from 'node:test';
import assert from 'node:assert/strict';
import { loadElements, printedMass } from '../lib/elements.mjs';
import { COLORS, FIGURES, GEOMETRY, fittedWidth, keyBox, keyRows, layout, manifestEntry, periodicTableSvg, plan, representativeClass } from './periodic-table.mjs';
import { measureTextWidth } from '../../assets/js/lib/math/text-metrics.mjs';

const data = loadElements();
const boxes = layout(data);
const { BOX, WIDTH, HEIGHT } = GEOMETRY;

/** WCAG relative luminance and contrast of two `#rrggbb` colors. */
function contrast(a, b) {
  const luminance = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
      .map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

test('the checked-in figure and manifest entry are what the data file draws', () => {
  assert.deepEqual(plan().differences, []);
});

test('the drawing is deterministic and prints every element’s mass as the data file writes it', () => {
  const svg = periodicTableSvg(data);
  assert.equal(svg, periodicTableSvg(data));
  for (const element of data.elements) {
    assert.ok(svg.includes(`>${printedMass(element)}</text>`), `${element.symbol}: ${printedMass(element)}`);
    assert.ok(svg.includes(`>${element.name}</text>`), element.name);
  }
  // The trailing zero of a measured value is drawn.
  assert.ok(svg.includes('>1.0080</text>'));
  assert.ok(svg.includes('>118.71</text>'));
  assert.ok(!/NaN|undefined|null/.test(svg));
  // Whole-number coordinates only: nothing a float could print two ways.
  assert.ok(!/(?:x|y|x1|x2|y1|y2|width|height)="-?\d+\.\d/.test(svg));
});

test('every element has one box, inside the figure, overlapping no other', () => {
  assert.equal(boxes.length, 118);
  const seen = new Set();
  for (const box of boxes) {
    assert.ok(box.x >= 0 && box.x + BOX <= WIDTH && box.y >= 0 && box.y + BOX <= HEIGHT, box.element.symbol);
    const key = `${box.x}/${box.y}`;
    assert.ok(!seen.has(key), `two elements drawn at ${key}`);
    seen.add(key);
  }
  for (const a of boxes) {
    for (const b of boxes) {
      if (a === b) continue;
      assert.ok(Math.abs(a.x - b.x) >= BOX || Math.abs(a.y - b.y) >= BOX, `${a.element.symbol} overlaps ${b.element.symbol}`);
    }
  }
});

test('the two rows of fifteen sit under groups 4 to 18, lanthanum under titanium’s column', () => {
  const at = (symbol) => boxes.find((box) => box.element.symbol === symbol);
  assert.equal(at('La').x, at('Ti').x);
  assert.equal(at('Lu').x, at('Kr').x);
  assert.equal(at('Ac').x, at('La').x);
  assert.equal(at('Lr').x, at('Lu').x);
  assert.ok(at('La').y > at('Fr').y + BOX);
  assert.equal(at('Ac').y - at('La').y, GEOMETRY.PITCH);
});

test('every line of every box fits inside its box with the platform margin', () => {
  for (const box of boxes) {
    const lines = Object.fromEntries(box.labels.map((label) => [label.role, label]));
    for (const label of box.labels) {
      const width = fittedWidth(label);
      const left = label.anchor === 'start' ? label.x : label.x - width / 2;
      assert.ok(left >= box.x + 2 && left + width <= box.x + BOX - 2,
        `${box.element.symbol} ${label.role} ${JSON.stringify(label.text)} is ${width.toFixed(1)} px wide in a ${BOX} px box`);
      assert.ok(label.y - label.size * 0.75 >= box.y + 1 && label.y + label.size * 0.25 <= box.y + BOX - 1, `${box.element.symbol} ${label.role} leaves the box vertically`);
    }
    // Stacked lines do not touch: each baseline clears the cap height of the next.
    assert.ok(lines.symbol.y + 3 <= lines.mass.y - lines.mass.size * 0.75, `${box.element.symbol}: mass under symbol`);
    assert.ok(lines.mass.y + 3 <= lines.name.y - lines.name.size * 0.75, `${box.element.symbol}: name under mass`);
    // The atomic number's corner is clear of the symbol.
    const symbolLeft = lines.symbol.x - fittedWidth(lines.symbol) / 2;
    const numberRight = lines.number.x + fittedWidth(lines.number);
    assert.ok(numberRight <= symbolLeft || lines.number.y <= lines.symbol.y - lines.symbol.size * 0.75,
      `${box.element.symbol}: atomic number runs into the symbol`);
  }
});

test('text is readable on its shading: at least 4.5 to 1', () => {
  for (const shade of ['metal', 'metalloid', 'nonmetal', 'unclassified']) {
    for (const ink of ['solid', 'liquid', 'gas', 'text']) {
      assert.ok(contrast(COLORS[shade], COLORS[ink]) >= 4.5, `${ink} on ${shade}: ${contrast(COLORS[shade], COLORS[ink]).toFixed(2)}`);
    }
  }
  for (const ink of ['group', 'period', 'series', 'text']) assert.ok(contrast(COLORS.page, COLORS[ink]) >= 4.5, ink);
  assert.ok(contrast(COLORS.keyHead, COLORS.keyHeadText) >= 4.5);
  // The three shades are distinct colors, not one tint.
  assert.equal(new Set([COLORS.metal, COLORS.metalloid, COLORS.nonmetal, COLORS.unclassified]).size, 4);
});

test('the manifest entry is one SVG variant marked generated', () => {
  const entry = manifestEntry();
  assert.equal(entry.generated, true);
  assert.deepEqual(entry.variants, [{ width: WIDTH, height: HEIGHT, file: 'periodic-table.svg' }]);
  assert.equal(entry.kind, 'diagram');
});

/* ------------------------------------------- the second color code (18.1) */

const representative = FIGURES.find((figure) => figure.stem === 'periodic-table-representative-metals');
const symbolsOf = (name) => data.elements.filter((element) => representativeClass(element) === name).map((element) => element.symbol);

test('the representative-metals code shades the twenty metals Section 18.1 counts, group 12 among them', () => {
  assert.deepEqual(symbolsOf('representative').sort(),
    ['Li', 'Na', 'K', 'Rb', 'Cs', 'Be', 'Mg', 'Ca', 'Sr', 'Ba', 'Zn', 'Cd', 'Hg', 'Al', 'Ga', 'In', 'Tl', 'Sn', 'Pb', 'Bi'].sort());
  // Groups 1, 2, 12, 13, 14, and 15, and no other.
  assert.deepEqual([...new Set(data.elements.filter((element) => representativeClass(element) === 'representative').map((element) => element.group))].sort((a, b) => a - b), [1, 2, 12, 13, 14, 15]);
});

test('the representative-metals code: the other four classes', () => {
  assert.deepEqual(symbolsOf('metalloid'), ['B', 'Si', 'Ge', 'As', 'Sb', 'Te']);
  assert.deepEqual(symbolsOf('nonmetal'), ['H', 'He', 'C', 'N', 'O', 'F', 'Ne', 'P', 'S', 'Cl', 'Ar', 'Se', 'Br', 'Kr', 'I', 'Xe']);
  // No stable isotope: technetium, promethium, and polonium onward. Bismuth is not among them.
  assert.deepEqual(symbolsOf('radioactive').slice(0, 4), ['Tc', 'Pm', 'Po', 'At']);
  assert.equal(symbolsOf('radioactive').length, 2 + (118 - 83));
  // Every lanthanide but promethium is an inner transition metal, never a representative one.
  const lanthanides = data.elements.filter((element) => element.series === 'lanthanide');
  assert.equal(lanthanides.length, 15);
  for (const element of lanthanides) assert.equal(representativeClass(element), element.symbol === 'Pm' ? 'radioactive' : 'transition', element.symbol);
  // Groups 3 to 11, where stable, are transition metals; zinc, cadmium, and mercury are not.
  for (const symbol of ['Sc', 'Y', 'Ti', 'Fe', 'Cu', 'Ag', 'Au', 'Hf']) assert.equal(representativeClass(data.bySymbol.get(symbol)), 'transition', symbol);
  // All 118 are classed.
  assert.equal(data.elements.filter((element) => Object.hasOwn(representative.classes, representativeClass(element))).length, 118);
});

test('the representative-metals figure draws each box in its class’s shade and prints the same masses', () => {
  const svg = periodicTableSvg(data, representative);
  assert.equal(svg, periodicTableSvg(data, representative));
  assert.notEqual(svg, periodicTableSvg(data));
  const boxAt = new Map(boxes.map((box) => [box.element.symbol, box]));
  const fillAt = (symbol) => {
    const { x, y } = boxAt.get(symbol);
    return svg.match(new RegExp(`<rect x="${x}" y="${y}" width="${BOX}" height="${BOX}" fill="(#[0-9a-f]{6})"`))?.[1];
  };
  for (const element of data.elements) assert.equal(fillAt(element.symbol), representative.fills[representativeClass(element)], element.symbol);
  assert.equal(fillAt('Zn'), representative.fills.representative);
  assert.equal(fillAt('La'), representative.fills.transition);
  assert.equal(fillAt('Rf'), representative.fills.radioactive);
  for (const element of data.elements) assert.ok(svg.includes(`>${printedMass(element)}</text>`), element.symbol);
  for (const label of Object.values(representative.classes)) assert.ok(svg.includes(`>${label}</text>`), label);
  assert.ok(!svg.includes('Atomic mass<'), 'no enlarged sample box');
  assert.ok(!/NaN|undefined|null/.test(svg));
  assert.ok(!/(?:x|y|x1|x2|y1|y2|width|height)="-?\d+\.\d/.test(svg));
});

test('every figure’s key holds its rows and its labels, clear of the state column', () => {
  for (const figure of FIGURES) {
    const rows = keyRows(figure);
    const box = keyBox(figure);
    assert.equal(rows.length, Object.keys(figure.classes).length);
    rows.forEach((row, index) => {
      assert.ok(row.fill, `${figure.stem}: ${row.name} has a shade`);
      assert.ok(row.y >= 44 && row.y + figure.key.swatch <= box.height - 6, `${figure.stem}: ${row.label} leaves the key`);
      if (index) assert.ok(row.y >= rows[index - 1].y + figure.key.swatch + 4, `${figure.stem}: ${row.label} touches the row above`);
      const right = row.labelX + measureTextWidth(row.label, figure.key.labelSize) * 1.08;
      assert.ok(right + 16 <= box.stateX, `${figure.stem}: ${JSON.stringify(row.label)} ends at ${right.toFixed(0)}, the state column starts at ${box.stateX}`);
    });
    assert.ok(box.stateX + measureTextWidth('Symbol color', 18) * 1.08 <= box.width - 8, `${figure.stem}: the state column leaves the key`);
  }
});

test('the representative-metals shades are readable and distinct', () => {
  const shades = Object.values(representative.fills);
  assert.equal(new Set(shades).size, 5);
  for (const shade of shades) {
    for (const ink of ['solid', 'liquid', 'gas', 'text']) assert.ok(contrast(shade, COLORS[ink]) >= 4.5, `${ink} on ${shade}: ${contrast(shade, COLORS[ink]).toFixed(2)}`);
  }
});

test('each figure has its own manifest entry', () => {
  assert.deepEqual(manifestEntry(representative.stem).variants, [{ width: WIDTH, height: HEIGHT, file: 'periodic-table-representative-metals.svg' }]);
});
