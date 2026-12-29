---
title: Coordinate Systems and Components of a Vector
description: >-
  Vector and scalar components, unit vectors of the axes, the magnitude and
  direction angle of a vector, polar coordinates, and vectors in three
  dimensions — adapted from OpenStax University Physics Volume 1, Section 2.2.
source_section: "2.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe vectors in two and three dimensions in terms of their components, using unit vectors along the axes.
- Distinguish between the vector components of a vector and the scalar components of a vector.
- Explain how the magnitude of a vector is defined in terms of the components of a vector.
- Identify the direction angle of a vector in a plane.
- Explain the connection between polar coordinates and Cartesian coordinates in a plane.
{{< /callout >}}

Vectors are usually described in terms of their components in a coordinate system. Even in everyday life we naturally invoke the concept of vector components in a rectangular coordinate system. For example, if you ask someone for directions to a particular location, you will more likely be told to go 40 km east and 30 km north than 50 km in the direction 37° north of east.

In a rectangular (Cartesian) $xy$-coordinate system in a plane, a point in a plane is described by a pair of coordinates ($x$, $y$). In a similar fashion, a vector $\vec{\mathbf{A}}$ in a plane is described by a pair of its *vector* coordinates. The $x$-coordinate of vector $\vec{\mathbf{A}}$ is called its $x$-component and the $y$-coordinate of vector $\vec{\mathbf{A}}$ is called its $y$-component. The vector $x$-component is a vector denoted by $\vec{\mathbf{A}}_x$. The vector $y$-component is a vector denoted by $\vec{\mathbf{A}}_y$. In the Cartesian system, the $x$ and $y$ **vector components** of a vector are the orthogonal projections, as illustrated in the figure below, of this vector onto the $x$- and $y$-axes, respectively. In this way, following the parallelogram rule for vector addition, each vector on a Cartesian plane can be expressed as the vector sum of its vector components:

$$\vec{\mathbf{A}} = \vec{\mathbf{A}}_x + \vec{\mathbf{A}}_y$$

As illustrated in the figure below, vector $\vec{\mathbf{A}}$ is the diagonal of the rectangle where the $x$-component $\vec{\mathbf{A}}_x$ is the side parallel to the $x$-axis and the $y$-component $\vec{\mathbf{A}}_y$ is the side parallel to the $y$-axis. Vector component $\vec{\mathbf{A}}_x$ is orthogonal to vector component $\vec{\mathbf{A}}_y$.

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_comp01" kind="diagram" eager="true" alt="A red vector A in the first quadrant points up and to the right from its tail at point b to its head at point e. From b, a horizontal red arrow, vector A sub x, and a vertical red arrow, vector A sub y, run along two sides of the rectangle that has vector A as its diagonal. The two components are drawn again in blue along the x- and y-axes, and the unit vectors i hat and j hat, at right angles to each other, start at the origin." longdesc="Horizontal x-axis and vertical y-axis. Point b, the tail of vector A, has the coordinates x sub b and y sub b; point e, its head, has the larger coordinates x sub e and y sub e. Dashed lines carry both points to the axes. The red vector is labeled “vector A = vector A sub x + vector A sub y”. The blue arrow on the x-axis runs from x sub b to x sub e and is labeled “vector A sub x = A sub x times i hat” and “A sub x = x sub e − x sub b”. The blue arrow on the y-axis runs from y sub b to y sub e and is labeled “vector A sub y = A sub y times j hat” and “A sub y = y sub e − y sub b”. At the origin, two short blue arrows, i hat along the x-axis and j hat along the y-axis, meet at a right-angle mark." >}}
Vector $\vec{\mathbf{A}}$ in a plane in the Cartesian coordinate system is the vector sum of its vector $x$- and $y$-components. The $x$-vector component $\vec{\mathbf{A}}_x$ is the orthogonal projection of vector $\vec{\mathbf{A}}$ onto the $x$-axis. The $y$-vector component $\vec{\mathbf{A}}_y$ is the orthogonal projection of vector $\vec{\mathbf{A}}$ onto the $y$-axis. The numbers $A_x$ and $A_y$ that multiply the unit vectors are the scalar components of the vector.
{{< /mediafigure >}}

It is customary to denote the positive direction on the $x$-axis by the unit vector $\hat{\mathbf{i}}$ and the positive direction on the $y$-axis by the unit vector $\hat{\mathbf{j}}$. **Unit vectors of the axes**, $\hat{\mathbf{i}}$ and $\hat{\mathbf{j}}$, define two orthogonal directions in the plane. As shown in the figure above, the $x$- and $y$-components of a vector can now be written in terms of the unit vectors of the axes:

$$\begin{cases} \vec{\mathbf{A}}_x = A_x\hat{\mathbf{i}} \\ \vec{\mathbf{A}}_y = A_y\hat{\mathbf{j}} \end{cases}$$

The vectors $\vec{\mathbf{A}}_x$ and $\vec{\mathbf{A}}_y$ defined by these two equations are the *vector components* of vector $\vec{\mathbf{A}}$. The numbers $A_x$ and $A_y$ that define the vector components in these equations are the **scalar components** of vector $\vec{\mathbf{A}}$. Combining the vector sum $\vec{\mathbf{A}} = \vec{\mathbf{A}}_x + \vec{\mathbf{A}}_y$ with these two equations, we obtain the **component form of a vector**:

{{< equationbox >}}
$$\vec{\mathbf{A}} = A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}}$$
{{< /equationbox >}}

If we know the coordinates $b(x_b, y_b)$ of the origin point of a vector (where $b$ stands for “beginning”) and the coordinates $e(x_e, y_e)$ of the end point of a vector (where $e$ stands for “end”), we can obtain the scalar components of a vector simply by subtracting the origin point coordinates from the end point coordinates:

{{< equationbox >}}
$$\begin{cases} A_x = x_e - x_b \\ A_y = y_e - y_b \end{cases}$$
{{< /equationbox >}}

**Example.** *Displacement of a Mouse Pointer.* A mouse pointer on the display monitor of a computer at its initial position is at point (6.0 cm, 1.6 cm) with respect to the lower left-side corner. If you move the pointer to an icon located at point (2.0 cm, 4.5 cm), what is the displacement vector of the pointer?

**Strategy.** The origin of the $xy$-coordinate system is the lower left-side corner of the computer monitor. Therefore, the unit vector $\hat{\mathbf{i}}$ on the $x$-axis points horizontally to the right and the unit vector $\hat{\mathbf{j}}$ on the $y$-axis points vertically upward. The origin of the displacement vector is located at point $b$(6.0, 1.6) and the end of the displacement vector is located at point $e$(2.0, 4.5). Substitute the coordinates of these points into the equations above for the scalar components to find the scalar components $D_x$ and $D_y$ of the displacement vector $\vec{\mathbf{D}}$. Finally, substitute the coordinates into the component form of a vector to write the displacement vector in the vector component form.

**Solution.** We identify $x_b$ = 6.0, $x_e$ = 2.0, $y_b$ = 1.6, and $y_e$ = 4.5, where the physical unit is 1 cm. The scalar $x$- and $y$-components of the displacement vector are

