---
title: Scalars and Vectors
description: >-
  Scalar and vector quantities, multiplying a vector by a scalar, parallel
  and antiparallel vectors, and adding and subtracting vectors in one
  dimension and by graphical methods — adapted from OpenStax University
  Physics Volume 1, Section 2.1.
source_section: "2.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the difference between vector and scalar quantities.
- Explain the effect of multiplying a vector quantity by a scalar.
{{< /callout >}}

Many familiar physical quantities can be specified completely by giving a single number and the appropriate unit. For example, “a class period lasts 50 min” or “the gas tank in my car holds 65 L” or “the distance between two posts is 100 m.” A physical quantity that can be specified completely in this manner is called a **scalar quantity**.

Physical quantities specified completely by giving a number of units (magnitude) and a direction are called **vector quantities**. We denote a vector by a boldface letter with an arrow above it, $\vec{\mathbf{D}}$, and its magnitude by $D$ or $|\vec{\mathbf{D}}|$. The displacement from point $A$ to point $B$ is $\vec{\mathbf{D}}_{AB}$.

## Algebra of Vectors in One Dimension

Two vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ are equal when $\vec{\mathbf{A}} = \vec{\mathbf{B}}$. Multiplying by a positive scalar $\alpha$ gives a parallel vector of magnitude $\alpha A$:

{{< equationbox >}}
$$\vec{\mathbf{B}} = \alpha\vec{\mathbf{A}}$$
{{< /equationbox >}}

{{< titledbox title="Scalar Product (Dot Product)" >}}
The **scalar product** $\vec{\mathbf{A}} \cdot \vec{\mathbf{B}}$ of two vectors $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ is a number defined by the equation

$$\vec{\mathbf{A}} \cdot \vec{\mathbf{B}} = AB\cos\varphi$$

where $\varphi$ is the angle between the vectors. The scalar product is also called the **dot product** because of the dot notation that indicates it.
{{< /titledbox >}}

In one dimension, with the unit vector $\hat{\mathbf{u}}$ along the axis, $\vec{\mathbf{D}} = D\hat{\mathbf{u}}$.

**Example.** *A Ladybug Walker.* A long measuring stick rests against a wall in a physics laboratory with its 200-cm end at the floor. A ladybug lands on the 100-cm mark and crawls randomly along the stick. It first walks 15 cm toward the floor, then it walks 56 cm toward the wall, then it walks 3 cm toward the floor again. Find the vector of its total displacement and its final resting position on the stick.

**Solution.** If we choose the direction along the stick toward the floor as the direction of unit vector $\hat{\mathbf{u}}$, then the direction toward the floor is $+\hat{\mathbf{u}}$ and the direction toward the wall is $-\hat{\mathbf{u}}$. The resultant is

$$\vec{\mathbf{D}} = (15 - 56 + 3)\ \text{cm}\ \hat{\mathbf{u}} = -38\ \text{cm}\ \hat{\mathbf{u}}$$

**Significance.** The ladybug ends 38 cm closer to the wall, at the 62-cm mark.

{{< fillin
  question="A cave diver enters a long underwater tunnel. When her displacement with respect to the entry point is 20 m, she accidentally drops her camera, but she doesn’t notice it missing until she is some 6 m farther into the tunnel. She swims back 10 m but cannot find the camera, so she decides to end the dive. How far from the entry point is she? Enter the distance in meters."
  answer="16"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$16\ \text{m}$"
  hint="Take the direction into the tunnel as positive and sum the three displacements with their signs."
>}}

{{< multiplechoice
  question="Taking the positive direction out of the tunnel, what is the direction of her displacement vector relative to the entry point: out of the tunnel or into the tunnel?"
  answer="into the tunnel"
  hint="Compare the sign of her net displacement with the direction chosen as positive."
>}}
out of the tunnel
into the tunnel
{{< /multiplechoice >}}

## Algebra of Vectors in Two Dimensions

The resultant of $\vec{\mathbf{A}}$ and $\vec{\mathbf{B}}$ is $\vec{\mathbf{R}} = \vec{\mathbf{A}} + \vec{\mathbf{B}}$, found by the parallelogram rule or by the tail-to-head method. The force on a 2.0-kg block has magnitude 4.9 N, and at $t = 0$ the block is at rest, so $\sum F_x = 0$. A net torque of 12 N·m acts to the left.

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A displacement $\vec{\mathbf{D}}$ has an $x$-component of −5.0 cm and a $y$-component of −3.0 cm. Find the displacement. Enter the displacement as a vector, in centimeters."
  answer="\langle -5.0,-3.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(-5.0\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}})\ \text{cm}$"
  hint="The $x$-component multiplies $\hat{\mathbf{i}}$ and the $y$-component multiplies $\hat{\mathbf{j}}$."
>}}

{{< fillin
  question="A dog walks 12.0 m to the east and then 28.4 m to the north. What is the magnitude of its displacement? Enter the magnitude in meters."
  answer="30.8"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$30.8\ \text{m}$"
  hint="The two legs are perpendicular, so the displacement is the hypotenuse of a right triangle."
>}}

{{< fillin
  question="A dog walks 12.0 m to the east and then 28.4 m to the north. What is the direction of its displacement? Enter the angle in degrees, measured north of east."
  answer="67.1"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$67.1^\circ$ north of east"
  hint="The tangent of the angle is the northward leg over the eastward leg."
>}}

## Summary

- A vector quantity has a magnitude and a direction; a scalar quantity has a magnitude only.
- Two or more vectors can be added to form a resultant vector.

## Key terms

- **scalar quantity** — quantity that can be specified completely by a single number with an appropriate physical unit.
- **vector quantity** — physical quantity described by a mathematical vector, that is, by specifying both its magnitude and its direction.

## Practice

### Describe the difference between vector and scalar quantities

{{< multiplechoice
  question="A weather forecast states the temperature is predicted to be −5 °C the following day. Is this temperature a vector or a scalar quantity?"
  answer="scalar"
  hint="Ask whether a temperature points anywhere."
>}}
vector
scalar
{{< /multiplechoice >}}

{{< selfcheck question="Give a specific example of a vector, stating its magnitude, units, and direction." hint="Choose a quantity that is not fully described until you say which way it points." >}}
A good answer names a vector quantity and states its magnitude, its unit, and its direction. Sample answer: a displacement of 5 m to the north. Answers may vary.
===CHECKS===
names a vector quantity
states its magnitude, its unit, and its direction
{{< /selfcheck >}}

### Explain the effect of multiplying a vector quantity by a scalar

{{< fillin
  question="A particle moves with speed $v_0$ for a time $t$ and then with constant acceleration $a$ for the same time. What total distance does it travel? Enter the distance in terms of $v_0$, $a$, and $t$."
  answer="2v_0t+\frac{1}{2}at^2"
  answerDisplay="$2v_0t + \frac{1}{2}at^2$"
  hint="Use the kinematic equation for displacement at constant acceleration for each interval."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 2.1: Scalars and Vectors](https://openstax.org/books/university-physics-volume-1/pages/2-1-scalars-and-vectors) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its boxed equation kept in a box; its titled box kept as a box with its title; the end-of-section exercises adapted into the interactive Practice block (two multiple-choice items, five fill-ins, one self-check); a closing sentence added to each fill-in naming what to enter, and a line on how to type a vector above the first item that asks for one.</small>
