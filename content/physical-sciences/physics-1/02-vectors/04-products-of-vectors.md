---
title: Products of Vectors
description: >-
  The scalar (dot) product and the vector (cross) product of two vectors,
  their properties, their expressions in scalar components, and their use for
  angles, work, torque, and magnetic force — adapted from OpenStax University
  Physics Volume 1, Section 2.4.
source_section: "2.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the difference between the scalar product and the vector product of two vectors.
- Determine the scalar product of two vectors.
- Determine the vector product of two vectors.
- Describe how the products of vectors are used in physics.
{{< /callout >}}

A vector can be multiplied by another vector but may not be divided by another vector. There are two kinds of products of vectors used broadly in physics and engineering. One kind of multiplication is a *scalar multiplication of two vectors*. Taking a scalar product of two vectors results in a number (a scalar), as its name indicates. Scalar products are used to define work and energy relations. For example, the work that a force (a vector) performs on an object while causing its displacement (a vector) is defined as a scalar product of the force vector with the displacement vector. A quite different kind of multiplication is a *vector multiplication of vectors*. Taking a vector product of two vectors returns as a result a vector, as its name suggests. Vector products are used to define other derived vector quantities. For example, in describing rotations, a vector quantity called *torque* is defined as a vector product of an applied force (a vector) and its distance from pivot to force (a vector). It is important to distinguish between these two kinds of vector multiplications because the scalar product is a scalar quantity and a vector product is a vector quantity.

*Source note:* the sentence on rotations does not say in which order its two vectors are multiplied, and the order matters: the vector from the pivot comes first and the force second, as in the example on the wrench below.

## The Scalar Product of Two Vectors (the Dot Product)

Scalar multiplication of two vectors yields a scalar product.

{{< titledbox title="Scalar Product (Dot Product)" >}}
The **scalar product** $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$ of two vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ is a number defined by the equation

$$\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = AB\cos\varphi$$

where $\varphi$ is the angle between the vectors (shown in the figure below). The scalar product is also called the **dot product** because of the dot notation that indicates it.
{{< /titledbox >}}

In the definition of the dot product, the direction of angle $\varphi$ does not matter, and $\varphi$ can be measured from either of the two vectors to the other because $\cos\varphi = \cos(-\varphi) = \cos(2\pi - \varphi)$. The dot product is a negative number when $90^\circ < \varphi \le 180^\circ$ and is a positive number when $0^\circ \le \varphi < 90^\circ$. Moreover, the dot product of two parallel vectors is $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = AB\cos 0^\circ = AB$, and the dot product of two antiparallel vectors is $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = AB\cos 180^\circ = -AB$. The scalar product of two *orthogonal vectors* vanishes: $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = AB\cos 90^\circ = 0$. The scalar product of a vector with itself is the square of its magnitude:

$$\vec{\mathbf{A}}^2 \equiv \vec{\mathbf{A}} \cdot \vec{\mathbf{A}} = AA\cos 0^\circ = A^2$$

{{< mediafigure src="physics-1/CNX_UPhysics_02_04_prod-S" kind="diagram" eager="true" alt="Three panels, each with blue vectors A and B drawn from one shared tail up and to the right, vector A longer and steeper, and a double-headed arc labeled φ between them. In (b), a dashed line runs from the head of vector A to the dashed extension of vector B and meets it at a right angle; a brace from the shared tail to that point is labeled A sub parallel = A cos φ. In (c), a dashed line runs from the head of vector B to vector A and meets it at a right angle; a brace along vector A from the shared tail to that point is labeled B sub parallel = B cos φ." >}}
The scalar product of two vectors. (a) The angle between the two vectors. (b) The orthogonal projection $A_{\parallel}$ of vector $\vec{\mathbf{A}}$ onto the direction of vector $\vec{\mathbf{B}}$. (c) The orthogonal projection $B_{\parallel}$ of vector $\vec{\mathbf{B}}$ onto the direction of vector $\vec{\mathbf{A}}$.
{{< /mediafigure >}}

{{< mediafigure src="physics-1/CNX_UPhysics_02_01_vector07" kind="diagram" alt="Four labeled vectors, each drawn from a dot on its own horizontal dashed line, with an arc from the right-hand part of that line to the vector. Vector A points up and to the right, labeled A = 10.0 and α = 35°. Vector B points down and to the left, labeled B = 7.0 and β = −110°, its arc turning clockwise. Vector C points up and to the right, labeled C = 8.0 and γ = 30°. Vector F points up and to the left, labeled F = 20.0 and φ = 110°." >}}
Vectors used in the example of the geometric construction of the resultant in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/) and in the question that follows it.
{{< /mediafigure >}}

**Example.** *The Scalar Product.* For the vectors shown in the figure above, find the scalar product $\vec{\mathbf{A}} \cdot \vec{\mathbf{F}}$.

**Strategy.** From the figure, the magnitudes of vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{F}}$ are $A$ = 10.0 and $F$ = 20.0. Angle $\theta$, between them, is the difference: $\theta = \varphi - \alpha = 110^\circ - 35^\circ = 75^\circ$. Substituting these values into the equation that defines the scalar product gives the scalar product.

**Solution.** A straightforward calculation gives us

$$\vec{\mathbf{A}} \cdot \vec{\mathbf{F}} = AF\cos\theta = (10.0)(20.0)\cos 75^\circ = 51.76$$

{{< fillin
  question="For the vectors given in the figure above, find the scalar products $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$ and $\vec{\mathbf{F}} \cdot \vec{\mathbf{C}}$. Enter the scalar product $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$."
  answer="-57"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-57$"
  hint="Find the angle between the two vectors from the direction angles the figure labels, then use the equation that defines the scalar product."
>}}

{{< fillin
  question="For the vectors given in the figure above, find the scalar products $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$ and $\vec{\mathbf{F}} \cdot \vec{\mathbf{C}}$. Enter the scalar product $\vec{\mathbf{F}} \cdot \vec{\mathbf{C}}$."
  answer="28"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$28$"
  hint="Find the angle between the two vectors from the direction angles the figure labels, then use the equation that defines the scalar product."
>}}

In the Cartesian coordinate system, scalar products of the unit vector of an axis with other unit vectors of axes always vanish because these unit vectors are orthogonal:

$$\begin{aligned} \hat{\mathbf{i}} \cdot \hat{\mathbf{j}} &= |\hat{\mathbf{i}}||\hat{\mathbf{j}}|\cos 90^\circ = (1)(1)(0) = 0 \\ \hat{\mathbf{i}} \cdot \hat{\mathbf{k}} &= |\hat{\mathbf{i}}||\hat{\mathbf{k}}|\cos 90^\circ = (1)(1)(0) = 0 \\ \hat{\mathbf{k}} \cdot \hat{\mathbf{j}} &= |\hat{\mathbf{k}}||\hat{\mathbf{j}}|\cos 90^\circ = (1)(1)(0) = 0 \end{aligned}$$

In these equations, we use the fact that the magnitudes of all unit vectors are one: $|\hat{\mathbf{i}}| = |\hat{\mathbf{j}}| = |\hat{\mathbf{k}}| = 1$. For unit vectors of the axes, the equation above for the scalar product of a vector with itself gives the following identities:

$$\hat{\mathbf{i}} \cdot \hat{\mathbf{i}} = i^2 = \hat{\mathbf{j}} \cdot \hat{\mathbf{j}} = j^2 = \hat{\mathbf{k}} \cdot \hat{\mathbf{k}} = k^2 = 1$$

The scalar product $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$ can also be interpreted as either the product of $B$ with the projection $A_{\parallel}$ of vector $\vec{\mathbf{A}}$ onto the direction of vector $\vec{\mathbf{B}}$ (panel (b) of the figure of the two projections above) or the product of $A$ with the projection $B_{\parallel}$ of vector $\vec{\mathbf{B}}$ onto the direction of vector $\vec{\mathbf{A}}$ (panel (c) of the same figure):

$$\begin{aligned} \vec{\mathbf{A}} \cdot \vec{\mathbf{B}} &= AB\cos\varphi \\ &= B(A\cos\varphi) = BA_{\parallel} \\ &= A(B\cos\varphi) = AB_{\parallel} \end{aligned}$$