$$\begin{aligned} D_x &= x_e - x_b = (2.0 - 6.0)\ \text{cm} = -4.0\ \text{cm} \\ D_y &= y_e - y_b = (4.5 - 1.6)\ \text{cm} = +2.9\ \text{cm} \end{aligned}$$

The vector component form of the displacement vector is

$$\begin{aligned} \vec{\mathbf{D}} &= D_x\hat{\mathbf{i}} + D_y\hat{\mathbf{j}} = (-4.0\ \text{cm})\hat{\mathbf{i}} + (2.9\ \text{cm})\hat{\mathbf{j}} \\ &= (-4.0\hat{\mathbf{i}} + 2.9\hat{\mathbf{j}})\ \text{cm} \end{aligned}$$

This solution is shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_comp02" kind="diagram" alt="A red vector D points up and to the left from its tail at point b, with coordinates (6.0, 1.6), to its head at point e, with coordinates (2.0, 4.5). From b, a red arrow, vector D sub x, points left to x = 2.0, and a red arrow, vector D sub y, points up to y = 4.5. The two components are drawn again in blue along the axes: one on the x-axis from 6.0 to 2.0, and one on the y-axis from 1.6 to 4.5." longdesc="Horizontal x-axis with 2.0 and 6.0 marked, and vertical y-axis with 1.6 and 4.5 marked. Dashed lines carry points b and e to the axes and complete the rectangle that has vector D as its diagonal; a right-angle mark stands at its lower left corner. The red vector from b to e is labeled “vector D = vector D sub x + vector D sub y”. The blue arrow on the x-axis points left and is labeled “vector D sub x = −4.0 i hat” and “D sub x = 2.0 − 6.0 = −4.0”. The blue arrow on the y-axis points up and is labeled “vector D sub y = +2.9 j hat” and “D sub y = 4.5 − 1.6”." >}}
The graph of the displacement vector. The vector points from the origin point at $b$ to the end point at $e$.
{{< /mediafigure >}}

**Significance.** Notice that the physical unit—here, 1 cm—can be placed either with each component immediately before the unit vector or globally for both components, as in the component form of $\vec{\mathbf{D}}$ above. Often, the latter way is more convenient because it is simpler.

The vector $x$-component $\vec{\mathbf{D}}_x = -4.0\hat{\mathbf{i}} = 4.0(-\hat{\mathbf{i}})$ of the displacement vector has the magnitude $|\vec{\mathbf{D}}_x| = \lvert -4.0\rvert|\hat{\mathbf{i}}| = 4.0$ because the magnitude of the unit vector is $|\hat{\mathbf{i}}|$ = 1. Notice, too, that the direction of the $x$-component is $-\hat{\mathbf{i}}$, which is antiparallel to the direction of the $+x$-axis; hence, the $x$-component vector $\vec{\mathbf{D}}_x$ points to the left, as shown in the figure above. The scalar $x$-component of vector $\vec{\mathbf{D}}$ is $D_x$ = −4.0.

Similarly, the vector $y$-component $\vec{\mathbf{D}}_y = +2.9\hat{\mathbf{j}}$ of the displacement vector has magnitude $|\vec{\mathbf{D}}_y| = |2.9||\hat{\mathbf{j}}| = 2.9$ because the magnitude of the unit vector is $|\hat{\mathbf{j}}|$ = 1. The direction of the $y$-component is $+\hat{\mathbf{j}}$, which is parallel to the direction of the $+y$-axis. Therefore, the $y$-component vector $\vec{\mathbf{D}}_y$ points up, as seen in the figure above. The scalar $y$-component of vector $\vec{\mathbf{D}}$ is $D_y$ = +2.9. The displacement vector $\vec{\mathbf{D}}$ is the resultant of its two *vector* components.

The vector component form of the displacement vector tells us that the mouse pointer has been moved on the monitor 4.0 cm to the left and 2.9 cm upward from its initial position.

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A blue fly lands on a sheet of graph paper at a point located 10.0 cm to the right of its left edge and 8.0 cm above its bottom edge and walks slowly to a point located 5.0 cm from the left edge and 5.0 cm from the bottom edge. Choose the rectangular coordinate system with the origin at the lower left-side corner of the paper and find the displacement vector of the fly. Enter the displacement as a vector, in centimeters."
  answer="\langle -5.0,-3.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(-5.0\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}})\ \text{cm}$"
  hint="Identify the beginning point and the end point of the displacement, then use the equations for scalar components in terms of the coordinates of those points."
>}}

When we know the scalar components $A_x$ and $A_y$ of a vector $\vec{\mathbf{A}}$, we can find its magnitude $A$ and its direction angle $\theta_A$. The **direction angle**—or direction, for short—is the angle the vector forms with the positive direction on the $x$-axis. The angle $\theta_A$ is measured in the *counterclockwise direction* from the $+x$-axis to the vector (shown in the figure below). Because the lengths $A$, $A_x$, and $A_y$ form a right triangle, they are related by the Pythagorean theorem:

{{< equationbox >}}
$$A^2 = A_x^2 + A_y^2 \ \Leftrightarrow\  A = \sqrt{A_x^2 + A_y^2}$$
{{< /equationbox >}}

This equation works even if the scalar components of a vector are negative. The direction angle $\theta_A$ of a vector is defined via the tangent function of angle $\theta_A$ in the triangle shown in the figure below:

{{< equationbox >}}
$$\tan\theta = \frac{A_y}{A_x}$$
{{< /equationbox >}}

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_comp03" kind="diagram" alt="A red vector A points up and to the right and is the hypotenuse of a right triangle. Braces mark the triangle’s horizontal side as A sub x, its vertical side as A sub y, and its hypotenuse as A = √(A sub x² + A sub y²). A curved arrow at the tail of vector A turns counterclockwise from the horizontal side to the vector and is labeled θ sub A. Blue arrows on the axes show vector A sub x, equal to A sub x times i hat, and vector A sub y, equal to A sub y times j hat." >}}
When the vector lies either in the first quadrant or in the fourth quadrant, where component $A_x$ is positive (shown in the next figure), the direction angle $\theta_A$ in the tangent equation above is identical to the angle $\theta$.
{{< /mediafigure >}}

