---
title: Dimensional Analysis
description: >-
  The dimension of a physical quantity in terms of the base quantities, the
  rules for dimensionally consistent equations, and the dimensions of
  derivatives and integrals — adapted from OpenStax University Physics
  Volume 1, Section 1.4.
source_section: "1.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the dimensions of a mathematical expression involving physical quantities.
- Determine whether an equation involving physical quantities is dimensionally consistent.
{{< /callout >}}

The **dimension** of any physical quantity expresses its dependence on the base quantities as a product of symbols (or powers of symbols) representing the base quantities. The table below lists the base quantities and the symbols used for their dimension. For example, a measurement of length is said to have dimension L or $\text{L}^1$, a measurement of mass has dimension M or $\text{M}^1$, and a measurement of time has dimension T or $\text{T}^1$. Like units, dimensions obey the rules of algebra. Thus, area is the product of two lengths and so has dimension $\text{L}^2$, or length squared. Similarly, volume is the product of three lengths and has dimension $\text{L}^3$, or length cubed. Speed has dimension length over time, L/T or $\text{LT}^{-1}$. Volumetric mass density has dimension $\text{M/L}^3$ or $\text{ML}^{-3}$, or mass over length cubed. In general, the dimension of any physical quantity can be written as $\text{L}^a\text{M}^b\text{T}^c\text{I}^d\Theta^e\text{N}^f\text{J}^g$ for some powers $a$, $b$, $c$, $d$, $e$, $f$, and $g$. We can write the dimensions of a length in this form with $a$ = 1 and the remaining six powers all set equal to zero: $\text{L}^1 = \text{L}^1\text{M}^0\text{T}^0\text{I}^0\Theta^0\text{N}^0\text{J}^0$. Any quantity with a dimension that can be written so that all seven powers are zero (that is, its dimension is $\text{L}^0\text{M}^0\text{T}^0\text{I}^0\Theta^0\text{N}^0\text{J}^0$) is called **dimensionless** (or sometimes “of dimension 1,” because anything raised to the zero power is one). Physicists often call dimensionless quantities *pure numbers*.

**Base Quantities and Their Dimensions**

| Base Quantity | Symbol for Dimension |
|---|---|
| Length | L |
| Mass | M |
| Time | T |
| Current | I |
| Thermodynamic temperature | Θ |
| Amount of substance | N |
| Luminous intensity | J |

Physicists often use square brackets around the symbol for a physical quantity to represent the dimensions of that quantity. For example, if $r$ is the radius of a cylinder and $h$ is its height, then we write ${[r] = \text{L}}$ and ${[h] = \text{L}}$ to indicate the dimensions of the radius and height are both those of length, or L. Similarly, if we use the symbol $A$ for the surface area of a cylinder and $V$ for its volume, then ${[A] = \text{L}^2}$ and ${[V] = \text{L}^3}$. If we use the symbol $m$ for the mass of the cylinder and $\rho$ for the density of the material from which the cylinder is made, then ${[m] = \text{M}}$ and ${[\rho] = \text{ML}^{-3}}$.

The importance of the concept of dimension arises from the fact that any mathematical equation relating physical quantities must be **dimensionally consistent**, which means the equation must obey the following rules:

- Every term in an expression must have the same dimensions; it does not make sense to add or subtract quantities of differing dimension (think of the old saying: “You can’t add apples and oranges”). In particular, the expressions on each side of the equality in an equation must have the same dimensions.
- The arguments of any of the standard mathematical functions such as trigonometric functions (such as sine and cosine), logarithms, or exponential functions that appear in the equation must be dimensionless. These functions require pure numbers as inputs and give pure numbers as outputs.

If either of these rules is violated, an equation is not dimensionally consistent and cannot possibly be a correct statement of physical law. This simple fact can be used to check for typos or algebra mistakes, to help remember the various laws of physics, and even to suggest the form that new laws of physics might take. This last use of dimensions is beyond the scope of this text, but is something you may learn later in your academic career.