For example, in the rectangular coordinate system in a plane, the scalar $x$-component of a vector is its dot product with the unit vector $\hat{\mathbf{i}}$, and the scalar $y$-component of a vector is its dot product with the unit vector $\hat{\mathbf{j}}$:

$$\begin{cases} \vec{\mathbf{A}} \cdot \hat{\mathbf{i}} = |\vec{\mathbf{A}}||\hat{\mathbf{i}}|\cos\theta_A = A\cos\theta_A = A_x \\ \vec{\mathbf{A}} \cdot \hat{\mathbf{j}} = |\vec{\mathbf{A}}||\hat{\mathbf{j}}|\cos(90^\circ - \theta_A) = A\sin\theta_A = A_y \end{cases}$$

Scalar multiplication of vectors is commutative,

{{< equationbox >}}
$$\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = \vec{\mathbf{B}} \cdot \vec{\mathbf{A}}$$
{{< /equationbox >}}

and obeys the distributive law:

{{< equationbox >}}
$$\vec{\mathbf{A}} \cdot (\vec{\mathbf{B}} + \vec{\mathbf{C}}) = \vec{\mathbf{A}} \cdot \vec{\mathbf{B}} + \vec{\mathbf{A}} \cdot \vec{\mathbf{C}}$$
{{< /equationbox >}}

We can use the commutative and distributive laws to derive various relations for vectors, such as expressing the dot product of two vectors in terms of their scalar components.

When the vectors in the equation that defines the scalar product are given in their vector component forms,

$$\vec{\mathbf{A}} = A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}} \quad \text{and} \quad \vec{\mathbf{B}} = B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}$$

we can compute their scalar product as follows:

$$\begin{aligned} \vec{\mathbf{A}} \cdot \vec{\mathbf{B}} &= (A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}}) \cdot (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}) \\ &= A_xB_x\hat{\mathbf{i}} \cdot \hat{\mathbf{i}} + A_xB_y\hat{\mathbf{i}} \cdot \hat{\mathbf{j}} + A_xB_z\hat{\mathbf{i}} \cdot \hat{\mathbf{k}} \\ &\quad + A_yB_x\hat{\mathbf{j}} \cdot \hat{\mathbf{i}} + A_yB_y\hat{\mathbf{j}} \cdot \hat{\mathbf{j}} + A_yB_z\hat{\mathbf{j}} \cdot \hat{\mathbf{k}} \\ &\quad + A_zB_x\hat{\mathbf{k}} \cdot \hat{\mathbf{i}} + A_zB_y\hat{\mathbf{k}} \cdot \hat{\mathbf{j}} + A_zB_z\hat{\mathbf{k}} \cdot \hat{\mathbf{k}} \end{aligned}$$

Since scalar products of two different unit vectors of axes give zero, and scalar products of unit vectors with themselves give one (see the two sets of equations for unit vectors above), there are only three nonzero terms in this expression. Thus, the scalar product simplifies to

{{< equationbox >}}
$$\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = A_xB_x + A_yB_y + A_zB_z$$
{{< /equationbox >}}

We can use this equation for the scalar product in terms of scalar components of vectors to find the angle between two vectors. When we divide the equation that defines the scalar product by $AB$, we obtain the equation for $\cos\varphi$, into which we substitute the scalar product in terms of scalar components:

{{< equationbox >}}
$$\begin{aligned} \cos\varphi &= \frac{\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}}{AB} \\[6pt] &= \frac{A_xB_x + A_yB_y + A_zB_z}{AB} \end{aligned}$$
{{< /equationbox >}}

Angle $\varphi$ between vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ is obtained by taking the inverse cosine of the expression in this equation.

**Example.** *Angle between Two Forces.* Three dogs are pulling on a stick in different directions, as shown in the figure below. The first dog pulls with force $\vec{\mathbf{F}}_1 = (10.0\hat{\mathbf{i}} - 20.4\hat{\mathbf{j}} + 2.0\hat{\mathbf{k}})$ N, the second dog pulls with force $\vec{\mathbf{F}}_2 = (-15.0\hat{\mathbf{i}} - 6.2\hat{\mathbf{k}})$ N, and the third dog pulls with force $\vec{\mathbf{F}}_3 = (5.0\hat{\mathbf{i}} + 12.5\hat{\mathbf{j}})$ N. What is the angle between forces $\vec{\mathbf{F}}_1$ and $\vec{\mathbf{F}}_2$?

{{< mediafigure src="physics-1/CNX_UPhysics_02_04_dogs" kind="diagram" alt="A drawing of three dogs gripping one long wooden stick. Two gray-brown dogs face the viewer from the far side of the stick, one near its left end and one near its middle. A larger, pale yellow dog, seen from behind, stands on the near side with its head at the stick, just to the right of the second dog’s mouth." >}}
Three dogs are playing with a stick.
{{< /mediafigure >}}

**Strategy.** The components of force vector $\vec{\mathbf{F}}_1$ are $F_{1x}$ = 10.0 N, $F_{1y}$ = −20.4 N, and $F_{1z}$ = 2.0 N, whereas those of force vector $\vec{\mathbf{F}}_2$ are $F_{2x}$ = −15.0 N, $F_{2y}$ = 0.0 N, and $F_{2z}$ = −6.2 N. Computing the scalar product of these vectors and their magnitudes, and substituting into the equation above for the cosine of the angle between two vectors gives the angle of interest.

**Solution.** The magnitudes of forces $\vec{\mathbf{F}}_1$ and $\vec{\mathbf{F}}_2$ are

$$\begin{aligned} F_1 &= \sqrt{F_{1x}^2 + F_{1y}^2 + F_{1z}^2} \\ &= \sqrt{10.0^2 + 20.4^2 + 2.0^2}\ \text{N} = 22.8\ \text{N} \end{aligned}$$

and

$$\begin{aligned} F_2 &= \sqrt{F_{2x}^2 + F_{2y}^2 + F_{2z}^2} \\ &= \sqrt{15.0^2 + 6.2^2}\ \text{N} = 16.2\ \text{N} \end{aligned}$$

Substituting the scalar components into the equation for the scalar product in terms of scalar components yields the scalar product

$$\begin{aligned} \vec{\mathbf{F}}_1 \cdot \vec{\mathbf{F}}_2 &= F_{1x}F_{2x} + F_{1y}F_{2y} \\ &\quad + F_{1z}F_{2z} \\ &= (10.0\ \text{N})(-15.0\ \text{N}) \\ &\quad + (-20.4\ \text{N})(0.0\ \text{N}) \\ &\quad + (2.0\ \text{N})(-6.2\ \text{N}) \\ &= -162.4\ \text{N}^2 \end{aligned}$$

Finally, substituting everything into the equation for the cosine of the angle gives the angle

$$\begin{aligned} \cos\varphi &= \frac{\vec{\mathbf{F}}_1 \cdot \vec{\mathbf{F}}_2}{F_1F_2} = \frac{-162.4\ \text{N}^2}{(22.81\ \text{N})(16.23\ \text{N})} \\[6pt] &= -0.439 \\[6pt] \Rightarrow \varphi &= \cos^{-1}(-0.4387) = 116.0^\circ \end{aligned}$$

*Source note:* the source divides by the magnitudes it has already rounded, 22.8 N and 16.2 N, and takes the inverse cosine of the rounded −0.439. Here those values are printed in the last step with the digits that are carried, and only the result is rounded; the result is the same.

**Significance.** Notice that when vectors are given in terms of the unit vectors of axes, we can find the angle between them without knowing the specifics about the geographic directions the unit vectors represent. Here, for example, the $+x$-direction might be to the east and the $+y$-direction might be to the north. But, the angle between the forces in the problem is the same if the $+x$-direction is to the west and the $+y$-direction is to the south.

{{< fillin
  question="Find the angle between forces $\vec{\mathbf{F}}_1$ and $\vec{\mathbf{F}}_3$ in the example above. Enter the angle between the two forces in degrees."
  answer="131.9"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$131.9^\circ$"
  hint="Use the equation for the cosine of the angle between two vectors."
>}}

**Example.** *The Work of a Force.* When force $\vec{\mathbf{F}}$ pulls on an object and when it causes its displacement $\vec{\mathbf{D}}$, we say the force performs work. The amount of work the force does is the scalar product $\vec{\mathbf{F}} \cdot \vec{\mathbf{D}}$. If the stick in the example above moves momentarily and gets displaced by vector $\vec{\mathbf{D}} = (-7.9\hat{\mathbf{j}} - 4.2\hat{\mathbf{k}})$ cm, how much work is done by the third dog in that example?