When the vector lies either in the first quadrant or in the fourth quadrant, where component $A_x$ is positive (shown in the figure below), the angle $\theta$ in the tangent equation above is identical to the direction angle $\theta_A$. For vectors in the fourth quadrant, angle $\theta$ is negative, which means that for these vectors, direction angle $\theta_A$ is measured *clockwise* from the positive $x$-axis. Similarly, for vectors in the second quadrant, angle $\theta$ is negative. When the vector lies in either the second or third quadrant, where component $A_x$ is negative, the direction angle is $\theta_A = \theta + 180^\circ$ (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_comp04" kind="diagram" alt="Four graphs, one per quadrant, each with a red vector A drawn from the origin and its two components in blue along the axes. In quadrant I both components are positive; in II the x-component is negative and the y-component positive; in III both are negative; in IV the x-component is positive and the y-component negative. In I and IV a curved arrow labeled θ sub A runs from the positive x-axis to the vector. II and III have two curved arrows: θ sub A from the positive x-axis, and θ from the negative x-axis." longdesc="Quadrant I (upper left graph): vector A points up and to the right, with A sub x > 0 and A sub y > 0; θ sub A opens counterclockwise from the positive x-axis to the vector and is less than 90°. Quadrant II (upper right graph): vector A points up and to the left, with A sub x < 0 and A sub y > 0; θ sub A opens counterclockwise from the positive x-axis and is between 90° and 180°, while θ opens clockwise from the negative x-axis to the vector and is less than 90°. Quadrant III (lower right graph): vector A points down and to the left, with A sub x < 0 and A sub y < 0; θ sub A opens counterclockwise from the positive x-axis and is between 180° and 270°, while θ opens counterclockwise from the negative x-axis to the vector and is less than 90°. Quadrant IV (lower left graph): vector A points down and to the right, with A sub x > 0 and A sub y < 0; θ sub A opens clockwise from the positive x-axis to the vector and is less than 90° in size." >}}
Scalar components of a vector may be positive or negative. Vectors in the first quadrant (I) have both scalar components positive and vectors in the third quadrant have both scalar components negative. For vectors in quadrants II and III, the direction angle of a vector is $\theta_A = \theta + 180^\circ$.
{{< /mediafigure >}}

**Example.** *Magnitude and Direction of the Displacement Vector.* You move a mouse pointer on the display monitor from its initial position at point (6.0 cm, 1.6 cm) to an icon located at point (2.0 cm, 4.5 cm). What are the magnitude and direction of the displacement vector of the pointer?

**Strategy.** In the example of the mouse pointer above, we found the displacement vector $\vec{\mathbf{D}}$ of the mouse pointer (see its vector component form there). We identify its scalar components $D_x$ = −4.0 cm and $D_y$ = +2.9 cm and substitute into the magnitude equation and the tangent equation above to find the magnitude $D$ and direction $\theta_D$, respectively.

**Solution.** The magnitude of vector $\vec{\mathbf{D}}$ is

$$\begin{aligned} D &= \sqrt{D_x^2 + D_y^2} = \sqrt{(-4.0\ \text{cm})^2 + (2.9\ \text{cm})^2} \\ &= \sqrt{(4.0)^2 + (2.9)^2}\ \text{cm} = 4.9\ \text{cm} \end{aligned}$$

The direction angle is

$$\begin{aligned} \tan\theta &= \frac{D_y}{D_x} = \frac{+2.9\ \text{cm}}{-4.0\ \text{cm}} = -0.725 \\[6pt] \Rightarrow \theta &= \tan^{-1}(-0.725) = -35.9^\circ \end{aligned}$$

Vector $\vec{\mathbf{D}}$ lies in the second quadrant, so its direction angle is

$$\theta_D = \theta + 180^\circ = -35.94^\circ + 180^\circ = 144.1^\circ$$

*Source note:* the source adds 180° to the angle it has already rounded, −35.9°. Here that angle is printed in the last step with the digits that are carried, and only the result is rounded; the result is the same.

{{< fillin
  question="If the displacement vector of a blue fly walking on a sheet of graph paper is $\vec{\mathbf{D}} = (-5.00\hat{\mathbf{i}} - 3.00\hat{\mathbf{j}})$ cm, find its magnitude and direction. Enter the magnitude in centimeters."
  answer="5.83"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$5.83\ \text{cm}$"
  hint="Use the equation for the magnitude of a vector in terms of its scalar components."
>}}

{{< fillin
  question="If the displacement vector of a blue fly walking on a sheet of graph paper is $\vec{\mathbf{D}} = (-5.00\hat{\mathbf{i}} - 3.00\hat{\mathbf{j}})$ cm, find its magnitude and direction. Enter the direction angle in degrees, measured counterclockwise from the positive $x$-axis, between $0^\circ$ and $360^\circ$."
  answer="211.0"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$211.0^\circ$"
  hint="Use the tangent equation, then decide which quadrant the vector lies in and how the direction angle is found there."
>}}

In many applications, the magnitudes and directions of vector quantities are known and we need to find the resultant of many vectors. For example, imagine 400 cars moving on the Golden Gate Bridge in San Francisco in a strong wind. Each car gives the bridge a different push in various directions and we would like to know how big the resultant push can possibly be. We have already gained some experience with the geometric construction of vector sums, so we know the task of finding the resultant by drawing the vectors and measuring their lengths and angles may become intractable pretty quickly, leading to huge errors. Worries like this do not appear when we use analytical methods. The very first step in an analytical approach is to find vector components when the direction and magnitude of a vector are known.

Let us return to the right triangle in the figure of vector $\vec{\mathbf{A}}$ and its direction angle above. The quotient of the adjacent side $A_x$ to the hypotenuse $A$ is the cosine function of direction angle $\theta_A$, $A_x/A = \cos\theta_A$, and the quotient of the opposite side $A_y$ to the hypotenuse $A$ is the sine function of $\theta_A$, $A_y/A = \sin\theta_A$. When magnitude $A$ and direction $\theta_A$ are known, we can solve these relations for the scalar components:

{{< equationbox >}}
$$\begin{cases} A_x = A\cos\theta_A \\ A_y = A\sin\theta_A \end{cases}$$
{{< /equationbox >}}

When calculating vector components with these equations, care must be taken with the angle. The direction angle $\theta_A$ of a vector is the angle measured *counterclockwise* from the positive direction on the $x$-axis to the vector. The clockwise measurement gives a negative angle.

**Example.** *Components of Displacement Vectors.* A rescue party for a missing child follows a search dog named Trooper. Trooper wanders a lot and makes many trial sniffs along many different paths. Trooper eventually finds the child and the story has a happy ending, but his displacements on various legs seem to be truly convoluted. On one of the legs he walks 200.0 m southeast, then he runs north some 300.0 m. On the third leg, he examines the scents carefully for 50.0 m in the direction 30° west of north. On the fourth leg, Trooper goes directly south for 80.0 m, picks up a fresh scent and turns 23° west of south for 150.0 m. Find the scalar components of Trooper’s displacement vectors and his displacement vectors in vector component form for each leg.

**Strategy.** Let’s adopt a rectangular coordinate system with the positive $x$-axis in the direction of geographic east, with the positive $y$-direction pointed to geographic north. Explicitly, the unit vector $\hat{\mathbf{i}}$ of the $x$-axis points east and the unit vector $\hat{\mathbf{j}}$ of the $y$-axis points north. Trooper makes five legs, so there are five displacement vectors. We start by identifying their magnitudes and direction angles, then we use the equations above to find the scalar components of the displacements and the component form of a vector for the displacement vectors.

**Solution.** On the first leg, the displacement magnitude is $L_1$ = 200.0 m and the direction is southeast. For direction angle $\theta_1$ we can take either 45° measured clockwise from the east direction or $45^\circ + 270^\circ$ measured counterclockwise from the east direction. With the first choice, $\theta_1$ = −45°. With the second choice, $\theta_1$ = +315°. We can use either one of these two angles. The components are

$$\begin{aligned} L_{1x} &= L_1\cos\theta_1 = (200.0\ \text{m})\cos 315^\circ \\ &= 141.4\ \text{m} \\[6pt] L_{1y} &= L_1\sin\theta_1 = (200.0\ \text{m})\sin 315^\circ \\ &= -141.4\ \text{m} \end{aligned}$$

The displacement vector of the first leg is

$$\vec{\mathbf{L}}_1 = L_{1x}\hat{\mathbf{i}} + L_{1y}\hat{\mathbf{j}} = (141.4\hat{\mathbf{i}} - 141.4\hat{\mathbf{j}})\ \text{m}$$

On the second leg of Trooper’s wanderings, the magnitude of the displacement is $L_2$ = 300.0 m and the direction is north. The direction angle is $\theta_2$ = +90°. We obtain the following results:

$$\begin{aligned} L_{2x} &= L_2\cos\theta_2 = (300.0\ \text{m})\cos 90^\circ \\ &= 0.0 \\[6pt] L_{2y} &= L_2\sin\theta_2 = (300.0\ \text{m})\sin 90^\circ \\ &= 300.0\ \text{m} \\[6pt] \vec{\mathbf{L}}_2 &= L_{2x}\hat{\mathbf{i}} + L_{2y}\hat{\mathbf{j}} = (300.0\ \text{m})\hat{\mathbf{j}} \end{aligned}$$

On the third leg, the displacement magnitude is $L_3$ = 50.0 m and the direction is 30° west of north. The direction angle measured counterclockwise from the eastern direction is $\theta_3 = 30^\circ + 90^\circ = +120^\circ$. This gives the following answers:

$$\begin{aligned} L_{3x} &= L_3\cos\theta_3 = (50.0\ \text{m})\cos 120^\circ \\ &= -25.0\ \text{m} \\[6pt] L_{3y} &= L_3\sin\theta_3 = (50.0\ \text{m})\sin 120^\circ \\ &= +43.3\ \text{m} \\[6pt] \vec{\mathbf{L}}_3 &= L_{3x}\hat{\mathbf{i}} + L_{3y}\hat{\mathbf{j}} = (-25.0\hat{\mathbf{i}} + 43.3\hat{\mathbf{j}})\ \text{m} \end{aligned}$$

On the fourth leg of the excursion, the displacement magnitude is $L_4$ = 80.0 m and the direction is south. The direction angle can be taken as either $\theta_4$ = −90° or $\theta_4$ = +270°. We obtain

$$\begin{aligned} L_{4x} &= L_4\cos\theta_4 = (80.0\ \text{m})\cos(-90^\circ) \\ &= 0 \\[6pt] L_{4y} &= L_4\sin\theta_4 = (80.0\ \text{m})\sin(-90^\circ) \\ &= -80.0\ \text{m} \\[6pt] \vec{\mathbf{L}}_4 &= L_{4x}\hat{\mathbf{i}} + L_{4y}\hat{\mathbf{j}} = (-80.0\ \text{m})\hat{\mathbf{j}} \end{aligned}$$

On the last leg, the magnitude is $L_5$ = 150.0 m and the angle is $\theta_5 = -23^\circ + 270^\circ = +247^\circ$ (23° west of south), which gives

$$\begin{aligned} L_{5x} &= L_5\cos\theta_5 = (150.0\ \text{m})\cos 247^\circ \\ &= -58.6\ \text{m} \\[6pt] L_{5y} &= L_5\sin\theta_5 = (150.0\ \text{m})\sin 247^\circ \\ &= -138.1\ \text{m} \\[6pt] \vec{\mathbf{L}}_5 &= L_{5x}\hat{\mathbf{i}} + L_{5y}\hat{\mathbf{j}} = (-58.6\hat{\mathbf{i}} - 138.1\hat{\mathbf{j}})\ \text{m} \end{aligned}$$

{{< fillin
  question="If Trooper runs 20 m west before taking a rest, what is his displacement vector? Enter the displacement as a vector, in meters."
  answer="\langle -20,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(-20\ \text{m})\hat{\mathbf{i}}$"
  hint="Use the coordinate system of the example above, and find the direction angle of this displacement in it."
>}}

## Polar Coordinates

To describe locations of points or vectors in a plane, we need two orthogonal directions. In the Cartesian coordinate system these directions are given by unit vectors $\hat{\mathbf{i}}$ and $\hat{\mathbf{j}}$ along the $x$-axis and the $y$-axis, respectively. The Cartesian coordinate system is very convenient to use in describing displacements and velocities of objects and the forces acting on them. However, it becomes cumbersome when we need to describe the rotation of objects. When describing rotation, we usually work in the **polar coordinate system**.

In the polar coordinate system, the location of point $P$ in a plane is given by two **polar coordinates** (shown in the figure below). The first polar coordinate is the **radial coordinate** $r$, which is the distance of point $P$ from the origin. The second polar coordinate is an angle $\varphi$ that the radial vector makes with some chosen direction, usually the positive $x$-direction. In polar coordinates, angles are measured in radians, or rads. The radial vector is attached at the origin and points away from the origin to point $P$. This radial direction is described by a unit radial vector $\hat{\mathbf{r}}$. The second unit vector $\hat{\mathbf{t}}$ is a vector orthogonal to the radial direction $\hat{\mathbf{r}}$. The positive $+\hat{\mathbf{t}}$ direction indicates how the angle $\varphi$ changes in the counterclockwise direction. In this way, a point $P$ that has coordinates ($x$, $y$) in the rectangular system can be described equivalently in the polar coordinate system by the two polar coordinates $(r, \varphi)$. The pair of equations $A_x = A\cos\theta_A$ and $A_y = A\sin\theta_A$ is valid for any vector, so we can use it to express the $x$- and $y$-coordinates of vector $\vec{\mathbf{r}}$. In this way, we obtain the connection between the polar coordinates and rectangular coordinates of point $P$:

{{< equationbox >}}
$$\begin{cases} x = r\cos\varphi \\ y = r\sin\varphi \end{cases}$$
{{< /equationbox >}}

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_polar" kind="diagram" alt="A blue vector r points up and to the right from the origin to point P, labeled with its polar coordinates r and φ. A curved arrow labeled φ turns counterclockwise from the x-axis to the vector. Dashed lines run from P to both axes. On the dashed line that continues vector r beyond P, two short blue arrows start at one point at right angles: r hat, pointing away from the origin along the line, and t hat, pointing up and to the left, 90° counterclockwise from r hat. At the top of the graph are the equations x = r cos φ and y = r sin φ." >}}
Using polar coordinates, the unit vector $\hat{\mathbf{r}}$ defines the positive direction along the radius $r$ (radial direction) and, orthogonal to it, the unit vector $\hat{\mathbf{t}}$ defines the positive direction of rotation by the angle $\varphi$.
{{< /mediafigure >}}

**Example.** *Polar Coordinates.* A treasure hunter finds one silver coin at a location 20.0 m away from a dry well in the direction 20° north of east and finds one gold coin at a location 10.0 m away from the well in the direction 20° north of west. What are the polar and rectangular coordinates of these findings with respect to the well?

**Strategy.** The well marks the origin of the coordinate system and east is the $+x$-direction. We identify radial distances from the locations to the origin, which are $r_\text{S}$ = 20.0 m (for the silver coin) and $r_\text{G}$ = 10.0 m (for the gold coin). To find the angular coordinates, we convert 20° to radians: $20^\circ = \pi\,20/180 = \pi/9$. We use the equations above to find the $x$- and $y$-coordinates of the coins.

**Solution.** The angular coordinate of the silver coin is $\varphi_\text{S} = \pi/9$, whereas the angular coordinate of the gold coin is $\varphi_\text{G} = \pi - \pi/9 = 8\pi/9$. Hence, the polar coordinates of the silver coin are $(r_\text{S}, \varphi_\text{S}) = (20.0\ \text{m}, \pi/9)$ and those of the gold coin are $(r_\text{G}, \varphi_\text{G}) = (10.0\ \text{m}, 8\pi/9)$. We substitute these coordinates into the equations above to obtain rectangular coordinates. For the gold coin, the coordinates are

$$\begin{aligned} x_\text{G} &= r_\text{G}\cos\varphi_\text{G} \\ &= (10.0\ \text{m})\cos 8\pi/9 \\ &= -9.4\ \text{m} \\[6pt] y_\text{G} &= r_\text{G}\sin\varphi_\text{G} \\ &= (10.0\ \text{m})\sin 8\pi/9 \\ &= 3.4\ \text{m} \\[6pt] \Rightarrow (x_\text{G}, y_\text{G}) &= (-9.4\ \text{m}, 3.4\ \text{m}) \end{aligned}$$

For the silver coin, the coordinates are

$$\begin{aligned} x_\text{S} &= r_\text{S}\cos\varphi_\text{S} \\ &= (20.0\ \text{m})\cos \pi/9 \\ &= 18.8\ \text{m} \\[6pt] y_\text{S} &= r_\text{S}\sin\varphi_\text{S} \\ &= (20.0\ \text{m})\sin \pi/9 \\ &= 6.8\ \text{m} \\[6pt] \Rightarrow (x_\text{S}, y_\text{S}) &= (18.8\ \text{m}, 6.8\ \text{m}) \end{aligned}$$

*Source note:* the source prints 18.9 m, twice, for the $x$-coordinate of the silver coin; $(20.0\ \text{m})\cos(\pi/9) = 18.79\ \text{m}$, which rounds to 18.8 m.

## Vectors in Three Dimensions

To specify the location of a point in space, we need three coordinates ($x$, $y$, $z$), where coordinates $x$ and $y$ specify locations in a plane, and coordinate $z$ gives a vertical position above or below the plane. Three-dimensional space has three orthogonal directions, so we need not two but *three* unit vectors to define a three-dimensional coordinate system. In the Cartesian coordinate system, the first two unit vectors are the unit vector of the $x$-axis $\hat{\mathbf{i}}$ and the unit vector of the $y$-axis $\hat{\mathbf{j}}$. The third unit vector $\hat{\mathbf{k}}$ is the direction of the $z$-axis (shown in the figure below). The order in which the axes are labeled, which is the order in which the three unit vectors appear, is important because it defines the orientation of the coordinate system. The order $x$-$y$-$z$, which is equivalent to the order $\hat{\mathbf{i}}$ - $\hat{\mathbf{j}}$ - $\hat{\mathbf{k}}$, defines the standard right-handed coordinate system (positive orientation). Notice that while previously the $y$-axis was used for the upward direction, in three dimensions we usually choose $z$ to represent the vertical. A right-handed coordinate system with $z$ up and with one of the remaining axes pointing to the right and the other out of the page must have the $y$-axis pointing right and $x$ out of the page, as illustrated here.

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_ijknew" kind="diagram" alt="A three-dimensional coordinate system drawn in perspective. Three blue arrows of unit length start at the origin and lie along three edges of a dashed cube: i hat points down and to the left along the x-axis, which stands for out of the page; j hat points to the right along the y-axis; and k hat points up along the z-axis." >}}
Three unit vectors define a Cartesian system in three-dimensional space. The order in which these unit vectors appear defines the orientation of the coordinate system. The order shown here defines the right-handed orientation.
{{< /mediafigure >}}

In three-dimensional space, vector $\vec{\mathbf{A}}$ has three vector components: the $x$-component $\vec{\mathbf{A}}_x = A_x\hat{\mathbf{i}}$, which is the part of vector $\vec{\mathbf{A}}$ along the $x$-axis; the $y$-component $\vec{\mathbf{A}}_y = A_y\hat{\mathbf{j}}$, which is the part of $\vec{\mathbf{A}}$ along the $y$-axis; and the $z$-component $\vec{\mathbf{A}}_z = A_z\hat{\mathbf{k}}$, which is the part of the vector along the $z$-axis. A vector in three-dimensional space is the vector sum of its three vector components (shown in the figure below):

{{< equationbox >}}
$$\vec{\mathbf{A}} = A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}}$$
{{< /equationbox >}}

