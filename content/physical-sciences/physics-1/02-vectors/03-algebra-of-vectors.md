---
title: Algebra of Vectors
description: >-
  Finding resultants and solving vector equations analytically, component by
  component, the null vector and equal vectors, and the unit vector of
  direction — adapted from OpenStax University Physics Volume 1, Section 2.3.
source_section: "2.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Apply analytical methods of vector algebra to find resultant vectors and to solve vector equations for unknown vectors.
- Interpret physical situations in terms of vector expressions.
{{< /callout >}}

Vectors can be added together and multiplied by scalars. Vector addition is associative and commutative, and vector multiplication by a sum of scalars is distributive (see the three boxed equations that state these properties in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/)). Also, scalar multiplication by a sum of vectors is distributive:

{{< equationbox >}}
$$\alpha(\vec{\mathbf{A}} + \vec{\mathbf{B}}) = \alpha\vec{\mathbf{A}} + \alpha\vec{\mathbf{B}}$$
{{< /equationbox >}}

In this equation, $\alpha$ is any number (a scalar). For example, a vector antiparallel to vector $\vec{\mathbf{A}} = A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}}$ can be expressed simply by multiplying $\vec{\mathbf{A}}$ by the scalar $\alpha$ = −1:

{{< equationbox >}}
$$-\vec{\mathbf{A}} = -A_x\hat{\mathbf{i}} - A_y\hat{\mathbf{j}} - A_z\hat{\mathbf{k}}$$
{{< /equationbox >}}

**Example.** *Direction of Motion.* In a Cartesian coordinate system where $\hat{\mathbf{i}}$ denotes geographic east, $\hat{\mathbf{j}}$ denotes geographic north, and $\hat{\mathbf{k}}$ denotes altitude above sea level, a military convoy advances its position through unknown territory with velocity $\vec{\mathbf{v}} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 0.1\hat{\mathbf{k}})\ \text{km/h}$. If the convoy had to retreat, in what geographic direction would it be moving?

**Solution.** The velocity vector has the third component $\vec{\mathbf{v}}_z = (+0.1\ \text{km/h})\hat{\mathbf{k}}$, which says the convoy is climbing at a rate of 100 m/h through mountainous terrain. At the same time, its velocity is 4.0 km/h to the east and 3.0 km/h to the north, so it moves on the ground in direction $\tan^{-1}(3/4) \approx 37^\circ$ north of east. If the convoy had to retreat, its new velocity vector $\vec{\mathbf{u}}$ would have to be antiparallel to $\vec{\mathbf{v}}$ and be in the form $\vec{\mathbf{u}} = -\alpha\vec{\mathbf{v}}$, where $\alpha$ is a positive number. Thus, the velocity of the retreat would be $\vec{\mathbf{u}} = \alpha(-4.0\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}} - 0.1\hat{\mathbf{k}})\ \text{km/h}$. The negative sign of the third component indicates the convoy would be descending. The direction angle of the retreat velocity is $\tan^{-1}(-3\alpha/{-4\alpha}) \approx 37^\circ$ south of west. Therefore, the convoy would be moving on the ground in direction 37° south of west while descending on its way back.

The generalization of the number zero to vector algebra is called the **null vector**, denoted by $\vec{\mathbf{0}}$. All components of the null vector are zero, $\vec{\mathbf{0}} = 0\hat{\mathbf{i}} + 0\hat{\mathbf{j}} + 0\hat{\mathbf{k}}$, so the null vector has no length and no direction.

Two vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ are **equal vectors** if and only if their difference is the null vector:

$$\begin{aligned} \vec{\mathbf{0}} &= \vec{\mathbf{A}} - \vec{\mathbf{B}} \\ &= (A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}}) - (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}) \\ &= (A_x - B_x)\hat{\mathbf{i}} + (A_y - B_y)\hat{\mathbf{j}} + (A_z - B_z)\hat{\mathbf{k}} \end{aligned}$$

This vector equation means we must have simultaneously $A_x - B_x = 0$, $A_y - B_y = 0$, and $A_z - B_z = 0$. Hence, we can write $\vec{\mathbf{A}} = \vec{\mathbf{B}}$ if and only if the corresponding components of vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ are equal:

{{< equationbox >}}
$$\vec{\mathbf{A}} = \vec{\mathbf{B}} \quad \Leftrightarrow \quad \begin{cases} A_x = B_x \\ A_y = B_y \\ A_z = B_z \end{cases}$$
{{< /equationbox >}}

Two vectors are equal when their corresponding scalar components are equal.

Resolving vectors into their scalar components (i.e., finding their scalar components) and expressing them analytically in vector component form (given by the boxed equation for a vector in three dimensions in [Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/)) allows us to use vector algebra to find sums or differences of many vectors *analytically* (i.e., without using graphical methods). For example, to find the resultant of two vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$, we simply add them component by component, as follows:

$$\begin{aligned} \vec{\mathbf{R}} &= \vec{\mathbf{A}} + \vec{\mathbf{B}} \\ &= (A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}}) + (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}) \\ &= (A_x + B_x)\hat{\mathbf{i}} + (A_y + B_y)\hat{\mathbf{j}} + (A_z + B_z)\hat{\mathbf{k}} \end{aligned}$$

In this way, using the boxed condition for equal vectors above, scalar components of the resultant vector $\vec{\mathbf{R}} = R_x\hat{\mathbf{i}} + R_y\hat{\mathbf{j}} + R_z\hat{\mathbf{k}}$ are the sums of corresponding scalar components of vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$:

$$\begin{cases} R_x = A_x + B_x \\ R_y = A_y + B_y \\ R_z = A_z + B_z \end{cases}$$

Analytical methods can be used to find components of a resultant of many vectors. For example, if we are to sum up $N$ vectors $\vec{\mathbf{F}}_1, \vec{\mathbf{F}}_2, \vec{\mathbf{F}}_3, \ldots, \vec{\mathbf{F}}_N$, where each vector is $\vec{\mathbf{F}}_k = F_{kx}\hat{\mathbf{i}} + F_{ky}\hat{\mathbf{j}} + F_{kz}\hat{\mathbf{k}}$, the resultant vector $\vec{\mathbf{F}}_R$ is

$$\begin{aligned} \vec{\mathbf{F}}_R &= \vec{\mathbf{F}}_1 + \vec{\mathbf{F}}_2 + \vec{\mathbf{F}}_3 + \ldots + \vec{\mathbf{F}}_N \\ &= \sum_{k=1}^{N}\vec{\mathbf{F}}_k = \sum_{k=1}^{N}(F_{kx}\hat{\mathbf{i}} + F_{ky}\hat{\mathbf{j}} + F_{kz}\hat{\mathbf{k}}) \\ &= \left(\sum_{k=1}^{N}F_{kx}\right)\hat{\mathbf{i}} + \left(\sum_{k=1}^{N}F_{ky}\right)\hat{\mathbf{j}} + \left(\sum_{k=1}^{N}F_{kz}\right)\hat{\mathbf{k}} \end{aligned}$$

Therefore, scalar components of the resultant vector are

{{< equationbox >}}
$$\begin{cases} F_{Rx} = \displaystyle\sum_{k=1}^{N}F_{kx} = F_{1x} + F_{2x} + \ldots + F_{Nx} \\ F_{Ry} = \displaystyle\sum_{k=1}^{N}F_{ky} = F_{1y} + F_{2y} + \ldots + F_{Ny} \\ F_{Rz} = \displaystyle\sum_{k=1}^{N}F_{kz} = F_{1z} + F_{2z} + \ldots + F_{Nz} \end{cases}$$
{{< /equationbox >}}

Having found the scalar components, we can write the resultant in vector component form:

$$\vec{\mathbf{F}}_R = F_{Rx}\hat{\mathbf{i}} + F_{Ry}\hat{\mathbf{j}} + F_{Rz}\hat{\mathbf{k}}$$

Analytical methods for finding the resultant and, in general, for solving vector equations are very important in physics because many physical quantities are vectors. For example, we use this method in kinematics to find resultant displacement vectors and resultant velocity vectors, in mechanics to find resultant force vectors and the resultants of many derived vector quantities, and in electricity and magnetism to find resultant electric or magnetic vector fields.

