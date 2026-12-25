---
title: The Dot Product
description: >-
  The dot product of two vectors and its properties, the angle between two
  vectors, orthogonal vectors, direction angles and direction cosines, vector
  and scalar projections, and the work done by a force — adapted from OpenStax
  Calculus Volume 3, Section 2.3.
source_section: "2.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the dot product of two given vectors.
- Determine whether two given vectors are perpendicular.
- Find the direction cosines of a given vector.
- Explain what is meant by the vector projection of one vector onto another vector, and describe how to compute it.
- Calculate the work done by a given force.
{{< /callout >}}

If we apply a force to an object so that the object moves, we say that *work* is done by the force. In [Applications of Integration](/math/calculus-volume-2/02-applications-of-integration/), we looked at a constant force and we assumed the force was applied in the direction of motion of the object. Under those conditions, work can be expressed as the product of the force acting on an object and the distance the object moves. In this chapter, however, we have seen that both force and the motion of an object can be represented by vectors.

In this section, we develop an operation called the *dot product*, which allows us to calculate work in the case when the force vector and the motion vector have different directions. The dot product essentially tells us how much of the force vector is applied in the direction of the motion vector. The dot product can also help us measure the angle formed by a pair of vectors and the position of a vector relative to the coordinate axes. It even provides a simple test to determine whether two vectors meet at a right angle.

## The Dot Product and Its Properties

We have already learned how to add and subtract vectors. In this chapter, we investigate two types of vector multiplication. The first type of vector multiplication is called the dot product, based on the notation we use for it, and it is defined as follows:

{{< callout type="info" >}}
**Definition.** The **dot product** of vectors $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$ is given by the sum of the products of the components

$$\mathbf{u}\cdot\mathbf{v}=u_1v_1+u_2v_2+u_3v_3.$$
{{< /callout >}}

Note that if $\mathbf{u}$ and $\mathbf{v}$ are two-dimensional vectors, we calculate the dot product in a similar fashion. Thus, if $\mathbf{u}=\langle u_1,u_2\rangle$ and $\mathbf{v}=\langle v_1,v_2\rangle,$ then

$$\mathbf{u}\cdot\mathbf{v}=u_1v_1+u_2v_2.$$

When two vectors are combined under addition or subtraction, the result is a vector. When two vectors are combined using the dot product, the result is a scalar. For this reason, the dot product is often called the *scalar product*. It may also be called the *inner product*.

### Example: Calculating Dot Products

a. Find the dot product of $\mathbf{u}=\langle 3,5,2\rangle$ and $\mathbf{v}=\langle -1,3,0\rangle.$

b. Find the scalar product of $\mathbf{p}=10\mathbf{i}-4\mathbf{j}+7\mathbf{k}$ and $\mathbf{q}=-2\mathbf{i}+\mathbf{j}+6\mathbf{k}.$

**Solution**

a. Substitute the vector components into the formula for the dot product:

$$
\begin{aligned}
\mathbf{u}\cdot\mathbf{v}&=u_1v_1+u_2v_2+u_3v_3 \\[4pt]
&=3(-1)+5(3)+2(0)=-3+15+0=12.
\end{aligned}
$$

b. The calculation is the same if the vectors are written using standard unit vectors. We still have three components for each vector to substitute into the formula for the dot product:

$$
\begin{aligned}
\mathbf{p}\cdot\mathbf{q}&=u_1v_1+u_2v_2+u_3v_3 \\[4pt]
&=10(-2)+(-4)(1)+(7)(6)=-20-4+42=18.
\end{aligned}
$$

{{< fillin
  question="Find $\mathbf{u}\cdot\mathbf{v},$ where $\mathbf{u}=\langle 2,9,-1\rangle$ and $\mathbf{v}=\langle -3,1,-4\rangle.$"
  answer="7"
  answerForm="decimal"
  answerDisplay="$7$"
  hint="Multiply corresponding components and then add their products."
>}}

Like vector addition and subtraction, the dot product has several algebraic properties. We prove three of these properties and leave the rest as exercises.

{{< callout type="info" >}}
**Properties of the Dot Product**

Let $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ be vectors, and let $c$ be a scalar.

$$
\begin{array}{rrcll}
\text{i.} & \mathbf{u}\cdot\mathbf{v} &=& \mathbf{v}\cdot\mathbf{u} & \text{Commutative property} \\[4pt]
\text{ii.} & \mathbf{u}\cdot(\mathbf{v}+\mathbf{w}) &=& \mathbf{u}\cdot\mathbf{v}+\mathbf{u}\cdot\mathbf{w} & \text{Distributive property} \\[4pt]
\text{iii.} & c(\mathbf{u}\cdot\mathbf{v}) &=& (c\mathbf{u})\cdot\mathbf{v}=\mathbf{u}\cdot(c\mathbf{v}) & \text{Associative property} \\[4pt]
\text{iv.} & \mathbf{v}\cdot\mathbf{v} &=& \lVert\mathbf{v}\rVert^2 & \text{Property of magnitude}
\end{array}
$$
{{< /callout >}}

**Proof**

Let $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle.$ Then

$$
\begin{aligned}
\mathbf{u}\cdot\mathbf{v}&=\langle u_1,u_2,u_3\rangle\cdot\langle v_1,v_2,v_3\rangle \\[4pt]
&=u_1v_1+u_2v_2+u_3v_3 \\[4pt]
&=v_1u_1+v_2u_2+v_3u_3 \\[4pt]
&=\langle v_1,v_2,v_3\rangle\cdot\langle u_1,u_2,u_3\rangle \\[4pt]
&=\mathbf{v}\cdot\mathbf{u}.
\end{aligned}
$$

The associative property looks like the associative property for real-number multiplication, but pay close attention to the difference between scalar and vector objects:

$$
\begin{aligned}
c(\mathbf{u}\cdot\mathbf{v})&=c(u_1v_1+u_2v_2+u_3v_3) \\[4pt]
&=c(u_1v_1)+c(u_2v_2)+c(u_3v_3) \\[4pt]
&=(cu_1)v_1+(cu_2)v_2+(cu_3)v_3 \\[4pt]
&=\langle cu_1,cu_2,cu_3\rangle\cdot\langle v_1,v_2,v_3\rangle \\[4pt]
&=c\langle u_1,u_2,u_3\rangle\cdot\langle v_1,v_2,v_3\rangle \\[4pt]
&=(c\mathbf{u})\cdot\mathbf{v}.
\end{aligned}
$$

The proof that $c(\mathbf{u}\cdot\mathbf{v})=\mathbf{u}\cdot(c\mathbf{v})$ is similar.

The fourth property shows the relationship between the magnitude of a vector and its dot product with itself:

$$
\begin{aligned}
\mathbf{v}\cdot\mathbf{v}&=\langle v_1,v_2,v_3\rangle\cdot\langle v_1,v_2,v_3\rangle \\[4pt]
&=(v_1)^2+(v_2)^2+(v_3)^2 \\[4pt]
&=\left[\sqrt{(v_1)^2+(v_2)^2+(v_3)^2}\right]^2 \\[4pt]
&=\lVert\mathbf{v}\rVert^2.
\end{aligned}
$$

□

Note that the definition of the dot product yields $\mathbf{0}\cdot\mathbf{v}=0.$ By property iv., if $\mathbf{v}\cdot\mathbf{v}=0,$ then $\mathbf{v}=\mathbf{0}.$

### Example: Using Properties of the Dot Product

Let $\mathbf{a}=\langle 1,2,-3\rangle,$ $\mathbf{b}=\langle 0,2,4\rangle,$ and $\mathbf{c}=\langle 5,-1,3\rangle.$ Find each of the following products.

a. $(\mathbf{a}\cdot\mathbf{b})\mathbf{c}$

b. $\mathbf{a}\cdot(2\mathbf{c})$

c. $\lVert\mathbf{b}\rVert^2$

**Solution**

a. Note that this expression asks for the scalar multiple of $\mathbf{c}$ by $\mathbf{a}\cdot\mathbf{b}\text{:}$

$$
\begin{aligned}
(\mathbf{a}\cdot\mathbf{b})\mathbf{c}&=(\langle 1,2,-3\rangle\cdot\langle 0,2,4\rangle)\langle 5,-1,3\rangle \\[4pt]
&=(1(0)+2(2)+(-3)(4))\langle 5,-1,3\rangle \\[4pt]
&=-8\langle 5,-1,3\rangle \\[4pt]
&=\langle -40,8,-24\rangle.
\end{aligned}
$$

b. This expression is a dot product of vector $\mathbf{a}$ and scalar multiple $2\mathbf{c}\text{:}$

$$
\begin{aligned}
\mathbf{a}\cdot(2\mathbf{c})&=2(\mathbf{a}\cdot\mathbf{c}) \\[4pt]
&=2(\langle 1,2,-3\rangle\cdot\langle 5,-1,3\rangle) \\[4pt]
&=2(1(5)+2(-1)+(-3)(3)) \\[4pt]
&=2(-6)=-12.
\end{aligned}
$$

c. Simplifying this expression is a straightforward application of the dot product:

$$\lVert\mathbf{b}\rVert^2=\mathbf{b}\cdot\mathbf{b}=\langle 0,2,4\rangle\cdot\langle 0,2,4\rangle=0^2+2^2+4^2=0+4+16=20.$$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find the product $(\mathbf{r}\cdot\mathbf{p})\mathbf{q}$ for $\mathbf{p}=\langle 7,0,2\rangle,$ $\mathbf{q}=\langle -2,2,-2\rangle,$ and $\mathbf{r}=\langle 0,2,-3\rangle.$"
  answer="\langle 12,-12,12\rangle"
  answerForm="decimal"
  answerDisplay="$(\mathbf{r}\cdot\mathbf{p})\mathbf{q}=\langle 12,-12,12\rangle$"
  hint="$\mathbf{r}\cdot\mathbf{p}$ is a scalar."
>}}

{{< fillin
  question="Find the product $\lVert\mathbf{p}\rVert^2$ for $\mathbf{p}=\langle 7,0,2\rangle.$"
  answer="53"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{p}\rVert^2=53$"
  hint="Use the property of magnitude to write the square as a dot product."
>}}

## Using the Dot Product to Find the Angle between Two Vectors

When two nonzero vectors are placed in standard position, whether in two dimensions or three dimensions, they form an angle between them (see the following figure). The dot product provides a way to find the measure of this angle. This property is a result of the fact that we can express the dot product in terms of the cosine of the angle formed by two vectors.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two vectors u and v drawn from the same initial point, u the steeper of the two. The angle between them is marked θ.","unit":50,"segments":[{"from":[0,0],"to":[2.3,3.12],"arrow":true},{"from":[0,0],"to":[5.48,1.98],"arrow":true}],"circles":[{"at":[0,0],"r":0.58,"from":19.87,"to":53.6}],"texts":[{"at":[0.62,0.5],"text":"θ","italic":true},{"at":[1.02,1.78],"text":"u","bold":true,"anchor":"end"},{"at":[3,0.72],"text":"v","bold":true}]}
{{< /apfigure >}}

*Let $\theta$ be the angle between two nonzero vectors $\mathbf{u}$ and $\mathbf{v}$ such that $0\le\theta\le\pi.$*

{{< callout type="info" >}}
**Evaluating a Dot Product**

The dot product of two vectors is the product of the magnitude of each vector and the cosine of the angle between them:

$$\mathbf{u}\cdot\mathbf{v}=\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta.$$
{{< /callout >}}

**Proof**