If we know the coordinates of its origin $b(x_b, y_b, z_b)$ and of its end $e(x_e, y_e, z_e)$, its scalar components are obtained by taking their differences: $A_x$ and $A_y$ are given by $A_x = x_e - x_b$ and $A_y = y_e - y_b$, as in a plane, and the $z$-component is given by

{{< equationbox >}}
$$A_z = z_e - z_b$$
{{< /equationbox >}}

Magnitude $A$ is obtained by generalizing the equation for the magnitude of a vector in a plane to three dimensions:

{{< equationbox >}}
$$A = \sqrt{A_x^2 + A_y^2 + A_z^2}$$
{{< /equationbox >}}

This expression for the vector magnitude comes from applying the Pythagorean theorem twice. As seen in the figure below, the diagonal in the $xy$-plane has length $\sqrt{A_x^2 + A_y^2}$ and its square adds to the square $A_z^2$ to give $A^2$. Note that when the $z$-component is zero, the vector lies entirely in the $xy$-plane and its description is reduced to two dimensions.

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_vector3D" kind="diagram" alt="A three-dimensional coordinate system with a dashed rectangular box that has one corner at the origin. A red vector A runs from the origin to the opposite corner of the box. Three blue arrows from the origin lie along the edges of the box: vector A sub x, equal to A sub x times i hat, along the x-axis; vector A sub y, equal to A sub y times j hat, along the y-axis; and vector A sub z, equal to A sub z times k hat, along the z-axis. Dashed diagonals cross the bottom and top faces of the box, from the z-axis to the vertical edge at the head of vector A." >}}
A vector in three-dimensional space is the vector sum of its three vector components.
{{< /mediafigure >}}

