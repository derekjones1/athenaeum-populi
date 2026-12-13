// The lint the 18–21 block's consolidation built from the run recipe
// (Chemistry 2e): a web address with a parenthesis in it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CONSOLIDATION_D_LINTS, CONSOLIDATION_D_LINTS_ON, addressWithParenthesis } from './chemistry-consolidation-d.mjs';

test('an address with a parenthesis in it is a hit', () => {
  const hits = addressWithParenthesis('See [the LibreTexts page](https://chem.libretexts.org/Bookshelves/General_Chemistry/Chemistry_(OpenStax)/18%3A_Representative_Metals) for more.');
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /%28/);
  assert.equal(addressWithParenthesis('{{< mediafigure caption="From http://example.org/a_(b) here." >}}').length, 1, 'a bare address in a shortcode parameter');
  assert.equal(addressWithParenthesis('Two: https://a.org/x_(1) and http://b.org/y(2).').length, 2);
});

test('an encoded address, or one inside parentheses, is not', () => {
  assert.deepEqual(addressWithParenthesis('See [the page](https://chem.libretexts.org/Chemistry_%28OpenStax%29/18) for more.'), []);
  assert.deepEqual(addressWithParenthesis('(For details see [https://www.nist.gov/pml/si-units-mass](https://www.nist.gov/pml/si-units-mass).) One kilogram …'), []);
  assert.deepEqual(addressWithParenthesis('Ernest Rutherford (1938), 61–74 (see https://archive.org/details/x).'), []);
});

test('it is named and on', () => {
  assert.deepEqual(Object.keys(CONSOLIDATION_D_LINTS), ['address-with-parenthesis']);
  assert.deepEqual([...CONSOLIDATION_D_LINTS_ON], ['address-with-parenthesis']);
});
