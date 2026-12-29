/**
 * The answer shapes Physics 1's Chapter 4 brought to the two source gates
 * (gate round 1, December 24, 2026), each on the pinned module with the
 * page's own stem: the right key confirmed, the wrong ones refused, and the
 * item a part owes reported when it is cut. ROWS holds the fill-ins, so each
 * also shows that its stem, with what the page adds to it, is read as its own
 * exercise. The keys the page corrects (errata 5917 to 5927) are judged as a
 * page, with and without their DISCLOSED_DEVIATIONS entries.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { alignmentsApart, answerDrawings, atMoment, bracketedVector, equationsSet, extremeClause, keyedUnits, measuredQuantities, trigNames } from '../lib/keyed-units.mjs';
import { DISCLOSED_DEVIATIONS, gateState, judgeKeyedUnit, judgeSectionPage, pageItems } from './verify-source-keys.mjs';
import { DRAWINGS_NOT_SHOWN, WORKING_VALUES, coverage, sourceExercises, staleDrawings, staleWorking } from './verify-source-coverage.mjs';

const S = String.raw;
const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');
const DIRECTORY = 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions';
const NAMES = { m58289: '01-displacement-and-velocity-vectors', m58290: '02-acceleration-vector', m58291: '03-projectile-motion', m58292: '04-uniform-and-nonuniform-circular-motion', m58293: '05-relative-motion-in-one-and-two-dimensions' };

const F2 = 'sig-figs:2 last-digit:0';
const F3 = 'sig-figs:3 last-digit:0';
const fillin = (question, answer, form = '') => `{{< fillin question="${question}" answer="${answer}" answerForm="${form}" hint="h" >}}\n`;
const choice = (question, answer, options) => `{{< multiplechoice question="${question}" answer="${answer}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
const selfcheck = (question, model) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n{{< /selfcheck >}}\n`;
const drawing = (stem) => `{{< mediafigure src="physics-1/${stem}" kind="diagram" alt="a" >}}\n{{< /mediafigure >}}`;

const unitsOf = (id, scope = 'section') => keyedUnits(moduleXml(id), { scope });
/** The keys gate's verdict on each item of a fragment. */
const keys = (id, markdown, scope = 'section') => {
  const units = unitsOf(id, scope);
  return pageItems(markdown).map((item) => judgeKeyedUnit(item, units, { file: `${DIRECTORY}/${NAMES[id]}.md` }));
};
const statuses = (...args) => keys(...args).map((verdict) => verdict?.status ?? null);
/** The coverage gate's verdict on one unit of a module, by id. */
const cover = (id, unit, markdown, { scope = 'section', ...options } = {}) => coverage(markdown, sourceExercises(moduleXml(id), { scope }), { keyedOnly: true, ...options }).find((row) => row.id === unit);
const covered = (...args) => cover(...args).status;
/** The keys gate's failures on a fragment judged as its own page. */
const failures = (id, markdown, { deviations = [], review = false } = {}) => {
  const state = gateState(root, deviations);
  const section = { book: 'physics-1', localPath: `${DIRECTORY}/${review ? 'chapter-review' : NAMES[id]}.md`, sourceSection: review ? '4.review' : `4.${Number(id.slice(1)) - 58288}`, ...(review ? { sourceChapter: '4' } : {}), moduleId: id };
  judgeSectionPage(state, section, markdown, moduleXml(id));
  return state.failures.map(({ detail }) => detail.split('\n')[0]).filter((detail) => !/footer lacks/.test(detail));
};
/** Every phrase of `want` once, in a list of failures. */
const refused = (list, pattern) => assert.ok(list.length === 1 && pattern.test(list[0]), JSON.stringify(list));