**Example.** *Takeoff of a Drone.* During a takeoff of IAI Heron (shown in the photograph below), its position with respect to a control tower is 100 m above the ground, 300 m to the east, and 200 m to the north. One minute later, its position is 250 m above the ground, 1200 m to the east, and 2100 m to the north. What is the drone’s displacement vector with respect to the control tower? What is the magnitude of its displacement vector?

{{< mediafigure src="physics-1/CNX_UPhysics_02_02_heron" kind="photo" alt="A gray drone in flight against a blue sky with white clouds, seen from below and to one side. It has long, narrow wings, a yellow pod under its body, wheels extended below it, and two thin booms that run back from the wings to a tail with two upright fins." >}}
The drone IAI Heron in flight. (credit: SSgt Reynaldo Ramon, USAF)
{{< /mediafigure >}}

**Strategy.** We take the origin of the Cartesian coordinate system as the control tower. The direction of the $+x$-axis is given by unit vector $\hat{\mathbf{i}}$ to the east, the direction of the $+y$-axis is given by unit vector $\hat{\mathbf{j}}$ to the north, and the direction of the $+z$-axis is given by unit vector $\hat{\mathbf{k}}$, which points up from the ground. The drone’s first position is the origin (or, equivalently, the beginning) of the displacement vector and its second position is the end of the displacement vector.

