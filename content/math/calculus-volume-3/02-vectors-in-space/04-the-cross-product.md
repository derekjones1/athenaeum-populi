---
title: The Cross Product
description: >-
  The cross product of two vectors in space, its properties and magnitude,
  determinant notation, orthogonal vectors, areas, the triple scalar product
  and volumes, and torque — adapted from OpenStax Calculus Volume 3,
  Section 2.4.
source_section: "2.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the cross product of two given vectors.
- Use determinants to calculate a cross product.
- Find a vector orthogonal to two given vectors.
- Determine areas and volumes by using the cross product.
- Calculate the torque of a given force and position vector.
{{< /callout >}}

Imagine a mechanic turning a wrench to tighten a bolt. The mechanic applies a force at the end of the wrench. This creates rotation, or torque, which tightens the bolt. We can use vectors to represent the force applied by the mechanic, and the distance (radius) from the bolt to the end of the wrench. Then, we can represent torque by a vector oriented along the axis of rotation. Note that the torque vector is orthogonal to both the force vector and the radius vector.

In this section, we develop an operation called the **cross product,** which allows us to find a vector orthogonal to two given vectors. Calculating torque is an important application of cross products, and we examine torque in more detail later in the section. This material uses a $3\times3$ determinant of the form

$$\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix},$$

which expands by minors to

$$a\begin{vmatrix}e&f\\h&i\end{vmatrix}-b\begin{vmatrix}d&f\\g&i\end{vmatrix}+c\begin{vmatrix}d&e\\g&h\end{vmatrix}=a(ei-fh)-b(di-fg)+c(dh-eg).$$

## The Cross Product and Its Properties

The dot product is a multiplication of two vectors that results in a scalar. In this section, we introduce a product of two vectors that generates a third vector orthogonal to the first two. Consider how we might find such a vector. Let $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$ be nonzero vectors. We want to find a vector $\mathbf{w}=\langle w_1,w_2,w_3\rangle$ orthogonal to both $\mathbf{u}$ and $\mathbf{v}$—that is, we want to find $\mathbf{w}$ such that $\mathbf{u}\cdot\mathbf{w}=0$ and $\mathbf{v}\cdot\mathbf{w}=0.$ Therefore, $w_1,$ $w_2,$ and $w_3$ must satisfy

$$
\begin{aligned}u_1w_1+u_2w_2+u_3w_3&=0\\[4pt]v_1w_1+v_2w_2+v_3w_3&=0.\end{aligned}
$$

If we multiply the top equation by $v_3$ and the bottom equation by $u_3$ and subtract, we can eliminate the variable $w_3,$ which gives

$$(u_1v_3-v_1u_3)w_1+(u_2v_3-v_2u_3)w_2=0.$$

If we select

$$
\begin{aligned}w_1&=u_2v_3-u_3v_2\\[4pt]w_2&=-(u_1v_3-u_3v_1),\end{aligned}
$$

we get a possible solution vector. Substituting these values back into the original equations gives

$$w_3=u_1v_2-u_2v_1.$$

That is, vector

$$\mathbf{w}=\langle u_2v_3-u_3v_2,-(u_1v_3-u_3v_1),u_1v_2-u_2v_1\rangle$$

is orthogonal to both $\mathbf{u}$ and $\mathbf{v},$ which leads us to define the following operation, called the cross product.

{{< callout type="info" >}}
**Definition.** Let $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle.$ Then, the **cross product** $\mathbf{u}\times\mathbf{v}$ is vector

$$
\begin{aligned}\mathbf{u}\times\mathbf{v}&=(u_2v_3-u_3v_2)\mathbf{i}-(u_1v_3-u_3v_1)\mathbf{j}+(u_1v_2-u_2v_1)\mathbf{k}\\[4pt]&=\langle u_2v_3-u_3v_2,-(u_1v_3-u_3v_1),u_1v_2-u_2v_1\rangle.\end{aligned}
$$
{{< /callout >}}

From the way we have developed $\mathbf{u}\times\mathbf{v},$ it should be clear that the cross product is orthogonal to both $\mathbf{u}$ and $\mathbf{v}.$ However, it never hurts to check. To show that $\mathbf{u}\times\mathbf{v}$ is orthogonal to $\mathbf{u},$ we calculate the dot product of $\mathbf{u}$ and $\mathbf{u}\times\mathbf{v}.$

$$
\begin{aligned}\mathbf{u}\cdot(\mathbf{u}\times\mathbf{v})&=\langle u_1,u_2,u_3\rangle\cdot\langle u_2v_3-u_3v_2,-u_1v_3+u_3v_1,u_1v_2-u_2v_1\rangle\\[4pt]&=u_1(u_2v_3-u_3v_2)+u_2(-u_1v_3+u_3v_1)+u_3(u_1v_2-u_2v_1)\\[4pt]&=u_1u_2v_3-u_1u_3v_2-u_1u_2v_3+u_2u_3v_1+u_1u_3v_2-u_2u_3v_1\\[4pt]&=(u_1u_2v_3-u_1u_2v_3)+(-u_1u_3v_2+u_1u_3v_2)+(u_2u_3v_1-u_2u_3v_1)\\[4pt]&=0\end{aligned}
$$

In a similar manner, we can show that the cross product is also orthogonal to $\mathbf{v}.$

### Example: Finding a Cross Product

Let $\mathbf{p}=\langle-1,2,5\rangle$ and $\mathbf{q}=\langle4,0,-3\rangle$ (see the figure below). Find $\mathbf{p}\times\mathbf{q}.$

{{< apfigure kind="space" >}}
{"ariaLabel":"Two vectors from the origin on coordinate axes with unit ticks. The vector p = ⟨−1, 2, 5⟩ rises to the upper right, the diagonal of a dashed box with edges 1, 2, and 5. The vector q = ⟨4, 0, −3⟩ points to the lower left, the diagonal of a dashed rectangle in the xz-plane.","unit":28,"projection":{"x":[209.8,1.153],"y":[-31.3,1.17],"z":[90,1]},"axes":{"x":{"from":-6.6,"to":6.7,"tickStep":1,"tickAlong":"z"},"y":{"from":-6.6,"to":6.6,"tickStep":1,"tickAlong":"z"},"z":{"from":-6.6,"to":6.6,"tickStep":1,"labelOffset":[-11,8]}},"boxes":[{"at":[0,0,0],"u":[-1,0,0],"v":[0,2,0],"w":[0,0,5],"dashed":true,"omit":["*00","0*0","00*"]}],"segments":[{"from":[4,0,0],"to":[4,0,-3],"dashed":true,"width":"thin"},{"from":[4,0,-3],"to":[0,0,-3],"dashed":true,"width":"thin"}],"vectors":[{"to":[-1,2,5],"label":"\\mathbf{p} = ⟨−1, 2, 5⟩","bold":false,"labelAt":1,"labelOffset":[8,-4]},{"to":[4,0,-3],"label":"\\mathbf{q} = ⟨4, 0, −3⟩","bold":false,"labelAt":1,"labelOffset":[0,18],"labelAnchor":"middle"}]}
{{< /apfigure >}}

*Finding a cross product to two given vectors.*

**Solution**

Substitute the components of the vectors into the formula in the definition of the cross product:

$$
\begin{aligned}\mathbf{p}\times\mathbf{q}&=\langle-1,2,5\rangle\times\langle4,0,-3\rangle\\[4pt]&=\langle p_2q_3-p_3q_2,-(p_1q_3-p_3q_1),p_1q_2-p_2q_1\rangle\\[4pt]&=\langle p_2q_3-p_3q_2,p_3q_1-p_1q_3,p_1q_2-p_2q_1\rangle\\[4pt]&=\langle2(-3)-5(0),5(4)-(-1)(-3),(-1)0-2(4)\rangle\\[4pt]&=\langle-6,17,-8\rangle.\end{aligned}
$$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find $\mathbf{p}\times\mathbf{q}$ for $\mathbf{p}=\langle5,1,2\rangle$ and $\mathbf{q}=\langle-2,0,1\rangle.$ Express the answer using standard unit vectors."
  answer="\langle1,-9,2\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{i}-9\mathbf{j}+2\mathbf{k}$"
  hint="Use the formula $\mathbf{u}\times\mathbf{v}=(u_2v_3-u_3v_2)\mathbf{i}-(u_1v_3-u_3v_1)\mathbf{j}+(u_1v_2-u_2v_1)\mathbf{k}.$"
>}}

Although it may not be obvious from the formula in the definition, the direction of $\mathbf{u}\times\mathbf{v}$ is given by the right-hand rule. If we hold the right hand out with the fingers pointing in the direction of $\mathbf{u},$ then curl the fingers toward vector $\mathbf{v},$ the thumb points in the direction of the cross product, as shown.