**Example.** *Using Dimensions to Remember an Equation.* Suppose we need the formula for the area of a circle for some computation. Like many people who learned geometry too long ago to recall with any certainty, two expressions may pop into our mind when we think of circles: $\pi r^2$ and $2\pi r$. One expression is the circumference of a circle of radius $r$ and the other is its area. But which is which?

**Strategy.** One natural strategy is to look it up, but this could take time to find information from a reputable source. Besides, even if we think the source is reputable, we shouldn’t trust everything we read. It is nice to have a way to double-check just by thinking about it. Also, we might be in a situation in which we cannot look things up (such as during a test). Thus, the strategy is to find the dimensions of both expressions by making use of the fact that dimensions follow the rules of algebra. If either expression does not have the same dimensions as area, then it cannot possibly be the correct equation for the area of a circle.

**Solution.** We know the dimension of area is $\text{L}^2$. Now, the dimension of the expression $\pi r^2$ is

$$[\pi r^2] = [\pi] \cdot [r]^2 = 1 \cdot \text{L}^2 = \text{L}^2$$

since the constant $\pi$ is a pure number and the radius $r$ is a length. Therefore, $\pi r^2$ has the dimension of area. Similarly, the dimension of the expression $2\pi r$ is

$$[2\pi r] = [2] \cdot [\pi] \cdot [r] = 1 \cdot 1 \cdot \text{L} = \text{L}$$

since the constants 2 and $\pi$ are both dimensionless and the radius $r$ is a length. We see that $2\pi r$ has the dimension of length, which means it cannot possibly be an area.

We rule out $2\pi r$ because it is not dimensionally consistent with being an area. We see that $\pi r^2$ is dimensionally consistent with being an area, so if we have to choose between these two expressions, $\pi r^2$ is the one to choose.

**Significance.** This may seem like kind of a silly example, but the ideas are very general. As long as we know the dimensions of the individual physical quantities that appear in an equation, we can check to see whether the equation is dimensionally consistent. On the other hand, knowing that true equations are dimensionally consistent, we can match expressions from our imperfect memories to the quantities for which they might be expressions. Doing this will not help us remember dimensionless factors that appear in the equations (for example, if you had accidentally conflated the two expressions from the example into $2\pi r^2$, then dimensional analysis is no help), but it does help us remember the correct basic form of equations.

{{< multiplechoice
  question="Suppose we want the formula for the volume of a sphere. The two expressions commonly mentioned in elementary discussions of spheres are $4\pi r^2$ and $4\pi r^3/3$. One is the volume of a sphere of radius $r$ and the other is its surface area. Which one is the volume?"
  answer="$4\pi r^3/3$"
  hint="Find the dimension of each expression, and compare it with the dimension of a volume."
>}}
$4\pi r^2$
$4\pi r^3/3$
{{< /multiplechoice >}}

**Example.** *Checking Equations for Dimensional Consistency.* Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \text{L}}$, ${[v] = \text{LT}^{-1}}$, ${[a] = \text{LT}^{-2}}$, and ${[t] = \text{T}}$. Determine whether each of the following equations is dimensionally consistent: (a) $s = vt + 0.5at^2$; (b) $s = vt^2 + 0.5at$; and (c) $v = \sin(at^2/s)$.

**Strategy.** By the definition of dimensional consistency, we need to check that each term in a given equation has the same dimensions as the other terms in that equation and that the arguments of any standard mathematical functions are dimensionless.

**Solution.** (a) There are no trigonometric, logarithmic, or exponential functions to worry about in this equation, so we need only look at the dimensions of each term appearing in the equation. There are three terms, one in the left expression and two in the expression on the right, so we look at each in turn:

$$\begin{aligned} {[s]} &= \text{L} \\ {[vt]} &= [v] \cdot [t] = \text{LT}^{-1} \cdot \text{T} = \text{LT}^0 = \text{L} \\ {[0.5at^2]} &= [a] \cdot [t]^2 = \text{LT}^{-2} \cdot \text{T}^2 = \text{LT}^0 = \text{L} \end{aligned}$$