*Source note:* the definition needs only that the object is displaced while the force acts on it; the force need not be the cause of the displacement.

**Strategy.** We compute the scalar product of displacement vector $\vec{\mathbf{D}}$ with force vector $\vec{\mathbf{F}}_3 = (5.0\hat{\mathbf{i}} + 12.5\hat{\mathbf{j}})$ N, which is the pull from the third dog. Let’s use $W_3$ to denote the work done by force $\vec{\mathbf{F}}_3$ on displacement $\vec{\mathbf{D}}$.

**Solution.** Calculating the work is a straightforward application of the dot product:

$$\begin{aligned} W_3 &= \vec{\mathbf{F}}_3 \cdot \vec{\mathbf{D}} = F_{3x}D_x + F_{3y}D_y + F_{3z}D_z \\ &= (5.0\ \text{N})(0.0\ \text{cm}) + (12.5\ \text{N})(-7.9\ \text{cm}) \\ &\quad + (0.0\ \text{N})(-4.2\ \text{cm}) \\ &= -98.8\ \text{N} \cdot \text{cm} \end{aligned}$$

*Source note:* the source prints −98.7 N·cm here and −1.0 J at the end of the example; $(12.5\ \text{N})(-7.9\ \text{cm}) = -98.75\ \text{N} \cdot \text{cm}$, which rounds to −98.8 N·cm, and to the two figures of 7.9 cm it is −0.99 J.

**Significance.** The SI unit of work is called the joule (J), where 1 J = 1 N·m. The unit cm·N can be written as $10^{-2}\ \text{m} \cdot \text{N} = 10^{-2}\ \text{J}$, so the answer can be expressed as $W_3$ = −0.9875 J ≈ −0.99 J.

{{< fillin
  question="How much work is done by the first dog and by the second dog in the example *Angle between Two Forces* on the displacement in the example *The Work of a Force*? Enter the work done by the first dog in joules."
  answer="1.5"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.5\ \text{J}$"
  hint="Follow the solution of the example *The Work of a Force* with the force vector of the dog in question, and give the result in the unit the question names."
>}}

{{< fillin
  question="How much work is done by the first dog and by the second dog in the example *Angle between Two Forces* on the displacement in the example *The Work of a Force*? Enter the work done by the second dog in joules."
  answer="0.26"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.26\ \text{J}$"
  hint="Follow the solution of the example *The Work of a Force* with the force vector of the dog in question, and give the result in the unit the question names."
>}}

## The Vector Product of Two Vectors (the Cross Product)

Vector multiplication of two vectors yields a vector product.

{{< titledbox title="Vector Product (Cross Product)" >}}
The **vector product** of two vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ is denoted by $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ and is often referred to as a **cross product**. The vector product is a vector that has its direction perpendicular to both vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$. In other words, vector $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ is perpendicular to the plane that contains vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$, as shown in the figure below. The magnitude of the vector product is defined as

$$|\vec{\mathbf{A}} \times \vec{\mathbf{B}}| = AB\sin\varphi$$

where angle $\varphi$, between the two vectors, is measured from vector $\vec{\mathbf{A}}$ (first vector in the product) to vector $\vec{\mathbf{B}}$ (second vector in the product), as indicated in the figure below, and is between 0° and 180°.
{{< /titledbox >}}

According to this equation, the vector product vanishes for pairs of vectors that are either parallel ($\varphi$ = 0°) or antiparallel ($\varphi$ = 180°) because $\sin 0^\circ = \sin 180^\circ = 0$.

{{< mediafigure src="physics-1/CNX_UPhysics_02_04_prod-V" kind="diagram" alt="Two panels in perspective. In each, vector A points down and to the left and vector B down and to the right from one shared tail, with right-angle marks at the tail between each of them and the vertical. In (a), a curved arrow labeled φ turns from vector A to vector B, and an arrow labeled vector C = vector A × vector B points straight up. In (b), the curved arrow labeled φ turns from vector B to vector A, and an arrow labeled −vector C = vector B × vector A points straight down, with a dashed line running straight up from its tail." >}}
The vector product of two vectors is drawn in three-dimensional space. (a) The vector product $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ is a vector perpendicular to the plane that contains vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$. Small squares drawn in perspective mark right angles between $\vec{\mathbf{A}}$ and $\vec{\mathbf{C}}$, and between $\vec{\mathbf{B}}$ and $\vec{\mathbf{C}}$ so that if $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ lie on the floor, vector $\vec{\mathbf{C}}$ points vertically upward to the ceiling. (b) The vector product $\vec{\mathbf{B}} \times \vec{\mathbf{A}}$ is a vector antiparallel to vector $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$.
{{< /mediafigure >}}

On the line perpendicular to the plane that contains vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ there are two alternative directions—either up or down, as shown in the figure above—and the direction of the vector product may be either one of them. In the standard right-handed orientation, where the angle between vectors is measured counterclockwise from the first vector, vector $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ points *upward*, as seen in panel (a) of the figure above. If we reverse the order of multiplication, so that now $\vec{\mathbf{B}}$ comes first in the product, then vector $\vec{\mathbf{B}} \times \vec{\mathbf{A}}$ must point *downward*, as seen in panel (b). This means that vectors $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ and $\vec{\mathbf{B}} \times \vec{\mathbf{A}}$ are *antiparallel* to each other and that vector multiplication is *not* commutative but *anticommutative*. The **anticommutative property** means the vector product reverses the sign when the order of multiplication is reversed:

{{< equationbox >}}
$$\vec{\mathbf{A}} \times \vec{\mathbf{B}} = -\vec{\mathbf{B}} \times \vec{\mathbf{A}}$$
{{< /equationbox >}}

The **corkscrew right-hand rule** is a common mnemonic used to determine the direction of the vector product. As shown in the figure below, a corkscrew is placed in a direction perpendicular to the plane that contains vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$, and its handle is turned in the direction from the first to the second vector in the product. The direction of the cross product is given by the progression of the corkscrew.

You can also use your right hand, without the use of a corkscrew, by positioning your right hand so that your fingers point in the direction of $\vec{\mathbf{A}}$ and they curl toward $\vec{\mathbf{B}}$. The cross product must be perpendicular to both $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$, and so you are choosing from only two possible directions. Your thumb now points toward the correct choice.

{{< mediafigure src="physics-1/CNX_UPhysics_02_04_corkscrew" kind="diagram" alt="Three panels. In (a), vector A points down and to the left, vector B down and to the right, and vector A × vector B straight up; below them a corkscrew, its handle turning by the angle φ from vector A toward vector B, moves up. In (b), vector B × vector A points straight down; above the vectors a corkscrew turns the opposite way, from vector B toward vector A, and moves down. In (c), a right hand points its thumb up. Green vector A and blue vector B start at one point on a clear flat sheet, a curved arrow sweeps past vector A and then vector B, and red vector C points up along the thumb." >}}
The corkscrew right-hand rule can be used to determine the direction of the cross product $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$. Place a corkscrew in the direction perpendicular to the plane that contains vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$, and turn it in the direction from the first to the second vector in the product. The direction of the cross product is given by the progression of the corkscrew. (a) Upward movement means the cross-product vector points up. (b) Downward movement means the cross-product vector points downward. (c) To find the direction of $\vec{\mathbf{C}} = \vec{\mathbf{A}} \times \vec{\mathbf{B}}$ using your right hand (be careful not to use your left hand or you will get the opposite direction!), with $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ placed tail-to-tail, position your right hand so that your fingers point in the direction of $\vec{\mathbf{A}}$ and curl them toward $\vec{\mathbf{B}}$. Your extended thumb will point in the direction of the cross product. Make sure your thumb is perpendicular to the plane defined by the two crossed vectors, $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$.
{{< /mediafigure >}}

*Source note:* the source’s caption has “the plan defined by the two crossed vectors”; the word here is “plane”, as in the text above the figure.