{{< apfigure kind="space" >}}
{"ariaLabel":"Three vectors from one point: u to the lower left, v to the lower right, and u × v straight up. Square marks show that u × v is perpendicular to both u and v, and an arc labeled θ marks the angle between u and v.","unit":52,"projection":{"x":[231.5,0.873],"y":[-35.6,0.963],"z":[90,1]},"vectors":[{"to":[3,0,0],"label":"u","labelAt":1,"labelOffset":[-8,-4]},{"to":[0,3,0],"label":"v","labelAt":1,"labelOffset":[4,-8]},{"to":[0,0,3],"label":"u × v","labelAt":1,"labelOffset":[0,-9],"labelAnchor":"middle"}],"angles":[{"from":[1,0,0],"to":[0,1,0],"r":0.65,"label":"θ"},{"from":[1,0,0],"to":[0,0,1],"r":0.24,"rightAngle":true},{"from":[0,1,0],"to":[0,0,1],"r":0.24,"rightAngle":true}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The right-hand rule: from one point, u points left and is labeled fingers, v points to the lower left, and u × v points straight up and is labeled thumb. Dashed lines carry u and v farther out, and a curved arrow runs from the line of u around to the line of v, the way the fingers curl.","unit":60,"projection":{"x":[180,1],"y":[220.3,1],"z":[90,1]},"segments":[{"from":[2.27,0,0],"to":[3.33,0,0],"dashed":true,"width":"thin"},{"from":[0,1.84,0],"to":[0,3.4,0],"dashed":true,"width":"thin"}],"vectors":[{"to":[2.27,0,0],"label":"\\mathbf{u} (fingers)","bold":false,"labelAt":0.6,"labelOffset":[0,-9],"labelAnchor":"middle"},{"to":[0,1.84,0],"label":"v","labelAt":1,"labelOffset":[8,12]},{"to":[0,0,3],"label":"\\mathbf{u} × \\mathbf{v} (thumb)","bold":false,"labelAt":1,"labelOffset":[0,-9],"labelAnchor":"middle"}],"circles":[{"at":[0,0,0],"u":[2.93,0,0],"v":[-3.4545,4.5286,0],"from":0,"to":40.3,"arrows":"end"}],"points":[{"at":[0,0,0]}]}
{{< /apfigure >}}

*The direction of $\mathbf{u}\times\mathbf{v}$ is determined by the right-hand rule.*

Notice what this means for the direction of $\mathbf{v}\times\mathbf{u}.$ If we apply the right-hand rule to $\mathbf{v}\times\mathbf{u},$ we start with our fingers pointed in the direction of $\mathbf{v},$ then curl our fingers toward the vector $\mathbf{u}.$ In this case, the thumb points in the opposite direction of $\mathbf{u}\times\mathbf{v}.$ (Try it!)

### Example: Anticommutativity of the Cross Product

Let $\mathbf{u}=\langle0,2,1\rangle$ and $\mathbf{v}=\langle3,-1,0\rangle.$ Calculate $\mathbf{u}\times\mathbf{v}$ and $\mathbf{v}\times\mathbf{u}$ and graph them.

{{< apfigure kind="space" >}}
{"ariaLabel":"Two vectors from the origin on coordinate axes with unit ticks. The vector u = ⟨0, 2, 1⟩ points right, the diagonal of a dashed rectangle in the yz-plane. The vector v = ⟨3, −1, 0⟩ points left, the diagonal of a dashed parallelogram in the xy-plane.","unit":28,"projection":{"x":[209.8,1.153],"y":[-31.3,1.17],"z":[90,1]},"axes":{"x":{"from":-6.6,"to":6.7,"tickStep":1,"tickAlong":"z"},"y":{"from":-6.6,"to":6.6,"tickStep":1,"tickAlong":"z"},"z":{"from":-6.6,"to":6.6,"tickStep":1,"labelOffset":[-11,8]}},"segments":[{"from":[0,2,0],"to":[0,2,1],"dashed":true,"width":"thin"},{"from":[0,2,1],"to":[0,0,1],"dashed":true,"width":"thin"},{"from":[3,0,0],"to":[3,-1,0],"dashed":true,"width":"thin"},{"from":[3,-1,0],"to":[0,-1,0],"dashed":true,"width":"thin"}],"vectors":[{"to":[0,2,1],"label":"\\mathbf{u} = ⟨0, 2, 1⟩","bold":false,"labelAt":1,"labelOffset":[7,3]},{"to":[3,-1,0],"label":"\\mathbf{v} = ⟨3, −1, 0⟩","bold":false,"labelAt":1,"labelOffset":[-6,4]}]}
{{< /apfigure >}}

*Are the cross products $\mathbf{u}\times\mathbf{v}$ and $\mathbf{v}\times\mathbf{u}$ in the same direction?*

**Solution**

We have

$$
\begin{aligned}\mathbf{u}\times\mathbf{v}&=\langle(0+1),-(0-3),(0-6)\rangle=\langle1,3,-6\rangle\\[4pt]\mathbf{v}\times\mathbf{u}&=\langle(-1-0),-(3-0),(6-0)\rangle=\langle-1,-3,6\rangle.\end{aligned}
$$

We see that, in this case, $\mathbf{u}\times\mathbf{v}=-(\mathbf{v}\times\mathbf{u})$ (see the figure below). We prove this in general later in this section.

{{< apfigure kind="space" >}}
{"ariaLabel":"Four vectors from the origin on coordinate axes with unit ticks: u = ⟨0, 2, 1⟩ pointing right, v = ⟨3, −1, 0⟩ pointing left, v × u = ⟨−1, −3, 6⟩ pointing up, and u × v = ⟨1, 3, −6⟩ pointing down in the opposite direction. Each cross product is the diagonal of a dashed box with edges 1, 3, and 6.","unit":28,"projection":{"x":[209.8,1.153],"y":[-31.3,1.17],"z":[90,1]},"axes":{"x":{"from":-6.6,"to":6.7,"tickStep":1,"tickAlong":"z"},"y":{"from":-6.6,"to":6.6,"tickStep":1,"tickAlong":"z"},"z":{"from":-6.6,"to":6.6,"tickStep":1,"labelOffset":[-11,8]}},"boxes":[{"at":[0,0,0],"u":[-1,0,0],"v":[0,-3,0],"w":[0,0,6],"dashed":true,"omit":["*00","0*0","00*"]},{"at":[0,0,0],"u":[1,0,0],"v":[0,3,0],"w":[0,0,-6],"dashed":true,"omit":["*00","0*0","00*"]}],"vectors":[{"to":[0,2,1],"label":"\\mathbf{u} = ⟨0, 2, 1⟩","bold":false,"labelAt":1,"labelOffset":[7,3]},{"to":[3,-1,0],"label":"\\mathbf{v} = ⟨3, −1, 0⟩","bold":false,"labelAt":1,"labelOffset":[-6,4]},{"to":[-1,-3,6],"label":"\\mathbf{v} × \\mathbf{u} = ⟨−1, −3, 6⟩","bold":false,"labelAt":1,"labelOffset":[0,-9],"labelAnchor":"middle"},{"to":[1,3,-6],"label":"\\mathbf{u} × \\mathbf{v} = ⟨1, 3, −6⟩","bold":false,"labelAt":1,"labelOffset":[0,18],"labelAnchor":"middle"}]}
{{< /apfigure >}}

*The cross products $\mathbf{u}\times\mathbf{v}$ and $\mathbf{v}\times\mathbf{u}$ are both orthogonal to $\mathbf{u}$ and $\mathbf{v},$ but in opposite directions.*

{{< multiplechoice
  question="Suppose vectors $\mathbf{u}$ and $\mathbf{v}$ lie in the $xy$-plane (the $z$-component of each vector is zero). Now suppose the $x$- and $y$-components of $\mathbf{u}$ and the $y$-component of $\mathbf{v}$ are all positive, whereas the $x$-component of $\mathbf{v}$ is negative. Assuming the coordinate axes are oriented in the usual positions, in which direction does $\mathbf{u}\times\mathbf{v}$ point?"
  answer="the positive $z$-direction"
  hint="Remember the right-hand rule."
>}}
the positive $z$-direction
the negative $z$-direction
{{< /multiplechoice >}}

The cross products of the standard unit vectors $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}$ can be useful for simplifying some calculations, so let’s consider these cross products. A straightforward application of the definition shows that

$$\mathbf{i}\times\mathbf{i}=\mathbf{j}\times\mathbf{j}=\mathbf{k}\times\mathbf{k}=\mathbf{0}.$$

(The cross product of two vectors is a vector, so each of these products results in the zero vector, not the scalar $0.$) It’s up to you to verify the calculations on your own.

Furthermore, because the cross product of two vectors is orthogonal to each of these vectors, we know that the cross product of $\mathbf{i}$ and $\mathbf{j}$ is parallel to $\mathbf{k}.$ Similarly, the vector product of $\mathbf{i}$ and $\mathbf{k}$ is parallel to $\mathbf{j},$ and the vector product of $\mathbf{j}$ and $\mathbf{k}$ is parallel to $\mathbf{i}.$ We can use the right-hand rule to determine the direction of each product. Then we have

$$
\begin{aligned}\mathbf{i}\times\mathbf{j}&=\mathbf{k}&\qquad\mathbf{j}\times\mathbf{i}&=-\mathbf{k}\\[4pt]\mathbf{j}\times\mathbf{k}&=\mathbf{i}&\qquad\mathbf{k}\times\mathbf{j}&=-\mathbf{i}\\[4pt]\mathbf{k}\times\mathbf{i}&=\mathbf{j}&\qquad\mathbf{i}\times\mathbf{k}&=-\mathbf{j}.\end{aligned}
$$

These formulas come in handy later.

### Example: Cross Product of Standard Unit Vectors

Find $\mathbf{i}\times(\mathbf{j}\times\mathbf{k}).$

**Solution**

We know that $\mathbf{j}\times\mathbf{k}=\mathbf{i}.$ Therefore, $\mathbf{i}\times(\mathbf{j}\times\mathbf{k})=\mathbf{i}\times\mathbf{i}=\mathbf{0}.$

{{< fillin
  question="Find $(\mathbf{i}\times\mathbf{j})\times(\mathbf{k}\times\mathbf{i}).$"
  answer="\langle-1,0,0\rangle"
  answerForm="decimal"
  answerDisplay="$-\mathbf{i}$"
  hint="Remember the right-hand rule."
>}}

As we have seen, the dot product is often called the *scalar product* because it results in a scalar. The cross product results in a vector, so it is sometimes called the **vector product**. These operations are both versions of vector multiplication, but they have very different properties and applications. Let’s explore some properties of the cross product. We prove only a few of them. Proofs of the other properties are left as exercises.

{{< callout type="info" >}}
**Properties of the Cross Product**

Let $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ be vectors in space, and let $c$ be a scalar.

$$
\begin{array}{lrcll}\text{i.}&\mathbf{u}\times\mathbf{v}&=&-(\mathbf{v}\times\mathbf{u})&\text{Anticommutative property}\\[4pt]\text{ii.}&\mathbf{u}\times(\mathbf{v}+\mathbf{w})&=&\mathbf{u}\times\mathbf{v}+\mathbf{u}\times\mathbf{w}&\text{Distributive property}\\[4pt]\text{iii.}&c(\mathbf{u}\times\mathbf{v})&=&(c\mathbf{u})\times\mathbf{v}=\mathbf{u}\times(c\mathbf{v})&\text{Multiplication by a constant}\\[4pt]\text{iv.}&\mathbf{u}\times\mathbf{0}&=&\mathbf{0}\times\mathbf{u}=\mathbf{0}&\text{Product with the zero vector}\\[4pt]\text{v.}&\mathbf{v}\times\mathbf{v}&=&\mathbf{0}&\text{Cross product with itself}\\[4pt]\text{vi.}&\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=&(\mathbf{u}\times\mathbf{v})\cdot\mathbf{w}&\text{Scalar triple product}\end{array}
$$
{{< /callout >}}

**Proof**

For property i., we want to show $\mathbf{u}\times\mathbf{v}=-(\mathbf{v}\times\mathbf{u}).$ We have

$$
\begin{aligned}\mathbf{u}\times\mathbf{v}&=\langle u_1,u_2,u_3\rangle\times\langle v_1,v_2,v_3\rangle\\[4pt]&=\langle u_2v_3-u_3v_2,-u_1v_3+u_3v_1,u_1v_2-u_2v_1\rangle\\[4pt]&=-\langle u_3v_2-u_2v_3,-u_3v_1+u_1v_3,u_2v_1-u_1v_2\rangle\\[4pt]&=-\langle v_1,v_2,v_3\rangle\times\langle u_1,u_2,u_3\rangle\\[4pt]&=-(\mathbf{v}\times\mathbf{u}).\end{aligned}
$$

Unlike most operations we’ve seen, the cross product is not commutative. This makes sense if we think about the right-hand rule.

For property iv., this follows directly from the definition of the cross product. We have

$$
\begin{aligned}\mathbf{u}\times\mathbf{0}&=\langle u_2(0)-u_3(0),-(u_1(0)-u_3(0)),u_1(0)-u_2(0)\rangle\\[4pt]&=\langle0,0,0\rangle=\mathbf{0}.\end{aligned}
$$

*Source note:* The source prints the second component as $-(u_2(0)-u_3(0)).$ The definition builds that component from $u_1$ and $u_3,$ as written here.

Then, by property i., $\mathbf{0}\times\mathbf{u}=\mathbf{0}$ as well. Remember that the dot product of a vector and the zero vector is the *scalar* $0,$ whereas the cross product of a vector with the zero vector is the *vector* $\mathbf{0}.$

Property vi. looks like the associative property, but note the change in operations:

$$
\begin{aligned}\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=\mathbf{u}\cdot\langle v_2w_3-v_3w_2,-v_1w_3+v_3w_1,v_1w_2-v_2w_1\rangle\\[4pt]&=u_1(v_2w_3-v_3w_2)+u_2(-v_1w_3+v_3w_1)+u_3(v_1w_2-v_2w_1)\\[4pt]&=u_1v_2w_3-u_1v_3w_2-u_2v_1w_3+u_2v_3w_1+u_3v_1w_2-u_3v_2w_1\\[4pt]&=(u_2v_3-u_3v_2)w_1+(u_3v_1-u_1v_3)w_2+(u_1v_2-u_2v_1)w_3\\[4pt]&=\langle u_2v_3-u_3v_2,u_3v_1-u_1v_3,u_1v_2-u_2v_1\rangle\cdot\langle w_1,w_2,w_3\rangle\\[4pt]&=(\mathbf{u}\times\mathbf{v})\cdot\mathbf{w}.\end{aligned}
$$

□

### Example: Using the Properties of the Cross Product

Use the cross product properties to calculate $(2\mathbf{i}\times3\mathbf{j})\times\mathbf{j}.$

**Solution**

$$
\begin{aligned}(2\mathbf{i}\times3\mathbf{j})\times\mathbf{j}&=2(\mathbf{i}\times3\mathbf{j})\times\mathbf{j}\\[4pt]&=2(3)(\mathbf{i}\times\mathbf{j})\times\mathbf{j}\\[4pt]&=(6\mathbf{k})\times\mathbf{j}\\[4pt]&=6(\mathbf{k}\times\mathbf{j})\\[4pt]&=6(-\mathbf{i})=-6\mathbf{i}.\end{aligned}
$$

{{< fillin
  question="Use the properties of the cross product to calculate $(\mathbf{i}\times\mathbf{k})\times(\mathbf{k}\times\mathbf{j}).$"
  answer="\langle0,0,-1\rangle"
  answerForm="decimal"
  answerDisplay="$-\mathbf{k}$"
  hint="$\mathbf{u}\times\mathbf{v}=-(\mathbf{v}\times\mathbf{u})$"
>}}

So far in this section, we have been concerned with the direction of the vector $\mathbf{u}\times\mathbf{v},$ but we have not discussed its magnitude. It turns out there is a simple expression for the magnitude of $\mathbf{u}\times\mathbf{v}$ involving the magnitudes of $\mathbf{u}$ and $\mathbf{v},$ and the sine of the angle between them.

{{< callout type="info" >}}
**Magnitude of the Cross Product**

Let $\mathbf{u}$ and $\mathbf{v}$ be vectors, and let $\theta$ be the angle between them. Then, $\lVert\mathbf{u}\times\mathbf{v}\rVert=\lVert\mathbf{u}\rVert\cdot\lVert\mathbf{v}\rVert\cdot\sin\theta.$
{{< /callout >}}

**Proof**

Let $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$ be vectors, and let $\theta$ denote the angle between them. Then

$$
\begin{aligned}\lVert\mathbf{u}\times\mathbf{v}\rVert^2&=(u_2v_3-u_3v_2)^2+(u_3v_1-u_1v_3)^2+(u_1v_2-u_2v_1)^2\\[4pt]&=u_2^2v_3^2-2u_2u_3v_2v_3+u_3^2v_2^2+u_3^2v_1^2-2u_1u_3v_1v_3+u_1^2v_3^2\\[4pt]&\quad+u_1^2v_2^2-2u_1u_2v_1v_2+u_2^2v_1^2\\[4pt]&=u_1^2v_1^2+u_1^2v_2^2+u_1^2v_3^2+u_2^2v_1^2+u_2^2v_2^2+u_2^2v_3^2+u_3^2v_1^2+u_3^2v_2^2+u_3^2v_3^2\\[4pt]&\quad-(u_1^2v_1^2+u_2^2v_2^2+u_3^2v_3^2+2u_1u_2v_1v_2+2u_1u_3v_1v_3+2u_2u_3v_2v_3)\\[4pt]&=(u_1^2+u_2^2+u_3^2)(v_1^2+v_2^2+v_3^2)-(u_1v_1+u_2v_2+u_3v_3)^2\\[4pt]&=\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2-(\mathbf{u}\cdot\mathbf{v})^2\\[4pt]&=\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2-\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2\cos^2\theta\\[4pt]&=\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2(1-\cos^2\theta)\\[4pt]&=\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2(\sin^2\theta).\end{aligned}
$$

Taking square roots and noting that $\sqrt{\sin^2\theta}=\sin\theta$ for $0\le\theta\le180^\circ,$ we have the desired result:

$$\lVert\mathbf{u}\times\mathbf{v}\rVert=\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\sin\theta.$$

□

This definition of the cross product allows us to visualize or interpret the product geometrically. It is clear, for example, that the cross product is defined only for vectors in three dimensions, not for vectors in two dimensions. In two dimensions, it is impossible to generate a vector simultaneously orthogonal to two nonparallel vectors.

### Example: Calculating the Cross Product

Use the theorem on the magnitude of the cross product to find the magnitude of the cross product of $\mathbf{u}=\langle0,4,0\rangle$ and $\mathbf{v}=\langle0,0,-3\rangle.$

**Solution**

We have

$$
\begin{aligned}\lVert\mathbf{u}\times\mathbf{v}\rVert&=\lVert\mathbf{u}\rVert\cdot\lVert\mathbf{v}\rVert\cdot\sin\theta\\[4pt]&=\sqrt{0^2+4^2+0^2}\cdot\sqrt{0^2+0^2+(-3)^2}\cdot\sin\tfrac{\pi}{2}\\[4pt]&=4(3)(1)=12.\end{aligned}
$$

{{< fillin
  question="Use the theorem on the magnitude of the cross product to find the magnitude of $\mathbf{u}\times\mathbf{v},$ where $\mathbf{u}=\langle-8,0,0\rangle$ and $\mathbf{v}=\langle0,2,0\rangle.$"
  answer="16"
  answerForm="decimal"
  answerDisplay="$16$"
  hint="Vectors $\mathbf{u}$ and $\mathbf{v}$ are orthogonal."
>}}

## Determinants and the Cross Product

Using the formula in the definition to find the cross product of two vectors is straightforward, and it presents the cross product in the useful component form. The formula, however, is complicated and difficult to remember. Fortunately, we have an alternative. We can calculate the cross product of two vectors using **determinant** notation.

A $2\times2$ determinant is defined by

$$\begin{vmatrix}a_1&a_2\\b_1&b_2\end{vmatrix}=a_1b_2-b_1a_2.$$

For example,

$$\begin{vmatrix}3&-2\\5&1\end{vmatrix}=3(1)-5(-2)=3+10=13.$$

A $3\times3$ determinant is defined in terms of $2\times2$ determinants as follows:

$$\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=a_1\begin{vmatrix}b_2&b_3\\c_2&c_3\end{vmatrix}-a_2\begin{vmatrix}b_1&b_3\\c_1&c_3\end{vmatrix}+a_3\begin{vmatrix}b_1&b_2\\c_1&c_2\end{vmatrix}.$$

This equation is referred to as the *expansion of the determinant along the first row*. Notice that the multipliers of each of the $2\times2$ determinants on the right side of this expression are the entries in the first row of the $3\times3$ determinant. Furthermore, each of the $2\times2$ determinants contains the entries from the $3\times3$ determinant that would remain if you crossed out the row and column containing the multiplier. Thus, for the first term on the right, $a_1$ is the multiplier, and the $2\times2$ determinant contains the entries that remain if you cross out the first row and first column of the $3\times3$ determinant. Similarly, for the second term, the multiplier is $a_2,$ and the $2\times2$ determinant contains the entries that remain if you cross out the first row and second column of the $3\times3$ determinant. Notice, however, that the coefficient of the second term is negative. The third term can be calculated in similar fashion.

### Example: Using Expansion Along the First Row to Compute a $3\times3$ Determinant

Evaluate the determinant $\begin{vmatrix}2&5&-1\\-1&1&3\\-2&3&4\end{vmatrix}.$

**Solution**

We have

$$
\begin{aligned}\begin{vmatrix}2&5&-1\\-1&1&3\\-2&3&4\end{vmatrix}&=2\begin{vmatrix}1&3\\3&4\end{vmatrix}-5\begin{vmatrix}-1&3\\-2&4\end{vmatrix}-1\begin{vmatrix}-1&1\\-2&3\end{vmatrix}\\[4pt]&=2(4-9)-5(-4+6)-1(-3+2)\\[4pt]&=2(-5)-5(2)-1(-1)=-10-10+1\\[4pt]&=-19.\end{aligned}
$$

{{< fillin
  question="Evaluate the determinant $\begin{vmatrix}1&-2&-1\\3&2&-3\\1&5&4\end{vmatrix}.$"
  answer="40"
  answerForm="decimal"
  answerDisplay="$40$"
  hint="Expand along the first row. Don’t forget the second term is negative!"
>}}

Technically, determinants are defined only in terms of arrays of real numbers. However, the determinant notation provides a useful mnemonic device for the cross product formula.

{{< callout type="info" >}}
**Rule: Cross Product Calculated by a Determinant**

Let $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$ be vectors. Then the cross product $\mathbf{u}\times\mathbf{v}$ is given by

$$\mathbf{u}\times\mathbf{v}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=\begin{vmatrix}u_2&u_3\\v_2&v_3\end{vmatrix}\mathbf{i}-\begin{vmatrix}u_1&u_3\\v_1&v_3\end{vmatrix}\mathbf{j}+\begin{vmatrix}u_1&u_2\\v_1&v_2\end{vmatrix}\mathbf{k}.$$
{{< /callout >}}

### Example: Using Determinant Notation to find $\mathbf{p}\times\mathbf{q}$

Let $\mathbf{p}=\langle-1,2,5\rangle$ and $\mathbf{q}=\langle4,0,-3\rangle.$ Find $\mathbf{p}\times\mathbf{q}.$

**Solution**

We set up our determinant by putting the standard unit vectors across the first row, the components of $\mathbf{p}$ in the second row, and the components of $\mathbf{q}$ in the third row. Then, we have

$$
\begin{aligned}\mathbf{p}\times\mathbf{q}&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-1&2&5\\4&0&-3\end{vmatrix}=\begin{vmatrix}2&5\\0&-3\end{vmatrix}\mathbf{i}-\begin{vmatrix}-1&5\\4&-3\end{vmatrix}\mathbf{j}+\begin{vmatrix}-1&2\\4&0\end{vmatrix}\mathbf{k}\\[4pt]&=(-6-0)\mathbf{i}-(3-20)\mathbf{j}+(0-8)\mathbf{k}\\[4pt]&=-6\mathbf{i}+17\mathbf{j}-8\mathbf{k}.\end{aligned}
$$

*Source note:* The source names the vectors in the second and third rows $\mathbf{u}$ and $\mathbf{v}.$ The vectors of this example are $\mathbf{p}$ and $\mathbf{q}.$

Notice that this answer confirms the calculation of the cross product in the first example of this section.

{{< fillin
  question="Use determinant notation to find $\mathbf{a}\times\mathbf{b},$ where $\mathbf{a}=\langle8,2,3\rangle$ and $\mathbf{b}=\langle-1,0,4\rangle.$"
  answer="\langle8,-35,2\rangle"
  answerForm="decimal"
  answerDisplay="$8\mathbf{i}-35\mathbf{j}+2\mathbf{k}$"
  hint="Calculate the determinant $\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\8&2&3\\-1&0&4\end{vmatrix}.$"
>}}

## Using the Cross Product

The cross product is very useful for several types of calculations, including finding a vector orthogonal to two given vectors, computing areas of triangles and parallelograms, and even determining the volume of the three-dimensional geometric shape made of parallelograms known as a *parallelepiped*. The following examples illustrate these calculations.

### Example: Finding a Unit Vector Orthogonal to Two Given Vectors

Let $\mathbf{a}=\langle5,2,-1\rangle$ and $\mathbf{b}=\langle0,-1,4\rangle.$ Find a unit vector orthogonal to both $\mathbf{a}$ and $\mathbf{b}.$

**Solution**

The cross product $\mathbf{a}\times\mathbf{b}$ is orthogonal to both vectors $\mathbf{a}$ and $\mathbf{b}.$ We can calculate it with a determinant:

$$
\begin{aligned}\mathbf{a}\times\mathbf{b}&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\5&2&-1\\0&-1&4\end{vmatrix}=\begin{vmatrix}2&-1\\-1&4\end{vmatrix}\mathbf{i}-\begin{vmatrix}5&-1\\0&4\end{vmatrix}\mathbf{j}+\begin{vmatrix}5&2\\0&-1\end{vmatrix}\mathbf{k}\\[4pt]&=(8-1)\mathbf{i}-(20-0)\mathbf{j}+(-5-0)\mathbf{k}\\[4pt]&=7\mathbf{i}-20\mathbf{j}-5\mathbf{k}.\end{aligned}
$$

Normalize this vector to find a unit vector in the same direction:

$$\lVert\mathbf{a}\times\mathbf{b}\rVert=\sqrt{(7)^2+(-20)^2+(-5)^2}=\sqrt{474}.$$

Thus, $\left\langle\tfrac{7}{\sqrt{474}},\tfrac{-20}{\sqrt{474}},\tfrac{-5}{\sqrt{474}}\right\rangle$ is a unit vector orthogonal to $\mathbf{a}$ and $\mathbf{b}.$

{{< fillin
  question="Find a unit vector orthogonal to both $\mathbf{a}$ and $\mathbf{b},$ where $\mathbf{a}=\langle4,0,3\rangle$ and $\mathbf{b}=\langle1,1,4\rangle.$ Enter exact components."
  answer="\langle\frac{-3}{\sqrt{194}},\frac{-13}{\sqrt{194}},\frac{4}{\sqrt{194}}\rangle"
  accept="\langle\frac{3}{\sqrt{194}},\frac{13}{\sqrt{194}},\frac{-4}{\sqrt{194}}\rangle"
  answerForm="exact"
  answerDisplay="$\left\langle\tfrac{-3}{\sqrt{194}},\tfrac{-13}{\sqrt{194}},\tfrac{4}{\sqrt{194}}\right\rangle$"
  hint="Normalize the cross product."
>}}

To use the cross product for calculating areas, we state and prove the following theorem.

{{< callout type="info" >}}
**Area of a Parallelogram**

If we locate vectors $\mathbf{u}$ and $\mathbf{v}$ such that they form adjacent sides of a parallelogram, then the area of the parallelogram is given by $\lVert\mathbf{u}\times\mathbf{v}\rVert$ (see the figure below).
{{< /callout >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A parallelogram with the vectors u, along the base, and v, along the left side, drawn from the same corner with the angle θ between them. A dashed height labeled ‖v‖ sin θ drops from the tip of v to meet u at a right angle.","unit":45,"segments":[{"from":[0,0],"to":[7.26,1.52],"arrow":true},{"from":[0,0],"to":[1.22,3.6],"arrow":true},{"from":[1.22,3.6],"to":[8.48,5.12]},{"from":[8.48,5.12],"to":[7.26,1.52]},{"from":[1.22,3.6],"to":[1.891,0.396],"dashed":true}],"rightAngles":[{"at":[1.891,0.396],"dirs":[[1,0.2094],[-0.2094,1]]}],"texts":[{"at":[0.4,0.38],"text":"θ","italic":true},{"at":[0.36,1.8],"text":"v","bold":true,"anchor":"end"},{"at":[3.8,0.3],"text":"u","bold":true},{"at":[1.72,1.9],"text":"‖\\mathbf{v}‖ sin θ","italic":true}]}
{{< /apfigure >}}

*The parallelogram with adjacent sides $\mathbf{u}$ and $\mathbf{v}$ has base $\lVert\mathbf{u}\rVert$ and height $\lVert\mathbf{v}\rVert\sin\theta.$*

**Proof**

We show that the magnitude of the cross product is equal to the base times height of the parallelogram.

$$
\begin{aligned}\text{Area of a parallelogram}&=\text{base}\times\text{height}\\[4pt]&=\lVert\mathbf{u}\rVert(\lVert\mathbf{v}\rVert\sin\theta)\\[4pt]&=\lVert\mathbf{u}\times\mathbf{v}\rVert\end{aligned}
$$

□

### Example: Finding the Area of a Triangle

Let $P=(1,0,0),$ $Q=(0,1,0),$ and $R=(0,0,1)$ be the vertices of a triangle (see the figure below). Find its area.

{{< apfigure kind="space" >}}
{"ariaLabel":"A triangle on coordinate axes with unit ticks. Its vertices are one unit out on each positive axis: P = (1, 0, 0), Q = (0, 1, 0), and R = (0, 0, 1).","unit":54,"projection":{"x":[209.8,1.153],"y":[-31.3,1.17],"z":[90,1]},"axes":{"x":{"from":-3.3,"to":3.35,"tickStep":1,"tickAlong":"z"},"y":{"from":-3.3,"to":3.3,"tickStep":1,"tickAlong":"z"},"z":{"from":-3.3,"to":3.3,"tickStep":1,"labelOffset":[-11,8]}},"polygons":[{"points":[[1,0,0],[0,1,0],[0,0,1]],"fill":false}],"points":[{"at":[1,0,0],"label":"P = (1, 0, 0)","italic":true,"labelOffset":[-8,-3]},{"at":[0,1,0],"label":"Q = (0, 1, 0)","italic":true,"labelOffset":[8,-3]},{"at":[0,0,1],"label":"R = (0, 0, 1)","italic":true,"labelOffset":[8,-6]}]}
{{< /apfigure >}}

*Finding the area of a triangle by using the cross product.*

**Solution**

We have $\overrightarrow{PQ}=\langle0-1,1-0,0-0\rangle=\langle-1,1,0\rangle$ and $\overrightarrow{PR}=\langle0-1,0-0,1-0\rangle=\langle-1,0,1\rangle.$ The area of the parallelogram with adjacent sides $\overrightarrow{PQ}$ and $\overrightarrow{PR}$ is given by $\lVert\overrightarrow{PQ}\times\overrightarrow{PR}\rVert$:

$$
\begin{aligned}\overrightarrow{PQ}\times\overrightarrow{PR}&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-1&1&0\\-1&0&1\end{vmatrix}=(1-0)\mathbf{i}-(-1-0)\mathbf{j}+(0-(-1))\mathbf{k}=\mathbf{i}+\mathbf{j}+\mathbf{k}\\[4pt]\lVert\overrightarrow{PQ}\times\overrightarrow{PR}\rVert&=\lVert\langle1,1,1\rangle\rVert=\sqrt{1^2+1^2+1^2}=\sqrt3.\end{aligned}
$$

The area of $\Delta PQR$ is half the area of the parallelogram, or $\sqrt3/2.$

{{< fillin
  question="Find the area of the parallelogram $PQRS$ with vertices $P(1,1,0),$ $Q(7,1,0),$ $R(9,4,2),$ and $S(3,4,2).$ Enter the exact value."
  answer="6\sqrt{13}"
  answerForm="simplified-radical"
  answerDisplay="$6\sqrt{13}$"
  hint="Sketch the parallelogram and identify two vectors that form adjacent sides of the parallelogram."
>}}

## The Triple Scalar Product

Because the cross product of two vectors is a vector, it is possible to combine the dot product and the cross product. The dot product of a vector with the cross product of two other vectors is called the triple scalar product because the result is a scalar.

{{< callout type="info" >}}
**Definition.** The **triple scalar product** of vectors $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ is $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}).$
{{< /callout >}}

{{< callout type="info" >}}
**Calculating a Triple Scalar Product**

The triple scalar product of vectors $\mathbf{u}=u_1\mathbf{i}+u_2\mathbf{j}+u_3\mathbf{k},$ $\mathbf{v}=v_1\mathbf{i}+v_2\mathbf{j}+v_3\mathbf{k},$ and $\mathbf{w}=w_1\mathbf{i}+w_2\mathbf{j}+w_3\mathbf{k}$ is the determinant of the $3\times3$ matrix formed by the components of the vectors:

$$\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}.$$
{{< /callout >}}