All three terms have the same dimension, so this equation is dimensionally consistent.

(b) Again, there are no trigonometric, exponential, or logarithmic functions, so we only need to look at the dimensions of each of the three terms appearing in the equation:

$$\begin{aligned} {[s]} &= \text{L} \\ {[vt^2]} &= [v] \cdot [t]^2 = \text{LT}^{-1} \cdot \text{T}^2 = \text{LT} \\ {[at]} &= [a] \cdot [t] = \text{LT}^{-2} \cdot \text{T} = \text{LT}^{-1} \end{aligned}$$

None of the three terms has the same dimension as any other, so this is about as far from being dimensionally consistent as you can get. The technical term for an equation like this is *nonsense*.

(c) This equation has a trigonometric function in it, so first we should check that the argument of the sine function is dimensionless:

$$\left[\frac{at^2}{s}\right] = \frac{[a] \cdot [t]^2}{[s]} = \frac{\text{LT}^{-2} \cdot \text{T}^2}{\text{L}} = \frac{\text{L}}{\text{L}} = 1$$

The argument is dimensionless. So far, so good. Now we need to check the dimensions of each of the two terms (that is, the left expression and the right expression) in the equation:

$$\begin{aligned} {[v]} &= \text{LT}^{-1} \\ \left[\sin\left(\frac{at^2}{s}\right)\right] &= 1 \end{aligned}$$

The two terms have different dimensions—meaning, the equation is not dimensionally consistent. This equation is another example of “nonsense.”

**Significance.** If we are trusting people, these types of dimensional checks might seem unnecessary. But, rest assured, any textbook on a quantitative subject such as physics (including this one) almost certainly contains some equations with typos. Checking equations routinely by dimensional analysis saves us the embarrassment of using an incorrect equation. Also, checking the dimensions of an equation we obtain through algebraic manipulation is a great way to make sure we did not make a mistake (or to spot a mistake, if we made one).

{{< multiplechoice
  question="Is the equation $v = at$ dimensionally consistent?"
  answer="yes"
  hint="Find the dimension of each side from the dimensions that the example above gives for $v$, $a$, and $t$."
>}}
yes
no
{{< /multiplechoice >}}

One further point that needs to be mentioned is the effect of the operations of calculus on dimensions. We have seen that dimensions obey the rules of algebra, just like units, but what happens when we take the derivative of one physical quantity with respect to another or integrate a physical quantity over another? The derivative of a function is just the slope of the line tangent to its graph and slopes are ratios, so for physical quantities $v$ and $t$, we have that the dimension of the derivative of $v$ with respect to $t$ is just the ratio of the dimension of $v$ over that of $t$:

$$\left[\frac{dv}{dt}\right] = \frac{[v]}{[t]}$$

Similarly, since integrals are just sums of products, the dimension of the integral of $v$ with respect to $t$ is simply the dimension of $v$ times the dimension of $t$:

$$\left[\int v\,dt\right] = [v] \cdot [t]$$

By the same reasoning, analogous rules hold for the units of physical quantities derived from other quantities by integration or differentiation.

## Summary

- The dimension of a physical quantity is just an expression of the base quantities from which it is derived.
- All equations expressing physical laws or principles must be dimensionally consistent. This fact can be used as an aid in remembering physical laws, as a way to check whether claimed relationships between physical quantities are possible, and even to derive new physical laws.

## Key terms

- **dimension** — expression of the dependence of a physical quantity on the base quantities as a product of powers of symbols representing the base quantities; in general, the dimension of a quantity has the form $\text{L}^a\text{M}^b\text{T}^c\text{I}^d\Theta^e\text{N}^f\text{J}^g$ for some powers $a$, $b$, $c$, $d$, $e$, $f$, and $g$.
- **dimensionally consistent** — equation in which every term has the same dimensions and the arguments of any mathematical functions appearing in the equation are dimensionless.
- **dimensionless** — quantity with a dimension of $\text{L}^0\text{M}^0\text{T}^0\text{I}^0\Theta^0\text{N}^0\text{J}^0 = 1$; also called quantity of dimension 1 or a pure number.