Place vectors $\mathbf{u}$ and $\mathbf{v}$ in standard position and consider the vector $\mathbf{v}-\mathbf{u}$ (see the following figure). These three vectors form a triangle with side lengths $\lVert\mathbf{u}\rVert,$ $\lVert\mathbf{v}\rVert,$ and $\lVert\mathbf{v}-\mathbf{u}\rVert.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two vectors u and v drawn from the same initial point with the angle θ between them, and a third vector, v − u, drawn from the tip of u to the tip of v, closing a triangle.","unit":50,"segments":[{"from":[0,0],"to":[2.3,3.12],"arrow":true},{"from":[0,0],"to":[5.48,1.98],"arrow":true},{"from":[2.3,3.12],"to":[5.48,1.98],"arrow":true}],"circles":[{"at":[0,0],"r":0.58,"from":19.87,"to":53.6}],"texts":[{"at":[0.62,0.5],"text":"θ","italic":true},{"at":[1.02,1.78],"text":"u","bold":true,"anchor":"end"},{"at":[3,0.72],"text":"v","bold":true},{"at":[3.85,2.74],"text":"\\mathbf{v} - \\mathbf{u}"}]}
{{< /apfigure >}}

*The lengths of the sides of the triangle are given by the magnitudes of the vectors that form the triangle.*

Recall from trigonometry that the law of cosines describes the relationship among the side lengths of the triangle and the angle $\theta.$ Applying the law of cosines here gives

$$\lVert\mathbf{v}-\mathbf{u}\rVert^2=\lVert\mathbf{u}\rVert^2+\lVert\mathbf{v}\rVert^2-2\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta.$$

The dot product provides a way to rewrite the left side of this equation:

$$
\begin{aligned}
\lVert\mathbf{v}-\mathbf{u}\rVert^2&=(\mathbf{v}-\mathbf{u})\cdot(\mathbf{v}-\mathbf{u}) \\[4pt]
&=(\mathbf{v}-\mathbf{u})\cdot\mathbf{v}-(\mathbf{v}-\mathbf{u})\cdot\mathbf{u} \\[4pt]
&=\mathbf{v}\cdot\mathbf{v}-\mathbf{u}\cdot\mathbf{v}-\mathbf{v}\cdot\mathbf{u}+\mathbf{u}\cdot\mathbf{u} \\[4pt]
&=\mathbf{v}\cdot\mathbf{v}-\mathbf{u}\cdot\mathbf{v}-\mathbf{u}\cdot\mathbf{v}+\mathbf{u}\cdot\mathbf{u} \\[4pt]
&=\lVert\mathbf{v}\rVert^2-2\mathbf{u}\cdot\mathbf{v}+\lVert\mathbf{u}\rVert^2.
\end{aligned}
$$

Substituting into the law of cosines yields

$$
\begin{array}{rcl}
\lVert\mathbf{v}-\mathbf{u}\rVert^2 &=& \lVert\mathbf{u}\rVert^2+\lVert\mathbf{v}\rVert^2-2\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta \\[4pt]
\lVert\mathbf{v}\rVert^2-2\mathbf{u}\cdot\mathbf{v}+\lVert\mathbf{u}\rVert^2 &=& \lVert\mathbf{u}\rVert^2+\lVert\mathbf{v}\rVert^2-2\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta \\[4pt]
-2\mathbf{u}\cdot\mathbf{v} &=& -2\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta \\[4pt]
\mathbf{u}\cdot\mathbf{v} &=& \lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta.
\end{array}
$$

□

We can use this form of the dot product to find the measure of the angle between two nonzero vectors. The following equation rearranges the equation of the theorem above to solve for the cosine of the angle:

$$\cos\theta=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert}.$$

Using this equation, we can find the cosine of the angle between two nonzero vectors. Since we are considering the smallest angle between the vectors, we assume $0^\circ\le\theta\le180^\circ$ (or $0\le\theta\le\pi$ if we are working in radians). The inverse cosine is unique over this range, so we are then able to determine the measure of the angle $\theta.$

### Example: Finding the Angle between Two Vectors

Find the measure of the angle between each pair of vectors.

a. $\mathbf{i}+\mathbf{j}+\mathbf{k}$ and $2\mathbf{i}-\mathbf{j}-3\mathbf{k}$

b. $\langle 2,5,6\rangle$ and $\langle -2,-4,4\rangle$

**Solution**

a. To find the cosine of the angle formed by the two vectors, substitute the components of the vectors into the equation for $\cos\theta$ above:

$$
\begin{aligned}
\cos\theta&=\tfrac{(\mathbf{i}+\mathbf{j}+\mathbf{k})\cdot(2\mathbf{i}-\mathbf{j}-3\mathbf{k})}{\lVert\mathbf{i}+\mathbf{j}+\mathbf{k}\rVert\cdot\lVert 2\mathbf{i}-\mathbf{j}-3\mathbf{k}\rVert} \\[4pt]
&=\tfrac{1(2)+(1)(-1)+(1)(-3)}{\sqrt{1^2+1^2+1^2}\,\sqrt{2^2+(-1)^2+(-3)^2}} \\[4pt]
&=\tfrac{-2}{\sqrt{3}\,\sqrt{14}}=\tfrac{-2}{\sqrt{42}}.
\end{aligned}
$$

Therefore, $\theta=\arccos\tfrac{-2}{\sqrt{42}}.$

b. Start by finding the value of the cosine of the angle between the vectors:

$$
\begin{aligned}
\cos\theta&=\tfrac{\langle 2,5,6\rangle\cdot\langle -2,-4,4\rangle}{\lVert\langle 2,5,6\rangle\rVert\cdot\lVert\langle -2,-4,4\rangle\rVert} \\[4pt]
&=\tfrac{2(-2)+(5)(-4)+(6)(4)}{\sqrt{2^2+5^2+6^2}\,\sqrt{(-2)^2+(-4)^2+4^2}} \\[4pt]
&=\tfrac{0}{\sqrt{65}\,\sqrt{36}}=0.
\end{aligned}
$$

Now, $\cos\theta=0$ and $0\le\theta\le\pi,$ so $\theta=\pi/2.$

{{< fillin
  question="Find the measure of the angle, in radians, formed by vectors $\mathbf{a}=\langle 1,2,0\rangle$ and $\mathbf{b}=\langle 2,4,1\rangle.$ Round to the nearest hundredth."
  answer="0.22"
  answerForm="decimal"
  answerDisplay="$\theta\approx0.22$ rad"
  hint="Use the equation $\cos\theta=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\cdot\lVert\mathbf{v}\rVert}.$"
>}}

The angle between two vectors can be acute $(0<\cos\theta<1),$ obtuse $(-1<\cos\theta<0),$ or straight $(\cos\theta=-1).$ If $\cos\theta=1,$ then both vectors have the same direction. If $\cos\theta=0,$ then the vectors, when placed in standard position, form a right angle (see the following figure). We can formalize this result into a theorem regarding orthogonal (perpendicular) vectors.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (a): vector v points right and vector u points up and to the right from the same initial point, with an acute angle θ between them.","unit":50,"segments":[{"from":[0,0],"to":[2.58,1.28],"arrow":true},{"from":[0,0],"to":[2.9,0],"arrow":true}],"texts":[{"at":[0.9,0.14],"text":"θ","italic":true},{"at":[1.2,0.84],"text":"u","bold":true,"anchor":"end"},{"at":[1.45,-0.32],"text":"v","bold":true,"anchor":"middle"},{"at":[1.45,-0.95],"text":"(a)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (b): vector v points right and vector u points up and to the left from the same initial point, with an obtuse angle θ marked between them.","unit":50,"segments":[{"from":[0,0],"to":[-2.2,1.88],"arrow":true},{"from":[0,0],"to":[2.9,0],"arrow":true}],"circles":[{"at":[0,0],"r":0.5,"from":0,"to":139.48}],"texts":[{"at":[0.25,0.6],"text":"θ","italic":true},{"at":[-1.2,0.62],"text":"u","bold":true,"anchor":"end"},{"at":[1.45,-0.32],"text":"v","bold":true,"anchor":"middle"},{"at":[0.35,-0.95],"text":"(b)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (c): vectors u and v start at the same point and point in opposite directions, u to the left and v to the right, with the straight angle θ marked between them.","unit":50,"segments":[{"from":[0,0],"to":[-2.9,0],"arrow":true},{"from":[0,0],"to":[2.9,0],"arrow":true}],"circles":[{"at":[0,0],"r":0.58,"from":0,"to":180}],"points":[{"at":[0,0],"r":4}],"texts":[{"at":[0.3,0.68],"text":"θ","italic":true},{"at":[-1.45,-0.32],"text":"u","bold":true,"anchor":"middle"},{"at":[1.45,-0.32],"text":"v","bold":true,"anchor":"middle"},{"at":[0,-0.95],"text":"(c)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (d): vectors u and v start at the same point and both point right along one line, v twice as long as u.","unit":50,"segments":[{"from":[0,0],"to":[5.84,0],"arrow":true},{"from":[0,0],"to":[2.9,0],"arrow":true}],"points":[{"at":[0,0],"r":4}],"texts":[{"at":[1.45,-0.32],"text":"u","bold":true,"anchor":"middle"},{"at":[4.37,-0.32],"text":"v","bold":true,"anchor":"middle"},{"at":[2.9,-0.95],"text":"(d)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (e): vector u points straight up and vector v points right from the same initial point, with the angle θ between them marked as a right angle.","unit":50,"segments":[{"from":[0,0],"to":[0,2.9],"arrow":true},{"from":[0,0],"to":[2.9,0],"arrow":true}],"rightAngles":[{"at":[0,0],"dirs":[[1,0],[0,1]]}],"texts":[{"at":[0.36,0.36],"text":"θ","italic":true},{"at":[-0.2,1.4],"text":"u","bold":true,"anchor":"end"},{"at":[1.45,-0.32],"text":"v","bold":true,"anchor":"middle"},{"at":[1.45,-0.95],"text":"(e)","anchor":"middle"}]}
{{< /apfigure >}}

*(a) An acute angle has $0<\cos\theta<1.$ (b) An obtuse angle has $-1<\cos\theta<0.$ (c) A straight line has $\cos\theta=-1.$ (d) If the vectors have the same direction, $\cos\theta=1.$ (e) If the vectors are orthogonal (perpendicular), $\cos\theta=0.$*

{{< callout type="info" >}}
**Orthogonal Vectors**

The nonzero vectors $\mathbf{u}$ and $\mathbf{v}$ are **orthogonal vectors** if and only if $\mathbf{u}\cdot\mathbf{v}=0.$
{{< /callout >}}

**Proof**

Let $\mathbf{u}$ and $\mathbf{v}$ be nonzero vectors, and let $\theta$ denote the angle between them. First, assume $\mathbf{u}\cdot\mathbf{v}=0.$ Then

$$\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta=0.$$

However, $\lVert\mathbf{u}\rVert\ne0$ and $\lVert\mathbf{v}\rVert\ne0,$ so we must have $\cos\theta=0.$ Hence, $\theta=90^\circ,$ and the vectors are orthogonal.

Now assume $\mathbf{u}$ and $\mathbf{v}$ are orthogonal. Then $\theta=90^\circ$ and we have

$$\mathbf{u}\cdot\mathbf{v}=\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta=\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos90^\circ=\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert(0)=0.$$

□

The terms *orthogonal*, *perpendicular*, and *normal* each indicate that mathematical objects are intersecting at right angles. The use of each term is determined mainly by its context. We say that vectors are orthogonal and lines are perpendicular. The term *normal* is used most often when measuring the angle made with a plane or other surface.

### Example: Identifying Orthogonal Vectors

Determine whether $\mathbf{p}=\langle 1,0,5\rangle$ and $\mathbf{q}=\langle 10,3,-2\rangle$ are orthogonal vectors.

**Solution**

Using the definition, we need only check the dot product of the vectors:

$$\mathbf{p}\cdot\mathbf{q}=1(10)+(0)(3)+(5)(-2)=10+0-10=0.$$