**Solution.** We identify $b$(300.0 m, 200.0 m, 100.0 m) and $e$(1200 m, 2100 m, 250 m), and use the equations above for the scalar components to find the scalar components of the drone’s displacement vector:

$$\begin{aligned} D_x &= x_e - x_b = 1{,}200.0\ \text{m} - 300.0\ \text{m} \\ &= 900.0\ \text{m} \\[6pt] D_y &= y_e - y_b = 2{,}100.0\ \text{m} - 200.0\ \text{m} \\ &= 1{,}900.0\ \text{m} \\[6pt] D_z &= z_e - z_b = 250.0\ \text{m} - 100.0\ \text{m} \\ &= 150.0\ \text{m} \end{aligned}$$

We substitute these components into the component form of a vector in three dimensions to find the displacement vector:

$$\begin{aligned} \vec{\mathbf{D}} &= D_x\hat{\mathbf{i}} + D_y\hat{\mathbf{j}} + D_z\hat{\mathbf{k}} \\ &= 900.0\ \text{m}\,\hat{\mathbf{i}} + 1{,}900.0\ \text{m}\,\hat{\mathbf{j}} + 150.0\ \text{m}\,\hat{\mathbf{k}} \\ &= (0.90\hat{\mathbf{i}} + 1.90\hat{\mathbf{j}} + 0.15\hat{\mathbf{k}})\ \text{km} \end{aligned}$$

We substitute into the equation for the magnitude in three dimensions to find the magnitude of the displacement:

$$\begin{aligned} D &= \sqrt{D_x^2 + D_y^2 + D_z^2} \\ &= \sqrt{(0.90\ \text{km})^2 + (1.90\ \text{km})^2 + (0.15\ \text{km})^2} \\ &= 2.11\ \text{km} \end{aligned}$$

{{< fillin
  question="If the average velocity vector of the drone in the displacement in the example above is $\vec{\mathbf{u}} = (15.0\hat{\mathbf{i}} + 31.7\hat{\mathbf{j}} + 2.5\hat{\mathbf{k}})$ m/s, what is the magnitude of the drone’s velocity vector? Enter the magnitude in m/s."
  answer="35.2"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$35.2\ \text{m/s}$"
  hint="Use the equation for the magnitude of a vector in three dimensions."
>}}

## Summary

- Vectors are described in terms of their components in a coordinate system. In two dimensions (in a plane), vectors have two components. In three dimensions (in space), vectors have three components.
- A vector component of a vector is its part in an axis direction. The vector component is the product of the unit vector of an axis with its scalar component along this axis. A vector is the resultant of its vector components.
- Scalar components of a vector are differences of coordinates, where coordinates of the origin are subtracted from end point coordinates of a vector. In a rectangular system, the magnitude of a vector is the square root of the sum of the squares of its components.
- In a plane, the direction of a vector is given by an angle the vector has with the positive $x$-axis. This direction angle is measured counterclockwise. The scalar $x$-component of a vector can be expressed as the product of its magnitude with the cosine of its direction angle, and the scalar $y$-component can be expressed as the product of its magnitude with the sine of its direction angle.
- In a plane, there are two equivalent coordinate systems. The Cartesian coordinate system is defined by unit vectors $\hat{\mathbf{i}}$ and $\hat{\mathbf{j}}$ along the $x$-axis and the $y$-axis, respectively. The polar coordinate system is defined by the radial unit vector $\hat{\mathbf{r}}$, which gives the direction from the origin, and a unit vector $\hat{\mathbf{t}}$, which is perpendicular (orthogonal) to the radial direction.

## Key terms

- **component form of a vector** — a vector written as the vector sum of its components in terms of unit vectors.
- **direction angle** — in a plane, an angle between the positive direction of the $x$-axis and the vector, measured counterclockwise from the axis to the vector.
- **polar coordinate system** — an orthogonal coordinate system where location in a plane is given by polar coordinates.
- **polar coordinates** — a radial coordinate and an angle.
- **radial coordinate** — distance to the origin in a polar coordinate system.
- **scalar component** — a number that multiplies a unit vector in a vector component of a vector.
- **unit vectors of the axes** — unit vectors that define orthogonal directions in a plane or in space.
- **vector components** — orthogonal components of a vector; a vector is the vector sum of its vector components.

## Practice

### Describe vectors in two and three dimensions in terms of their components, using unit vectors along the axes

{{< mediafigure src="physics-1/CNX_UPhysics_02_01_problems_img_new" kind="diagram" alt="Five separate blue vectors beside a small pair of axes, x to the right and y up. Each vector is labeled with its magnitude, and the angle between it and a dashed horizontal line from its tail is marked. Vector A: labeled A = 10.0, marked 30° above the line to the right. Vector B: labeled B = 5.0, marked 53° above the line to the right. Vector C: labeled C = 12.0, marked 60° below the line to the right. Vector D: labeled D = 20.0, marked 37° above the line to the left. Vector E: labeled E = 20.0, marked 30° below the line to the left." >}}
{{< /mediafigure >}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal and points to the right, resolve the vectors given in the figure above to their scalar components and express them in vector component form. Enter vector $\vec{\mathbf{A}}$ in component form."
  answer="\langle 8.7,5.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.7\hat{\mathbf{i}} + 5.0\hat{\mathbf{j}}$"
  hint="Find the vector’s direction angle from the angle the figure marks, then use the equations for scalar components in terms of magnitude and direction angle."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal and points to the right, resolve the vectors given in the figure above to their scalar components and express them in vector component form. Enter vector $\vec{\mathbf{B}}$ in component form."
  answer="\langle 3.0,4.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.0\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}}$"
  hint="Find the vector’s direction angle from the angle the figure marks, then use the equations for scalar components in terms of magnitude and direction angle."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal and points to the right, resolve the vectors given in the figure above to their scalar components and express them in vector component form. Enter vector $\vec{\mathbf{C}}$ in component form."
  answer="\langle 6.0,-10\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.0\hat{\mathbf{i}} - 10\hat{\mathbf{j}}$"
  hint="Find the vector’s direction angle from the angle the figure marks, then use the equations for scalar components in terms of magnitude and direction angle."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal and points to the right, resolve the vectors given in the figure above to their scalar components and express them in vector component form. Enter vector $\vec{\mathbf{D}}$ in component form."
  answer="\langle -16,12\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-16\hat{\mathbf{i}} + 12\hat{\mathbf{j}}$"
  hint="Find the vector’s direction angle from the angle the figure marks, then use the equations for scalar components in terms of magnitude and direction angle."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal and points to the right, resolve the vectors given in the figure above to their scalar components and express them in vector component form. Enter vector $\vec{\mathbf{E}}$ in component form."
  answer="\langle -17,-10\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-17\hat{\mathbf{i}} - 10\hat{\mathbf{j}}$"
  hint="Find the vector’s direction angle from the angle the figure marks, then use the equations for scalar components in terms of magnitude and direction angle."
>}}

