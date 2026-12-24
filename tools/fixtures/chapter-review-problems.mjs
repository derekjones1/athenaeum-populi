/**
 * Every keyed Additional and Challenge Problem of University Physics
 * Volume 1's Chapter 2 (m58280), as gate tests ask them of a Chapter Review
 * page: one entry an item, `{ section, id, item }`, `id` the source exercise.
 * Not the Chapter 2 review page and never copied into `content/`: the hints
 * are placeholders. tools/fixtures/physics-review-specimen.md is the page a
 * reader would see, cut to four problems.
 */
const fillin = (question, answer) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  hint="Draw the vectors first."\n>}}`;
const selfcheck = (question, answer) => `{{< selfcheck question="${question}" hint="Draw the vectors first." >}}\n${answer}\n===CHECKS===\nEach step follows from the one before\n{{< /selfcheck >}}`;

const FLY = 'You fly $32.0$ km in a straight line in still air in the direction $35.0^\\circ$ south of west.';
const POLAR = 'If the polar coordinates of a point are $(r,\\varphi)$ and its rectangular coordinates are $(x,y)$, determine the polar coordinates of the point';
const MOI = 'Starting at the island of Moi in an unknown archipelago, a fishing boat makes a round trip with two stops at the islands of Noi and Poi. It sails from Moi for $4.76$ nautical miles (nmi) in a direction $37^\\circ$ north of east to Noi. From Noi, it sails $69^\\circ$ west of north to Poi. On its return leg from Poi, it sails $28^\\circ$ east of south.';
const SKATER = 'A skater glides along a circular path of radius $5.00$ m in clockwise direction.';
const HALF = 'When he coasts around one-half of the circle, starting from the west point, find';
const BEAR = 'If the velocity vector of a polar bear is $\\vec{u}=(-18.0\\hat{i}-13.0\\hat{j})$ km/h, how fast and in what geographic direction is it heading? Here, $\\hat{i}$ and $\\hat{j}$ are directions to geographic east and north, respectively.';
const DIVER = 'A diver explores a shallow reef off the coast of Belize. She initially swims $90.0$ m north, makes a turn to the east and continues for $200.0$ m, then follows a big grouper for $80.0$ m in the direction $30^\\circ$ north of east. In the meantime, a local current displaces her by $150.0$ m south. Assuming the current is no longer present, in what direction and how far should she now swim to come back to the point where she started?';
const ROTATE = 'Distances between points in a plane do not change when a coordinate system is rotated. In other words, the magnitude of a vector is invariant under rotations of the coordinate system. Suppose a coordinate system S is rotated about its origin by angle $\\varphi$ to become a new coordinate system S′. A point in a plane has coordinates $(x,y)$ in S and coordinates $(x′,y′)$ in S′.';

const A = 'Additional problems';
const C = 'Challenge problems';
export const REVIEW_ITEMS = [
  [A, 'fs-id1167131397018', fillin(`${FLY} Find the distances you would have to fly due south and then due west to arrive at the same point. Enter the distance due south in kilometers.`, '18.4')],
  [A, 'fs-id1167131397018', fillin(`${FLY} Find the distances you would have to fly due south and then due west to arrive at the same point. Enter the distance due west in kilometers.`, '26.2')],
  [A, 'fs-id1167131397018', fillin(`${FLY} Find the distances you would have to fly first in a direction $45.0^\\circ$ south of west and then in a direction $45.0^\\circ$ west of north. These are the components of the displacement along a different set of axes—namely, the one rotated by $45^\\circ$ with respect to the axes in the first item of this exercise. Enter the first distance, south of west, in kilometers.`, '31.5')],
  [A, 'fs-id1167131397018', fillin(`${FLY} Find the distances you would have to fly first in a direction $45.0^\\circ$ south of west and then in a direction $45.0^\\circ$ west of north. These are the components of the displacement along a different set of axes—namely, the one rotated by $45^\\circ$ with respect to the axes in the first item of this exercise. Enter the second distance, west of north, in kilometers.`, '5.56')],
  [A, 'fs-id1167131200226', fillin(`${POLAR} $(-x,y)$. Enter the ordered pair, with the radius first.`, '(r,\\pi-\\varphi)')],
  [A, 'fs-id1167131200226', fillin(`${POLAR} $(-2x,-2y)$. Enter the ordered pair, with the radius first.`, '(2r,\\pi+\\varphi)')],
  [A, 'fs-id1167131200226', fillin(`${POLAR} $(3x,-3y)$. Enter the ordered pair, with the radius first.`, '(3r,-\\varphi)')],
  [A, 'fs-id1167131376976', fillin(`${MOI} What distance does the boat sail between Noi and Poi? Enter the distance in nautical miles.`, '7.2')],
  [A, 'fs-id1167131376976', fillin(`${MOI} What distance does the boat sail between Noi and Poi? Enter the distance in kilometers.`, '13.3')],
  [A, 'fs-id1167131376976', fillin(`${MOI} What distance does it sail between Moi and Poi? Enter the distance in nautical miles.`, '6.2')],
  [A, 'fs-id1167131376976', fillin(`${MOI} What distance does it sail between Moi and Poi? Enter the distance in kilometers.`, '11.4')],
  [A, 'fs-id1167131514285', selfcheck('Show that when $\\vec{A}+\\vec{B}=\\vec{C}$, then $C^2=A^2+B^2+2AB\\cos\\varphi$, where $\\varphi$ is the angle between vectors $\\vec{A}$ and $\\vec{B}$.', 'Take the scalar product of each side with itself. The left side gives $C^2$, and the right side gives the square of each vector and twice their scalar product, $A^2+B^2+2\\vec{A}\\cdot\\vec{B}$. The scalar product of the two vectors is $AB\\cos\\varphi$, so the relation follows.')],
  [A, 'fs-id1167131128625', fillin(`${SKATER} ${HALF} the magnitude of his displacement vector. Enter the magnitude in meters.`, '10.00')],
  [A, 'fs-id1167131128625', fillin(`${SKATER} ${HALF} how far he actually skated. Enter the distance in meters, in terms of $\\pi$.`, '5\\pi')],
  [A, 'fs-id1167131128625', fillin(`${SKATER} What is the magnitude of his displacement vector when he skates all the way around the circle and comes back to the west point? Enter the magnitude in meters.`, '0')],
  [A, 'fs-id1167131515978', fillin(`${BEAR} Enter the speed in km/h.`, '22.2')],
  [A, 'fs-id1167131515978', fillin(`${BEAR} Enter the angle south of west in degrees.`, '35.8')],
  [A, 'fs-id1167129967943', fillin(`${DIVER} Enter the distance in meters.`, '270')],
  [A, 'fs-id1167129967943', fillin(`${DIVER} Enter the angle north of west in degrees.`, '4.2')],
  [A, 'fs-id1167134724436', selfcheck('Vectors $\\vec{A}$ and $\\vec{B}$ are two orthogonal vectors in the *xy*-plane and they have identical magnitudes. If $\\vec{A}=3.0\\hat{i}+4.0\\hat{j}$, find $\\vec{B}$.', '$\\vec{B}=-4.0\\hat{i}+3.0\\hat{j}$ or $\\vec{B}=4.0\\hat{i}-3.0\\hat{j}$.')],
  [A, 'fs-id1167131140153', selfcheck('Show that $(\\vec{B}\\times\\vec{C})\\cdot\\vec{A}$ is the volume of the parallelepiped, with edges formed by the three vectors in the figure above.', 'The base of the solid has the area $|\\vec{B}\\times\\vec{C}|$, and the vector product points along the normal of that base. The component of $\\vec{A}$ along the normal is the height, so the scalar product is the base area times the height, which is the volume.')],
  [C, 'fs-id1167131503571', fillin('What is the component of the force vector $\\vec{G}=(3.0\\hat{i}+4.0\\hat{j}+10.0\\hat{k})$ N along the force vector $\\vec{H}=(1.0\\hat{i}+4.0\\hat{j})$ N? Enter the component in newtons.', '4.6')],
  [C, 'fs-id1167134883911', selfcheck(`${ROTATE} Show that, during the transformation of rotation, the coordinates in S′ are expressed in terms of the coordinates in S by the relations $x′=x\\cos\\varphi+y\\sin\\varphi$ and $y′=-x\\sin\\varphi+y\\cos\\varphi$.`, 'Write the unit vectors of the rotated system in terms of those of the first one, and take the scalar product of the position vector with each: the two products are the two relations that the exercise prints.')],
  [C, 'fs-id1167134883911', selfcheck(`${ROTATE} Show that the distance of point *P* to the origin is invariant under rotations of the coordinate system. Here, you have to show that $\\sqrt{x^2+y^2}=\\sqrt{x′^2+y′^2}$.`, 'Square the two relations for the new coordinates and add them. The cross terms have opposite signs and cancel, and the squares of the sine and the cosine of the angle add to one, so the sum of the squares is the same in both systems.')],
  [C, 'fs-id1167134883911', selfcheck(`${ROTATE} Show that the distance between points *P* and *Q* is invariant under rotations of the coordinate system. Here, you have to show that $\\sqrt{(x_P-x_Q)^2+(y_P-y_Q)^2}=\\sqrt{(x′_P-x′_Q)^2+(y′_P-y′_Q)^2}$.`, 'The differences of the coordinates of the two points transform by the same two relations as the coordinates of one point do, so the sum of their squares is unchanged by the rotation, as it was for one point.')],
].map(([section, id, item]) => ({ section, id, item }));

/** A Chapter Review page of `items`, with `equations` (the drafted table) under its own heading. */
export function reviewPage(items = REVIEW_ITEMS, { equations = '| Name | Equation |\n| --- | --- |', review = '2' } = {}) {
  const group = (name) => {
    const own = items.filter((entry) => entry.section === name);
    return own.length ? `## ${name}\n\n${own.map((entry) => entry.item).join('\n\n')}\n\n` : '';
  };
  return `---\ntitle: Chapter ${review} Review\nsource_review: "${review}"\nweight: 5\n---\n\n## Key equations\n\n${equations}\n\n${group(A)}${group(C)}---\n\n<small>This chapter review is adapted from [University Physics Volume 1, Chapter ${review}](https://openstax.org/). Changes: none.</small>\n`;
}