Because $\mathbf{p}\cdot\mathbf{q}=0,$ the vectors are orthogonal (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The three coordinate axes with faint grids on the coordinate planes. Vector p = ⟨1, 0, 5⟩ rises steeply from the origin, and vector q = ⟨10, 3, −2⟩ runs from the origin toward the lower left. The angle between them is marked as a right angle.","unit":19,"projection":{"x":[194.2,1.01],"y":[-30.3,1],"z":[90,1]},"planes":[{"z":0,"within":{"x":[0,10.001],"y":[0,10.001],"z":[-1,1]},"mesh":1,"fill":false,"stroke":false},{"x":0,"within":{"x":[-1,1],"y":[0,10.001],"z":[0,10.001]},"mesh":1,"fill":false,"stroke":false},{"y":0,"within":{"x":[0,10.001],"y":[-1,1],"z":[0,10.001]},"mesh":1,"fill":false,"stroke":false}],"axes":{"x":{"from":-5.6,"to":10.9,"dashed":[[-5.6,0]]},"y":{"from":-5.2,"to":10.9,"dashed":[[-5.2,0]]},"z":{"from":-5.5,"to":10.9,"dashed":[[-5.5,0]]}},"vectors":[{"to":[1,0,5],"label":"p","labelAt":0.7,"labelOffset":[-9,4]},{"to":[10,3,-2],"label":"q","labelAt":0.85,"labelOffset":[6,16]}],"angles":[{"from":[1,0,5],"to":[10,3,-2],"r":0.8,"rightAngle":true}]}
{{< /apfigure >}}

*Vectors $\mathbf{p}$ and $\mathbf{q}$ form a right angle when their initial points are aligned.*

{{< fillin
  question="For which value of $x$ is $\mathbf{p}=\langle 2,8,-1\rangle$ orthogonal to $\mathbf{q}=\langle x,-1,2\rangle$?"
  answer="5"
  answerForm="decimal"
  answerDisplay="$x=5$"
  hint="Vectors $\mathbf{p}$ and $\mathbf{q}$ are orthogonal if and only if $\mathbf{p}\cdot\mathbf{q}=0.$"
>}}

### Example: Measuring the Angle Formed by Two Vectors

Let $\mathbf{v}=\langle 2,3,3\rangle.$ Find the measures of the angles formed by the following vectors.

a. $\mathbf{v}$ and $\mathbf{i}$

b. $\mathbf{v}$ and $\mathbf{j}$

c. $\mathbf{v}$ and $\mathbf{k}$

**Solution**

a. Let $\alpha$ be the angle formed by $\mathbf{v}$ and $\mathbf{i}\text{:}$

$$
\begin{aligned}
\cos\alpha&=\tfrac{\mathbf{v}\cdot\mathbf{i}}{\lVert\mathbf{v}\rVert\cdot\lVert\mathbf{i}\rVert} \\[4pt]
&=\tfrac{\langle 2,3,3\rangle\cdot\langle 1,0,0\rangle}{\sqrt{2^2+3^2+3^2}\,\sqrt{1}} \\[4pt]
&=\tfrac{2}{\sqrt{22}}.
\end{aligned}
$$

$$\alpha=\arccos\tfrac{2}{\sqrt{22}}\approx1.130\text{ rad}.$$

b. Let $\beta$ represent the angle formed by $\mathbf{v}$ and $\mathbf{j}\text{:}$

$$
\begin{aligned}
\cos\beta&=\tfrac{\mathbf{v}\cdot\mathbf{j}}{\lVert\mathbf{v}\rVert\cdot\lVert\mathbf{j}\rVert} \\[4pt]
&=\tfrac{\langle 2,3,3\rangle\cdot\langle 0,1,0\rangle}{\sqrt{2^2+3^2+3^2}\,\sqrt{1}} \\[4pt]
&=\tfrac{3}{\sqrt{22}}.
\end{aligned}
$$

$$\beta=\arccos\tfrac{3}{\sqrt{22}}\approx0.877\text{ rad}.$$

c. Let $\gamma$ represent the angle formed by $\mathbf{v}$ and $\mathbf{k}\text{:}$

$$
\begin{aligned}
\cos\gamma&=\tfrac{\mathbf{v}\cdot\mathbf{k}}{\lVert\mathbf{v}\rVert\cdot\lVert\mathbf{k}\rVert} \\[4pt]
&=\tfrac{\langle 2,3,3\rangle\cdot\langle 0,0,1\rangle}{\sqrt{2^2+3^2+3^2}\,\sqrt{1}} \\[4pt]
&=\tfrac{3}{\sqrt{22}}.
\end{aligned}
$$

$$\gamma=\arccos\tfrac{3}{\sqrt{22}}\approx0.877\text{ rad}.$$

{{< fillin
  question="Let $\mathbf{v}=\langle 3,-5,1\rangle.$ Find the measure of the angle formed by $\mathbf{v}$ and $\mathbf{i}.$ Enter the angle in radians, rounded to two decimal places."
  answer="1.04"
  answerForm="decimal"
  answerDisplay="$\alpha\approx1.04$ rad"
  hint="$\mathbf{i}=\langle 1,0,0\rangle,$ $\mathbf{j}=\langle 0,1,0\rangle,$ and $\mathbf{k}=\langle 0,0,1\rangle$"
>}}

{{< fillin
  question="Let $\mathbf{v}=\langle 3,-5,1\rangle.$ Find the measure of the angle formed by $\mathbf{v}$ and $\mathbf{j}.$ Enter the angle in radians, rounded to two decimal places."
  answer="2.58"
  answerForm="decimal"
  answerDisplay="$\beta\approx2.58$ rad"
  hint="$\mathbf{i}=\langle 1,0,0\rangle,$ $\mathbf{j}=\langle 0,1,0\rangle,$ and $\mathbf{k}=\langle 0,0,1\rangle$"
>}}

{{< fillin
  question="Let $\mathbf{v}=\langle 3,-5,1\rangle.$ Find the measure of the angle formed by $\mathbf{v}$ and $\mathbf{k}.$ Enter the angle in radians, rounded to two decimal places."
  answer="1.40"
  answerForm="decimal"
  answerDisplay="$\gamma\approx1.40$ rad"
  hint="$\mathbf{i}=\langle 1,0,0\rangle,$ $\mathbf{j}=\langle 0,1,0\rangle,$ and $\mathbf{k}=\langle 0,0,1\rangle$"
>}}

The angle a vector makes with each of the coordinate axes, called a direction angle, is very important in practical computations, especially in a field such as engineering. For example, in astronautical engineering, the angle at which a rocket is launched must be determined very precisely. A very small error in the angle can lead to the rocket going hundreds of miles off course. Direction angles are often calculated by using the dot product and the cosines of the angles, called the direction cosines. Therefore, we define both these angles and their cosines.

{{< callout type="info" >}}
**Definition.** The angles formed by a nonzero vector and the coordinate axes are called the **direction angles** for the vector (see the following figure). The cosines for these angles are called the **direction cosines**.
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The three coordinate axes with faint grids on the coordinate planes. The standard unit vectors are drawn from the origin along the x-, y-, and z-axes, and a vector v is drawn from the origin into the first octant. The angle between v and the x-axis is marked α, the angle between v and the y-axis β, and the angle between v and the z-axis γ.","unit":60,"projection":{"x":[193.5,0.8],"y":[-10,1],"z":[90,1]},"planes":[{"z":0,"within":{"x":[0,3.001],"y":[0,3.001],"z":[-1,1]},"mesh":1,"fill":false,"stroke":false},{"x":0,"within":{"x":[-1,1],"y":[0,3.001],"z":[0,3.001]},"mesh":1,"fill":false,"stroke":false},{"y":0,"within":{"x":[0,3.001],"y":[-1,1],"z":[0,3.001]},"mesh":1,"fill":false,"stroke":false}],"axes":{"x":{"from":-1.77,"to":3.37,"dashed":[[-1.77,0]]},"y":{"from":-1.68,"to":3.4,"dashed":[[-1.68,0]]},"z":{"from":-1.77,"to":3.35,"dashed":[[-1.77,0]]}},"vectors":[{"to":[1,0,0]},{"to":[0,1,0]},{"to":[0,0,1]},{"to":[2,3,3],"label":"v","labelAt":1,"labelOffset":[6,2]}],"angles":[{"from":[1,0,0],"to":[2,3,3],"r":0.42,"label":"α","labelOffset":[-2,-9]},{"from":[0,1,0],"to":[2,3,3],"r":0.55,"label":"β","labelOffset":[17,5]},{"from":[0,0,1],"to":[2,3,3],"r":0.7,"label":"γ"}]}
{{< /apfigure >}}

*Angle $\alpha$ is formed by vector $\mathbf{v}$ and unit vector $\mathbf{i}.$ Angle $\beta$ is formed by vector $\mathbf{v}$ and unit vector $\mathbf{j}.$ Angle $\gamma$ is formed by vector $\mathbf{v}$ and unit vector $\mathbf{k}.$*

In the example above, the direction cosines of $\mathbf{v}=\langle 2,3,3\rangle$ are $\cos\alpha=\tfrac{2}{\sqrt{22}},$ $\cos\beta=\tfrac{3}{\sqrt{22}},$ and $\cos\gamma=\tfrac{3}{\sqrt{22}}.$ The direction angles of $\mathbf{v}$ are $\alpha=1.130\text{ rad},$ $\beta=0.877\text{ rad},$ and $\gamma=0.877\text{ rad}.$

So far, we have focused mainly on vectors related to force, movement, and position in three-dimensional physical space. However, vectors are often used in more abstract ways. For example, suppose a fruit vendor sells apples, bananas, and oranges. On a given day, he sells 30 apples, 12 bananas, and 18 oranges. He might use a quantity vector, $\mathbf{q}=\langle 30,12,18\rangle,$ to represent the quantity of fruit he sold that day. Similarly, he might want to use a price vector, $\mathbf{p}=\langle 0.50,0.25,1\rangle,$ to indicate that he sells his apples for 50¢ each, bananas for 25¢ each, and oranges for \$1 apiece. In this example, although we could still graph these vectors, we do not interpret them as literal representations of position in the physical world. We are simply using vectors to keep track of particular pieces of information about apples, bananas, and oranges.

This idea might seem a little strange, but if we simply regard vectors as a way to order and store data, we find they can be quite a powerful tool. Going back to the fruit vendor, let’s think about the dot product, $\mathbf{q}\cdot\mathbf{p}.$ We compute it by multiplying the number of apples sold (30) by the price per apple (50¢), the number of bananas sold by the price per banana, and the number of oranges sold by the price per orange. We then add all these values together. So, in this example, the dot product tells us how much money the fruit vendor had in sales on that particular day.

When we use vectors in this more general way, there is no reason to limit the number of components to three. What if the fruit vendor decides to start selling grapefruit? In that case, he would want to use four-dimensional quantity and price vectors to represent the number of apples, bananas, oranges, and grapefruit sold, and their unit prices. As you might expect, to calculate the dot product of four-dimensional vectors, we simply add the products of the components as before, but the sum has four terms instead of three.

### Example: Using Vectors in an Economic Context

AAA Party Supply Store sells invitations, party favors, decorations, and food service items such as paper plates and napkins. When AAA buys its inventory, it pays 25¢ per package for invitations and party favors. Decorations cost AAA 50¢ each, and food service items cost 20¢ per package. AAA sells invitations for \$2.50 per package and party favors for \$1.50 per package. Decorations sell for \$4.50 each and food service items for \$1.25 per package.

During the month of May, AAA Party Supply Store sells 1,258 invitations, 342 party favors, 2,426 decorations, and 1,354 food service items. Use vectors and dot products to calculate how much money AAA made in sales during the month of May. How much did the store make in profit?

**Solution**

The cost, price, and quantity vectors are

$$
\begin{aligned}
\mathbf{c}&=\langle 0.25,0.25,0.50,0.20\rangle \\[4pt]
\mathbf{p}&=\langle 2.50,1.50,4.50,1.25\rangle \\[4pt]
\mathbf{q}&=\langle 1{,}258,342,2{,}426,1{,}354\rangle.
\end{aligned}
$$

AAA sales for the month of May can be calculated using the dot product $\mathbf{p}\cdot\mathbf{q}.$ We have

$$
\begin{aligned}
\mathbf{p}\cdot\mathbf{q}&=\langle 2.50,1.50,4.50,1.25\rangle\cdot\langle 1{,}258,342,2{,}426,1{,}354\rangle \\[4pt]
&=3{,}145+513+10{,}917+1{,}692.5 \\[4pt]
&=16{,}267.5.
\end{aligned}
$$

So, AAA took in \$16,267.50 during the month of May.

To calculate the profit, we must first calculate how much AAA paid for the items sold. We use the dot product $\mathbf{c}\cdot\mathbf{q}$ to get

$$
\begin{aligned}
\mathbf{c}\cdot\mathbf{q}&=\langle 0.25,0.25,0.50,0.20\rangle\cdot\langle 1{,}258,342,2{,}426,1{,}354\rangle \\[4pt]
&=314.5+85.5+1{,}213+270.8 \\[4pt]
&=1{,}883.8.
\end{aligned}
$$

So, AAA paid \$1,883.80 for the items they sold. Their profit, then, is given by

$$
\begin{aligned}
\mathbf{p}\cdot\mathbf{q}-\mathbf{c}\cdot\mathbf{q}&=16{,}267.5-1{,}883.8 \\[4pt]
&=14{,}383.7.
\end{aligned}
$$

Therefore, AAA Party Supply Store made \$14,383.70 in May.

{{< fillin
  question="On June 1, AAA Party Supply Store decided to increase the price they charge for party favors to \$2 per package. They also changed suppliers for their invitations, and are now able to purchase invitations for only 10¢ per package. All their other costs and prices remain the same. If AAA sells 1,408 invitations, 147 party favors, 2,112 decorations, and 1,894 food service items in the month of June, use vectors and dot products to calculate their total sales for June. Enter the total sales in dollars."
  answer="15685.50"
  answerForm="decimal"
  answerDisplay="Sales = \$15,685.50"
  hint="Use four-dimensional vectors for price and quantity sold."
>}}

{{< fillin
  question="On June 1, AAA Party Supply Store decided to increase the price they charge for party favors to \$2 per package. They also changed suppliers for their invitations, and are now able to purchase invitations for only 10¢ per package. All their other costs and prices remain the same. If AAA sells 1,408 invitations, 147 party favors, 2,112 decorations, and 1,894 food service items in the month of June, use vectors and dot products to calculate their profit for June. Enter the profit in dollars."
  answer="14073.15"
  answerForm="decimal"
  answerDisplay="Profit = \$14,073.15"
  hint="Use four-dimensional vectors for cost, price, and quantity sold."
>}}

## Projections

As we have seen, addition combines two vectors to create a resultant vector. But what if we are given a vector and we need to find its component parts? We use vector projections to perform the opposite process; they can break down a vector into its components. The signed length of a vector projection is a scalar projection. For example, if a child is pulling the handle of a wagon at a $55^\circ$ angle, we can use projections to determine how much of the force on the handle is actually moving the wagon forward (see the following figure). We return to this example and learn how to solve it after we see how to calculate projections.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A dot labeled wagon with two arrows from it: a force F along the handle, up and to the right at 55 degrees to the horizontal, and a horizontal arrow to the right labeled force in the direction of motion.","unit":50,"segments":[{"from":[0,0],"to":[1.78,2.54],"arrow":true},{"from":[0,0],"to":[2.6,0],"arrow":true}],"circles":[{"at":[0,0],"r":0.74,"from":0,"to":54.98}],"points":[{"at":[0,0],"r":4}],"texts":[{"at":[-0.2,-0.08],"text":"wagon","anchor":"end"},{"at":[0.8,0.36],"text":"55°"},{"at":[1.9,2.5],"text":"F","bold":true},{"at":[1.3,-0.38],"text":"force in the","anchor":"middle"},{"at":[1.3,-0.74],"text":"direction of motion","anchor":"middle"}]}
{{< /apfigure >}}

*When a child pulls a wagon, only the horizontal component of the force propels the wagon forward.*

*Source note:* the source calls a scalar projection the magnitude of the vector projection here, in the key concepts, and in the key terms, which does not agree with its own definition below when the angle between the vectors is obtuse; the wording in all three places follows the definition.

{{< callout type="info" >}}
**Definition.** The **vector projection** of $\mathbf{v}$ onto $\mathbf{u}$ is the vector labeled $\operatorname{proj}_{\mathbf{u}}\mathbf{v}$ in the following figure. It has the same initial point as $\mathbf{u}$ and $\mathbf{v},$ lies along the line of $\mathbf{u},$ and represents the component of $\mathbf{v}$ that acts in the direction of $\mathbf{u}.$ If $\theta$ represents the angle between $\mathbf{u}$ and $\mathbf{v},$ then, by properties of triangles, we know the length of $\operatorname{proj}_{\mathbf{u}}\mathbf{v}$ is $\lVert\operatorname{proj}_{\mathbf{u}}\mathbf{v}\rVert=\lVert\mathbf{v}\rVert\cdot\lvert\cos\theta\rvert.$ Note that when the angle $\theta$ between $\mathbf{u}$ and $\mathbf{v}$ is an obtuse angle, the projection will be in the opposite direction of $\mathbf{u},$ as in the figure. When expressing $\cos\theta$ in terms of the dot product, this becomes

$$
\begin{aligned}
\lVert\operatorname{proj}_{\mathbf{u}}\mathbf{v}\rVert&=\lVert\mathbf{v}\rVert\cdot\lvert\cos\theta\rvert \\[4pt]
&=\lVert\mathbf{v}\rVert\left(\tfrac{\lvert\mathbf{u}\cdot\mathbf{v}\rvert}{\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert}\right) \\[4pt]
&=\tfrac{\lvert\mathbf{u}\cdot\mathbf{v}\rvert}{\lVert\mathbf{u}\rVert}.
\end{aligned}
$$

To get the direction as well, we drop the absolute value, so that the sign of $\mathbf{u}\cdot\mathbf{v}$ is kept, and multiply by a unit vector in the direction of $\mathbf{u}$ to get $\operatorname{proj}_{\mathbf{u}}\mathbf{v}\text{:}$

$$\operatorname{proj}_{\mathbf{u}}\mathbf{v}=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert}\left(\tfrac{1}{\lVert\mathbf{u}\rVert}\mathbf{u}\right)=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert^2}\mathbf{u}.$$