**Proof**

The calculation is straightforward.

$$
\begin{aligned}\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=\langle u_1,u_2,u_3\rangle\cdot\langle v_2w_3-v_3w_2,-v_1w_3+v_3w_1,v_1w_2-v_2w_1\rangle\\[4pt]&=u_1(v_2w_3-v_3w_2)+u_2(-v_1w_3+v_3w_1)+u_3(v_1w_2-v_2w_1)\\[4pt]&=u_1(v_2w_3-v_3w_2)-u_2(v_1w_3-v_3w_1)+u_3(v_1w_2-v_2w_1)\\[4pt]&=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}\end{aligned}
$$

□

### Example: Calculating the Triple Scalar Product

Let $\mathbf{u}=\langle1,3,5\rangle,$ $\mathbf{v}=\langle2,-1,0\rangle$ and $\mathbf{w}=\langle-3,0,-1\rangle.$ Calculate the triple scalar product $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}).$

**Solution**

Apply the theorem on calculating a triple scalar product directly:

$$
\begin{aligned}\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=\begin{vmatrix}1&3&5\\2&-1&0\\-3&0&-1\end{vmatrix}\\[4pt]&=1\begin{vmatrix}-1&0\\0&-1\end{vmatrix}-3\begin{vmatrix}2&0\\-3&-1\end{vmatrix}+5\begin{vmatrix}2&-1\\-3&0\end{vmatrix}\\[4pt]&=(1-0)-3(-2-0)+5(0-3)\\[4pt]&=1+6-15=-8.\end{aligned}
$$