**Example.** *Analytical Computation of a Resultant.* Three displacement vectors $\vec{\mathbf{A}}$, $\vec{\mathbf{B}}$, and $\vec{\mathbf{C}}$ in a plane (shown in the figure of four labeled vectors in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/)) are specified by their magnitudes $A$ = 10.0, $B$ = 7.0, and $C$ = 8.0, respectively, and by their respective direction angles with the horizontal direction $\alpha$ = 35°, $\beta$ = −110°, and $\gamma$ = 30°. The physical units of the magnitudes are centimeters. Resolve the vectors to their scalar components and find the following vector sums: (a) $\vec{\mathbf{R}} = \vec{\mathbf{A}} + \vec{\mathbf{B}} + \vec{\mathbf{C}}$, (b) $\vec{\mathbf{D}} = \vec{\mathbf{A}} - \vec{\mathbf{B}}$, and (c) $\vec{\mathbf{S}} = \vec{\mathbf{A}} - 3\vec{\mathbf{B}} + \vec{\mathbf{C}}$.

**Strategy.** First, we use the equations for scalar components in terms of magnitude and direction angle in [Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/) to find the scalar components of each vector and then we express each vector in its vector component form given by the boxed equation for a vector in a plane in that section. Then, we use analytical methods of vector algebra to find the resultants.

**Solution.** We resolve the given vectors to their scalar components:

$$\begin{aligned} A_x &= A\cos\alpha = (10.0\ \text{cm})\cos 35^\circ \\ &= 8.19\ \text{cm} \\[6pt] A_y &= A\sin\alpha = (10.0\ \text{cm})\sin 35^\circ \\ &= 5.74\ \text{cm} \\[6pt] B_x &= B\cos\beta = (7.0\ \text{cm})\cos(-110^\circ) \\ &= -2.39\ \text{cm} \\[6pt] B_y &= B\sin\beta = (7.0\ \text{cm})\sin(-110^\circ) \\ &= -6.58\ \text{cm} \\[6pt] C_x &= C\cos\gamma = (8.0\ \text{cm})\cos 30^\circ \\ &= 6.93\ \text{cm} \\[6pt] C_y &= C\sin\gamma = (8.0\ \text{cm})\sin 30^\circ \\ &= 4.00\ \text{cm} \end{aligned}$$

For (a) we may substitute directly into the boxed equations above for the scalar components of a resultant to find the scalar components of the resultant:

$$\begin{aligned} R_x &= A_x + B_x + C_x \\ &= 8.192\ \text{cm} - 2.394\ \text{cm} + 6.928\ \text{cm} \\ &= 12.73\ \text{cm} \\[6pt] R_y &= A_y + B_y + C_y \\ &= 5.736\ \text{cm} - 6.578\ \text{cm} + 4.000\ \text{cm} \\ &= 3.16\ \text{cm} \end{aligned}$$

Therefore, the resultant vector is $\vec{\mathbf{R}} = R_x\hat{\mathbf{i}} + R_y\hat{\mathbf{j}} = (12.7\hat{\mathbf{i}} + 3.2\hat{\mathbf{j}})\ \text{cm}$.

For (b), we may want to write the vector difference as

$$\begin{aligned} \vec{\mathbf{D}} &= \vec{\mathbf{A}} - \vec{\mathbf{B}} = (A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}}) - (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}}) \\ &= (A_x - B_x)\hat{\mathbf{i}} + (A_y - B_y)\hat{\mathbf{j}} \end{aligned}$$

Then, the scalar components of the vector difference are

$$\begin{aligned} D_x &= A_x - B_x \\ &= 8.192\ \text{cm} - (-2.394\ \text{cm}) \\ &= 10.59\ \text{cm} \\[6pt] D_y &= A_y - B_y \\ &= 5.736\ \text{cm} - (-6.578\ \text{cm}) \\ &= 12.31\ \text{cm} \end{aligned}$$

Hence, the difference vector is $\vec{\mathbf{D}} = D_x\hat{\mathbf{i}} + D_y\hat{\mathbf{j}} = (10.6\hat{\mathbf{i}} + 12.3\hat{\mathbf{j}})\ \text{cm}$.

For (c), we can write vector $\vec{\mathbf{S}}$ in the following explicit form:

$$\begin{aligned} \vec{\mathbf{S}} &= \vec{\mathbf{A}} - 3\vec{\mathbf{B}} + \vec{\mathbf{C}} \\ &= (A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}}) - 3(B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}}) + (C_x\hat{\mathbf{i}} + C_y\hat{\mathbf{j}}) \\ &= (A_x - 3B_x + C_x)\hat{\mathbf{i}} + (A_y - 3B_y + C_y)\hat{\mathbf{j}} \end{aligned}$$

Then, the scalar components of $\vec{\mathbf{S}}$ are

$$\begin{aligned} S_x &= A_x - 3B_x + C_x \\ &= 8.192\ \text{cm} - 3(-2.394\ \text{cm}) + 6.928\ \text{cm} \\ &= 22.30\ \text{cm} \\[6pt] S_y &= A_y - 3B_y + C_y \\ &= 5.736\ \text{cm} - 3(-6.578\ \text{cm}) + 4.000\ \text{cm} \\ &= 29.47\ \text{cm} \end{aligned}$$

The vector is $\vec{\mathbf{S}} = S_x\hat{\mathbf{i}} + S_y\hat{\mathbf{j}} = (22.3\hat{\mathbf{i}} + 29.5\hat{\mathbf{j}})\ \text{cm}$.

**Significance.** Having found the vector components, we can illustrate the vectors by graphing or we can compute magnitudes and direction angles, as shown in the figure below. Results for the magnitudes in (b) and (c) can be compared with results for the same problems obtained with the graphical method, shown in the figures of vectors $\vec{\mathbf{D}}$ and $\vec{\mathbf{S}}$ in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/). Notice that the analytical method produces exact results and its accuracy is not limited by the resolution of a ruler or a protractor, as it was with the graphical method used in that section’s example on the geometric construction of the resultant for finding this same resultant.

{{< mediafigure src="physics-1/CNX_UPhysics_02_03_illustr" kind="diagram" eager="true" alt="Three graphs, each with a blue vector drawn from the origin up and to the right and its two components drawn as red arrows along the axes; dashed lines complete the rectangle, and a curved arrow turns counterclockwise from the x-axis to the vector. (a) Vector R, labeled R = 13.11 and θ sub R = 13.9°, with components R sub x and R sub y. (b) Vector D, labeled D = 16.23 and θ sub D = 49.3°, with components D sub x and D sub y. (c) Vector S, labeled S = 36.95 and θ sub S = 52.9°, with components S sub x and S sub y." >}}
Graphical illustration of the solutions obtained analytically in the example above.
{{< /mediafigure >}}

*Source note:* the data of the example give $D$ = 16.24 cm and $S$ = 36.96 cm, where the figure prints 16.23 and 36.95.

*Source note:* the source prints 5.73 cm for $A_y$; $(10.0\ \text{cm})\sin 35^\circ = 5.736\ \text{cm}$, which rounds to 5.74 cm. It also adds components it has already rounded. Here each component enters the sums with one more digit, and only the results are rounded, so four other numbers differ from the source’s: $R_y$ (printed 3.15 cm), the second component of $\vec{\mathbf{R}}$ (printed 3.1), $D_x$ (printed 10.58 cm), and $S_x$ (printed 22.29 cm).

*Source note:* the example in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/) finds the same $\vec{\mathbf{D}}$ and $\vec{\mathbf{S}}$, but its $\vec{\mathbf{R}}$ is the sum of $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ only.

{{< fillin
  question="Three displacement vectors $\vec{\mathbf{A}}$, $\vec{\mathbf{B}}$, and $\vec{\mathbf{F}}$ (shown in the figure of four labeled vectors in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/)) are specified by their magnitudes $A$ = 10.00, $B$ = 7.00, and $F$ = 20.00, respectively, and by their respective direction angles with the horizontal direction $\alpha$ = $35^\circ$, $\beta$ = $-110^\circ$, and $\varphi$ = $110^\circ$. The physical units of the magnitudes are centimeters. Use the analytical method to find vector $\vec{\mathbf{G}} = \vec{\mathbf{A}} + 2\vec{\mathbf{B}} - \vec{\mathbf{F}}$. Verify that $G$ = 28.14 cm and that $\theta_G$ = $-68.66^\circ$. Enter the $x$-component of vector $\vec{\mathbf{G}}$ in centimeters."
  answer="10.2"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$10.2\ \text{cm}$"
  hint="Resolve each vector to its scalar components from its magnitude and direction angle, then work component by component, as in the example above."
>}}