**Example.** *The Torque of a Force.* The mechanical advantage that a familiar tool called a *wrench* provides (shown in the figure below) depends on magnitude $F$ of the applied force, on its direction with respect to the wrench handle, and on how far from the nut this force is applied. The distance $R$ from the nut to the point where force vector $\vec{\mathbf{F}}$ is attached is represented by the radial vector $\vec{\mathbf{R}}$. The physical vector quantity that makes the nut turn is called *torque* (denoted by $\vec{\boldsymbol{\tau}}$), and it is the vector product of the distance between the pivot to force with the force: $\vec{\boldsymbol{\tau}} = \vec{\mathbf{R}} \times \vec{\mathbf{F}}$.

To loosen a rusty nut, a 20.00-N force is applied to the wrench handle at angle $\varphi$ = 40° and at a distance of 0.25 m from the nut, as shown in panel (a) of the figure below. Find the magnitude and direction of the torque applied to the nut. What would the magnitude and direction of the torque be if the force were applied at angle $\varphi$ = 45°, as shown in panel (b)? For what value of angle $\varphi$ does the torque have the largest magnitude?

{{< mediafigure src="physics-1/CNX_UPhysics_02_04_wrench" kind="diagram" alt="Two panels, each with a gray wrench slanting down and to the right from an orange nut in its jaws. Red vector R runs along the handle from the center of the nut to the tail of blue vector F, a brace marks the length R, and a dashed line continues vector R past its head. In (a), vector F points up and to the right, and a curved arrow labeled φ turns counterclockwise to it from the dashed line. In (b), vector F points down and slightly to the right, and the curved arrow labeled φ turns clockwise to it. Axes beside (a) show x to the right, y up, and z slanting down and to the left." >}}
A wrench provides grip and mechanical advantage in applying torque to turn a nut. (a) Turn counterclockwise to loosen the nut. (b) Turn clockwise to tighten the nut.
{{< /mediafigure >}}

**Strategy.** We adopt the frame of reference shown in the figure above, where vectors $\vec{\mathbf{R}}$ and $\vec{\mathbf{F}}$ lie in the $xy$-plane and the origin is at the position of the nut. The radial direction along vector $\vec{\mathbf{R}}$ (pointing away from the origin) is the reference direction for measuring the angle $\varphi$ because $\vec{\mathbf{R}}$ is the first vector in the vector product $\vec{\boldsymbol{\tau}} = \vec{\mathbf{R}} \times \vec{\mathbf{F}}$. Vector $\vec{\boldsymbol{\tau}}$ must lie along the $z$-axis because this is the axis that is perpendicular to the $xy$-plane, where both $\vec{\mathbf{R}}$ and $\vec{\mathbf{F}}$ lie. To compute the magnitude $\tau$, we use the equation that defines the magnitude of the vector product. To find the direction of $\vec{\boldsymbol{\tau}}$, we use the corkscrew right-hand rule (shown in the figure of the corkscrews above).

**Solution.** For the situation in (a), the corkscrew rule gives the direction of $\vec{\mathbf{R}} \times \vec{\mathbf{F}}$ in the positive direction of the $z$-axis. Physically, it means the torque vector $\vec{\boldsymbol{\tau}}$ points out of the page, perpendicular to the wrench handle. We identify $F$ = 20.00 N and $R$ = 0.25 m, and compute the magnitude using the equation that defines the magnitude of the vector product:

$$\begin{aligned} \tau &= |\vec{\mathbf{R}} \times \vec{\mathbf{F}}| = RF\sin\varphi \\ &= (0.25\ \text{m})(20.00\ \text{N})\sin 40^\circ = 3.21\ \text{N} \cdot \text{m} \end{aligned}$$

For the situation in (b), the corkscrew rule gives the direction of $\vec{\mathbf{R}} \times \vec{\mathbf{F}}$ in the negative direction of the $z$-axis. Physically, it means the vector $\vec{\boldsymbol{\tau}}$ points into the page, perpendicular to the wrench handle. The magnitude of this torque is

$$\begin{aligned} \tau &= |\vec{\mathbf{R}} \times \vec{\mathbf{F}}| = RF\sin\varphi \\ &= (0.25\ \text{m})(20.00\ \text{N})\sin 45^\circ = 3.54\ \text{N} \cdot \text{m} \end{aligned}$$

*Source note:* the source prints 3.53 N·m for this magnitude; $(0.25\ \text{m})(20.00\ \text{N})\sin 45^\circ = 3.536\ \text{N} \cdot \text{m}$, which rounds to 3.54 N·m.

The torque has the largest value when $\sin\varphi = 1$, which happens when $\varphi$ = 90°. Physically, it means the wrench is most effective—giving us the best mechanical advantage—when we apply the force perpendicular to the wrench handle. For the situation in this example, this best-torque value is $\tau_\text{best} = RF = (0.25\ \text{m})(20.00\ \text{N}) = 5.00\ \text{N} \cdot \text{m}$.

**Significance.** When solving mechanics problems, we often do not need to use the corkscrew rule at all, as we’ll see now in the following equivalent solution. Notice that once we have identified that vector $\vec{\mathbf{R}} \times \vec{\mathbf{F}}$ lies along the $z$-axis, we can write this vector in terms of the unit vector $\hat{\mathbf{k}}$ of the $z$-axis:

$$\vec{\mathbf{R}} \times \vec{\mathbf{F}} = RF\sin\varphi\,\hat{\mathbf{k}}$$

In this equation, the number that multiplies $\hat{\mathbf{k}}$ is the scalar $z$-component of the vector $\vec{\mathbf{R}} \times \vec{\mathbf{F}}$. In the computation of this component, care must be taken that the angle $\varphi$ is measured *counterclockwise* from $\vec{\mathbf{R}}$ (first vector) to $\vec{\mathbf{F}}$ (second vector). Following this principle for the angles, we obtain $RF\sin(+40^\circ)$ = +3.2 N·m for the situation in (a), and we obtain $RF\sin(-45^\circ)$ = −3.5 N·m for the situation in (b). In the latter case, the angle is negative because the graph in the figure above indicates the angle is measured clockwise; but, the same result is obtained when this angle is measured counterclockwise because $+(360^\circ - 45^\circ) = +315^\circ$ and $\sin(+315^\circ) = \sin(-45^\circ)$. In this way, we obtain the solution without reference to the corkscrew rule. For the situation in (a), the solution is $\vec{\mathbf{R}} \times \vec{\mathbf{F}} = +3.2\ \text{N} \cdot \text{m}\,\hat{\mathbf{k}}$; for the situation in (b), the solution is $\vec{\mathbf{R}} \times \vec{\mathbf{F}} = -3.5\ \text{N} \cdot \text{m}\,\hat{\mathbf{k}}$.

{{< mediafigure src="physics-1/CNX_UPhysics_02_01_vector07" kind="diagram" alt="Four labeled vectors, each drawn from a dot on its own horizontal dashed line, with an arc from the right-hand part of that line to the vector. Vector A points up and to the right, labeled A = 10.0 and α = 35°. Vector B points down and to the left, labeled B = 7.0 and β = −110°, its arc turning clockwise. Vector C points up and to the right, labeled C = 8.0 and γ = 30°. Vector F points up and to the left, labeled F = 20.0 and φ = 110°." >}}
Vectors used in the example of the geometric construction of the resultant in [Section 2.1 Scalars and Vectors](/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors/) and in the question that follows it.
{{< /mediafigure >}}

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="For the vectors given in the figure above, find the vector products $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ and $\vec{\mathbf{C}} \times \vec{\mathbf{F}}$. (The $x$-axis is horizontal to the right and the $y$-axis points up.) Enter the vector product $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ as a vector."
  answer="\langle 0,0,-40\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-40\hat{\mathbf{k}}$"
  hint="Find the magnitude from the equation that defines the magnitude of the vector product, and the direction from the corkscrew right-hand rule."
>}}

{{< fillin
  question="For the vectors given in the figure above, find the vector products $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ and $\vec{\mathbf{C}} \times \vec{\mathbf{F}}$. (The $x$-axis is horizontal to the right and the $y$-axis points up.) Enter the vector product $\vec{\mathbf{C}} \times \vec{\mathbf{F}}$ as a vector."
  answer="\langle 0,0,160\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$160\hat{\mathbf{k}}$"
  hint="Find the magnitude from the equation that defines the magnitude of the vector product, and the direction from the corkscrew right-hand rule."
>}}

Similar to the dot product (see the distributive law for the dot product above), the cross product has the following distributive property:

{{< equationbox >}}
$$\vec{\mathbf{A}} \times (\vec{\mathbf{B}} + \vec{\mathbf{C}}) = \vec{\mathbf{A}} \times \vec{\mathbf{B}} + \vec{\mathbf{A}} \times \vec{\mathbf{C}}$$
{{< /equationbox >}}

The distributive property is applied frequently when vectors are expressed in their component forms, in terms of unit vectors of Cartesian axes.

When we apply the definition of the cross product to unit vectors $\hat{\mathbf{i}}$, $\hat{\mathbf{j}}$, and $\hat{\mathbf{k}}$ that define the positive $x$-, $y$-, and $z$-directions in space, we find that

$$\hat{\mathbf{i}} \times \hat{\mathbf{i}} = \hat{\mathbf{j}} \times \hat{\mathbf{j}} = \hat{\mathbf{k}} \times \hat{\mathbf{k}} = 0$$

All other cross products of these three unit vectors must be vectors of unit magnitudes because $\hat{\mathbf{i}}$, $\hat{\mathbf{j}}$, and $\hat{\mathbf{k}}$ are orthogonal. For example, for the pair $\hat{\mathbf{i}}$ and $\hat{\mathbf{j}}$, the magnitude is $|\hat{\mathbf{i}} \times \hat{\mathbf{j}}| = ij\sin 90^\circ = (1)(1)(1) = 1$. The direction of the vector product $\hat{\mathbf{i}} \times \hat{\mathbf{j}}$ must be orthogonal to the $xy$-plane, which means it must be along the $z$-axis. The only unit vectors along the $z$-axis are $-\hat{\mathbf{k}}$ or $+\hat{\mathbf{k}}$. By the corkscrew rule, the direction of vector $\hat{\mathbf{i}} \times \hat{\mathbf{j}}$ must be parallel to the positive $z$-axis. Therefore, the result of the multiplication $\hat{\mathbf{i}} \times \hat{\mathbf{j}}$ is identical to $+\hat{\mathbf{k}}$. We can repeat similar reasoning for the remaining pairs of unit vectors. The results of these multiplications are

{{< equationbox >}}
$$\begin{cases} \hat{\mathbf{i}} \times \hat{\mathbf{j}} = +\hat{\mathbf{k}} \\ \hat{\mathbf{j}} \times \hat{\mathbf{k}} = +\hat{\mathbf{i}} \\ \hat{\mathbf{k}} \times \hat{\mathbf{i}} = +\hat{\mathbf{j}} \end{cases}$$
{{< /equationbox >}}

Notice that in these equations, the three unit vectors $\hat{\mathbf{i}}$, $\hat{\mathbf{j}}$, and $\hat{\mathbf{k}}$ appear in the *cyclic order* shown in a diagram in panel (a) of the figure below. The cyclic order means that in the product formula, $\hat{\mathbf{i}}$ follows $\hat{\mathbf{k}}$ and comes before $\hat{\mathbf{j}}$, or $\hat{\mathbf{k}}$ follows $\hat{\mathbf{j}}$ and comes before $\hat{\mathbf{i}}$, or $\hat{\mathbf{j}}$ follows $\hat{\mathbf{i}}$ and comes before $\hat{\mathbf{k}}$. The cross product of two different unit vectors is always a third unit vector. When two unit vectors in the cross product appear in the cyclic order, the result of such a multiplication is the remaining unit vector, as illustrated in panel (b). When unit vectors in the cross product appear in a different order, the result is a unit vector that is antiparallel to the remaining unit vector (i.e., the result is with the minus sign, as shown by the examples in panels (c) and (d)). In practice, when the task is to find cross products of vectors that are given in vector component form, this rule for the cross-multiplication of unit vectors is very useful.

{{< mediafigure src="physics-1/CNX_UPhysics_02_04_uniprod" kind="diagram" alt="Four panels of unit vectors drawn from one corner of a dashed cube: i hat points down and to the left, j hat to the right, and k hat up. In (a), three curved arrows run around the cube from i hat to j hat, from j hat to k hat, and from k hat to i hat. In (b), the labels are i hat = j hat × k hat, j hat = k hat × i hat, and k hat = i hat × j hat. In (c), beside i hat and j hat, an arrow pointing down is labeled −k hat = j hat × i hat. In (d), beside i hat and k hat, an arrow pointing left is labeled −j hat = i hat × k hat." >}}
(a) The diagram of the cyclic order of the unit vectors of the axes. (b) The only cross products where the unit vectors appear in the cyclic order. These products have the positive sign. (c, d) Two examples of cross products where the unit vectors do not appear in the cyclic order. These products have the negative sign.
{{< /mediafigure >}}

Suppose we want to find the cross product $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ for vectors $\vec{\mathbf{A}} = A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}}$ and $\vec{\mathbf{B}} = B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}$. We can use the distributive property, the anticommutative property, and the results above for the cross products of unit vectors to perform the following algebra:

$$\begin{aligned} &\vec{\mathbf{A}} \times \vec{\mathbf{B}} \\ &= (A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}}) \times (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}) \\ &= A_x\hat{\mathbf{i}} \times (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}) \\ &\quad + A_y\hat{\mathbf{j}} \times (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}) \\ &\quad + A_z\hat{\mathbf{k}} \times (B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}}) \\ &= A_xB_x\hat{\mathbf{i}} \times \hat{\mathbf{i}} + A_xB_y\hat{\mathbf{i}} \times \hat{\mathbf{j}} + A_xB_z\hat{\mathbf{i}} \times \hat{\mathbf{k}} \\ &\quad + A_yB_x\hat{\mathbf{j}} \times \hat{\mathbf{i}} + A_yB_y\hat{\mathbf{j}} \times \hat{\mathbf{j}} + A_yB_z\hat{\mathbf{j}} \times \hat{\mathbf{k}} \\ &\quad + A_zB_x\hat{\mathbf{k}} \times \hat{\mathbf{i}} + A_zB_y\hat{\mathbf{k}} \times \hat{\mathbf{j}} + A_zB_z\hat{\mathbf{k}} \times \hat{\mathbf{k}} \\ &= A_xB_x(0) + A_xB_y(+\hat{\mathbf{k}}) + A_xB_z(-\hat{\mathbf{j}}) \\ &\quad + A_yB_x(-\hat{\mathbf{k}}) + A_yB_y(0) + A_yB_z(+\hat{\mathbf{i}}) \\ &\quad + A_zB_x(+\hat{\mathbf{j}}) + A_zB_y(-\hat{\mathbf{i}}) + A_zB_z(0) \end{aligned}$$

When performing algebraic operations involving the cross product, be very careful about keeping the correct order of multiplication because the cross product is anticommutative. The last two steps that we still have to do to complete our task are, first, grouping the terms that contain a common unit vector and, second, factoring. In this way we obtain the following very useful expression for the computation of the cross product:

{{< equationbox >}}
$$\vec{\mathbf{C}} = \vec{\mathbf{A}} \times \vec{\mathbf{B}} = (A_yB_z - A_zB_y)\hat{\mathbf{i}} + (A_zB_x - A_xB_z)\hat{\mathbf{j}} + (A_xB_y - A_yB_x)\hat{\mathbf{k}}$$
{{< /equationbox >}}

In this expression, the scalar components of the cross-product vector are

$$\begin{cases} C_x = A_yB_z - A_zB_y \\ C_y = A_zB_x - A_xB_z \\ C_z = A_xB_y - A_yB_x \end{cases}$$

When finding the cross product, in practice, we can use either the equation that defines the magnitude of the vector product or the expression above in terms of scalar components, depending on which one of them seems to be less complex computationally. They both lead to the same final result. One way to make sure if the final result is correct is to use them both.

**Example.** *A Particle in a Magnetic Field.* When moving in a magnetic field, some particles may experience a magnetic force. Without going into details—a detailed study of magnetic phenomena comes in later chapters—let’s acknowledge that the magnetic field $\vec{\mathbf{B}}$ is a vector, the magnetic force $\vec{\mathbf{F}}$ is a vector, and the velocity $\vec{\mathbf{u}}$ of the particle is a vector. The magnetic force vector is proportional to the vector product of the velocity vector with the magnetic field vector, which we express as $\vec{\mathbf{F}} = \zeta\vec{\mathbf{u}} \times \vec{\mathbf{B}}$. In this equation, a constant $\zeta$ takes care of the consistency in physical units, so we can omit physical units on vectors $\vec{\mathbf{u}}$ and $\vec{\mathbf{B}}$. In this example, let’s assume the constant $\zeta$ is positive.

