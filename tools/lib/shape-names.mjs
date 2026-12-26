/**
 * The names of each molecular shape, one table read by both gates: the lint
 * `geometry-accept-set` (tools/lint/chemistry-ch18b.mjs) holds a geometry
 * field's `accept` set to its key's shape here, and the keys gate's
 * image-label check (`judgeImageLabel`, tools/verify/verify-source-keys.mjs)
 * takes an accept member that is a name of the SAME shape as the key beside
 * the names the answer image prints (20.4's pyridine: `bent` with
 * `accept="nonlinear|angular"`; the image prints "nonlinear or bent", and
 * `angular` is the name 7.6 and 8.2 accept under `bent`). Lower case. `pairs`
 * are the adjective and noun a geometry field must accept together.
 */
export const SHAPES = Object.freeze([
  { forms: ['linear'] },
  { forms: ['trigonal planar'] },
  { forms: ['bent', 'angular', 'bent or angular', 'v-shaped'] },
  { forms: ['tetrahedral', 'tetrahedron'], pairs: [['tetrahedral', 'tetrahedron']] },
  { forms: ['trigonal pyramidal', 'trigonal pyramid'], pairs: [['trigonal pyramidal', 'trigonal pyramid']] },
  { forms: ['trigonal bipyramidal', 'trigonal bipyramid'], pairs: [['trigonal bipyramidal', 'trigonal bipyramid']] },
  { forms: ['seesaw', 'see saw', 'seesaw shaped', 'sawhorse', 'saw horse', 'sawhorse or seesaw'], pairs: [['seesaw', 'see saw'], ['sawhorse', 'saw horse']] },
  { forms: ['t-shaped', 't-shape'], pairs: [['t-shaped', 't-shape']] },
  { forms: ['octahedral', 'octahedron'], pairs: [['octahedral', 'octahedron']] },
  { forms: ['square pyramidal', 'square pyramid'], pairs: [['square pyramidal', 'square pyramid']] },
  { forms: ['square planar'] },
]);

/** The shape whose names include `name` (lower case), or undefined. */
export const shapeOf = (name) => SHAPES.find((shape) => shape.forms.includes(name));

/** True when `a` and `b` are names of one shape in the table (case and outer space folded). */
export function sameShape(a, b) {
  const shape = shapeOf(String(a ?? '').trim().toLowerCase());
  return Boolean(shape) && shape.forms.includes(String(b ?? '').trim().toLowerCase());
}