The signed length of this vector is also known as the **scalar projection** of $\mathbf{v}$ onto $\mathbf{u},$ with the direction of $\mathbf{u}$ being positive, and is denoted by

$$\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert}.$$
{{< /callout >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Vector u points up and to the right, and vector v points left and slightly up from the same initial point, so the angle between them is obtuse. A dashed segment from the tip of v meets the line of u, extended backward, at a right angle. The projection of v onto u runs from the common initial point to that right angle, opposite to u.","unit":50,"segments":[{"from":[0,0],"to":[2.54,2.2],"arrow":true},{"from":[0,0],"to":[-3.32,0.64],"arrow":true},{"from":[0,0],"to":[-1.5806,-1.369],"arrow":true},{"from":[-3.32,0.64],"to":[-1.5806,-1.369],"dashed":true}],"rightAngles":[{"at":[-1.5806,-1.369],"dirs":[[2.54,2.2],[-1.7394,2.009]]}],"texts":[{"at":[2.66,2.06],"text":"u","bold":true},{"at":[-3.44,0.62],"text":"v","bold":true,"anchor":"end"},{"at":[-0.62,-0.95],"text":"proj_{\\mathbf{u}} \\mathbf{v}"}]}
{{< /apfigure >}}

*The projection of $\mathbf{v}$ onto $\mathbf{u}$ shows the component of vector $\mathbf{v}$ in the direction of $\mathbf{u}.$*

*Source note:* the source’s definition says that the projection has the same direction as $\mathbf{u},$ and it multiplies the length just found by the unit vector without saying that the absolute value is dropped. When the angle is obtuse, as in the figure, the projection points opposite to $\mathbf{u},$ so the definition here speaks of the line of $\mathbf{u}$ and names that step.

### Example: Finding Projections

Find the projection of $\mathbf{v}$ onto $\mathbf{u}.$

a. $\mathbf{v}=\langle 3,5,1\rangle$ and $\mathbf{u}=\langle -1,4,3\rangle$

b. $\mathbf{v}=3\mathbf{i}-2\mathbf{j}$ and $\mathbf{u}=\mathbf{i}+6\mathbf{j}$

**Solution**

a. Substitute the components of $\mathbf{v}$ and $\mathbf{u}$ into the formula for the projection:

$$
\begin{aligned}
\operatorname{proj}_{\mathbf{u}}\mathbf{v}&=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert^2}\mathbf{u} \\[4pt]
&=\tfrac{\langle -1,4,3\rangle\cdot\langle 3,5,1\rangle}{\lVert\langle -1,4,3\rangle\rVert^2}\langle -1,4,3\rangle \\[4pt]
&=\tfrac{-3+20+3}{(-1)^2+4^2+3^2}\langle -1,4,3\rangle \\[4pt]
&=\tfrac{20}{26}\langle -1,4,3\rangle \\[4pt]
&=\left\langle-\tfrac{10}{13},\tfrac{40}{13},\tfrac{30}{13}\right\rangle.
\end{aligned}
$$

b. To find the two-dimensional projection, simply adapt the formula to the two-dimensional case:

$$
\begin{aligned}
\operatorname{proj}_{\mathbf{u}}\mathbf{v}&=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert^2}\mathbf{u} \\[4pt]
&=\tfrac{(\mathbf{i}+6\mathbf{j})\cdot(3\mathbf{i}-2\mathbf{j})}{\lVert\mathbf{i}+6\mathbf{j}\rVert^2}(\mathbf{i}+6\mathbf{j}) \\[4pt]
&=\tfrac{1(3)+6(-2)}{1^2+6^2}(\mathbf{i}+6\mathbf{j}) \\[4pt]
&=-\tfrac{9}{37}(\mathbf{i}+6\mathbf{j}) \\[4pt]
&=-\tfrac{9}{37}\mathbf{i}-\tfrac{54}{37}\mathbf{j}.
\end{aligned}
$$

Sometimes it is useful to decompose vectors—that is, to break a vector apart into a sum. This process is called the *resolution of a vector into components*. Projections allow us to identify two orthogonal vectors having a desired sum. For example, let $\mathbf{v}=\langle 6,-4\rangle$ and let $\mathbf{u}=\langle 3,1\rangle.$ We want to decompose the vector $\mathbf{v}$ into orthogonal components such that one of the component vectors has the same direction as $\mathbf{u}.$

We first find the component that has the same direction as $\mathbf{u}$ by projecting $\mathbf{v}$ onto $\mathbf{u}.$ Let $\mathbf{p}=\operatorname{proj}_{\mathbf{u}}\mathbf{v}.$ Then, we have

$$
\begin{aligned}
\mathbf{p}&=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert^2}\mathbf{u} \\[4pt]
&=\tfrac{18-4}{9+1}\mathbf{u} \\[4pt]
&=\tfrac{7}{5}\mathbf{u}=\tfrac{7}{5}\langle 3,1\rangle=\left\langle\tfrac{21}{5},\tfrac{7}{5}\right\rangle.
\end{aligned}
$$

Now consider the vector $\mathbf{q}=\mathbf{v}-\mathbf{p}.$ We have