{{< fillin
  question="Three displacement vectors $\vec{\mathbf{A}}$, $\vec{\mathbf{B}}$, and $\vec{\mathbf{F}}$ (shown in the figure of four labeled vectors in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/)) are specified by their magnitudes $A$ = 10.00, $B$ = 7.00, and $F$ = 20.00, respectively, and by their respective direction angles with the horizontal direction $\alpha$ = $35^\circ$, $\beta$ = $-110^\circ$, and $\varphi$ = $110^\circ$. The physical units of the magnitudes are centimeters. Use the analytical method to find vector $\vec{\mathbf{G}} = \vec{\mathbf{A}} + 2\vec{\mathbf{B}} - \vec{\mathbf{F}}$. Verify that $G$ = 28.14 cm and that $\theta_G$ = $-68.66^\circ$. Enter the $y$-component of vector $\vec{\mathbf{G}}$ in centimeters."
  answer="-26.2"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-26.2\ \text{cm}$"
  hint="Resolve each vector to its scalar components from its magnitude and direction angle, then work component by component, as in the example above."
>}}

*Source note:* the magnitude and the direction angle to verify in these two questions are the ones their data give; the source prints values that differ from them in the last digit.

**Example.** *The Tug-of-War Game.* Four dogs named Astro, Balto, Clifford, and Dug play a tug-of-war game with a toy (shown in the figure below). Astro pulls on the toy in direction $\alpha$ = 55° south of east, Balto pulls in direction $\beta$ = 60° east of north, and Clifford pulls in direction $\gamma$ = 55° west of north. Astro pulls strongly with 160.0 units of force (N), which we abbreviate as $A$ = 160.0 N. Balto pulls even stronger than Astro with a force of magnitude $B$ = 200.0 N, and Clifford pulls with a force of magnitude $C$ = 140.0 N. When Dug pulls on the toy in such a way that his force balances out the resultant of the other three forces, the toy does not move in any direction. With how big a force and in what direction must Dug pull on the toy for this to happen?

{{< mediafigure src="physics-1/CNX_UPhysics_02_03_dogs_new" kind="diagram" alt="An orange toy with four arms, centered at the origin of a pair of axes, x to the east and y to the north. Four black-and-white dogs each pull on one arm, and a colored arrow runs from the origin along each arm: red toward Astro at the lower right, purple toward Balto at the upper right, blue toward Clifford at the upper left, and green toward Dug at the lower left. Curved arrows mark α = 55° from the x-axis to Astro’s dashed line, β = 60° from the y-axis to Balto’s, and γ = 55° between Clifford’s and the y-axis. No angle is marked for Dug." >}}
Four dogs play a tug-of-war game with a toy.
{{< /mediafigure >}}

*Source note:* the figure is not drawn to scale; the example works from the printed values, not from measurements of the drawing.

**Strategy.** We assume that east is the direction of the positive $x$-axis and north is the direction of the positive $y$-axis. As in the example above on the analytical computation of a resultant, we have to resolve the three given forces—$\vec{\mathbf{A}}$ (the pull from Astro), $\vec{\mathbf{B}}$ (the pull from Balto), and $\vec{\mathbf{C}}$ (the pull from Clifford)—into their scalar components and then find the scalar components of the resultant vector $\vec{\mathbf{R}} = \vec{\mathbf{A}} + \vec{\mathbf{B}} + \vec{\mathbf{C}}$. When the pulling force $\vec{\mathbf{D}}$ from Dug balances out this resultant, the sum of $\vec{\mathbf{D}}$ and $\vec{\mathbf{R}}$ must give the null vector $\vec{\mathbf{D}} + \vec{\mathbf{R}} = \vec{\mathbf{0}}$. This means that $\vec{\mathbf{D}} = -\vec{\mathbf{R}}$, so the pull from Dug must be antiparallel to $\vec{\mathbf{R}}$.

**Solution.** The direction angles are $\theta_A = -\alpha = -55^\circ$, $\theta_B = 90^\circ - \beta = 30^\circ$, and $\theta_C = 90^\circ + \gamma = 145^\circ$, and substituting them into the equations for scalar components in terms of magnitude and direction angle gives the scalar components of the three given forces:

$$\begin{aligned} A_x &= A\cos\theta_A = (160.0\ \text{N})\cos(-55^\circ) \\ &= +91.8\ \text{N} \\[6pt] A_y &= A\sin\theta_A = (160.0\ \text{N})\sin(-55^\circ) \\ &= -131.1\ \text{N} \\[6pt] B_x &= B\cos\theta_B = (200.0\ \text{N})\cos 30^\circ \\ &= +173.2\ \text{N} \\[6pt] B_y &= B\sin\theta_B = (200.0\ \text{N})\sin 30^\circ \\ &= +100.0\ \text{N} \\[6pt] C_x &= C\cos\theta_C = (140.0\ \text{N})\cos 145^\circ \\ &= -114.7\ \text{N} \\[6pt] C_y &= C\sin\theta_C = (140.0\ \text{N})\sin 145^\circ \\ &= +80.3\ \text{N} \end{aligned}$$

Now we compute scalar components of the resultant vector $\vec{\mathbf{R}} = \vec{\mathbf{A}} + \vec{\mathbf{B}} + \vec{\mathbf{C}}$:

$$\begin{aligned} R_x &= A_x + B_x + C_x \\ &= +91.77\ \text{N} + 173.21\ \text{N} - 114.68\ \text{N} \\ &= +150.3\ \text{N} \\[6pt] R_y &= A_y + B_y + C_y \\ &= -131.06\ \text{N} + 100.00\ \text{N} + 80.30\ \text{N} \\ &= +49.2\ \text{N} \end{aligned}$$

The antiparallel vector to the resultant $\vec{\mathbf{R}}$ is

$$\begin{aligned} \vec{\mathbf{D}} &= -\vec{\mathbf{R}} = -R_x\hat{\mathbf{i}} - R_y\hat{\mathbf{j}} \\ &= (-150.3\hat{\mathbf{i}} - 49.2\hat{\mathbf{j}})\ \text{N} \end{aligned}$$

The magnitude of Dug’s pulling force is

$$\begin{aligned} D &= \sqrt{D_x^2 + D_y^2} \\ &= \sqrt{(-150.30)^2 + (-49.24)^2}\ \text{N} \\ &= 158.2\ \text{N} \end{aligned}$$

The direction of Dug’s pulling force is

$$\begin{aligned} \theta &= \tan^{-1}\left(\frac{D_y}{D_x}\right) = \tan^{-1}\left(\frac{-49.24\ \text{N}}{-150.30\ \text{N}}\right) \\[6pt] &= \tan^{-1}\left(\frac{49.24}{150.30}\right) = 18.1^\circ \end{aligned}$$

Dug pulls in the direction 18.1° south of west because both components are negative, which means the pull vector lies in the third quadrant (shown in the figure of the four quadrants in [Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/)).

*Source note:* the source works the sums, the magnitude, and the angle of this example from values it has already rounded, and prints 158.1 N for $D$. Here those steps use values with one more digit, and only the results are rounded: $D$ is 158.2 N, and the other results are the same.

{{< fillin
  question="Suppose that Balto in the tug-of-war example above leaves the game to attend to more important matters, but Astro, Clifford, and Dug continue playing. Astro and Clifford’s pull on the toy does not change, but Dug runs around and bites on the toy in a different place. With how big a force and in what direction must Dug pull on the toy now to balance out the combined pulls from Clifford and Astro? Enter the magnitude of the force in newtons."
  answer="56"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$56\ \text{N}$"
  hint="Write the condition that the forces on the toy add to the null vector, and find the scalar components of the pull from Dug first."
>}}

{{< fillin
  question="Suppose that Balto in the tug-of-war example above leaves the game to attend to more important matters, but Astro, Clifford, and Dug continue playing. Astro and Clifford’s pull on the toy does not change, but Dug runs around and bites on the toy in a different place. With how big a force and in what direction must Dug pull on the toy now to balance out the combined pulls from Clifford and Astro? Enter the direction as an angle in degrees, measured north of east."
  answer="66"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$66^\circ$ north of east"
  hint="Write the condition that the forces on the toy add to the null vector, and find the scalar components of the pull from Dug first."
>}}

**Example.** *Vector Algebra.* Find the magnitude of the vector $\vec{\mathbf{C}}$ that satisfies the equation $2\vec{\mathbf{A}} - 6\vec{\mathbf{B}} + 3\vec{\mathbf{C}} = 2\hat{\mathbf{j}}$, where $\vec{\mathbf{A}} = \hat{\mathbf{i}} - 2\hat{\mathbf{k}}$ and $\vec{\mathbf{B}} = -\hat{\mathbf{j}} + \hat{\mathbf{k}}/2$.

