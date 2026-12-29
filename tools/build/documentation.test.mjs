/**
 * Documentation parity gate.
 *
 * Prose is the one part of this repository nothing else checks. Every claim
 * asserted here is one that a reader — human or agent — would act on: a command
 * to run, a pinned version, a count, a prohibition. The rule for adding an
 * assertion is *derive, don't restate*: read the value from the code, the
 * config, or the data file that owns it, then assert the documents agree. An
 * assertion that hardcodes the number on both sides only doubles the drift.
 *
 * The AGENTS.md / README.md / CLAUDE.md trio is covered here for the same
 * reason `docs/` is: those three carry the claims an agent reads first and acts
 * on without checking, and one of them (the Practice backlog count) had already
 * drifted 38 sections behind the lint before a hand edit caught it.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { relative, sep } from 'node:path';
import { ANSWER_FORM_TOKENS, parseAnswerForm } from '../../assets/js/lib/math/check-answer.mjs';
import { walkMarkdown } from '../lib/content.mjs';
import { BOOK_RULES } from '../lint/lints.mjs';

const repositoryRoot = new URL('../../', import.meta.url);
const repositoryRootPath = fileURLToPath(repositoryRoot);

function read(path) {
  return readFileSync(new URL(path, repositoryRoot), 'utf8').replace(/\r\n/g, '\n');
}

function exists(path) {
  return existsSync(new URL(path, repositoryRoot));
}

// Pattern convention: write every space in a prose pattern as `\s+`, so
// rewrapping a paragraph never breaks a pin.

/**
 * Capture one value out of a file, failing with the file and pattern named
 * rather than with `null[1]`. A moved or reworded claim must fail loudly here:
 * a regex that silently stops matching is exactly the drift this file exists to
 * catch.
 */
function capture(path, pattern, label) {
  const match = read(path).match(pattern);
  assert.ok(match, `${path} must still state ${label} (pattern ${pattern})`);
  return match[1];
}

// Every hand-written document an agent or a contributor reads. The two
// `openstax-*-audit.md` files are generated reports ("do not hand-edit"), so
// their numbers are outputs rather than claims; `openstax-errata.md` is a
// gitignored local scratchpad and is absent in CI. Matched by basename so the
// `docs/source/` nesting doesn't have to be spelled out here. Walk the tree
// rather than listing names, so a new doc — at any depth — is covered the day
// it lands.
const GENERATED_OR_LOCAL_DOCS = new Set([
  'openstax-existing-math-audit.md',
  'openstax-existing-biology-audit.md',
  'openstax-upstream-history-audit.md',
  'openstax-errata.md',
  // A gitignored local planning note (never committed, absent in CI): walking
  // it here made the command-parity gate pass locally on a claim CI could not
  // see.
  'accounts-plan.md',
]);
const AGENT_DOCS = ['AGENTS.md', 'README.md', 'CLAUDE.md'];
// walkMarkdown(docs/) recurses, so docs/history/*.md — the dated narrative
// cut out of the operative playbooks — is covered here automatically, the
// same way docs/subjects/ and docs/source/ already are; no separate listing
// is needed for a new subdirectory.
const PROSE_DOCS = [
  ...AGENT_DOCS,
  ...walkMarkdown(fileURLToPath(new URL('docs/', repositoryRoot)))
    .map((absolutePath) => relative(repositoryRootPath, absolutePath).split(sep).join('/'))
    .filter((relativeDocPath) => !GENERATED_OR_LOCAL_DOCS.has(relativeDocPath.split('/').pop()))
    .sort(),
];

const packageJson = JSON.parse(read('package.json'));

test('the playbooks live in docs/ only', () => {
  // They were previously mirrored into `content/docs/` and published as site
  // pages, which meant two copies of each file to keep byte-identical. Nothing
  // linked to those routes and they were absent from the nav and the legacy
  // route manifest, so the mirror was deleted rather than kept in sync. Guard
  // against it coming back.
  for (const name of ['authoring-playbook.md', 'knowledge-check-playbook-math.md', 'knowledge-check-playbook-life-sciences.md', 'knowledge-check-playbook-chemistry.md']) {
    assert.ok(
      exists(`docs/${name}`),
      `docs/${name} is the canonical location for this playbook`,
    );
    assert.ok(
      !exists(`content/docs/${name}`),
      `content/docs/${name} must not exist — docs/${name} is canonical, and a published mirror has to be kept byte-identical by hand`,
    );
  }
  assert.ok(
    !exists('content/docs/_index.md'),
    'content/docs/ was removed with the playbook mirror; do not reintroduce the section',
  );
});