A particle moving in space with velocity vector $\vec{\mathbf{u}} = -5.0\hat{\mathbf{i}} - 2.0\hat{\mathbf{j}} + 3.5\hat{\mathbf{k}}$ enters a region with a magnetic field and experiences a magnetic force. Find the magnetic force $\vec{\mathbf{F}}$ on this particle at the entry point to the region where the magnetic field vector is (a) $\vec{\mathbf{B}} = 7.2\hat{\mathbf{i}} - \hat{\mathbf{j}} - 2.4\hat{\mathbf{k}}$ and (b) $\vec{\mathbf{B}} = 4.5\hat{\mathbf{k}}$. In each case, find magnitude $F$ of the magnetic force and angle $\theta$ the force vector $\vec{\mathbf{F}}$ makes with the given magnetic field vector $\vec{\mathbf{B}}$.

**Strategy.** First, we want to find the vector product $\vec{\mathbf{u}} \times \vec{\mathbf{B}}$, because then we can determine the magnetic force using $\vec{\mathbf{F}} = \zeta\vec{\mathbf{u}} \times \vec{\mathbf{B}}$. Magnitude $F$ can be found either by using components, $F = \sqrt{F_x^2 + F_y^2 + F_z^2}$, or by computing the magnitude $|\vec{\mathbf{u}} \times \vec{\mathbf{B}}|$ directly using the equation that defines the magnitude of the vector product. In the latter approach, we would have to find the angle between vectors $\vec{\mathbf{u}}$ and $\vec{\mathbf{B}}$. When we have $\vec{\mathbf{F}}$, the general method for finding the direction angle $\theta$ involves the computation of the scalar product $\vec{\mathbf{F}} \cdot \vec{\mathbf{B}}$ and substitution into the equation for the cosine of the angle between two vectors. To compute the vector product we can either use the expression in terms of scalar components or compute the product directly, whichever way is simpler.

**Solution.** The components of the velocity vector are $u_x$ = −5.0, $u_y$ = −2.0, and $u_z$ = 3.5.

(a) The components of the magnetic field vector are $B_x$ = 7.2, $B_y$ = −1.0, and $B_z$ = −2.4. Substituting them into the equations for the scalar components of the cross-product vector gives the scalar components of vector $\vec{\mathbf{F}} = \zeta\vec{\mathbf{u}} \times \vec{\mathbf{B}}$:

$$\begin{cases} \begin{aligned} F_x &= \zeta(u_yB_z - u_zB_y) \\ &= \zeta[(-2.0)(-2.4) - (3.5)(-1.0)] \\ &= 8.3\zeta \\[6pt] F_y &= \zeta(u_zB_x - u_xB_z) \\ &= \zeta[(3.5)(7.2) - (-5.0)(-2.4)] \\ &= 13.2\zeta \\[6pt] F_z &= \zeta(u_xB_y - u_yB_x) \\ &= \zeta[(-5.0)(-1.0) - (-2.0)(7.2)] \\ &= 19.4\zeta \end{aligned} \end{cases}$$

Thus, the magnetic force is $\vec{\mathbf{F}} = \zeta(8.3\hat{\mathbf{i}} + 13.2\hat{\mathbf{j}} + 19.4\hat{\mathbf{k}})$ and its magnitude is

$$\begin{aligned} F &= \sqrt{F_x^2 + F_y^2 + F_z^2} \\ &= \zeta\sqrt{(8.3)^2 + (13.2)^2 + (19.4)^2} \\ &= 24.9\zeta \end{aligned}$$

To compute angle $\theta$, we may need to find the magnitude of the magnetic field vector,

$$\begin{aligned} B &= \sqrt{B_x^2 + B_y^2 + B_z^2} \\ &= \sqrt{(7.2)^2 + (-1.0)^2 + (-2.4)^2} = 7.7 \end{aligned}$$

and the scalar product $\vec{\mathbf{F}} \cdot \vec{\mathbf{B}}$:

$$\begin{aligned} \vec{\mathbf{F}} \cdot \vec{\mathbf{B}} &= F_xB_x + F_yB_y + F_zB_z \\ &= (8.3\zeta)(7.2) + (13.2\zeta)(-1.0) \\ &\quad + (19.4\zeta)(-2.4) \\ &= 0 \end{aligned}$$

Now, substituting into the equation for the cosine of the angle between two vectors gives angle $\theta$:

$$\begin{aligned} \cos\theta &= \frac{\vec{\mathbf{F}} \cdot \vec{\mathbf{B}}}{FB} = \frac{0}{(24.9\zeta)(7.7)} = 0 \\[6pt] \Rightarrow \theta &= 90^\circ \end{aligned}$$

*Source note:* the source prints 7.6, twice, for the magnitude of the magnetic field vector; $\sqrt{(7.2)^2 + (-1.0)^2 + (-2.4)^2} = 7.655$, which rounds to 7.7. The angle is the same.

Hence, the magnetic force vector is perpendicular to the magnetic field vector. (We could have saved some time if we had computed the scalar product earlier.)

(b) Because vector $\vec{\mathbf{B}} = 4.5\hat{\mathbf{k}}$ has only one component, we can perform the algebra quickly and find the vector product directly:

$$\begin{aligned} \vec{\mathbf{F}} &= \zeta\vec{\mathbf{u}} \times \vec{\mathbf{B}} = \zeta(-5.0\hat{\mathbf{i}} - 2.0\hat{\mathbf{j}} + 3.5\hat{\mathbf{k}}) \times (4.5\hat{\mathbf{k}}) \\ &= \zeta[(-5.0)(4.5)\hat{\mathbf{i}} \times \hat{\mathbf{k}} + (-2.0)(4.5)\hat{\mathbf{j}} \times \hat{\mathbf{k}} \\ &\quad + (3.5)(4.5)\hat{\mathbf{k}} \times \hat{\mathbf{k}}] \\ &= \zeta[-22.5(-\hat{\mathbf{j}}) - 9.0(+\hat{\mathbf{i}}) + 0] \\ &= \zeta(-9.0\hat{\mathbf{i}} + 22.5\hat{\mathbf{j}}) \end{aligned}$$

The magnitude of the magnetic force is

$$\begin{aligned} F &= \sqrt{F_x^2 + F_y^2 + F_z^2} \\ &= \zeta\sqrt{(-9.0)^2 + (22.5)^2 + (0.0)^2} \\ &= 24.2\zeta \end{aligned}$$

Because the scalar product is

$$\begin{aligned} \vec{\mathbf{F}} \cdot \vec{\mathbf{B}} &= F_xB_x + F_yB_y + F_zB_z \\ &= (-9.0\zeta)(0) + (22.5\zeta)(0) \\ &\quad + (0)(4.5) \\ &= 0 \end{aligned}$$

the magnetic force vector $\vec{\mathbf{F}}$ is perpendicular to the magnetic field vector $\vec{\mathbf{B}}$.

**Significance.** Even without actually computing the scalar product, we can predict that the magnetic force vector must always be perpendicular to the magnetic field vector because of the way this vector is constructed. Namely, the magnetic force vector is the vector product $\vec{\mathbf{F}} = \zeta\vec{\mathbf{u}} \times \vec{\mathbf{B}}$ and, by the definition of the vector product (shown in the figure of the products $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ and $\vec{\mathbf{B}} \times \vec{\mathbf{A}}$ above), vector $\vec{\mathbf{F}}$ must be perpendicular to both vectors $\vec{\mathbf{u}}$ and $\vec{\mathbf{B}}$.

{{< fillin
  question="Given two vectors $\vec{\mathbf{A}} = -\hat{\mathbf{i}} + \hat{\mathbf{j}}$ and $\vec{\mathbf{B}} = 3\hat{\mathbf{i}} - \hat{\mathbf{j}}$, find $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$. Enter the vector product as a vector."
  answer="\langle 0,0,-2\rangle"
  answerForm="decimal"
  answerDisplay="$-2\hat{\mathbf{k}}$"
  hint="Use the expression for the cross product in terms of scalar components, or the cross products of the unit vectors."
>}}