**Strategy.** We first solve the given equation for the unknown vector $\vec{\mathbf{C}}$. Then we substitute $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$; group the terms along each of the three directions $\hat{\mathbf{i}}$, $\hat{\mathbf{j}}$, and $\hat{\mathbf{k}}$; and identify the scalar components $C_x$, $C_y$, and $C_z$. Finally, we substitute into the equation for the magnitude of a vector in three dimensions in [Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/) to find magnitude $C$.

**Solution.**

$$\begin{aligned} 2\vec{\mathbf{A}} - 6\vec{\mathbf{B}} + 3\vec{\mathbf{C}} &= 2\hat{\mathbf{j}} \\[6pt] 3\vec{\mathbf{C}} &= 2\hat{\mathbf{j}} - 2\vec{\mathbf{A}} + 6\vec{\mathbf{B}} \\[6pt] \vec{\mathbf{C}} &= \frac{2}{3}\hat{\mathbf{j}} - \frac{2}{3}\vec{\mathbf{A}} + 2\vec{\mathbf{B}} \\[6pt] &= \frac{2}{3}\hat{\mathbf{j}} - \frac{2}{3}(\hat{\mathbf{i}} - 2\hat{\mathbf{k}}) + 2\left(-\hat{\mathbf{j}} + \frac{\hat{\mathbf{k}}}{2}\right) \\[6pt] &= \frac{2}{3}\hat{\mathbf{j}} - \frac{2}{3}\hat{\mathbf{i}} + \frac{4}{3}\hat{\mathbf{k}} - 2\hat{\mathbf{j}} + \hat{\mathbf{k}} \\[6pt] &= -\frac{2}{3}\hat{\mathbf{i}} + \left(\frac{2}{3} - 2\right)\hat{\mathbf{j}} + \left(\frac{4}{3} + 1\right)\hat{\mathbf{k}} \\[6pt] &= -\frac{2}{3}\hat{\mathbf{i}} - \frac{4}{3}\hat{\mathbf{j}} + \frac{7}{3}\hat{\mathbf{k}} \end{aligned}$$

The components are $C_x = -2/3$, $C_y = -4/3$, and $C_z = 7/3$, and substituting into the magnitude equation gives

$$\begin{aligned} C &= \sqrt{C_x^2 + C_y^2 + C_z^2} \\ &= \sqrt{(-2/3)^2 + (-4/3)^2 + (7/3)^2} \\ &= \sqrt{23/3} \end{aligned}$$

**Example.** *Displacement of a Skier.* Starting at a ski lodge, a cross-country skier goes 5.0 km north, then 3.0 km west, and finally 4.0 km southwest before taking a rest. Find their total displacement vector relative to the lodge when they are at the rest point. How far and in what direction must they ski from the rest point to return directly to the lodge?

**Strategy.** We assume a rectangular coordinate system with the origin at the ski lodge and with the unit vector $\hat{\mathbf{i}}$ pointing east and the unit vector $\hat{\mathbf{j}}$ pointing north. There are three displacements: $\vec{\mathbf{D}}_1$, $\vec{\mathbf{D}}_2$, and $\vec{\mathbf{D}}_3$. We identify their magnitudes as $D_1$ = 5.0 km, $D_2$ = 3.0 km, and $D_3$ = 4.0 km. We identify their directions as the angles $\theta_1$ = 90°, $\theta_2$ = 180°, and $\theta_3 = 180^\circ + 45^\circ = 225^\circ$. We resolve each displacement vector to its scalar components and substitute the components into the boxed equations above for the scalar components of a resultant to obtain the scalar components of the resultant displacement $\vec{\mathbf{D}}$ from the lodge to the rest point. On the way back from the rest point to the lodge, the displacement is $\vec{\mathbf{B}} = -\vec{\mathbf{D}}$. Finally, we find the magnitude and direction of $\vec{\mathbf{B}}$.

**Solution.** Scalar components of the displacement vectors are

$$\begin{aligned} D_{1x} &= D_1\cos\theta_1 = (5.0\ \text{km})\cos 90^\circ \\ &= 0 \\[6pt] D_{1y} &= D_1\sin\theta_1 = (5.0\ \text{km})\sin 90^\circ \\ &= 5.0\ \text{km} \\[6pt] D_{2x} &= D_2\cos\theta_2 = (3.0\ \text{km})\cos 180^\circ \\ &= -3.0\ \text{km} \\[6pt] D_{2y} &= D_2\sin\theta_2 = (3.0\ \text{km})\sin 180^\circ \\ &= 0 \\[6pt] D_{3x} &= D_3\cos\theta_3 = (4.0\ \text{km})\cos 225^\circ \\ &= -2.8\ \text{km} \\[6pt] D_{3y} &= D_3\sin\theta_3 = (4.0\ \text{km})\sin 225^\circ \\ &= -2.8\ \text{km} \end{aligned}$$

Scalar components of the net displacement vector are

$$\begin{aligned} D_x &= D_{1x} + D_{2x} + D_{3x} \\ &= (0 - 3.0 - 2.828)\ \text{km} \\ &= -5.8\ \text{km} \\[6pt] D_y &= D_{1y} + D_{2y} + D_{3y} \\ &= (5.0 + 0 - 2.828)\ \text{km} \\ &= +2.2\ \text{km} \end{aligned}$$

Hence, the skier’s net displacement vector is $\vec{\mathbf{D}} = D_x\hat{\mathbf{i}} + D_y\hat{\mathbf{j}} = (-5.8\hat{\mathbf{i}} + 2.2\hat{\mathbf{j}})\ \text{km}$. On the way back to the lodge, their displacement is $\vec{\mathbf{B}} = -\vec{\mathbf{D}} = -(-5.8\hat{\mathbf{i}} + 2.2\hat{\mathbf{j}})\ \text{km} = (5.8\hat{\mathbf{i}} - 2.2\hat{\mathbf{j}})\ \text{km}$. Its magnitude is $B = \sqrt{B_x^2 + B_y^2} = \sqrt{(5.828)^2 + (-2.172)^2}\ \text{km} = 6.2\ \text{km}$ and its direction angle is $\theta = \tan^{-1}(-2.172/5.828) = -20.4^\circ$. Therefore, to return to the lodge, they must go 6.2 km in a direction about 20° south of east.

*Source note:* the source works the magnitude and the angle of $\vec{\mathbf{B}}$ from components it has already rounded, and prints $\tan^{-1}(-2.2/5.8) = -20.8^\circ$ and a direction of about 21° south of east. With the digits carried, as here, the angle is −20.4° and the direction is about 20° south of east; the other results are the same.

**Significance.** Notice that no figure is needed to solve this problem by the analytical method. Figures are required when using a graphical method; however, we can check if our solution makes sense by sketching it, which is a useful final step in solving any vector problem.

**Example.** *Displacement of a Jogger.* A jogger runs up a flight of 200 identical steps to the top of a hill and then runs along the top of the hill 50.0 m before he stops at a drinking fountain (shown in the figure below). His displacement vector from point $A$ at the bottom of the steps to point $B$ at the fountain is $\vec{\mathbf{D}}_{AB} = (-90.0\hat{\mathbf{i}} + 30.0\hat{\mathbf{j}})\ \text{m}$. What is the height and width of each step in the flight? What is the actual distance the jogger covers? If he makes a loop and returns to point $A$, what is his net displacement vector?

{{< mediafigure src="physics-1/CNX_UPhysics_02_03_jogger" kind="diagram" alt="A side view of a green hill with a flat top. A jogger at point A, at the lower right, faces a long flight of steps that climbs up and to the left to point T, at the edge of the hilltop. From T the hilltop runs left, past trees and bushes, to a drinking fountain at point B, and a double-headed arrow below it, from B to T, is labeled 50 m. A small pair of axes shows x to the right and y up." >}}
A jogger runs up a flight of steps.
{{< /mediafigure >}}

**Strategy.** The displacement vector $\vec{\mathbf{D}}_{AB}$ is the vector sum of the jogger’s displacement vector $\vec{\mathbf{D}}_{AT}$ along the stairs (from point $A$ at the bottom of the stairs to point $T$ at the top of the stairs) and his displacement vector $\vec{\mathbf{D}}_{TB}$ on the top of the hill (from point $T$ at the top of the stairs to the fountain at point $B$). We must find the horizontal and the vertical components of $\vec{\mathbf{D}}_{AT}$. If each step has width $w$ and height $h$, the horizontal component of $\vec{\mathbf{D}}_{AT}$ must have a length of $200w$ and the vertical component must have a length of $200h$. The actual distance the jogger covers is the sum of the distance he runs up the stairs and the distance of 50.0 m that he runs along the top of the hill.