test('the authoring playbook documents the authoring rules', () => {
  const authoring = read('docs/authoring-playbook.md');
  assert.match(authoring, /plain\s+Markdown\s+with\s+Hugo\s+shortcodes/);
  assert.match(authoring, /Run\s+`npm\s+test`/);
  assert.match(authoring, /chapters\s+and\s+Knowledge\s+Checks\s+share\s+one\s+sequential\s+weight\s+order/);
  // The pre-July-22-2026 grandfathering record moved to
  // docs/history/authoring-playbook.md when the playbook's archaeology was
  // split out; the claim still has to be true somewhere.
  assert.match(read('docs/history/authoring-playbook.md'), /before\s+July\s+22,\s+2026[\s\S]*grandfathered/);
  assert.match(authoring, /section-final\s+`##\s+Practice`\s+block/);
  // The Practice block sizes itself from the objectives list rather than a flat
  // count, so the playbook must document both halves of the rule and the
  // list-formatted callout the groups key to.
  assert.match(authoring, /one\s+`###\s+`\s+group\s+per\s+section\s+objective/);
  assert.match(authoring, /at\s+least\s+two\s+interactive\s+exercises/);
  assert.match(authoring, /at\s+least\s+five\s+exercises\s+overall/);
  // Per-book floors: the override table is real lint surface, so the playbook
  // must say floors are per book or the biology floor reads as a global one.
  assert.match(authoring, /Floors\s+are\s+per\s+book/);
  assert.match(authoring, /one\s+component\s+per\s+part/);
  assert.match(authoring, /\*\*one\s+objective\s+per\s+Markdown\s+list\s+item\*\*/);
  // The missing-block rule is an ERROR now that the retrofit is finished; the
  // playbook must say so, or the next author reads it as optional.
  assert.match(authoring, /reports\s+a\s+missing\s+one\s+as\s+an\s+\*\*error\*\*/);
  assert.match(authoring, /A\s+categorical\s+answer\s+is\s+never\s+a\s+number/);
  // The retrofit is done, but §5's working rules outlived it and several other
  // sections cite them by number — so the section stays, under its own title.
  assert.match(authoring, /##\s+5\.\s+Working\s+rules/);
  assert.match(authoring, /zero\s+errors,\s+and\s+errors\s+are\s+all\s+there\s+is/);
  assert.match(authoring, /\*\*Never\s+add\s+a\s+warning\s+level\s+back\.\*\*/);
  assert.match(authoring, /A\s+rule\s+that\s+fires\s+on\s+sound\s+content\s+is\s+a\s+bug\s+in\s+the\s+rule/);
  // Authoring an exercise creates a ledger obligation — verify:ledger runs
  // inside `npm test` — so the step-by-step verify workflow must carry the
  // recording step, or the next author meets a red gate with no documented
  // fix.
  assert.match(authoring, /ledger:list\s+--\s+--unverified/);
  assert.match(authoring, /ledger:merge/);
});

test('the math subject playbook documents the answerForm and fillin answer-shape rules', () => {
  // Value grading cannot see the shape of a response, so a re-expression prompt
  // is only gradeable with an answerForm. The math playbook must document the
  // tokens and the rule, or the next such exercise ships passable by retyping
  // it. This content moved out of the subject-neutral core into the math
  // subject playbook; the unordered-list fillin rule moved with it.
  const math = read('docs/subjects/math.md');
  assert.match(math, /answerMode="unordered"/);
  assert.match(math, /answerForm="lowest-terms"/);
});

test('AGENTS.md documents the ledger result-file shape the merge reads', () => {
  // The merge's input format lives in tools/verify/answer-ledger.mjs; an agent told
  // to "record the verdict" must not have to reverse-engineer the tool.
  const agents = read('AGENTS.md');
  assert.match(agents, /\{"results":\s+\[\{"hash"/);
  assert.match(agents, /fail\s+the\s+merge\s+with\s+nothing\s+written/);
});

test('the core owns the shared knowledge-check rules and every edition points at it', () => {
  // The overlap/identity rule used to be stated verbatim in both editions;
  // it lives once in the core now, and each edition delegates.
  const core = read('docs/authoring-playbook.md');
  assert.match(core, /###\s+Knowledge\s+Checks\s+\(every\s+edition\)/);
  assert.match(core, /must\s+not\s+overlap/);
  assert.match(core, /filename,\s+title,\s+`source_chapters`/);
  for (const name of ['knowledge-check-playbook-math.md', 'knowledge-check-playbook-life-sciences.md', 'knowledge-check-playbook-chemistry.md']) {
    const knowledgeChecks = read(`docs/${name}`);
    assert.match(knowledgeChecks, /authoring-playbook\.md[^\n]*Knowledge\s+Checks/, `${name} points at the core's shared rules`);
    assert.doesNotMatch(knowledgeChecks, /must\s+not\s+overlap/, `${name} no longer restates the overlap rule`);
    // Knowledge-check questions are ledger-covered exercises like any other,
    // and these playbooks overload the word "ledger" for their source-audit
    // notes — so the verify list must name the answer ledger explicitly.
    assert.match(knowledgeChecks, /\*\*answer\s+ledger\*\*/, name);
  }
  assert.match(read('docs/knowledge-check-playbook-math.md'), /exercise,\s+problem,\s+and\s+solution\s+element\s+IDs/);
});

test('the biology subject playbook states its lint-backed rules', () => {
  // The only subject playbook that had no assertion at all. The practice
  // floor is derived from the lint's own table rather than restated here.
  const biology = read('docs/subjects/biology.md');
  const floor = BOOK_RULES['life-health-sciences/biology'].practice;
  const stated = biology.match(/floor\s+is\s+(\d+)\s+exercises\s+per\s+objective\s+group\s+and\s+(\d+)\s+per\s+section/);
  assert.ok(stated, 'docs/subjects/biology.md must state the practice floor in digits');
  assert.equal(Number(stated[1]), floor.perObjective, 'the per-objective floor matches BOOK_RULES');
  assert.equal(Number(stated[2]), floor.perSection, 'the per-section floor matches BOOK_RULES');
  assert.match(biology, /data\/media\/<book>\.json|data\/media\/biology\.json/, 'the mediafigure manifest rule');
  assert.match(biology, /knowledge-check-playbook-life-sciences\.md/, 'the KC playbook pointer');
  // The status line tracks the authored unit checks by count, so a landed
  // check that forgets the playbook is caught here; "None … yet" was the
  // wording until Unit 1 landed on September 4, 2026.
  assert.match(biology, /\*\*All\s+eight\s+unit\s+Knowledge\s+Checks\s+are\s+authored:\s+Units\s+1–3/, 'the honest status of the unit checks');
  assert.doesNotMatch(biology, /None\s+of\s+the\s+eight\s+unit\s+Knowledge\s+Checks\s+is\s+authored\s+yet/);
  // The duplicate-stem rule became a lint on September 4, 2026; both the
  // subject playbook and the life-sciences edition must say so, and the
  // edition must state that it is exact rather than a similarity score.
  assert.match(biology, /no\s+stem\s+duplicating\s+a\s+section\s+Practice\s+item\s+\(lint-enforced/, 'the duplicate-stem lint');
  assert.equal(BOOK_RULES['life-health-sciences/biology'].practice.distinctItems, true, 'biology is opted in');
  assert.notEqual(BOOK_RULES.default.practice.distinctItems, true, 'the default profile is not');
  const lifeSciences = read('docs/knowledge-check-playbook-life-sciences.md');
  assert.match(lifeSciences, /\*\*duplicate-stem\s+rule\*\*/, 'the edition names the lint rule');
  assert.match(lifeSciences, /Near-paraphrase\s+is\s+deliberately\s+not\s+measured/, 'the edition states the similarity decision');
  // Every life-sciences book's checks use the rule; the path is written
  // with `<book>` since the Microbiology blocks and Anatomy and Physiology.
  assert.match(lifeSciences, /ends\s+in\s+`content\/life-health-sciences\/<book>\/knowledge-check-XX-YY\.md`/, 'the scratch-path trap is written down');
});

test('the math playbook states the graph-recognition companion rule the lint enforces', () => {
  assert.match(read('docs/subjects/math.md'), /carries\s+at\s+least\s+one\s+`mode="graph"`\s+multiplechoice/);
});

test('the graphplot-conversion ledger stays retired', () => {
  // Retired once every entry was adjudicated `keep`; a tool with no queue
  // and no ratchet drifted (8 unread candidates went unnoticed). Its docs
  // went with it — a doc naming `graphable:` sends an agent to a command
  // package.json no longer defines.
  assert.equal(exists('tools/verify/graphplot-conversion.mjs'), false);
  assert.equal(exists('data/verification/graphplot-conversion-ledger.json'), false);
  for (const name of Object.keys(packageJson.scripts)) assert.doesNotMatch(name, /^graphable:/);
  for (const path of PROSE_DOCS) assert.doesNotMatch(read(path), /graphable:|graphplot-conversion/, path);
});

test('the upstream-history audit report is as fresh as the section map', () => {
  // The report is committed, and it once sat 253 sections behind the map
  // ("precalculus … scaffolded, 28 sections mapped") for a month: the
  // workflow doc pins the regeneration command, but nothing pinned that it
  // had been run.
  const sourceMap = JSON.parse(read('data/openstax/source-map.json'));
  const report = read('docs/source/openstax-upstream-history-audit.md');
  assert.equal(
    Number(capture('docs/source/openstax-upstream-history-audit.md', /Mapped\s+local\s+sections:\s+(\d+)/, 'the mapped-section count')),
    sourceMap.sections.length,
    'regenerate with `npm run source:history -- --output docs/source/openstax-upstream-history-audit.md`',
  );
  // A book the report calls scaffolded is one the lock still calls
  // scaffolded: a finished book left under that word is a stale report.
  const lock = JSON.parse(read('data/openstax/source-lock.json'));
  const unfinished = new Set(Object.values(lock.bundles)
    .flatMap((bundle) => Object.entries(bundle.books))
    .filter(([, book]) => book.authoringStatus !== 'complete')
    .map(([key]) => key));
  // The report prints the lock's own word, `scaffolded` or `in-progress`.
  for (const [, book] of report.matchAll(/^- (\S+) \(`[^`]+`\): .*(?:scaffolded|in-progress)/gm)) {
    assert.ok(unfinished.has(book), `${book} is no longer unfinished in the lock`);
  }
  assert.equal([...report.matchAll(/scaffolded|in-progress/g)].length, unfinished.size, 'one scaffolded or in-progress line per unfinished book');
});

test('the life-sciences knowledge-check playbook documents its quota, unit placement, and source rules', () => {
  // These three rules are what make a biology Knowledge Check different from
  // a math one; the quota is real lint surface (KC_SECTION_QUOTAS in
  // tools/lint/lints.mjs), so the playbook must state the number.
  const lifeSciences = read('docs/knowledge-check-playbook-life-sciences.md');
  assert.match(lifeSciences, /exactly\s+three\s+items/i);
  assert.match(lifeSciences, /one\s+page\s+per\s+unit/i);
  assert.match(lifeSciences, /may\s+not\s+duplicate\s+a\s+section\s+Practice\s+item/i);
  assert.match(lifeSciences, /at\s+least\s+one\s+auto-graded\s+item/);
  assert.match(lifeSciences, /===CHECKS===/);
});

test('the life-sciences subject playbook holds the shared rules the book files point at', () => {
  // Split out of docs/subjects/biology.md on September 6, 2026: the
  // notation, media, exercise-form, and verification rules every
  // life-health-sciences book inherits live here; a book file records only
  // its source and its deltas. The rules with lint surface must be stated
  // in the shared file, not in one book's.
  const lifeSciences = read('docs/subjects/life-sciences.md');
  for (const book of ['life-health-sciences/biology', 'life-health-sciences/microbiology', 'life-health-sciences/anatomy-physiology']) {
    const floor = BOOK_RULES[book].practice;
    const stated = lifeSciences.match(/floor\s+is\s+(\d+)\s+exercises\s+per\s+objective\s+group\s+and\s+(\d+)\s+per\s+section/);
    assert.ok(stated, 'docs/subjects/life-sciences.md must state the practice floor in digits');
    assert.equal(Number(stated[1]), floor.perObjective, `${book}: the per-objective floor matches BOOK_RULES`);
    assert.equal(Number(stated[2]), floor.perSection, `${book}: the per-section floor matches BOOK_RULES`);
    assert.equal(BOOK_RULES[book].practice.distinctItems, true, `${book} is opted in to distinctItems`);
  }
  // The each-thing-once rule is opt-in per book profile; the playbook must
  // name the flag and say why the math books stay out.
  assert.match(lifeSciences, /\*\*Each\s+thing\s+once\.\*\*/, 'the within-page distinct-items rule');
  assert.match(lifeSciences, /`distinctItems`\s+in\s+the\s+book's\s+`practice`\s+profile/, 'names the BOOK_RULES flag');
  assert.match(lifeSciences, /data\/media\/<book>\.json/, 'the mediafigure manifest rule');
  assert.match(lifeSciences, /\*\*Unkeyed\s+source\s+questions:\s+graded\s+when\s+the\s+module\s+fixes\s+the\s+answer\*\*/, 'the unkeyed-question rule');
  assert.match(lifeSciences, /\*\*Both\s+table\s+orientations\s+qualify/, 'the comparison-table sortbins rule');
  assert.match(lifeSciences, /===CHECKS===/, 'the selfcheck rubric rule');
  assert.match(lifeSciences, /knowledge-check-playbook-life-sciences\.md/, 'the KC playbook pointer');
  // Every book file and the core must point at the shared file, and no
  // pointer may still name biology.md as the life-sciences baseline.
  for (const name of ['docs/subjects/biology.md', 'docs/subjects/microbiology.md', 'docs/subjects/anatomy-physiology.md', 'docs/authoring-playbook.md', 'docs/knowledge-check-playbook-life-sciences.md', 'AGENTS.md', 'README.md', 'CLAUDE.md']) {
    assert.match(read(name), /docs\/subjects\/life-sciences\.md|subjects\/life-sciences\.md|`life-sciences\.md`/, `${name} points at the life-sciences playbook`);
  }
  assert.doesNotMatch(read('docs/subjects/microbiology.md'), /biology\.md`\s+is\s+the\s+life-sciences\s+baseline/, 'microbiology no longer inherits from biology.md');
});

test('the microbiology subject playbook states its lint-backed rules and its answer-key policy', () => {
  const micro = read('docs/subjects/microbiology.md');
  const floor = BOOK_RULES['life-health-sciences/microbiology'].practice;
  const stated = micro.match(/\*\*(\d+)\s+exercises\s+per\s+objective\s+group\s+and\s+(\d+)\s+per\s+section/);
  assert.ok(stated, 'docs/subjects/microbiology.md must state the practice floor in digits');
  assert.equal(Number(stated[1]), floor.perObjective);
  assert.equal(Number(stated[2]), floor.perSection);
  assert.equal(floor.distinctItems, true, 'microbiology is opted in to distinctItems');
  assert.match(micro, /`distinctItems`/, 'names the BOOK_RULES flag');
  // The policy the scan found this book needs and biology never did: the
  // source prints no answers for its prose questions, so a model answer is
  // author-written under stated conditions. The chapter-1 pilot then split
  // how the cross-check reports one: `unkeyed` when the QUESTION transcribes
  // a source exercise the source does not key (Short Answer, Critical
  // Thinking), `unmatched` when there is no source exercise at all (a Check
  // Your Understanding note). Before `unkeyed` existed, the first of those
  // scored zero coverage against an empty solution and failed the gate, so
  // the playbook has to name both statuses or an author will read a passing
  // `unkeyed` as a defect.
  assert.match(micro, /author-written\s+model\s+answer\s+is\s+allowed\s+only\s+under\s+these\s+conditions/);
  assert.match(micro, /\*\*`unkeyed`\*\*\s+when\s+it\s+transcribes\s+a\s+source/);
  assert.match(micro, /\*\*`unmatched`\*\*\s+when\s+it\s+has\s+no\s+source\s+counterpart/);
  assert.match(micro, /No\s+per-module|Microbiology\s+has\s+none/, 'states that there is no per-module glossary');
  assert.match(micro, /source:media\s+--\s+--book\s+microbiology/);
  // The KC placement decision (September 15, 2026): a flat book gets one
  // check per block of chapters, five pages, and the weight table is pinned
  // here so the shift arithmetic is never re-derived.
  assert.match(micro, /##\s+Knowledge\s+checks\n\nDecided\s+September\s+15,\s+2026:\s+\*\*one\s+check\s+per\s+block\s+of\s+chapters,\s+five\s+pages\.\*\*/);
  for (const file of ['01-06', '07-12', '13-14', '15-20', '21-26']) {
    assert.match(micro, new RegExp('`knowledge-check-' + file + '\\.md`'), `block file ${file}`);
  }
  assert.match(micro, /\|\s+1–6\s+\|\s+1–6\s+\|\s+`knowledge-check-01-06\.md`\s+\|\s+7\s+\|/);
  assert.match(micro, /\|\s+21–26\s+\|\s+25–30\s+\|\s+`knowledge-check-21-26\.md`\s+\|\s+31\s+\|/);
  const kcLife = read('docs/knowledge-check-playbook-life-sciences.md');
  assert.match(kcLife, /A\s+flat\s+book\s+\(no\s+`units`\s+list\)\s+uses\s+blocks\s+instead\s+of\s+units/);
});

test('the anatomy-physiology subject playbook states its lint-backed rules and what it inherits', () => {
  // Written from the September 22, 2026 scan, before any section was
  // authored. The floor must be stated in digits (it is lint-enforced), the
  // file must name the source shape the scan found (keyed sets, a per-module
  // glossary, six units), and the two decisions the scan left open must be
  // recorded as decided, with the rule stated.
  const ap = read('docs/subjects/anatomy-physiology.md');
  const floor = BOOK_RULES['life-health-sciences/anatomy-physiology'].practice;
  const stated = ap.match(/\*\*(\d+)\s+exercises\s+per\s+objective\s+group\s+and\s+(\d+)\s+per\s+section/);
  assert.ok(stated, 'docs/subjects/anatomy-physiology.md must state the practice floor in digits');
  assert.equal(Number(stated[1]), floor.perObjective);
  assert.equal(Number(stated[2]), floor.perSection);
  assert.equal(floor.distinctItems, true, 'anatomy-physiology is opted in to distinctItems');
  assert.match(ap, /`distinctItems`/, 'names the BOOK_RULES flag');
  assert.match(ap, /source:media\s+--\s+--book\s+anatomy-physiology/);
  assert.match(ap, /every\s+exercise\s+carries\s+a\s+`<solution>`/i, 'states that the source keys everything');
  assert.match(ap, /six\s+units/i, 'states the unit structure');
  assert.match(ap, /Interactive\s+Link\s+Questions/, 'names the item type Biology 2e does not have');
  assert.doesNotMatch(ap, /\*\*Not\s+decided/, 'no decision is left open');
  assert.match(ap, /only\s+when\s+the\s+module\s+text\s+also\s+fixes\s+the\s+answer/, 'the Interactive Link Questions rule');
  assert.match(ap, /`##\s+References`\s+list\s+immediately\s+after\s+`##\s+Summary`/, 'the References rule');
});

test('the OpenStax workflow doc documents every pinned bundle', () => {
  const openStaxWorkflow = read('docs/source/openstax-source-workflow.md');
  assert.match(openStaxWorkflow, /report-only\s+connection/);
  // The frozen "Initial reconciliation result" was condensed into git history
  // on 2026-08-15; what must survive is the live procedure — the exact
  // commands that regenerate the checked-in audit snapshots.
  assert.match(openStaxWorkflow, /--output\s+docs\/source\/openstax-existing-math-audit\.md/);
  assert.match(openStaxWorkflow, /--output\s+docs\/source\/openstax-upstream-history-audit\.md/);
  assert.match(openStaxWorkflow, /does\s+not\s+by\s+itself\s+prove\s+every\s+local\s+equation/);
  assert.match(openStaxWorkflow, /Precalculus\s+2e\s+is\s+pinned\s+and\s+complete/);
  assert.match(openStaxWorkflow, /moduleScope:\s+"mapped-collections"/);
  assert.match(openStaxWorkflow, /Every\s+command\s+accepts\s+`--bundle\s+KEY`/);

  const sourceLock = JSON.parse(read('data/openstax/source-lock.json'));
  assert.equal(sourceLock.schemaVersion, 2);
  for (const bundleKey of Object.keys(sourceLock.bundles)) {
    assert.match(
      openStaxWorkflow,
      new RegExp(`\`?${bundleKey}\`?`),
      `the workflow doc documents the ${bundleKey} source bundle`,
    );
  }
});

test('the architecture doc describes the shipped runtime', () => {
  const architecture = read('docs/architecture.md');
  assert.match(architecture, /Pagefind\s+1\.5\.2\s+builds\s+one\s+global\s+index/);
  assert.match(architecture, /loaded\s+when\s+a\s+page\s+containing\s+a\s+fill-in\s+exercise\s+initializes/);
  assert.match(architecture, /`npm\s+test`\s+is\s+the\s+repository-wide\s+checked-source\s+gate/);
});

test('retired documents stay retired', () => {
  assert.equal(
    exists('docs/main-branch-promotion-checklist.md'),
    false,
    'the main-branch promotion checklist was retired; CI is the promotion gate',
  );
  assert.equal(exists('MIGRATION.md'), false, 'completed migration plan must stay retired');
  assert.equal(exists('MIGRATION-STATUS.md'), false, 'completed migration status must stay retired');
});

test('hugo.toml keeps the tested build-time math configuration', () => {
  const hugoConfig = read('hugo.toml');
  const mathParams = hugoConfig.match(/\[params\.math\]([\s\S]*?)\[params\.math\.katex\]/)?.[1];
  assert.ok(mathParams, 'hugo.toml must keep the tested build-time math configuration');
  assert.doesNotMatch(mathParams, /^\s*(?:enable|render)\s*=/m);
  // Dollars only: `\[…\]` as a delimiter took the brackets off Appendix G's
  // complexes (the Chemistry review of December 24, 2026, #821).
  assert.match(hugoConfig, /^\s*block\s*=\s*\[\['\$\$', '\$\$'\]\]$/m);
  assert.match(hugoConfig, /^\s*inline\s*=\s*\[\['\$', '\$'\]\]$/m);
});

test('package.json keeps the scripts the test gate composes', () => {
  assert.match(packageJson.scripts.test, /verify:content/);
  assert.match(packageJson.scripts.test, /lint/);
  assert.equal(packageJson.scripts['source:verify'], 'node tools/source/openstax-source.mjs verify-map');
});

test('the screenshot tools default to the port serve:public serves on', () => {
  // Three defaults used to disagree — 8099 in the screenshot tools' own
  // `SHOT_BASE` fallback, 1315 in serve-public.mjs, 1313 for the Hugo dev
  // server — and the playbook sent authors to run `python3 -m http.server
  // 8099`, a fourth server nothing else in the repo ever starts. The
  // screenshot tools now default to whatever port serve-public.mjs actually
  // serves on, derived here rather than restated, so the two can never
  // drift apart again.
  const servePublicPort = capture(
    'tools/build/serve-public.mjs',
    /process\.env\.PORT \|\| (\d+)/,
    'the default port serve-public.mjs listens on',
  );
  for (const path of ['tools/build/screenshot-page.mjs', 'tools/build/screenshot-components.mjs', 'tools/build/screenshot-tiles.mjs']) {
    assert.match(
      read(path),
      new RegExp(`process\\.env\\.PORT \\|\\| ${servePublicPort}\\b`),
      `${path} must default its base URL's port to the one serve-public.mjs serves on (${servePublicPort})`,
    );
  }
});

test('the browser suite serves the build on a port of its own', () => {
  // The suite refuses a server it did not start (`reuseExistingServer:
  // false`), and port 1315 is where a session leaves one running — for
  // screenshots, for the render readers, for a page left open for review.
  // On November 11, 2026 a server from that morning held 1315 and the suite
  // would not start. So the suite's port is its own, the server it starts is
  // told that port, and the docs that send a reader to 1315 say the suite is
  // elsewhere.
  const servePublicPort = capture(
    'tools/build/serve-public.mjs',
    /process\.env\.PORT \|\| (\d+)/,
    'the default port serve-public.mjs listens on',
  );
  const config = read('playwright.config.mjs');
  const suitePort = capture('playwright.config.mjs', /const suitePort = '(\d+)'/, 'the port the browser suite serves on');
  assert.notEqual(suitePort, servePublicPort, 'the suite must not share the port serve:public defaults to');
  assert.notEqual(suitePort, '1313', 'the suite must not share the Hugo dev server\'s port');
  assert.match(config, /env: \{ PORT: suitePort \}/, 'the server the suite starts must be told the suite\'s port');
  assert.match(config, /reuseExistingServer: false/);
  for (const path of ['AGENTS.md', 'docs/architecture.md']) {
    assert.match(read(path), new RegExp(`\\b${suitePort}\\b`), `${path} must name the suite's port (${suitePort})`);
  }
});

test('the chemistry subject playbook states the rules its engine enforces', async () => {
  // Chemistry 2e was pinned and its engine work landed on November 9, 2026,
  // before any section was authored. Each claim below is one an author acts
  // on, and each is checked against the code that owns it — the lint, the
  // grader, the lock — rather than restated.
  const chem = read('docs/subjects/chemistry.md');
  const { lintLeaks } = await import('../lint/lints-leaks.mjs');
  const { checkAnswer, describeFormFeedback, describeIncorrectFeedback, NEAR_MISS_FEEDBACK, NEAR_MISS_TABLE_SENTENCE, WRONG_SIGN_FEEDBACK, THOUSAND_FEEDBACK, measuredKeyProblem, parseAnswerForm: parseForm } = await import('../../assets/js/lib/math/check-answer.mjs');
  const { DATA_REGISTER, DATA_SOURCE_NOTE } = await import('../verify/verify-source-keys.mjs');
  const page = 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md';

  // Where it sits and what it inherits.
  const lock = JSON.parse(read('data/openstax/source-lock.json')).bundles['chemistry-bundle'];
  assert.match(chem, new RegExp(lock.books.chemistry.contentPath.replace(/^content\//, '').replaceAll('/', '\\/')), 'names the lock\'s contentPath');
  assert.match(chem, new RegExp(lock.books.chemistry.authoredBaselineCommit.slice(0, 8)), 'names the baseline commit the lock pins');
  // What it inherits is one page an author reads in place of the other playbooks.
  assert.match(chem, /docs\/subjects\/chemistry-inherited\.md/, 'points at the page of what it inherits');
  const inherited = read('docs/subjects/chemistry-inherited.md');
  assert.match(inherited, /docs\/subjects\/life-sciences\.md/, 'which inherits the life-sciences notation and media rules');
  assert.match(inherited, /docs\/subjects\/math\.md/, 'and the fill-in rules');
  assert.match(chem, /source:media\s+--\s+--book\s+chemistry/);

  // Notation: Unicode in prose, \ce in math — and the lint really runs here.
  assert.match(chem, /a\s+formula\s+in\s+a\s+sentence\s+is\s+Unicode\s+text;\s+a\s+formula\s+inside\s+math\s+is\s+`\\ce\{…\}`/);
  assert.ok(lintLeaks('Stibnite is Sb2S3.\n', page).errors.some((e) => /ASCII chemistry `Sb2S3`/.test(e)),
    'the ASCII-formula lint runs on the Chemistry book with the whole periodic table');
  assert.ok(lintLeaks('Water is $H_2O$.\n', page).errors.some((e) => /set by hand inside math/.test(e)),
    'the hand-set-formula lint runs on the Chemistry book');
  assert.match(chem, /A\s+formula\s+set\s+by\s+hand\s+in\s+math\s+is\s+a\s+lint\s+error/);
  assert.match(chem, /`\\cancel\{\\text\{…\}\}`/, 'the unit-cancellation spelling');
  assert.match(read('docs/architecture.md'), /tools\/lib\/katex\.mjs/, 'names the shared renderer the gates use');
  assert.ok(exists('tools/lib/katex.mjs'));
  assert.match(chem, /assets\/js\/lib\/shared\/speakable-label\.mjs/, 'names where a \\ce is spelled for a screen reader');

  // Graded items: keyed only, and the measured-quantity pair.
  assert.match(chem, /a\s+graded\s+item\s+needs\s+a\s+source\s+key/);
  assert.match(chem, /`sig-figs:<n>\s+last-digit:<k>`/);
  // The worked table in the playbook is the grader's real behaviour.
  const form = 'sig-figs:3 last-digit:1';
  const verdicts = [['0.674', 'correct'], ['0.675', 'correct'], ['0.67442', 'form'], ['0.67', 'form'],
    ['0.674M', 'unit'], ['\\frac{0.674mol}{L}', 'unit'], ['0.676', 'incorrect'], ['0.6', 'incorrect'],
    // The letter x for the times sign, as MathLive hands it over (November 14, 2026).
    ['6.74x10^{-1}', 'correct'], ['6.74e-1', 'correct'], ['6.76x10^{-1}', 'incorrect']];
  assert.match(chem, /`6\.74 x 10\^-1`[^|]*\| correct \| The letter x is the times sign/, 'the playbook\'s table shows the typed letter x');
  for (const [typed, verdict] of verdicts) {
    assert.equal(checkAnswer(typed, '0.674', { form }), verdict, `${typed} against 0.674`);
  }
  for (const [typed, sentence] of [['0.67442', 'now round it to 3 significant figures'],
    ['0.67', 'now give it to 3 significant figures']]) {
    assert.ok(describeFormFeedback(typed, form, '0.674').includes(sentence));
    assert.ok(chem.replace(/\s+/g, ' ').includes(sentence), `the playbook quotes the feedback "${sentence}"`);
  }
  // The near miss and the key written short (November 12, 2026): the table's
  // rows are the grader's, and the playbook quotes the sentence whole.
  assert.equal(describeIncorrectFeedback('0.676', form, '0.674'), NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE);
  for (const typed of ['0.6', '0.774']) assert.equal(describeIncorrectFeedback(typed, form, '0.674'), '', typed);
  assert.ok(chem.replace(/\s+/g, ' ').includes(NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE), 'the playbook quotes the near-miss sentence whole, the table sentence with it');
  for (const typed of ['8', '8.0']) assert.equal(checkAnswer(typed, '8.00', { form }), 'form', `${typed} against 8.00`);
  // A wrong sign and a factor of a thousand (November 14, 2026, chapter 5): the rows are the grader's, quoted whole.
  for (const [typed, key, sentence] of [['802', '-802', WRONG_SIGN_FEEDBACK], ['-265', '265', WRONG_SIGN_FEEDBACK],
    ['1.31', '1310', THOUSAND_FEEDBACK], ['1310', '1.31', THOUSAND_FEEDBACK], ['0.802', '-802', THOUSAND_FEEDBACK]]) {
    assert.equal(checkAnswer(typed, key, { form }), 'incorrect', `${typed} against ${key}`);
    assert.equal(describeIncorrectFeedback(typed, form, key), sentence, `${typed} against ${key}`);
    assert.ok(chem.replace(/\s+/g, ' ').includes(sentence), `the playbook quotes "${sentence}"`);
  }
  // Audit round 2 (November 24, 2026): a shorter response is form only where it IS the key rounded, a tie either neighbour.
  // November 25, 2026: a whole number read at one figure, two short, is refused like any single figure (the 1.6 pilot's `90`).
  for (const [typed, key] of [['0.7', '0.674'], ['10', '7.50'], ['1.0', '0.974'], ['90', '89.4'], ['100', '98.7']]) assert.equal(checkAnswer(typed, key, { form }), 'incorrect', `${typed} against ${key}`);
  for (const [typed, key] of [['7.1', '7.15'], ['7.2', '7.15'], ['1000', '1040'], ['460', '462']]) assert.equal(checkAnswer(typed, key, { form }), 'form', `${typed} against ${key}`);
  assert.match(chem, /Both\s+tokens\s+are\s+always\s+declared\s+together/);
  // One data set, one right answer (November 12–13, 2026): the playbook's
  // table is the grader's real behaviour, and the two designs that gave a
  // key more than one value are gone from the grader and from every example.
  assert.doesNotMatch(chem, /answerForm="[^"]*(?:tolerance|worked):/, 'no example in the playbook still declares a retired token');
  // A graph reading (November 17, 2026): the playbook's table is the grader's behaviour.
  assert.match(chem, /### Graph readings: `reading:<division>`/);
  for (const [typed, verdict] of [['17', 'correct'], ['18', 'correct'], ['16.7', 'correct'], ['18.7', 'correct'], ['19', 'incorrect'], ['23', 'incorrect'], ['\\frac{195}{11}', 'form'], ['18\\text{ mL}', 'unit']]) {
    assert.equal(checkAnswer(typed, '17.7', { form: 'reading:5' }), verdict, `${typed} against the reading 17.7`);
  }
  for (const sentence of [describeIncorrectFeedback('19', 'reading:5', '17.7'), describeFormFeedback('\\frac{195}{11}', 'reading:5', '17.7')]) {
    assert.ok(sentence && chem.replace(/\s+/g, ' ').includes(sentence), `the playbook quotes "${sentence}"`);
  }
  for (const retired of ['worked:0.08642', 'sig-figs:4 last-digit:1 worked:0.08642', 'sig-figs:4 tolerance:0.2%']) {
    assert.equal(parseForm(retired).valid, false, `${retired} is not a form`);
  }
  const silver = 'sig-figs:4 last-digit:1';
  for (const [typed, verdict] of [['0.08643', 'correct'], ['0.08644', 'correct'], ['0.08645', 'correct'],
    ['0.08642', 'incorrect'], ['0.08634', 'incorrect'], ['0.086443', 'form'], ['0.0864', 'form']]) {
    assert.equal(checkAnswer(typed, '0.08644', { form: silver }), verdict, `${typed} against 0.08644`);
  }
  assert.equal(describeIncorrectFeedback('0.08642', silver, '0.08644'), NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE);
  assert.equal(describeIncorrectFeedback('0.08634', silver, '0.08644'), '');
  // One figure short and a unit or two off: what a table of coarser masses gives.
  assert.equal(describeIncorrectFeedback('123.88', 'sig-figs:6 last-digit:1', '123.896'), NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE);
  assert.ok(!read('assets/js/components/math/fill-in.js').includes('own data give'), 'the component names one answer');
  // The data, the tool, the gate's two statuses, the register and its note are named as the code names them.
  for (const named of ['data/chemistry/elements.json', 'tools/verify/molar-mass.mjs', '`data-differs`', '`table-differs`', DATA_REGISTER,
    'data/chemistry/constants.json', 'tools/source/constants-table.mjs', 'tools/figures/periodic-table.mjs']) {
    assert.ok(chem.includes(named), `the playbook names ${named}`);
    if (/^(?:data|tools)\//.test(named)) assert.ok(exists(named), `${named} exists`);
  }
  // Writing the register is the parent's close-out step, so the command is
  // in the run recipe and not in the rules an author reads (November 26, 2026).
  assert.ok(read('docs/briefs/chemistry/run.md').includes('--write-register'), 'the run recipe names the command that writes the register');
  assert.ok(chem.replace(/\s+/g, ' ').includes(DATA_SOURCE_NOTE), 'the playbook quotes the Source note the gate looks for');
  assert.ok(measuredKeyProblem('0.674', 'sig-figs:3'), 'the lint refuses sig-figs without last-digit');
  assert.match(chem, /`sig-figs:1`\s+takes\s+`last-digit:0`/);
  assert.ok(measuredKeyProblem('5', 'sig-figs:1 last-digit:1'), 'the lint refuses an allowance on one figure');
  assert.match(chem, /The\s+key\s+is\s+one\s+number/);
  assert.ok(measuredKeyProblem('5371,3239', 'sig-figs:4 last-digit:0'), 'the lint refuses sig-figs on a list key');

  // A logarithm (chapter 14, November 30, 2026): every row of the playbook's
  // `decimal-places` table is the grader's, read here row by row — each
  // writing in the Typed cell against the row's own key ("X against Y") or
  // the table's, its verdict, and its sentence quoted or named.
  const logTable = /Against the pH `4\.74` under `(decimal-places:2 last-digit:0)`:\n\n((?:\|.*\n)+)/.exec(chem);
  assert.ok(logTable, 'the playbook carries the decimal-places worked table');
  const logForm = logTable[1];
  const named = { 'the near-miss sentence': NEAR_MISS_FEEDBACK, 'the sign sentence': WRONG_SIGN_FEEDBACK };
  const logRows = logTable[2].trim().split('\n').slice(2).map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()));
  assert.ok(logRows.length >= 7, 'the table keeps its seven rows');
  for (const [typedCell, verdict, feedback] of logRows) {
    const quoted = /"([^"]+)"/.exec(feedback)?.[1];
    const sentence = quoted ?? Object.entries(named).find(([words]) => feedback.startsWith(words))?.[1] ?? '';
    for (const part of typedCell.split(';').map((piece) => piece.trim())) {
      const writings = [...part.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
      const key = /\bagainst\b/.test(part) ? writings.pop() : '4.74';
      for (const typed of writings) {
        const input = typed.replace(/ M$/, 'M');
        assert.equal(checkAnswer(input, key, { form: logForm }), verdict, `${typed} against ${key} under ${logForm}`);
        if (verdict === 'form') assert.equal(describeFormFeedback(input, logForm, key), sentence, `the form sentence for ${typed}`);
        if (verdict === 'incorrect') assert.equal(describeIncorrectFeedback(input, logForm, key), sentence, `the sentence for ${typed}`);
      }
    }
  }
  assert.ok(measuredKeyProblem('4.7', 'decimal-places:2 last-digit:0'), 'the lint refuses a key not written to its places');
  assert.ok(measuredKeyProblem('4.7', 'decimal-places:1 last-digit:1'), 'the lint refuses an allowance on one place');
  assert.match(chem, /`decimal-places:1` takes `last-digit:0`/);
  assert.ok(measuredKeyProblem('4.74', 'decimal-places:2 last-digit:0 sig-figs:3'), 'the lint refuses both counts');
  assert.match(chem, /"Enter the pH\."/, 'the playbook gives the closing');

  // Formulas and equations: the playbook's table is the grader's behaviour.
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const flat = chem.replace(/\s+/g, ' ');
  assert.match(chem, /`answerForm="formula"`,\s+`answerForm="equation"`/);
  // Every row of the table is read (chapter 4 added four rows the first
  // version of this list did not): each typed response the table shows in
  // backticks is a `shown` below, graded against its key, and the row's own
  // Verdict cell must be the grader's. A `typed` differs from `shown` where
  // the table shows a piece of an equation (the complex ion) or prose names
  // the key ("the complete ionic equation"); `aside` marks a second context
  // the row's Feedback cell describes, whose verdict is not the row's.
  const H2O_NA = '2Na(s) + 2H₂O(l) ⟶ 2NaOH(aq) + H₂(g)';
  const OXYGEN = '2H₂O(l) ⟶ O₂(g) + 4H⁺(aq) + 4e⁻';
  const AMMINE = 'AgCl(s) + 2NH₃(aq) ⟶ [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq)';
  const ZINC_HBR = 'Zn(s) + 2HBr(aq) ⟶ ZnBr₂(aq) + H₂(g)';
  const ETHER = '4C(s, graphite) + 5H₂(g) + ½O₂(g) ⟶ C₂H₅OC₂H₅(l)';
  const SODA = '2Na(s) + C(s, graphite) + 3⁄2O₂(g) ⟶ Na₂CO₃(s)';
  const AMMONIA_BASE = 'NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)';
  const AMMONIA_BASE_ACCEPT = 'NH₃(aq) + H⁺(aq) ⇌ NH₄⁺(aq)|NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)|NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)';
  const cases = [
    { shown: 'Mn3(PO4)2', key: 'Mn₃(PO₄)₂', form: 'formula', status: 'correct' },
    { shown: 'Mn_3(PO_4)_2', key: 'Mn₃(PO₄)₂', form: 'formula', status: 'correct' },
    { shown: 'Mn₃(PO₄)₂', key: 'Mn₃(PO₄)₂', form: 'formula', status: 'correct' },
    { shown: 'Mn3P2O8', key: 'Mn₃(PO₄)₂', form: 'formula', status: 'form' },
    { shown: 'ClNa', key: 'NaCl', form: 'formula', status: 'form' },
    { shown: 'nacl', key: 'NaCl', form: 'formula', status: 'form' },
    { shown: 'NACL', key: 'NaCl', form: 'formula', status: 'form' },
    { shown: 'Co', key: 'CO', form: 'formula', status: 'incorrect' },
    ...['SO4^2-', 'SO42-', 'SO4-2', 'SO₄²⁻'].map((shown) => ({ shown, key: 'SO₄²⁻', form: 'formula', status: 'correct' })),
    { shown: 'SO4', key: 'SO₄²⁻', form: 'formula', status: 'incorrect' },
    { shown: 'Se', key: 'Se²⁻', form: 'formula', status: 'incorrect' },
    { shown: 'NH4', key: 'NH₄⁺', form: 'formula', status: 'incorrect' },
    // Chapter 7: the charge's size with no sign, and a charge with no symbol.
    ...[['O2', 'O²⁻'], ['O^2', 'O²⁻'], ['Al3', 'Al³⁺'], ['SO42', 'SO₄²⁻'], ['3-', 'P³⁻'], ['-3', 'P³⁻'], ['+2', 'Mg²⁺']].map(([shown, key]) => ({ shown, key, form: 'formula', status: 'incorrect' })),
    { shown: 'Na', key: '²³₁₁Na', form: 'formula', status: 'incorrect' },
    { shown: 'Cs+', key: '¹³³Cs⁺', form: 'formula', status: 'incorrect' },
    // A response that does not read as a nuclide, against a both-numbers key (21.1, December 11, 2026).
    ...['2311Na', '11', 'sodium-23'].map((shown) => ({ shown, key: '²³₁₁Na', form: 'formula', status: 'incorrect' })),
    ...['FeCl3.2H2O', 'FeCl3*2H2O', 'FeCl₃·2H₂O'].map((shown) => ({ shown, key: 'FeCl₃·2H₂O', form: 'formula', status: 'correct' })),
    { shown: '2Na + 2H2O -> 2NaOH + H2', key: H2O_NA, form: 'equation', status: 'correct' },
    { shown: '4Na + 4H2O -> 4NaOH + 2H2', key: H2O_NA, form: 'equation', status: 'form' },
    // Every count multiplied up, against a key in lowest terms (November 14, 2026).
    { shown: 'C2H2', key: 'CH', form: 'formula', status: 'incorrect' },
    { shown: 'Na2Cl2', key: 'NaCl', form: 'formula', status: 'incorrect' },
    // A state the learner typed that is not the key's (November 14, 2026).
    { shown: '2Na(s) + 2H2O(g) -> 2NaOH(aq) + H2(g)', key: H2O_NA, form: 'equation', status: 'form' },
    { shown: 'Na + H2O -> NaOH + H2', key: H2O_NA, form: 'equation', status: 'incorrect' },
    { shown: '8H+ + MnO4- + 5e- -> Mn2+ + 4H2O', key: '8H⁺(aq) + MnO₄⁻(aq) + 5e⁻ ⟶ Mn²⁺(aq) + 4H₂O(l)', form: 'equation', status: 'correct' },
    // November 12, 2026: the arrow, a formula divided through, electrons.
    { shown: '2Na + 2H2O <=> 2NaOH + H2', key: H2O_NA, form: 'equation', status: 'form' },
    { shown: '2Na + 2H2O <=> 2NaOH + H2', typed: '2Na + 2H2O ⇌ 2NaOH + H2', key: H2O_NA, form: 'equation', status: 'form' },
    { shown: '2Na + 2H2O <=> 2NaOH + H2', typed: 'N2 + 3H2 -> 2NH3', key: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', form: 'equation', status: 'form' },
    { shown: 'P4 + 5O2 -> 2P2O5', key: 'P₄(s) + 5O₂(g) ⟶ P₄O₁₀(s)', form: 'equation', status: 'form' },
    { shown: '4P + 5O2 -> P4O10', key: 'P₄(s) + 5O₂(g) ⟶ P₄O₁₀(s)', form: 'equation', status: 'form' },
    { shown: 'Cu -> Cu2+ + 2e', key: 'Cu(s) ⟶ Cu²⁺(aq) + 2e⁻', form: 'equation', status: 'incorrect' },
    { shown: 'Cu -> Cu2+', key: 'Cu(s) ⟶ Cu²⁺(aq) + 2e⁻', form: 'equation', status: 'incorrect' },
    // Chapter 4's rows.
    { shown: '6H2O -> O2 + 4H3O+ + 4e-', key: OXYGEN, form: 'equation', status: 'correct' },
    { shown: '2H2O -> O2 + 4H+ + 4e-', key: OXYGEN, form: 'equation', status: 'correct' },
    { shown: '2IO3- + 12H+ + 10e- -> I2 + 6H2O', key: '6H₂O(l) + 2IO₃⁻(aq) + 10e⁻ ⟶ I₂(s) + 12OH⁻(aq)', form: 'equation', status: 'form' },
    // "…and an acid key answered with OH⁻": the same verdict the other way round.
    { shown: '2IO3- + 12H+ + 10e- -> I2 + 6H2O', typed: '2IO3- + 6H2O + 10e- -> I2 + 12OH-', key: '2IO₃⁻(aq) + 12H⁺(aq) + 10e⁻ ⟶ I₂(s) + 6H₂O(l)', form: 'equation', status: 'form' },
    { shown: 'Pb2+ + SO4^2- -> PbSO4', key: 'Pb²⁺(aq) + 2NO₃⁻(aq) + 2Na⁺(aq) + SO₄²⁻(aq) ⟶ PbSO₄(s) + 2Na⁺(aq) + 2NO₃⁻(aq)', form: 'equation', status: 'incorrect' },
    // A molecular key written with ions (December 9, 2026).
    ...['Zn + 2H+ -> Zn2+ + H2', 'Zn + 2H+ + 2Br- -> Zn2+ + 2Br- + H2', 'Zn + 2HBr -> Zn2+ + 2Br- + H2'].map((shown) => ({ shown, key: ZINC_HBR, form: 'equation', status: 'form' })),
    ...['Zn + 2H+ + 2Cl- -> Zn2+ + 2Cl- + H2', 'Zn + 2HCl -> ZnCl2 + H2', '2Zn + 4H+ -> 2Zn2+ + 2H2'].map((shown) => ({ shown, key: ZINC_HBR, form: 'equation', status: 'incorrect' })),
    { shown: 'ZnCO3 + 2H+ -> Zn2+ + CO2 + H2O', key: 'ZnCO₃(s) + 2CH₃COOH(aq) ⟶ Zn(CH₃COO)₂(aq) + CO₂(g) + H₂O(l)', form: 'equation', status: 'incorrect', aside: true },
    { shown: 'Ag(NH3)2+', typed: 'AgCl + 2NH3 -> Ag(NH3)2+ + Cl-', key: AMMINE, form: 'equation', status: 'correct' },
    { shown: '[Ag(NH3)2]+', typed: 'AgCl + 2NH3 -> [Ag(NH3)2]+ + Cl-', key: AMMINE, form: 'equation', status: 'correct' },
    { shown: 'Ag(NH3)2+', key: '[Ag(NH₃)₂]⁺', form: 'formula', status: 'form', aside: true },
    // Chapter 19's coordination formulas (December 10, 2026): brackets left
    // out, the charge inside them, the complex ion alone, and an isomer.
    { shown: 'KAg(CN)2', key: 'K[Ag(CN)₂]', form: 'formula', status: 'form' },
    { shown: 'Zn(OH)4^2-', key: '[Zn(OH)₄]²⁻', form: 'formula', status: 'form' },
    { shown: '[Zn(OH)4^2-]', key: '[Zn(OH)₄]²⁻', form: 'formula', status: 'form' },
    { shown: '[Zn(OH)4^3-]', key: '[Zn(OH)₄]²⁻', form: 'formula', status: 'incorrect', aside: true },
    { shown: '[Co(H2O)6]^2+', key: '[Co(H₂O)₆]Cl₂', form: 'formula', status: 'form' },
    { shown: '[Cr(NH3)6][Co(CN)6]', key: '[Co(NH₃)₆][Cr(CN)₆]', form: 'formula', status: 'incorrect' },
    { shown: '[Co(NH3)5Cl]Br', key: '[Co(NH₃)₅Br]Cl', form: 'formula', status: 'incorrect' },
    { shown: '[PtCl2(NH3)2]', key: '[Pt(NH₃)₂Cl₂]', form: 'formula', status: 'form', aside: true },
    // A ligand's abbreviation (December 10, 2026): read inside a complex.
    { shown: '[Co(en)3]^3+', key: '[Co(en)₃]³⁺', form: 'formula', status: 'correct' },
    { shown: '[Pt(en)2Cl2]Cl2', key: '[Pt(en)₂Cl₂]Cl₂', form: 'formula', status: 'correct' },
    { shown: '[Co(C2H8N2)3]^3+', key: '[Co(en)₃]³⁺', form: 'formula', status: 'form' },
    { shown: '[Co(En)3]^3+', key: '[Co(en)₃]³⁺', form: 'formula', status: 'form', aside: true },
    { shown: 'Co(en)3^3+', key: '[Co(en)₃]³⁺', form: 'formula', status: 'form', aside: true },
    // Chapter 5: a fractional coefficient, the doubled equation, and (s, graphite) (November 14, 2026).
    { shown: '4C + 5H2 + 1/2O2 -> C2H5OC2H5', key: ETHER, form: 'equation', status: 'correct' },
    { shown: '4C + 5H2 + 0.5O2 -> C2H5OC2H5', key: ETHER, form: 'equation', status: 'correct' },
    { shown: '2Na + C + 3/2O2 -> Na2CO3', key: SODA, form: 'equation', status: 'correct' },
    { shown: '2Na + C + 1.5O2 -> Na2CO3', key: SODA, form: 'equation', status: 'correct' },
    { shown: '8C + 10H2 + O2 -> 2C2H5OC2H5', key: ETHER, form: 'equation', status: 'form' },
    { shown: '4Na + 2C + 3O2 -> 2Na2CO3', key: SODA, form: 'equation', status: 'form' },
    { shown: '2Na(s) + C(s) + 3/2O2(g) -> Na2CO3(s)', key: SODA, form: 'equation', status: 'correct' },
    { shown: '2Na(s) + C(s, diamond) + 3/2O2(g) -> Na2CO3(s)', key: SODA, form: 'equation', status: 'form' },
    // The grader audit, November 24, 2026 (G2, G7, G8).
    { shown: 'Al13+', key: 'Al³⁺', form: 'formula', status: 'incorrect' },
    { shown: 'C14-', key: 'C⁴⁻', form: 'formula', status: 'incorrect' },
    { shown: 'Na11+', key: 'Na⁺', form: 'formula', status: 'incorrect' },
    { shown: '(3/2)O2', typed: '2Na + C + (3/2)O2 -> Na2CO3', key: SODA, form: 'equation', status: 'correct' },
    { shown: '1 1/2 O2', typed: '2Na + C + 1 1/2 O2 -> Na2CO3', key: SODA, form: 'equation', status: 'correct' },
    { shown: 'C(graphite)', typed: '2Na(s) + C(graphite) + 3/2O2(g) -> Na2CO3(s)', key: SODA, form: 'equation', status: 'correct' },
    { shown: 'Fe^(3+)', typed: 'Fe(NO3)3 -> Fe^(3+) + 3NO3^(-)', key: 'Fe(NO₃)₃(s) ⟶ Fe³⁺(aq) + 3NO₃⁻(aq)', form: 'equation', status: 'correct' },
    { shown: 'NO3^(-)', typed: 'Fe(NO3)3 => Fe^3+ + 3NO3^(-)', key: 'Fe(NO₃)₃(s) ⟶ Fe³⁺(aq) + 3NO₃⁻(aq)', form: 'equation', status: 'correct' },
    { shown: '4C + 5H2 + 1/2O2 -> (C2H5)2O', key: ETHER, form: 'equation', status: 'form' },
    { shown: '… -> CH3CH2OCH2CH3', typed: '4C + 5H2 + 1/2O2 -> CH3CH2OCH2CH3', key: ETHER, form: 'equation', status: 'form' },
    // Chapter 14 (November 30, 2026): a key that is the exchange of H⁺ and
    // H₃O⁺ itself, and an equation's `accept` (the other arrow, the water form).
    ...['H+ -> H+', 'H3O+ -> H3O+', 'H3O+ -> H2O + H+'].map((shown) => ({ shown, key: 'H₂O(l) + H⁺(aq) ⟶ H₃O⁺(aq)', form: 'equation', status: 'incorrect' })),
    ...['NH3 + H+ <=> NH4+', 'NH3 + H2O -> NH4+ + OH-', 'NH3 + H3O+ -> NH4+ + H2O'].map((shown) => ({ shown, key: AMMONIA_BASE, accept: AMMONIA_BASE_ACCEPT, form: 'equation', status: 'correct' })),
    { shown: 'NH3 + H+ <=> NH4+', typed: 'NH3 + HCl -> NH4+ + Cl-', key: AMMONIA_BASE, accept: AMMONIA_BASE_ACCEPT, form: 'equation', status: 'incorrect', aside: true },
    // The outside review's shapes (December 24, 2026): a charge in parentheses,
    // a structure typed for a molecular formula, plus signs without spaces.
    { shown: 'Tc(2+)', key: 'Tc²⁺', form: 'formula', status: 'correct' },
    { shown: '57Co(3+)', key: '⁵⁷Co³⁺', form: 'formula', status: 'correct' },
    { shown: '127I(-)', key: '¹²⁷I⁻', form: 'formula', status: 'correct' },
    { shown: 'CH3CH2CH=CHCH3', key: 'C₅H₁₀', form: 'formula', status: 'form' },
    { shown: 'HOO-', key: 'HO₂⁻', form: 'formula', status: 'form' },
    { shown: 'H2NNH2', key: 'H₄N₂', form: 'formula', status: 'form' },
    { shown: '3Cd(s)+2Al^3+(aq)->3Cd^2+(aq)+2Al(s)', key: '3Cd(s) + 2Al³⁺(aq) ⟶ 3Cd²⁺(aq) + 2Al(s)', form: 'equation', status: 'correct' },
  ];
  // The table, row by row: the backticked responses of its Typed cell (not
  // "for `NaCl`", which names a key, nor `=` or `→`, which name an arrow).
  const tableStart = chem.indexOf('| Typed | Against | Verdict | Feedback |');
  assert.ok(tableStart > 0, 'the Formulas and equations table is found');
  const after = chem.slice(tableStart).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 16, `the table's rows are read (${rows.length})`);
  let shownRead = 0;
  for (const row of rows) {
    const [typedCell, , verdictCell] = row.split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim());
    const shownHere = [...typedCell.matchAll(/(?<!for )`([^`]+)`/g)].map((m) => m[1]).filter((s) => /[A-Za-z]/.test(s) || /^[+\-−]?\d+[+\-−]?$/.test(s));
    assert.ok(shownHere.length, `a table row shows a typed response: ${row.slice(0, 60)}`);
    for (const shown of shownHere) {
      const mine = cases.filter((c) => c.shown === shown);
      assert.ok(mine.length, `the table's typed \`${shown}\` is read against the grader here — add it to this list`);
      for (const c of mine.filter((c) => !c.aside)) {
        assert.equal(c.status, verdictCell, `the table's verdict for \`${shown}\` is the one tested`);
      }
      shownRead += 1;
    }
  }
  assert.ok(shownRead >= 30, `the table's typed responses are read (${shownRead})`);
  for (const { shown, typed = shown, key, accept = '', form, status } of cases) {
    assert.equal(chemKeyProblem(key, form, accept), null, `${key} with its accept is a sound key`);
    const verdict = checkChem(typed, key, { accept, form });
    assert.equal(verdict.status, status, `${typed} against ${key}`);
    assert.ok(flat.includes(`\`${shown}\``), `the playbook's table shows ${shown}`);
    if (verdict.message) assert.ok(flat.includes(verdict.message.slice(0, 40)), `the playbook quotes the feedback for ${typed}`);
  }
  assert.ok(chemKeyProblem('SO42-', 'formula'), 'the lint refuses a key that reads two ways');
  assert.ok(chemKeyProblem('Na + H₂O ⟶ NaOH + H₂', 'equation'), 'the lint refuses an unbalanced equation key');
  assert.match(chem, /An\s+equation\s+key\s+balances,\s+in\s+atoms\s+and\s+in\s+charge,\s+in\s+lowest\s+terms/);

  // Figures and Knowledge Checks.
  assert.match(chem, /every\s+image\s+ships\s+as\s+the\s+source's\s+raster\s+through\s+`mediafigure`/);
  assert.match(chem, /set\s+`kind`\s+on\s+every\s+figure/);
  // The decisions stay here; the rules and the table of blocks are the
  // book's own edition (pinned in the test of that name below).
  assert.match(chem, /##\s+Knowledge\s+checks\n\nThe\s+rules\s+are\s+`docs\/knowledge-check-playbook-chemistry\.md`/);
  assert.match(chem, /\*\*One\s+check\s+per\s+block\s+of\s+chapters,\s+seven\s+pages\*\*/);
});

// ---- answerForm token parity, in both directions ---------------------------

test('the math playbook documents every answerForm token', () => {
  // Derived from the predicates rather than re-listed here: the token list used
  // to be copied into the playbook by hand, so adding a predicate could leave
  // the playbook silently behind. Iterating the export makes a new token fail
  // here until it is documented. The whole answerForm table lives in the math
  // subject playbook, not the subject-neutral core.
  const math = read('docs/subjects/math.md');
  for (const token of ANSWER_FORM_TOKENS) {
    assert.match(math, new RegExp(`\`${token.replace(/[<>]/g, '\\$&')}\``),
      `the math playbook documents the ${token} answerForm token`);
  }
});

test('the fillin shortcode accepts exactly the exported answerForm tokens', () => {
  // The Hugo shortcode validates `answerForm` against its own hardcoded copy of
  // the list and `errorf`s on anything else. That copy cannot be derived from
  // JavaScript at template time, so assert the parity here — otherwise a new
  // token passes every test and then fails the production build the first time
  // content uses it.
  //
  // Both directions matter, and only one used to be covered. A token added to
  // the template alone is invisible to the grader: the shortcode accepts it,
  // the build passes, and `answerForm="…"` silently grades nothing. So parse
  // the template's own slice and assert set equality rather than containment.
  const fillinShortcode = read('layouts/shortcodes/fillin.html');
  const sliceLine = fillinShortcode.match(/\$formTokens\s+:=\s+slice\s+([^\n]*?)-?\}\}/);
  assert.ok(sliceLine, 'layouts/shortcodes/fillin.html must define $formTokens with a literal slice');
  const templateTokens = new Set([...sliceLine[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]));

  // The parameterized families are the tokens the template cannot list
  // literally: each is matched by its own `findRE` a few lines below.
  const exported = new Set(ANSWER_FORM_TOKENS);
  assert.ok(exported.delete('denominator:<n>'), 'ANSWER_FORM_TOKENS still exports the denominator family');
  assert.match(fillinShortcode, /findRE\s+`\^denominator:\\d\+\$`/,
    'the shortcode still matches the denominator:<n> family with findRE');
  assert.ok(exported.delete('solved:<variable>'), 'ANSWER_FORM_TOKENS still exports the solved family');
  assert.match(fillinShortcode, /findRE\s+`\^solved:\[a-zA-Z\]\$`/,
    'the shortcode still matches the solved:<variable> family with findRE');
  // The measured-quantity pair (November 9, 2026): the grader reads one to
  // nine figures and an allowance of zero to two units of the last one, and
  // the template must refuse exactly what the grader would call unknown.
  assert.ok(exported.delete('sig-figs:<n>'), 'ANSWER_FORM_TOKENS still exports the sig-figs family');
  assert.match(fillinShortcode, /findRE\s+`\^sig-figs:\[1-9\]\$`/,
    'the shortcode still matches the sig-figs:<n> family with findRE');
  // A logarithm's count (November 30, 2026): one to six decimal places.
  assert.ok(exported.delete('decimal-places:<n>'), 'ANSWER_FORM_TOKENS exports the decimal-places family');
  assert.match(fillinShortcode, /findRE\s+`\^decimal-places:\[1-6\]\$`/,
    'the shortcode matches the decimal-places:<n> family with findRE');
  for (const [token, valid] of [['decimal-places:1', true], ['decimal-places:6', true], ['decimal-places:0', false], ['decimal-places:7', false]]) {
    assert.equal(parseAnswerForm(token).valid, valid, `the grader ${valid ? 'reads' : 'refuses'} ${token}, as the template does`);
  }
  assert.ok(exported.delete('last-digit:<k>'), 'ANSWER_FORM_TOKENS still exports the last-digit family');
  assert.match(fillinShortcode, /findRE\s+`\^last-digit:\[0-2\]\$`/,
    'the shortcode still matches the last-digit:<k> family with findRE');
  // A graph reading (November 17, 2026): the axis's division, a positive decimal.
  assert.ok(exported.delete('reading:<division>'), 'ANSWER_FORM_TOKENS still exports the reading family');
  assert.ok(fillinShortcode.includes('findRE `^reading:(\\d+(\\.\\d+)?|\\.\\d+)$`'),
    'the shortcode still matches the reading:<division> family with findRE');
  for (const [token, valid] of [['reading:5', true], ['reading:0.02', true], ['reading:', false], ['reading:5%', false]]) {
    assert.equal(parseAnswerForm(token).valid, valid, `the grader ${valid ? 'reads' : 'refuses'} ${token}, as the template does`);
  }
  // Two retired families (November 12 and 13, 2026): the percent band and
  // the second "worked" value. Neither is exported, and the template names neither.
  assert.ok(!exported.has('worked:<value>'), 'ANSWER_FORM_TOKENS no longer exports the worked family');
  assert.ok(!fillinShortcode.includes('worked'), 'the retired second value is gone from the template');
  assert.ok(!fillinShortcode.includes('tolerance'), 'the retired percent band is gone from the template');
  for (const [token, valid] of [['sig-figs:3', true], ['sig-figs:0', false], ['sig-figs:10', false],
    ['last-digit:0', true], ['last-digit:2', true], ['last-digit:3', false],
    ['worked:0.08642', false], ['worked:5.336\\times10^{22}', false], ['worked:', false], ['worked:abc', false],
    ['tolerance:0.05%', false]]) {
    assert.equal(parseAnswerForm(token).valid, valid, `the grader ${valid ? 'reads' : 'refuses'} ${token}, as the template does`);
  }

  assert.deepEqual(
    [...templateTokens].sort(),
    [...exported].sort(),
    'layouts/shortcodes/fillin.html $formTokens must equal ANSWER_FORM_TOKENS (minus the denominator family)',
  );
});

// ---- command parity --------------------------------------------------------

/**
 * npm scripts that no document names, by design. Each is an internal step of a
 * documented aggregate, so documenting it separately would invite someone to
 * run half a pipeline:
 *   build:hugo, search:index  — the two halves of `npm run build`
 *   check:routes, check:links, check:search, audit:build — the four gates
 *                              `npm run check:build` composes, in order
 *   verify:content            — a step of `npm test`
 *   preview                   — a local convenience (build + Pagefind's own
 *                              server); `npm run serve` is the documented one
 * Anything else must be documented: an undocumented top-level command is one an
 * agent never runs.
 */
const UNDOCUMENTED_BY_DESIGN = new Set([
  'build:hugo',
  'search:index',
  'check:routes',
  'check:links',
  'check:search',
  'audit:build',
  'verify:content',
  'preview',
]);

// A history file is a dated narrative and names the command of its day. A
// command renamed since is listed here with its successor, and is refused
// everywhere an agent is told what to run now.
const RENAMED_SCRIPTS = { 'corpus:budget': 'corpus:words' };

test('every npm command named in the docs exists in package.json', () => {
  const scripts = packageJson.scripts;
  for (const [was, now] of Object.entries(RENAMED_SCRIPTS)) {
    assert.ok(!Object.hasOwn(scripts, was) && Object.hasOwn(scripts, now), `\`${was}\` was renamed \`${now}\``);
  }
  for (const path of PROSE_DOCS) {
    const text = read(path);
    for (const match of text.matchAll(/npm run ([a-z0-9:-]+)/g)) {
      if (path.startsWith('docs/history/') && Object.hasOwn(RENAMED_SCRIPTS, match[1])) continue;
      assert.ok(
        Object.hasOwn(scripts, match[1]),
        `${path} tells the reader to run \`npm run ${match[1]}\`, which package.json does not define${RENAMED_SCRIPTS[match[1]] ? ` (it is \`npm run ${RENAMED_SCRIPTS[match[1]]}\` now)` : ''}`,
      );
    }
    if (/\bnpm test\b/.test(text)) {
      assert.ok(Object.hasOwn(scripts, 'test'), `${path} names \`npm test\``);
    }
  }
});

/**
 * The commands a document prints in a code span whose line breaks inside a
 * quoted argument. Pasted as printed, such a command is another command:
 * the Calculus recipe's `grep -c '{{< *fillin\|{{< *multiplechoice' <page>`,
 * re-wrapped after `'{{<` (December 29, 2026), counted every shortcode line
 * of a page, 56 for 26, in the check that no graded item is dropped before a
 * solve. A break between two arguments is read as a space and is not held.
 *
 * Read: every code span outside a fenced block, whose first word is a
 * command's. A quote opens only after a space, `=`, or `(`, so an apostrophe
 * in a placeholder ("<the session's folder>") opens nothing.
 */
const COMMAND_WORD = /^(?:node|npm|npx|grep|python3|git|sed|awk|tar|hugo|PLAYWRIGHT_SKIP_BUILD=1)\s/;
function commandsBrokenInAQuote(text) {
  const lines = [];
  let fence = null;
  for (const line of text.split('\n')) {
    const mark = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence === null && mark) { fence = mark[1][0]; lines.push(''); continue; }
    if (fence !== null) { if (mark && mark[1][0] === fence) fence = null; lines.push(''); continue; }
    lines.push(line);
  }
  const hits = [];
  let lineOfParagraph = 1;
  for (const paragraph of lines.join('\n').split(/(\n[ \t]*\n)/)) {
    const ticks = [...paragraph.matchAll(/`+/g)];
    for (let i = 0; i + 1 < ticks.length;) {
      let j = i + 1;
      while (j < ticks.length && ticks[j][0].length !== ticks[i][0].length) j += 1;
      if (j >= ticks.length) break;
      const span = paragraph.slice(ticks[i].index + ticks[i][0].length, ticks[j].index);
      if (span.includes('\n') && COMMAND_WORD.test(`${span.replace(/\s+/g, ' ').trim()} `)) {
        let quote = null;
        for (let at = 0; at < span.length; at += 1) {
          const ch = span[at];
          if (quote === null && (ch === "'" || ch === '"') && (at === 0 || /[\s=(]/.test(span[at - 1]))) quote = ch;
          else if (quote !== null && ch === quote) quote = null;
          else if (ch === '\n' && quote !== null) {
            hits.push({ line: lineOfParagraph + paragraph.slice(0, ticks[i].index).split('\n').length - 1, command: span.replace(/\s+/g, ' ').trim() });
            break;
          }
        }
      }
      i = j + 1;
    }
    lineOfParagraph += paragraph.split('\n').length - 1;
  }
  return hits;
}

test('no command in a code span breaks its line inside a quoted argument', () => {
  const broken = "the page, which `grep -c '{{<\n*fillin\\|{{< *multiplechoice' <page>` counts";
  assert.equal(commandsBrokenInAQuote(broken).length, 1, 'the Calculus recipe\'s re-wrapped grep is read as broken');
  assert.deepEqual(commandsBrokenInAQuote(broken.replace('\n', ' ')), [], 'and its one-line form is not');
  assert.deepEqual(commandsBrokenInAQuote("run `npm run reader:measure -- <the session's folder>\n--reading $SP/reading` then"), [], 'an apostrophe in a placeholder opens no quote');
  assert.deepEqual(commandsBrokenInAQuote("```sh\ngrep -c 'a\nb' file\n```\n"), [], 'a fenced block is not a re-wrapped paragraph');
  for (const path of PROSE_DOCS) {
    if (path.startsWith('docs/history/') || path.startsWith('docs/archive/')) continue;
    for (const hit of commandsBrokenInAQuote(read(path))) {
      assert.fail(`${path}:${hit.line} prints \`${hit.command}\` with a line break inside a quoted argument: pasted as printed it is another command; put the command on one line`);
    }
  }
});

test('every npm script is documented or allowlisted as internal', () => {
  const documented = new Set();
  for (const path of PROSE_DOCS) {
    const text = read(path);
    for (const match of text.matchAll(/npm run ([a-z0-9:-]+)/g)) documented.add(match[1]);
    if (/\bnpm test\b/.test(text)) documented.add('test');
  }
  const undocumented = Object.keys(packageJson.scripts)
    .filter((name) => !documented.has(name) && !UNDOCUMENTED_BY_DESIGN.has(name))
    .sort();
  assert.deepEqual(
    undocumented,
    [],
    'these npm scripts are named nowhere in AGENTS.md, README.md, CLAUDE.md, or docs/ — document them, or add them to UNDOCUMENTED_BY_DESIGN with the reason',
  );
  // Keep the allowlist honest in the other direction too: an entry for a script
  // that no longer exists, or one that has since been documented, is dead.
  for (const name of UNDOCUMENTED_BY_DESIGN) {
    assert.ok(
      Object.hasOwn(packageJson.scripts, name),
      `UNDOCUMENTED_BY_DESIGN lists ${name}, which package.json no longer defines`,
    );
    assert.ok(
      !documented.has(name),
      `${name} is now documented — remove it from UNDOCUMENTED_BY_DESIGN`,
    );
  }
});

// ---- version parity --------------------------------------------------------

/**
 * One version, stated in many places. Each entry names a file and the pattern
 * that captures the version *in that file's own words*, so a reworded sentence
 * fails loudly rather than quietly stopping being checked. The first entry of
 * each group is the authority; every later entry must equal it.
 */
const VERSION_CLAIMS = [
  ['Hugo', [
    ['hugo.toml', /\[module\.hugoVersion\][\s\S]*?min = "(\d+(?:\.\d+)*)"/],
    ['hugo.toml', /\[module\.hugoVersion\][\s\S]*?max = "(\d+(?:\.\d+)*)"/],
    ['hugo.toml', /# Pinned Hugo: extended v(\d+(?:\.\d+)*)\./],
    ['hugo.toml', /for Hugo (\d+(?:\.\d+)*)/],
    ['tools/build/toolchain.test.mjs', /const expectedHugo = '(\d+(?:\.\d+)*)'/],
    ['.github/workflows/ci.yml', /HUGO_VERSION: "(\d+(?:\.\d+)*)"/],
    ['AGENTS.md', /Hugo extended (\d+(?:\.\d+)*)/],
    ['README.md', /Hugo extended (\d+(?:\.\d+)*)/],
    ['docs/architecture.md', /Hugo extended (\d+(?:\.\d+)*)/],
    ['package.json', /embedded in Hugo (\d+(?:\.\d+)*)/],
  ]],
  ['KaTeX', [
    ['package.json', /"katex": "(\d+(?:\.\d+)*)"/],
    ['package.json', /KaTeX (\d+(?:\.\d+)*) matches/],
    ['hugo.toml', /v(\d+(?:\.\d+)*) for Hugo/],
    ['AGENTS.md', /KaTeX (\d+(?:\.\d+)*) CSS/],
    ['docs/architecture.md', /KaTeX (\d+(?:\.\d+)*) assets/],
    ['README.md', /KaTeX (\d+(?:\.\d+)*), MathLive/],
  ]],
  ['MathLive', [
    ['package.json', /"mathlive": "(\d+(?:\.\d+)*)"/],
    ['package.json', /MathLive (\d+(?:\.\d+)*) and/],
    ['docs/architecture.md', /MathLive (\d+(?:\.\d+)*) and/],
    ['README.md', /MathLive (\d+(?:\.\d+)*), and/],
  ]],
  ['compute-engine', [
    ['package.json', /"@cortex-js\/compute-engine": "(\d+(?:\.\d+)*)"/],
    ['package.json', /compute-engine (\d+(?:\.\d+)*) are pinned/],
    ['docs/architecture.md', /compute-engine` (\d+(?:\.\d+)*) are excluded/],
    ['docs/architecture.md', /Measured against the pinned\s+(\d+(?:\.\d+)*) the engine/],
    ['README.md', /compute-engine (\d+(?:\.\d+)*)\./],
  ]],
  ['Pagefind', [
    ['package.json', /"pagefind": "(\d+(?:\.\d+)*)"/],
    ['docs/architecture.md', /Pagefind (\d+(?:\.\d+)*) builds one global index/],
  ]],
  ['Node', [
    ['package.json', /"node": ">=(\d+)"/],
    ['README.md', /Node\.js (\d+)/],
    ['.github/workflows/ci.yml', /node-version: (\d+)/],
  ]],
  ['Hextra', [
    ['themes/hextra/VENDORED.md', /\*\*Version:\*\* (\d+(?:\.\d+)*)/],
    ['hugo.toml', /Hextra v(\d+(?:\.\d+)*)/],
    ['AGENTS.md', /Hextra (\d+(?:\.\d+)*)/],
    ['docs/architecture.md', /Hextra (\d+(?:\.\d+)*)/],
  ]],
];

for (const [name, sites] of VERSION_CLAIMS) {
  test(`the pinned ${name} version is stated identically everywhere`, () => {
    const [authorityPath, authorityPattern] = sites[0];
    const expected = capture(authorityPath, authorityPattern, `the pinned ${name} version`);
    for (const [path, pattern] of sites.slice(1)) {
      assert.equal(
        capture(path, pattern, `the pinned ${name} version`),
        expected,
        `${path} states a different ${name} version than ${authorityPath} (${expected})`,
      );
    }
  });
}

test('the CI workflow uses the pinned Node version in every job', () => {
  // `node-version:` appears once per job; the loop above only checks the first.
  const ci = read('.github/workflows/ci.yml');
  const expected = capture('package.json', /"node":\s+">=(\d+)"/, 'the supported Node major');
  const versions = [...ci.matchAll(/node-version: (\d+)/g)].map((m) => m[1]);
  assert.ok(versions.length >= 2, '.github/workflows/ci.yml must set up Node in both the verify and deploy jobs');
  for (const version of versions) assert.equal(version, expected);
});

test('the vendored theme records what it is and how it may be changed', () => {
  // Upstream Hextra ships no version marker inside the theme tree, so the two
  // prose claims (AGENTS.md, hugo.toml) had nothing to be checked against. This
  // file is that marker; the version parity group above asserts the three agree.
  assert.ok(exists('themes/hextra/VENDORED.md'), 'the vendored theme must record its provenance');
  const vendored = read('themes/hextra/VENDORED.md');
  assert.match(vendored, /\*\*Upstream:\*\*\s+https:\/\/github\.com\/imfing\/hextra/);
  assert.match(vendored, /\*\*Upstream\s+commit\/tag:\*\*/);
  assert.match(vendored, /##\s+The\s+vendoring\s+rule/);
  // The 0.12 minor line is verifiable from the vendored tree even though the
  // patch level is not; keep that evidence present rather than re-deriving it.
  assert.ok(
    exists('themes/hextra/docs/content/blog/v0.12.md'),
    'VENDORED.md cites the upstream v0.12 release post as the evidence for the minor line',
  );
});

// ---- completion wording ------------------------------------------------------

test("a complete book's cover and shelf no longer say it is being written", () => {
  // The status WORD is pinned in six places (life-sciences "Where the files
  // go"), but the reader-visible prose was not: Anatomy and Physiology's
  // cover kept its "This book is being written" callout and the shelf card
  // its "Being written; chapters appear as they are finished" for a day
  // after the lock said complete (November 2, 2026). The cover of a complete
  // book carries no such callout, no "Planned contents" list, and no
  // `authoring_status`; a shelf whose every book is complete says nothing
  // is being written.
  const sourceMap = JSON.parse(read('data/openstax/source-map.json'));
  const books = Object.values(sourceMap.books).filter((book) => book.contentPath);
  const shelves = new Map();
  for (const book of books) {
    const shelf = book.contentPath.replace(/\/[^/]+$/, '');
    shelves.set(shelf, (shelves.get(shelf) ?? true) && book.authoringStatus === 'complete');
    if (book.authoringStatus !== 'complete') continue;
    const cover = read(`${book.contentPath}/_index.md`);
    assert.doesNotMatch(cover, /being\s+written|Planned\s+contents|as\s+they\s+are\s+finished/i, `${book.contentPath}/_index.md still reads as a book in progress`);
    assert.doesNotMatch(cover, /^authoring_status:/m, `${book.contentPath}/_index.md declares authoring_status although the book is complete`);
  }
  for (const [shelf, allComplete] of shelves) {
    if (!allComplete || !exists(`${shelf}/_index.md`)) continue;
    assert.doesNotMatch(read(`${shelf}/_index.md`), /being\s+written/i, `${shelf}/_index.md says a book is being written, but every book on the shelf is complete`);
  }
});

// ---- count parity ----------------------------------------------------------

test('no document restates a live section count the map already prints', () => {
  // Counts that move every chapter run were restated in several docs and
  // pinned here, so each close-out edited prose to keep a test green.
  // `npm run source:verify` prints every book's count from the committed map;
  // the docs point there instead. Guard the regrowth: no hand-written doc
  // states the corpus mapped total or an in-progress book's partial count.
  const sourceMap = JSON.parse(read('data/openstax/source-map.json'));
  const inProgress = Object.values(sourceMap.books).filter((book) => book.authoringStatus !== 'complete');
  for (const path of PROSE_DOCS.filter((doc) => !doc.startsWith('docs/history/'))) {
    const text = read(path);
    assert.doesNotMatch(text, new RegExp(`connects all ${sourceMap.sections.length}\\b`), `${path} restates the mapped-section total`);
    for (const book of inProgress) {
      assert.doesNotMatch(text, new RegExp(`\\b${book.mappedSections}/${book.upstreamSections} sections`), `${path} restates an in-progress book's partial count`);
    }
  }
});

test('no document reopens the finished Practice retrofit as a warning', () => {
  // The retrofit finished on August 9, 2026: the lint rule is an error, the
  // published backlog count is deleted, and `npm run lint` no longer takes
  // `--check-docs`. A doc that still describes a non-blocking Practice rule
  // would send the next author looking for a worklist that does not exist.
  for (const path of ['AGENTS.md', 'docs/authoring-playbook.md']) {
    const text = readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
    assert.doesNotMatch(
      text,
      /sections still missing a `## Practice` block|one warning category|retrofit pending/,
      `${path} still publishes the Practice retrofit as an open worklist`,
    );
  }
});

// ---- prohibitions ----------------------------------------------------------

test('the forbidden Playwright install appears only in the AGENTS.md prohibition', () => {
  // `npx playwright install` hangs on this machine and undoes the local fix;
  // both entry points drive the installed Chrome through the stdio shim. A doc
  // that prints the command is a trap, so the string is allowed to exist in
  // exactly one place: the §Browsers section that forbids it.
  const FORBIDDEN = /npx playwright install/;
  for (const path of PROSE_DOCS) {
    if (path === 'AGENTS.md') continue;
    assert.doesNotMatch(
      read(path),
      FORBIDDEN,
      `${path} names \`npx playwright install\` — AGENTS.md §Browsers forbids it; the suites drive the installed Chrome`,
    );
  }
  const agents = read('AGENTS.md');
  const browsersAt = agents.indexOf('## Browsers');
  assert.ok(browsersAt > 0, 'AGENTS.md must keep its §Browsers section');
  assert.doesNotMatch(
    agents.slice(0, browsersAt),
    FORBIDDEN,
    'AGENTS.md may name `npx playwright install` only inside §Browsers, where it is forbidden',
  );
  assert.match(agents.slice(browsersAt), /never\s+run\s+`npx\s+playwright\s+install`/);
  // And the config the prohibition rests on has to still be true.
  assert.match(read('playwright.config.mjs'), /chrome-stdio-shim\.sh/);
});

test('Chrome launches only through the stdio shim, and the shim detaches both streams', () => {
  // Real Google Chrome spawns crashpad/updater daemons that inherit its
  // stdout/stderr and can outlive it; Playwright finishes closing a browser
  // only when both streams hit EOF, so an inherited pipe hangs `npm run ci`
  // after the last test passes. The shim launches Chrome with both streams on
  // /dev/null so no daemon can ever hold Playwright's pipes. This test pins
  // that mechanism: every launch entry point goes through the shim, and every
  // exec line inside the shim carries the redirect.
  assert.match(
    read('playwright.config.mjs'),
    /executablePath: chromeShim/,
    'playwright.config.mjs must launch Chrome through the stdio shim',
  );
  assert.match(
    read('tools/build/screenshot-page.mjs'),
    /executablePath: chromeShim/,
    'tools/build/screenshot-page.mjs must launch Chrome through the stdio shim',
  );
  assert.match(
    read('tools/build/screenshot-tiles.mjs'),
    /executablePath: chromeShim/,
    'tools/build/screenshot-tiles.mjs must launch Chrome through the stdio shim',
  );
  const shim = read('tools/build/chrome-stdio-shim.sh');
  const execLines = shim.split('\n').filter((line) => /^\s*exec /.test(line));
  assert.ok(execLines.length >= 3, 'the shim should exec the override, app-bundle, and PATH candidates');
  for (const line of execLines) {
    assert.match(
      line,
      /"\$@" >\/dev\/null 2>&1$/,
      `every shim exec must detach stdout and stderr: ${line.trim()}`,
    );
  }
  // A shim that lost its execute bit fails every browser launch with a
  // spawn EACCES that reads nothing like "chmod the shim"; catch it here.
  const mode = statSync(new URL('tools/build/chrome-stdio-shim.sh', repositoryRoot)).mode;
  assert.ok(mode & 0o111, 'tools/build/chrome-stdio-shim.sh must be executable');
  // The CI workflow's comment once described a `channel: 'chrome'` launch the
  // config no longer used — a reader porting that claim would detach the shim
  // and bring the post-suite hang back. Pin the comment to the mechanism.
  const ciWorkflow = read('.github/workflows/ci.yml');
  assert.match(
    ciWorkflow,
    /chrome-stdio-shim\.sh/,
    '.github/workflows/ci.yml should describe the shim launch',
  );
  assert.doesNotMatch(
    ciWorkflow,
    /channel: 'chrome'/,
    "ci.yml must not claim a channel: 'chrome' launch — Chrome launches through the shim's executablePath",
  );
});

test('the README no longer instructs a browser install', () => {
  const readme = read('README.md');
  assert.doesNotMatch(readme, /playwright\s+install/);
  assert.match(readme, /No\s+browser\s+install\s+step\s+is\s+needed/);
});

// The formula field prints one typing guide under every formula and equation
// item, the grader prints an example when a response does not read as a
// formula, and the solver's brief shows the solver how to type one. An
// example that is some item's key answers that item: the guide's first
// example, Mn3(PO4)2, was the key of a Check Your Learning item of Chemistry
// 2.7, and the brief's FeCl3.2H2O the key of the item beside it (found by the
// rendered-page reading). Every example is graded against every formula and
// equation key in the content.
test('no typing example shown beside a formula field is an item\'s key', async () => {
  const { checkChem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const quoted = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
  const component = read('assets/js/components/text/text-in.js');
  const guide = /const GUIDE = \{([\s\S]*?)\n\};/.exec(component)[1];
  const grader = read('assets/js/lib/text/check-chem.mjs');
  const solve = /A `textin`:\*\*([\s\S]*?)\n- /.exec(read('docs/briefs/chemistry/solve.md'))[1];
  const examples = [
    // An example ends at its comma, or at the period that closes it — the
    // guide's last word or, since the equation guide gained a sentence on
    // state symbols (November 14, 2026), the end of its first sentence.
    // …or at its square bracket's start, a complex's (19.2's coordination formulas).
    ...quoted(guide, /(?:: |, )([A-Z0-9[][^,']*?)(?=,|\.(?:'| ))/g),
    ...quoted(grader, /plain numbers, like ([^.']+)\./g),
    ...quoted(solve, /`([^`]+)`/g).filter((text) => /[A-Z]/.test(text) && !/answerForm/.test(text)),
  ];
  assert.ok(examples.includes('Ca3(PO4)2') && examples.includes('Cu^2+(aq) + 2OH^-(aq) -> Cu(OH)2(s)') && examples.includes('Na2CO3.10H2O')
    && examples.includes('[Ni(H2O)6]^2+') && examples.includes('Na3[CrF6]'),
    `the examples are read: ${examples.join(' | ')}`);
  const keys = [];
  for (const file of walkMarkdown(fileURLToPath(new URL('content/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    if (!markdown.includes('answerForm=')) continue;
    for (const item of pageItems(markdown)) {
      if (item.type === 'textin' && ['formula', 'equation'].includes(item.form)) keys.push({ file, ...item });
    }
  }
  assert.ok(keys.length >= 60, `the formula and equation keys are read (${keys.length})`);
  for (const example of examples) {
    for (const key of keys) {
      assert.notEqual(checkChem(example, key.answer, { form: key.form }).status, 'correct',
        `${relative(repositoryRootPath, key.file)}:${key.line} is keyed ${key.answer}, the typing example ${example}`);
    }
  }
});

// The typing guide under a formula or equation field once wrapped inside its
// arrow ("…O2 -" over "> 2H2O", the rendered-page reading of Chemistry 4.1).
// The component wraps the arrow and each example in a no-wrap span, cut by
// GUIDE_UNBROKEN. text-in.js defines a custom element at load and cannot be
// imported here, so its two constants are read from the source, as the test
// above reads GUIDE; the browser test of the same name measures the lines.
test('the typing guide\'s no-wrap pieces are its arrow and its whole examples, and the text is unchanged', () => {
  const component = read('assets/js/components/text/text-in.js');
  const guide = /const GUIDE = \{([\s\S]*?)\n\};/.exec(component)[1];
  const GUIDE = Object.fromEntries([...guide.matchAll(/^\s*'?([\w-]+)'?: '([^']*)',$/gm)].map((m) => [m[1], m[2]]));
  const literal = /const GUIDE_UNBROKEN = \/(.+)\/g;/.exec(component);
  assert.ok(literal, 'GUIDE_UNBROKEN is a regular-expression literal with the g flag');
  const pattern = new RegExp(literal[1], 'g');
  const pieces = (text) => [...text.matchAll(pattern)].map((m) => m[0]);
  assert.deepEqual(pieces(GUIDE.formula), ['Ca3(PO4)2,', 'TeO3^2-.']);
  // A formula key that holds a complex's square brackets gets its own line
  // (19.2), so the guide under every other formula field is not lengthened.
  assert.deepEqual(pieces(GUIDE['formula-complex']), ['Na3[CrF6],', '[Ni(H2O)6]^2+.']);
  assert.match(component, /if \(form === 'formula' && \/\\\[\/\.test\(key\)\) return GUIDE\[.*\? 'formula-complex-ligand' : 'formula-complex'\];/);
  // …and one printed with a ligand's abbreviation, the line whose example holds one.
  assert.deepEqual(pieces(GUIDE['formula-complex-ligand']), ['[Ni(en)3]^2+.']);
  const ligandKey = new RegExp(/GUIDE\[(\/.+\/)\.test\(key\) \? 'formula-complex-ligand'/.exec(component)[1].slice(1, -1));
  for (const key of ['[Co(en)₃]³⁺', '[Pt(en)₂Cl₂]Cl₂', '[Fe(ox)₃]³⁻', '[Ca(EDTA)]²⁻', '[Coen₃]³⁺']) assert.ok(ligandKey.test(key), key);
  for (const key of ['[Co(NH₃)₆]³⁺', 'Na₃[CrF₆]', '[Fe(CN)₆]⁴⁻', '[Zn(OH)₄]²⁻']) assert.ok(!ligandKey.test(key), key);
  // A formula key that is a nuclide or a particle (2.3, 2.5, 21.1, 21.2): the nuclide lines.
  assert.deepEqual(pieces(GUIDE['formula-nuclide']), ['^14_6C.']);
  assert.deepEqual(pieces(GUIDE['formula-nuclide-charge']), ['^24_12Mg^2+.']);
  assert.deepEqual(pieces(GUIDE['formula-isotope']), ['14C.']);
  assert.deepEqual(pieces(GUIDE['formula-isotope-charge']), ['24Mg^2+.']);
  assert.deepEqual(pieces(GUIDE.equation), ['->', 'Cu^2+(aq) + 2OH^-(aq) -> Cu(OH)2(s).']);
  // A condensed formula's field, and an equation key with a bond drawn (chapter 20).
  assert.deepEqual(pieces(GUIDE.condensed), ['CH3CH(CH3)CH=CH2.']);
  // A nuclear equation's field (chapter 21): the example opens with a caret.
  // …and its coefficient and signed atomic number, under every nuclear field alike.
  assert.deepEqual(pieces(GUIDE.nuclear), ['->', '^9_4Be + ^4_2He -> ^12_6C + ^1_0n.', '2^2_1H,', '^0_-1.']);
  assert.deepEqual(pieces(GUIDE['nuclear-greek']), ['->', '^9_4Be + ^4_2He -> ^12_6C + ^1_0n.', '2^2_1H,', '^0_-1.']);
  assert.deepEqual(pieces(GUIDE['equation-condensed']), ['->', 'CH3CH=CH2 + Br2 -> CH3CHBrCH2Br.']);
  assert.deepEqual(pieces(GUIDE['equation-condensed-ionic']), ['->', 'CH3CH2NH2 + H3O^+ -> CH3CH2NH3^+ + H2O.']);
  assert.deepEqual(pieces(GUIDE['rate-law']), ['rate = k[X]^3[Y].', '[S2O8^2-].']);
  assert.deepEqual(pieces(GUIDE['mass-action']), ['[X]^3[Y]/[Z]^(1/2).', '[S2O8^2-].']);
  assert.deepEqual(pieces(GUIDE['mass-action-rate-constants']), ['[X]^3[Y]/[Z]^(1/2).', 'k1,', 'k-1.']);
  assert.deepEqual(pieces(GUIDE['mass-action-constants']), ['X^3/Y^(1/2).', 'Kc,', 'KP.']);
  // The component rebuilds the text from the cuts; nothing is dropped or doubled.
  for (const text of Object.values(GUIDE)) {
    let done = 0;
    let rebuilt = '';
    for (const m of text.matchAll(pattern)) {
      assert.ok(m.index >= done, 'the pieces do not overlap');
      rebuilt += text.slice(done, m.index) + m[0];
      done = m.index + m[0].length;
    }
    assert.equal(rebuilt + text.slice(done), text);
  }
});

// The rate-law field's guide (Chemistry 2e 12.3) prints a law and a factor:
// neither may be a keyed rate law of the book — every rate law a Chemistry
// page keys, and every rate law the source answers in chapter 12 (12.3 and
// 12.6, whose keys are the same shape), read from the pinned CNXML.
test('no typing example shown beside a rate-law field is a keyed rate law', async () => {
  const { checkChem, chemCanon } = await import('../../assets/js/lib/text/check-chem.mjs');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const { keyedUnits } = await import('../lib/keyed-units.mjs');
  const component = read('assets/js/components/text/text-in.js');
  const guide = /^\s*'rate-law': '([^']*)',$/m.exec(component)[1];
  const examples = [...guide.matchAll(/: ((?:rate = |\[)[^ ]*?)\.(?= |$)/g)].map((match) => match[1]);
  assert.deepEqual(examples, ['rate = k[X]^3[Y]', '[S2O8^2-]']);
  const keys = [];
  for (const file of walkMarkdown(fileURLToPath(new URL('content/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    if (!markdown.includes('answerForm="rate-law"')) continue;
    for (const item of pageItems(markdown)) if (item.type === 'textin' && item.form === 'rate-law') keys.push(item.answer);
  }
  const bundle = fileURLToPath(new URL('sources/openstax/osbooks-chemistry-bundle/modules/', repositoryRoot));
  for (const id of ['m68789', 'm68794']) {
    const file = `${bundle}${id}/index.cnxml`;
    if (!existsSync(file)) continue;
    for (const unit of keyedUnits(readFileSync(file, 'utf8')).filter((entry) => entry.keyed)) {
      for (const [law] of String(unit.answer).matchAll(/\brate\s*(?:_?\s*\d)?\s*=\s*\*?k\*?(?:\s*\[[^\]]*\](?:\s*\^\s*\{[^}]*\}|\s*\d)?)*/gi)) {
        if (chemCanon(law, 'rate-law')) keys.push(law);
      }
    }
  }
  // Nor may the guide's law have a key's SHAPE — its orders, whatever the
  // species: "rate = k[X]^2[Y]" stood beside two keys of one second-order and
  // one first-order factor, in that order (the rendered-page reading, 12.3).
  const SUPERSCRIPT = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4 };
  const orders = (law) => [...String(law).matchAll(/\]\s*(?:\^\s*\{?\s*(\d)|([⁰¹²³⁴])|(\d))?/g)]
    .map((match) => (match[1] ?? match[3] ?? (match[2] ? SUPERSCRIPT[match[2]] : 1)))
    .map(Number).filter((order) => order !== 0).sort().join(',');
  assert.equal(orders(examples[0]), '1,3', 'the orders of the guide\'s law are read');
  assert.ok(keys.length >= 7, `the keyed rate laws are read (${keys.length})`);
  for (const key of keys) assert.notEqual(orders(key), orders(examples[0]), `${key} has the shape of the guide's ${examples[0]}`);
  for (const key of keys) {
    for (const example of examples) {
      assert.notEqual(checkChem(example, key, { form: 'rate-law' }).status, 'correct', `${key} is answered by the guide's ${example}`);
      assert.notEqual(chemCanon(example, 'rate-law'), chemCanon(key, 'rate-law'), `${key} is the guide's ${example}`);
    }
  }
});

// The grader answers the classical name of a keyed compound — "ferrous
// chloride" for iron(II) chloride — as an older name rather than as wrong
// (check-text.mjs `gradeText`). This walks every Chemistry name key that
// has a Roman numeral: where the metal has a classical name for that charge,
// the name must get that verdict and the metal's other classical name must
// not. (That no accept member IS such a name is the lint's rule.)
test('every Chemistry name keyed with a charge answers its classical name as an older name', async () => {
  const { gradeText, checkText, normalizeText, OLDER_NAME_MESSAGE } = await import('../../assets/js/lib/text/check-text.mjs');
  const { CLASSICAL_NAMES, systematicName } = await import('../../assets/js/lib/text/older-names.mjs');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  // "iron ii" → "ferrous": the table read backwards.
  const classicalOf = new Map(CLASSICAL_NAMES.map((name) => [systematicName(name), name]));
  let read = 0;
  for (const file of walkMarkdown(fileURLToPath(new URL('content/physical-sciences/chemistry/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    for (const item of pageItems(markdown)) {
      if (item.type !== 'textin' || item.form) continue;
      const where = `${relative(repositoryRootPath, file)}:${item.line}`;
      const words = normalizeText(item.answer).split(' ');
      const classical = classicalOf.get(words.slice(0, 2).join(' '));
      if (!classical) continue;
      read += 1;
      const older = [classical, ...words.slice(2)].join(' ');
      assert.deepEqual(gradeText(older, item.answer, { accept: item.accept ?? '' }), { status: 'form', message: OLDER_NAME_MESSAGE }, `${where}: ${older}`);
      assert.equal(checkText(older, item.answer, { accept: item.accept ?? '' }), 'incorrect', `${where}: no gate reads ${older} as the key`);
      const partner = classical.endsWith('ous') ? `${classical.slice(0, -3)}ic` : `${classical.slice(0, -2)}ous`;
      const wrong = [partner, ...words.slice(2)].join(' ');
      assert.deepEqual(gradeText(wrong, item.answer, { accept: item.accept ?? '' }), { status: 'incorrect' }, `${where}: ${wrong}`);
    }
  }
  assert.ok(read >= 6, `the charged name keys are read (${read})`);
});

// The grader answers a Greek-prefix name of a keyed metal compound —
// "titanium tetrachloride" for titanium(IV) chloride — with the naming
// method the item asks for, rather than as wrong (check-text.mjs
// `gradeText`, prefix-names.mjs). This walks every Chemistry name key of the
// shape "metal(numeral) -ide": the prefix name its charges give must get
// that verdict, no gate may read it as the key, and the prefix name of the
// metal's next charge must not get it.
test('every Chemistry name keyed with a charge answers its Greek-prefix name with the naming method', async () => {
  const { gradeText, checkText, normalizeText, PREFIX_NAME_MESSAGE } = await import('../../assets/js/lib/text/check-text.mjs');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const { METALLOIDS } = await import('../../assets/js/lib/text/prefix-names.mjs');
  const NUMERAL = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7 };
  const ANION = { fluoride: 1, chloride: 1, bromide: 1, iodide: 1, oxide: 2, sulfide: 2, selenide: 2, nitride: 3, phosphide: 3 };
  const PREFIX = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta'];
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const prefixName = (metal, charge, anion) => {
    const shared = gcd(charge, ANION[anion]);
    const metals = ANION[anion] / shared;
    const anions = charge / shared;
    // "pentoxide": the prefix's a is dropped before oxide, as the module does.
    const counted = anions === 1 ? `mono${anion}`.replace('monoo', 'mono') : `${PREFIX[anions]}${anion}`.replace(/a(?=oxide)/, '');
    return `${PREFIX[metals]}${metal} ${counted}`;
  };
  const ELEMENT_NAMES = new Set(JSON.parse(readFileSync(fileURLToPath(new URL('data/chemistry/elements.json', repositoryRoot)), 'utf8')).elements.map((element) => element.name.toLowerCase()));
  let read = 0;
  let complexes = 0;
  for (const file of walkMarkdown(fileURLToPath(new URL('content/physical-sciences/chemistry/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    for (const item of pageItems(markdown)) {
      if (item.type !== 'textin' || item.form) continue;
      const [metal, numeral, anion, ...rest] = normalizeText(item.answer).split(' ');
      if (!NUMERAL[numeral] || !ANION[anion]) continue;
      // A complex's name is not a metal's: "pentaamminechlorocobalt(III)
      // chloride" (Knowledge Check 7, 19.2's worked example) names a complex
      // cation and its counter ion, and no Greek-prefix name of a binary
      // compound stands beside it. Only an element's name opens such a key.
      if (!ELEMENT_NAMES.has(metal)) { complexes += 1; continue; }
      read += 1;
      const where = `${relative(repositoryRootPath, file)}:${item.line}`;
      const options = { accept: item.accept ?? '' };
      const tail = rest.length ? ` ${rest.join(' ')}` : '';
      const prefixed = `${prefixName(metal, NUMERAL[numeral], anion)}${tail}`;
      // A metalloid's compound is named either way (18.3's TeO₂, the source's
      // own "tellurium dioxide or tellurium(IV) oxide"): its Greek-prefix name
      // is the key's compound, graded right (prefix-names.mjs METALLOIDS).
      if (METALLOIDS.has(metal)) {
        assert.deepEqual(gradeText(prefixed, item.answer, options), { status: 'correct' }, `${where}: ${prefixed}`);
      } else {
        assert.deepEqual(gradeText(prefixed, item.answer, options), { status: 'form', message: PREFIX_NAME_MESSAGE }, `${where}: ${prefixed}`);
        assert.equal(checkText(prefixed, item.answer, options), 'incorrect', `${where}: no gate reads ${prefixed} as the key`);
      }
      const other = `${prefixName(metal, NUMERAL[numeral] + 1, anion)}${tail}`;
      assert.deepEqual(gradeText(other, item.answer, options), { status: 'incorrect' }, `${where}: ${other}`);
    }
  }
  assert.ok(read >= 6, `the charged binary name keys are read (${read})`);
  assert.ok(complexes >= 1, `a complex's name with a counter ion is passed over, not read as a metal's (${complexes})`);
  assert.ok(ELEMENT_NAMES.has('titanium') && !ELEMENT_NAMES.has('pentaamminechlorocobalt'));
});

// A name keyed with a metal's charge, typed without the numeral or with an
// ordinary number for it, is told which (check-text.mjs `numeralProblem`).
// This walks every Chemistry name key written "metal(numeral) …": each must
// get both verdicts, no gate may read either typing as the key, and the
// next charge up, typed as a number, must get neither.
test('every Chemistry name keyed with a charge says when its numeral is missing or typed as a number', async () => {
  const { gradeText, checkText, isCoordinationName, ARABIC_NUMERAL_MESSAGE, MISSING_NUMERAL_MESSAGE, METALLOID_MISSING_NUMERAL_MESSAGE, METALLOID_ARABIC_NUMERAL_MESSAGE, COORDINATION_MISSING_NUMERAL_MESSAGE, COORDINATION_ARABIC_NUMERAL_MESSAGE } = await import('../../assets/js/lib/text/check-text.mjs');
  const { METALLOIDS } = await import('../../assets/js/lib/text/prefix-names.mjs');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  let read = 0;
  for (const file of walkMarkdown(fileURLToPath(new URL('content/physical-sciences/chemistry/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    for (const item of pageItems(markdown)) {
      if (item.type !== 'textin' || item.form) continue;
      const named = /^([A-Za-z]+)\((I{1,3}|IV|VI{0,3}|V)\)(.*)$/.exec(item.answer.trim());
      if (!named) continue;
      read += 1;
      const [, metal, numeral, rest] = named;
      const where = `${relative(repositoryRootPath, file)}:${item.line}`;
      const options = { accept: item.accept ?? '' };
      const charge = ROMAN.indexOf(numeral.toUpperCase());
      const without = `${metal}${rest}`;
      const metalloid = METALLOIDS.has(metal.toLowerCase());
      // A coordination name (19.2's "diamminedichlorozinc(II)") says the name gives the oxidation state.
      const coordination = isCoordinationName(item.answer);
      assert.deepEqual(gradeText(without, item.answer, options), { status: 'incorrect', message: coordination ? COORDINATION_MISSING_NUMERAL_MESSAGE : metalloid ? METALLOID_MISSING_NUMERAL_MESSAGE : MISSING_NUMERAL_MESSAGE }, `${where}: ${without}`);
      assert.deepEqual(gradeText(`${metal}(${charge})${rest}`, item.answer, options), { status: 'form', message: coordination ? COORDINATION_ARABIC_NUMERAL_MESSAGE : metalloid ? METALLOID_ARABIC_NUMERAL_MESSAGE : ARABIC_NUMERAL_MESSAGE }, `${where}: ${metal}(${charge})${rest}`);
      assert.deepEqual(gradeText(`${metal}(${charge + 1})${rest}`, item.answer, options), { status: 'incorrect' }, `${where}: the next charge, as a number`);
      for (const typed of [without, `${metal}(${charge})${rest}`]) assert.equal(checkText(typed, item.answer, options), 'incorrect', `${where}: no gate reads ${typed} as the key`);
    }
  }
  assert.ok(read >= 10, `the charged name keys are read (${read})`);
});

test('the Chemistry Knowledge Check edition states what the lint, the gate, and the kit hold', () => {
  // Written November 11, 2026, with the kit beside the chapter kit. Each
  // claim is one a check author acts on, read against the code that owns it.
  const edition = read('docs/knowledge-check-playbook-chemistry.md');
  const chem = read('docs/subjects/chemistry.md');
  const flat = (text) => text.replace(/\s+/g, ' ');

  // The quota is the lint's profile, in both documents.
  const quota = BOOK_RULES['physical-sciences/chemistry'].knowledgeCheck;
  assert.deepEqual(quota, { perSection: { min: 2, max: 3 }, autoGraded: 1, fillins: true });
  for (const [name, text] of [['the edition', edition], ['the subject playbook', chem]]) {
    assert.match(flat(text).toLowerCase(), /two or three items/, `${name} states the range`);
    assert.match(flat(text), /at least one of them auto-graded/, `${name} states the auto-graded floor`);
  }

  // The seven blocks: each row's item range is its section count times the
  // quota, the sections are the book's 114, and the chapters run 1–21
  // without a gap. The weight is the row's place among chapters and checks.
  const rows = [...edition.matchAll(/^\| (\d) \| (\d+)–(\d+) \| (\d+) \| (\d+)–(\d+) \| `(knowledge-check-(\d\d)-(\d\d)\.md)` \| (\d+) \|/gm)]
    .map((m) => ({ block: +m[1], first: +m[2], last: +m[3], sections: +m[4], low: +m[5], high: +m[6], file: m[7], from: +m[8], to: +m[9], weight: +m[10] }));
  assert.equal(rows.length, 7, 'seven blocks');
  assert.equal(rows.reduce((sum, row) => sum + row.sections, 0), 114, 'every section of the book sits in one block');
  let next = 1;
  for (const row of rows) {
    assert.equal(row.first, next, `block ${row.block} starts where the last one ended`);
    assert.deepEqual([row.from, row.to], [row.first, row.last], `${row.file} is named for its chapters`);
    assert.deepEqual([row.low, row.high], [row.sections * quota.perSection.min, row.sections * quota.perSection.max], `block ${row.block}'s item range is its sections times the quota`);
    assert.equal(row.weight, row.last + row.block, `block ${row.block}'s weight follows its last chapter and the checks before it`);
    next = row.last + 1;
  }
  assert.equal(next, 22, 'the blocks end at chapter 21');
  // The subject playbook names the same blocks and ranges.
  assert.ok(flat(chem).includes(rows.map((row) => `${row.first}–${row.last}`).join(', ').replace(/, (\d+–\d+)$/, ', and $1')), 'the subject playbook lists the same chapter ranges');
  assert.ok(flat(chem).includes(rows.map((row) => `${row.low}–${row.high}`).join(', ').replace(/, (\d+–\d+)$/, ', and $1')), 'and the same item ranges');

  // Where the items come from, and the gate that holds it.
  assert.match(flat(edition), /re-asks a worked example's own question and keys the answer its Solution prints/);
  assert.match(flat(chem), /re-asks a worked example's own question and keys the answer its Solution prints/);
  assert.match(edition, /npm run kc --\s+sources/);
  const scripts = JSON.parse(read('package.json')).scripts;
  assert.equal(scripts['verify:kc-sources'], 'node tools/source/knowledge-check.mjs sources content');
  assert.match(scripts.test, /npm run verify:kc-sources/, 'the gate is part of npm test');
  assert.match(read('AGENTS.md'), /npm run verify:kc-sources/);

  // The kit the edition and the entry points name is there.
  assert.match(edition, /docs\/briefs\/chemistry\/kc-run\.md/);
  assert.match(read('CLAUDE.md'), /docs\/briefs\/chemistry\/kc-run\.md/);
  for (const name of ['kc-run.md', 'kc-prompts/README.md', 'kc-prompts/author.md', 'kc-prompts/checker.md',
    'kc-prompts/sweep.md', 'kc-prompts/second-checker.md', 'kc-prompts/solver.md']) {
    assert.ok(exists(`docs/briefs/chemistry/${name}`), `docs/briefs/chemistry/${name}`);
  }
  // Every prompt forbids git, and the solver's two passes are spelled out.
  for (const name of ['author', 'checker', 'sweep', 'second-checker', 'solver']) {
    assert.match(read(`docs/briefs/chemistry/kc-prompts/${name}.md`), /[Nn]ever (?:run )?(?:a )?(?:npm or )?git/, `${name}.md`);
  }
  assert.match(read('docs/briefs/chemistry/kc-prompts/solver.md'), /PASS ONE, before you open any file/);
  assert.match(flat(edition), /works each fill-in from the stem and Appendix A first/);
});

test('the Physics Knowledge Check kit is there, forbids git in every prompt, and has the solver compute first', () => {
  // The kit of December 26, 2026, held as Chemistry's is. Its quota and gate
  // are the lint's and `npm run kc -- sources`'s, tested beside them.
  assert.match(read('CLAUDE.md'), /docs\/briefs\/physics\/kc-run\.md/);
  assert.match(read('AGENTS.md'), /docs\/briefs\/physics\/kc-run\.md/);
  assert.match(read('docs/subjects/physics.md'), /docs\/briefs\/physics\/kc-run\.md/);
  for (const name of ['kc-run.md', 'kc-prompts/README.md', 'kc-prompts/author.md', 'kc-prompts/checker.md',
    'kc-prompts/sweep.md', 'kc-prompts/second-checker.md', 'kc-prompts/solver.md']) {
    assert.ok(exists(`docs/briefs/physics/${name}`), `docs/briefs/physics/${name}`);
  }
  for (const name of ['author', 'checker', 'sweep', 'second-checker', 'solver']) {
    assert.match(read(`docs/briefs/physics/kc-prompts/${name}.md`), /[Nn]ever (?:run )?(?:a )?(?:npm or )?git/, `${name}.md`);
  }
  assert.match(read('docs/briefs/physics/kc-prompts/solver.md'), /PASS ONE, before you open any file/);
});

// The punctuation after inline math (November 12, 2026). Body math is glued
// to its punctuation by a partial that only a layout can call, so the two
// `docs` layouts are copies of the vendored theme's with that one call. A
// theme upgrade that changes the originals must fail here, not ship a page
// whose chrome has quietly fallen behind. The second change (December 13,
// 2026) is the line above the content: the box that names the Greek letters
// and the signs a book first prints on the page (tools/build/symbol-names.test.mjs).
test('the docs layouts are the theme\'s, with the content passed through glue-math under the box that names letters and signs', () => {
  for (const name of ['single.html', 'list.html']) {
    const theme = read(`themes/hextra/layouts/docs/${name}`).trimEnd();
    const ours = read(`layouts/docs/${name}`);
    assert.equal(theme.split('{{ .Content }}').length, 2, `the theme's docs/${name} prints .Content once`);
    const body = ours.replace(/^\{\{- \/\*[\s\S]*?\*\/ -\}\}\n/, '').trimEnd();
    assert.notEqual(body, ours.trimEnd(), `layouts/docs/${name} opens with its comment`);
    // A cover's or a landing's list of titles also links to the pages it names (the third change, list.html alone).
    const content = name === 'list.html'
      ? '{{ partial "landing-links.html" (dict "page" . "html" (partial "glue-math.html" .Content)) }}'
      : '{{ partial "glue-math.html" .Content }}';
    assert.equal(body, theme.replace('{{ .Content }}', `{{ partial "symbol-intro.html" . }}\n          ${content}`),
      `layouts/docs/${name} is the theme's template with its named changes`);
  }
  // A chapter's review page is titled "Chapter 4 Review" and its bullet reads
  // "Chapter Review": the link goes by the page's `source_review`.
  assert.match(read('layouts/_partials/landing-links.html'), /\$name := cond \(isset \.Params "source_review"\) "Chapter Review" \(\.Title \| htmlEscape\)/);
  const hook = read('layouts/_markup/render-passthrough.html');
  const partial = read('layouts/_partials/glue-math.html');
  const mathtext = read('layouts/_partials/mathtext.html');
  // The marker the hook writes is the marker the partial reads and removes.
  assert.match(hook, /printf "<!--m-->%s<!--\/m-->"/);
  assert.match(partial, /`<!--m-->\(\(\?:\[\^<\]\|<\[\^!\]\)\*\)<!--\/m-->/, 'the body of the pattern admits no comment, so it cannot span two formulas');
  assert.match(partial, /replace \(replace \$html "<!--m-->" ""\) "<!--\/m-->" ""/, 'every marker is removed');
  // Both renderers give a formula the <wbr> between its pieces that the glue span shows,
  // and hold a number in scientific notation together, from the one partial.
  const breaks = read('layouts/_partials/math-breaks.html');
  assert.match(breaks, /replace \.html \(printf `<\/span>%s` \$base\) \(printf `<\/span><wbr>%s` \$base\)/);
  assert.match(breaks, /class="ap-math-keep"/);
  assert.match(breaks, /class="ap-math-number"/);
  assert.match(breaks, /class="katex ap-math-short"/, 'a short formula carries the class on its own span');
  assert.match(read('assets/css/custom.css'), /\.ap-math-keep,\n\.ap-math-short,\n\.ap-math-number \{\n\s*white-space: nowrap;/);
  for (const [name, text] of [['render-passthrough.html', hook], ['mathtext.html', mathtext]]) {
    assert.match(text, /partial "math-breaks\.html" \(dict "html" \(printf "%s" \.Value\) "tex" \$/, `${name} marks the breaks between a formula's pieces`);
  }
  assert.match(mathtext, /<span class="ap-math-glue">%s%s%s<\/span>/, 'mathtext glues in place: its output also reaches the rail and the sidebar');
  // A label before the formula and a value after it are one pattern in both partials.
  for (const [name, text] of [['glue-math.html', partial], ['mathtext.html', mathtext]]) {
    assert.match(text, /partialCached "math-glue-patterns\.html" "math-glue"/, `${name} reads the label and value patterns from the one partial`);
    assert.match(text, /\$re\.label/, `${name} glues a label`);
    assert.match(text, /\$re\.value/, `${name} glues a value`);
  }
  const css = read('assets/css/custom.css');
  assert.match(css, /\.katex wbr \{\s*display: none;/);
  assert.match(css, /\.ap-math-glue \{\s*white-space: nowrap;/);
  assert.match(css, /\.ap-math-glue > \.katex wbr \{\s*display: inline;/);
});

test('the playbook\'s quantum-number table is what the grader does, and its closing sentence is the lint\'s', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const { QUANTUM_CLOSING } = await import('../lint/lints-leaks.mjs');
  const flat = chem.replace(/\s+/g, ' ');
  const heading = chem.indexOf('### Sets of quantum numbers: `answerForm="quantum-numbers"`');
  assert.ok(heading > 0, 'the section is found');
  const section = chem.slice(heading, chem.indexOf('\n### ', heading + 10));
  const tableStart = section.indexOf('| Typed | Against | Verdict | Feedback |');
  const after = section.slice(tableStart).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 11, `the table's rows are read (${rows.length})`);
  let key = null;
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdictCell, feedbackCell] = row.split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim());
    const named = /^`([^`]+)`$/.exec(againstCell);
    if (named) key = named[1];
    else assert.equal(againstCell, 'the same key', row.slice(0, 60));
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const verdict = checkChem(typed, key, { form: 'quantum-numbers' });
      assert.equal(verdict.status, verdictCell, `${typed} against ${key}`);
      if (verdict.message) assert.ok(feedbackCell.includes(verdict.message), `the row quotes the feedback for ${typed}: ${verdict.message}`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 20, `the table's typed responses are read (${typedRead})`);
  assert.ok(flat.includes(QUANTUM_CLOSING), 'the closing sentence the lint enforces is the one the playbook quotes');
  assert.ok(chemKeyProblem('4 0 0 1/2', 'quantum-numbers'), 'a key written in print');
  assert.ok(chemKeyProblem('2 2 0 +1/2', 'quantum-numbers'), 'a possible set');
  assert.ok(chemKeyProblem('4 0 0 +1/2', 'quantum-numbers', '4 0 0 −1/2'), 'no accept list');
  assert.match(flat, /\| a set of quantum numbers for ONE orbital or electron .*`answerForm="quantum-numbers"`/, 'the Exercises table names the form');
});

test('the playbook\'s mass-action table is what the grader does, and the table of shapes names the form', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const heading = chem.indexOf('### Mass-action expressions: `answerForm="mass-action"`');
  assert.ok(heading > 0, 'the section is found');
  const section = chem.slice(heading, chem.indexOf('\n### ', heading + 10));
  const after = section.slice(section.indexOf('| Typed | Against | Verdict | Feedback |')).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 12, `the table's rows are read (${rows.length})`);
  let key = null;
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdictCell, feedbackCell] = row.split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim());
    const named = /^`([^`]+)`$/.exec(againstCell);
    if (named) key = named[1];
    else assert.equal(againstCell, 'the same key', row.slice(0, 60));
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const verdict = checkChem(typed, key, { form: 'mass-action' });
      assert.equal(verdict.status, verdictCell, `${typed} against ${key}`);
      if (verdict.message) assert.ok(feedbackCell.includes(verdict.message), `the row quotes the feedback for ${typed}: ${verdict.message}`);
      else assert.ok(!/^"/.test(feedbackCell), `${typed} gets no message, and the row quotes none`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 30, `the table's typed responses are read (${typedRead})`);
  const keys = [...section.matchAll(/answer="([^"]+)"\n\s*answerForm="mass-action"/g)].map((match) => match[1]);
  assert.ok(keys.length >= 1);
  for (const printed of keys) assert.equal(chemKeyProblem(printed, 'mass-action'), null, printed);
  assert.match(chem.replace(/\s+/g, ' '), /\| `mass-action` \| concentrations, pressures, and constants multiplied, divided, and raised to powers/, 'the table of shapes names the shape');
  // The field's guide is no item's key, and answers none.
  // The field has a guide per kind of key (rate constants, equilibrium
  // constants related to each other, concentrations alone): every example of
  // every one is read against every mass-action key of the CONTENT, and each
  // key is shown the guide of its own kind.
  const component = read('assets/js/components/text/text-in.js');
  const guides = Object.fromEntries([...component.matchAll(/^\s*'(mass-action[\w-]*)': '([^']*)',$/gm)].map((match) => [match[1], match[2]]));
  assert.deepEqual(Object.keys(guides), ['mass-action', 'mass-action-rate-constants', 'mass-action-constants']);
  const examplesOf = (guide) => [...guide.matchAll(/(?<=: |, )([[(kA-Z][^,]*?)[,.](?= |$)/g)].map((match) => match[1]);
  assert.deepEqual(examplesOf(guides['mass-action']), ['[X]^3[Y]/[Z]^(1/2)', '[S2O8^2-]']);
  assert.deepEqual(examplesOf(guides['mass-action-rate-constants']), ['[X]^3[Y]/[Z]^(1/2)', 'k1', 'k-1']);
  assert.deepEqual(examplesOf(guides['mass-action-constants']), ['X^3/Y^(1/2)', 'Kc', 'KP']);
  const guideFor = new Function('GUIDE', `${/function guideFor\(form, answer = ''\) \{[\s\S]*?\n\}/.exec(component)[0]}; return guideFor;`)(guides);
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const contentKeys = [];
  for (const file of walkMarkdown(fileURLToPath(new URL('content/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    if (!markdown.includes('answerForm="mass-action"')) continue;
    for (const item of pageItems(markdown)) if (item.type === 'textin' && item.form === 'mass-action') contentKeys.push(item.answer);
  }
  assert.ok(contentKeys.length >= 20, `the content's mass-action keys are read (${contentKeys.length})`);
  const shown = (key) => Object.keys(guides).find((name) => guides[name] === guideFor('mass-action', key));
  assert.equal(shown('[F] = (k₁[F₂]/k₋₁)¹⁄²'), 'mass-action-rate-constants');
  assert.equal(shown('KP = Kc(RT)⁻¹'), 'mass-action-constants');
  assert.equal(shown('Kc = [Ag⁺][Cl⁻]'), 'mass-action');
  assert.equal(shown('Qc = [SO₃]²/([SO₂]²[O₂])'), 'mass-action');
  for (const key of contentKeys) {
    // A guide that names k1 stands only under a key with a numbered rate
    // constant, and the one that names Kc and KP only under a key that
    // relates constants — the line once stood under all of them.
    assert.equal(shown(key) === 'mass-action-rate-constants', /k[₀-₉₋]/.test(key), key);
    assert.equal(shown(key) === 'mass-action-constants', !/\[/.test(key), key);
  }
  for (const printed of [...keys, ...contentKeys]) for (const guide of Object.values(guides)) for (const example of examplesOf(guide)) assert.notEqual(checkChem(example, printed, { form: 'mass-action' }).status, 'correct', `${printed} is answered by the guide's ${example}`);
});

test('the playbook\'s cell-schematic table is what the grader does, its keys are keys, and its closing sentences are the lint\'s', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const { CELL_CLOSING, CELL_CLOSING_LONG } = await import('../lint/lints-leaks.mjs');
  const heading = chem.indexOf('### Cell schematics: `answerForm="cell"`');
  assert.ok(heading > 0, 'the section is found');
  const section = chem.slice(heading, chem.indexOf('\n### ', heading + 10));
  const after = section.slice(section.indexOf('| Typed | Against | Verdict | Feedback |')).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 11, `the table's rows are read (${rows.length})`);
  // A line inside a table cell is escaped, \|; the grader reads it as typed.
  const unescape = (text) => text.replace(/\\\|/g, '|');
  let key = null;
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdictCell, feedbackCell] = row.split(/(?<!\\)\|/).slice(1, -1).map((cell) => unescape(cell.trim()));
    const named = /^`([^`]+)`$/.exec(againstCell);
    if (named) key = named[1];
    else assert.equal(againstCell, 'the same key', row.slice(0, 60));
    assert.equal(chemKeyProblem(key, 'cell'), null, key);
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const verdict = checkChem(typed, key, { form: 'cell' });
      assert.equal(verdict.status, verdictCell, `${typed} against ${key}`);
      if (verdict.message) assert.ok(feedbackCell.includes(verdict.message), `the row quotes the feedback for ${typed}: ${verdict.message}`);
      else assert.ok(!/^"/.test(feedbackCell), `${typed} gets no message, and the row quotes none`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 24, `the table's typed responses are read (${typedRead})`);
  const keys = [...section.matchAll(/answer="([^"]+)"\n\s*answerForm="cell"/g)].map((match) => match[1]);
  assert.ok(keys.length >= 1);
  for (const printed of keys) assert.equal(chemKeyProblem(printed, 'cell'), null, printed);
  const flat = section.replace(/\s+/g, ' ');
  assert.ok(flat.includes(`"${CELL_CLOSING_LONG}"`) && flat.includes(`"${CELL_CLOSING}"`), 'the closing sentences the lint enforces are the ones the playbook quotes');
  // "Not read by these forms" no longer lists it, and sends the reader here; the body-writing rule stays there.
  const notRead = /\*\*Not read by these forms\*\*[^\n]*(?:\n {2}[^\n]*)*/.exec(chem)[0].replace(/\s+/g, ' ');
  assert.doesNotMatch(notRead, /cell schematic is one of them|one `selfcheck` per part/);
  assert.match(notRead, /a cell schematic \("Cell schematics"\)/);
  assert.match(notRead, /\*\*A schematic in the body is math\*\*/);
});

test('the playbook\'s rate-law table is what the grader does, and the Exercises table names the form', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const flat = chem.replace(/\s+/g, ' ');
  const heading = chem.indexOf('### Rate laws: `answerForm="rate-law"`');
  assert.ok(heading > 0, 'the section is found');
  const section = chem.slice(heading, chem.indexOf('\n### ', heading + 10));
  const tableStart = section.indexOf('| Typed | Against | Verdict | Feedback |');
  const after = section.slice(tableStart).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 15, `the table's rows are read (${rows.length})`);
  let key = null;
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdictCell, feedbackCell] = row.split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim());
    const named = /^`([^`]+)`$/.exec(againstCell);
    if (named) key = named[1];
    else assert.equal(againstCell, 'the same key', row.slice(0, 60));
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const verdict = checkChem(typed, key, { form: 'rate-law' });
      assert.equal(verdict.status, verdictCell, `${typed} against ${key}`);
      if (verdict.message) assert.ok(feedbackCell.includes(verdict.message), `the row quotes the feedback for ${typed}: ${verdict.message}`);
      else assert.ok(!/^"/.test(feedbackCell), `${typed} gets no message, and the row quotes none`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 30, `the table's typed responses are read (${typedRead})`);
  for (const [, key] of section.matchAll(/answer="([^"]+)"\n\s*answerForm="rate-law"/g)) assert.equal(chemKeyProblem(key, 'rate-law'), null, key);
  assert.ok(chemKeyProblem('rate = k[NO]^2', 'rate-law'), 'a key written in print');
  assert.ok(chemKeyProblem('rate = k[NO]¹', 'rate-law'), 'no order of 1');
  assert.ok(chemKeyProblem('rate = k[A]', 'rate-law', 'k[A]'), 'no accept list');
  assert.match(flat, /\| `rate-law` \| a rate law, alone or followed by its rate constant/, 'the Exercises table names the shape');
});

test('the playbook\'s configuration and ordering table is what the grader does, and its closing sentences are the lint\'s', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const { CONFIGURATION_CLOSING, ORDERING_CLOSING } = await import('../lint/lints-leaks.mjs');
  const flat = chem.replace(/\s+/g, ' ');
  const heading = chem.indexOf('### Electron configurations and orderings: `answerForm="configuration"`, `answerForm="ordering"`');
  assert.ok(heading > 0, 'the section is found');
  const section = chem.slice(heading, chem.indexOf('\n### ', heading + 10));
  const tableStart = section.indexOf('| Typed | Against | Verdict | Feedback |');
  const after = section.slice(tableStart).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 15, `the table's rows are read (${rows.length})`);
  // "the same key" is the last key a row named.
  let key = null;
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdictCell, feedbackCell] = row.split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim());
    // A key with an accept member names it: "`1s²` with `accept="[He]"`" (chapter 7).
    const named = /^`([^`]+)`(?: with `accept="([^"]*)"`)?$/.exec(againstCell);
    let accept = '';
    if (named) [key, accept] = [named[1], named[2] ?? ''];
    else assert.equal(againstCell, 'the same key', row.slice(0, 60));
    const form = /[spdf][²⁶³⁰¹⁴⁵⁷⁸⁹]|\]/.test(key) ? 'configuration' : 'ordering';
    if (accept) assert.equal(chemKeyProblem(key, form, accept), null, `the row's accept member is one the lint allows: ${accept}`);
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const verdict = checkChem(typed, key, { form, accept });
      assert.equal(verdict.status, verdictCell, `${typed} against ${key}`);
      if (verdict.message) assert.ok(feedbackCell.includes(verdict.message.slice(0, 40)), `the row quotes the feedback for ${typed}: ${verdict.message}`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 25, `the table's typed responses are read (${typedRead})`);
  // The closing sentences the lint enforces are the ones the playbook quotes.
  assert.ok(flat.includes(CONFIGURATION_CLOSING) && flat.includes(ORDERING_CLOSING));
  // The key rules the playbook states are the lint's.
  assert.ok(chemKeyProblem('1s2 2s2 2p6', 'configuration'), 'a key written in print');
  assert.ok(chemKeyProblem('1s²2s²2p⁸', 'configuration'), 'a subshell over its capacity');
  assert.ok(chemKeyProblem('Rb<Li', 'ordering'), 'an ordering written in print');
  assert.ok(chemKeyProblem('Rb < Li', 'ordering', 'Li < Na'), 'an accept member is another order of the key\'s own members');
  // The last rule of "Formulas and equations" no longer lists them.
  const notRead = /\*\*Not read by these forms\*\*[^\n]*(?:\n {2}[^\n]*)*/.exec(chem)[0];
  assert.doesNotMatch(notRead.split('An electron configuration and an ordering have')[0], /electron configuration|ordering/);
});