$$
\begin{aligned}
\mathbf{q}&=\mathbf{v}-\mathbf{p} \\[4pt]
&=\langle 6,-4\rangle-\left\langle\tfrac{21}{5},\tfrac{7}{5}\right\rangle \\[4pt]
&=\left\langle\tfrac{9}{5},-\tfrac{27}{5}\right\rangle.
\end{aligned}
$$

Clearly, by the way we defined $\mathbf{q},$ we have $\mathbf{v}=\mathbf{q}+\mathbf{p},$ and

$$
\begin{aligned}
\mathbf{q}\cdot\mathbf{p}&=\left\langle\tfrac{9}{5},-\tfrac{27}{5}\right\rangle\cdot\left\langle\tfrac{21}{5},\tfrac{7}{5}\right\rangle \\[4pt]
&=\tfrac{9(21)}{25}+\tfrac{-27(7)}{25} \\[4pt]
&=\tfrac{189}{25}-\tfrac{189}{25}=0.
\end{aligned}
$$

Therefore, $\mathbf{q}$ and $\mathbf{p}$ are orthogonal.

### Example: Resolving Vectors into Components

Express $\mathbf{v}=\langle 8,-3,-3\rangle$ as a sum of orthogonal vectors such that one of the vectors has the same direction as $\mathbf{u}=\langle 2,3,2\rangle.$

**Solution**

Let $\mathbf{p}$ represent the projection of $\mathbf{v}$ onto $\mathbf{u}\text{:}$

$$
\begin{aligned}
\mathbf{p}&=\operatorname{proj}_{\mathbf{u}}\mathbf{v} \\[4pt]
&=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert^2}\mathbf{u} \\[4pt]
&=\tfrac{\langle 2,3,2\rangle\cdot\langle 8,-3,-3\rangle}{\lVert\langle 2,3,2\rangle\rVert^2}\langle 2,3,2\rangle \\[4pt]
&=\tfrac{16-9-6}{2^2+3^2+2^2}\langle 2,3,2\rangle \\[4pt]
&=\tfrac{1}{17}\langle 2,3,2\rangle \\[4pt]
&=\left\langle\tfrac{2}{17},\tfrac{3}{17},\tfrac{2}{17}\right\rangle.
\end{aligned}
$$

Then,

$$\mathbf{q}=\mathbf{v}-\mathbf{p}=\langle 8,-3,-3\rangle-\left\langle\tfrac{2}{17},\tfrac{3}{17},\tfrac{2}{17}\right\rangle=\left\langle\tfrac{134}{17},-\tfrac{54}{17},-\tfrac{53}{17}\right\rangle.$$

To check our work, we can use the dot product to verify that $\mathbf{p}$ and $\mathbf{q}$ are orthogonal vectors:

$$\mathbf{p}\cdot\mathbf{q}=\left\langle\tfrac{2}{17},\tfrac{3}{17},\tfrac{2}{17}\right\rangle\cdot\left\langle\tfrac{134}{17},-\tfrac{54}{17},-\tfrac{53}{17}\right\rangle=\tfrac{268}{289}-\tfrac{162}{289}-\tfrac{106}{289}=0.$$

Then,

$$\mathbf{v}=\mathbf{p}+\mathbf{q}=\left\langle\tfrac{2}{17},\tfrac{3}{17},\tfrac{2}{17}\right\rangle+\left\langle\tfrac{134}{17},-\tfrac{54}{17},-\tfrac{53}{17}\right\rangle.$$

{{< fillin
  question="Express $\mathbf{v}=5\mathbf{i}-\mathbf{j}$ as a sum of orthogonal vectors $\mathbf{v}=\mathbf{p}+\mathbf{q}$ such that one of the vectors, $\mathbf{p},$ has the same direction as $\mathbf{u}=4\mathbf{i}+2\mathbf{j}.$ Enter $\mathbf{p},$ with exact components."
  answer="\langle\frac{18}{5},\frac{9}{5}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{p}=\tfrac{18}{5}\mathbf{i}+\tfrac{9}{5}\mathbf{j}$"
  hint="Start by finding the projection of $\mathbf{v}$ onto $\mathbf{u}.$"
>}}

{{< fillin
  question="Express $\mathbf{v}=5\mathbf{i}-\mathbf{j}$ as a sum of orthogonal vectors $\mathbf{v}=\mathbf{p}+\mathbf{q}$ such that one of the vectors, $\mathbf{p},$ has the same direction as $\mathbf{u}=4\mathbf{i}+2\mathbf{j}.$ Enter $\mathbf{q},$ the component orthogonal to $\mathbf{u},$ with exact components."
  answer="\langle\frac{7}{5},-\frac{14}{5}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{q}=\tfrac{7}{5}\mathbf{i}-\tfrac{14}{5}\mathbf{j}$"
  hint="Subtract the projection from $\mathbf{v},$ component by component."
>}}

### Example: Scalar Projection of Velocity

A container ship leaves port traveling $15^\circ$ north of east. Its engine generates a speed of 20 knots along that path (see the following figure). In addition, the ocean current moves the ship northeast at a speed of 2 knots. Considering both the engine and the current, how fast is the ship moving in the direction $15^\circ$ north of east? Round the answer to two decimal places.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A ship at the origin of two perpendicular axes, one pointing east and one pointing north. Vector v, the longer, leaves the ship at 15 degrees above the east axis, and vector w, the shorter, at 45 degrees above the east axis.","unit":50,"segments":[{"from":[-0.9,0],"to":[6.6,0],"arrow":true},{"from":[0,-1.2],"to":[0,3.6],"arrow":true},{"from":[0,0],"to":[5.796,1.553],"arrow":true},{"from":[0,0],"to":[2.05,2.05],"arrow":true}],"circles":[{"at":[0,0],"r":1.35,"from":0,"to":15},{"at":[0,0],"r":2.35,"from":0,"to":45}],"points":[{"at":[0,0],"r":4}],"texts":[{"at":[-0.18,-0.4],"text":"ship","anchor":"end"},{"at":[6.6,-0.4],"text":"East","anchor":"end"},{"at":[-0.18,3.4],"text":"North","anchor":"end"},{"at":[4.4,1.38],"text":"v","bold":true},{"at":[1.05,1.3],"text":"w","bold":true,"anchor":"end"},{"at":[1.5,0.08],"text":"15°"},{"at":[2.25,1.12],"text":"45°"}]}
{{< /apfigure >}}

**Solution**

Let $\mathbf{v}$ be the velocity vector generated by the engine, and let $\mathbf{w}$ be the velocity vector of the current. We already know $\lVert\mathbf{v}\rVert=20$ along the desired route. We just need to add in the scalar projection of $\mathbf{w}$ onto $\mathbf{v}.$ We get

$$
\begin{aligned}
\operatorname{comp}_{\mathbf{v}}\mathbf{w}&=\tfrac{\mathbf{v}\cdot\mathbf{w}}{\lVert\mathbf{v}\rVert} \\[4pt]
&=\tfrac{\lVert\mathbf{v}\rVert\,\lVert\mathbf{w}\rVert\cos(30^\circ)}{\lVert\mathbf{v}\rVert} \\[4pt]
&=\lVert\mathbf{w}\rVert\cos(30^\circ) \\[4pt]
&=2\tfrac{\sqrt{3}}{2}=\sqrt{3}\approx1.73\text{ knots}.
\end{aligned}
$$

The ship is moving at 21.73 knots in the direction $15^\circ$ north of east.

The figure for the next question shows the same ship with the ocean current moving southeast instead of northeast.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A ship at the origin of two perpendicular axes, one pointing east and one pointing north. Vector v, the longer, leaves the ship at 15 degrees above the east axis, and vector w, the shorter, at 45 degrees below the east axis.","unit":50,"segments":[{"from":[-0.9,0],"to":[6.6,0],"arrow":true},{"from":[0,-2.4],"to":[0,3],"arrow":true},{"from":[0,0],"to":[5.796,1.553],"arrow":true},{"from":[0,0],"to":[2.05,-2.05],"arrow":true}],"circles":[{"at":[0,0],"r":1.35,"from":0,"to":15},{"at":[0,0],"r":1.35,"from":-45,"to":0}],"points":[{"at":[0,0],"r":4}],"texts":[{"at":[-0.18,-0.4],"text":"ship","anchor":"end"},{"at":[6.6,-0.4],"text":"East","anchor":"end"},{"at":[-0.18,2.8],"text":"North","anchor":"end"},{"at":[4.4,1.38],"text":"v","bold":true},{"at":[1.05,-1.55],"text":"w","bold":true,"anchor":"end"},{"at":[1.5,0.08],"text":"15°"},{"at":[1.4,-0.68],"text":"45°"}]}
{{< /apfigure >}}

{{< fillin
  question="Repeat the previous example, but assume the ocean current is moving southeast instead of northeast, as shown in the figure above: the ship’s engine generates a speed of 20 knots along a path $15^\circ$ north of east, and the current moves the ship southeast at a speed of 2 knots. How fast is the ship moving in the direction $15^\circ$ north of east? Enter the speed in knots."
  answer="21"
  answerForm="decimal"
  answerDisplay="$21$ knots"
  hint="Compute the scalar projection of $\mathbf{w}$ onto $\mathbf{v}.$"
>}}

## Work

Now that we understand dot products, we can see how to apply them to real-life situations. The most common application of the dot product of two vectors is in the calculation of work.

From physics, we know that work is done when an object is moved by a force. When the force is constant and applied in the same direction the object moves, then we define the work done as the product of the force and the distance the object travels: $W=Fd.$ We saw several examples of this type in earlier chapters. Now imagine the direction of the force is different from the direction of motion, as with the example of a child pulling a wagon. To find the work done, we need to multiply the component of the force that acts in the direction of the motion by the magnitude of the displacement. The dot product allows us to do just that. If we represent an applied force by a vector $\mathbf{F}$ and the displacement of an object by a vector $\mathbf{s},$ then the **work done by the force** is the dot product of $\mathbf{F}$ and $\mathbf{s}.$

{{< callout type="info" >}}
**Definition.** When a constant force is applied to an object so the object moves in a straight line from point $P$ to point $Q,$ the work $W$ done by the force $\mathbf{F},$ acting at an angle $\theta$ from the line of motion, is given by

$$W=\mathbf{F}\cdot\overrightarrow{PQ}=\lVert\mathbf{F}\rVert\,\lVert\overrightarrow{PQ}\rVert\cos\theta.$$
{{< /callout >}}

Let’s revisit the problem of the child’s wagon introduced earlier. Suppose a child is pulling a wagon with a force having a magnitude of 8 lb on the handle at an angle of $55^\circ.$ If the child pulls the wagon 50 ft, find the work done by the force (see the following figure).

{{< apfigure kind="figure" >}}
{"ariaLabel":"A dot labeled wagon with two arrows from it: one along the handle, up and to the right at 55 degrees to the horizontal, labeled 8 lb, and a horizontal one to the right labeled 50 ft.","unit":50,"segments":[{"from":[0,0],"to":[1.78,2.54],"arrow":true},{"from":[0,0],"to":[2.3,0],"arrow":true}],"circles":[{"at":[0,0],"r":0.74,"from":0,"to":54.98}],"points":[{"at":[0,0],"r":4}],"texts":[{"at":[-0.2,-0.08],"text":"wagon","anchor":"end"},{"at":[0.8,0.36],"text":"55°"},{"at":[1.56,2.5],"text":"8 lb","anchor":"end"},{"at":[1.15,-0.38],"text":"50 ft","anchor":"middle"}]}
{{< /apfigure >}}

*The horizontal component of the force is the projection of $\mathbf{F}$ onto the positive $x$-axis.*

We have

$$W=\lVert\mathbf{F}\rVert\,\lVert\overrightarrow{PQ}\rVert\cos\theta=8(50)(\cos(55^\circ))\approx229\text{ ft}\cdot\text{lb}.$$