## Practice

### Find the dimensions of a mathematical expression involving physical quantities

*To enter a dimension, type capital letters with their powers, as in ML^-3 or M/L^3. A dimensionless quantity has dimension 1.*

{{< fillin
  question="Suppose quantity $s$ is a length and quantity $t$ is a time. Suppose the quantities $v$ and $a$ are defined by $v = ds/dt$ and $a = dv/dt$. What is the dimension of $v$? Enter the dimension of $v$ as a product of powers of L, M, and T."
  answer="LT^{-1}"
  answerDisplay="$\text{LT}^{-1}$"
  hint="Use the two rules that close the body of this section, one for the dimension of a derivative and one for the dimension of an integral."
>}}

{{< fillin
  question="Suppose quantity $s$ is a length and quantity $t$ is a time. Suppose the quantities $v$ and $a$ are defined by $v = ds/dt$ and $a = dv/dt$. What is the dimension of the quantity $a$? Enter the dimension of $a$ as a product of powers of L, M, and T."
  answer="LT^{-2}"
  answerDisplay="$\text{LT}^{-2}$"
  hint="Use the two rules that close the body of this section, one for the dimension of a derivative and one for the dimension of an integral."
>}}

{{< fillin
  question="Suppose quantity $s$ is a length and quantity $t$ is a time. Suppose the quantities $v$ and $a$ are defined by $v = ds/dt$ and $a = dv/dt$. What are the dimensions of $\int v\,dt$? Enter the dimension of $\int v\,dt$ as a product of powers of L, M, and T."
  answer="L"
  answerDisplay="$\text{L}$"
  hint="Use the two rules that close the body of this section, one for the dimension of a derivative and one for the dimension of an integral."
>}}

{{< fillin
  question="Suppose quantity $s$ is a length and quantity $t$ is a time. Suppose the quantities $v$ and $a$ are defined by $v = ds/dt$ and $a = dv/dt$. What are the dimensions of $\int a\,dt$? Enter the dimension of $\int a\,dt$ as a product of powers of L, M, and T."
  answer="LT^{-1}"
  answerDisplay="$\text{LT}^{-1}$"
  hint="Use the two rules that close the body of this section, one for the dimension of a derivative and one for the dimension of an integral."
>}}

{{< fillin
  question="Suppose quantity $s$ is a length and quantity $t$ is a time. Suppose the quantities $v$ and $a$ are defined by $v = ds/dt$ and $a = dv/dt$. What are the dimensions of $da/dt$? Enter the dimension of $da/dt$ as a product of powers of L, M, and T."
  answer="LT^{-3}"
  answerDisplay="$\text{LT}^{-3}$"
  hint="Use the two rules that close the body of this section, one for the dimension of a derivative and one for the dimension of an integral."
>}}

{{< fillin
  question="The arc length formula says the length $s$ of arc subtended by angle $\theta$ in a circle of radius $r$ is given by the equation $s = r\theta$. What are the dimensions of $s$? Enter the dimension of $s$ as a product of powers of L, M, and T."
  answer="L"
  answerDisplay="$\text{L}$"
  hint="Ask what kind of quantity the question says each symbol stands for, and recall that the two sides of an equation must have the same dimensions."
>}}

{{< fillin
  question="The arc length formula says the length $s$ of arc subtended by angle $\theta$ in a circle of radius $r$ is given by the equation $s = r\theta$. What are the dimensions of $r$? Enter the dimension of $r$ as a product of powers of L, M, and T."
  answer="L"
  answerDisplay="$\text{L}$"
  hint="Ask what kind of quantity the question says each symbol stands for, and recall that the two sides of an equation must have the same dimensions."
>}}

{{< fillin
  question="The arc length formula says the length $s$ of arc subtended by angle $\theta$ in a circle of radius $r$ is given by the equation $s = r\theta$. What are the dimensions of $\theta$? Enter the dimension of $\theta$ as a product of powers of L, M, and T."
  answer="L^{0}"
  accept="1"
  answerDisplay="$1$"
  hint="Ask what kind of quantity the question says each symbol stands for, and recall that the two sides of an equation must have the same dimensions."
>}}

