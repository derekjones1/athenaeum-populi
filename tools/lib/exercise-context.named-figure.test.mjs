// "The figure of <what it shows> above": the picture those words describe,
// not the nearest one (Chemistry 2e 14.2's lime-juice items bound to the
// indicator photograph under "the figure of the pH and pOH scales above";
// gate round 6, November 30, 2026). Off in the corpus until the parent
// rules on the ledger records it re-binds; read here with the switch on.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dependencyOf, figureLikeBlocks, NAMED_PICTURE_ABOVE_ON, referencesContext } from './exercise-context.mjs';
import { shortcodes } from './content.mjs';

const chart = '{{< mediafigure src="chemistry/CNX_Chem_14_02_phscale" kind="diagram" alt="A chart with a column of [H₃O⁺] (M), a pH column from −1 to 15, and a pOH column from 15 to −1, and a Sample Solution column with a vertical scale." >}}\n{{< /mediafigure >}}';
const photo = '{{< mediafigure src="chemistry/CNX_Chem_14_02_indicator" kind="photo" alt="Eight vials of colored liquid in a row, and a card of indicator papers." >}}\n{{< /mediafigure >}}';
const item = (stem) => `{{< fillin\n  question="${stem} Enter the hydronium ion concentration in mol/L."\n  answer="1\\times10^{-2}"\n  hint="h"\n>}}`;
const page = (stem) => `Body.\n\n${chart}\n\nMore body.\n\n${photo}\n\n${item(stem)}\n`;
const boundTo = (stem, options) => {
  const source = page(stem);
  const [sc] = [...shortcodes(source, 'fillin')].map((found) => ({ kind: 'fillin', ...found }));
  const block = dependencyOf(sc, figureLikeBlocks(source, { exerciseSpans: [sc] }), referencesContext(sc, options));
  return block ? /src="chemistry\/([^"]+)"/.exec(block.raw)?.[1] : null;
};
const LIME = 'Calculate the hydronium ion concentration in lime juice from its pH. See the figure of the pH and pOH scales above for useful information.';

test('the named picture above, when it is read', () => {
  assert.equal(NAMED_PICTURE_ABOVE_ON, false, 'off in the corpus: 27 ledger records await the parent');
  assert.equal(boundTo(LIME, { namedAbove: true }), 'CNX_Chem_14_02_phscale', 'the chart its words describe, past the nearer photograph');
  assert.equal(boundTo(LIME.replace('pH and pOH scales', 'colored vials and indicator papers'), { namedAbove: true }), 'CNX_Chem_14_02_indicator');
  assert.equal(boundTo('See the figure of a rainbow above. Read it.', { namedAbove: true }), boundTo('See the figure of a rainbow above. Read it.', { namedAbove: false }), 'a name that describes no picture binds as before');
  assert.equal(boundTo(`${LIME} Use the figure.`, { namedAbove: false }), 'CNX_Chem_14_02_indicator', 'off: the nearest picture, as before');
});