In U.S. standard units, we measure the magnitude of force $\lVert\mathbf{F}\rVert$ in pounds. The magnitude of the displacement vector $\lVert\overrightarrow{PQ}\rVert$ tells us how far the object moved, and it is measured in feet. The customary unit of measure for work, then, is the foot-pound. One foot-pound is the amount of work required to move an object weighing 1 lb a distance of 1 ft straight up. In the metric system, the unit of measure for force is the newton (N), and the unit of measure of magnitude for work is a newton-meter (N·m), or a joule (J).

### Example: Calculating Work

A conveyor belt generates a force $\mathbf{F}=5\mathbf{i}-3\mathbf{j}+\mathbf{k}$ that moves a suitcase from point $(1,1,1)$ to point $(9,4,7)$ along a straight line. Find the work done by the conveyor belt. The distance is measured in meters and the force is measured in newtons.

**Solution**

The displacement vector $\overrightarrow{PQ}$ has initial point $(1,1,1)$ and terminal point $(9,4,7)\text{:}$

$$\overrightarrow{PQ}=\langle 9-1,4-1,7-1\rangle=\langle 8,3,6\rangle=8\mathbf{i}+3\mathbf{j}+6\mathbf{k}.$$

Work is the dot product of force and displacement:

$$
\begin{aligned}
W&=\mathbf{F}\cdot\overrightarrow{PQ} \\[4pt]
&=(5\mathbf{i}-3\mathbf{j}+\mathbf{k})\cdot(8\mathbf{i}+3\mathbf{j}+6\mathbf{k}) \\[4pt]
&=5(8)+(-3)(3)+1(6) \\[4pt]
&=37\text{ N}\cdot\text{m} \\[4pt]
&=37\text{ J}.
\end{aligned}
$$

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two vectors from the handle of a handcart: s, horizontal, to the right, and F, longer, up and to the right at 60 degrees to s.","unit":46,"segments":[{"from":[0,0],"to":[2.49,4.313],"arrow":true},{"from":[0,0],"to":[3.12,0],"arrow":true}],"points":[{"at":[0,0],"r":4}],"texts":[{"at":[-0.2,-0.1],"text":"handcart","anchor":"end"},{"at":[0.36,0.14],"text":"60°"},{"at":[1.1,2.3],"text":"F","bold":true,"anchor":"end"},{"at":[1.56,-0.42],"text":"s","bold":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="A constant force of 30 lb is applied at an angle of $60^\circ$ to pull a handcart 10 ft across the ground, as shown in the figure above. What is the work done by this force? Enter the work in foot-pounds."
  answer="150"
  answerForm="decimal"
  answerDisplay="$150$ ft-lb"
  hint="Use the definition of work as the dot product of force and distance."
>}}

## Key concepts

- The dot product, or scalar product, of two vectors $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$ is $\mathbf{u}\cdot\mathbf{v}=u_1v_1+u_2v_2+u_3v_3.$
- The dot product satisfies the following properties:
  - $\mathbf{u}\cdot\mathbf{v}=\mathbf{v}\cdot\mathbf{u}$
  - $\mathbf{u}\cdot(\mathbf{v}+\mathbf{w})=\mathbf{u}\cdot\mathbf{v}+\mathbf{u}\cdot\mathbf{w}$
  - $c(\mathbf{u}\cdot\mathbf{v})=(c\mathbf{u})\cdot\mathbf{v}=\mathbf{u}\cdot(c\mathbf{v})$
  - $\mathbf{v}\cdot\mathbf{v}=\lVert\mathbf{v}\rVert^2$
- The dot product of two vectors can be expressed, alternatively, as $\mathbf{u}\cdot\mathbf{v}=\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta.$ This form of the dot product is useful for finding the measure of the angle formed by two vectors.
- Vectors $\mathbf{u}$ and $\mathbf{v}$ are orthogonal if $\mathbf{u}\cdot\mathbf{v}=0.$
- The angles formed by a nonzero vector and the coordinate axes are called the *direction angles* for the vector. The cosines of these angles are known as the *direction cosines*.
- The vector projection of $\mathbf{v}$ onto $\mathbf{u}$ is the vector $\operatorname{proj}_{\mathbf{u}}\mathbf{v}=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert^2}\mathbf{u}.$ The signed length of this vector is known as the *scalar projection* of $\mathbf{v}$ onto $\mathbf{u},$ given by $\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert}.$
- Work is done when a force is applied to an object, causing displacement. When the force is represented by the vector $\mathbf{F}$ and the displacement is represented by the vector $\mathbf{s},$ then the work done $W$ is given by the formula $W=\mathbf{F}\cdot\mathbf{s}=\lVert\mathbf{F}\rVert\,\lVert\mathbf{s}\rVert\cos\theta.$

## Key equations

| | |
| :--- | :--- |
| **Dot product of $\mathbf{u}$ and $\mathbf{v}$** | $\mathbf{u}\cdot\mathbf{v}=u_1v_1+u_2v_2+u_3v_3=\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta$ |
| **Cosine of the angle formed by $\mathbf{u}$ and $\mathbf{v}$** | $\cos\theta=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert}$ |
| **Vector projection of $\mathbf{v}$ onto $\mathbf{u}$** | $\operatorname{proj}_{\mathbf{u}}\mathbf{v}=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert^2}\mathbf{u}$ |
| **Scalar projection of $\mathbf{v}$ onto $\mathbf{u}$** | $\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\tfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert}$ |
| **Work done by a force $\mathbf{F}$ to move an object through displacement vector $\overrightarrow{PQ}$** | $W=\mathbf{F}\cdot\overrightarrow{PQ}=\lVert\mathbf{F}\rVert\,\lVert\overrightarrow{PQ}\rVert\cos\theta$ |

## Key terms

- **direction angles** — the angles formed by a nonzero vector and the coordinate axes
- **direction cosines** — the cosines of the angles formed by a nonzero vector and the coordinate axes
- **dot product or scalar product** — $\mathbf{u}\cdot\mathbf{v}=u_1v_1+u_2v_2+u_3v_3$ where $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$
- **scalar projection** — the signed length of the vector projection of a vector
- **orthogonal vectors** — vectors that form a right angle when placed in standard position
- **vector projection** — the component of a vector that follows a given direction
- **work done by a force** — work is generally thought of as the amount of energy it takes to move an object; if we represent an applied force by a vector $\mathbf{F}$ and the displacement of an object by a vector $\mathbf{s},$ then the work done by the force is the dot product of $\mathbf{F}$ and $\mathbf{s}.$

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Calculate the dot product of two given vectors

{{< fillin
  question="The vectors $\mathbf{u}=\langle 3,0\rangle$ and $\mathbf{v}=\langle 2,2\rangle$ are given. Calculate the dot product $\mathbf{u}\cdot\mathbf{v}.$"
  answer="6"
  answerForm="decimal"
  answerDisplay="$6$"
  hint="Multiply the first components, multiply the second components, and add the two products."
>}}

{{< fillin
  question="The vectors $\mathbf{u}=\langle 2,2,-1\rangle$ and $\mathbf{v}=\langle -1,2,2\rangle$ are given. Calculate the dot product $\mathbf{u}\cdot\mathbf{v}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="There are three products to add, one for each pair of corresponding components. Watch the signs."
>}}

{{< fillin
  question="The vectors $\mathbf{a}=\langle 2,0,-3\rangle,$ $\mathbf{b}=\langle -4,-7,1\rangle,$ and $\mathbf{c}=\langle 1,1,-1\rangle$ are given. Determine the vector $(\mathbf{a}\cdot\mathbf{b})\mathbf{c}.$ Express the vector in component form."
  answer="\langle -11,-11,11\rangle"
  answerForm="decimal"
  answerDisplay="$(\mathbf{a}\cdot\mathbf{b})\mathbf{c}=\langle -11,-11,11\rangle$"
  hint="Work out the scalar in parentheses first, then multiply each component of the remaining vector by it."
>}}

{{< fillin
  question="The vectors $\mathbf{a}=\langle 2,0,-3\rangle,$ $\mathbf{b}=\langle -4,-7,1\rangle,$ and $\mathbf{c}=\langle 1,1,-1\rangle$ are given. Determine the vector $(\mathbf{a}\cdot\mathbf{c})\mathbf{b}.$ Express the vector in component form."
  answer="\langle -20,-35,5\rangle"
  answerForm="decimal"
  answerDisplay="$(\mathbf{a}\cdot\mathbf{c})\mathbf{b}=\langle -20,-35,5\rangle$"
  hint="The dot product in parentheses gives a number; that number scales the vector outside."
>}}

{{< fillin
  question="The vectors $\mathbf{a}=\mathbf{i}+\mathbf{j},$ $\mathbf{b}=\mathbf{i}-\mathbf{k},$ and $\mathbf{c}=\mathbf{i}-2\mathbf{k}$ are given. Determine the vector $(\mathbf{a}\cdot\mathbf{b})\mathbf{c}.$ Express the vector in component form."
  answer="\langle 1,0,-2\rangle"
  answerForm="component-form decimal"
  answerDisplay="$(\mathbf{a}\cdot\mathbf{b})\mathbf{c}=\langle 1,0,-2\rangle$"
  hint="Write each vector with three components, using $0$ for a standard unit vector that does not appear."
>}}

{{< fillin
  question="The vectors $\mathbf{a}=\mathbf{i}+\mathbf{j},$ $\mathbf{b}=\mathbf{i}-\mathbf{k},$ and $\mathbf{c}=\mathbf{i}-2\mathbf{k}$ are given. Determine the vector $(\mathbf{a}\cdot\mathbf{c})\mathbf{b}.$ Express the vector in component form."
  answer="\langle 1,0,-1\rangle"
  answerForm="decimal"
  answerDisplay="$(\mathbf{a}\cdot\mathbf{c})\mathbf{b}=\langle 1,0,-1\rangle$"
  hint="Find the scalar $\mathbf{a}\cdot\mathbf{c}$ from the components, then scale $\mathbf{b}.$"
>}}

### Determine whether two given vectors are perpendicular

{{< fillin
  question="The two-dimensional vectors $\mathbf{a}=\langle 3,-1\rangle$ and $\mathbf{b}=\langle -4,0\rangle$ are given. Find the measure of the angle $\theta$ between $\mathbf{a}$ and $\mathbf{b},$ in radians. Round to two decimal places."
  answer="2.82"
  answerForm="decimal"
  answerDisplay="$\theta=2.82$ rad"
  hint="Find $\cos\theta$ from the dot product and the two magnitudes, then take the inverse cosine with the calculator in radian mode."
>}}

{{< fillin
  question="The two-dimensional vectors $\mathbf{u}=3\mathbf{i}$ and $\mathbf{v}=4\mathbf{i}+4\mathbf{j}$ are given. Find the measure of the angle $\theta$ between $\mathbf{u}$ and $\mathbf{v}.$ Enter the exact value in radians."
  answer="\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\theta=\tfrac{\pi}{4}$ rad"
  hint="Simplify the quotient for $\cos\theta$ until it is the cosine of a familiar angle."
>}}

{{< fillin
  question="Find the measure of the angle between the three-dimensional vectors $\mathbf{a}=\langle 3,-1,2\rangle$ and $\mathbf{b}=\langle 1,-1,-2\rangle.$ Enter the exact value in radians."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\theta=\tfrac{\pi}{2}$"
  hint="Calculate the dot product first, and then decide how much of the quotient for $\cos\theta$ you still need."
>}}

{{< fillin
  question="Find the measure of the angle between the three-dimensional vectors $\mathbf{a}=\mathbf{i}+\mathbf{j}$ and $\mathbf{b}=\mathbf{j}-\mathbf{k}.$ Enter the exact value in radians."
  answer="\frac{\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\theta=\tfrac{\pi}{3}$"
  hint="Write both vectors with three components, then divide the dot product by the product of the magnitudes."
>}}