{{< fillin
  question="Calculate the triple scalar product $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}),$ where $\mathbf{a}=\langle2,-4,1\rangle,$ $\mathbf{b}=\langle0,3,-1\rangle,$ and $\mathbf{c}=\langle5,-3,3\rangle.$"
  answer="17"
  answerForm="decimal"
  answerDisplay="$17$"
  hint="Place the vectors as the rows of a $3\times3$ matrix, then calculate the determinant."
>}}

When we create a matrix from three vectors, we must be careful about the order in which we list the vectors. If we list them in a matrix in one order and then rearrange the rows, the absolute value of the determinant remains unchanged. However, each time two rows switch places, the determinant changes sign:

$$
\begin{aligned}\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}&=d&\qquad\begin{vmatrix}b_1&b_2&b_3\\a_1&a_2&a_3\\c_1&c_2&c_3\end{vmatrix}&=-d\\[14pt]\begin{vmatrix}b_1&b_2&b_3\\c_1&c_2&c_3\\a_1&a_2&a_3\end{vmatrix}&=d&\qquad\begin{vmatrix}c_1&c_2&c_3\\b_1&b_2&b_3\\a_1&a_2&a_3\end{vmatrix}&=-d.\end{aligned}
$$

Verifying this fact is straightforward, but rather messy. Let’s take a look at this with an example:

$$
\begin{aligned}\begin{vmatrix}1&2&1\\-2&0&3\\4&1&-1\end{vmatrix}&=\begin{vmatrix}0&3\\1&-1\end{vmatrix}-2\begin{vmatrix}-2&3\\4&-1\end{vmatrix}+\begin{vmatrix}-2&0\\4&1\end{vmatrix}\\[4pt]&=(0-3)-2(2-12)+(-2-0)=-3+20-2=15.\end{aligned}
$$

Switching the top two rows we have

$$\begin{vmatrix}-2&0&3\\1&2&1\\4&1&-1\end{vmatrix}=-2\begin{vmatrix}2&1\\1&-1\end{vmatrix}+3\begin{vmatrix}1&2\\4&1\end{vmatrix}=-2(-2-1)+3(1-8)=6-21=-15.$$

Rearranging vectors in the triple products is equivalent to reordering the rows in the matrix of the determinant. Let $\mathbf{u}=u_1\mathbf{i}+u_2\mathbf{j}+u_3\mathbf{k},$ $\mathbf{v}=v_1\mathbf{i}+v_2\mathbf{j}+v_3\mathbf{k},$ and $\mathbf{w}=w_1\mathbf{i}+w_2\mathbf{j}+w_3\mathbf{k}.$ Applying the theorem on calculating a triple scalar product, we have

$$\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}\quad\text{and}\quad\mathbf{u}\cdot(\mathbf{w}\times\mathbf{v})=\begin{vmatrix}u_1&u_2&u_3\\w_1&w_2&w_3\\v_1&v_2&v_3\end{vmatrix}.$$

We can obtain the determinant for calculating $\mathbf{u}\cdot(\mathbf{w}\times\mathbf{v})$ by switching the bottom two rows of $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}).$ Therefore, $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})=-\mathbf{u}\cdot(\mathbf{w}\times\mathbf{v}).$

Following this reasoning and exploring the different ways we can interchange variables in the triple scalar product lead to the following identities:

$$
\begin{aligned}\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=-\mathbf{u}\cdot(\mathbf{w}\times\mathbf{v})\\[4pt]\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=\mathbf{v}\cdot(\mathbf{w}\times\mathbf{u})=\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v}).\end{aligned}
$$

Let $\mathbf{u}$ and $\mathbf{v}$ be two vectors in standard position. If $\mathbf{u}$ and $\mathbf{v}$ are not scalar multiples of each other, then these vectors form adjacent sides of a parallelogram. We saw in the theorem on the area of a parallelogram that the area of this parallelogram is $\lVert\mathbf{u}\times\mathbf{v}\rVert.$ Now suppose we add a third vector $\mathbf{w}$ that does not lie in the same plane as $\mathbf{u}$ and $\mathbf{v}$ but still shares the same initial point. Then these vectors form three edges of a **parallelepiped**, a three-dimensional prism with six faces that are each parallelograms, as shown in the figure below. The volume of this prism is the product of the figure’s height and the area of its base. The triple scalar product of $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ provides a simple method for calculating the volume of the parallelepiped defined by these vectors.

{{< callout type="info" >}}
**Volume of a Parallelepiped**

The volume of a parallelepiped with adjacent edges given by the vectors $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ is the absolute value of the triple scalar product:

$$V=|\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})|.$$

See the figure below.
{{< /callout >}}

Note that, as the name indicates, the triple scalar product produces a scalar. The volume formula just presented uses the absolute value of a scalar quantity.

{{< apfigure kind="space" >}}
{"ariaLabel":"A parallelepiped whose edges from one corner are the vectors u, v, and w, with v and w along the base and u rising. From the same corner a vertical vector labeled proj of u onto v × w rises to the height of the top face.","unit":38,"boxes":[{"u":[0,1.33,3.77],"v":[0,6.33,0],"w":[-3,2.37,0.97],"dashed":"hidden","omit":["*00","0*0","00*"]}],"vectors":[{"to":[0,1.33,3.77],"label":"u","labelAt":1,"labelOffset":[-10,6]},{"to":[0,6.33,0],"label":"v","labelAt":1,"labelOffset":[0,18]},{"to":[-3,2.37,0.97],"label":"w","labelAt":1,"labelOffset":[4,15]},{"to":[0,0,3.77]}],"texts":[{"at":[0,0,1.88],"text":"u","dx":-8,"dy":4,"anchor":"end","bold":true},{"at":[0,0,1.88],"text":"v×w","dx":-17,"dy":9,"anchor":"end","bold":true,"fontSize":9},{"at":[0,0,1.88],"text":"proj","dx":-38,"dy":4,"anchor":"end"}]}
{{< /apfigure >}}

*The height of the parallelepiped is given by $\lVert\operatorname{proj}_{\mathbf{v}\times\mathbf{w}}\mathbf{u}\rVert.$*

**Proof**

The area of the base of the parallelepiped is given by $\lVert\mathbf{v}\times\mathbf{w}\rVert.$ The height of the figure is given by $\lVert\operatorname{proj}_{\mathbf{v}\times\mathbf{w}}\mathbf{u}\rVert.$ The volume of the parallelepiped is the product of the height and the area of the base, so we have

$$
\begin{aligned}V&=\lVert\operatorname{proj}_{\mathbf{v}\times\mathbf{w}}\mathbf{u}\rVert\lVert\mathbf{v}\times\mathbf{w}\rVert\\[4pt]&=\left|\tfrac{\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})}{\lVert\mathbf{v}\times\mathbf{w}\rVert}\right|\lVert\mathbf{v}\times\mathbf{w}\rVert\\[4pt]&=|\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})|.\end{aligned}
$$

□

### Example: Calculating the Volume of a Parallelepiped

Let $\mathbf{u}=\langle-1,-2,1\rangle,$ $\mathbf{v}=\langle4,3,2\rangle,$ and $\mathbf{w}=\langle0,-5,-2\rangle.$ Find the volume of the parallelepiped with adjacent edges $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"Three vectors from the origin on coordinate axes with unit ticks: u = ⟨−1, −2, 1⟩, v = ⟨4, 3, 2⟩, and w = ⟨0, −5, −2⟩. They are adjacent edges of a parallelepiped whose other nine edges are dashed. Thin dashed lines run from the axes to the tips of the three vectors.","unit":33,"projection":{"x":[213.2,1.018],"y":[-28.9,1.022],"z":[90,1]},"axes":{"x":{"from":-6.6,"to":5.7,"tickStep":1,"tickAlong":"z"},"y":{"from":-6.6,"to":6.6,"tickStep":1,"tickAlong":"z"},"z":{"from":-7,"to":7,"tickStep":1,"labelOffset":[-11,8]}},"boxes":[{"at":[0,0,0],"u":[-1,-2,1],"v":[4,3,2],"w":[0,-5,-2],"dashed":true,"omit":["*00","0*0","00*"]}],"guides":[{"at":[-1,-2,1]},{"at":[4,3,2]}],"segments":[{"from":[0,-5,-2],"to":[0,-5,0],"dashed":true,"width":"thin"},{"from":[0,-3.003,2.173],"to":[0,-2.332,-0.924],"width":"thin"},{"from":[0,2.3,4.394],"to":[0,-0.415,0.938],"width":"thin"},{"from":[0,2.141,-1.799],"to":[0,-0.415,-1.262],"width":"thin"}],"vectors":[{"to":[-1,-2,1]},{"to":[4,3,2]},{"to":[0,-5,-2]}],"texts":[{"at":[0,-3.003,2.173],"text":"\\mathbf{w} = ⟨0, −5, −2⟩","dx":0,"dy":-5,"anchor":"middle"},{"at":[0,2.3,4.394],"text":"\\mathbf{u} = ⟨−1, −2, 1⟩","dx":6,"dy":-4,"anchor":"middle"},{"at":[0,2.141,-1.799],"text":"\\mathbf{v} = ⟨4, 3, 2⟩","dx":8,"dy":15,"anchor":"middle"}]}
{{< /apfigure >}}

**Solution**

We have

$$
\begin{aligned}\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=\begin{vmatrix}-1&-2&1\\4&3&2\\0&-5&-2\end{vmatrix}=(-1)\begin{vmatrix}3&2\\-5&-2\end{vmatrix}+2\begin{vmatrix}4&2\\0&-2\end{vmatrix}+\begin{vmatrix}4&3\\0&-5\end{vmatrix}\\[4pt]&=(-1)(-6+10)+2(-8-0)+(-20-0)\\[4pt]&=-4-16-20\\[4pt]&=-40.\end{aligned}
$$

Thus, the volume of the parallelepiped is $\lvert-40\rvert=40$ units³.

{{< fillin
  question="Find the volume of the parallelepiped formed by the vectors $\mathbf{a}=3\mathbf{i}+4\mathbf{j}-\mathbf{k},$ $\mathbf{b}=2\mathbf{i}-\mathbf{j}-\mathbf{k},$ and $\mathbf{c}=3\mathbf{j}+\mathbf{k}.$"
  answer="8"
  answerForm="decimal"
  answerDisplay="$8$ units³"
  hint="Calculate the triple scalar product by finding a determinant."
>}}

## Applications of the Cross Product

The cross product appears in many practical applications in mathematics, physics, and engineering. Let’s examine some of these applications here, including the idea of torque, with which we began this section. Other applications show up in later chapters, particularly in our study of vector fields such as gravitational and electromagnetic fields ([Vector Calculus](/math/calculus-volume-3/06-vector-calculus/)).

### Example: Using the Triple Scalar Product

Use the triple scalar product to show that vectors $\mathbf{u}=\langle2,0,5\rangle,$ $\mathbf{v}=\langle2,2,4\rangle,$ and $\mathbf{w}=\langle1,-1,3\rangle$ are coplanar—that is, show that these vectors lie in the same plane.

**Solution**

Start by calculating the triple scalar product to find the volume of the parallelepiped defined by $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$:

$$
\begin{aligned}\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})&=\begin{vmatrix}2&0&5\\2&2&4\\1&-1&3\end{vmatrix}\\[4pt]&=[2(2)(3)+(0)(4)(1)+5(2)(-1)]-[5(2)(1)+(2)(4)(-1)+(0)(2)(3)]\\[4pt]&=2-2\\[4pt]&=0.\end{aligned}
$$