*Source note:* the source’s answer letters this vector $\vec{\mathbf{F}}$, where the figure above labels it $\vec{\mathbf{E}}$.

{{< mediafigure src="physics-1/CNX_UPhysics_02_01_problem3_img" kind="diagram" alt="A map with a compass rose, north up and east to the right. A cabin stands at the lower left, at the origin of a pair of axes, x to the right and y up. A straight red arrow labeled S, bold with an arrow above it, runs from the origin up and to the right to a red dot at the shore of a lake; it is labeled S = 5.0 km, and the angle between it and the x-axis is labeled 40°. Two winding dashed gray paths, Path 1 and Path 2, also lead from the cabin to the red dot, Path 2 passing around the far side of the lake." >}}
{{< /mediafigure >}}

{{< fillin
  question="A trapper walks a 5.0-km straight-line distance from her cabin to the lake, as shown in the figure above. Determine the east and north components of her displacement vector. Enter the displacement to the east, in kilometers."
  answer="3.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.8\ \text{km}$"
  hint="Use the equations for scalar components in terms of magnitude and direction angle, with the values the figure gives."
>}}

{{< fillin
  question="A trapper walks a 5.0-km straight-line distance from her cabin to the lake, as shown in the figure above. Determine the east and north components of her displacement vector. Enter the displacement to the north, in kilometers."
  answer="3.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.2\ \text{km}$"
  hint="Use the equations for scalar components in terms of magnitude and direction angle, with the values the figure gives."
>}}

{{< fillin
  question="A trapper walks a 5.0-km straight-line distance from her cabin to the lake, as shown in the figure above. How many more kilometers would she have to walk if she walked along the component displacements? Enter the extra distance in kilometers."
  answer="2.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.0\ \text{km}$"
  hint="Compare the length of the walk along the component displacements with the straight-line distance."
>}}

{{< fillin
  question="A trapper walks a 5.0-km straight-line distance from her cabin to the lake, as shown in the figure above. What is her displacement vector? Enter the displacement as a vector, in kilometers."
  answer="\langle 3.8,3.2\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(3.8\hat{\mathbf{i}} + 3.2\hat{\mathbf{j}})\ \text{km}$"
  hint="Use the component form of a vector, with the axes the figure shows."
>}}

### Distinguish between the vector components of a vector and the scalar components of a vector

{{< selfcheck question="If two vectors are equal, what can you say about their components?" hint="Write each vector in component form and compare the two expressions." >}}
They are equal.
===CHECKS===
they are equal
{{< /selfcheck >}}

{{< multiplechoice
  question="If one of the two components of a vector is not zero, can the magnitude of the other vector component of this vector be zero?"
  answer="yes"
  hint="Draw vectors in several directions in a plane, and compare the projections of each one onto the two axes."
>}}
yes
no
{{< /multiplechoice >}}

{{< followup >}}
{{< selfcheck question="Give an example of a nonzero vector that has a component of zero." hint="Choose axes, and think about how the direction of a vector decides its projection onto each axis." >}}
A good answer names a nonzero vector and says which of its components is zero. Sample answer: a unit vector of the $x$-axis.
===CHECKS===
names a nonzero vector
says which of its components is zero
{{< /selfcheck >}}
{{< /followup >}}

### Explain how the magnitude of a vector is defined in terms of the components of a vector

{{< textin
  question="Complete the sentence from the Summary, on the magnitude of a vector in a rectangular system: “In a rectangular system, the magnitude of a vector is the ________ of the sum of the squares of its components.”"
  answer="square root"
  hint="Reread the Summary bullet on scalar components as differences of coordinates."
>}}

{{< textin
  question="Complete the sentence from the Vectors in Three Dimensions subsection, on the equation for the magnitude of a vector: “This expression for the vector magnitude comes from applying the ________ twice.”"
  answer="Pythagorean theorem"
  hint="Reread the paragraph after the equation for the magnitude of a vector in three dimensions."
>}}

### Identify the direction angle of a vector in a plane

{{< fillin
  question="You drive 7.50 km in a straight line in a direction $15^\circ$ east of north. Find the distances you would have to drive straight east and then straight north to arrive at the same point. Assume the $+x$-axis is to the east. Enter the distance east in kilometers."
  answer="1.9"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.9\ \text{km}$"
  hint="Draw the axes and find the direction angle of the displacement, then use the equations for scalar components in terms of magnitude and direction angle."
>}}

{{< fillin
  question="You drive 7.50 km in a straight line in a direction $15^\circ$ east of north. Find the distances you would have to drive straight east and then straight north to arrive at the same point. Assume the $+x$-axis is to the east. Enter the distance north in kilometers."
  answer="7.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.2\ \text{km}$"
  hint="Draw the axes and find the direction angle of the displacement, then use the equations for scalar components in terms of magnitude and direction angle."
>}}

{{< selfcheck question="You drive 7.50 km in a straight line in a direction $15^\circ$ east of north. Show that you still arrive at the same point if the east and north legs are reversed in order. Assume the $+x$-axis is to the east." hint="Write the displacement for each order of the two legs as a vector sum, and compare the two sums." >}}
Let the east leg be the displacement $D_x\hat{\mathbf{i}}$ and the north leg be the displacement $D_y\hat{\mathbf{j}}$. Driving east first gives the total displacement $D_x\hat{\mathbf{i}} + D_y\hat{\mathbf{j}}$. Driving north first gives the total displacement $D_y\hat{\mathbf{j}} + D_x\hat{\mathbf{i}}$. Vector addition is commutative, so the two total displacements are equal. Both trips start from the same point, so they end at the same point.
===CHECKS===
vector addition is commutative
the two total displacements are equal
both trips start from the same point
{{< /selfcheck >}}

### Explain the connection between polar coordinates and Cartesian coordinates in a plane

{{< fillin
  question="Two points in a plane have polar coordinates $P_1$(2.500 m, $\pi/6$) and $P_2$(3.800 m, $2\pi/3$). Determine their Cartesian coordinates and the distance between them in the Cartesian coordinate system. Enter the $x$-coordinate of $P_1$ in meters."
  answer="2.165"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$2.165\ \text{m}$"
  hint="Use the equations that connect the polar coordinates and the rectangular coordinates of a point."
>}}

{{< fillin
  question="Two points in a plane have polar coordinates $P_1$(2.500 m, $\pi/6$) and $P_2$(3.800 m, $2\pi/3$). Determine their Cartesian coordinates and the distance between them in the Cartesian coordinate system. Enter the $y$-coordinate of $P_1$ in meters."
  answer="1.250"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$1.250\ \text{m}$"
  hint="Use the equations that connect the polar coordinates and the rectangular coordinates of a point."
>}}

