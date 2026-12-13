/**
 * Chemistry lints the 18–21 block's consolidation built from the run recipe
 * (docs/briefs/chemistry/run.md). The same shape as chemistry-ch21b.mjs: each
 * is a function of one page's text, its items, and its filename, returning
 * `[{ index, message }]`. `CONSOLIDATION_D_LINTS` names each;
 * `CONSOLIDATION_D_LINTS_ON` lists the ones lints-leaks.mjs runs on a
 * Chemistry page.
 */

/* ---------------------------------------------------------------------------
 * 1. A web address with a parenthesis in it. run.md, "Before a ruling is
 * sent": "A linked address with parentheses in it is percent-encoded" (`%28`,
 * `%29`). `check:external-links` (tools/build/check-external-links.mjs) ends
 * an address at the first `)`, so a LibreTexts address such as
 * `…/Chemistry_(OpenStax)/…` is followed cut short and reported dead. An
 * address is `http://` or `https://` up to a space, a quote, `<`, `>`, `]`,
 * or a backtick — the checker's own stops less `)` — and a hit is one that
 * holds a `(` (the `)` after it then closes the Markdown link early).
 */
const ADDRESS_WITH_PARENTHESIS = /https?:\/\/[^\s"'<>\]`()]*\(/g;

export function addressWithParenthesis(text) {
  const hits = [];
  for (const match of String(text).matchAll(ADDRESS_WITH_PARENTHESIS)) {
    hits.push({
      index: match.index,
      message: `the web address beginning "${match[0]}" holds a parenthesis — percent-encode it (\`%28\` for "(", \`%29\` for ")"): check:external-links ends an address at its first ")" and reports the cut address dead (run.md, "A linked address with parentheses in it is percent-encoded")`,
    });
  }
  return hits;
}

export const CONSOLIDATION_D_LINTS = Object.freeze({
  'address-with-parenthesis': addressWithParenthesis,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 13,
 * 2026 on every Chemistry page: 0 hits. A lint goes on by adding its name to
 * this list.
 */
export const CONSOLIDATION_D_LINTS_ON = Object.freeze(['address-with-parenthesis']);