**Solution.** In the coordinate system indicated in the figure above, the jogger’s displacement vector on the top of the hill is $\vec{\mathbf{D}}_{TB} = (-50.0\ \text{m})\hat{\mathbf{i}}$. His net displacement vector is

$$\vec{\mathbf{D}}_{AB} = \vec{\mathbf{D}}_{AT} + \vec{\mathbf{D}}_{TB}$$

Therefore, his displacement vector $\vec{\mathbf{D}}_{AT}$ along the stairs is

$$\begin{aligned} \vec{\mathbf{D}}_{AT} &= \vec{\mathbf{D}}_{AB} - \vec{\mathbf{D}}_{TB} \\ &= (-90.0\hat{\mathbf{i}} + 30.0\hat{\mathbf{j}})\ \text{m} - (-50.0\ \text{m})\hat{\mathbf{i}} \\ &= [(-90.0 + 50.0)\hat{\mathbf{i}} + 30.0\hat{\mathbf{j}}]\ \text{m} \\ &= (-40.0\hat{\mathbf{i}} + 30.0\hat{\mathbf{j}})\ \text{m} \end{aligned}$$

Its scalar components are $D_{ATx}$ = −40.0 m and $D_{ATy}$ = 30.0 m. Therefore, we must have

$$200w = \lvert -40.0\rvert\ \text{m} \quad \text{and} \quad 200h = 30.0\ \text{m}$$

Hence, the step width is $w = 40.0\ \text{m}/200 = 0.2\ \text{m} = 20\ \text{cm}$, and the step height is $h = 30.0\ \text{m}/200 = 0.15\ \text{m} = 15\ \text{cm}$. The distance that the jogger covers along the stairs is

$$\begin{aligned} D_{AT} &= \sqrt{D_{ATx}^2 + D_{ATy}^2} \\ &= \sqrt{(-40.0)^2 + (30.0)^2}\ \text{m} = 50.0\ \text{m} \end{aligned}$$

Thus, the actual distance he runs is $D_{AT} + D_{TB} = 50.0\ \text{m} + 50.0\ \text{m} = 100.0\ \text{m}$. When he makes a loop and comes back from the fountain to his initial position at point $A$, the total distance he covers is twice this distance, or 200.0 m. However, his net displacement vector is zero, because when his final position is the same as his initial position, the scalar components of his net displacement vector are zero (see the equations for scalar components in terms of the coordinates of the end points in [Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/)).

In many physical situations, we often need to know the direction of a vector. For example, we may want to know the direction of a magnetic field vector at some point or the direction of motion of an object. We have already said direction is given by a unit vector, which is a dimensionless entity—that is, it has no physical units associated with it. When the vector in question lies along one of the axes in a Cartesian system of coordinates, the answer is simple, because then its unit vector of direction is either parallel or antiparallel to the direction of the unit vector of an axis. For example, the direction of vector $\vec{\mathbf{d}}$ = −5 m $\hat{\mathbf{i}}$ is unit vector $\hat{\mathbf{d}} = -\hat{\mathbf{i}}$. The general rule of finding the unit vector $\hat{\mathbf{V}}$ of direction for any vector $\vec{\mathbf{V}}$ is to divide it by its magnitude $V$:

{{< equationbox >}}
$$\hat{\mathbf{V}} = \frac{\vec{\mathbf{V}}}{V}$$
{{< /equationbox >}}

We see from this expression that the unit vector of direction is indeed dimensionless because the numerator and the denominator in this equation have the same physical unit. In this way, the equation allows us to express the unit vector of direction in terms of unit vectors of the axes. The following example illustrates this principle.

**Example.** *The Unit Vector of Direction.* If the velocity vector of the military convoy in the example above on the direction of motion is $\vec{\mathbf{v}} = (4.000\hat{\mathbf{i}} + 3.000\hat{\mathbf{j}} + 0.100\hat{\mathbf{k}})\ \text{km/h}$, what is the unit vector of its direction of motion?

**Strategy.** The unit vector of the convoy’s direction of motion is the unit vector $\hat{\mathbf{v}}$ that is parallel to the velocity vector. The unit vector is obtained by dividing a vector by its magnitude, in accordance with the boxed equation above.

**Solution.** The magnitude of the vector $\vec{\mathbf{v}}$ is

$$\begin{aligned} v &= \sqrt{v_x^2 + v_y^2 + v_z^2} \\ &= \sqrt{4.000^2 + 3.000^2 + 0.100^2}\ \text{km/h} \\ &= 5.001\ \text{km/h} \end{aligned}$$

To obtain the unit vector $\hat{\mathbf{v}}$, divide $\vec{\mathbf{v}}$ by its magnitude:

$$\begin{aligned} \hat{\mathbf{v}} &= \frac{\vec{\mathbf{v}}}{v} = \frac{(4.000\hat{\mathbf{i}} + 3.000\hat{\mathbf{j}} + 0.100\hat{\mathbf{k}})\ \text{km/h}}{5.001\ \text{km/h}} \\[6pt] &= \frac{(4.000\hat{\mathbf{i}} + 3.000\hat{\mathbf{j}} + 0.100\hat{\mathbf{k}})}{5.001} \\[6pt] &= \frac{4.000}{5.001}\hat{\mathbf{i}} + \frac{3.000}{5.001}\hat{\mathbf{j}} + \frac{0.100}{5.001}\hat{\mathbf{k}} \\[6pt] &= (79.98\hat{\mathbf{i}} + 59.99\hat{\mathbf{j}} + 2.00\hat{\mathbf{k}}) \times 10^{-2} \end{aligned}$$

**Significance.** Note that when using the analytical method with a calculator, it is advisable to carry out your calculations to at least three decimal places and then round off the final answer to the required number of significant figures, which is the way we performed calculations in this example. If you round off your partial answer too early, you risk your final answer having a huge numerical error, and it may be far off from the exact answer or from a value measured in an experiment.

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="If the convoy in the example above on the direction of motion was moving across a desert flatland—that is, if the third component of its velocity was zero—what is the unit vector of its direction of motion? Enter the unit vector in component form."
  answer="\langle 0.8,0.6\rangle"
  accept="\langle 0.8,0.6,0\rangle"
  answerDisplay="$0.8\hat{\mathbf{i}} + 0.6\hat{\mathbf{j}}$"
  hint="Write the velocity with its third component zero, then use the boxed equation for the unit vector of direction."
>}}

{{< fillin
  question="If the convoy in the example above on the direction of motion was moving across a desert flatland—that is, if the third component of its velocity was zero—what is the unit vector of its direction of motion? Which geographic direction does it represent? Enter the direction as an angle in degrees, measured north of east."
  answer="37"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$37^\circ$ north of east"
  hint="Draw the right triangle that the scalar components of the velocity form, with one side to the east, and use the tangent of its angle."
>}}

## Summary

- Analytical methods of vector algebra allow us to find resultants of sums or differences of vectors without having to draw them. Analytical methods of vector addition are exact, contrary to graphical methods, which are approximate.
- Analytical methods of vector algebra are used routinely in mechanics, electricity, and magnetism. They are important mathematical tools of physics.

## Key terms

- **equal vectors** — two vectors are equal if and only if all their corresponding components are equal; alternately, two parallel vectors of equal magnitudes.
- **null vector** — a vector with all its components equal to zero.

## Practice

### Apply analytical methods of vector algebra to find resultant vectors and to solve vector equations for unknown vectors

{{< fillin
  question="For vectors $\vec{\mathbf{B}} = -\hat{\mathbf{i}} - 4\hat{\mathbf{j}}$ and $\vec{\mathbf{A}} = -3\hat{\mathbf{i}} - 2\hat{\mathbf{j}}$, calculate $\vec{\mathbf{A}} + \vec{\mathbf{B}}$ and its magnitude and direction angle. Enter the vector $\vec{\mathbf{A}} + \vec{\mathbf{B}}$ in component form."
  answer="\langle -4,-6\rangle"
  answerForm="decimal"
  answerDisplay="$-4\hat{\mathbf{i}} - 6\hat{\mathbf{j}}$"
  hint="Work component by component, as in the example on the analytical computation of a resultant."
>}}

{{< fillin
  question="For vectors $\vec{\mathbf{B}} = -\hat{\mathbf{i}} - 4\hat{\mathbf{j}}$ and $\vec{\mathbf{A}} = -3\hat{\mathbf{i}} - 2\hat{\mathbf{j}}$, calculate $\vec{\mathbf{A}} + \vec{\mathbf{B}}$ and its magnitude and direction angle. Enter the magnitude, to four significant figures."
  answer="7.211"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$7.211$"
  hint="Use the equation for the magnitude of a vector in terms of its scalar components."
>}}