{{< fillin
  question="Two points in a plane have polar coordinates $P_1$(2.500 m, $\pi/6$) and $P_2$(3.800 m, $2\pi/3$). Determine their Cartesian coordinates and the distance between them in the Cartesian coordinate system. Enter the $x$-coordinate of $P_2$ in meters."
  answer="-1.900"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$-1.900\ \text{m}$"
  hint="Use the equations that connect the polar coordinates and the rectangular coordinates of a point."
>}}

{{< fillin
  question="Two points in a plane have polar coordinates $P_1$(2.500 m, $\pi/6$) and $P_2$(3.800 m, $2\pi/3$). Determine their Cartesian coordinates and the distance between them in the Cartesian coordinate system. Enter the $y$-coordinate of $P_2$ in meters."
  answer="3.291"
  accept="3.290"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$3.291\ \text{m}$"
  hint="Use the equations that connect the polar coordinates and the rectangular coordinates of a point."
>}}

*Source note:* the answer graded here is not the one the source prints for the $y$-coordinate of $P_2$; the source’s value does not follow from the stem’s data.

{{< fillin
  question="Two points in a plane have polar coordinates $P_1$(2.500 m, $\pi/6$) and $P_2$(3.800 m, $2\pi/3$). Determine their Cartesian coordinates and the distance between them in the Cartesian coordinate system. Round the distance to a nearest centimeter. Enter the distance between the points in meters."
  answer="4.55"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.55\ \text{m}$"
  hint="The distance between two points is the magnitude of the displacement vector from one point to the other."
>}}

{{< fillin
  question="Two points in the Cartesian plane are $A$(2.00 m, −4.00 m) and $B$(−3.00 m, 3.00 m). Find the distance between them and their polar coordinates. Enter the distance between the points in meters."
  answer="8.60"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$8.60\ \text{m}$"
  hint="The distance between two points is the magnitude of the displacement vector from one point to the other."
>}}

{{< fillin
  question="Two points in the Cartesian plane are $A$(2.00 m, −4.00 m) and $B$(−3.00 m, 3.00 m). Find the distance between them and their polar coordinates. Enter the radial coordinate of point $A$ in meters."
  answer="4.47"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.47\ \text{m}$"
  hint="Recall what the radial coordinate of a point measures."
>}}

{{< fillin
  question="Two points in the Cartesian plane are $A$(2.00 m, −4.00 m) and $B$(−3.00 m, 3.00 m). Find the distance between them and their polar coordinates. Enter the angle coordinate of point $A$ in radians, as a decimal, measured counterclockwise from the positive $x$-axis, between 0 and $2\pi$."
  answer="5.176"
  answerForm="sig-figs:4 last-digit:1 decimal"
  answerDisplay="$5.176\ \text{rad}$"
  hint="Plot the point to find its quadrant, then use the tangent equation and the way the direction angle is found in that quadrant, and give the angle in the range the question names."
>}}

*Source note:* the answer graded here is not the one the source prints for the angle coordinate of point $A$; the source’s value does not follow from the stem’s data.

{{< fillin
  question="Two points in the Cartesian plane are $A$(2.00 m, −4.00 m) and $B$(−3.00 m, 3.00 m). Find the distance between them and their polar coordinates. Enter the radial coordinate of point $B$ in meters."
  answer="4.24"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.24\ \text{m}$"
  hint="Recall what the radial coordinate of a point measures."
>}}

{{< fillin
  question="Two points in the Cartesian plane are $A$(2.00 m, −4.00 m) and $B$(−3.00 m, 3.00 m). Find the distance between them and their polar coordinates. Enter the angle coordinate of point $B$ in radians, as a decimal, measured counterclockwise from the positive $x$-axis, between 0 and $2\pi$."
  answer="2.356"
  answerForm="sig-figs:4 last-digit:0 decimal"
  answerDisplay="$2.356\ \text{rad}$"
  hint="Plot the point to find its quadrant, then use the tangent equation and the way the direction angle is found in that quadrant, and give the angle in the range the question names."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 2.2: Coordinate Systems and Components of a Vector](https://openstax.org/books/university-physics-volume-1/pages/2-2-coordinate-systems-and-components-of-a-vector) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its nine boxed equations kept in boxes, its axis letters and quantity symbols set as math in running text, the letters $b$ and $e$ of the beginning and end points set in italics throughout, the subscripts S and G of the silver and gold coins set upright, and digit-grouping commas added to the four-digit numbers inside math; long equations broken into aligned rows to fit the column, and the braces that group the equations of the last two examples’ solutions dropped; one typo corrected, a stray space in “*y*-components”; cross-references to numbered equations, figures, and examples replaced by describing phrases, among them the figure and equation numbers typed into the caption of the right-triangle figure, whose unmatched parenthesis is dropped; the five worked examples set as prose, with the parts the source titles; the 10 figures re-encoded as WebP, with alt text written from the artwork and extended descriptions added to three; in the example on the magnitude and direction of the displacement vector, the angle carried unrounded into the last step, with a Source note; in the polar-coordinates example, the silver coin’s *x*-coordinate corrected, with a Source note; the four Check Your Understanding questions adapted as five fill-ins at their source positions, without their label, their printed answers serving as the keys rather than appearing as text, with a sentence added after each stem naming the quantity to enter and with a line on how to type a vector above the first of them; the instruction to illustrate the first blue-fly question by graphing left out, since the source’s answer shows no graph; the second blue-fly question prints in its stem the displacement the first one asks for, as in the source; the drone’s speed asked in m/s only, where the source’s answer also prints a value in km/h that is worked from a rounded speed; the eight end-of-section exercises the source keys (three Conceptual Questions and five Problems) adapted into the interactive Practice block as 21 fill-ins, one multiple-choice item, and three self-checks, one item per lettered part and per quantity asked, with a sentence added after each fill-in’s stem naming what to enter; the lettered parts of the driving exercise each restated with the exercise’s lead-in and its closing sentence on the axis; each question of the trapper exercise asked on its own after the exercise’s givens, and the rounding instruction of the polar-to-Cartesian exercise kept on its distance item only; “the following figure” in the exercise stems replaced by “the figure above”; the fifth vector of the five-vector exercise named E, as in the exercise’s figure, where the source’s answer names it F, with a Source note, and the second copy of that figure in the source’s answer not shown; the angle coordinates of the last exercise asked in radians as decimals, and its radial coordinates as decimals, where the source prints multiples of π and radicals; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s keys for the *y*-coordinate of the second point of the polar-to-Cartesian exercise and for the angle coordinate of point *A* of the last exercise corrected, each with a Source note; the argument that reversing the two legs changes nothing written for this page, where the source’s answer is the word “proof”; an opening sentence, the label “Sample answer:”, and a closing period added to the model answer that gives a sample; one Conceptual Question moved after the two that follow it in the source and held in a follow-up, which appears once the item before it is answered correctly; the question about two equal vectors is also asked in Section 2.1; the source asks about the trapper’s walk in Section 2.1 as well, so two of this exercise’s answers repeat that section’s; two text-recall items added to the objective on magnitude, for which the source keys no end-of-section exercise, one a cloze on a Summary sentence and one a cloze on a sentence of the Vectors in Three Dimensions subsection; and the eight end-of-section exercises the source prints no answer for omitted.</small>