The volume of the parallelepiped is $0$ units³, so one of the dimensions must be zero. Therefore, the three vectors all lie in the same plane.

{{< fillin
  question="Let $\mathbf{a}=\mathbf{i}+\mathbf{j}-\mathbf{k},$ $\mathbf{b}=\mathbf{i}-\mathbf{j}+\mathbf{k},$ and $\mathbf{c}=\mathbf{i}+\mathbf{j}+\mathbf{k}.$ Calculate the triple scalar product $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}).$"
  answer="-4"
  answerForm="decimal"
  answerDisplay="$-4$"
  hint="Place the components of the vectors in the rows of a determinant, in order."
>}}

{{< multiplechoice
  question="Are the vectors $\mathbf{a}=\mathbf{i}+\mathbf{j}-\mathbf{k},$ $\mathbf{b}=\mathbf{i}-\mathbf{j}+\mathbf{k},$ and $\mathbf{c}=\mathbf{i}+\mathbf{j}+\mathbf{k}$ coplanar?"
  answer="not coplanar"
  hint="Calculate the triple scalar product."
>}}
coplanar
not coplanar
{{< /multiplechoice >}}

### Example: Finding an Orthogonal Vector

Only a single plane can pass through any set of three noncolinear points. Find a vector orthogonal to the plane containing points $P=(9,-3,-2),$ $Q=(1,3,0),$ and $R=(-2,5,0).$

**Solution**

The plane must contain vectors $\overrightarrow{PQ}$ and $\overrightarrow{QR}$:

$$
\begin{aligned}\overrightarrow{PQ}&=\langle1-9,3-(-3),0-(-2)\rangle=\langle-8,6,2\rangle\\[4pt]\overrightarrow{QR}&=\langle-2-1,5-3,0-0\rangle=\langle-3,2,0\rangle.\end{aligned}
$$

The cross product $\overrightarrow{PQ}\times\overrightarrow{QR}$ produces a vector orthogonal to both $\overrightarrow{PQ}$ and $\overrightarrow{QR}.$ Therefore, the cross product is orthogonal to the plane that contains these two vectors:

$$
\begin{aligned}\overrightarrow{PQ}\times\overrightarrow{QR}&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-8&6&2\\-3&2&0\end{vmatrix}\\[4pt]&=0\mathbf{i}-6\mathbf{j}-16\mathbf{k}-(-18\mathbf{k}+4\mathbf{i}+0\mathbf{j})\\[4pt]&=-4\mathbf{i}-6\mathbf{j}+2\mathbf{k}.\end{aligned}
$$

The vector $-4\mathbf{i}-6\mathbf{j}+2\mathbf{k}$ is orthogonal to the plane containing points $P,$ $Q,$ and $R.$ Any parallel vector, like $\mathbf{i}+\tfrac32\mathbf{j}-\tfrac12\mathbf{k},$ is also orthogonal to the plane.

We have seen how to use the triple scalar product and how to find a vector orthogonal to a plane. Now we apply the cross product to real-world situations.

Sometimes a force causes an object to rotate. For example, turning a screwdriver or a wrench creates this kind of rotational effect, called torque.

{{< callout type="info" >}}
**Definition.** **Torque**, $\tau$ (the Greek letter *tau*), measures the tendency of a force to produce rotation about an axis of rotation. Let $\mathbf{r}$ be a vector with an initial point located on the axis of rotation and with a terminal point located at the point where the force is applied, and let vector $\mathbf{F}$ represent the force. Then torque is equal to the cross product of $\mathbf{r}$ and $\mathbf{F}$:

$$\tau=\mathbf{r}\times\mathbf{F}.$$

See the figure below.
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A rod runs to the right from an upright post to a small block. The vector r points along the rod from the post to the block, and a force F pulls on the block toward the upper left. A dashed copy of F starts at the post, and an arc labeled θ marks the angle between it and r. The vector τ = r × F points straight up along the post.","unit":50,"projection":{"x":[14.2,1],"y":[161.9,1],"z":[90,1]},"quadrics":[{"kind":"cylinder","r":0.34,"from":-0.6,"to":0.75,"fill":0.08}],"circles":[{"at":[0,0,0.75],"r":0.34,"plane":"xy","fill":0.05},{"at":[0,0,0],"u":[0.901,-0.712,0],"v":[0,0,1.55],"from":14.2,"to":161.9,"hidden":"show"}],"boxes":[{"from":[5.2,-0.28,-0.3],"to":[5.75,0.28,0.3],"fill":0.2}],"segments":[{"from":[0.48,0,0.13],"to":[4.925,0,0.13],"width":"thin","hidden":"omit"},{"from":[0.48,0,-0.13],"to":[4.925,0,-0.13],"width":"thin","hidden":"omit"},{"from":[0,0.5,0],"to":[0,2.8,0],"dashed":true,"arrows":"end","label":"F","labelAt":0.6,"bold":true,"labelOffset":[-4,18]}],"vectors":[{"from":[0.48,0,0],"to":[4.9,0,0],"label":"r","labelAt":0.5,"labelOffset":[0,-14],"hidden":"show"},{"from":[5.2,0.28,0],"to":[5.2,3.1,0],"label":"F","labelAt":0.5,"labelOffset":[6,20],"hidden":"show"},{"from":[0,0,0.75],"to":[0,0,2.7],"label":"τ = r × F","labelAt":0.75,"labelOffset":[-8,0],"hidden":"show"}],"texts":[{"at":[0.36,-0.285,1.52],"text":"θ","italic":true,"dx":2,"dy":-3}]}
{{< /apfigure >}}

*Torque measures how a force causes an object to rotate.*

Think about using a wrench to tighten a bolt. The torque $\tau$ applied to the bolt depends on how hard we push the wrench (force) and how far up the handle we apply the force (distance). The torque increases with a greater force on the wrench at a greater distance from the bolt. Common units of torque are the newton-meter or foot-pound. Although torque is dimensionally equivalent to work (it has the same units), the two concepts are distinct. Torque is used specifically in the context of rotation, whereas work typically involves motion along a line.

### Example: Evaluating Torque

A bolt is tightened by applying a force of $6$ N to a 0.15-m wrench (see the figure below). The angle between the wrench and the force vector is $40^\circ.$ Find the magnitude of the torque about the center of the bolt. Round the answer to two decimal places.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A slanted vector r runs from a bolt up along a wrench to the point where the force acts; a dimension line beside it reads 0.15 m. A vertical force F of 6 N points up to that point from below, and the angle between r and F is 40 degrees.","unit":45,"points":[],"circles":[{"at":[0,0],"r":0.35},{"at":[3.24,3.86],"r":1.75,"from":230,"to":270}],"segments":[{"from":[0.225,0.2681],"to":[3.24,3.86],"arrow":true},{"from":[3.24,-1.2],"to":[3.24,3.86],"arrow":true},{"from":[-0.69,0.579],"to":[2.55,4.439],"gapTexts":true},{"from":[-0.85,0.71],"to":[-0.53,0.445]},{"from":[2.39,4.57],"to":[2.71,4.305]}],"texts":[{"at":[0.93,2.42],"text":"0.15 m","anchor":"middle"},{"at":[1.95,1.7],"text":"r","bold":true},{"at":[2.35,1.62],"text":"40°"},{"at":[3.4,2.9],"text":"6 N"},{"at":[3.4,1.3],"text":"F","bold":true},{"at":[0,-0.7],"text":"bolt","anchor":"middle"}]}
{{< /apfigure >}}

*Torque describes the twisting action of the wrench.*

**Solution**

Substitute the given information into the equation defining torque:

$$\lVert\tau\rVert=\lVert\mathbf{r}\times\mathbf{F}\rVert=\lVert\mathbf{r}\rVert\lVert\mathbf{F}\rVert\sin\theta=(0.15\text{ m})(6\text{ N})\sin40^\circ\approx0.58\text{ N}\cdot\text{m}.$$

{{< fillin
  question="Calculate the force required to produce $15\text{ N}\cdot\text{m}$ torque at an angle of $30^\circ$ from a 150-cm rod. Enter the force in newtons."
  answer="20"
  answerForm="decimal"
  answerDisplay="$20$ N"
  hint="$\lVert\tau\rVert=15\text{ N}\cdot\text{m}$ and $\lVert\mathbf{r}\rVert=1.5\text{ m}$"
>}}

## Key concepts

- The cross product $\mathbf{u}\times\mathbf{v}$ of two vectors $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$ is a vector orthogonal to both $\mathbf{u}$ and $\mathbf{v}.$ Its length is given by $\lVert\mathbf{u}\times\mathbf{v}\rVert=\lVert\mathbf{u}\rVert\cdot\lVert\mathbf{v}\rVert\cdot\sin\theta,$ where $\theta$ is the angle between $\mathbf{u}$ and $\mathbf{v}.$ Its direction is given by the right-hand rule.
- The algebraic formula for calculating the cross product of two vectors, $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle,$ is $\mathbf{u}\times\mathbf{v}=(u_2v_3-u_3v_2)\mathbf{i}-(u_1v_3-u_3v_1)\mathbf{j}+(u_1v_2-u_2v_1)\mathbf{k}.$
- The cross product satisfies the following properties for vectors $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w},$ and scalar $c$:
  - $\mathbf{u}\times\mathbf{v}=-(\mathbf{v}\times\mathbf{u})$
  - $\mathbf{u}\times(\mathbf{v}+\mathbf{w})=\mathbf{u}\times\mathbf{v}+\mathbf{u}\times\mathbf{w}$
  - $c(\mathbf{u}\times\mathbf{v})=(c\mathbf{u})\times\mathbf{v}=\mathbf{u}\times(c\mathbf{v})$
  - $\mathbf{u}\times\mathbf{0}=\mathbf{0}\times\mathbf{u}=\mathbf{0}$
  - $\mathbf{v}\times\mathbf{v}=\mathbf{0}$
  - $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})=(\mathbf{u}\times\mathbf{v})\cdot\mathbf{w}$
- The cross product of vectors $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$ is the determinant $\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}.$
- If vectors $\mathbf{u}$ and $\mathbf{v}$ form adjacent sides of a parallelogram, then the area of the parallelogram is given by $\lVert\mathbf{u}\times\mathbf{v}\rVert.$
- The triple scalar product of vectors $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ is $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}).$
- The volume of a parallelepiped with adjacent edges given by vectors $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ is $V=|\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})|.$
- If the triple scalar product of vectors $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ is zero, then the vectors are coplanar. The converse is also true: If the vectors are coplanar, then their triple scalar product is zero.
- The cross product can be used to identify a vector orthogonal to two given vectors or to a plane.
- Torque $\tau$ measures the tendency of a force to produce rotation about an axis of rotation. If force $\mathbf{F}$ is acting at a distance $\mathbf{r}$ from the axis, then torque is equal to the cross product of $\mathbf{r}$ and $\mathbf{F}$: $\tau=\mathbf{r}\times\mathbf{F}.$

## Key equations