{{< fillin
  question="For vectors $\vec{\mathbf{B}} = -\hat{\mathbf{i}} - 4\hat{\mathbf{j}}$ and $\vec{\mathbf{A}} = -3\hat{\mathbf{i}} - 2\hat{\mathbf{j}}$, calculate $\vec{\mathbf{A}} + \vec{\mathbf{B}}$ and its magnitude and direction angle. Enter the direction angle in degrees, to the nearest degree, measured counterclockwise from the positive $x$-axis, between $0^\circ$ and $360^\circ$."
  answer="236"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$236^\circ$"
  hint="Draw the vector to find its quadrant, then find the angle from its tangent, and give the angle in the range the question names."
>}}

{{< fillin
  question="For vectors $\vec{\mathbf{B}} = -\hat{\mathbf{i}} - 4\hat{\mathbf{j}}$ and $\vec{\mathbf{A}} = -3\hat{\mathbf{i}} - 2\hat{\mathbf{j}}$, calculate $\vec{\mathbf{A}} - \vec{\mathbf{B}}$ and its magnitude and direction angle. Enter the vector $\vec{\mathbf{A}} - \vec{\mathbf{B}}$ in component form."
  answer="\langle -2,2\rangle"
  answerForm="decimal"
  answerDisplay="$-2\hat{\mathbf{i}} + 2\hat{\mathbf{j}}$"
  hint="Work component by component, as in the example on the analytical computation of a resultant."
>}}

{{< fillin
  question="For vectors $\vec{\mathbf{B}} = -\hat{\mathbf{i}} - 4\hat{\mathbf{j}}$ and $\vec{\mathbf{A}} = -3\hat{\mathbf{i}} - 2\hat{\mathbf{j}}$, calculate $\vec{\mathbf{A}} - \vec{\mathbf{B}}$ and its magnitude and direction angle. Enter the exact magnitude."
  answer="2\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$2\sqrt{2}$"
  hint="Use the equation for the magnitude of a vector in terms of its scalar components."
>}}

{{< fillin
  question="For vectors $\vec{\mathbf{B}} = -\hat{\mathbf{i}} - 4\hat{\mathbf{j}}$ and $\vec{\mathbf{A}} = -3\hat{\mathbf{i}} - 2\hat{\mathbf{j}}$, calculate $\vec{\mathbf{A}} - \vec{\mathbf{B}}$ and its magnitude and direction angle. Enter the direction angle in degrees, measured counterclockwise from the positive $x$-axis, between $0^\circ$ and $360^\circ$."
  answer="135"
  answerForm="whole-number"
  answerDisplay="$135^\circ$"
  hint="Draw the vector to find its quadrant, then find the angle from its tangent, and give the angle in the range the question names."
>}}

{{< fillin
  question="Given two displacement vectors $\vec{\mathbf{A}} = (3.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}} + 4.00\hat{\mathbf{k}})$ m and $\vec{\mathbf{B}} = (2.00\hat{\mathbf{i}} + 3.00\hat{\mathbf{j}} - 7.00\hat{\mathbf{k}})$ m, find the displacement and its magnitude for $\vec{\mathbf{C}} = \vec{\mathbf{A}} + \vec{\mathbf{B}}$. Enter the displacement as a vector, in meters."
  answer="\langle 5.00,-1.00,-3.00\rangle"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$(5.00\hat{\mathbf{i}} - 1.00\hat{\mathbf{j}} - 3.00\hat{\mathbf{k}})\ \text{m}$"
  hint="Work component by component, along each of the three axes."
>}}

{{< fillin
  question="Given two displacement vectors $\vec{\mathbf{A}} = (3.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}} + 4.00\hat{\mathbf{k}})$ m and $\vec{\mathbf{B}} = (2.00\hat{\mathbf{i}} + 3.00\hat{\mathbf{j}} - 7.00\hat{\mathbf{k}})$ m, find the displacement and its magnitude for $\vec{\mathbf{C}} = \vec{\mathbf{A}} + \vec{\mathbf{B}}$. Enter the magnitude in meters."
  answer="5.92"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$5.92\ \text{m}$"
  hint="Use the equation for the magnitude of a vector in three dimensions, as the example on vector algebra does."
>}}

{{< fillin
  question="Given two displacement vectors $\vec{\mathbf{A}} = (3.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}} + 4.00\hat{\mathbf{k}})$ m and $\vec{\mathbf{B}} = (2.00\hat{\mathbf{i}} + 3.00\hat{\mathbf{j}} - 7.00\hat{\mathbf{k}})$ m, find the displacement and its magnitude for $\vec{\mathbf{D}} = 2\vec{\mathbf{A}} - \vec{\mathbf{B}}$. Enter the $x$-component of the displacement in meters."
  answer="4.00"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.00\ \text{m}$"
  hint="Work component by component, along each of the three axes."
>}}

{{< fillin
  question="Given two displacement vectors $\vec{\mathbf{A}} = (3.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}} + 4.00\hat{\mathbf{k}})$ m and $\vec{\mathbf{B}} = (2.00\hat{\mathbf{i}} + 3.00\hat{\mathbf{j}} - 7.00\hat{\mathbf{k}})$ m, find the displacement and its magnitude for $\vec{\mathbf{D}} = 2\vec{\mathbf{A}} - \vec{\mathbf{B}}$. Enter the $y$-component of the displacement in meters."
  answer="-11.00"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$-11.00\ \text{m}$"
  hint="Work component by component, along each of the three axes."
>}}

{{< fillin
  question="Given two displacement vectors $\vec{\mathbf{A}} = (3.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}} + 4.00\hat{\mathbf{k}})$ m and $\vec{\mathbf{B}} = (2.00\hat{\mathbf{i}} + 3.00\hat{\mathbf{j}} - 7.00\hat{\mathbf{k}})$ m, find the displacement and its magnitude for $\vec{\mathbf{D}} = 2\vec{\mathbf{A}} - \vec{\mathbf{B}}$. Enter the $z$-component of the displacement in meters."
  answer="15.00"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$15.00\ \text{m}$"
  hint="Work component by component, along each of the three axes."
>}}