test('the chemistry playbook\'s hybridization table is what the grader does (chapter 8)', async () => {
  const { gradeText } = await import('../../assets/js/lib/text/check-text.mjs');
  const chem = read('docs/subjects/chemistry.md');
  const start = chem.indexOf('| Typed (hybridization) | Against | Verdict | Feedback |');
  assert.ok(start > 0, 'the table is found');
  const lines = chem.slice(start).split('\n').slice(2);
  const rows = lines.slice(0, lines.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 7, `the rows are read (${rows.length})`);
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdict, feedback] = row.split('|').slice(1, -1).map((cell) => cell.trim());
    const key = /`([^`]+)`/.exec(againstCell)[1];
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const graded = gradeText(typed, key);
      assert.equal(graded.status, verdict, `${typed} against ${key}`);
      if (graded.message) assert.ok(chem.includes(graded.message) && (feedback.includes(graded.message) || /the same sentence/.test(feedback)), `the table quotes the message for ${typed}`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 18, `the typed responses are read (${typedRead})`);
});

// ---- rules, not their history ----------------------------------------------

const MONTH = '(?:January|February|March|April|May|June|July|August|September|October|November|December)';
/** The marks of a rule's history (docs/briefs/consolidate.md, "How a rule is written", rule 4). */
const PROVENANCE_MARKS = [
  [new RegExp(`\\b${MONTH}\\s+\\d{1,2}(?:[–-]\\d{1,2})?(?:,\\s+20\\d\\d)?`, 'g'), 'a date'],
  [/\*\((?:chapters?\s+\d|pilot|blocks?\s+\d)[^)]*\)\*/g, 'a "(chapter N)" tag'],
  // "(Derek, …)" says who ruled; "a decision for Derek" is a rule about who decides.
  [/\(Derek\b|\bDerek,\s/g, 'the name of who ruled'],
];
/** Each mark found in a text, with the opening of its line. */
function provenanceFound(text) {
  return PROVENANCE_MARKS.flatMap(([pattern, what]) => [...text.matchAll(pattern)].map((match) => {
    const line = text.slice(0, match.index).split('\n').length;
    return { what, found: `${match[0]} (near "${text.split('\n')[line - 1].trim().slice(0, 60)}")` };
  }));
}

test('the Chemistry playbook, its page of inherited rules, and the run recipe carry rules, not their history', async () => {
  // docs/briefs/consolidate.md, "How a rule is written", rule 4: an operative
  // document holds no date, no "(chapter N)" tag, and no name of who ruled —
  // that is the run's narrative, and it goes to docs/history/chemistry.md.
  // The Chemistry playbook reached 37,900 words with 115 dates and 142
  // chapter tags in it before the November 26, 2026 consolidation; this
  // holds the two documents that were cut. The dates of the source itself
  // (when it was pinned, the PDF's date, the baseline commit) are facts an
  // author acts on, so the playbook's introduction and "Source and
  // authority" are not read here.
  const { sectionNamed } = await import('./corpus-words.mjs');
  const playbook = read('docs/subjects/chemistry.md');
  const firstHeading = playbook.indexOf('\n## ');
  const source = sectionNamed(playbook, 'Source and authority', 'docs/subjects/chemistry.md').text;
  const rules = playbook.slice(firstHeading).replace(source, '');
  assert.ok(rules.length < playbook.length - source.length + 1 && rules.includes('## Exercises'), 'the rules are read, without the source facts');
  // The 12–15 block's consolidation (December 2, 2026) cut the same marks
  // from the briefs and the Knowledge Check edition, and they are held too.
  // The 16–17 block's consolidation (December 4, 2026) adds the claim-pass
  // and consistency briefs, and the Anatomy and Physiology Knowledge Check
  // recipe, which lost its 26 dated "(Unit N, <date>)" tags then.
  const briefs = ['author.md', 'checker.md', 'solve.md', 'fix-check.md', 'run-facts-template.md', 'kc-run.md', 'kc-prompts/author.md', 'pass-reader.md',
    'claim-pass.md', 'consistency.md',
    // The 18–21 block's consolidation (December 13, 2026) adds the rest of the Knowledge Check prompts.
    'kc-prompts/README.md', 'kc-prompts/checker.md', 'kc-prompts/second-checker.md', 'kc-prompts/solver.md', 'kc-prompts/sweep.md']
    .map((name) => [`docs/briefs/chemistry/${name}`, read(`docs/briefs/chemistry/${name}`)]);
  const otherKits = [['docs/briefs/anatomy-physiology/kc-run.md', read('docs/briefs/anatomy-physiology/kc-run.md'), 'docs/history/anatomy-physiology.md'],
    // The Physics Knowledge Check kit, written December 26, 2026 with no such mark in it.
    ...['kc-run.md', 'kc-prompts/README.md', 'kc-prompts/author.md', 'kc-prompts/checker.md', 'kc-prompts/second-checker.md', 'kc-prompts/solver.md', 'kc-prompts/sweep.md']
      .map((name) => [`docs/briefs/physics/${name}`, read(`docs/briefs/physics/${name}`), 'docs/history/physics.md'])];
  for (const [name, text, history = 'docs/history/chemistry.md'] of [['docs/subjects/chemistry.md', rules], ['docs/briefs/chemistry/run.md', read('docs/briefs/chemistry/run.md')],
    ['docs/subjects/chemistry-inherited.md', read('docs/subjects/chemistry-inherited.md')], ...briefs,
    ['docs/knowledge-check-playbook-chemistry.md', read('docs/knowledge-check-playbook-chemistry.md')], ...otherKits]) {
    for (const [, what] of PROVENANCE_MARKS) {
      assert.deepEqual(provenanceFound(text).filter((mark) => mark.what === what).map((mark) => mark.found), [], `${name} holds ${what}: state the rule, and move the story to ${history}`);
    }
  }
});

test('the Physics playbook, its run recipe, and every Physics brief carry rules, not their history', async () => {
  // The Knowledge Check kit is held by the test above. This one holds the
  // playbook, the recipe, and the nine briefs a chapter run hands out: the
  // two whole-set consolidations of the Physics documents (December 27 and
  // 28, 2026) each found provenance by reading, and a test finds it sooner.
  // As for Chemistry, the playbook's introduction and "Source and authority"
  // hold the source's own dates and are not read.
  const { sectionNamed } = await import('./corpus-words.mjs');
  const playbook = read('docs/subjects/physics.md');
  const source = sectionNamed(playbook, 'Source and authority', 'docs/subjects/physics.md').text;
  const rules = playbook.slice(playbook.indexOf('\n## ')).replace(source, '');
  assert.ok(rules.includes('## Decided') && !rules.includes(source.slice(0, 200)), 'the rules are read, without the source facts');
  const briefs = ['run.md', 'author.md', 'checker.md', 'claim-pass.md', 'consistency.md', 'fix-check.md', 'render-reader.md', 'run-facts-template.md', 'solve.md', 'values.md'];
  const onDisk = readdirSync(new URL('docs/briefs/physics/', repositoryRoot)).filter((name) => name.endsWith('.md') && name !== 'kc-run.md');
  assert.deepEqual([...onDisk].sort(), [...briefs].sort(), 'every brief of docs/briefs/physics is read here, or (kc-run.md and kc-prompts/) by the test above');
  for (const [name, text] of [['docs/subjects/physics.md', rules], ['docs/subjects/physics-inherited.md', read('docs/subjects/physics-inherited.md')], ...briefs.map((brief) => [`docs/briefs/physics/${brief}`, read(`docs/briefs/physics/${brief}`)])]) {
    assert.deepEqual(provenanceFound(text).map((mark) => `${mark.what}: ${mark.found}`), [], `${name}: state the rule, and move the story to docs/history/physics.md`);
  }
  assert.equal(provenanceFound('- **A zero is exact** *(chapter 2)*, ruled December 27, 2026 (Derek).').length, 3, 'a date, a chapter tag, and a name are each found');
});

test('AGENTS.md, CLAUDE.md, the core playbook, and the architecture page carry rules, not their history', () => {
  for (const name of ['AGENTS.md', 'CLAUDE.md', 'docs/authoring-playbook.md', 'docs/architecture.md']) {
    assert.deepEqual(provenanceFound(read(name)).map((mark) => `${mark.what}: ${mark.found}`), [], `${name}: state the rule, and move the story to docs/history/authoring-playbook.md`);
  }
});

// ---- a tag names a check that exists ------------------------------------------

/** The Physics documents: the playbook, the page of what it takes from Chemistry, and every brief and prompt of its kit. */
function physicsDocuments() {
  const kit = new URL('docs/briefs/physics/', repositoryRoot);
  const briefs = readdirSync(kit).filter((name) => name.endsWith('.md')).map((name) => `docs/briefs/physics/${name}`);
  const prompts = readdirSync(new URL('kc-prompts/', kit)).filter((name) => name.endsWith('.md')).map((name) => `docs/briefs/physics/kc-prompts/${name}`);
  return ['docs/subjects/physics.md', 'docs/subjects/physics-inherited.md', ...briefs, ...prompts];
}

const TAG_KINDS = 'browser tests?|lints?|gates?|tests?';
/** Every parenthesis of a document that opens as a gate tag does: "(lint", "(gate", "(test", "(browser test", then a space, a colon, a comma, or the closing parenthesis. One level of parentheses inside it is read. */
function gateTags(text) {
  const flat = text.replace(/\s+/g, ' ');
  return [...flat.matchAll(new RegExp(`\\((?:${TAG_KINDS})(?=[ :,)])(?:[^()]|\\([^()]*\\))*\\)`, 'g'))].map((match) => match[0]);
}
/** The check a tag names: the backticked word directly after its kind. */
const tagName = (tag) => new RegExp(`^\\((?:${TAG_KINDS})[:,]? \`([^\`]+)\``).exec(tag)?.[1] ?? null;