{{< fillin
  question="Given two vectors $\vec{\mathbf{A}} = -\hat{\mathbf{i}} + \hat{\mathbf{j}}$ and $\vec{\mathbf{B}} = 3\hat{\mathbf{i}} - \hat{\mathbf{j}}$, find $|\vec{\mathbf{A}} \times \vec{\mathbf{B}}|$. Enter the magnitude of the vector product."
  answer="2"
  answerForm="whole-number"
  answerDisplay="$2$"
  hint="Find the vector product, then use the equation for the magnitude of a vector in terms of its scalar components."
>}}

{{< fillin
  question="Given two vectors $\vec{\mathbf{A}} = -\hat{\mathbf{i}} + \hat{\mathbf{j}}$ and $\vec{\mathbf{B}} = 3\hat{\mathbf{i}} - \hat{\mathbf{j}}$, find the angle between $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$. Enter the angle between the two vectors in degrees, to the nearest tenth of a degree."
  answer="153.4"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$153.4^\circ$"
  hint="Use the equation for the cosine of the angle between two vectors."
>}}

{{< fillin
  question="Given two vectors $\vec{\mathbf{A}} = -\hat{\mathbf{i}} + \hat{\mathbf{j}}$ and $\vec{\mathbf{B}} = 3\hat{\mathbf{i}} - \hat{\mathbf{j}}$, find the angle between $\vec{\mathbf{A}} \times \vec{\mathbf{B}}$ and vector $\vec{\mathbf{C}} = \hat{\mathbf{i}} + \hat{\mathbf{k}}$. Enter the angle between the two vectors in degrees."
  answer="135"
  answerForm="whole-number"
  answerDisplay="$135^\circ$"
  hint="Find the vector product, then use the equation for the cosine of the angle between two vectors."
>}}

In conclusion to this section, we want to stress that “dot product” and “cross product” are entirely different mathematical objects that have different meanings. The dot product is a scalar; the cross product is a vector. Later chapters use the terms *dot product* and *scalar product* interchangeably. Similarly, the terms *cross product* and *vector product* are used interchangeably.

## Summary

- There are two kinds of multiplication for vectors. One kind of multiplication is the scalar product, also known as the dot product. The other kind of multiplication is the vector product, also known as the cross product. The scalar product of vectors is a number (scalar). The vector product of vectors is a vector.
- Both kinds of multiplication have the distributive property, but only the scalar product has the commutative property. The vector product has the anticommutative property, which means that when we change the order in which two vectors are multiplied, the result acquires a minus sign.
- The scalar product of two vectors is obtained by multiplying their magnitudes with the cosine of the angle between them. The scalar product of orthogonal vectors vanishes; the scalar product of antiparallel vectors is negative.
- The vector product of two vectors is a vector perpendicular to both of them. Its magnitude is obtained by multiplying their magnitudes by the sine of the angle between them. The direction of the vector product can be determined by the corkscrew right-hand rule. The vector product of two either parallel or antiparallel vectors vanishes. The magnitude of the vector product is largest for orthogonal vectors.
- The scalar product of vectors is used to find angles between vectors and in the definitions of derived scalar physical quantities such as work or energy.
- The cross product of vectors is used in definitions of derived vector physical quantities such as torque or magnetic force, and in describing rotations.

## Key terms

- **anticommutative property** — change in the order of operation introduces the minus sign.
- **corkscrew right-hand rule** — a rule used to determine the direction of the vector product.
- **cross product** — the result of the vector multiplication of vectors is a vector called a cross product; also called a vector product.
- **dot product** — the result of the scalar multiplication of two vectors is a scalar called a dot product; also called a scalar product.
- **scalar product** — the result of the scalar multiplication of two vectors is a scalar called a scalar product; also called a dot product.
- **vector product** — the result of the vector multiplication of vectors is a vector called a vector product; also called a cross product.

## Practice

### Explain the difference between the scalar product and the vector product of two vectors

{{< selfcheck question="What is wrong with the following expressions? How can you correct them? (a) $C = \vec{\mathbf{A}}\vec{\mathbf{B}}$, (b) $\vec{\mathbf{C}} = \vec{\mathbf{A}}\vec{\mathbf{B}}$, (c) $C = \vec{\mathbf{A}} \times \vec{\mathbf{B}}$, (d) $C = A\vec{\mathbf{B}}$, (e) $C + 2\vec{\mathbf{A}} = B$, (f) $\vec{\mathbf{C}} = A \times \vec{\mathbf{B}}$, (g) $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = \vec{\mathbf{A}} \times \vec{\mathbf{B}}$, (h) $\vec{\mathbf{C}} = 2\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$, (i) $C = \vec{\mathbf{A}}/\vec{\mathbf{B}}$, and (j) $C = \vec{\mathbf{A}}/B$." hint="Decide what kind of quantity stands on each side of the equals sign, and check each operation against the ones this section defines." >}}
A good answer marks every product of two vectors with a dot or a cross, divides no vector by a vector, and for each expression makes both sides scalars or both sides vectors, or says that one side is a scalar and the other is a vector. Sample answer: (a) $C = \vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$, (b) $\vec{\mathbf{C}} = \vec{\mathbf{A}} \times \vec{\mathbf{B}}$ or $\vec{\mathbf{C}} = \vec{\mathbf{A}} - \vec{\mathbf{B}}$, (c) $\vec{\mathbf{C}} = \vec{\mathbf{A}} \times \vec{\mathbf{B}}$, (d) $\vec{\mathbf{C}} = A\vec{\mathbf{B}}$, (e) $\vec{\mathbf{C}} + 2\vec{\mathbf{A}} = \vec{\mathbf{B}}$, (f) $\vec{\mathbf{C}} = \vec{\mathbf{A}} \times \vec{\mathbf{B}}$, (g) left side is a scalar and right side is a vector, (h) $\vec{\mathbf{C}} = 2\vec{\mathbf{A}} \times \vec{\mathbf{B}}$, (i) $\vec{\mathbf{C}} = \vec{\mathbf{A}}/B$, (j) $\vec{\mathbf{C}} = \vec{\mathbf{A}}/B$.
===CHECKS===
marks every product of two vectors with a dot or a cross
divides no vector by a vector
for each expression makes both sides scalars or both sides vectors, or says that one side is a scalar and the other is a vector
{{< /selfcheck >}}

{{< multiplechoice
  question="When the order in which two vectors are multiplied is changed, the result acquires a minus sign. Is this true of the scalar product or of the vector product?"
  answer="the vector product"
  hint="Reread the Summary bullet on the properties of the two kinds of multiplication."
>}}
the scalar product
the vector product
{{< /multiplechoice >}}

### Determine the scalar product of two vectors

{{< selfcheck question="If the dot product of two vectors vanishes, what can you say about their directions?" hint="Look at the equation that defines the scalar product, and ask which of its factors depends on the directions of the vectors." >}}
They are orthogonal.
===CHECKS===
they are orthogonal
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_02_01_problems_img" kind="diagram" alt="Five separate blue vectors and a small pair of axes, x to the right and y up. Each vector is labeled with its magnitude, and the angle between it and a dashed horizontal line from its tail is labeled. Vector A: labeled A = 10.0, and 30° above the line to the right. Vector B: labeled B = 5.0, and 53° above the line to the right. Vector C: labeled C = 12.0, and 60° below the line to the right. Vector D: labeled D = 20.0, and 37° above the line to the left. Vector F: labeled F = 20.0, and 30° below the line to the left." >}}
{{< /mediafigure >}}

*Source note:* the vectors are not drawn to scale; use the printed magnitudes and angles, not measurements of the drawing.

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure above, find the component of vector $\vec{\mathbf{A}}$ along vector $\vec{\mathbf{C}}$. Enter the component."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0$"
  hint="Recall how the scalar product of two vectors is interpreted as a product with a projection, and find the angle between the two vectors from the angles the figure marks."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure above, find the component of vector $\vec{\mathbf{C}}$ along vector $\vec{\mathbf{A}}$. Enter the component."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0$"
  hint="Recall how the scalar product of two vectors is interpreted as a product with a projection, and find the angle between the two vectors from the angles the figure marks."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure above, find the component of vector $\hat{\mathbf{i}}$ along vector $\vec{\mathbf{F}}$. Enter the component."
  answer="-0.87"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-0.87$"
  hint="Recall how the scalar product of two vectors is interpreted as a product with a projection, and find the angle between the two vectors from the angles the figure marks."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure above, find the component of vector $\vec{\mathbf{F}}$ along vector $\hat{\mathbf{i}}$. Enter the component."
  answer="-17"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-17$"
  hint="Recall how the scalar product of two vectors is interpreted as a product with a projection, and find the angle between the two vectors from the angles the figure marks."