{{< fillin
  question="Given two displacement vectors $\vec{\mathbf{A}} = (3.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}} + 4.00\hat{\mathbf{k}})$ m and $\vec{\mathbf{B}} = (2.00\hat{\mathbf{i}} + 3.00\hat{\mathbf{j}} - 7.00\hat{\mathbf{k}})$ m, find the displacement and its magnitude for $\vec{\mathbf{D}} = 2\vec{\mathbf{A}} - \vec{\mathbf{B}}$. Enter the magnitude in meters."
  answer="19.03"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$19.03\ \text{m}$"
  hint="Use the equation for the magnitude of a vector in three dimensions, as the example on vector algebra does."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_02_01_problems_img" kind="diagram" alt="Five separate blue vectors and a small pair of axes, x to the right and y up. Each vector is labeled with its magnitude, and the angle between it and a dashed horizontal line from its tail is labeled. Vector A: labeled A = 10.0, and 30° above the line to the right. Vector B: labeled B = 5.0, and 53° above the line to the right. Vector C: labeled C = 12.0, and 60° below the line to the right. Vector D: labeled D = 20.0, and 37° above the line to the left. Vector F: labeled F = 20.0, and 30° below the line to the left." >}}
{{< /mediafigure >}}

*Source note:* the vectors are not drawn to scale; use the printed magnitudes and angles, not measurements of the drawing.

{{< fillin
  question="Given the vectors in the figure above, find vector $\vec{\mathbf{R}}$ that solves the equation $\vec{\mathbf{D}} + \vec{\mathbf{R}} = \vec{\mathbf{F}}$. Assume the $+x$-axis is horizontal to the right. Enter the $x$-component of vector $\vec{\mathbf{R}}$."
  answer="-1.3"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$-1.3$"
  hint="Solve the vector equation for the unknown vector first, then resolve the vectors it needs to their scalar components, using the magnitudes and angles the figure labels."
>}}

{{< fillin
  question="Given the vectors in the figure above, find vector $\vec{\mathbf{R}}$ that solves the equation $\vec{\mathbf{D}} + \vec{\mathbf{R}} = \vec{\mathbf{F}}$. Assume the $+x$-axis is horizontal to the right. Enter the $y$-component of vector $\vec{\mathbf{R}}$."
  answer="-22"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-22$"
  hint="Solve the vector equation for the unknown vector first, then resolve the vectors it needs to their scalar components, using the magnitudes and angles the figure labels."
>}}

{{< fillin
  question="Given the vectors in the figure above, find vector $\vec{\mathbf{R}}$ that solves the equation $\vec{\mathbf{C}} - 2\vec{\mathbf{D}} + 5\vec{\mathbf{R}} = 3\vec{\mathbf{F}}$. Assume the $+x$-axis is horizontal to the right. Enter vector $\vec{\mathbf{R}}$ in component form."
  answer="\langle -18,0.89\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-18\hat{\mathbf{i}} + 0.89\hat{\mathbf{j}}$"
  hint="Solve the vector equation for the unknown vector first, then resolve the vectors it needs to their scalar components, using the magnitudes and angles the figure labels."
>}}

{{< fillin
  question="Given the displacement vector $\vec{\mathbf{D}} = (3\hat{\mathbf{i}} - 4\hat{\mathbf{j}})$ m, find the displacement vector $\vec{\mathbf{R}}$ so that $\vec{\mathbf{D}} + \vec{\mathbf{R}} = -4D\hat{\mathbf{j}}$. Enter the displacement $\vec{\mathbf{R}}$ as a vector, in meters."
  answer="\langle -3,-16\rangle"
  answerForm="decimal"
  answerDisplay="$(-3\hat{\mathbf{i}} - 16\hat{\mathbf{j}})\ \text{m}$"
  hint="Recall what the symbol $D$ stands for when it is written without an arrow, then solve the vector equation for the unknown vector."
>}}

### Interpret physical situations in terms of vector expressions

{{< fillin
  question="In an attempt to escape a desert island, a castaway builds a raft and sets out to sea. The wind shifts a great deal during the day, and she is blown along the following straight lines: 2.50 km and $45.0^\circ$ north of west, then 4.70 km and $60.0^\circ$ south of east, then 1.30 km and $25.0^\circ$ south of west, then 5.10 km due east, then 1.70 km and $5.00^\circ$ east of north, then 7.20 km and $55.0^\circ$ south of west, and finally 2.80 km and $10.0^\circ$ north of east. Use the analytical method to find the resultant vector of all her displacement vectors. Enter the resultant as a vector, in kilometers, with the $x$-axis to the east and the $y$-axis to the north."
  answer="\langle 3.28,-6.57\rangle"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$(3.28\hat{\mathbf{i}} - 6.57\hat{\mathbf{j}})\ \text{km}$"
  hint="Find the direction angle of each displacement, resolve each one to its scalar components, and use the boxed equations for the scalar components of a resultant."
>}}

{{< fillin
  question="In an attempt to escape a desert island, a castaway builds a raft and sets out to sea. The wind shifts a great deal during the day, and she is blown along the following straight lines: 2.50 km and $45.0^\circ$ north of west, then 4.70 km and $60.0^\circ$ south of east, then 1.30 km and $25.0^\circ$ south of west, then 5.10 km due east, then 1.70 km and $5.00^\circ$ east of north, then 7.20 km and $55.0^\circ$ south of west, and finally 2.80 km and $10.0^\circ$ north of east. Use the analytical method to find the resultant vector of all her displacement vectors. What is its magnitude and direction? Enter the magnitude in kilometers."
  answer="7.34"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$7.34\ \text{km}$"
  hint="Use the equation for the magnitude of a vector in terms of its scalar components."
>}}

{{< fillin
  question="In an attempt to escape a desert island, a castaway builds a raft and sets out to sea. The wind shifts a great deal during the day, and she is blown along the following straight lines: 2.50 km and $45.0^\circ$ north of west, then 4.70 km and $60.0^\circ$ south of east, then 1.30 km and $25.0^\circ$ south of west, then 5.10 km due east, then 1.70 km and $5.00^\circ$ east of north, then 7.20 km and $55.0^\circ$ south of west, and finally 2.80 km and $10.0^\circ$ north of east. Use the analytical method to find the resultant vector of all her displacement vectors. What is its magnitude and direction? Enter the direction angle in degrees, measured counterclockwise from the positive $x$-axis, with the $x$-axis to the east and the $y$-axis to the north, between $-180^\circ$ and $180^\circ$."
  answer="-63.5"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-63.5^\circ$"
  hint="Draw the resultant from its scalar components to find its quadrant, then find the direction angle from its tangent, and give the angle in the range the question names."
>}}

{{< fillin
  question="An adventurous dog strays from home, runs three blocks east, two blocks north, and one block east, one block north, and two blocks west. Assuming that each block is about a 100 yd, use the analytical method to find the dog’s net displacement vector, its magnitude, and its direction. Assume the $+x$-axis is to the east. Enter the displacement as a vector, in yards, with the $y$-axis to the north."
  answer="\langle 200,300\rangle"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$(200\hat{\mathbf{i}} + 300\hat{\mathbf{j}})\ \text{yd}$"
  hint="Write each run as a displacement along one of the axes, then work component by component."
>}}

{{< fillin
  question="An adventurous dog strays from home, runs three blocks east, two blocks north, and one block east, one block north, and two blocks west. Assuming that each block is about a 100 yd, use the analytical method to find the dog’s net displacement vector, its magnitude, and its direction. Assume the $+x$-axis is to the east. Enter the magnitude in yards."
  answer="361"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$361\ \text{yd}$"
  hint="Use the equation for the magnitude of a vector in terms of its scalar components."
>}}

{{< fillin
  question="An adventurous dog strays from home, runs three blocks east, two blocks north, and one block east, one block north, and two blocks west. Assuming that each block is about a 100 yd, use the analytical method to find the dog’s net displacement vector, its magnitude, and its direction. Assume the $+x$-axis is to the east. Enter the direction as an angle in degrees, measured north of east."
  answer="56.3"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$56.3^\circ$ north of east"
  hint="Draw the right triangle that the scalar components of the net displacement form, and use the tangent of the angle the question names."
>}}

{{< selfcheck question="An adventurous dog strays from home, runs three blocks east, two blocks north, and one block east, one block north, and two blocks west. Assuming that each block is about a 100 yd, use the analytical method to find the dog’s net displacement vector, its magnitude, and its direction. Assume the $+x$-axis is to the east. How would your answer be affected if each block was about 100 m?" hint="Go through your calculation again, and ask where the length of a block enters it." >}}
The numerical answers would stay the same but the physical unit would be meters. The physical meaning and distances would be about the same because 1 yd is comparable with 1 m.
===CHECKS===
the numerical answers would stay the same
the physical unit would be meters
1 yd is comparable with 1 m
{{< /selfcheck >}}

{{< fillin
  question="At one point in space, the direction of the electric field vector is given in the Cartesian system by the unit vector $\hat{\mathbf{E}} = \frac{1}{\sqrt{5}}\hat{\mathbf{i}} - \frac{2}{\sqrt{5}}\hat{\mathbf{j}}$. If the magnitude of the electric field vector is $E$ = 400.0 V/m, what are the scalar components $E_x$, $E_y$, and $E_z$ of the electric field vector $\vec{\mathbf{E}}$ at this point? Enter the scalar component $E_x$ in V/m."
  answer="178.9"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$178.9\ \text{V/m}$"
  hint="Use the equation that relates a vector, its magnitude, and its unit vector of direction."
>}}

{{< fillin
  question="At one point in space, the direction of the electric field vector is given in the Cartesian system by the unit vector $\hat{\mathbf{E}} = \frac{1}{\sqrt{5}}\hat{\mathbf{i}} - \frac{2}{\sqrt{5}}\hat{\mathbf{j}}$. If the magnitude of the electric field vector is $E$ = 400.0 V/m, what are the scalar components $E_x$, $E_y$, and $E_z$ of the electric field vector $\vec{\mathbf{E}}$ at this point? Enter the scalar component $E_y$ in V/m."
  answer="-357.8"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$-357.8\ \text{V/m}$"
  hint="Use the equation that relates a vector, its magnitude, and its unit vector of direction."
>}}

{{< fillin
  question="At one point in space, the direction of the electric field vector is given in the Cartesian system by the unit vector $\hat{\mathbf{E}} = \frac{1}{\sqrt{5}}\hat{\mathbf{i}} - \frac{2}{\sqrt{5}}\hat{\mathbf{j}}$. If the magnitude of the electric field vector is $E$ = 400.0 V/m, what are the scalar components $E_x$, $E_y$, and $E_z$ of the electric field vector $\vec{\mathbf{E}}$ at this point? Enter the scalar component $E_z$ in V/m."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{V/m}$"
  hint="Use the equation that relates a vector, its magnitude, and its unit vector of direction."
>}}

{{< fillin
  question="At one point in space, the direction of the electric field vector is given in the Cartesian system by the unit vector $\hat{\mathbf{E}} = \frac{1}{\sqrt{5}}\hat{\mathbf{i}} - \frac{2}{\sqrt{5}}\hat{\mathbf{j}}$. What is the direction angle $\theta_E$ of the electric field vector at this point? Enter the direction angle as an exact expression with an inverse tangent, measured counterclockwise from the positive $x$-axis, between $-90^\circ$ and $90^\circ$."
  answer="-\arctan(2)"
  answerDisplay="$-\tan^{-1}(2)$"
  hint="Compare the direction of a vector with the direction of its unit vector, then write the tangent of the direction angle as a ratio of scalar components."
>}}

{{< fillin
  question="In the control tower at a regional airport, an air traffic controller monitors two aircraft that travel in straight paths directly away from the control tower. One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal, and moving $30^\circ$ north of west. At some moment in time, the controller notes that the Boeing is at an altitude of 2500 m and the DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$ above the horizontal, and cruising directly west. Find the position vectors of the planes relative to the control tower at this time. Enter the $x$-component of the position vector $\vec{\mathbf{R}}_B$ of the Boeing in kilometers, with the $x$-axis to the east, the $y$-axis to the north, and the $z$-axis up."
  answer="-12"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-12\ \text{km}$"
  hint="Draw the right triangle that the altitude and the angle of climb give and find its horizontal side, then resolve that side to its scalar components along the axes the question names."
>}}

*Source note:* the answer graded here is not the one the source prints for the $x$-component of the position vector of the Boeing; the source’s value does not follow from the stem’s data.

{{< fillin
  question="In the control tower at a regional airport, an air traffic controller monitors two aircraft that travel in straight paths directly away from the control tower. One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal, and moving $30^\circ$ north of west. At some moment in time, the controller notes that the Boeing is at an altitude of 2500 m and the DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$ above the horizontal, and cruising directly west. Find the position vectors of the planes relative to the control tower at this time. Enter the $y$-component of the position vector $\vec{\mathbf{R}}_B$ of the Boeing in kilometers, with the $x$-axis to the east, the $y$-axis to the north, and the $z$-axis up."
  answer="7.1"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.1\ \text{km}$"
  hint="Draw the right triangle that the altitude and the angle of climb give and find its horizontal side, then resolve that side to its scalar components along the axes the question names."
>}}

{{< fillin
  question="In the control tower at a regional airport, an air traffic controller monitors two aircraft that travel in straight paths directly away from the control tower. One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal, and moving $30^\circ$ north of west. At some moment in time, the controller notes that the Boeing is at an altitude of 2500 m and the DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$ above the horizontal, and cruising directly west. Find the position vectors of the planes relative to the control tower at this time. Enter the $z$-component of the position vector $\vec{\mathbf{R}}_B$ of the Boeing in kilometers, with the $x$-axis to the east, the $y$-axis to the north, and the $z$-axis up."
  answer="2.500"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$2.500\ \text{km}$"
  hint="Recall what each axis measures, and find which quantity in the question lies along the $z$-axis."
>}}

{{< fillin
  question="In the control tower at a regional airport, an air traffic controller monitors two aircraft that travel in straight paths directly away from the control tower. One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal, and moving $30^\circ$ north of west. At some moment in time, the controller notes that the Boeing is at an altitude of 2500 m and the DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$ above the horizontal, and cruising directly west. Find the position vectors of the planes relative to the control tower at this time. Enter the $x$-component of the position vector $\vec{\mathbf{R}}_D$ of the DC-3 in kilometers, with the $x$-axis to the east, the $y$-axis to the north, and the $z$-axis up."
  answer="-34"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-34\ \text{km}$"
  hint="Draw the right triangle that the altitude and the angle of climb give and find its horizontal side, then resolve that side to its scalar components along the axes the question names."
>}}

{{< fillin
  question="In the control tower at a regional airport, an air traffic controller monitors two aircraft that travel in straight paths directly away from the control tower. One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal, and moving $30^\circ$ north of west. At some moment in time, the controller notes that the Boeing is at an altitude of 2500 m and the DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$ above the horizontal, and cruising directly west. Find the position vectors of the planes relative to the control tower at this time. Enter the $y$-component of the position vector $\vec{\mathbf{R}}_D$ of the DC-3 in kilometers, with the $x$-axis to the east, the $y$-axis to the north, and the $z$-axis up."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{km}$"
  hint="Draw the right triangle that the altitude and the angle of climb give and find its horizontal side, then resolve that side to its scalar components along the axes the question names."
>}}

{{< fillin
  question="In the control tower at a regional airport, an air traffic controller monitors two aircraft that travel in straight paths directly away from the control tower. One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal, and moving $30^\circ$ north of west. At some moment in time, the controller notes that the Boeing is at an altitude of 2500 m and the DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$ above the horizontal, and cruising directly west. Find the position vectors of the planes relative to the control tower at this time. Enter the $z$-component of the position vector $\vec{\mathbf{R}}_D$ of the DC-3 in kilometers, with the $x$-axis to the east, the $y$-axis to the north, and the $z$-axis up."
  answer="3.000"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$3.000\ \text{km}$"
  hint="Recall what each axis measures, and find which quantity in the question lies along the $z$-axis."
>}}

{{< fillin
  question="In the control tower at a regional airport, an air traffic controller monitors two aircraft that travel in straight paths directly away from the control tower. One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal, and moving $30^\circ$ north of west. At some moment in time, the controller notes that the Boeing is at an altitude of 2500 m and the DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$ above the horizontal, and cruising directly west. What is the distance between the planes at this time? Enter the distance in kilometers."
  answer="23"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$23\ \text{km}$"
  hint="The distance between two points is the magnitude of the displacement vector from one point to the other."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 2.3: Algebra of Vectors](https://openstax.org/books/university-physics-volume-1/pages/2-3-algebra-of-vectors) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its five boxed equations kept in boxes, and its axis letters, point letters, and quantity symbols set as math in running text; long equations broken into aligned rows to fit the column, and the braces that group the equations of the examples’ solutions dropped; one typo corrected, “directions are the angles” in the skier example printed “directions as the angles”; numbered references to equations, figures, and examples replaced by describing phrases, and each reference to another section of this book linked to that section’s page; the seven worked examples set as prose, with the parts the source titles; in the example on the analytical computation of a resultant, one component corrected and the components carried with one more digit into the sums, which changes four other numbers, with a Source note; in the tug-of-war example, rounded values replaced by carried ones and the magnitude of the fourth dog’s force corrected, with a Source note; in the skier example, the direction of the return corrected, with a Source note; a note added under the figure of the three resultants, two of whose printed magnitudes differ in the last digit from what the data give, and notes added under the tug-of-war figure and the drawing of five vectors, which are not drawn to scale; the four figures re-encoded as WebP, with alt text written from the artwork (the source’s description of the tug-of-war figure gives the dogs other names than the figure prints); the three Check Your Understanding questions adapted as six fill-ins at their source positions, one item per quantity asked (per component for the vector of the first), without their label, their printed answers serving as the keys rather than appearing as text, with a sentence added after each stem naming what to enter and with a line on how to type a vector above the first item that asks for one; the magnitude and the direction angle that the first of them asks to verify replaced by the values its data give, with a Source note; the instruction to draw a vector diagram left out of the second, since the source’s answer shows no diagram, and the instruction to verify that a vector is a unit vector left out of the third, since the source prints no answer to it; the worked example on the direction of motion prints the angle that the third question asks for, which remains as the source asks it; the eight end-of-section exercises the source keys, all Problems, adapted into the interactive Practice block as 33 fill-ins and one self-check, one item per lettered part and per quantity asked, or per component where the components of a vector are not all graded alike, with a sentence added after each fill-in’s stem naming what to enter; the lead-ins of the lettered parts restated in the singular where they address the parts together; the fractions of the electric-field exercise’s unit vector stacked, and the magnitude of the field left out of the question on its direction angle, which does not use it; “the preceding figure” in the exercise on two vector equations replaced by “the figure above”, and that figure brought from the unkeyed exercise before it; the drawing of two tugboats that only an omitted exercise uses left out; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s key for the $x$-component of the position of the Boeing corrected, with a Source note; the castaway’s voyage is also asked in Section 2.1, there with a graphical method, and so is the question about vector $\vec{\mathbf{G}}$; a note added after the example on the analytical computation of a resultant, saying how its first part differs from the example in Section 2.1; and the seven end-of-section exercises the source prints no answer for omitted.</small>