| | |
| :--- | :--- |
| **The cross product of two vectors in terms of the unit vectors** | $\mathbf{u}\times\mathbf{v}=(u_2v_3-u_3v_2)\mathbf{i}-(u_1v_3-u_3v_1)\mathbf{j}+(u_1v_2-u_2v_1)\mathbf{k}$ |

## Key terms

- **cross product** — $\mathbf{u}\times\mathbf{v}=(u_2v_3-u_3v_2)\mathbf{i}-(u_1v_3-u_3v_1)\mathbf{j}+(u_1v_2-u_2v_1)\mathbf{k},$ where $\mathbf{u}=\langle u_1,u_2,u_3\rangle$ and $\mathbf{v}=\langle v_1,v_2,v_3\rangle$
- **determinant** — a real number associated with a square matrix
- **parallelepiped** — a three-dimensional prism with six faces that are parallelograms
- **torque** — the effect of a force that causes an object to rotate
- **triple scalar product** — the dot product of a vector with the cross product of two other vectors: $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})$
- **vector product** — the cross product of two vectors

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Calculate the cross product of two given vectors

{{< fillin
  question="Find the cross product $\mathbf{u}\times\mathbf{v}$ of the vectors $\mathbf{u}=\langle2,0,0\rangle$ and $\mathbf{v}=\langle2,2,0\rangle.$ Express the answer in component form."
  answer="\langle0,0,4\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{u}\times\mathbf{v}=\langle0,0,4\rangle$"
  hint="Substitute the components into the formula in the definition of the cross product, one component at a time."
>}}

{{< fillin
  question="Find the cross product $\mathbf{u}\times\mathbf{v}$ of the vectors $\mathbf{u}=2\mathbf{i}+3\mathbf{j}$ and $\mathbf{v}=\mathbf{j}+2\mathbf{k}.$ Express the answer in component form."
  answer="\langle6,-4,2\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{u}\times\mathbf{v}=\langle6,-4,2\rangle$"
  hint="Write each vector with three components first; a standard unit vector that is missing has coefficient $0.$"
>}}

{{< fillin
  question="Simplify $(\mathbf{i}\times\mathbf{i}-2\mathbf{i}\times\mathbf{j}-4\mathbf{i}\times\mathbf{k}+3\mathbf{j}\times\mathbf{k})\times\mathbf{i}.$"
  answer="\langle0,-2,-4\rangle"
  answerForm="decimal"
  answerDisplay="$-2\mathbf{j}-4\mathbf{k}$"
  hint="Replace each product of standard unit vectors inside the parentheses by a single vector, then distribute the last cross product."
>}}

{{< fillin
  question="Use the cross product $\mathbf{u}\times\mathbf{v}$ to find the acute angle between vectors $\mathbf{u}$ and $\mathbf{v},$ where $\mathbf{u}=\mathbf{i}+2\mathbf{j}$ and $\mathbf{v}=\mathbf{i}+\mathbf{k}.$ Enter the angle in degrees, rounded to the nearest integer."
  answer="72"
  answerForm="decimal"
  answerDisplay="$72^\circ$"
  hint="Solve the formula for the magnitude of the cross product for $\sin\theta.$"
>}}

### Use determinants to calculate a cross product

{{< fillin
  question="Calculate the determinant $\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&-1&7\\2&0&3\end{vmatrix}.$"
  answer="\langle-3,11,2\rangle"
  answerForm="decimal"
  answerDisplay="$-3\mathbf{i}+11\mathbf{j}+2\mathbf{k}$"
  hint="Expand along the first row, and watch the sign of the middle term."
>}}

{{< fillin
  question="Find vector $(\mathbf{a}-2\mathbf{b})\times\mathbf{c},$ where $\mathbf{a}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\2&-1&5\\0&1&8\end{vmatrix},$ $\mathbf{b}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\0&1&1\\2&-1&-2\end{vmatrix},$ and $\mathbf{c}=\mathbf{i}+\mathbf{j}+\mathbf{k}.$"
  answer="\langle-26,17,9\rangle"
  answerForm="decimal"
  answerDisplay="$-26\mathbf{i}+17\mathbf{j}+9\mathbf{k}$"
  hint="Evaluate the determinants for $\mathbf{a}$ and $\mathbf{b}$ first, combine them, and then set up one more determinant."
>}}

{{< fillin
  question="The cross product of two-dimensional vectors $\mathbf{u}=\langle u_1,u_2\rangle$ and $\mathbf{v}=\langle v_1,v_2\rangle$ is not defined. However, if the vectors are regarded as the three-dimensional vectors $\overline{\mathbf{u}}=\langle u_1,u_2,0\rangle$ and $\overline{\mathbf{v}}=\langle v_1,v_2,0\rangle,$ respectively, then we can define the cross product of $\overline{\mathbf{u}}$ and $\overline{\mathbf{v}}$ by $\overline{\mathbf{u}}\times\overline{\mathbf{v}}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\u_1&u_2&0\\v_1&v_2&0\end{vmatrix}.$ Use this result to compute $(\mathbf{i}\cos\theta+\mathbf{j}\sin\theta)\times(\mathbf{i}\sin\theta-\mathbf{j}\cos\theta),$ where $\theta$ is a real number."
  answer="\langle0,0,-1\rangle"
  answerForm="decimal"
  answerDisplay="$-\mathbf{k}$"
  hint="Put the coefficients of $\mathbf{i}$ and $\mathbf{j}$ in the rows of the determinant, and use a Pythagorean identity."
>}}

### Find a vector orthogonal to two given vectors

{{< fillin
  question="Find unit vector $\mathbf{w}$ in the direction of the cross product vector $\mathbf{u}\times\mathbf{v},$ where $\mathbf{u}=\langle3,-1,2\rangle$ and $\mathbf{v}=\langle-2,0,1\rangle.$ Express your answer using standard unit vectors. Enter exact components."
  answer="\langle-\frac{1}{3\sqrt6},-\frac{7}{3\sqrt6},-\frac{2}{3\sqrt6}\rangle"
  answerForm="exact"
  answerDisplay="$\mathbf{w}=-\tfrac{1}{3\sqrt6}\mathbf{i}-\tfrac{7}{3\sqrt6}\mathbf{j}-\tfrac{2}{3\sqrt6}\mathbf{k}$"
  hint="Find $\mathbf{u}\times\mathbf{v},$ then divide it by its magnitude."
>}}

{{< fillin
  question="Find unit vector $\mathbf{w}$ in the direction of the cross product vector $\mathbf{u}\times\mathbf{v},$ where $\mathbf{u}=\overrightarrow{AB},$ $\mathbf{v}=\overrightarrow{AC},$ $A(1,0,1),$ $B(1,-1,3),$ and $C(0,0,5).$ Express your answer using standard unit vectors. Enter exact components."
  answer="\langle-\frac{4}{\sqrt{21}},-\frac{2}{\sqrt{21}},-\frac{1}{\sqrt{21}}\rangle"
  answerForm="exact"
  answerDisplay="$\mathbf{w}=-\tfrac{4}{\sqrt{21}}\mathbf{i}-\tfrac{2}{\sqrt{21}}\mathbf{j}-\tfrac{1}{\sqrt{21}}\mathbf{k}$"
  hint="Subtract the coordinates of $A$ to get the two vectors, then normalize their cross product."
>}}

{{< fillin
  question="Determine the real number $\alpha$ such that $\mathbf{u}\times\mathbf{v}$ and $\mathbf{i}$ are orthogonal, where $\mathbf{u}=3\mathbf{i}+\mathbf{j}-5\mathbf{k}$ and $\mathbf{v}=4\mathbf{i}-2\mathbf{j}+\alpha\mathbf{k}.$"
  answer="10"
  answerForm="decimal"
  answerDisplay="$\alpha=10$"
  hint="The dot product of a vector with $\mathbf{i}$ is its first component, so only one component of the cross product is needed."
>}}

{{< fillin
  question="Use determinant notation to find vector $\mathbf{w}$ orthogonal to vectors $\mathbf{u}=\langle-1,0,e^t\rangle$ and $\mathbf{v}=\langle1,e^{-t},0\rangle,$ where $t$ is a real number. Enter $\mathbf{w}=\mathbf{u}\times\mathbf{v}.$"
  answer="\langle-1,e^{t},-e^{-t}\rangle"
  answerDisplay="$\mathbf{w}=\langle-1,e^t,-e^{-t}\rangle$"
  hint="Expand the determinant along its first row, and simplify any product of powers of $e.$"
>}}

{{< fillin
  question="Determine a vector of magnitude $10$ perpendicular to the plane passing through the $x$-axis and point $P(1,2,4).$ Enter exact components."
  answer="\langle0,4\sqrt5,-2\sqrt5\rangle"
  accept="\langle0,-4\sqrt5,2\sqrt5\rangle"
  answerForm="exact"
  answerDisplay="$\langle0,\pm4\sqrt5,\mp2\sqrt5\rangle$"
  hint="Take the cross product of two vectors in the plane, $\mathbf{i}$ and $\overrightarrow{OP},$ and scale it to the required magnitude."
>}}

{{< fillin
  question="Find all vectors $\mathbf{w}=\langle w_1,w_2,w_3\rangle$ that satisfy the equation $\langle1,1,1\rangle\times\mathbf{w}=\langle-1,-1,2\rangle.$ Enter $\mathbf{w}$ in terms of its third component $w_3.$"
  answer="\langle w_3-1,w_3+1,w_3\rangle"
  answerDisplay="$\mathbf{w}=\langle w_3-1,w_3+1,w_3\rangle,$ where $w_3$ is any real number"
  hint="Write out the cross product and match components; the first two equations each relate $w_3$ to one other component."
>}}

{{< fillin
  question="Consider $\mathbf{r}(t)=\langle\cos t,\sin t,2t\rangle$ the position vector of a particle at time $t\in[0,30],$ where the components of $\mathbf{r}$ are expressed in centimeters and time in seconds. Determine unit vector $\mathbf{B}(t)$ (called the *binormal unit vector*) that has the direction of cross product vector $\mathbf{v}(t)\times\mathbf{a}(t),$ where $\mathbf{v}(t)$ and $\mathbf{a}(t)$ are the instantaneous velocity vector and, respectively, the acceleration vector of the particle after $t$ seconds. Enter exact components."
  answer="\langle\frac{2\sin t}{\sqrt5},-\frac{2\cos t}{\sqrt5},\frac{1}{\sqrt5}\rangle"
  answerForm="exact"
  answerDisplay="$\mathbf{B}(t)=\left\langle\tfrac{2\sin t}{\sqrt5},-\tfrac{2\cos t}{\sqrt5},\tfrac{1}{\sqrt5}\right\rangle$"
  hint="Differentiate each component of $\mathbf{r}(t)$ once for velocity and twice for acceleration, then normalize the cross product."
>}}

### Determine areas and volumes by using the cross product

{{< fillin
  question="Find the area of the parallelogram with adjacent sides $\mathbf{u}=\langle3,2,0\rangle$ and $\mathbf{v}=\langle0,2,1\rangle.$"
  answer="7"
  answerForm="decimal"
  answerDisplay="$7$"
  hint="The area is the magnitude of a cross product."
>}}