>}}

{{< fillin
  question="Find the angles that vector $\vec{\mathbf{D}} = (2.0\hat{\mathbf{i}} - 4.0\hat{\mathbf{j}} + \hat{\mathbf{k}})$ m makes with the $x$-, $y$-, and $z$-axes. Enter the angle between the vector and the $x$-axis in degrees."
  answer="64"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$64^\circ$"
  hint="Use the equation for the cosine of the angle between two vectors, with the unit vector of the axis as the second vector."
>}}

{{< fillin
  question="Find the angles that vector $\vec{\mathbf{D}} = (2.0\hat{\mathbf{i}} - 4.0\hat{\mathbf{j}} + \hat{\mathbf{k}})$ m makes with the $x$-, $y$-, and $z$-axes. Enter the angle between the vector and the $y$-axis in degrees."
  answer="151"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$151^\circ$"
  hint="Use the equation for the cosine of the angle between two vectors, with the unit vector of the axis as the second vector."
>}}

{{< fillin
  question="Find the angles that vector $\vec{\mathbf{D}} = (2.0\hat{\mathbf{i}} - 4.0\hat{\mathbf{j}} + \hat{\mathbf{k}})$ m makes with the $x$-, $y$-, and $z$-axes. Enter the angle between the vector and the $z$-axis in degrees."
  answer="77"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$77^\circ$"
  hint="Use the equation for the cosine of the angle between two vectors, with the unit vector of the axis as the second vector."
>}}

### Determine the vector product of two vectors

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $\vec{\mathbf{A}} \times \vec{\mathbf{C}}$. Enter the vector product as a vector."
  answer="\langle 0,0,-120\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-120\hat{\mathbf{k}}$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $\vec{\mathbf{A}} \times \vec{\mathbf{F}}$. Enter the vector product as a vector."
  answer="\langle 0,0,0\rangle"
  accept="0"
  answerDisplay="$0\hat{\mathbf{k}}$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $\vec{\mathbf{D}} \times \vec{\mathbf{C}}$. Enter the vector product as a vector."
  answer="\langle 0,0,94\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$94\hat{\mathbf{k}}$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $\vec{\mathbf{A}} \times (\vec{\mathbf{F}} + 2\vec{\mathbf{C}})$. Enter the vector product as a vector."
  answer="\langle 0,0,-240\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-240\hat{\mathbf{k}}$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $\hat{\mathbf{i}} \times \vec{\mathbf{B}}$. Enter the vector product as a vector."
  answer="\langle 0,0,4.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.0\hat{\mathbf{k}}$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $\hat{\mathbf{j}} \times \vec{\mathbf{B}}$. Enter the vector product as a vector."
  answer="\langle 0,0,-3.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-3.0\hat{\mathbf{k}}$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $(3\hat{\mathbf{i}} - \hat{\mathbf{j}}) \times \vec{\mathbf{B}}$. Enter the vector product as a vector."
  answer="\langle 0,0,15\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$15\hat{\mathbf{k}}$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="Assuming the $+x$-axis is horizontal to the right for the vectors in the figure of the five vectors above, find the following vector product: $\hat{\mathbf{B}} \times \vec{\mathbf{B}}$. Enter the vector product as a vector."
  answer="\langle 0,0,0\rangle"
  accept="0"
  answerDisplay="$0$"
  hint="Use the definition of the vector product with the magnitudes and angles the figure gives, or work with the scalar components of the vectors."
>}}

{{< fillin
  question="For the vectors in the figure of the five vectors above, find ${(\vec{\mathbf{A}} \times \vec{\mathbf{F}})} \cdot \vec{\mathbf{D}}$. Enter the value of the product."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0$"
  hint="Work out the product inside each pair of parentheses first, and note whether it is a scalar or a vector before you take the next product."
>}}

{{< fillin
  question="For the vectors in the figure of the five vectors above, find ${(\vec{\mathbf{A}} \times \vec{\mathbf{F}})} \cdot {(\vec{\mathbf{D}} \times \vec{\mathbf{B}})}$. Enter the value of the product."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0$"
  hint="Work out the product inside each pair of parentheses first, and note whether it is a scalar or a vector before you take the next product."
>}}

{{< fillin
  question="For the vectors in the figure of the five vectors above, find ${(\vec{\mathbf{A}} \cdot \vec{\mathbf{F}})}{(\vec{\mathbf{D}} \times \vec{\mathbf{B}})}$. Enter the product as a vector."
  answer="\langle 0,0,20000\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$20{,}000\hat{\mathbf{k}}$"
  hint="Work out the product inside each pair of parentheses first, and note whether it is a scalar or a vector before you take the next product."
>}}

### Describe how the products of vectors are used in physics

{{< multiplechoice
  question="The work that a force performs on an object that is displaced while the force acts is defined as a product of the force vector with the displacement vector. Is that product the scalar product or the vector product?"
  answer="the scalar product"
  hint="Reread the section’s opening paragraph, and ask what kind of quantity work is."
>}}
the scalar product
the vector product
{{< /multiplechoice >}}

{{< textin
  question="Complete the sentence on a quantity used in describing rotations: “The vector product of the vector from the pivot to the point where a force is applied (first) with the applied force (second) is a vector quantity called ________.”"
  answer="torque"
  hint="Reread the part of the opening paragraph that turns from scalar products to vector products."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 2.4: Products of Vectors](https://openstax.org/books/university-physics-volume-1/pages/2-4-products-of-vectors) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its eight boxed equations kept in boxes, and its two titled boxes kept as boxes with their titles; its axis letters and quantity symbols set as math in running text, and the vectors that the passage and the caption on the right hand name by plain letters set as vectors; long equations broken into aligned rows to fit the column; a missing closing parenthesis supplied in the paragraph on the cyclic order; one word of the caption of the corkscrew figure corrected, with a Source note; cross-references to numbered equations, figures, and examples replaced by describing phrases or by the examples’ titles; the five worked examples set as prose, with the parts the source titles; in the example on the angle between two forces, the magnitudes and the cosine carried with more digits into the last step, with a Source note; two printed values corrected in the example on the work of a force, and one in each of the examples on the wrench and the particle in a magnetic field, each example with a Source note; Source notes added on the order of the two vectors in a sentence of the opening paragraph, on the definition in the example on the work of a force, and on the scale of the drawing of five vectors; the figure of the four labeled vectors, which the source prints in Section 2.1 and refers to here, shown twice on this page, and its caption reworded to name the example it comes from, with a link to that section’s page; the eight figures re-encoded as WebP, with alt text written from the artwork; five of the six Check Your Understanding questions adapted as 11 fill-ins at their source positions, without their label, one item per lettered part and per quantity asked, their printed answers serving as the keys rather than appearing as text, with a sentence added after each stem naming what to enter and with a line on how to type a vector above the first item that asks for one; the Check Your Understanding question the source prints no answer for omitted; a parenthesis on the directions of the axes added to the question on the vector products of the labeled vectors, whose figure draws no axes; the magnitude and the direction in words, which the source’s answer to that question gives as a second form, not asked; the six end-of-section exercises the source keys (two Conceptual Questions and four Problems) adapted into the interactive Practice block as 18 fill-ins and two self-checks, one item per lettered part and per quantity asked, each lettered part restated with the exercise’s lead-in (in the singular for the list of vector products), with a sentence added after each fill-in’s stem naming what to enter; the drawing of five vectors, which the source prints in an exercise it gives no answer for, placed above the first exercise that uses it, and “the preceding figure”, “the previous figure”, and “the earlier figure” in the exercise stems replaced by “the figure above” or, in the exercises on vector products, “the figure of the five vectors above”; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; an opening sentence, the label “Sample answer:”, and a closing period added to the model answer on the 10 expressions, several of which can be corrected in more than one way, and the letters of its replies set in parentheses; three items added where an objective had too few keyed exercises (a multiple-choice item on a sentence of the Summary’s second bullet, and a multiple-choice item and a text-recall item on two definitions in the section’s opening paragraph, reworded); and the seven end-of-section exercises the source prints no answer for omitted.</small>