/* name, module, scope, exercise, stem, key, form, wrong keys */
const ROWS = [
  ['4.1 CYU', 'm58289', 'section', 'fs-id1165038192575(a)', S`The position function of a particle is $\vec{\mathbf{r}}(t) = 3.0t^3\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}}$. (Position is in meters and time is in seconds.) What is the instantaneous velocity at $t$ = 3 s? Enter the instantaneous velocity as a vector, in m/s.`, S`\langle 81,0\rangle`, 'sig-figs:2 last-digit:0', [S`\langle 84,0\rangle`, S`\langle 0,81\rangle`]],
  ['4.1 P19', 'm58289', 'section', 'fs-id1165038184323', S`The 18th hole at Pebble Beach Golf Course is a dogleg to the left of length 496.0 m. The fairway off the tee is taken to be the *x* direction. A golfer hits his tee shot a distance of 300.0 m, corresponding to a displacement $\Delta\vec{\mathbf{r}}_1 = 300.0\ \text{m}\ \hat{\mathbf{i}}$, and hits his second shot 189.0 m with a displacement $\Delta\vec{\mathbf{r}}_2 = 172.0\ \text{m}\ \hat{\mathbf{i}} + 80.3\ \text{m}\ \hat{\mathbf{j}}$. What is the final displacement of the golf ball from where it started? Enter the $x$-component of the total displacement in meters.`, S`472.0`, 'sig-figs:4 last-digit:0', [S`80.3`, S`472.1`, S`-472.0`, S`300.0`]],
  ['4.1 P19', 'm58289', 'section', 'fs-id1165038184323', S`The 18th hole at Pebble Beach Golf Course is a dogleg to the left of length 496.0 m. The fairway off the tee is taken to be the *x* direction. A golfer hits his tee shot a distance of 300.0 m, corresponding to a displacement $\Delta\vec{\mathbf{r}}_1 = 300.0\ \text{m}\ \hat{\mathbf{i}}$, and hits his second shot 189.0 m with a displacement $\Delta\vec{\mathbf{r}}_2 = 172.0\ \text{m}\ \hat{\mathbf{i}} + 80.3\ \text{m}\ \hat{\mathbf{j}}$. What is the final displacement of the golf ball from where it started? Enter the $y$-component of the total displacement in meters.`, S`80.3`, 'sig-figs:3 last-digit:0', [S`472`, S`80.4`, S`-80.3`]],
  ['4.1 P21', 'm58289', 'section', 'fs-id1165038192922', S`A cyclist rides 5.0 km due east, then 10.0 km $20^\circ$ west of north. From this point she rides 8.0 km due west. What is the final displacement from where the cyclist started? Take the $x$-axis to the east and the $y$-axis to the north. Enter the final displacement as a vector, in kilometers.`, S`\langle -6.4,9.4\rangle`, 'sig-figs:2 last-digit:0', [S`\langle 6.4,9.4\rangle`, S`\langle 9.4,-6.4\rangle`]],
  ['4.1 P23', 'm58289', 'section', 'fs-id1165038198131(a)', S`The position of a particle is $\vec{\mathbf{r}}(t) = (4.0t^2\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}} + 2.0t^3\hat{\mathbf{k}})$ m. What is the velocity of the particle at 0 s and at 1.0 s? Enter the velocity at $t$ = 0 s as a vector, in m/s.`, S`\langle 0,0,0\rangle`, '', [S`\langle 8.0,0,6.0\rangle`]],
  ['4.1 P23', 'm58289', 'section', 'fs-id1165038198131(a)', S`The position of a particle is $\vec{\mathbf{r}}(t) = (4.0t^2\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}} + 2.0t^3\hat{\mathbf{k}})$ m. What is the velocity of the particle at 0 s and at 1.0 s? Enter the velocity at $t$ = 1.0 s as a vector, in m/s.`, S`\langle 8.0,0,6.0\rangle`, 'sig-figs:2 last-digit:0', [S`\langle 8.0,6.0,0\rangle`, S`\langle 4.0,0,2.0\rangle`, S`\langle 0,0,0\rangle`]],
  ['4.1 P23', 'm58289', 'section', 'fs-id1165038198131(b)', S`The position of a particle is $\vec{\mathbf{r}}(t) = (4.0t^2\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}} + 2.0t^3\hat{\mathbf{k}})$ m. What is the average velocity between 0 s and 1.0 s? Enter the average velocity as a vector, in m/s.`, S`\langle 4.0,0,2.0\rangle`, 'sig-figs:2 last-digit:0', [S`\langle 8.0,0,6.0\rangle`]],
  ['4.1 P25', 'm58289', 'section', 'fs-id1165038218957', S`The F-35B Lighting II is a short-takeoff and vertical landing fighter jet. If it does a vertical takeoff to 20.00-m height above the ground and then follows a flight path angled at $30^\circ$ with respect to the ground for 20.00 km, what is the final displacement? Take $\hat{\mathbf{i}}$ horizontal, in the direction of the flight, and $\hat{\mathbf{j}}$ upward. Enter the final displacement as a vector, in meters.`, S`\langle 1.7\times10^{4},1.0\times10^{4}\rangle`, 'sig-figs:2 last-digit:0', [S`\langle 1.0\times10^{4},1.7\times10^{4}\rangle`, S`\langle 1.7\times10^{3},1.0\times10^{4}\rangle`, S`\langle 1.8\times10^{4},1.0\times10^{4}\rangle`, S`\langle 1.7\times10^{4},-1.0\times10^{4}\rangle`]],
  ['4.2 P27', 'm58290', 'section', 'fs-id1165038340004(a)', S`A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t$ = 0, its position and velocity are zero. What are the particle’s position and velocity as functions of time? Enter the position $\vec{\mathbf{r}}(t)$ as a vector, in meters, with its components as expressions in $t$.`, S`\langle 2.0t^{2},1.5t^{2}\rangle`, '', [S`\langle 4.0t,3.0t\rangle`, S`\langle 2.0t^{2},2.5t^{2}\rangle`, S`\langle 1.5t^{2},2.0t^{2}\rangle`]],
  ['4.2 P27', 'm58290', 'section', 'fs-id1165038340004(a)', S`A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t$ = 0, its position and velocity are zero. What are the particle’s position and velocity as functions of time? Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, in m/s, with its components as expressions in $t$.`, S`\langle 4.0t,3.0t\rangle`, '', [S`\langle 2.0t^{2},1.5t^{2}\rangle`, S`\langle 3.0t,4.0t\rangle`]],
  ['4.2 P27', 'm58290', 'section', 'fs-id1165038340004(b)', S`A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t$ = 0, its position and velocity are zero. Find the equation of the path of the particle. Enter $y$ as an expression in $x$.`, S`\frac{3}{4}x`, '', [S`\frac{4}{3}x`, S`\frac{3}{2}x`, S`\frac{1}{2}x`, S`-\frac{3}{4}x`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(a)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the velocity as a function of time? Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, in m/s, with its components as expressions in $t$.`, S`\langle 6.0t,-21t^{2},10t^{-3}\rangle`, '', [S`\langle 6.0t,21t^{2},10t^{-3}\rangle`, S`\langle 6.0,-42t,-30t^{-4}\rangle`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(b)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the acceleration as a function of time? Enter the acceleration $\vec{\mathbf{a}}(t)$ as a vector, in m/s², with its components as expressions in $t$.`, S`\langle 6.0,-42t,-30t^{-4}\rangle`, '', [S`\langle 6.0,-42t,30t^{-4}\rangle`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(c)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the particle’s velocity at $t$ = 2.0 s? Enter the $x$-component of the velocity in m/s.`, S`12`, 'sig-figs:2 last-digit:0', [S`-84`, S`11`, S`-12`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(c)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the particle’s velocity at $t$ = 2.0 s? Enter the $y$-component of the velocity in m/s.`, S`-84`, 'sig-figs:2 last-digit:0', [S`84`, S`12`, S`-83`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(c)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the particle’s velocity at $t$ = 2.0 s? Enter the $z$-component of the velocity in m/s.`, S`1.3`, 'sig-figs:2 last-digit:0', [S`1.4`, S`-1.3`, S`12`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(d)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is its speed at $t$ = 1.0 s and $t$ = 3.0 s? Enter the speed at $t$ = 1.0 s in m/s.`, S`24`, 'sig-figs:2 last-digit:0', [S`190`, S`21`, S`25`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(d)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is its speed at $t$ = 1.0 s and $t$ = 3.0 s? Enter the speed at $t$ = 3.0 s in m/s.`, S`190`, 'sig-figs:2 last-digit:0', [S`24`, S`180`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(e)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the average velocity between $t$ = 1.0 s and $t$ = 2.0 s? Enter the $x$-component of the average velocity in m/s.`, S`9`, 'decimal', [S`12`, S`-49`, S`8`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(e)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the average velocity between $t$ = 1.0 s and $t$ = 2.0 s? Enter the $y$-component of the average velocity in m/s.`, S`-49`, 'sig-figs:2 last-digit:0', [S`49`, S`-84`, S`-48`]],
  ['4.2 P29', 'm58290', 'section', 'fs-id1165038303902(e)', S`The position of a particle for $t$ > 0 is given by $\vec{\mathbf{r}}(t) = (3.0t^2\hat{\mathbf{i}} - 7.0t^3\hat{\mathbf{j}} - 5.0t^{-2}\hat{\mathbf{k}})$ m. What is the average velocity between $t$ = 1.0 s and $t$ = 2.0 s? Enter the $z$-component of the average velocity in m/s.`, S`3.8`, 'sig-figs:2 last-digit:0', [S`3.9`, S`-3.8`, S`1.3`]],
  ['4.2 P31', 'm58290', 'section', 'fs-id1165038303652(a)', S`A particle has a position function $\vec{\mathbf{r}}(t) = \cos(1.0t)\hat{\mathbf{i}} + \sin(1.0t)\hat{\mathbf{j}} + t\hat{\mathbf{k}}$, where the arguments of the cosine and sine functions are in radians. What is the velocity vector? Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, with its components as expressions in $t$.`, S`\langle -\sin(1.0t),\cos(1.0t),1\rangle`, '', [S`\langle \sin(1.0t),\cos(1.0t),1\rangle`, S`\langle -\sin(1.0t),\cos(1.0t),0\rangle`, S`\langle \cos(1.0t),-\sin(1.0t),1\rangle`]],
  ['4.2 P31', 'm58290', 'section', 'fs-id1165038303652(b)', S`A particle has a position function $\vec{\mathbf{r}}(t) = \cos(1.0t)\hat{\mathbf{i}} + \sin(1.0t)\hat{\mathbf{j}} + t\hat{\mathbf{k}}$, where the arguments of the cosine and sine functions are in radians. What is the acceleration vector? Enter the acceleration $\vec{\mathbf{a}}(t)$ as a vector, with its components as expressions in $t$.`, S`\langle -\cos(1.0t),-\sin(1.0t),0\rangle`, '', [S`\langle -\cos(1.0t),\sin(1.0t),0\rangle`, S`\langle -\cos(1.0t),-\sin(1.0t),1\rangle`]],
  ['4.3 P37', 'm58291', 'section', 'fs-id1165166622226(b)', S`An airplane flying horizontally with a speed of 500 km/h at a height of 800 m drops a crate of supplies. Suppose the airplane fires a projectile horizontally in its direction of motion at a speed of 300 m/s relative to the plane. What is its speed when it hits the ground? Use $g$ = 9.80 m/s². Enter the speed in m/s.`, S`456`, 'sig-figs:3 last-digit:0', [S`457`]],
  ['4.3 P39', 'm58291', 'section', 'fs-id1165167946074(a)', S`A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. What is the initial speed of the projectile? Use $g$ = 9.80 m/s². Enter the initial speed in m/s.`, S`200`, 'sig-figs:2 last-digit:0', [S`170`, S`210`]],
  ['4.3 P39', 'm58291', 'section', 'fs-id1165167946074(b)', S`A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. What is the maximum altitude? Use $g$ = 9.80 m/s². Enter the maximum altitude in meters.`, S`490`, 'sig-figs:2 last-digit:0', [S`200`, S`480`]],
  ['4.3 P39', 'm58291', 'section', 'fs-id1165167946074(c)', S`A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. What is the range? Use $g$ = 9.80 m/s². Enter the range in meters.`, S`3400`, 'sig-figs:2 last-digit:0', [S`170`, S`3300`]],
  ['4.3 P39', 'm58291', 'section', 'fs-id1165167946074(d)', S`A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. Calculate the displacement from the point of launch to the position on its trajectory at 15 s. Use $g$ = 9.80 m/s². Enter the horizontal component of the displacement in meters.`, S`2500`, 'sig-figs:2 last-digit:0', [S`370`, S`2700`, S`170`, S`-2500`]],
  ['4.3 P39', 'm58291', 'section', 'fs-id1165167946074(d)', S`A projectile is launched at an angle of $30^\circ$ and lands 20 s later at the same height as it was launched. Calculate the displacement from the point of launch to the position on its trajectory at 15 s. Use $g$ = 9.80 m/s². Enter the vertical component of the displacement in meters.`, S`370`, 'sig-figs:2 last-digit:0', [S`2500`, S`360`, S`-370`, S`98`]],
  ['4.3 P45', 'm58291', 'section', 'fs-id1165168033133(a)', S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. How high above the edge of the cliff does the rock rise? Use $g$ = 9.80 m/s². Enter the height in meters.`, S`29`, 'sig-figs:2 last-digit:0', [S`24`, S`30`]],
  ['4.3 P45', 'm58291', 'section', 'fs-id1165168033133(c)', S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. How long after the release does it hit the ground? Use $g$ = 9.80 m/s². Enter the time in seconds.`, S`7.6`, 'sig-figs:2 last-digit:0', [S`7.5`, S`2.4`]],
  ['4.3 P45', 'm58291', 'section', 'fs-id1165168033133(d)', S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What is the range of the rock? Use $g$ = 9.80 m/s². Enter the range in meters.`, S`140`, 'sig-figs:2 last-digit:0', [S`130`, S`43`]],
  ['4.3 P45', 'm58291', 'section', 'fs-id1165168033133(e)', S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s². Enter the horizontal position at $t$ = 2.0 s in meters.`, S`36`, 'sig-figs:2 last-digit:0', [S`28`, S`72`, S`110`]],
  ['4.3 P45', 'm58291', 'section', 'fs-id1165168033133(e)', S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s². Enter the vertical position at $t$ = 2.0 s in meters, with upward as the positive direction.`, S`28`, 'sig-figs:2 last-digit:0', [S`36`, S`-28`, S`18`]],
  ['4.3 P45', 'm58291', 'section', 'fs-id1165168033133(e)', S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s². Enter the horizontal position at $t$ = 4.0 s in meters.`, S`72`, 'sig-figs:2 last-digit:0', [S`36`, S`18`]],
  ['4.3 P45', 'm58291', 'section', 'fs-id1165168033133(e)', S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s². Enter the horizontal position at $t$ = 6.0 s in meters.`, S`110`, 'sig-figs:2 last-digit:0', [S`72`, S`-32`]],
  ['4.4 P63', 'm58292', 'section', 'fs-id1165168975022', S`A fairground ride spins its occupants inside a flying saucer-shaped container. If the horizontal circular path the riders follow has an 8.00-m radius, at how many revolutions per minute are the riders subjected to a centripetal acceleration equal to that of gravity? Use $g$ = 9.80 m/s². Enter the rotation rate in rev/min.`, S`10.6`, 'sig-figs:3 last-digit:0', [S`0.176`, S`8.85`, S`5.68`, S`10.7`]],
  ['4.5 P69', 'm58293', 'section', 'fs-id1165039309086(a)', S`The coordinate axes of the reference frame $S'$ remain parallel to those of $S$, as $S'$ moves away from $S$ at a constant velocity $\vec{\mathbf{v}}_{S'}^{S} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})$ m/s (the velocity of $S'$ relative to $S$). If at time $t$ = 0 the origins coincide, what is the position of the origin $O'$ in the $S$ frame as a function of time? Enter the position of $O'$ as a vector, in meters, with its components as expressions in $t$.`, S`\langle 4.0t,3.0t,5.0t\rangle`, '', [S`\langle 4.0t,3.0t,-5.0t\rangle`, S`\langle 3.0t,4.0t,5.0t\rangle`]],
  ['4.5 P73', 'm58293', 'section', 'fs-id1165039265574(a)', S`A seagull can fly at a velocity of 9.00 m/s in still air. If it takes the bird 20.0 min to travel 6.00 km straight into an oncoming wind, what is the velocity of the wind? Enter the velocity of the wind in m/s, with the direction of the bird’s flight as the positive direction.`, S`-4.00`, 'sig-figs:3 last-digit:0', [S`4.00`, S`-13.0`]],
  ['4.5 P73', 'm58293', 'section', 'fs-id1165039265574(b)', S`A seagull can fly at a velocity of 9.00 m/s in still air. It takes the bird 20.0 min to travel 6.00 km straight into an oncoming wind. If the bird turns around and flies with the wind, how long will it take the bird to return 6.00 km? Enter the time in seconds.`, S`462`, 'sig-figs:3 last-digit:0', [S`7.70`, S`742`, S`463`, S`420`, S`42.0`]],
  ['4.5 P75', 'm58293', 'section', 'fs-id1165039340114(a)', S`A boat can be rowed at 8.0 km/h in still water. How much time is required to row 1.5 km downstream in a river moving 3.0 km/h relative to the shore? Enter the time in minutes.`, S`8.2`, 'sig-figs:2 last-digit:0', [S`11`, S`18`, S`8.3`]],
  ['4.5 P75', 'm58293', 'section', 'fs-id1165039340114(b)', S`A boat can be rowed at 8.0 km/h in still water. How much time is required to row 1.5 km downstream in a river moving 3.0 km/h relative to the shore? How much time is required for the return trip? Enter the time for the return trip in minutes.`, S`18`, 'sig-figs:2 last-digit:0', [S`8.2`, S`-5.0`, S`17`]],
  ['4.5 P75', 'm58293', 'section', 'fs-id1165039340114(c)', S`A boat can be rowed at 8.0 km/h in still water. The river moves 3.0 km/h relative to the shore. In what direction must the boat be aimed to row straight across the river? (Take the river to flow east and the boat to cross to the north.) Enter the angle in degrees, measured west of north.`, S`22`, 'sig-figs:2 last-digit:0', [S`68`, S`7.4`, S`23`]],
  ['4.5 P75', 'm58293', 'section', 'fs-id1165039340114(d)', S`A boat can be rowed at 8.0 km/h in still water. The river moves 3.0 km/h relative to the shore. Suppose the river is 0.8 km wide. What is the velocity of the boat with respect to Earth and how much time is required to get to the opposite shore? Enter the magnitude of the velocity in km/h.`, S`7.4`, 'sig-figs:2 last-digit:0', [S`6.5`, S`8.5`, S`7.5`]],
  ['4.5 P75', 'm58293', 'section', 'fs-id1165039340114(d)', S`A boat can be rowed at 8.0 km/h in still water. The river moves 3.0 km/h relative to the shore. Suppose the river is 0.8 km wide. What is the velocity of the boat with respect to Earth and how much time is required to get to the opposite shore? Enter the time in minutes.`, S`6.5`, 'sig-figs:2 last-digit:0', [S`7.4`, S`6.0`, S`6.6`]],
  ['4.5 P75', 'm58293', 'section', 'fs-id1165039340114(e)', S`A boat can be rowed at 8.0 km/h in still water. The river moves 3.0 km/h relative to the shore and is 0.8 km wide. Suppose, instead, the boat is aimed straight across the river. How much time is required to get across and how far downstream is the boat when it reaches the opposite shore? Enter the time in minutes.`, S`6`, 'decimal', [S`8.5`, S`7`, S`0.3`]],
  ['4.5 P75', 'm58293', 'section', 'fs-id1165039340114(e)', S`A boat can be rowed at 8.0 km/h in still water. The river moves 3.0 km/h relative to the shore and is 0.8 km wide. Suppose, instead, the boat is aimed straight across the river. How much time is required to get across and how far downstream is the boat when it reaches the opposite shore? Enter the distance downstream in kilometers.`, S`0.30`, 'sig-figs:2 last-digit:0', [S`6.0`, S`0.40`, S`8.5`]],
  ['Review 81', 'm58293', 'chapter', 'fs-id1165039323750', S`The driver of a car moving at 90.0 km/h presses down on the brake as the car enters a circular curve of radius 150.0 m. If the speed of the car is decreasing at a rate of 9.0 km/h each second, what is the magnitude of the acceleration of the car at the instant its speed is 60.0 km/h? Enter the magnitude in m/s².`, S`3.1`, 'sig-figs:2 last-digit:0', [S`2.5`, S`3.2`]],
  ['Review 83', 'm58293', 'chapter', 'fs-id1165039247273', S`An elephant is located on Earth’s surface at a latitude $\lambda$. Calculate the centripetal acceleration of the elephant resulting from the rotation of Earth around its polar axis. Express your answer in terms of $\lambda$, the radius $R_E$ of Earth, and time $T$ for one rotation of Earth. Enter the centripetal acceleration in terms of $\lambda$, $R_E$, and $T$.`, S`\frac{4\pi^{2}R_{E}\cos(\lambda)}{T^{2}}`, '', [S`\frac{4\pi^{2}R_{E}\sin(\lambda)}{T^{2}}`, S`\frac{2\pi^{2}R_{E}\cos(\lambda)}{T^{2}}`]],
  ['Review 83', 'm58293', 'chapter', 'fs-id1165039247273', S`An elephant is located on Earth’s surface at a latitude $\lambda$. Calculate the centripetal acceleration of the elephant resulting from the rotation of Earth around its polar axis. Express your answer in terms of $\lambda$, the radius $R_E$ of Earth, and time $T$ for one rotation of Earth. Compare your answer with $g$ for $\lambda = 40^\circ$. (Take the radius of Earth as 6.37 × 10⁶ m and the time for one rotation as 24 h.) Use $g$ = 9.80 m/s². Enter the centripetal acceleration as a percent of $g$, without the percent sign.`, S`0.26`, 'sig-figs:2 last-digit:0', [S`0.27`, S`26`, S`0.0026`, S`2.6`, S`40`]],
  ['Review 91', 'm58293', 'chapter', 'fs-id1165039290474', S`A spaceship is traveling at a constant velocity of $\vec{\mathbf{v}}(t) = 250.0\hat{\mathbf{i}}$ m/s when its rockets fire, giving it an acceleration of $\vec{\mathbf{a}}(t) = (3.0\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}})$ m/s². What is its velocity 5 s after the rockets fire? Enter the $x$-component of the velocity in m/s.`, S`265`, 'sig-figs:3 last-digit:0', [S`250`, S`20.0`, S`266`, S`-265`]],
  ['Review 91', 'm58293', 'chapter', 'fs-id1165039290474', S`A spaceship is traveling at a constant velocity of $\vec{\mathbf{v}}(t) = 250.0\hat{\mathbf{i}}$ m/s when its rockets fire, giving it an acceleration of $\vec{\mathbf{a}}(t) = (3.0\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}})$ m/s². What is its velocity 5 s after the rockets fire? Enter the $y$-component of the velocity in m/s.`, S`20`, 'sig-figs:2 last-digit:0', [S`270`, S`21`, S`-20`, S`15`]],
  ['Review 97', 'm58293', 'chapter', 'fs-id1165039244714', S`A geosynchronous satellite orbits Earth at a distance of 42,250.0 km (from its center) and has a period of 1 day. What is the centripetal acceleration of the satellite? Enter the centripetal acceleration in m/s².`, S`0.22`, 'sig-figs:2 last-digit:0', [S`0.23`, S`3100`]],
  ['Review 99', 'm58293', 'chapter', 'fs-id1165039247940(a)', S`The tee of the world’s longest par 3 sits atop South Africa’s Hanglip Mountain at 400.0 m above the green and can only be reached by helicopter. The horizontal distance to the green is 359.0 m. Neglect air resistance. If a golfer launches a shot that is $40^\circ$ with respect to the horizontal, what initial velocity must she give the ball? (The shot is launched above the horizontal.) Use $g$ = 9.80 m/s². Enter the magnitude of the initial velocity in m/s.`, S`39`, 'sig-figs:2 last-digit:0', [S`12`, S`40`]],
  ['Review 99', 'm58293', 'chapter', 'fs-id1165039247940(b)', S`The tee of the world’s longest par 3 sits atop South Africa’s Hanglip Mountain at 400.0 m above the green and can only be reached by helicopter. The horizontal distance to the green is 359.0 m. Neglect air resistance. A golfer launches a shot that is $40^\circ$ with respect to the horizontal. (The shot is launched above the horizontal.) What is the time to reach the green? Use $g$ = 9.80 m/s². Enter the time in seconds.`, S`12`, 'sig-figs:2 last-digit:0', [S`39`, S`13`]],
  ['Review 101', 'm58293', 'chapter', 'fs-id1165039311851(a)', S`A truck is traveling east at 80 km/h. At an intersection 32 km ahead, a car is traveling north at 50 km/h. (The car is at the intersection at this moment.) How long after this moment will the vehicles be closest to each other? Enter the time in hours.`, S`0.29`, 'sig-figs:2 last-digit:0', [S`0.30`, S`17`]],
  ['Review 101', 'm58293', 'chapter', 'fs-id1165039311851(b)', S`A truck is traveling east at 80 km/h. At an intersection 32 km ahead, a car is traveling north at 50 km/h. (The car is at the intersection at this moment.) How far apart will they be at the point where they are closest to each other? Enter the distance in kilometers.`, S`17`, 'sig-figs:2 last-digit:0', [S`0.29`, S`18`, S`32`]],
];

test('every fill-in of the chapter\'s new shapes: its own exercise, the right key confirmed, each wrong one refused', pinned, () => {
  for (const [name, id, scope, exercise, question, key, form, wrong] of ROWS) {
    const [verdict] = keys(id, fillin(question, key, form), scope);
    assert.ok(['confirmed', 'figures'].includes(verdict?.status), `${name}: ${key}: ${verdict?.status} ${verdict?.detail ?? ''}`);
    assert.equal(verdict.exercise.id, exercise, name);
    assert.ok(!verdict.uncompared, name);
    assert.ok(wrong.length, name);
    for (const other of wrong) {
      const [refusal] = keys(id, fillin(question, other, form), scope);
      assert.ok(refusal && !['confirmed', 'figures'].includes(refusal.status) && !refusal.uncompared, `${name}: the wrong key ${other} passed`);
    }
  }
});

const rowsOf = (name) => ROWS.filter(([own]) => own === name);
const pageOf = (name, cut = -1) => rowsOf(name).filter((row, index) => index !== cut).map(([, , , , question, key, form]) => fillin(question, key, form)).join('');

test('4.19, 4.29, 4.39, 4.91: a vector asked one component at a time is covered by all of them, and not with one cut', pinned, () => {
  const each = [['4.1 P19', 'm58289', 'fs-id1165038184323'], ['4.2 P29', 'm58290', 'fs-id1165038303902(c)'], ['4.2 P29', 'm58290', 'fs-id1165038303902(e)'], ['4.3 P39', 'm58291', 'fs-id1165167946074(d)'], ['Review 91', 'm58293', 'fs-id1165039290474', 'chapter']];
  for (const [name, id, unit, scope] of each) {
    assert.equal(covered(id, unit, pageOf(name), { scope }), 'rendered', `${name} ${unit}`);
    const own = rowsOf(name).findIndex((row) => row[3] === unit);
    assert.equal(covered(id, unit, pageOf(name, own), { scope }), 'missing', `${name} ${unit}: one component cut`);
  }
});

test('4.25: two figures of a print of four, with powers of ten, and the whole of numbered displacements', pinned, () => {
  const [[, id, , unit, question, key]] = rowsOf('4.1 P25');
  assert.deepEqual(statuses(id, fillin(question, key, F2)), ['figures']);
  assert.deepEqual(statuses(id, fillin(question, S`\langle 0,20.00\rangle`, F2)), ['key-differs'], 'Δr₁, the vertical takeoff');
  assert.equal(covered(id, unit, fillin(question, key, F2)), 'rendered');
});

test('4.23(a): "v(0) = 0" beside "v(1.0) = 8.0 î + 6.0 k̂" is the zero vector, and each time takes its own', pinned, () => {
  const [zero, one] = rowsOf('4.1 P23');
  assert.deepEqual(statuses(zero[1], fillin(zero[4], one[5], F2)), ['key-differs']);
  assert.deepEqual(statuses(one[1], fillin(one[4], S`\langle 0,0,0\rangle`)), ['key-differs']);
  const all = measuredQuantities(unitsOf('m58291').find(({ id }) => id === 'fs-id1165168033133(e)').measured);
  assert.deepEqual(atMoment(all, all, 'Enter the vertical position at $t$ = 4.0 s in meters.').map((entry) => entry.numeral.printed), ['17.6', '72']);
  assert.equal(atMoment(all, all, 'Enter the vertical position in meters.').length, all.length);
});

const ACCELERATION = S`A particle’s acceleration is $(4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s². At $t = 0$, its position and velocity are zero.`;
const PATH = fillin(S`${ACCELERATION} Find the equation of the path of the particle. Enter the equation of the path, with $y$ as an expression in $x$.`, S`\frac{3}{4}x`);
const SKETCH = S`${ACCELERATION} Draw the $x$- and $y$-axes and sketch the trajectory of the particle.`;

test('4.27(b): two orders to one part, a fill-in and a drawing, each printing its own', pinned, () => {
  const unit = 'fs-id1165038340004(b)';
  const shown = `${drawing('CNX_UPhysics_04_02_Ex5_img')}\n\nThe trajectory is a straight line that starts at the origin, along $y = \\frac{3}{4}x$.`;
  assert.deepEqual(keys('m58290', PATH + selfcheck(SKETCH, shown)).map((verdict) => verdict.exercise.id), [unit, unit]);
  assert.deepEqual(failures('m58290', PATH + selfcheck(SKETCH, shown)), []);
  assert.equal(covered('m58290', unit, PATH + selfcheck(SKETCH, shown)), 'rendered');
  assert.equal(covered('m58290', unit, PATH), 'missing', 'the drawing cut');
  refused(failures('m58290', selfcheck(SKETCH, shown)), /no fill-in on this page keys the rest/);
  refused(failures('m58290', PATH + selfcheck(SKETCH, shown.replace('{4}', '{5}'))), /model answer's words/);
  refused(failures('m58290', PATH + selfcheck(SKETCH, 'The trajectory is a straight line that starts at the origin.')), /answers with a drawing/);
});

test('4.31 and 4.69(a): unit vectors with functions for coefficients are the brackets a learner types', pinned, () => {
  assert.equal(trigNames(S`\text{-sin} ( 1.0 t )`), S`-\sin  ( 1.0 t )`);
  assert.equal(bracketedVector(S`\text{-cos} ( t ) \hat{i} - \sin ( t ) \hat{j}`, 2), S`\langle -\cos  ( t ),-\left(\sin ( t )\right)\rangle`);
  assert.equal(bracketedVector(S`- t \hat{j} + \hat{k}`, 3), S`\langle 0,- t,1\rangle`);
  assert.equal(bracketedVector(S`5 t`, 3), null);
  const [[, id, , , question]] = rowsOf('4.2 P31');
  // Two components are never held equal to three.
  assert.deepEqual(statuses(id, fillin(question, S`\langle -\sin(1.0t),\cos(1.0t)\rangle`)), ['key-differs']);
  const [, second] = rowsOf('4.2 P31');
  assert.deepEqual(statuses(id, fillin(second[4], S`\langle -\cos(1.0t),-\sin(1.0t)\rangle`)), ['confirmed'], 'the two-component spelling of a vector with no k');
});

test('4.7(b): "minimum at apex … and maximum at launch and impact", one choice each', pinned, () => {
  const stem = S`Answer the following question for projectile motion on level ground assuming negligible air resistance, with the initial angle being neither $0^\circ$ nor $90^\circ$: When is the velocity a`;
  const [top, ends] = ['at the apex of the trajectory', 'at launch and at impact'];
  const ask = (word, key) => choice(`${stem} ${word}?`, key, [top, ends]);
  assert.deepEqual(statuses('m58291', ask('minimum', top) + ask('maximum', ends)), ['confirmed', 'confirmed']);
  assert.deepEqual(statuses('m58291', ask('minimum', ends) + ask('maximum', top)), ['key-differs', 'key-differs']);
  assert.equal(extremeClause({ measured: '', answer: 'at the apex' }, 'When is it a minimum?'), null);
});

test('4.35(b): the stem\'s own figure printed again in the answer is no drawing the page owes', pinned, () => {
  const dart = 'A dart is thrown horizontally at a speed of 10 m/s at the bull’s-eye of a dartboard 2.4 m away, as in the figure above. What does your answer tell you about how proficient dart players throw their darts?';
  assert.deepEqual(statuses('m58291', selfcheck(dart, 'They aim high.')), ['verbatim']);
  assert.deepEqual(answerDrawings({ measured: '', media: ['a'], answerMedia: ['a', 'b'] }), ['b']);
  assert.deepEqual(answerDrawings({ media: ['a'], answerMedia: ['a'] }), ['a'], 'another book\'s unit as before');
});

const FRAMES = S`The coordinate axes of the reference frame $S'$ remain parallel to those of $S$, as $S'$ moves away from $S$ at a constant velocity $\vec{\mathbf{v}}_{S'}^{S} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})$ m/s (the velocity of $S'$ relative to $S$). At time $t = 0$ the origins coincide. How is particle position for $\vec{\mathbf{r}}(t)$ and $\vec{\mathbf{r}}'(t)$, as measured in $S$ and $S'$, respectively, related?`;
const ALIGNED = S`$$\begin{aligned} \vec{\mathbf{r}}_{PS} &= \vec{\mathbf{r}}_{PS'} + \vec{\mathbf{r}}_{S'S} \\ \vec{\mathbf{r}}(t) &= \vec{\mathbf{r}}'(t) + (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})t\ \text{m} \end{aligned}$$

In words, the position measured in $S$ is the position measured in $S'$ plus the position of the origin of $S'$ in the $S$ frame, which grows in proportion to the time.`;

test('4.69(b): the source\'s equations aligned, then said in words', pinned, () => {
  const unit = 'fs-id1165039309086(b)';
  assert.equal(alignmentsApart(S`$$\begin{aligned} a &= b \\ &= c \\[6pt] d &= e \end{aligned}$$`).replace(/\s+/g, ' '), '$$ a = b = c ; d = e $$');
  assert.deepEqual(equationsSet('$a = b$, $c$, and $d = e$'), ['a=b', 'd=e']);
  assert.deepEqual(statuses('m58293', selfcheck(FRAMES, ALIGNED)), ['reworded']);
  assert.equal(covered('m58293', unit, selfcheck(FRAMES, ALIGNED)), 'rendered');
  for (const [from, to] of [['+ 3.0', '- 3.0'], [S`)t\ `, S`)\ `], [S`'(t) +`, S`(t) +`]]) assert.deepEqual(statuses('m58293', selfcheck(FRAMES, ALIGNED.replace(from, to))), ['diverges'], to);
  assert.deepEqual(statuses('m58293', selfcheck(FRAMES, ALIGNED.replace(/\\\\ \\vec[^&]*&=.*\\end/, () => S`\end`))), ['diverges'], 'one of the two equations cut');
});

test('a Source note inside a model answer: "dt" and "\\sin(2\\theta)" are the source\'s own words', pinned, () => {
  const receiver = S`Aaron Rodgers throws a football at 20.0 m/s to his wide receiver, who is running straight down the field at 9.4 m/s. If Aaron throws the football when the wide receiver is 10.0 m in front of him, will the receiver be able to catch the ball?`;
  const model = S`$x = \frac{v_0^2\sin(2\theta)}{g} = 21\ \text{m}$. Therefore, the ball will be overthrown, and the receiver will not be able to catch it.`;
  const note = '\n\n*Source note:* the range alone does not settle the question.';
  assert.deepEqual(failures('m58291', selfcheck(receiver, model + note)), []);
  refused(failures('m58291', selfcheck(receiver, model.replace('overthrown, and the receiver will not be able to catch it', 'overthrown') + note)), /does not carry every word|model answer's words/);
  const form = S`Suppose the acceleration function has the form $\vec{\mathbf{a}}(t) = a\hat{\mathbf{i}} + b\hat{\mathbf{j}} + c\hat{\mathbf{k}}$ m/s², where $a$, $b$, and $c$ are constants. What can be said about the functional form of the velocity function?`;
  const linear = S`The acceleration vector is constant and doesn’t change with time. If $a$, $b$, and $c$ are not zero, then the velocity function must be linear in time. We have $\vec{\mathbf{v}}(t) = \int \vec{\mathbf{a}}\,dt = \int (a\hat{\mathbf{i}} + b\hat{\mathbf{j}} + c\hat{\mathbf{k}})\,dt = (a\hat{\mathbf{i}} + b\hat{\mathbf{j}} + c\hat{\mathbf{k}})t\ \text{m/s}$, since taking the derivative of the velocity function produces $\vec{\mathbf{a}}(t)$. If any of the components of the acceleration are zero, then that component of the velocity would be a constant.`;
  assert.deepEqual(failures('m58290', selfcheck(form, linear + note)), []);
});

test('4.73(b), 4.83, 4.101(a): minutes and seconds, a percent of g, and a number set as words', pinned, () => {
  const last = (id, scope, unit) => measuredQuantities(unitsOf(id, scope).find((own) => own.id === unit).measured).at(-1);
  const read = ({ numeral, unit, label }) => [label, numeral.printed, unit];
  assert.deepEqual(read(last('m58293', 'section', 'fs-id1165039265574(b)')).slice(1), ['7 min 42', 's1']);
  assert.deepEqual(read(last('m58293', 'chapter', 'fs-id1165039247273')), ['a_C', '0.26', '%1']);
  assert.deepEqual(read(last('m58293', 'chapter', 'fs-id1165039311851(a)')), ['t', '0.29', 'h1']);
  assert.equal(measuredQuantities(S`$t = \text{1} \text{h} \text{20} \text{min}$`)[0].numeral.printed, '1 h 20');
  assert.equal(measuredQuantities(S`$t = 42 \text{s}$`)[0].numeral.printed, '42');
  // Without its percent item the part is not covered.
  assert.equal(covered('m58293', 'fs-id1165039247273', pageOf('Review 83'), { scope: 'chapter' }), 'rendered');
  assert.equal(covered('m58293', 'fs-id1165039247273', pageOf('Review 83', 1), { scope: 'chapter' }), 'missing');
});

/* The corrected keys: page item, erratum, key, form, and the source's own print. */
const CORRECTED = [
  ['m58291', 5917, 'A rock is thrown horizontally off a cliff 100.0 m high with a velocity of 15.0 m/s. What is the rock’s velocity at the point of impact? Use $g$ = 9.80 m/s². Enter the magnitude of the velocity in m/s.', '46.7', F3, '46.0'],
  ['m58291', 5918, 'An airplane flying horizontally with a speed of 500 km/h at a height of 800 m drops a crate of supplies. Suppose the airplane fires a projectile horizontally in its direction of motion at a speed of 300 m/s relative to the plane. How far in front of the release point does the projectile hit the ground? Use $g$ = 9.80 m/s². Enter the distance in meters.', '5610', F3, '5710'],
  ['m58291', 5919, S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. How far has it moved horizontally when it is at maximum altitude? Use $g$ = 9.80 m/s². Enter the horizontal distance in meters.`, '44', F2, '46'],
  ['m58291', 5922, S`MIT’s robot cheetah can jump over obstacles 46 cm high and has speed of 12.0 km/h. If the robot launches itself at an angle of $60^\circ$ at this speed, what is its maximum height? Use $g$ = 9.80 m/s². Enter the maximum height in meters.`, '0.43', F2, '0.57'],
  ['m58291', 5923, S`MIT’s robot cheetah can jump over obstacles 46 cm high and has speed of 12.0 km/h. What would the launch angle have to be to reach a height of 46 cm? Use $g$ = 9.80 m/s². Enter the launch angle in degrees, measured above the horizontal, between $0^\circ$ and $90^\circ$.`, '64', F2, '26'],
  ['m58291', 5924, S`Aaron Rodgers throws a football at 20.0 m/s to his wide receiver, who is running straight down the field at 9.4 m/s. If Aaron throws the football when the wide receiver is 10.0 m in front of him, at what angle does Aaron have to launch the ball so the ball will be at the same height as the receiver when the receiver makes it to 20.0 m in front of Aaron? Use $g$ = 9.80 m/s². Enter the launch angle in degrees, measured above the horizontal, between $0^\circ$ and $45^\circ$.`, '15', F2, '17'],
  ['m58292', 5925, 'Venus is in a nearly circular orbit around the Sun. What is the centripetal acceleration of Venus toward the Sun, assuming a circular orbit? (The mean distance of Venus from the Sun is 108.2 million km, and its period of revolution is 224.7 days.) Enter the acceleration in m/s².', S`1.133\times10^{-2}`, 'sig-figs:4 last-digit:0', S`1.143\times10^{-2}`],
  ['m58292', 5926, 'A fan is rotating at a constant 360.0 rev/min. What is the magnitude of the acceleration of a point on one of its blades 10.0 cm from the axis of rotation? Enter the acceleration in m/s².', '142', F3, '152'],
];

/** The source's print, one unit from the key, that each corrected item accepts (`correctedAcceptFault`): the item as its page writes it. */
const PRINTS = { 46.7: '46.8', 15: '16', 5610: '5620', 44: '43', 17: '18', '-33': '-32' };
const accepting = (item) => item.replace(/answer="([^"]*)"/, (answer, key) => (PRINTS[key] ? `${answer} accept="${PRINTS[key]}"` : answer));

test('errata 5917 to 5926: each corrected key passes by its own deviation entry, and no other key does', pinned, () => {
  for (const [id, erratum, question, key, form, wrong] of CORRECTED) {
    const entry = DISCLOSED_DEVIATIONS.find((own) => own.erratum === erratum);
    assert.equal(entry.key.replaceAll('\\\\', '\\'), key);
    assert.deepEqual(failures(id, accepting(fillin(question, key, form)), { deviations: DISCLOSED_DEVIATIONS }), [], `${erratum}`);
    refused(failures(id, fillin(question, key, form)), /for what its closing asks|prints/);
    refused(failures(id, fillin(question, wrong, form), { deviations: DISCLOSED_DEVIATIONS }), /for what its closing asks|prints/);
    // (4.3's (d) prints an angle beside its magnitude.)
    const angle = erratum === 5917 ? fillin('A rock is thrown horizontally off a cliff 100.0 m high with a velocity of 15.0 m/s. What is the rock’s velocity at the point of impact? Enter the direction as an angle in degrees, measured below the horizontal.', '71.3', F3) : '';
    const row = cover(id, entry.exercise, fillin(question, key, form) + angle, { corrected: [entry] });
    assert.equal(row.status, 'rendered', `${erratum}: ${row.detail}`);
  }
});

test('Review 87: the two components pass by the two entries of erratum 5927, the accepted print beside each', pinned, () => {
  const stem = S`A particle’s centripetal acceleration is $a_\text{C}$ = 4.0 m/s² at $t$ = 0 s where it is on the $x$-axis (on its positive side) and moving counterclockwise in the $xy$ plane. It is executing uniform circular motion about an axis at a distance of 5.0 m. What is its velocity at $t$ = 10 s?`;
  const item = (axis, key, accept) => fillin(`${stem} Enter the $${axis}$-component of the velocity in m/s.`, key, F2).replace(' answerForm=', ` accept="${accept}" answerForm=`);
  const both = item('x', '-2.1', '-2.2') + item('y', '-4.0', '-3.9');
  assert.match(both, /accept="-2\.2"/);
  const listed = { review: true, deviations: DISCLOSED_DEVIATIONS };
  const own = (list) => list.filter((detail) => /9309472|for what its closing asks/.test(detail));
  assert.deepEqual(own(failures('m58293', both, listed)), []);
  assert.equal(own(failures('m58293', both, { review: true })).length, 2, 'without the entries');
  for (const wrong of [item('x', '-2.0', '-2.2'), item('y', '-3.8', '-3.9')]) assert.ok(own(failures('m58293', wrong, listed)).length > 0, wrong.slice(-120));
  const corrected = DISCLOSED_DEVIATIONS.filter(({ erratum }) => erratum === 5927);
  assert.equal(corrected.length, 2);
  assert.equal(covered('m58293', 'fs-id1165039309472', both, { scope: 'chapter', corrected }), 'rendered');
  assert.equal(covered('m58293', 'fs-id1165039309472', item('x', '-2.1', '-2.2'), { scope: 'chapter', corrected }), 'missing');
});

const ROCK = S`A rock is thrown off a cliff at an angle of $53^\circ$ with respect to the horizontal. The cliff is 100 m high. The initial speed of the rock is 30 m/s. What are the horizontal and vertical positions of the rock relative to the edge of the cliff at $t$ = 2.0 s, $t$ = 4.0 s, and $t$ = 6.0 s? Use $g$ = 9.80 m/s².`;
const rock = (axis, time, key) => fillin(`${ROCK} Enter the ${axis} position at $t$ = ${time} s in meters${axis === 'vertical' ? ', with upward as the positive direction' : ''}.`, key, F2);
const POSITIONS = [['horizontal', '2.0', '36'], ['vertical', '2.0', '28'], ['horizontal', '4.0', '72'], ['vertical', '4.0', '17'], ['horizontal', '6.0', '110'], ['vertical', '6.0', '-33']];

test('4.45(e): six positions told apart by their time and their axis, two of them corrected (5920, 5921)', pinned, () => {
  const corrected = DISCLOSED_DEVIATIONS.filter(({ erratum }) => [5920, 5921].includes(erratum));
  const page = (cut) => POSITIONS.filter((row, index) => index !== cut).map((row) => rock(...row)).join('');
  const accepted = POSITIONS.map((row) => accepting(rock(...row))).join('');
  assert.deepEqual(failures('m58291', accepted, { deviations: DISCLOSED_DEVIATIONS }), []);
  assert.equal(failures('m58291', page(), { deviations: DISCLOSED_DEVIATIONS }).filter((detail) => /`accept` lacks that print/.test(detail)).length, 2, 'without the source’s print in `accept`');
  assert.equal(failures('m58291', page()).length, 2, 'without the two entries');
  assert.equal(covered('m58291', 'fs-id1165168033133(e)', page(), { corrected }), 'rendered');
  for (const cut of POSITIONS.keys()) assert.equal(covered('m58291', 'fs-id1165168033133(e)', page(cut), { corrected }), 'missing', `${POSITIONS[cut]} cut`);
  for (const [axis, time] of POSITIONS) {
    const right = POSITIONS.find((row) => row[0] === axis && row[1] === time)[2];
    for (const [, , other] of POSITIONS.filter((row) => row[2] !== right && !['17', '-33'].includes(row[2]))) {
      assert.equal(failures('m58291', rock(axis, time, other)).length, 1, `${axis} at ${time} s keyed ${other}`);
    }
  }
});

test('WORKING_VALUES of Chapter 4: each is printed in its part, and an item that carries one fails', pinned, () => {
  const chapter = WORKING_VALUES.filter(({ module }) => NAMES[module]);
  assert.ok(chapter.length >= 23);
  for (const entry of chapter) {
    const xml = moduleXml(entry.module);
    const scope = unitsOf(entry.module).some((unit) => (unit.group ?? unit.id) === entry.exercise) ? 'section' : 'chapter';
    assert.deepEqual(staleWorking({ moduleId: entry.module }, sourceExercises(xml, { scope }), xml, [entry]), []);
    const unit = unitsOf(entry.module, scope).find((own) => own.id === (entry.part ? `${entry.exercise}(${entry.part})` : entry.exercise));
    const probe = (printed) => cover(entry.module, unit.id, selfcheck(unit.stem.replace(/"/g, ''), 'No number.'), { scope, working: [{ ...entry, printed }] });
    assert.doesNotMatch(probe(entry.printed).detail ?? '', /prints no such value/, `${entry.exercise} ${entry.printed}`);
    assert.match(probe(`${entry.printed}?`).detail ?? '', /prints no such value/, entry.exercise);
  }
  const gull = 'A seagull can fly at a velocity of 9.00 m/s in still air. If the bird turns around and flies with the wind, how long will it take the bird to return 6.00 km?';
  const page = `${pageOf('4.5 P73')}${fillin(`${gull} Enter the velocity of the bird relative to the ground in m/s.`, '-13.0', F3)}`;
  assert.equal(covered('m58293', 'fs-id1165039265574(b)', pageOf('4.5 P73')), 'rendered');
  assert.match(cover('m58293', 'fs-id1165039265574(b)', page).detail, /the item at line \d+ carries it/);
});

test('DRAWINGS_NOT_SHOWN: a vector diagram no stem asks for is not owed, and a stale entry fails', pinned, () => {
  const wind = 'A cyclist traveling southeast along a road at 15 km/h feels a wind blowing from the southwest at 25 km/h. To a stationary observer, what are the speed and direction of the wind?';
  const items = fillin(`${wind} Enter the speed in km/h.`, '29', F2) + fillin(`${wind} Enter the angle in degrees, measured north of east.`, '14', F2);
  const unit = 'fs-id1165039333594';
  assert.equal(covered('m58293', unit, items), 'rendered');
  assert.match(cover('m58293', unit, items, { unshown: [] }).detail, /no item carries the drawing/);
  // A drawing the stem asks for is still owed.
  assert.equal(covered('m58290', 'fs-id1165038340004(b)', PATH), 'missing');
  const source = sourceExercises(moduleXml('m58293'));
  const [entry] = DRAWINGS_NOT_SHOWN.filter(({ exercise }) => exercise === unit);
  const stale = (markdown, change = {}) => staleDrawings({ moduleId: 'm58293' }, source, markdown, [{ ...entry, ...change }]);
  assert.deepEqual(stale('the vector diagrams are not shown'), []);
  assert.match(stale('the vector diagrams are left out')[0], /name it in the footer/);
  assert.match(stale(`not shown ${entry.media}`)[0], /the page shows it/);
  assert.match(stale('not shown', { media: 'CNX_UPhysics_04_05_Nothing' })[0], /prints no such image/);
  assert.deepEqual(staleDrawings({ moduleId: 'm58293' }, source, 'not shown'), []);
  for (const own of DRAWINGS_NOT_SHOWN) assert.ok(own.reason && own.module && own.media, own.exercise);
});