test('in the Physics documents every "(lint …)", "(gate …)", and "(test …)" tag names a check, and the check exists', () => {
  // docs/briefs/consolidate.md, "How a rule is written", rule 3. The second
  // readers of the two Physics consolidations found 19 tags that claimed a
  // check that was not there or held less than the tag said. A tag that
  // names its check can be looked up: a function or a rule's id in the code,
  // an `npm run` script, or a file. What the check HOLDS is still read by
  // the drift reader at a block's end; that it exists is held here.
  const scripts = Object.keys(JSON.parse(read('package.json')).scripts);
  const code = [];
  const walk = (directory) => {
    for (const entry of readdirSync(new URL(directory, repositoryRoot), { withFileTypes: true })) {
      if (entry.isDirectory()) walk(`${directory}${entry.name}/`);
      else if (/\.(?:mjs|js|py|html|json)$/.test(entry.name)) code.push(read(`${directory}${entry.name}`));
    }
  };
  for (const directory of ['tools/', 'tests/', 'layouts/', 'assets/js/']) walk(directory);
  const source = code.join('\n');
  const exists = (name) => scripts.includes(name)
    || (/^[\w./-]+\.\w+$/.test(name) && existsSync(new URL(name, repositoryRoot)))
    || new RegExp(`(?<![\\w-])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(source);
  let tags = 0;
  for (const file of physicsDocuments()) {
    for (const tag of gateTags(read(file))) {
      tags += 1;
      const name = tagName(tag);
      assert.ok(name, `${file}: the tag ${tag} names no check — write it as (lint \`name\`) or (lint \`name\`: the part it holds), the name a function, a rule's id, an npm script, or a file`);
      assert.ok(exists(name), `${file}: the tag ${tag} names \`${name}\`, which is no npm script, no file, and nowhere in tools/, tests/, layouts/, or assets/js/ — a check that was renamed or never written`);
    }
  }
  assert.ok(tags >= 40, `the Physics documents' tags are read (${tags})`);
  // The reader itself: a tag over two lines, a part after the name, and the two faults.
  assert.deepEqual(gateTags('a rule (lint\n`vector-typing-line`: its words (and its place)) and (gate) and (the lint says) and (tests of a rule: none)'),
    ['(lint `vector-typing-line`: its words (and its place))', '(gate)', '(tests of a rule: none)']);
  assert.equal(tagName('(lint `vector-typing-line`: its words)'), 'vector-typing-line');
  assert.equal(tagName('(gate: `verify:source-keys`)'), 'verify:source-keys');
  assert.equal(tagName('(browser test `tests/sidebar.spec.mjs`)'), 'tests/sidebar.spec.mjs');
  assert.equal(tagName('(lint)'), null);
  assert.equal(tagName('(lint: `\\bar`)'), '\\bar', 'a tag that opens with the refused text names it as its check, and the lookup refuses it');
  assert.ok(exists('verify:source-keys') && exists('tools/build/documentation.test.mjs') && !exists('noSuchCheckAnywhere'.split('').reverse().join('')));
});