{{< fillin
  question="Consider points $A(3,-1,2),$ $B(2,1,5),$ and $C(1,-2,-2).$ Find the area of the parallelogram with adjacent sides $\overrightarrow{AB}$ and $\overrightarrow{AC}.$ Enter the exact value."
  answer="5\sqrt6"
  answerForm="simplified-radical"
  answerDisplay="$5\sqrt6$"
  hint="Find the two side vectors, then the magnitude of their cross product."
>}}

*Source note:* the source calls this parallelogram $ABCD.$ In a parallelogram with that name, $\overline{AC}$ is a diagonal and not a side, so the name is dropped.

{{< fillin
  question="Consider points $A(3,-1,2),$ $B(2,1,5),$ and $C(1,-2,-2).$ Find the area of triangle $ABC.$ Enter the exact value."
  answer="\frac{5\sqrt6}{2}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{5\sqrt6}{2}$"
  hint="Compare the triangle with the parallelogram that has the same two adjacent sides."
>}}

{{< fillin
  question="Consider points $A(3,-1,2),$ $B(2,1,5),$ and $C(1,-2,-2).$ Find the distance from point $A$ to line $BC.$ Enter the exact value."
  answer="\frac{5\sqrt6}{\sqrt{59}}"
  answerForm="exact"
  answerDisplay="$\tfrac{5\sqrt6}{\sqrt{59}}$"
  hint="The distance is the height of triangle $ABC$ when side $BC$ is its base."
>}}

{{< fillin
  question="Let $\mathbf{u}=\mathbf{i}+\mathbf{j},$ $\mathbf{v}=\mathbf{j}+\mathbf{k},$ and $\mathbf{w}=\mathbf{i}+\mathbf{k}.$ Find the triple scalar product $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}).$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Write the components of the vectors as the rows of a determinant, using $0$ for a missing component."
>}}

{{< fillin
  question="Find the volume of the parallelepiped with the adjacent edges $\mathbf{u}=\mathbf{i}+\mathbf{j},$ $\mathbf{v}=\mathbf{j}+\mathbf{k},$ and $\mathbf{w}=\mathbf{i}+\mathbf{k}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="The volume is the absolute value of a triple scalar product."
>}}

{{< fillin
  question="Calculate the triple scalar product $\mathbf{v}\cdot(\mathbf{u}\times\mathbf{w}),$ where $\mathbf{u}=\langle1,1,1\rangle,$ $\mathbf{v}=\langle7,6,9\rangle,$ and $\mathbf{w}=\langle4,2,7\rangle.$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\mathbf{v}\cdot(\mathbf{u}\times\mathbf{w})=-1$"
  hint="List the vectors in the rows of the determinant in the order in which they appear in the product."
>}}

{{< fillin
  question="Calculate the triple scalar product $\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v}),$ where $\mathbf{u}=\langle1,1,1\rangle,$ $\mathbf{v}=\langle7,6,9\rangle,$ and $\mathbf{w}=\langle4,2,7\rangle.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v})=1$"
  hint="List the vectors in the rows of the determinant in the order in which they appear in the product."
>}}

{{< fillin
  question="Vectors $\mathbf{a},$ $\mathbf{b},$ and $\mathbf{c}$ have a triple scalar product given by the determinant $\begin{vmatrix}1&2&3\\0&2&5\\8&9&2\end{vmatrix}.$ Determine their triple scalar product."
  answer="-9"
  answerForm="decimal"
  answerDisplay="$\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})=-9$"
  hint="Expand the determinant along its first row."
>}}

{{< fillin
  question="Consider the parallelepiped with edges $OA,$ $OB,$ and $OC,$ where $A(2,1,0),$ $B(1,2,0),$ and $C(0,1,\alpha).$ Find the real number $\alpha>0$ such that the volume of the parallelepiped is $3$ units³."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\alpha=1$"
  hint="Write the volume as the absolute value of a triple scalar product that contains $\alpha,$ and set it equal to the given volume."
>}}

{{< followup >}}
{{< fillin
  question="Consider the parallelepiped with edges $OA,$ $OB,$ and $OC,$ where $A(2,1,0),$ $B(1,2,0),$ and $C(0,1,\alpha).$ For $\alpha=1,$ find the height $h$ from vertex $C$ of the parallelepiped to the plane formed by the edges $OA$ and $OB.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$h=1$"
  hint="Divide the volume by the area of the base."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Are vectors $\mathbf{u}=\langle1,-2,0\rangle,$ $\mathbf{v}=\langle0,1,3\rangle,$ and $\mathbf{w}=\langle2,1,1\rangle$ linearly dependent (that is, one of the vectors is a linear combination of the other two)?"
  answer="no"
  hint="Vectors in space are linearly dependent exactly when they are coplanar, which a triple scalar product can test."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider points $A(0,0,2),$ $B(1,0,2),$ $C(1,1,2),$ and $D(0,1,2).$ Are vectors $\overrightarrow{AB},$ $\overrightarrow{AC},$ and $\overrightarrow{AD}$ linearly dependent (that is, one of the vectors is a linear combination of the other two)?"
  answer="yes"
  hint="Find the components of the three vectors, then calculate their triple scalar product."
>}}
yes
no
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="For the points $A(0,0,2),$ $B(1,0,2),$ $C(1,1,2),$ and $D(0,1,2),$ write $\overrightarrow{AD}=\alpha\overrightarrow{AB}+\beta\overrightarrow{AC}.$ Enter $\alpha$ and $\beta$ in order, separated by commas."
  answer="-1,1"
  answerForm="decimal"
  answerDisplay="$\alpha=-1$ and $\beta=1$"
  hint="Match the components on the two sides of the equation, starting with the second."
>}}
{{< /followup >}}

### Calculate the torque of a given force and position vector

{{< apfigure kind="figure" >}}
{"ariaLabel":"A wrench drawn as a segment from the point P up to the right, labeled 12 in, at a 30 degree angle above a dashed horizontal segment. At its upper end a force of 10 lb points straight down.","unit":45,"points":[{"at":[0,0],"r":5}],"circles":[{"at":[0,0],"r":1,"from":0,"to":30}],"segments":[{"from":[0,0],"to":[4.7631,2.75]},{"from":[0,0],"to":[4.7631,0],"dashed":true},{"from":[4.7631,2.75],"to":[4.7631,0.1],"arrow":true}],"texts":[{"at":[2.1,1.65],"text":"12 in","anchor":"end"},{"at":[1.25,0.2],"text":"30°"},{"at":[4.95,1.4],"text":"10 lb"},{"at":[-0.15,-0.1],"text":"P","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*A 12-in. wrench that turns a bolt at point $P.$*

{{< fillin
  question="A mechanic uses a 12-in. wrench to turn a bolt. The wrench makes a $30^\circ$ angle with the horizontal. If the mechanic applies a vertical force of $10$ lb on the wrench handle, what is the magnitude of the torque at point $P$ (see the figure above)? Enter the torque in foot-pounds, rounded to two decimal places."
  answer="8.66"
  answerForm="decimal"
  answerDisplay="$8.66$ ft-lb"
  hint="Convert the length to feet, and use the angle between the wrench and the vertical force, not the angle with the horizontal."
>}}

{{< fillin
  question="Find the magnitude of the force that needs to be applied to the end of a 20-cm wrench located on the positive direction of the $y$-axis if the force is applied in the direction $\langle0,1,-2\rangle$ and it produces a $100$ N·m torque to the bolt located at the origin. Enter the force in newtons, rounded to the nearest integer."
  answer="559"
  answerForm="decimal"
  answerDisplay="$559$ N"
  hint="Write the force as an unknown magnitude times a unit vector in the given direction, and write the wrench as a vector in meters."
>}}

{{< fillin
  question="The force vector $\mathbf{F}$ acting on a proton with an electric charge of $1.6\times10^{-19}\text{ C}$ (in coulombs) moving in a magnetic field $\mathbf{B}$ where the velocity vector is $\mathbf{v}$ is given by $\mathbf{F}=1.6\times10^{-19}(\mathbf{v}\times\mathbf{B}).$ Here, $\mathbf{v}$ is expressed in meters per second, $\mathbf{B}$ in teslas, and $\mathbf{F}$ in newtons. Find the force that acts on a proton that moves in the $xy$-plane at velocity $\mathbf{v}=10^5\mathbf{i}+10^5\mathbf{j}$ (in meters per second) in a magnetic field given by $\mathbf{B}=0.3\mathbf{j}.$ Enter the force as a vector, in newtons."
  answer="\langle0,0,4.8\times10^{-15}\rangle"
  answerForm="no-like-terms"
  answerDisplay="$\mathbf{F}=4.8\times10^{-15}\mathbf{k}$ N"
  hint="Find $\mathbf{v}\times\mathbf{B}$ first, then multiply by the charge."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 2.4: The Cross Product](https://openstax.org/books/calculus-volume-3/pages/2-4-the-cross-product) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color. The hand in the right-hand rule figure and the small curved arrow above it are not drawn; the words “fingers” and “thumb” and an arrow from $\mathbf{u}$ to $\mathbf{v}$ stand in for them. The figure of both cross products in the anticommutativity example draws $\mathbf{v}$ at its stated components, where the source’s drawing places it elsewhere. In the parallelepiped volume figure the label of $\mathbf{w}$ is lowercase and a stray arrowhead at a corner of the solid is left out. The torque figure is drawn in outline, and the two wrenches are reduced to segments, a bolt or its point, and labels. Cross-references to numbered equations, theorems, figures, and examples are reworded to name what they point to, and the chapter Vector Calculus is named by its title here. The example and the checkpoint on the magnitude of a cross product cite the theorem on that magnitude, where the source cites the properties of the cross product. The second component in the proof that $\mathbf{u}\times\mathbf{0}=\mathbf{0}$ and the names of the vectors in the determinant example are corrected, each with a note in place. One long line in the proof of the magnitude formula is broken in two, the four determinants with switched rows are set in two rows, and two labels in the list of properties are shortened. The exercise on the parallelogram with sides $\overrightarrow{AB}$ and $\overrightarrow{AC}$ does not call it $ABCD,$ with a note in place. The line on how to enter a vector is added. Each checkpoint is an interactive component; the direction checkpoint is asked as multiple choice, and the checkpoint on coplanar vectors asks for the triple scalar product and then for the verdict. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question, and the [T] technology marker is dropped. The checkpoint on a unit vector orthogonal to two vectors and the exercise on a vector of magnitude 10 accept either of the two opposite vectors. Exercises that ask for a sketch or a computer algebra system keep only their other parts, and the exercise that asks for three vectors with a given determinant asks for the triple scalar product alone. The exercise on a vector orthogonal to two vectors asks for their cross product, and the exercise on all vectors that satisfy an equation asks for them in terms of the third component. The height of the parallelepiped with edges $OA,$ $OB,$ and $OC$ and the coefficients of the linear combination are asked after the question before each is answered. One question on linear dependence is written for this page. The exercise on the force on a proton is reworded so that the formula gives the force, not the velocity, and the exercise on two-dimensional vectors is shortened to the definition it uses. The caption of the wrench figure in the practice set and instructions on the form of an answer, on units, and on rounding are added.</small>