{{< fillin
  question="Find the measure of the angle between the three-dimensional vectors $\mathbf{a}=3\mathbf{i}-\mathbf{j}-2\mathbf{k}$ and $\mathbf{b}=\mathbf{v}+\mathbf{w},$ where $\mathbf{v}=-2\mathbf{i}-3\mathbf{j}+2\mathbf{k}$ and $\mathbf{w}=\mathbf{i}+2\mathbf{k},$ in radians. Round to two decimal places."
  answer="2.00"
  answerForm="decimal"
  answerDisplay="$\theta=2.00$ rad"
  hint="Add $\mathbf{v}$ and $\mathbf{w}$ component by component to get $\mathbf{b}$ before you use the formula for $\cos\theta.$"
>}}

{{< multiplechoice
  question="Determine whether the given vectors are orthogonal: $\mathbf{a}=\langle x,y\rangle,$ $\mathbf{b}=\langle -y,x\rangle,$ where $x$ and $y$ are nonzero real numbers."
  answer="orthogonal"
  hint="Calculate the dot product of the two vectors and compare it with $0.$"
>}}
orthogonal
not orthogonal
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the given vectors are orthogonal: $\mathbf{a}=3\mathbf{i}-\mathbf{j}-2\mathbf{k},$ $\mathbf{b}=-2\mathbf{i}-3\mathbf{j}+\mathbf{k}.$"
  answer="not orthogonal"
  hint="Calculate the dot product of the two vectors and compare it with $0.$"
>}}
orthogonal
not orthogonal
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find all two-dimensional vectors $\mathbf{a}$ orthogonal to vector $\mathbf{b}=\langle 3,4\rangle.$ Express the answer in component form. (In each option, $\alpha\ne0$ is a real number.)"
  answer="$\mathbf{a}=\left\langle-\tfrac{4\alpha}{3},\alpha\right\rangle$"
  hint="Call the components of $\mathbf{a}$ $a_1$ and $a_2,$ set the dot product with $\mathbf{b}$ equal to $0,$ and solve for one component in terms of the other."
>}}
$\mathbf{a}=\left\langle\tfrac{4\alpha}{3},\alpha\right\rangle$
$\mathbf{a}=\left\langle\tfrac{3\alpha}{4},\alpha\right\rangle$
$\mathbf{a}=\left\langle-\tfrac{4\alpha}{3},\alpha\right\rangle$
$\mathbf{a}=\left\langle-\tfrac{3\alpha}{4},\alpha\right\rangle$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine all three-dimensional vectors $\mathbf{u}$ orthogonal to vector $\mathbf{v}=\langle 1,1,0\rangle.$ Express the answer by using standard unit vectors. (In each option, $\alpha$ and $\beta$ are real numbers such that $\alpha^2+\beta^2\ne0.$)"
  answer="$\mathbf{u}=-\alpha\mathbf{i}+\alpha\mathbf{j}+\beta\mathbf{k}$"
  hint="Set the dot product of $\mathbf{u}$ and $\mathbf{v}$ equal to $0.$ See which components of $\mathbf{u}$ the equation ties together and which it leaves free."
>}}
$\mathbf{u}=\alpha\mathbf{i}+\beta\mathbf{j}+\alpha\mathbf{k}$
$\mathbf{u}=-\alpha\mathbf{i}+\alpha\mathbf{j}+\beta\mathbf{k}$
$\mathbf{u}=-\alpha\mathbf{i}+\beta\mathbf{j}+\alpha\mathbf{k}$
$\mathbf{u}=\alpha\mathbf{i}+\alpha\mathbf{j}+\beta\mathbf{k}$
{{< /multiplechoice >}}

{{< fillin
  question="Determine the real number $\alpha$ such that vectors $\mathbf{a}=2\mathbf{i}+3\mathbf{j}$ and $\mathbf{b}=9\mathbf{i}+\alpha\mathbf{j}$ are orthogonal."
  answer="-6"
  answerForm="decimal"
  answerDisplay="$\alpha=-6$"
  hint="Write the dot product in terms of $\alpha,$ set it equal to $0,$ and solve."
>}}

{{< fillin
  question="Consider the points $P(4,5)$ and $Q(5,-7).$ Determine vector $\overrightarrow{OP}.$ Express the answer by using standard unit vectors."
  answer="\langle 4,5\rangle"
  answerForm="decimal"
  answerDisplay="$\overrightarrow{OP}=4\mathbf{i}+5\mathbf{j}$"
  hint="$O$ is the origin, so subtract its coordinates from those of the terminal point."
>}}

{{< fillin
  question="Consider the points $P(4,5)$ and $Q(5,-7).$ Determine vector $\overrightarrow{OQ}.$ Express the answer by using standard unit vectors."
  answer="\langle 5,-7\rangle"
  answerForm="decimal"
  answerDisplay="$\overrightarrow{OQ}=5\mathbf{i}-7\mathbf{j}$"
  hint="The initial point is the origin $O$ and the terminal point is $Q.$"
>}}

{{< fillin
  question="Consider the points $P(4,5)$ and $Q(5,-7).$ Determine the measure of angle $O$ in triangle $OPQ.$ Enter the angle in degrees, rounded to two decimal places."
  answer="105.80"
  answerForm="decimal"
  answerDisplay="$105.80^\circ$"
  hint="Angle $O$ is the angle between the vectors from $O$ to the other two vertices."
>}}

{{< fillin
  question="Determine the measure of angle $A$ in triangle $ABC,$ where $A(1,1,8),$ $B(4,-3,-4),$ and $C(-3,1,5).$ Enter the angle in degrees, rounded to two decimal places."
  answer="68.33"
  answerForm="decimal"
  answerDisplay="$68.33^\circ$"
  hint="Find the two vectors that start at $A$ and end at the other vertices, then find the angle between them."
>}}

{{< multiplechoice
  question="Determine which (if any) pairs of the following vectors are orthogonal: $\mathbf{u}=\langle 3,7,-2\rangle,$ $\mathbf{v}=\langle 5,-3,-3\rangle,$ $\mathbf{w}=\langle 0,1,-1\rangle.$"
  answer="$\mathbf{u}$ and $\mathbf{v};$ $\mathbf{v}$ and $\mathbf{w}$"
  hint="There are three pairs to test. Calculate the dot product of each."
>}}
$\mathbf{u}$ and $\mathbf{v}$ only
$\mathbf{v}$ and $\mathbf{w}$ only
$\mathbf{u}$ and $\mathbf{v};$ $\mathbf{v}$ and $\mathbf{w}$
$\mathbf{u}$ and $\mathbf{w};$ $\mathbf{v}$ and $\mathbf{w}$
none
{{< /multiplechoice >}}

A methane molecule has a carbon atom situated at the origin and four hydrogen atoms located at points $P(1,1,-1),$ $Q(1,-1,1),$ $R(-1,1,1),$ and $S(-1,-1,-1)$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"Three coordinate axes with the points P(1, 1, −1), Q(1, −1, 1), R(−1, 1, 1), and S(−1, −1, −1) plotted around the origin O. Solid segments join P, Q, and R to one another, and dashed segments join S to each of them. Thinner dashed lines mark a square in the xy-plane and rise or drop from three of its corners to P, Q, and R. Vectors are drawn from O to R and from O to S, with an arc marking the angle between them.","unit":66,"projection":{"x":[200,0.62],"y":[0,1],"z":[90,1]},"axes":{"x":[0,2.05],"y":[0,2.35],"z":[0,2.1]},"polylines":[{"through":[[1,-1,0],[1,1,0],[-1,1,0],[-1,-1,0]],"closed":true,"dashed":true}],"segments":[{"from":[1,-1,1],"to":[1,-1,0],"dashed":true,"width":"thin"},{"from":[-1,1,1],"to":[-1,1,0],"dashed":true,"width":"thin"},{"from":[1,1,0],"to":[1,1,-1],"dashed":true,"width":"thin"},{"from":[1,-1,1],"to":[-1,1,1]},{"from":[1,-1,1],"to":[1,1,-1]},{"from":[-1,1,1],"to":[1,1,-1]},{"from":[-1,-1,-1],"to":[1,-1,1],"dashed":true},{"from":[-1,-1,-1],"to":[1,1,-1],"dashed":true},{"from":[-1,-1,-1],"to":[-1,1,1],"dashed":true}],"vectors":[{"to":[-1,1,1]},{"to":[-1,-1,-1]}],"angles":[{"from":[-1,-1,-1],"to":[-1,1,1],"r":0.4}],"points":[{"at":[0,0,0],"label":"O","italic":true,"labelOffset":[-7,-19],"labelAnchor":"end"},{"at":[1,1,-1],"label":"P(1, 1, -1)","italic":true,"labelOffset":[6,18],"labelAnchor":"start"},{"at":[1,-1,1],"label":"Q(1, -1, 1)","italic":true,"labelOffset":[-2,-12],"labelAnchor":"end"},{"at":[-1,1,1],"label":"R(-1, 1, 1)","italic":true,"labelOffset":[0,-12],"labelAnchor":"start"},{"at":[-1,-1,-1],"label":"S(-1, -1, -1)","italic":true,"labelOffset":[-6,18],"labelAnchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="For the methane molecule above, find the distance between the hydrogen atoms located at $P$ and $R.$ Enter the exact value."
  answer="2\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$2\sqrt{2}$"
  hint="Use the distance formula in three dimensions, and simplify the radical."
>}}

{{< fillin
  question="For the methane molecule above, find the angle between vectors $\overrightarrow{OS}$ and $\overrightarrow{OR}$ that connect the carbon atom with the hydrogen atoms located at $S$ and $R,$ which is also called the *bond angle*. Enter the angle in degrees, rounded to two decimal places."
  answer="109.47"
  answerForm="decimal"
  answerDisplay="$109.47^\circ$"
  hint="The components of each vector are the coordinates of its terminal point. Use them in the formula for $\cos\theta.$"
>}}

### Find the direction cosines of a given vector

{{< fillin
  question="The vector $\mathbf{u}=\langle 2,2,1\rangle$ is given. Find the direction cosines for the vector $\mathbf{u}.$ Enter the exact values of $\cos\alpha,$ $\cos\beta,$ $\cos\gamma$ in order, separated by commas."
  answer="\frac{2}{3},\frac{2}{3},\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\cos\alpha=\tfrac{2}{3},$ $\cos\beta=\tfrac{2}{3},$ and $\cos\gamma=\tfrac{1}{3}$"
  hint="Find the angle formula’s cosine for $\mathbf{u}$ with each of $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}.$"
>}}

{{< fillin
  question="The vector $\mathbf{u}=\langle 2,2,1\rangle$ is given. Find the direction angles for the vector $\mathbf{u}$ expressed in degrees. Enter $\alpha,$ $\beta,$ $\gamma$ in order, separated by commas, in degrees, rounded to the nearest integer."
  answer="48,48,71"
  answerForm="decimal"
  answerDisplay="$\alpha=48^\circ,$ $\beta=48^\circ,$ and $\gamma=71^\circ$"
  hint="Take the inverse cosine of each direction cosine, with the calculator in degree mode."
>}}

{{< fillin
  question="The vector $\mathbf{u}=\langle -1,5,2\rangle$ is given. Find the direction cosines for the vector $\mathbf{u}.$ Enter the exact values of $\cos\alpha,$ $\cos\beta,$ $\cos\gamma$ in order, separated by commas."
  answer="-\frac{1}{\sqrt{30}},\frac{5}{\sqrt{30}},\frac{2}{\sqrt{30}}"
  answerForm="exact"
  answerDisplay="$\cos\alpha=-\tfrac{1}{\sqrt{30}},$ $\cos\beta=\tfrac{5}{\sqrt{30}},$ and $\cos\gamma=\tfrac{2}{\sqrt{30}}$"
  hint="Find the magnitude of $\mathbf{u}$ first; all three cosines use it."
>}}