// ---- what Chemistry inherits -------------------------------------------------

test('the page of what Chemistry inherits names live originals, and the author and checker are sent to it and not to the other playbooks', () => {
  // docs/subjects/chemistry-inherited.md states once what the book takes
  // from the core, life-sciences, and math playbooks, so an author reads one
  // page in place of about 13,000 words of three. It restates rules that
  // live elsewhere, so each section ends with an "Originals:" line naming
  // where: a section renamed or removed there must fail here, and whoever
  // changes the original then looks at this page.
  const page = read('docs/subjects/chemistry-inherited.md');
  const FILES = { 'life-sciences.md': 'docs/subjects/life-sciences.md', 'math.md': 'docs/subjects/math.md', core: 'docs/authoring-playbook.md' };
  const originals = [...page.matchAll(/^Originals?: ((?:.+\n?)+)/gm)].map((match) => match[1].replace(/\s+/g, ' '));
  const headings = [...page.matchAll(/^## /gm)].length;
  assert.ok(headings >= 6 && originals.length === headings, `each of the ${headings} sections ends with its "Originals:" line (${originals.length})`);
  let named = 0;
  for (const line of originals) {
    // "life-sciences.md "A", "B"; core §3 "C"": each quoted name is looked for in the file named before it.
    for (const part of line.split(';')) {
      const file = Object.keys(FILES).find((key) => part.includes(key));
      const names = [...part.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
      if (!names.length) { assert.match(part, /core §\d/, `"${part.trim()}" names a section of the core by number`); continue; }
      assert.ok(file, `"${part.trim()}" says which playbook its sections are in`);
      const original = read(FILES[file]);
      for (const name of names) {
        named += 1;
        assert.ok(original.includes(name), `${FILES[file]} still has "${name}", which chemistry-inherited.md names as an original`);
      }
    }
  }
  assert.ok(named >= 12, `the originals are read (${named})`);
  const author = read('docs/briefs/chemistry/author.md');
  const readFirst = author.slice(author.indexOf('## 1. Read'), author.indexOf('## 2. Your sources'));
  assert.ok(readFirst.includes('docs/subjects/chemistry-inherited.md'), 'the author brief names the page in its reading list');
  for (const other of ['docs/subjects/life-sciences.md', 'docs/authoring-playbook.md', 'docs/subjects/math.md']) {
    assert.ok(!readFirst.includes(other), `the author's reading list no longer sends an author to ${other}`);
  }
  assert.ok(read('docs/briefs/chemistry/checker.md').includes('docs/subjects/chemistry-inherited.md'), 'the checker brief names the page');
});

// ---- what Physics takes from Chemistry -----------------------------------------

/** The bold openings of a page's bullets and numbered items: `[{ line, bold }]`. A star inside a code mark does not close one. */
function boldOpenings(text) {
  return [...text.matchAll(/^[ \t]*(?:[-*]|\d+\.)[ \t]+\*\*((?:[^*`]|`[^`]*`|\*(?!\*))+?)\*\*/gm)]
    .map((match) => ({ line: text.slice(0, match.index).split('\n').length, bold: match[1].replace(/\s+/g, ' ') }));
}

test('the page of what Physics takes from Chemistry names live originals and keeps each rule\'s opening words, and the author and checker are sent to it and not to those sections', async () => {
  const { sectionNamed } = await import('./corpus-words.mjs');
  // docs/subjects/physics-inherited.md states once what Physics 1 takes from
  // five sections of docs/subjects/chemistry.md, which stays the original. A
  // rule reworded there must be reworded here too, and nothing said so: a
  // rule's bold opening is the same words in both, so a rule renamed or
  // removed in chemistry.md fails here. (A change under an unchanged opening
  // is the drift reader's.)
  const PAGE = 'docs/subjects/physics-inherited.md';
  const TAKEN = ['The section page, in order', 'Exercises', 'Notation', 'Measured quantities', 'Figures'];
  const page = read(PAGE);
  const chemistry = read('docs/subjects/chemistry.md');
  const parts = page.split(/^## /m).slice(1);
  assert.deepEqual(parts.map((part) => part.split('\n', 1)[0]), TAKEN, 'the page has the five sections, in chemistry.md\'s order');
  for (const part of parts) {
    const title = part.split('\n', 1)[0];
    const last = part.trim().split(/\n\s*\n/).pop().replace(/\s+/g, ' ');
    assert.match(last, /^Originals: chemistry\.md "/, `${PAGE}: "${title}" ends with its "Originals:" line`);
    const names = [...last.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
    assert.equal(names[0], title, `${PAGE}: "${title}" names its own original first`);
    // (One heading: that text, or one that goes on after it, "Measured quantities: …".)
    for (const name of names) assert.doesNotThrow(() => sectionNamed(chemistry, name, 'docs/subjects/chemistry.md'), `chemistry.md still has the heading "${name}", which ${PAGE} names as an original`);
  }
  const original = chemistry.replace(/\s+/g, ' ');
  const openings = boldOpenings(page);
  assert.ok(openings.length >= 140, `the bold openings are read (${openings.length})`);
  for (const { line, bold } of openings) {
    assert.ok(original.includes(bold), `${PAGE}:${line}: "${bold}" is not in chemistry.md — a rule was reworded or removed there: read it and change this page to match`);
  }
  assert.deepEqual(boldOpenings('- **A `**bold**` mark\n  here** and\n1. **Two.** x\nplain **three**').map((entry) => entry.bold), ['A `**bold**` mark here', 'Two.'], 'the reader itself');
  // The two readers: sent to the page, and to none of the five sections in chemistry.md.
  const author = read('docs/briefs/physics/author.md');
  const checker = read('docs/briefs/physics/checker.md');
  const lists = {
    'docs/briefs/physics/author.md §1': author.slice(author.indexOf('## 1. Read'), author.indexOf('\n## ', author.indexOf('## 1. Read') + 5)),
    'docs/briefs/physics/checker.md "Then read"': checker.slice(checker.indexOf('Then read **your reading files**'), checker.indexOf('\n## 1. Enumerate')),
  };
  for (const [name, list] of Object.entries(lists)) {
    assert.ok(list.length > 500, `${name} is read`);
    assert.ok(list.includes(`\`${PAGE}\`, whole`), `${name} sends the reader to ${PAGE}, whole`);
    for (const title of TAKEN) assert.ok(!list.replace(/\s+/g, ' ').replace(/`docs\/subjects\/calculus\.md`, "Figures"/, '').includes(`"${title}"`), `${name} sends the reader to "${title}", which ${PAGE} states`);
  }
});

// Condensed structural formulas (Chemistry 2e chapter 20, December 10, 2026):
// the playbook's verdict table is what the grader does, its example item's
// key is a key, the guide it quotes is the field's, and the Exercises table,
// the `name` row, and "Not read by these forms" say what the form changed.
test('the playbook\'s condensed-formula table is what the grader does, and the playbook names the form where an author looks', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const heading = chem.indexOf('### Condensed structural formulas: `answerForm="condensed"`');
  assert.ok(heading > 0, 'the section is found');
  const section = chem.slice(heading, chem.indexOf('\n### ', heading + 10));
  const after = section.slice(section.indexOf('| Typed | Against | Verdict | Feedback |')).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 14, `the table's rows are read (${rows.length})`);
  let key = null;
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdictCell, feedbackCell] = row.split('|').slice(1, -1).map((cell) => cell.trim());
    const named = /^`([^`]+)`$/.exec(againstCell);
    if (named) key = named[1];
    else assert.equal(againstCell, 'the same key', row.slice(0, 60));
    const form = /⟶/.test(key) ? 'equation' : 'condensed';
    assert.equal(chemKeyProblem(key, form, '', { written: false }), null, key);
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const verdict = checkChem(typed, key, { form });
      assert.equal(verdict.status, verdictCell, `${typed} against ${key}`);
      if (/^"/.test(feedbackCell)) assert.ok(verdict.message && feedbackCell.includes(verdict.message), `the row quotes the feedback for ${typed}: ${verdict.message}`);
      if (!verdict.message) assert.ok(!/^"/.test(feedbackCell), `${typed} gets no message, and the row quotes none`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 32, `the table's typed responses are read (${typedRead})`);
  const keys = [...section.matchAll(/answer="([^"]+)"\n\s*answerForm="condensed"/g)].map((match) => match[1]);
  assert.ok(keys.length >= 1);
  for (const printed of keys) assert.equal(chemKeyProblem(printed, 'condensed'), null, printed);
  // The guides the section quotes are the field's own.
  const component = read('assets/js/components/text/text-in.js');
  const guide = Object.fromEntries([...(/const GUIDE = \{([\s\S]*?)\n\};/.exec(component)[1]).matchAll(/^\s*'?([\w-]+)'?: '([^']*)',$/gm)].map((m) => [m[1], m[2]]));
  const flat = section.replace(/\s+/g, ' ');
  assert.ok(flat.includes(`("${guide.condensed}")`), 'the condensed guide is quoted');
  assert.ok(flat.includes(`"${guide['equation-condensed']}"`), 'the equation guide for a key with a bond is quoted');
  assert.ok(flat.includes(`"${guide['equation-condensed-ionic']}"`), 'the equation guide for a condensed key with a charge is quoted');
  assert.match(component, /if \(form === 'equation' && \/\[=≡\]\/\.test\(key\)\) return GUIDE\['equation-condensed'\];/);
  // The Exercises table and the Shape rows name it; the name row holds the organic rule; "Not read" no longer lists it.
  assert.match(chem, /^\| `condensed` \| a condensed structural formula/m);
  assert.match(chem, /^### `condensed`$/m);
  assert.match(chem, /\*\*An organic compound's name is keyed as the book writes it\*\*/);
  const notRead = /\*\*Not read by these forms\*\*[^\n]*(?:\n {2}[^\n]*)*/.exec(chem)[0].replace(/\s+/g, ' ');
  assert.match(notRead, /a nuclear equation with both\s+numbers on every nuclide has its own form \("Nuclear equations"\)/);
  assert.match(notRead, /A condensed structural formula has its own form \("Condensed structural formulas"\)/);
});

// A formula field keyed with a nuclide or a particle shows the line that says
// how a nuclide is typed, and it agrees with the stem's closing: the
// both-numbers line where the closing asks for the atomic number after an
// underscore, the mass-number line where it asks for the mass number alone,
// each with the charge where the key carries one (rendered-page readers of
// 21.1 and 21.2, December 11, 2026: the compound line stood under them).
test('a formula field keyed with a nuclide shows the nuclide guide its stem\'s closing agrees with', async () => {
  const component = read('assets/js/components/text/text-in.js');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const { checkChem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const guides = Object.fromEntries([...(/const GUIDE = \{([\s\S]*?)\n\};/.exec(component)[1]).matchAll(/^\s*'?([\w-]+)'?: '([^']*)',$/gm)].map((m) => [m[1], m[1]]));
  const guideFor = new Function('GUIDE', 'equationHasStructure', `${/function guideFor\(form, answer = ''\) \{[\s\S]*?\n\}/.exec(component)[0]}; return guideFor;`)(guides, () => false);
  assert.equal(guideFor('formula', '²³₁₁Na'), 'formula-nuclide');
  assert.equal(guideFor('formula', '⁰₋₁e'), 'formula-nuclide');
  assert.equal(guideFor('formula', '⁴⁵₂₅Mn⁺'), 'formula-nuclide-charge');
  assert.equal(guideFor('formula', '¹³³Cs⁺'), 'formula-isotope-charge');
  assert.equal(guideFor('formula', '¹⁴C'), 'formula-isotope');
  assert.equal(guideFor('formula', 'SO₄²⁻'), 'formula');
  const text = Object.fromEntries([...(/const GUIDE = \{([\s\S]*?)\n\};/.exec(component)[1]).matchAll(/^\s*'?([\w-]+)'?: '([^']*)',$/gm)].map((m) => [m[1], m[2]]));
  let nuclides = 0;
  for (const file of walkMarkdown(fileURLToPath(new URL('content/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    if (!markdown.includes('answerForm="formula"')) continue;
    for (const item of pageItems(markdown)) {
      if (item.type !== 'textin' || item.form !== 'formula') continue;
      const name = guideFor('formula', item.answer);
      if (!name.startsWith('formula-nuclide') && !name.startsWith('formula-isotope')) continue;
      nuclides += 1;
      const at = `${relative(repositoryRootPath, file)}:${item.line}`;
      if (/after an underscore/.test(item.question)) assert.ok(name.startsWith('formula-nuclide'), `${at}: the closing asks for both numbers, the guide is ${name}`);
      else if (/mass number before the symbol/.test(item.question)) assert.ok(name.startsWith('formula-isotope'), `${at}: the closing asks for the mass number alone, the guide is ${name}`);
      // The guide's example is not the item's key.
      const example = /: (\S+)\.$/.exec(text[name])[1];
      assert.notEqual(checkChem(example, item.answer, { form: 'formula' }).status, 'correct', `${at}: the guide's example ${example} is the key`);
    }
  }
  assert.ok(nuclides >= 20, `the nuclide fields are read (${nuclides})`);
});

// An equation field's guide asks for condensed formulas wherever the key is
// written in them (gate, December 10, 2026): a bond drawn, or a species the
// grader reads as a structure with no charge and no state in the key — 20.1's
// pentane combustion had the ionic line, which shows a charge.
test('an equation field keyed in condensed formulas shows the condensed guide, and an ionic or inorganic one keeps the ionic guide', async () => {
  const component = read('assets/js/components/text/text-in.js');
  const { equationHasStructure } = await import('../../assets/js/lib/text/check-chem.mjs');
  const guides = { equation: 'ionic', 'equation-condensed': 'condensed', 'equation-condensed-ionic': 'both' };
  const guideFor = new Function('GUIDE', 'equationHasStructure', `${/function guideFor\(form, answer = ''\) \{[\s\S]*?\n\}/.exec(component)[0]}; return guideFor;`)(guides, equationHasStructure);
  assert.equal(guideFor('equation', 'CH₃CH₂CH₂CH₂CH₃ + 8O₂ ⟶ 5CO₂ + 6H₂O'), 'condensed');
  assert.equal(guideFor('equation', 'CH₃CH₂OH ⟶ CH₂=CH₂ + H₂O'), 'condensed');
  assert.equal(guideFor('equation', 'CH₃CO₂H(aq) ⟶ H⁺(aq) + CH₃CO₂⁻(aq)'), 'ionic');
  // A condensed key with a charge gets the line that says both (gate, December 11, 2026).
  assert.equal(guideFor('equation', 'CH₃NH₂ + H₃O⁺ ⟶ CH₃NH₃⁺ + H₂O'), 'both');
  assert.equal(guideFor('equation', 'NH₃ + OCH₃⁻ ⟶ NH₂⁻ + CH₃OH'), 'both');
  assert.equal(guideFor('equation', 'CH₂=CHCOOH + OH⁻ ⟶ CH₂=CHCOO⁻ + H₂O'), 'both');
  assert.equal(guideFor('equation', 'NH₃ + H₃O⁺ ⟶ NH₄⁺ + H₂O'), 'ionic');
  const both = /'equation-condensed-ionic': '([^']*)'/.exec(component)[1];
  const lines = /'equation-condensed': '([^']*)'/.exec(component)[1];
  for (const piece of ['a double bond as = and a triple bond as #', 'a charge after ^', 'the arrow as ->', 'The state symbols (s), (l), (g), and (aq) are optional.']) assert.ok(both.includes(piece), piece);
  assert.ok(lines.includes('a double bond as = and a triple bond as #'));
  assert.equal(guideFor('equation', 'ZnCO₃(s) + 2CH₃COOH(aq) ⟶ Zn(CH₃COO)₂(aq) + CO₂(g) + H₂O(l)'), 'ionic');
  assert.equal(guideFor('equation', 'C₅H₁₂ + 8O₂ ⟶ 5CO₂ + 6H₂O'), 'ionic');
  assert.equal(guideFor('equation', '2H₂ + O₂ ⟶ 2H₂O'), 'ionic');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  let fields = 0;
  for (const file of walkMarkdown(fileURLToPath(new URL('content/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    if (!markdown.includes('answerForm="equation"')) continue;
    for (const item of pageItems(markdown)) {
      if (item.type !== 'textin' || item.form !== 'equation') continue;
      fields += 1;
      // A stem that asks for condensed formulas is shown a line that says how
      // to type one; a key with a charge, a line that says how to type a
      // charge; a field that needs both, the one line that says both.
      const at = `${relative(repositoryRootPath, file)}:${item.line} ${item.answer}`;
      const condensed = /condensed/i.test(item.question);
      const charged = /[⁺⁻]/.test(item.answer);
      if (condensed && charged) assert.equal(guideFor('equation', item.answer), 'both', at);
      else if (condensed) assert.equal(guideFor('equation', item.answer), 'condensed', at);
      else if (charged) assert.ok(['ionic', 'both'].includes(guideFor('equation', item.answer)), at);
    }
  }
  assert.ok(fields >= 150, `the content's equation fields are read (${fields})`);
});

// A locant-free parent takes the locant 1 (gate, December 10, 2026): the
// `name` rule's table is what the word grader does.
test('the playbook\'s locant-1 table for organic names is what the grader does', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { gradeText } = await import('../../assets/js/lib/text/check-text.mjs');
  const start = chem.indexOf('**A parent the book writes with no locant takes the locant 1**');
  assert.ok(start > 0, 'the rule is found');
  const tableAt = chem.indexOf('| Typed | Against | Verdict |\n', start);
  assert.ok(tableAt > start && tableAt - start < 1200, 'the table follows the rule');
  const rows = chem.slice(tableAt).split('\n').slice(2);
  const body = rows.slice(0, rows.findIndex((line) => !line.startsWith('|')));
  assert.ok(body.length >= 10, `the table's rows are read (${body.length})`);
  let typedRead = 0;
  for (const row of body) {
    const [typedCell, againstCell, verdictCell] = row.split('|').slice(1, -1).map((cell) => cell.trim());
    const key = /^`([^`]+)`$/.exec(againstCell)[1];
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      assert.equal(gradeText(typed, key).status, verdictCell, `${typed} against ${key}`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 19, `the table's typed names are read (${typedRead})`);
});

// An ether's common name of two groups in either order (gate, December 10,
// 2026): the `name` rule's second table is what the word grader does.
test('the playbook\'s ether-name table is what the grader does', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { gradeText } = await import('../../assets/js/lib/text/check-text.mjs');
  const start = chem.indexOf('**An ether\'s common name of two different groups takes them in either');
  assert.ok(start > 0, 'the rule is found');
  const tableAt = chem.indexOf('| Typed | Against | Verdict |\n', start);
  assert.ok(tableAt > start && tableAt - start < 800, 'the table follows the rule');
  const rows = chem.slice(tableAt).split('\n').slice(2);
  const body = rows.slice(0, rows.findIndex((line) => !line.startsWith('|')));
  assert.ok(body.length >= 8, `the table's rows are read (${body.length})`);
  let typedRead = 0;
  for (const row of body) {
    const [typedCell, againstCell, verdictCell] = row.split('|').slice(1, -1).map((cell) => cell.trim());
    const key = /^`([^`]+)`$/.exec(againstCell)[1];
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      assert.equal(gradeText(typed, key).status, verdictCell, `${typed} against ${key}`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 16, `the table's typed names are read (${typedRead})`);
});

test('no typing example shown beside a condensed field is a keyed structure, and the form sentence\'s examples are none', async () => {
  const { checkChem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const { CONDENSED_EXAMPLES } = await import('../../assets/js/lib/text/check-condensed.mjs');
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const component = read('assets/js/components/text/text-in.js');
  const guide = Object.fromEntries([...(/const GUIDE = \{([\s\S]*?)\n\};/.exec(component)[1]).matchAll(/^\s*'?([\w-]+)'?: '([^']*)',$/gm)].map((m) => [m[1], m[2]]));
  const examples = [/: (\S+)\.$/.exec(guide.condensed)[1], /: (.+?)\. The state/.exec(guide['equation-condensed'])[1], ...CONDENSED_EXAMPLES];
  assert.deepEqual(examples.slice(0, 2), ['CH3CH(CH3)CH=CH2', 'CH3CH=CH2 + Br2 -> CH3CHBrCH2Br']);
  const keys = [];
  for (const file of walkMarkdown(fileURLToPath(new URL('content/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    if (!markdown.includes('answerForm=')) continue;
    for (const item of pageItems(markdown)) if (item.type === 'textin' && ['condensed', 'equation'].includes(item.form)) keys.push({ file, ...item });
  }
  for (const example of examples) {
    for (const key of keys) {
      assert.notEqual(checkChem(example, key.answer, { form: key.form }).status, 'correct', `${relative(repositoryRootPath, key.file)}:${key.line} is keyed ${key.answer}, the example ${example}`);
    }
  }
});

// Nuclear equations (Chemistry 2e chapter 21, December 11, 2026): the
// playbook's verdict table is what the grader does, its example item's key is
// a key, the guides it quotes are the field's, the guides' example is no
// item's key, and the Exercises table, the Shape rows, and the `nuclide` row
// say what the form changed.
test('the playbook\'s nuclear-equation table is what the grader does, and the playbook names the form where an author looks', async () => {
  const chem = read('docs/subjects/chemistry.md');
  const { checkChem, chemKeyProblem } = await import('../../assets/js/lib/text/check-chem.mjs');
  const heading = chem.indexOf('### Nuclear equations: `answerForm="nuclear"`');
  assert.ok(heading > 0, 'the section is found');
  assert.ok(heading > chem.indexOf('### Condensed structural formulas: `answerForm="condensed"`'), 'it follows the condensed section');
  const section = chem.slice(heading, chem.indexOf('\n### ', heading + 10));
  const after = section.slice(section.indexOf('| Typed | Against | Verdict | Feedback |')).split('\n').slice(2);
  const rows = after.slice(0, after.findIndex((line) => !line.startsWith('|')));
  assert.ok(rows.length >= 15, `the table's rows are read (${rows.length})`);
  let key = null;
  let typedRead = 0;
  for (const row of rows) {
    const [typedCell, againstCell, verdictCell, feedbackCell] = row.split('|').slice(1, -1).map((cell) => cell.trim());
    const named = /^`([^`]+)`$/.exec(againstCell);
    if (named) key = named[1];
    else assert.equal(againstCell, 'the same key', row.slice(0, 60));
    assert.equal(chemKeyProblem(key, 'nuclear'), null, key);
    for (const [, typed] of typedCell.matchAll(/`([^`]+)`/g)) {
      const verdict = checkChem(typed, key, { form: 'nuclear' });
      assert.equal(verdict.status, verdictCell, `${typed} against ${key}`);
      if (/^"/.test(feedbackCell)) assert.ok(verdict.message && feedbackCell.includes(verdict.message), `the row quotes the feedback for ${typed}: ${verdict.message}`);
      if (!verdict.message) assert.ok(!/^"/.test(feedbackCell), `${typed} gets no message, and the row quotes none`);
      typedRead += 1;
    }
  }
  assert.ok(typedRead >= 24, `the table's typed responses are read (${typedRead})`);
  const keys = [...section.matchAll(/answer="([^"]+)"\n\s*answerForm="nuclear"/g)].map((match) => match[1]);
  assert.ok(keys.length >= 1);
  for (const printed of keys) assert.equal(chemKeyProblem(printed, 'nuclear'), null, printed);
  const component = read('assets/js/components/text/text-in.js');
  const guide = Object.fromEntries([...(/const GUIDE = \{([\s\S]*?)\n\};/.exec(component)[1]).matchAll(/^\s*'?([\w-]+)'?: '([^']*)',$/gm)].map((m) => [m[1], m[2]]));
  const flat = section.replace(/\s+/g, ' ');
  assert.ok(flat.includes(`("${guide.nuclear}"`), 'the nuclear guide is quoted');
  assert.ok(flat.includes(guide['nuclear-greek'].slice(guide.nuclear.length).trim()), 'the Greek-word sentence is quoted');
  assert.match(component, /if \(form === 'nuclear'\) return GUIDE\[\/\[αβγ\]\/\.test\(key\) \? 'nuclear-greek' : 'nuclear'\];/);
  // The Exercises table, the Shape rows, and the nuclide row name it.
  assert.match(chem, /^\| `nuclear` \| a nuclear equation, every nuclide with both numbers/m);
  assert.match(chem, /^### `nuclear`$/m);
  assert.ok(chem.indexOf('### `nuclear`') > chem.indexOf('### `condensed`') && chem.indexOf('### `nuclear`') < chem.indexOf('### `equation`'), 'the row stands in the table\'s order');
  assert.match(chem, /\*\*A particle is keyed as the book's table prints it\*\*/);
  // The guide's example is no item's key.
  const { pageItems } = await import('../verify/verify-source-keys.mjs');
  const example = /->: (.+?)\. /.exec(guide.nuclear)[1];
  // The coefficient-and-sign sentence stands under every nuclear field
  // (never one chosen by the key, which would tell its shape), and its
  // fragments are no key and no species of any key, coefficient and all.
  assert.match(guide.nuclear, /\. Type a coefficient before the \^ and an electron’s or positron’s atomic number with its sign: 2\^2_1H, \^0_-1\.$/);
  const fragments = /with its sign: (.+?), (.+?)\.$/.exec(guide.nuclear).slice(1);
  assert.deepEqual(fragments, ['2^2_1H', '^0_-1']);
  for (const file of walkMarkdown(fileURLToPath(new URL('content/', repositoryRoot)))) {
    const markdown = readFileSync(file, 'utf8');
    if (!/answerForm="(?:nuclear|formula)"/.test(markdown)) continue;
    for (const item of pageItems(markdown)) {
      if (item.type === 'textin' && item.form === 'nuclear') assert.notEqual(checkChem(example, item.answer, { form: 'nuclear' }).status, 'correct', `${relative(repositoryRootPath, file)}:${item.line} is keyed with the guide's example`);
      if (item.type === 'textin' && ['nuclear', 'formula'].includes(item.form)) {
        const species = String(item.answer).split(/\s*(?:\+|⟶|->)\s*/).map((one) => one.trim());
        for (const [fragment, printed] of [['2^2_1H', '2²₁H'], ['^0_-1', '⁰₋₁']]) {
          assert.ok(!species.includes(printed), `${relative(repositoryRootPath, file)}:${item.line} prints the guide's ${fragment} as a species`);
          assert.notEqual(checkChem(fragment, item.answer, { form: item.form }).status, 'correct', `${relative(repositoryRootPath, file)}:${item.line} is keyed with the guide's ${fragment}`);
        }
      }
    }
  }
  assert.notEqual(checkChem(example, '²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n', { form: 'nuclear' }).status, 'correct');
  // The grader reads what the sentence teaches: a coefficient before the ^, a signed atomic number.
  assert.equal(checkChem('2^2_1H -> ^4_2He', '²₁H + ²₁H ⟶ ⁴₂He', { form: 'nuclear' }).status, 'correct');
  assert.equal(checkChem('^1_1p -> ^1_0n + ^0_+1e', '¹₁p ⟶ ¹₀n + ⁰₊₁e', { form: 'nuclear' }).status, 'correct');
  assert.equal(checkChem('^1_0n -> ^1_1p + ^0_-1e', '¹₀n ⟶ ¹₁p + ⁰₋₁e', { form: 'nuclear' }).status, 'correct');
});