### Determine whether an equation involving physical quantities is dimensionally consistent

{{< multiplechoice
  question="Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \text{L}}$, ${[v] = \text{LT}^{-1}}$, ${[a] = \text{LT}^{-2}}$, and ${[t] = \text{T}}$. Is the equation $v^2 = 2as$ dimensionally consistent?"
  answer="yes"
  hint="Find the dimension of each term from the dimensions the question gives, and compare the terms."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \text{L}}$, ${[v] = \text{LT}^{-1}}$, ${[a] = \text{LT}^{-2}}$, and ${[t] = \text{T}}$. Is the equation $s = vt^2 + 0.5at^2$ dimensionally consistent?"
  answer="no"
  hint="Find the dimension of each term from the dimensions the question gives, and compare the terms."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \text{L}}$, ${[v] = \text{LT}^{-1}}$, ${[a] = \text{LT}^{-2}}$, and ${[t] = \text{T}}$. Is the equation $v = s/t$ dimensionally consistent?"
  answer="yes"
  hint="Find the dimension of each term from the dimensions the question gives, and compare the terms."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \text{L}}$, ${[v] = \text{LT}^{-1}}$, ${[a] = \text{LT}^{-2}}$, and ${[t] = \text{T}}$. Is the equation $a = v/t$ dimensionally consistent?"
  answer="yes"
  hint="Find the dimension of each term from the dimensions the question gives, and compare the terms."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \text{L}}$, ${[v] = \text{LT}^{-1}}$, ${[a] = \text{LT}^{-2}}$, and ${[t] = \text{T}}$. Determine whether each of the following equations is dimensionally consistent. (a) $v^2 = 2as$; (b) $s = vt^2 + 0.5at^2$; (c) $v = s/t$; (d) $a = v/t$." hint="Find the dimension of each term from the dimensions the question gives, and compare the terms." >}}
(a) Yes, both terms have dimension $\text{L}^2\text{T}^{-2}$. (b) No. (c) Yes, both terms have dimension $\text{LT}^{-1}$. (d) Yes, both terms have dimension $\text{LT}^{-2}$.
===CHECKS===
(a) Yes, both terms have dimension L²T⁻²
(b) No
(c) Yes, both terms have dimension LT⁻¹
(d) Yes, both terms have dimension LT⁻²
{{< /selfcheck >}}

---

<small>This section is adapted from [University Physics Volume 1, Section 1.4: Dimensional Analysis](https://openstax.org/books/university-physics-volume-1/pages/1-4-dimensional-analysis) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them; its quantity symbols, and the letters that stand for powers in the key term “dimension”, set as math in running text; the reference to the numbered table replaced by a describing phrase, and the table transcribed as a Markdown table with its title as a bold line above it; one verb corrected in the Significance of the example on checking equations (“saves” for “save”); the two worked examples set as prose, with the parts the source titles; the two Check Your Understanding questions adapted as two multiple-choice items at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; the three end-of-section exercises the source keys (all Problems) adapted into the interactive Practice block as eight fill-ins, four multiple-choice items, and one self-check, one item per lettered part, each lettered part restated with the exercise’s lead-in (for the list of equations, whose multiple-choice items turn the instruction into a question about one equation), with a sentence added after each fill-in’s stem naming what to enter; the four equations of that list asked once more together in the self-check, whose model answer is the source’s answer, its letters set in parentheses and periods added; a line on how to type a dimension added above the first item that asks for one; the example on checking equations, and the four multiple-choice items and the self-check of the Practice block, state among their givens the dimensions that the first two questions of the exercise on derivatives and integrals ask for, and those givens remain as the source has them; the angle in the exercise on arc length written as $\theta$, where the markup of the source’s web edition holds a different letter (U+019F); and the three end-of-section exercises the source prints no answer for omitted.</small>