{{< fillin
  question="The vector $\mathbf{u}=\langle -1,5,2\rangle$ is given. Find the direction angles for the vector $\mathbf{u}$ expressed in degrees. Enter $\alpha,$ $\beta,$ $\gamma$ in order, separated by commas, in degrees, rounded to the nearest integer."
  answer="101,24,69"
  answerForm="decimal"
  answerDisplay="$\alpha=101^\circ,$ $\beta=24^\circ,$ and $\gamma=69^\circ$"
  hint="Keep the sign of each direction cosine when you take its inverse cosine."
>}}

{{< fillin
  question="Two forces $\mathbf{F}_1$ and $\mathbf{F}_2$ are represented by vectors with initial points that are at the origin. The first force has a magnitude of 20 lb and the terminal point of the vector is point $P(1,1,0).$ The second force has a magnitude of 40 lb and the terminal point of its vector is point $Q(0,1,1).$ Let $\mathbf{F}$ be the resultant force of forces $\mathbf{F}_1$ and $\mathbf{F}_2.$ Find the magnitude of $\mathbf{F}.$ Enter the magnitude in pounds, rounded to one decimal place."
  answer="52.9"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{F}_1+\mathbf{F}_2\rVert=52.9$ lb"
  hint="The points give only the directions of the forces. Multiply a unit vector in each direction by that force’s magnitude, then add."
>}}

{{< fillin
  question="Two forces $\mathbf{F}_1$ and $\mathbf{F}_2$ are represented by vectors with initial points that are at the origin. The first force has a magnitude of 20 lb and the terminal point of the vector is point $P(1,1,0).$ The second force has a magnitude of 40 lb and the terminal point of its vector is point $Q(0,1,1).$ Let $\mathbf{F}$ be the resultant force of forces $\mathbf{F}_1$ and $\mathbf{F}_2.$ Find the direction angles of $\mathbf{F}.$ Enter $\alpha,$ $\beta,$ $\gamma$ in order, separated by commas, in degrees, rounded to one decimal place."
  answer="74.5,36.7,57.7"
  answerForm="decimal"
  answerDisplay="$\alpha=74.5^\circ,$ $\beta=36.7^\circ,$ and $\gamma=57.7^\circ$"
  hint="Divide each component of the resultant by its unrounded magnitude to get the direction cosines."
>}}

### Explain what is meant by the vector projection of one vector onto another vector, and describe how to compute it

{{< fillin
  question="The vectors $\mathbf{u}=5\mathbf{i}+2\mathbf{j}$ and $\mathbf{v}=2\mathbf{i}+3\mathbf{j}$ are given. Find the vector projection $\mathbf{w}=\operatorname{proj}_{\mathbf{u}}\mathbf{v}$ of vector $\mathbf{v}$ onto vector $\mathbf{u}.$ Express your answer in component form. Enter exact components."
  answer="\langle\frac{80}{29},\frac{32}{29}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{w}=\left\langle\tfrac{80}{29},\tfrac{32}{29}\right\rangle$"
  hint="Divide $\mathbf{u}\cdot\mathbf{v}$ by the square of the magnitude of the vector you project onto, then scale that vector by the quotient."
>}}

{{< fillin
  question="The vectors $\mathbf{u}=5\mathbf{i}+2\mathbf{j}$ and $\mathbf{v}=2\mathbf{i}+3\mathbf{j}$ are given. Find the scalar projection $\operatorname{comp}_{\mathbf{u}}\mathbf{v}$ of vector $\mathbf{v}$ onto vector $\mathbf{u}.$ Enter the exact value."
  answer="\frac{16}{\sqrt{29}}"
  answerForm="exact"
  answerDisplay="$\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\tfrac{16}{\sqrt{29}}$"
  hint="The scalar projection divides the dot product by a magnitude, not by its square."
>}}

{{< fillin
  question="The vectors $\mathbf{u}=3\mathbf{i}+2\mathbf{k}$ and $\mathbf{v}=2\mathbf{j}+4\mathbf{k}$ are given. Find the vector projection $\mathbf{w}=\operatorname{proj}_{\mathbf{u}}\mathbf{v}$ of vector $\mathbf{v}$ onto vector $\mathbf{u}.$ Express your answer in component form. Enter exact components."
  answer="\langle\frac{24}{13},0,\frac{16}{13}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{w}=\left\langle\tfrac{24}{13},0,\tfrac{16}{13}\right\rangle$"
  hint="Write both vectors with three components before you calculate the dot product."
>}}

{{< fillin
  question="The vectors $\mathbf{u}=3\mathbf{i}+2\mathbf{k}$ and $\mathbf{v}=2\mathbf{j}+4\mathbf{k}$ are given. Find the scalar projection $\operatorname{comp}_{\mathbf{u}}\mathbf{v}$ of vector $\mathbf{v}$ onto vector $\mathbf{u}.$ Enter the exact value."
  answer="\frac{8}{\sqrt{13}}"
  answerForm="exact"
  answerDisplay="$\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\tfrac{8}{\sqrt{13}}$"
  hint="Use the formula for $\operatorname{comp}_{\mathbf{u}}\mathbf{v}$; the magnitude in it is that of $\mathbf{u}.$"
>}}

{{< fillin
  question="Consider the vectors $\mathbf{u}=4\mathbf{i}-3\mathbf{j}$ and $\mathbf{v}=3\mathbf{i}+2\mathbf{j}.$ Find the component form of vector $\mathbf{w}=\operatorname{proj}_{\mathbf{u}}\mathbf{v}$ that represents the projection of $\mathbf{v}$ onto $\mathbf{u}.$ Enter exact components."
  answer="\langle\frac{24}{25},-\frac{18}{25}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{w}=\left\langle\tfrac{24}{25},-\tfrac{18}{25}\right\rangle$"
  hint="Find the scalar that multiplies $\mathbf{u}$ in the formula for the vector projection."
>}}

{{< fillin
  question="Consider the vectors $\mathbf{u}=4\mathbf{i}-3\mathbf{j}$ and $\mathbf{v}=3\mathbf{i}+2\mathbf{j}.$ Write the decomposition $\mathbf{v}=\mathbf{w}+\mathbf{q}$ of vector $\mathbf{v}$ into the orthogonal components $\mathbf{w}$ and $\mathbf{q},$ where $\mathbf{w}$ is the projection of $\mathbf{v}$ onto $\mathbf{u}$ and $\mathbf{q}$ is a vector orthogonal to the direction of $\mathbf{u}.$ Enter $\mathbf{q},$ the component orthogonal to $\mathbf{u},$ with exact components."
  answer="\langle\frac{51}{25},\frac{68}{25}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{q}=\left\langle\tfrac{51}{25},\tfrac{68}{25}\right\rangle$"
  hint="Solve $\mathbf{v}=\mathbf{w}+\mathbf{q}$ for $\mathbf{q},$ and check that its dot product with $\mathbf{u}$ is $0.$"
>}}

### Calculate the work done by a given force

{{< fillin
  question="Find the work done by force $\mathbf{F}=\langle 5,6,-2\rangle$ (measured in newtons) that moves a particle from point $P(3,-1,0)$ to point $Q(2,3,1)$ along a straight line (the distance is measured in meters). Enter the work in newton-meters."
  answer="17"
  answerForm="decimal"
  answerDisplay="$17\text{ N}\cdot\text{m}$"
  hint="Find the displacement vector from $P$ to $Q$ first."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A dot labeled sled and a dot labeled father, joined by an arrow from the sled up to the father’s hand, labeled 25 lb. The arrow makes an angle of 20 degrees with a dashed horizontal line on the ground.","unit":50,"segments":[{"from":[0,0],"to":[4.8,1.747],"arrow":true},{"from":[0,0],"to":[5.6,0],"dashed":true}],"circles":[{"at":[0,0],"r":1.35,"from":0,"to":20}],"points":[{"at":[0,0],"r":4},{"at":[4.8,1.747],"r":4}],"texts":[{"at":[-0.18,-0.08],"text":"sled","anchor":"end"},{"at":[1.45,0.14],"text":"20°"},{"at":[2.3,1.12],"text":"25 lb","anchor":"end"},{"at":[4.8,2],"text":"father","anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="A father is pulling his son on a sled at an angle of $20^\circ$ with the horizontal with a force of 25 lb (see the image above). He pulls the sled in a straight path of 50 ft. How much work was done by the man pulling the sled? (Round the answer to the nearest integer.) Enter the work in foot-pounds."
  answer="1175"
  answerForm="decimal"
  answerDisplay="$1{,}175\text{ ft}\cdot\text{lb}$"
  hint="Use the form of the work formula that has the cosine of the angle between the force and the motion."
>}}

{{< fillin
  question="A boat sails north aided by a wind blowing in a direction of $\text{N}30^\circ\text{E}$ with a magnitude of 500 lb. How much work is performed by the wind as the boat moves 100 ft? (Round the answer to two decimal places.) Enter the work in foot-pounds."
  answer="43301.27"
  answerForm="decimal"
  answerDisplay="$W=43{,}301.27\text{ ft-lb}$"
  hint="The direction names an angle measured from north toward east. Compare it with the direction the boat moves."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 2.3: The Dot Product](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: Every source figure is redrawn as a line drawing in one color; the five-part figure of angles is set as five figures. The pictures of the wagon, the ship, the handcart with its crate, and the father and son with the sled are replaced by dots and word labels. In the figure of the orthogonal vectors $\mathbf{p}$ and $\mathbf{q},$ the source draws the tip of $\mathbf{q}$ too low for its components; here it is drawn at the components the example states. In the figure of the methane molecule, the point $S$ is likewise drawn at its stated coordinates, and the molecule is seen from a slightly different side so that its vectors stay apart; the figure of the direction angles is also seen from a different side, so that the three angles can be told apart. Cross-references to numbered figures, equations, and examples are reworded to point to them in place, and the reference to the equation that is rearranged for $\cos\theta$ is corrected: the source points to the component formula for the dot product instead of the theorem’s formula. The source calls the scalar projection the magnitude of the vector projection in the opening of Projections, in the key concepts, and in the key terms, against its own definition of it as a signed length; the three places follow the definition. The definition of the vector projection places it along the line of $\mathbf{u},$ where the source gives it the direction of $\mathbf{u}$ at every angle, and the step that drops the absolute value is named. The chapter Applications of Integration is named once where the source names its subject twice, and the unit newtons is set in lowercase in one exercise. In the key concepts, the displacement vector in the formula for work is set in bold as a vector. Numbers of four or more digits are written with a thousands separator. Each checkpoint is an interactive component, a checkpoint with several parts or two questions being one component for each; the sentence that says how to type a vector is added, once in the section and once above the practice. The checkpoint on direction angles carries a rounding instruction, the checkpoint on the container ship repeats the data of the example before it, with a sentence added to introduce its figure, the checkpoint on the sum of orthogonal vectors names the two vectors in its question, and the hint of the store checkpoint’s question about sales leaves out the cost vector. Selected end-of-section exercises are adapted into interactive practice: the instruction of each set is carried in the questions; an angle that has an exact value is asked for exactly and the others are asked for rounded; the exercises on two-dimensional angles do not ask whether the angle is acute; the direction cosines, and the direction angles, are each entered as one ordered list; a decomposition asks for its second vector rather than the written sum; the two exercises that ask for all vectors orthogonal to a given one, and the one that asks which pairs are orthogonal, are multiple choice; and the unit is named in each question that has one. The exercises on the angle between two vectors stand with the exercises on orthogonal vectors, since no objective names the angle, and the exercise on two forces stands with the direction angles it asks for. The [T] technology marker is dropped.</small>
