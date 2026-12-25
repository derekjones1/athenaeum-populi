---
title: Vectors in the Plane
description: >-
  Vectors as quantities with magnitude and direction, scalar multiplication
  and vector addition, component form, magnitude, unit vectors, and
  applications to force and velocity — adapted from OpenStax Calculus
  Volume 3, Section 2.1.
source_section: "2.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe a plane vector, using correct notation.
- Perform basic vector operations (scalar multiplication, addition, subtraction).
- Express a vector in component form.
- Explain the formula for the magnitude of a vector.
- Express a vector in terms of unit vectors.
- Give two examples of vector quantities.
{{< /callout >}}

When describing the movement of an airplane in flight, it is important to communicate two pieces of information: the direction in which the plane is traveling and the plane’s speed. When measuring a force, such as the thrust of the plane’s engines, it is important to describe not only the strength of that force, but also the direction in which it is applied. Some quantities, such as velocity or force, are defined in terms of both size (also called **magnitude**) and direction. A quantity that has magnitude and direction is called a **vector**. In this text, we denote vectors by boldface letters, such as $\mathbf{v}.$

{{< callout type="info" >}}
**Definition.** A vector is a quantity that has both magnitude and direction.
{{< /callout >}}

## Vector Representation

A vector in a plane is represented by a directed line segment (an arrow). The endpoints of the segment are called the **initial point** and the **terminal point** of the vector. An arrow from the initial point to the terminal point indicates the direction of the vector. The length of the line segment represents its **magnitude**. We use the notation $\lVert\mathbf{v}\rVert$ to denote the magnitude of the vector $\mathbf{v}.$ A vector with an initial point and terminal point that are the same is called the **zero vector**, denoted $\mathbf{0}.$ The zero vector is the only vector without a direction, and by convention can be considered to have any direction convenient to the problem at hand.

Vectors with the same magnitude and direction are called equivalent vectors. We treat equivalent vectors as equal, even if they have different initial points. Thus, if $\mathbf{v}$ and $\mathbf{w}$ are equivalent, we write

$$\mathbf{v}=\mathbf{w}.$$

{{< callout type="info" >}}
**Definition.** Vectors are said to be **equivalent vectors** if they have the same magnitude and direction.
{{< /callout >}}

The arrows in panel (b) below are equivalent. Each arrow has the same length and direction. A closely related concept is the idea of parallel vectors. Two vectors are said to be parallel if they have the same or opposite directions. We explore this idea in more detail later in the chapter. A vector is defined by its magnitude and direction, regardless of where its initial point is located.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (a): a single arrow labeled v rising to the right. The dot at its lower left end is labeled initial point, and the arrowhead at its upper right end is labeled terminal point.","unit":30,"segments":[{"from":[0,0],"to":[5.47,5.02],"arrow":true},{"from":[7.18,3.25],"to":[5.65,4.88],"arrow":true},{"from":[3.64,-1.07],"to":[0.25,-0.1],"arrow":true}],"points":[{"at":[0,0],"r":3.5}],"texts":[{"at":[2.2,2.75],"text":"v","bold":true,"anchor":"end"},{"at":[5.31,2.45],"text":"terminal point","anchor":"start"},{"at":[3.85,-1.25],"text":"initial point","anchor":"start"},{"at":[4.5,-2.6],"text":"(a)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (b): five arrows labeled v₁, v₂, v₃, v₄, and v₅, drawn at five different places. All five have the same length and rise to the right at the same angle.","unit":28,"segments":[{"from":[0,2.93],"to":[3.44,6.09],"arrow":true},{"from":[3.33,3.76],"to":[6.77,6.92],"arrow":true},{"from":[6.73,3.56],"to":[10.17,6.72],"arrow":true},{"from":[1.91,0],"to":[5.35,3.16],"arrow":true},{"from":[4.71,0.13],"to":[8.15,3.29],"arrow":true}],"points":[{"at":[0,2.93],"r":3.5},{"at":[3.33,3.76],"r":3.5},{"at":[6.73,3.56],"r":3.5},{"at":[1.91,0],"r":3.5},{"at":[4.71,0.13],"r":3.5}],"texts":[{"at":[1.45,4.78],"text":"\\mathbf{v}₁","anchor":"end"},{"at":[4.78,5.61],"text":"\\mathbf{v}₂","anchor":"end"},{"at":[8.18,5.41],"text":"\\mathbf{v}₄","anchor":"end"},{"at":[3.36,1.85],"text":"\\mathbf{v}₃","anchor":"end"},{"at":[6.16,1.98],"text":"\\mathbf{v}₅","anchor":"end"},{"at":[5,-1.3],"text":"(b)","anchor":"middle"}]}
{{< /apfigure >}}

*(a) A vector is represented by a directed line segment from its initial point to its terminal point. (b) Vectors $\mathbf{v}_1$ through $\mathbf{v}_5$ are equivalent.*

The use of boldface, lowercase letters to name vectors is a common representation in print, but there are alternative notations. When writing the name of a vector by hand, for example, it is easier to sketch an arrow over the variable than to simulate boldface type: $\overrightarrow{v}.$ When a vector has initial point $P$ and terminal point $Q,$ the notation $\overrightarrow{PQ}$ is useful because it indicates the direction and location of the vector.

### Example: Sketching Vectors

Sketch a vector in the plane from initial point $P(1,1)$ to terminal point $Q(8,5).$

**Solution**

See the figure below. Because the vector goes from point $P$ to point $Q,$ we name it $\overrightarrow{PQ}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The first quadrant with a grid. A vector labeled PQ, with an arrow over its name, starts at a dot at P(1, 1) and ends at an arrowhead at Q(8, 5).","xMin":-1,"xMax":9,"yMin":-1,"yMax":6,"unit":30,"tickLabels":true,"segments":[{"from":[1,1],"to":[8,5],"arrows":"end"},{"from":[3.55,3.72],"to":[4.35,3.72],"arrows":"end"}],"points":[{"at":[1,1]}],"texts":[{"at":[1.1,0.35],"text":"P(1, 1)","italic":true,"anchor":"middle"},{"at":[8,5.3],"text":"Q(8, 5)","italic":true,"anchor":"middle"},{"at":[3.95,3.2],"text":"PQ","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*The vector with initial point $(1,1)$ and terminal point $(8,5)$ is named $\overrightarrow{PQ}.$*

{{< multiplechoice
  question="Sketch the vector $\overrightarrow{ST}$ where $S$ is point $(3,-1)$ and $T$ is point $(-2,3).$ Which graph shows this vector?"
  mode="graph"
  answerIndex="2"
  hint="The first point listed in the name of the vector is the initial point of the vector."
>}}
{"ariaLabel":"A vector on a grid. Its initial point, marked with a dot, is (−2, 3), and its terminal point, at the arrowhead, is (3, −1).","xMin":-5,"xMax":5,"yMin":-4,"yMax":4,"unit":22,"tickLabels":true,"segments":[{"from":[-2,3],"to":[3,-1],"arrows":"end"}],"points":[{"at":[-2,3]}]}
===OPT===
{"ariaLabel":"A vector on a grid. Its initial point, marked with a dot, is (−1, 3), and its terminal point, at the arrowhead, is (3, −2).","xMin":-5,"xMax":5,"yMin":-4,"yMax":4,"unit":22,"tickLabels":true,"segments":[{"from":[-1,3],"to":[3,-2],"arrows":"end"}],"points":[{"at":[-1,3]}]}
===OPT===
{"ariaLabel":"A vector on a grid. Its initial point, marked with a dot, is (3, −1), and its terminal point, at the arrowhead, is (−2, 3).","xMin":-5,"xMax":5,"yMin":-4,"yMax":4,"unit":22,"tickLabels":true,"segments":[{"from":[3,-1],"to":[-2,3],"arrows":"end"}],"points":[{"at":[3,-1]}]}
===OPT===
{"ariaLabel":"A vector on a grid. Its initial point, marked with a dot, is (3, −2), and its terminal point, at the arrowhead, is (−1, 3).","xMin":-5,"xMax":5,"yMin":-4,"yMax":4,"unit":22,"tickLabels":true,"segments":[{"from":[3,-2],"to":[-1,3],"arrows":"end"}],"points":[{"at":[3,-2]}]}
{{< /multiplechoice >}}

## Combining Vectors

Vectors have many real-life applications, including situations involving force or velocity. For example, consider the forces acting on a boat crossing a river. The boat’s motor generates a force in one direction, and the current of the river generates a force in another direction. Both forces are vectors. We must take both the magnitude and direction of each force into account if we want to know where the boat will go.

A second example that involves vectors is a quarterback throwing a football. The quarterback does not throw the ball parallel to the ground; instead, he aims up into the air. The velocity of his throw can be represented by a vector. If we know how hard he throws the ball (magnitude—in this case, speed), and the angle (direction), we can tell how far the ball will travel down the field.

A real number is often called a **scalar** in mathematics and physics. Unlike vectors, scalars are generally considered to have a magnitude only, but no direction. Multiplying a vector by a scalar changes the vector’s magnitude. This is called scalar multiplication. Note that changing the magnitude of a vector does not indicate a change in its direction. For example, wind blowing from north to south might increase or decrease in speed while maintaining its direction from north to south.

{{< callout type="info" >}}
**Definition.** The product $k\mathbf{v}$ of a vector $\mathbf{v}$ and a scalar $k$ is a vector with a magnitude that is $|k|$ times the magnitude of $\mathbf{v},$ and with a direction that is the same as the direction of $\mathbf{v}$ if $k>0,$ and opposite the direction of $\mathbf{v}$ if $k<0.$ This is called **scalar multiplication**. If $k=0$ or $\mathbf{v}=\mathbf{0},$ then $k\mathbf{v}=\mathbf{0}.$
{{< /callout >}}

As you might expect, if $k=-1,$ we denote the product $k\mathbf{v}$ as

$$k\mathbf{v}=(-1)\mathbf{v}=-\mathbf{v}.$$

Note that $-\mathbf{v}$ has the same magnitude as $\mathbf{v},$ but has the opposite direction, as the figure below shows.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Four arrows labeled (a) to (d). Arrow (a) is v, rising to the right. Arrow (b), labeled 2v, points the same way and is twice as long. Arrow (c), labeled one-half v, points the same way and is half as long. Arrow (d), labeled −v, is as long as v and points down to the left.","unit":22,"segments":[{"from":[0,0],"to":[2.75,2.18],"arrow":true},{"from":[3.7,0],"to":[9.2,4.36],"arrow":true},{"from":[10.1,0],"to":[11.475,1.09],"arrow":true},{"from":[15.15,2.18],"to":[12.4,0],"arrow":true}],"points":[{"at":[0,0],"r":3.5},{"at":[3.7,0],"r":3.5},{"at":[10.1,0],"r":3.5},{"at":[15.15,2.18],"r":3.5}],"texts":[{"at":[1,1.35],"text":"v","bold":true,"anchor":"end"},{"at":[6,2.55],"text":"2\\mathbf{v}","anchor":"end"},{"at":[10.5,0.9],"text":"½\\mathbf{v}","anchor":"end"},{"at":[13.45,1.35],"text":"−\\mathbf{v}","anchor":"end"},{"at":[1.4,-1.4],"text":"(a)","anchor":"middle"},{"at":[6.4,-1.4],"text":"(b)","anchor":"middle"},{"at":[10.8,-1.4],"text":"(c)","anchor":"middle"},{"at":[13.8,-1.4],"text":"(d)","anchor":"middle"}]}
{{< /apfigure >}}

*(a) The original vector $\mathbf{v}$ has length $n$ units. (b) The length of $2\mathbf{v}$ equals $2n$ units. (c) The length of $\mathbf{v}/2$ is $n/2$ units. (d) The vectors $\mathbf{v}$ and $-\mathbf{v}$ have the same length but opposite directions.*

Another operation we can perform on vectors is to add them together in vector addition, but because each vector may have its own direction, the process is different from adding two numbers. The most common graphical method for adding two vectors is to place the initial point of the second vector at the terminal point of the first, as in panel (a) of the next figure. To see why this makes sense, suppose, for example, that both vectors represent displacement. If an object moves first from the initial point to the terminal point of vector $\mathbf{v},$ then from the initial point to the terminal point of vector $\mathbf{w},$ the overall displacement is the same as if the object had made just one movement from the initial point to the terminal point of the vector $\mathbf{v}+\mathbf{w}.$ For obvious reasons, this approach is called the **triangle method**. Notice that if we had switched the order, so that $\mathbf{w}$ was our first vector and $\mathbf{v}$ was our second vector, we would have ended up in the same place. (Again, see panel (a) of the next figure.) Thus, $\mathbf{v}+\mathbf{w}=\mathbf{w}+\mathbf{v}.$

A second method for adding vectors is called the **parallelogram method**. With this method, we place the two vectors so they have the same initial point, and then we draw a parallelogram with the vectors as two adjacent sides, as in panel (b) of the next figure. The diagonal of the parallelogram is the sum. Comparing panels (b) and (a), we can see that we get the same answer using either method. The vector $\mathbf{v}+\mathbf{w}$ is called the **vector sum**.

*Source note:* the source says that “the length of the diagonal of the parallelogram is the sum.” The sum is a vector, the diagonal itself, as the section’s glossary says; its length is the magnitude of the sum.

{{< callout type="info" >}}
**Definition.** The sum of two vectors $\mathbf{v}$ and $\mathbf{w}$ can be constructed graphically by placing the initial point of $\mathbf{w}$ at the terminal point of $\mathbf{v}.$ Then, the vector sum, $\mathbf{v}+\mathbf{w},$ is the vector with an initial point that coincides with the initial point of $\mathbf{v}$ and has a terminal point that coincides with the terminal point of $\mathbf{w}.$ This operation is known as **vector addition**.
{{< /callout >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (a): vector v rises to the left from a starting dot, and vector w starts at the terminal point of v and rises to the right. A third arrow, labeled v + w, runs from the initial point of v to the terminal point of w. Two dashed sides complete a parallelogram.","unit":32,"segments":[{"from":[0,0],"to":[-1.44,3.13],"arrow":true},{"from":[-1.44,3.13],"to":[2.98,5.17],"arrow":true},{"from":[0,0],"to":[2.98,5.17],"arrow":true},{"from":[2.98,5.17],"to":[4.42,2.04],"dashed":true},{"from":[4.42,2.04],"to":[0,0],"dashed":true}],"points":[{"at":[0,0],"r":3.5},{"at":[-1.44,3.13],"r":3.5},{"at":[2.98,5.17],"r":3.5}],"texts":[{"at":[-1,1.35],"text":"v","bold":true,"anchor":"end"},{"at":[0.6,4.55],"text":"w","bold":true,"anchor":"end"},{"at":[1.35,2.75],"text":"\\mathbf{v} + \\mathbf{w}","anchor":"end"},{"at":[1.5,-1],"text":"(a)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (b): vectors v and w start at the same point, v rising to the left and w rising to the right. Two dashed sides complete a parallelogram, and an arrow labeled v + w runs along its diagonal from the common initial point to the opposite corner.","unit":32,"segments":[{"from":[0,0],"to":[-1.44,3.13],"arrow":true},{"from":[0,0],"to":[4.42,2.04],"arrow":true},{"from":[0,0],"to":[2.98,5.17],"arrow":true},{"from":[-1.44,3.13],"to":[2.98,5.17],"dashed":true},{"from":[4.42,2.04],"to":[2.98,5.17],"dashed":true}],"points":[{"at":[-1.44,3.13],"r":3.5},{"at":[2.98,5.17],"r":3.5},{"at":[4.42,2.04],"r":3.5}],"texts":[{"at":[-1,1.35],"text":"v","bold":true,"anchor":"end"},{"at":[2.6,0.7],"text":"w","bold":true,"anchor":"start"},{"at":[1.35,2.75],"text":"\\mathbf{v} + \\mathbf{w}","anchor":"end"},{"at":[1.5,-1],"text":"(b)","anchor":"middle"}]}
{{< /apfigure >}}

*(a) When adding vectors by the triangle method, the initial point of $\mathbf{w}$ is the terminal point of $\mathbf{v}.$ (b) When adding vectors by the parallelogram method, the vectors $\mathbf{v}$ and $\mathbf{w}$ have the same initial point.*

It is also appropriate here to discuss vector subtraction. We define $\mathbf{v}-\mathbf{w}$ as $\mathbf{v}+(-\mathbf{w})=\mathbf{v}+(-1)\mathbf{w}.$ The vector $\mathbf{v}-\mathbf{w}$ is called the **vector difference**. Graphically, the vector $\mathbf{v}-\mathbf{w}$ is depicted by drawing a vector from the terminal point of $\mathbf{w}$ to the terminal point of $\mathbf{v},$ as in the figure below.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (a): vectors v and w start at the same point, v rising to the right and w falling slightly to the right. An arrow labeled v − w runs from the terminal point of w up to the terminal point of v.","unit":34,"segments":[{"from":[0,0],"to":[5.33,3.44],"arrow":true},{"from":[0,0],"to":[4.22,-0.49],"arrow":true},{"from":[4.22,-0.49],"to":[5.33,3.44],"arrow":true}],"texts":[{"at":[2.5,2],"text":"v","bold":true,"anchor":"end"},{"at":[2,-0.75],"text":"w","bold":true,"anchor":"middle"},{"at":[5,1.3],"text":"\\mathbf{v} − \\mathbf{w}","anchor":"start"},{"at":[2.8,-1.9],"text":"(a)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (b): vector v rises to the right. From its terminal point an arrow labeled −w runs left, and an arrow labeled v + (−w) runs from the initial point of v to the terminal point of −w. Two dashed arrows below v, the vector w and a copy of v − w, complete a parallelogram.","unit":34,"segments":[{"from":[0,0],"to":[5.33,3.44],"arrow":true},{"from":[5.33,3.44],"to":[1.11,3.93],"arrow":true},{"from":[0,0],"to":[1.11,3.93],"arrow":true},{"from":[0,0],"to":[4.22,-0.49],"arrow":true,"dashed":true},{"from":[4.22,-0.49],"to":[5.33,3.44],"arrow":true,"dashed":true}],"texts":[{"at":[2.75,2.05],"text":"v","bold":true,"anchor":"end"},{"at":[3.3,4],"text":"−\\mathbf{w}","anchor":"middle"},{"at":[0.4,2.1],"text":"\\mathbf{v} + (−\\mathbf{w})","anchor":"end"},{"at":[2.8,-1.9],"text":"(b)","anchor":"middle"}]}
{{< /apfigure >}}

*(a) The vector difference $\mathbf{v}-\mathbf{w}$ is depicted by drawing a vector from the terminal point of $\mathbf{w}$ to the terminal point of $\mathbf{v}.$ (b) The vector $\mathbf{v}-\mathbf{w}$ is equivalent to the vector $\mathbf{v}+(-\mathbf{w}).$*

In panel (a) of the triangle-method figure, the initial point of $\mathbf{v}+\mathbf{w}$ is the initial point of $\mathbf{v}.$ The terminal point of $\mathbf{v}+\mathbf{w}$ is the terminal point of $\mathbf{w}.$ These three vectors form the sides of a triangle. It follows that the length of any one side is less than the sum of the lengths of the remaining sides. So we have

$$\lVert\mathbf{v}+\mathbf{w}\rVert\le\lVert\mathbf{v}\rVert+\lVert\mathbf{w}\rVert.$$

This is known more generally as the **triangle inequality**. There is one case, however, when the resultant vector $\mathbf{u}+\mathbf{v}$ has the same magnitude as the sum of the magnitudes of $\mathbf{u}$ and $\mathbf{v}.$ This happens only when $\mathbf{u}$ and $\mathbf{v}$ have the same direction.

### Example: Combining Vectors

Given the vectors $\mathbf{v}$ and $\mathbf{w}$ shown in the figure below, sketch the vectors

a. $3\mathbf{w}$

b. $\mathbf{v}+\mathbf{w}$

c. $2\mathbf{v}-\mathbf{w}$

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two separate vectors, each starting at a dot. Vector v rises steeply to the right. Vector w falls gently to the right and is shorter than v.","unit":34,"segments":[{"from":[0,0],"to":[2.4,4.8],"arrow":true},{"from":[3.35,0.9],"to":[6.55,-1],"arrow":true}],"points":[{"at":[0,0],"r":3.5},{"at":[3.35,0.9],"r":3.5}],"texts":[{"at":[1,2.6],"text":"v","bold":true,"anchor":"end"},{"at":[5.1,0.15],"text":"w","bold":true,"anchor":"start"}]}
{{< /apfigure >}}

*Vectors $\mathbf{v}$ and $\mathbf{w}$ lie in the same plane.*

**Solution**

a. The vector $3\mathbf{w}$ has the same direction as $\mathbf{w};$ it is three times as long as $\mathbf{w}.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two parallel arrows that fall to the right. The lower one is labeled w. The upper one is labeled 3w and is three times as long.","unit":28,"segments":[{"from":[0,0],"to":[9.6,-5.7],"arrow":true},{"from":[0,-3.4],"to":[3.2,-5.3],"arrow":true}],"points":[{"at":[0,0],"r":3.5},{"at":[0,-3.4],"r":3.5}],"texts":[{"at":[5,-2.6],"text":"3\\mathbf{w}","anchor":"start"},{"at":[1.75,-4.1],"text":"w","bold":true,"anchor":"start"}]}
{{< /apfigure >}}

*Vector $3\mathbf{w}$ has the same direction as $\mathbf{w}$ and is three times as long.*

b. Use either addition method to find $\mathbf{v}+\mathbf{w}.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (a): vectors v and w start at the same dot, v rising steeply to the right and w falling to the right. Two dashed sides complete a parallelogram, and an arrow labeled v + w runs along its diagonal from the common initial point.","unit":34,"segments":[{"from":[0,0],"to":[2.4,4.8],"arrow":true},{"from":[0,0],"to":[3.2,-1.9],"arrow":true},{"from":[0,0],"to":[5.6,2.9],"arrow":true},{"from":[2.4,4.8],"to":[5.6,2.9],"dashed":true},{"from":[3.2,-1.9],"to":[5.6,2.9],"dashed":true}],"points":[{"at":[0,0],"r":3.5}],"texts":[{"at":[1,2.6],"text":"v","bold":true,"anchor":"end"},{"at":[1.4,-1.35],"text":"w","bold":true,"anchor":"end"},{"at":[2.55,1.75],"text":"\\mathbf{v} + \\mathbf{w}","anchor":"middle"},{"at":[2.8,-3],"text":"(a)","anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Panel (b): vector v rises steeply to the right from a dot, and vector w starts at the terminal point of v and falls to the right. An arrow labeled v + w runs from the initial point of v to the terminal point of w.","unit":34,"segments":[{"from":[0,0],"to":[2.4,4.8],"arrow":true},{"from":[2.4,4.8],"to":[5.6,2.9],"arrow":true},{"from":[0,0],"to":[5.6,2.9],"arrow":true}],"points":[{"at":[0,0],"r":3.5},{"at":[2.4,4.8],"r":3.5}],"texts":[{"at":[1,2.6],"text":"v","bold":true,"anchor":"end"},{"at":[4.1,4.1],"text":"w","bold":true,"anchor":"start"},{"at":[3.3,1.05],"text":"\\mathbf{v} + \\mathbf{w}","anchor":"start"},{"at":[2.8,-1.1],"text":"(b)","anchor":"middle"}]}
{{< /apfigure >}}

*To find $\mathbf{v}+\mathbf{w},$ align the vectors at their initial points or place the initial point of one vector at the terminal point of the other. (a) The vector $\mathbf{v}+\mathbf{w}$ is the diagonal of the parallelogram with sides $\mathbf{v}$ and $\mathbf{w}.$ (b) The vector $\mathbf{v}+\mathbf{w}$ is the third side of a triangle formed with $\mathbf{w}$ placed at the terminal point of $\mathbf{v}.$*

c. To find $2\mathbf{v}-\mathbf{w},$ we can first rewrite the expression as $2\mathbf{v}+(-\mathbf{w}).$ Then we can draw the vector $-\mathbf{w},$ then add it to the vector $2\mathbf{v}.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A triangle of vectors. Vector 2v rises to the right from a dot. From its terminal point, vector −w runs up and to the left. An arrow labeled 2v − w runs from the initial point of 2v to the terminal point of −w.","unit":22,"segments":[{"from":[0,0],"to":[4.8,9.6],"arrow":true},{"from":[4.8,9.6],"to":[1.6,11.5],"arrow":true},{"from":[0,0],"to":[1.6,11.5],"arrow":true}],"points":[{"at":[0,0],"r":3.5},{"at":[4.8,9.6],"r":3.5}],"texts":[{"at":[3,4.6],"text":"2\\mathbf{v}","anchor":"start"},{"at":[3.5,10.9],"text":"−\\mathbf{w}","anchor":"start"},{"at":[0.55,5.8],"text":"2\\mathbf{v} − \\mathbf{w}","anchor":"end"}]}
{{< /apfigure >}}

*To find $2\mathbf{v}-\mathbf{w},$ simply add $2\mathbf{v}+(-\mathbf{w}).$*

{{< multiplechoice
  question="Using vectors $\mathbf{v}$ and $\mathbf{w}$ from the example above, sketch the vector $2\mathbf{w}-\mathbf{v}.$ Which drawing shows this vector?"
  mode="graph"
  answerIndex="3"
  hint="First sketch vectors $2\mathbf{w}$ and $-\mathbf{v}.$"
>}}
{"ariaLabel":"One arrow. From its initial point, marked with a dot, it runs to the right and rises slightly.","xMin":5,"xMax":15,"yMin":5,"yMax":15,"unit":18,"grid":false,"xAxis":false,"yAxis":false,"segments":[{"from":[5.6,9.5],"to":[14.4,10.5],"arrows":"end"}],"points":[{"at":[5.6,9.5]}]}
===OPT===
{"ariaLabel":"One arrow. From its initial point, marked with a dot, it runs steeply upward and to the left.","xMin":5,"xMax":15,"yMin":5,"yMax":15,"unit":18,"grid":false,"xAxis":false,"yAxis":false,"segments":[{"from":[12,5.7],"to":[8,14.3],"arrows":"end"}],"points":[{"at":[12,5.7]}]}
===OPT===
{"ariaLabel":"One arrow. From its initial point, marked with a dot, it runs to the left and falls slightly.","xMin":5,"xMax":15,"yMin":5,"yMax":15,"unit":18,"grid":false,"xAxis":false,"yAxis":false,"segments":[{"from":[14.4,10.5],"to":[5.6,9.5],"arrows":"end"}],"points":[{"at":[14.4,10.5]}]}
===OPT===
{"ariaLabel":"One arrow. From its initial point, marked with a dot, it runs steeply downward and to the right.","xMin":5,"xMax":15,"yMin":5,"yMax":15,"unit":18,"grid":false,"xAxis":false,"yAxis":false,"segments":[{"from":[8,14.3],"to":[12,5.7],"arrows":"end"}],"points":[{"at":[8,14.3]}]}
{{< /multiplechoice >}}

## Vector Components

Working with vectors in a plane is easier when we are working in a coordinate system. When the initial points and terminal points of vectors are given in Cartesian coordinates, computations become straightforward.

### Example: Comparing Vectors

Are $\mathbf{v}$ and $\mathbf{w}$ equivalent vectors?

a. $\mathbf{v}$ has initial point $(3,2)$ and terminal point $(7,2);$ $\mathbf{w}$ has initial point $(1,-4)$ and terminal point $(1,0)$

b. $\mathbf{v}$ has initial point $(0,0)$ and terminal point $(1,1);$ $\mathbf{w}$ has initial point $(-2,2)$ and terminal point $(-1,3)$

**Solution**

a. The vectors are each $4$ units long, but they are oriented in different directions. So $\mathbf{v}$ and $\mathbf{w}$ are not equivalent, as the figure below shows.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A grid with two vectors. Vector v starts at (3, 2) and ends at (7, 2), pointing right. Vector w starts at (1, −4) and ends at (1, 0), pointing up.","xMin":-1,"xMax":7,"yMin":-5,"yMax":4,"unit":30,"tickLabels":true,"segments":[{"from":[3,2],"to":[7,2],"arrows":"end"},{"from":[1,-4],"to":[1,0],"arrows":"end"}],"points":[{"at":[3,2]},{"at":[1,-4]}],"texts":[{"at":[5,2.3],"text":"v","bold":true,"anchor":"middle"},{"at":[1.25,-2.1],"text":"w","bold":true,"anchor":"start"}]}
{{< /apfigure >}}

*These vectors are not equivalent.*

b. Based on the figure below, and using a bit of geometry, it is clear these vectors have the same length and the same direction, so $\mathbf{v}$ and $\mathbf{w}$ are equivalent.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A grid with two vectors. Vector v starts at the origin and ends at (1, 1). Vector w starts at (−2, 2) and ends at (−1, 3).","xMin":-3,"xMax":3,"yMin":-2,"yMax":4,"unit":36,"tickLabels":true,"segments":[{"from":[0,0],"to":[1,1],"arrows":"end"},{"from":[-2,2],"to":[-1,3],"arrows":"end"}],"points":[{"at":[0,0]},{"at":[-2,2]}],"texts":[{"at":[0.85,0.35],"text":"v","bold":true,"anchor":"middle"},{"at":[-1.7,2.65],"text":"w","bold":true,"anchor":"middle"}]}
{{< /apfigure >}}

*These vectors are equivalent.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"A grid with six vectors, each starting at a dot. Vector a runs from (−7, 1) to (−6, 3). Vector b runs from (−3, 2) to (−2, 4). Vector c runs from (−5, −2) to (−2, −1). Vector d runs from (−1, 1) to (4, 2). Vector e runs from (2, −3) to (3, −1). Vector f runs from (5, 1) to (7, 4).","xMin":-8,"xMax":8,"yMin":-4,"yMax":5,"unit":22,"tickLabels":true,"yBareTicks":[1],"segments":[{"from":[-7,1],"to":[-6,3],"arrows":"end"},{"from":[-3,2],"to":[-2,4],"arrows":"end"},{"from":[-5,-2],"to":[-2,-1],"arrows":"end"},{"from":[-1,1],"to":[4,2],"arrows":"end"},{"from":[2,-3],"to":[3,-1],"arrows":"end"},{"from":[5,1],"to":[7,4],"arrows":"end"}],"points":[{"at":[-7,1]},{"at":[-3,2]},{"at":[-5,-2]},{"at":[-1,1]},{"at":[2,-3]},{"at":[5,1]}],"texts":[{"at":[-6.75,2.15],"text":"a","bold":true,"anchor":"end"},{"at":[-2.75,3.15],"text":"b","bold":true,"anchor":"end"},{"at":[-3.15,-2.1],"text":"c","bold":true,"anchor":"middle"},{"at":[1.4,1.75],"text":"d","bold":true,"anchor":"middle"},{"at":[2.25,-1.85],"text":"e","bold":true,"anchor":"end"},{"at":[5.75,2.65],"text":"f","bold":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Which of the vectors in the graph above are equivalent?"
  answer="$\mathbf{a},$ $\mathbf{b},$ and $\mathbf{e}$"
  hint="Equivalent vectors have both the same magnitude and the same direction."
>}}
$\mathbf{a},$ $\mathbf{b},$ and $\mathbf{f}$
$\mathbf{a},$ $\mathbf{b},$ and $\mathbf{e}$
$\mathbf{b},$ $\mathbf{e},$ and $\mathbf{f}$
$\mathbf{c}$ and $\mathbf{d}$
{{< /multiplechoice >}}

We have seen how to plot a vector when we are given an initial point and a terminal point. However, because a vector can be placed anywhere in a plane, it may be easier to perform calculations with a vector when its initial point coincides with the origin. We call a vector with its initial point at the origin a **standard-position vector**. Because the initial point of any vector in standard position is known to be $(0,0),$ we can describe the vector by looking at the coordinates of its terminal point. Thus, if vector $\mathbf{v}$ has its initial point at the origin and its terminal point at $(x,y),$ we write the vector in component form as

$$\mathbf{v}=\langle x,y\rangle.$$

When a vector is written in component form like this, the scalars $x$ and $y$ are called the **components** of $\mathbf{v}.$

{{< callout type="info" >}}
**Definition.** The vector with initial point $(0,0)$ and terminal point $(x,y)$ can be written in component form as

$$\mathbf{v}=\langle x,y\rangle.$$

The scalars $x$ and $y$ are called the components of $\mathbf{v}.$
{{< /callout >}}

Recall that vectors are named with lowercase letters in bold type or by drawing an arrow over their name. We have also learned that we can name a vector by its component form, with the coordinates of its terminal point in angle brackets. However, when writing the component form of a vector, it is important to distinguish between $\langle x,y\rangle$ and $(x,y).$ The first ordered pair uses angle brackets to describe a vector, whereas the second uses parentheses to describe a point in a plane. The initial point of $\langle x,y\rangle$ is $(0,0);$ the terminal point of $\langle x,y\rangle$ is $(x,y).$

When we have a vector not already in standard position, we can determine its component form in one of two ways. We can use a geometric approach, in which we sketch the vector in the coordinate plane, and then sketch an equivalent standard-position vector. Alternatively, we can find it algebraically, using the coordinates of the initial point and the terminal point. To find it algebraically, we subtract the $x$-coordinate of the initial point from the $x$-coordinate of the terminal point to get the $x$ component, and we subtract the $y$-coordinate of the initial point from the $y$-coordinate of the terminal point to get the $y$ component.

{{< callout type="info" >}}
**Rule: Component Form of a Vector**

Let $\mathbf{v}$ be a vector with initial point $(x_i,y_i)$ and terminal point $(x_t,y_t).$ Then we can express $\mathbf{v}$ in component form as $\mathbf{v}=\langle x_t-x_i,y_t-y_i\rangle.$
{{< /callout >}}

### Example: Expressing Vectors in Component Form

Express vector $\mathbf{v}$ with initial point $(-3,4)$ and terminal point $(1,2)$ in component form.

**Solution**

a. Geometric

1. Sketch the vector in the coordinate plane, as in the figure below.
2. The terminal point is 4 units to the right and 2 units down from the initial point.
3. Find the point that is 4 units to the right and 2 units down from the origin.
4. In standard position, this vector has initial point $(0,0)$ and terminal point $(4,-2)\text{:}$

$$\mathbf{v}=\langle4,-2\rangle.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A grid with two copies of the vector v. The first starts at a dot at (−3, 4) and ends at (1, 2). The second starts at the origin and ends at (4, −2). Beside each, dashed legs mark a horizontal distance of 4 units and a vertical distance of 2 units.","xMin":-4,"xMax":6,"yMin":-4,"yMax":5,"unit":34,"tickLabels":true,"xTickOffset":13,"segments":[{"from":[-3,4],"to":[1,2],"arrows":"end"},{"from":[0,0],"to":[4,-2],"arrows":"end"},{"from":[-3,4],"to":[1,4],"dashed":true},{"from":[1,4],"to":[1,2],"dashed":true},{"from":[0,0],"to":[4,0],"dashed":true},{"from":[4,0],"to":[4,-2],"dashed":true}],"points":[{"at":[-3,4]},{"at":[0,0]}],"texts":[{"at":[-1,4.3],"text":"4 units","anchor":"middle"},{"at":[1.3,2.9],"text":"2 units","anchor":"start"},{"at":[-1.2,2.55],"text":"v","bold":true,"anchor":"middle"},{"at":[2,0.3],"text":"4 units","anchor":"middle"},{"at":[4.3,-1.45],"text":"2 units","anchor":"start"},{"at":[1.8,-1.45],"text":"v","bold":true,"anchor":"middle"}]}
{{< /apfigure >}}

*These vectors are equivalent.*

b. Algebraic

In the first solution, we used a sketch of the vector to see that the terminal point lies 4 units to the right. We can accomplish this algebraically by finding the difference of the $x$-coordinates:

$$x_t-x_i=1-(-3)=4.$$

Similarly, the difference of the $y$-coordinates shows the vertical length of the vector.

$$y_t-y_i=2-4=-2.$$

So, in component form,

$$
\begin{array}{rcl}
\mathbf{v} &=& \langle x_t-x_i,y_t-y_i\rangle \\[4pt]
&=& \langle1-(-3),2-4\rangle \\[4pt]
&=& \langle4,-2\rangle.
\end{array}
$$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Vector $\mathbf{w}$ has initial point $(-4,-5)$ and terminal point $(-1,2).$ Express $\mathbf{w}$ in component form."
  answer="\langle3,7\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\langle3,7\rangle$"
  hint="You may use either the geometric or the algebraic method."
>}}

To find the magnitude of a vector, we calculate the distance between its initial point and its terminal point. The **magnitude** of vector $\mathbf{v}=\langle x,y\rangle$ is denoted $\lVert\mathbf{v}\rVert,$ or $|\mathbf{v}|,$ and can be computed using the formula

$$\lVert\mathbf{v}\rVert=\sqrt{x^2+y^2}.$$

Note that because this vector is written in component form, it is equivalent to a vector in standard position, with its initial point at the origin and terminal point $(x,y).$ Thus, it suffices to calculate the magnitude of the vector in standard position. Using the distance formula to calculate the distance between initial point $(0,0)$ and terminal point $(x,y),$ we have

$$
\begin{array}{rcl}
\lVert\mathbf{v}\rVert &=& \sqrt{(x-0)^2+(y-0)^2} \\[4pt]
&=& \sqrt{x^2+y^2}.
\end{array}
$$

Based on this formula, it is clear that for any vector $\mathbf{v},$ $\lVert\mathbf{v}\rVert\ge0,$ and $\lVert\mathbf{v}\rVert=0$ if and only if $\mathbf{v}=\mathbf{0}.$

The magnitude of a vector can also be derived using the Pythagorean theorem, as in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle. The horizontal leg is labeled x, the vertical leg is labeled y, and the hypotenuse, drawn as an arrow, is labeled the square root of x² + y².","unit":30,"segments":[{"from":[0,0],"to":[8.7,3.1],"arrow":true},{"from":[0,0],"to":[8.7,0]},{"from":[8.7,0],"to":[8.7,3.1]}],"rightAngles":[{"at":[8.7,0],"dirs":[[-1,0],[0,1]]}],"texts":[{"at":[3.9,2],"text":"√(x² + y²)","italic":true,"anchor":"end"},{"at":[4.35,-0.65],"text":"x","italic":true,"anchor":"middle"},{"at":[9.05,1.4],"text":"y","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*If you use the components of a vector to define a right triangle, the magnitude of the vector is the length of the triangle’s hypotenuse.*

We have defined scalar multiplication and vector addition geometrically. Expressing vectors in component form allows us to perform these same operations algebraically.

{{< callout type="info" >}}
**Definition.** Let $\mathbf{v}=\langle x_1,y_1\rangle$ and $\mathbf{w}=\langle x_2,y_2\rangle$ be vectors, and let $k$ be a scalar.

**Scalar multiplication:** $k\mathbf{v}=\langle kx_1,ky_1\rangle$

**Vector addition:** $\mathbf{v}+\mathbf{w}=\langle x_1,y_1\rangle+\langle x_2,y_2\rangle=\langle x_1+x_2,y_1+y_2\rangle$
{{< /callout >}}

### Example: Performing Operations in Component Form

Let $\mathbf{v}$ be the vector with initial point $(2,5)$ and terminal point $(8,13),$ and let $\mathbf{w}=\langle-2,4\rangle.$

a. Express $\mathbf{v}$ in component form and find $\lVert\mathbf{v}\rVert.$ Then, using algebra, find

b. $\mathbf{v}+\mathbf{w},$

c. $3\mathbf{v},$ and

d. $\mathbf{v}-2\mathbf{w}.$

**Solution**

a. To place the initial point of $\mathbf{v}$ at the origin, we must translate the vector $2$ units to the left and $5$ units down, as in the figure below. Using the algebraic method, we can express $\mathbf{v}$ as $\mathbf{v}=\langle8-2,13-5\rangle=\langle6,8\rangle\text{:}$

$$\lVert\mathbf{v}\rVert=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The first quadrant with a grid. Two copies of the vector v are drawn. One starts at (2, 5) and ends at (8, 13). The other starts at the origin and ends at (6, 8).","xMin":-2,"xMax":10,"yMin":-2,"yMax":14,"unit":20,"gridStep":2,"tickLabels":true,"segments":[{"from":[2,5],"to":[8,13],"arrows":"end"},{"from":[0,0],"to":[6,8],"arrows":"end"}],"points":[{"at":[2,5]},{"at":[0,0]}],"texts":[{"at":[7.6,13.1],"text":"(8, 13)","anchor":"end"},{"at":[6.3,7.75],"text":"(6, 8)","anchor":"start"},{"at":[1.85,4.1],"text":"(2, 5)","anchor":"middle"},{"at":[-0.2,0.45],"text":"(0, 0)","anchor":"end"},{"at":[4.6,9.2],"text":"v","bold":true,"anchor":"end"},{"at":[3.7,4.2],"text":"v","bold":true,"anchor":"start"}]}
{{< /apfigure >}}

*In component form, $\mathbf{v}=\langle6,8\rangle.$*

b. To find $\mathbf{v}+\mathbf{w},$ add the $x$-components and the $y$-components separately:

$$\mathbf{v}+\mathbf{w}=\langle6,8\rangle+\langle-2,4\rangle=\langle4,12\rangle.$$

c. To find $3\mathbf{v},$ multiply $\mathbf{v}$ by the scalar $k=3\text{:}$

$$3\mathbf{v}=3\cdot\langle6,8\rangle=\langle3\cdot6,3\cdot8\rangle=\langle18,24\rangle.$$

d. To find $\mathbf{v}-2\mathbf{w},$ find $-2\mathbf{w}$ and add it to $\mathbf{v}\text{:}$

$$\mathbf{v}-2\mathbf{w}=\langle6,8\rangle-2\cdot\langle-2,4\rangle=\langle6,8\rangle+\langle4,-8\rangle=\langle10,0\rangle.$$

{{< fillin
  question="Let $\mathbf{a}=\langle7,1\rangle.$ Find $\lVert\mathbf{a}\rVert.$ Enter the exact value."
  answer="5\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$\lVert\mathbf{a}\rVert=5\sqrt{2}$"
  hint="Use the Pythagorean Theorem to find $\lVert\mathbf{a}\rVert.$"
>}}

{{< fillin
  question="Let $\mathbf{b}$ be the vector with initial point $(3,2)$ and terminal point $(-1,-1).$ Express $\mathbf{b}$ in component form."
  answer="\langle-4,-3\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\mathbf{b}=\langle-4,-3\rangle$"
  hint="Subtract the coordinates of the initial point from the coordinates of the terminal point."
>}}

{{< fillin
  question="Let $\mathbf{a}=\langle7,1\rangle$ and let $\mathbf{b}$ be the vector with initial point $(3,2)$ and terminal point $(-1,-1).$ Find $3\mathbf{a}-4\mathbf{b}.$"
  answer="\langle37,15\rangle"
  answerForm="decimal"
  answerDisplay="$3\mathbf{a}-4\mathbf{b}=\langle37,15\rangle$"
  hint="To find $3\mathbf{a}-4\mathbf{b},$ start by finding the scalar multiples $3\mathbf{a}$ and $-4\mathbf{b}.$"
>}}

Now that we have established the basic rules of vector arithmetic, we can state the properties of vector operations. We will prove two of these properties. The others can be proved in a similar manner.

{{< callout type="info" >}}
**Properties of Vector Operations**

Let $\mathbf{u},$ $\mathbf{v},$ and $\mathbf{w}$ be vectors in a plane. Let $r$ and $s$ be scalars.

$$
\begin{array}{lrcll}
\text{i.} & \mathbf{u}+\mathbf{v} &=& \mathbf{v}+\mathbf{u} & \text{Commutative property} \\[4pt]
\text{ii.} & (\mathbf{u}+\mathbf{v})+\mathbf{w} &=& \mathbf{u}+(\mathbf{v}+\mathbf{w}) & \text{Associative property} \\[4pt]
\text{iii.} & \mathbf{u}+\mathbf{0} &=& \mathbf{u} & \text{Additive identity property} \\[4pt]
\text{iv.} & \mathbf{u}+(-\mathbf{u}) &=& \mathbf{0} & \text{Additive inverse property} \\[4pt]
\text{v.} & r(s\mathbf{u}) &=& (rs)\mathbf{u} & \text{Associativity of scalar multiplication} \\[4pt]
\text{vi.} & (r+s)\mathbf{u} &=& r\mathbf{u}+s\mathbf{u} & \text{Distributive property} \\[4pt]
\text{vii.} & r(\mathbf{u}+\mathbf{v}) &=& r\mathbf{u}+r\mathbf{v} & \text{Distributive property} \\[4pt]
\text{viii.} & 1\mathbf{u} &=& \mathbf{u},\ 0\mathbf{u}=\mathbf{0} & \text{Identity and zero properties}
\end{array}
$$
{{< /callout >}}

**Proof of Commutative Property**

Let $\mathbf{u}=\langle x_1,y_1\rangle$ and $\mathbf{v}=\langle x_2,y_2\rangle.$ Apply the commutative property for real numbers:

$$\mathbf{u}+\mathbf{v}=\langle x_1+x_2,y_1+y_2\rangle=\langle x_2+x_1,y_2+y_1\rangle=\mathbf{v}+\mathbf{u}.$$

□

**Proof of Distributive Property**

Apply the distributive property for real numbers:

$$
\begin{array}{rcl}
r(\mathbf{u}+\mathbf{v}) &=& r\cdot\langle x_1+x_2,y_1+y_2\rangle \\[4pt]
&=& \langle r(x_1+x_2),r(y_1+y_2)\rangle \\[4pt]
&=& \langle rx_1+rx_2,ry_1+ry_2\rangle \\[4pt]
&=& \langle rx_1,ry_1\rangle+\langle rx_2,ry_2\rangle \\[4pt]
&=& r\mathbf{u}+r\mathbf{v}.
\end{array}
$$

□

We have found the components of a vector given its initial and terminal points. In some cases, we may only have the magnitude and direction of a vector, not the points. For these vectors, we can identify the horizontal and vertical components using trigonometry, as in the figure below.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle whose hypotenuse is an arrow labeled ‖v‖. The angle θ is at the lower left, between the horizontal leg, labeled ‖v‖ cos θ, and the hypotenuse. The vertical leg on the right is labeled ‖v‖ sin θ.","unit":28,"segments":[{"from":[0,0],"to":[6.1,7.5],"arrow":true},{"from":[0,0],"to":[6.1,0]},{"from":[6.1,0],"to":[6.1,7.5]}],"rightAngles":[{"at":[6.1,0],"dirs":[[-1,0],[0,1]]}],"texts":[{"at":[2.8,4.1],"text":"‖\\mathbf{v}‖","anchor":"end"},{"at":[6.5,3.6],"text":"‖\\mathbf{v}‖ sin θ","italic":true,"anchor":"start"},{"at":[3.05,-0.85],"text":"‖\\mathbf{v}‖ cos θ","italic":true,"anchor":"middle"},{"at":[0.95,0.3],"text":"θ","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The components of a vector form the legs of a right triangle, with the vector as the hypotenuse.*

Consider the angle $\theta$ formed by the vector $\mathbf{v}$ and the positive $x$-axis. We can see from the triangle that the components of vector $\mathbf{v}$ are $\langle\lVert\mathbf{v}\rVert\cos\theta,\lVert\mathbf{v}\rVert\sin\theta\rangle.$ Therefore, given an angle and the magnitude of a vector, we can use the cosine and sine of the angle to find the components of the vector.

### Example: Finding the Component Form of a Vector Using Trigonometry

Find the component form of a vector with magnitude 4 that forms an angle of $-45^\circ$ with the $x$-axis.

**Solution**

Let $x$ and $y$ represent the components of the vector, as in the figure below. Then $x=4\cos(-45^\circ)=2\sqrt{2}$ and $y=4\sin(-45^\circ)=-2\sqrt{2}.$ The component form of the vector is $\langle2\sqrt{2},-2\sqrt{2}\rangle.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle. The horizontal leg along the top is labeled x and the vertical leg on the right, labeled y, runs down from it. The hypotenuse, an arrow labeled 4, falls from the upper left corner to the lower right, and the angle between it and the horizontal leg is marked 45°.","unit":34,"segments":[{"from":[0,0],"to":[5,-5],"arrow":true},{"from":[0,0],"to":[5,0]},{"from":[5,0],"to":[5,-5]}],"rightAngles":[{"at":[5,0],"dirs":[[-1,0],[0,-1]]}],"circles":[{"at":[0,0],"r":1.1,"from":-45,"to":0}],"texts":[{"at":[2.5,0.3],"text":"x","italic":true,"anchor":"middle"},{"at":[5.3,-2.6],"text":"y","italic":true,"anchor":"start"},{"at":[2.1,-2.9],"text":"4","anchor":"end"},{"at":[1.3,-0.75],"text":"45°","anchor":"start"}]}
{{< /apfigure >}}

*Use trigonometric ratios, $x=\lVert\mathbf{v}\rVert\cos\theta$ and $y=\lVert\mathbf{v}\rVert\sin\theta,$ to identify the components of the vector.*

{{< fillin
  question="Find the component form of vector $\mathbf{v}$ with magnitude $10$ that forms an angle of $120^\circ$ with the positive $x$-axis. Enter exact components."
  answer="\langle-5,5\sqrt{3}\rangle"
  answerForm="component-form evaluated-trig exact"
  answerDisplay="$\mathbf{v}=\langle-5,5\sqrt{3}\rangle$"
  hint="$x=\lVert\mathbf{v}\rVert\cos\theta$ and $y=\lVert\mathbf{v}\rVert\sin\theta$"
>}}

## Unit Vectors

A **unit vector** is a vector with magnitude $1.$ For any nonzero vector $\mathbf{v},$ we can use scalar multiplication to find a unit vector $\mathbf{u}$ that has the same direction as $\mathbf{v}.$ To do this, we multiply the vector by the reciprocal of its magnitude:

$$\mathbf{u}=\tfrac{1}{\lVert\mathbf{v}\rVert}\mathbf{v}.$$

Recall that when we defined scalar multiplication, we noted that $\lVert k\mathbf{v}\rVert=|k|\cdot\lVert\mathbf{v}\rVert.$ For $\mathbf{u}=\tfrac{1}{\lVert\mathbf{v}\rVert}\mathbf{v},$ it follows that $\lVert\mathbf{u}\rVert=\tfrac{1}{\lVert\mathbf{v}\rVert}(\lVert\mathbf{v}\rVert)=1.$ We say that $\mathbf{u}$ is the **unit vector in the direction of** $\mathbf{v},$ as in the figure below. The process of using scalar multiplication to find a unit vector with a given direction is called **normalization**.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two arrows that point in the same direction, up and to the right. The longer one is labeled v. The shorter one is labeled u, and a dimension line beside it marks its length as 1.","unit":30,"segments":[{"from":[0,0],"to":[5,3.18],"arrow":true},{"from":[6.9,0],"to":[9.457,1.645],"arrow":true},{"from":[6.565,0.521],"to":[9.121,2.166],"arrow":"both","gapTexts":true},{"from":[6.738,0.252],"to":[6.386,0.799]},{"from":[9.294,1.897],"to":[8.943,2.444]}],"texts":[{"at":[2.2,1.85],"text":"v","bold":true,"anchor":"end"},{"at":[8.478,0.372],"text":"u","bold":true,"anchor":"start"},{"at":[7.843,1.214],"text":"1","anchor":"middle"}]}
{{< /apfigure >}}

*The vector $\mathbf{v}$ and associated unit vector $\mathbf{u}=\tfrac{1}{\lVert\mathbf{v}\rVert}\mathbf{v}.$ In this case, $\lVert\mathbf{v}\rVert>1.$*

### Example: Finding a Unit Vector

Let $\mathbf{v}=\langle1,2\rangle.$

a. Find a unit vector with the same direction as $\mathbf{v}.$

b. Find a vector $\mathbf{w}$ with the same direction as $\mathbf{v}$ such that $\lVert\mathbf{w}\rVert=7.$

**Solution**

a. First, find the magnitude of $\mathbf{v},$ then divide the components of $\mathbf{v}$ by the magnitude:

$$\lVert\mathbf{v}\rVert=\sqrt{1^2+2^2}=\sqrt{1+4}=\sqrt{5}$$

$$\mathbf{u}=\tfrac{1}{\lVert\mathbf{v}\rVert}\mathbf{v}=\tfrac{1}{\sqrt{5}}\langle1,2\rangle=\left\langle\tfrac{1}{\sqrt{5}},\tfrac{2}{\sqrt{5}}\right\rangle.$$

b. The vector $\mathbf{u}$ is in the same direction as $\mathbf{v}$ and $\lVert\mathbf{u}\rVert=1.$ Use scalar multiplication to increase the length of $\mathbf{u}$ without changing direction:

$$\mathbf{w}=7\mathbf{u}=7\left\langle\tfrac{1}{\sqrt{5}},\tfrac{2}{\sqrt{5}}\right\rangle=\left\langle\tfrac{7}{\sqrt{5}},\tfrac{14}{\sqrt{5}}\right\rangle.$$

{{< fillin
  question="Let $\mathbf{v}=\langle9,2\rangle.$ Find a vector with magnitude $5$ in the opposite direction as $\mathbf{v}.$ Enter exact components."
  answer="\langle-\frac{45}{\sqrt{85}},-\frac{10}{\sqrt{85}}\rangle"
  answerForm="exact"
  answerDisplay="$\left\langle-\tfrac{45}{\sqrt{85}},-\tfrac{10}{\sqrt{85}}\right\rangle$"
  hint="First, find a unit vector in the same direction as $\mathbf{v}.$"
>}}

We have seen how convenient it can be to write a vector in component form. Sometimes, though, it is more convenient to write a vector as a sum of a horizontal vector and a vertical vector. To make this easier, let’s look at standard unit vectors. The **standard unit vectors** are the vectors $\mathbf{i}=\langle1,0\rangle$ and $\mathbf{j}=\langle0,1\rangle,$ shown in the figure below.

{{< apfigure kind="figure" >}}
{"ariaLabel":"The x- and y-axes. From the origin, one heavy arrow, the vector labeled i = ⟨1, 0⟩, points right along the x-axis, and another of the same length, the vector labeled j = ⟨0, 1⟩, points up along the y-axis.","unit":32,"segments":[{"from":[-0.8,0],"to":[0,0]},{"from":[3.3,0],"to":[7.6,0],"arrow":true},{"from":[0,-0.8],"to":[0,0]},{"from":[0,3.3],"to":[0,5.4],"arrow":true},{"from":[0,0],"to":[3.4,0],"arrow":true},{"from":[0,0],"to":[0,3.4],"arrow":true}],"polygons":[{"points":[[0,-0.022],[3.12,-0.022],[3.12,0.022],[0,0.022]]},{"points":[[-0.022,0],[0.022,0],[0.022,3.12],[-0.022,3.12]]}],"texts":[{"at":[1.8,-0.65],"text":"\\mathbf{i} = ⟨1, 0⟩","anchor":"middle"},{"at":[-0.25,1.7],"text":"\\mathbf{j} = ⟨0, 1⟩","anchor":"end"},{"at":[7.5,-0.6],"text":"x","italic":true,"anchor":"middle"},{"at":[-0.3,5.2],"text":"y","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*The standard unit vectors $\mathbf{i}$ and $\mathbf{j}.$*

By applying the properties of vectors, it is possible to express any vector in terms of $\mathbf{i}$ and $\mathbf{j}$ in what we call a **linear combination**:

$$\mathbf{v}=\langle x,y\rangle=\langle x,0\rangle+\langle0,y\rangle=x\langle1,0\rangle+y\langle0,1\rangle=x\mathbf{i}+y\mathbf{j}.$$

Thus, $\mathbf{v}$ is the sum of a horizontal vector with magnitude $|x|,$ and a vertical vector with magnitude $|y|,$ as in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle made of three arrows. The horizontal arrow is labeled xi, the vertical arrow at its right end is labeled yj, and the hypotenuse, an arrow from the start of xi to the tip of yj, is labeled v.","unit":34,"segments":[{"from":[0,0],"to":[5,0],"arrow":true},{"from":[5,0],"to":[5,3.2],"arrow":true},{"from":[0,0],"to":[5,3.2],"arrow":true}],"texts":[{"at":[2.3,1.95],"text":"v","bold":true,"anchor":"end"},{"at":[2.5,-0.6],"text":"x\\mathbf{i}","italic":true,"anchor":"middle"},{"at":[5.3,1.4],"text":"y\\mathbf{j}","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The vector $\mathbf{v}$ is the sum of $x\mathbf{i}$ and $y\mathbf{j}.$*

*Source note:* the source gives the two magnitudes as $x$ and $y.$ A component can be negative and a magnitude cannot, so the magnitudes are the absolute values.

### Example: Using Standard Unit Vectors

a. Express the vector $\mathbf{w}=\langle3,-4\rangle$ in terms of standard unit vectors.

b. Vector $\mathbf{u}$ is a unit vector that forms an angle of $60^\circ$ with the positive $x$-axis. Use standard unit vectors to describe $\mathbf{u}.$

**Solution**

a. Resolve vector $\mathbf{w}$ into a vector with a zero $y$-component and a vector with a zero $x$-component:

$$\mathbf{w}=\langle3,-4\rangle=3\mathbf{i}-4\mathbf{j}.$$

b. Because $\mathbf{u}$ is a unit vector, the terminal point lies on the unit circle when the vector is placed in standard position, as in the figure below.

$$
\begin{array}{rcl}
\mathbf{u} &=& \langle\cos60^\circ,\sin60^\circ\rangle \\[4pt]
&=& \left\langle\tfrac{1}{2},\tfrac{\sqrt{3}}{2}\right\rangle \\[4pt]
&=& \tfrac{1}{2}\mathbf{i}+\tfrac{\sqrt{3}}{2}\mathbf{j}.
\end{array}
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A dashed unit circle centered at the origin. A vector of length 1 runs from the origin to a point on the circle in the first quadrant labeled (cos θ, sin θ), making an angle θ with the positive x-axis. A horizontal segment labeled cos θ and a vertical segment labeled sin θ complete a right triangle under the vector.","xMin":-1.12,"xMax":1.12,"yMin":-1.12,"yMax":1.12,"unit":130,"grid":false,"tickLabels":"y","tickStep":0.5,"yBareTicks":[-0.5,0.5],"yTickSides":[{"at":1,"side":"ne"},{"at":-1,"side":"se"}],"xMarks":[{"at":-0.5},{"at":0.5}],"xLabel":"","yLabel":"","circles":[{"at":[0,0],"r":1,"dashed":true}],"segments":[{"from":[0,0],"to":[0.5,0.866],"arrows":"end"},{"from":[0,0],"to":[0.5,0]},{"from":[0.5,0],"to":[0.5,0.866]}],"points":[{"at":[0,0]},{"at":[1,0]},{"at":[0.5,0.866]}],"texts":[{"at":[0.54,0.95],"text":"(cos θ, sin θ)","italic":true,"anchor":"start"},{"at":[0.2,0.46],"text":"1","anchor":"end"},{"at":[0.17,0.07],"text":"θ","italic":true,"anchor":"middle"},{"at":[0.25,-0.13],"text":"cos θ","italic":true,"anchor":"middle"},{"at":[0.54,0.4],"text":"sin θ","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The terminal point of $\mathbf{u}$ lies on the unit circle $(\cos\theta,\sin\theta).$*

*Source note:* the source numbers the lowest point of the circle “1” on the $y$-axis; that point is at $y=-1,$ and the figure here numbers it so.

{{< fillin
  question="Let $\mathbf{a}=\langle16,-11\rangle.$ Express $\mathbf{a}$ in terms of the standard unit vectors. Enter the vector using the standard unit vectors $\mathbf{i}$ and $\mathbf{j}$."
  answer="16i-11j"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\mathbf{a}=16\mathbf{i}-11\mathbf{j}$"
  hint="Split the vector into a horizontal vector and a vertical vector."
>}}

{{< fillin
  question="Let $\mathbf{b}$ be a unit vector that forms an angle of $225^\circ$ with the positive $x$-axis. Express $\mathbf{b}$ in terms of the standard unit vectors. Enter exact components. Enter the vector using the standard unit vectors $\mathbf{i}$ and $\mathbf{j}$."
  answer="-\frac{\sqrt{2}}{2}i-\frac{\sqrt{2}}{2}j"
  answerForm="unit-vector-form evaluated-trig exact"
  answerDisplay="$\mathbf{b}=-\tfrac{\sqrt{2}}{2}\mathbf{i}-\tfrac{\sqrt{2}}{2}\mathbf{j}$"
  hint="Use sine and cosine to find the components of $\mathbf{b}.$"
>}}

## Applications of Vectors

Because vectors have both direction and magnitude, they are valuable tools for solving problems involving such applications as motion and **force**. Recall the boat example and the quarterback example we described earlier. Here we look at two other examples in detail.

### Example: Finding Resultant Force

Jane’s car is stuck in the mud. Lisa and Jed come along in a truck to help pull her out. They attach one end of a tow strap to the front of the car and the other end to the truck’s trailer hitch, and the truck starts to pull. Meanwhile, Jane and Jed get behind the car and push. The truck generates a horizontal force of $300$ lb on the car. Jane and Jed are pushing at a slight upward angle and generate a force of $150$ lb on the car. These forces can be represented by vectors, as shown in the figure below. The angle between these vectors is $15^\circ.$ Find the resultant force (the vector sum) and give its magnitude to the nearest tenth of a pound and its direction angle from the positive $x$-axis.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A dot labeled car with two arrows starting from it. One, labeled 300 lb, points horizontally to the right. The other, labeled 150 lb, is half as long and points up to the right at an angle of 15° to the first.","unit":36,"segments":[{"from":[0,0],"to":[8,0],"arrow":true},{"from":[0,0],"to":[3.864,1.035],"arrow":true}],"points":[{"at":[0,0],"r":3.5}],"texts":[{"at":[-0.3,-0.1],"text":"car","anchor":"end"},{"at":[4.6,-0.6],"text":"300 lb","anchor":"middle"},{"at":[1.8,0.85],"text":"150 lb","anchor":"middle"},{"at":[3.3,0.25],"text":"15°","anchor":"middle"}]}
{{< /apfigure >}}

*Two forces acting on a car in different directions.*

**Solution**

To find the effect of combining the two forces, add their representative vectors. First, express each vector in component form or in terms of the standard unit vectors. For this purpose, it is easiest if we align one of the vectors with the positive $x$-axis. The horizontal vector, then, has initial point $(0,0)$ and terminal point $(300,0).$ It can be expressed as $\langle300,0\rangle$ or $300\mathbf{i}.$

The second vector has magnitude $150$ and makes an angle of $15^\circ$ with the first, so we can express it as $\langle150\cos(15^\circ),150\sin(15^\circ)\rangle,$ or $150\cos(15^\circ)\mathbf{i}+150\sin(15^\circ)\mathbf{j}.$ Then, the sum of the vectors, or resultant vector, is $\mathbf{r}=\langle300,0\rangle+\langle150\cos(15^\circ),150\sin(15^\circ)\rangle,$ and we have

$$
\begin{array}{rcl}
\lVert\mathbf{r}\rVert &=& \sqrt{(300+150\cos(15^\circ))^2+(150\sin(15^\circ))^2} \\[4pt]
&\approx& 446.6.
\end{array}
$$

The angle $\theta$ made by $\mathbf{r}$ and the positive $x$-axis has $\tan\theta=\tfrac{150\sin15^\circ}{(300+150\cos15^\circ)}\approx0.09,$ so $\theta\approx\tan^{-1}(0.09)\approx5^\circ,$ which means the resultant force $\mathbf{r}$ has an angle of $5^\circ$ above the horizontal axis.

### Example: Finding Resultant Velocity

An airplane flies due west at an airspeed of $425$ mph. The wind is blowing from the northeast at $40$ mph. What is the ground speed of the airplane? What is the bearing of the airplane?

**Solution**

Let’s start by sketching the situation described, as in the figure below.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A dot labeled airplane with two arrows starting from it. One, labeled 425 mph, points left. The other, labeled 40 mph, is shorter and points down to the left. The angle between them is marked 45°.","unit":36,"segments":[{"from":[0,0],"to":[-5.9,0],"arrow":true},{"from":[0,0],"to":[-1.72,-1.72],"arrow":true}],"points":[{"at":[0,0],"r":3.5}],"texts":[{"at":[0.3,-0.1],"text":"airplane","anchor":"start"},{"at":[-3.2,0.3],"text":"425 mph","anchor":"middle"},{"at":[-1.05,-0.6],"text":"45°","anchor":"end"},{"at":[-0.7,-1.3],"text":"40 mph","anchor":"start"}]}
{{< /apfigure >}}

*Initially, the plane travels due west. The wind is from the northeast, so it is blowing to the southwest. The angle between the plane’s course and the wind is $45^\circ.$ (Figure not drawn to scale.)*

Set up a sketch so that the initial points of the vectors lie at the origin. Then, the plane’s velocity vector is $\mathbf{p}=-425\mathbf{i}.$ The vector describing the wind makes an angle of $225^\circ$ with the positive $x$-axis:

$$\mathbf{w}=\langle40\cos(225^\circ),40\sin(225^\circ)\rangle=\left\langle-\tfrac{40}{\sqrt{2}},-\tfrac{40}{\sqrt{2}}\right\rangle=-\tfrac{40}{\sqrt{2}}\mathbf{i}-\tfrac{40}{\sqrt{2}}\mathbf{j}.$$

When the airspeed and the wind act together on the plane, we can add their vectors to find the resultant velocity:

$$\mathbf{p}+\mathbf{w}=-425\mathbf{i}+\left(-\tfrac{40}{\sqrt{2}}\mathbf{i}-\tfrac{40}{\sqrt{2}}\mathbf{j}\right)=\left(-425-\tfrac{40}{\sqrt{2}}\right)\mathbf{i}-\tfrac{40}{\sqrt{2}}\mathbf{j}.$$

*Source note:* the source calls this sum the resultant force; both vectors are velocities, and so is their sum.

The magnitude of the resultant vector shows the effect of the wind on the ground speed of the airplane:

$$\lVert\mathbf{p}+\mathbf{w}\rVert=\sqrt{\left(-425-\tfrac{40}{\sqrt{2}}\right)^2+\left(-\tfrac{40}{\sqrt{2}}\right)^2}\approx454.17\ \text{mph}$$

As a result of the wind, the plane is traveling at approximately $454$ mph relative to the ground.

To determine the bearing of the airplane, we want to find the direction of the vector $\mathbf{p}+\mathbf{w}\text{:}$

$$
\begin{array}{rcl}
\tan\theta &=& \cfrac{-\tfrac{40}{\sqrt{2}}}{\left(-425-\tfrac{40}{\sqrt{2}}\right)}\approx0.06 \\[4pt]
\theta &\approx& 3.57^\circ.
\end{array}
$$

The overall direction of the plane is $3.57^\circ$ south of west.

{{< fillin
  question="An airplane flies due north at an airspeed of $550$ mph. The wind is blowing from the northwest at $50$ mph. What is the ground speed of the airplane? Enter the ground speed in miles per hour, rounded to the nearest integer."
  answer="516"
  answerForm="decimal"
  answerDisplay="Approximately $516$ mph"
  hint="Sketch the vectors with the same initial point and find their sum."
>}}

## Key concepts

- Vectors are used to represent quantities that have both magnitude and direction.
- We can add vectors by using the parallelogram method or the triangle method to find the sum. We can multiply a vector by a scalar to change its length or give it the opposite direction.
- Subtraction of vectors is defined in terms of adding the negative of the vector.
- A vector is written in component form as $\mathbf{v}=\langle x,y\rangle.$
- The magnitude of a vector is a scalar: $\lVert\mathbf{v}\rVert=\sqrt{x^2+y^2}.$
- A unit vector $\mathbf{u}$ has magnitude $1$ and can be found by dividing a vector by its magnitude: $\mathbf{u}=\tfrac{1}{\lVert\mathbf{v}\rVert}\mathbf{v}.$ The standard unit vectors are $\mathbf{i}=\langle1,0\rangle$ and $\mathbf{j}=\langle0,1\rangle.$ A vector $\mathbf{v}=\langle x,y\rangle$ can be expressed in terms of the standard unit vectors as $\mathbf{v}=x\mathbf{i}+y\mathbf{j}.$
- Vectors are often used in physics and engineering to represent forces and velocities, among other quantities.

## Key terms

- **component** — a scalar that describes either the vertical or horizontal direction of a vector
- **equivalent vectors** — vectors that have the same magnitude and the same direction
- **initial point** — the starting point of a vector
- **magnitude** — the length of a vector
- **normalization** — using scalar multiplication to find a unit vector with a given direction
- **parallelogram method** — a method for finding the sum of two vectors; position the vectors so they share the same initial point; the vectors then form two adjacent sides of a parallelogram; the sum of the vectors is the diagonal of that parallelogram
- **scalar** — a real number
- **scalar multiplication** — a vector operation that defines the product of a scalar and a vector
- **standard-position vector** — a vector with initial point $(0,0)$
- **standard unit vectors** — unit vectors along the coordinate axes: $\mathbf{i}=\langle1,0\rangle,$ $\mathbf{j}=\langle0,1\rangle$
- **terminal point** — the endpoint of a vector
- **triangle inequality** — the length of any side of a triangle is less than the sum of the lengths of the other two sides
- **triangle method** — a method for finding the sum of two vectors; position the vectors so the terminal point of one vector is the initial point of the other; these vectors then form two sides of a triangle; the sum of the vectors is the vector that forms the third side; the initial point of the sum is the initial point of the first vector; the terminal point of the sum is the terminal point of the second vector
- **unit vector** — a vector with magnitude $1$
- **vector** — a mathematical object that has both magnitude and direction
- **vector addition** — a vector operation that defines the sum of two vectors
- **vector difference** — the vector difference $\mathbf{v}-\mathbf{w}$ is defined as $\mathbf{v}+(-\mathbf{w})=\mathbf{v}+(-1)\mathbf{w}$
- **vector sum** — the sum of two vectors, $\mathbf{v}$ and $\mathbf{w},$ can be constructed graphically by placing the initial point of $\mathbf{w}$ at the terminal point of $\mathbf{v};$ then the vector sum $\mathbf{v}+\mathbf{w}$ is the vector with an initial point that coincides with the initial point of $\mathbf{v},$ and with a terminal point that coincides with the terminal point of $\mathbf{w}$
- **zero vector** — the vector with both initial point and terminal point $(0,0)$

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Describe a plane vector, using correct notation

{{< fillin
  question="Calculate the coordinates of point $D$ such that $ABCD$ is a parallelogram, with $A(1,1),$ $B(2,4),$ and $C(7,4).$ Enter the coordinates of $D$ as an ordered pair."
  answer="(6,1)"
  answerForm="decimal"
  answerDisplay="$D(6,1)$"
  hint="Opposite sides of a parallelogram, traced in the same direction, are equivalent vectors. Which vector must $\overrightarrow{AD}$ be equivalent to?"
>}}

{{< fillin
  question="Vector $\mathbf{u}=5\sqrt{2}\,\mathbf{i}-5\sqrt{2}\,\mathbf{j}$ is given. Find the angle $\theta\in[0,2\pi)$ that vector $\mathbf{u}$ makes with the positive direction of the $x$-axis, in a counter-clockwise direction. Enter the exact value in radians."
  answer="\frac{7\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\theta=\tfrac{7\pi}{4}$"
  hint="Place $\mathbf{u}$ in standard position, decide which quadrant its terminal point is in, and compare the sizes of its two components."
>}}

{{< selfcheck question="Consider $f$ and $g$ two functions defined on the same set of real numbers $D.$ Let $\mathbf{a}=\langle x,f(x)\rangle$ and $\mathbf{b}=\langle x,g(x)\rangle$ be two vectors that describe the graphs of the functions, where $x\in D.$ Show that if the graphs of the functions $f$ and $g$ do not intersect, then the vectors $\mathbf{a}$ and $\mathbf{b}$ are not equivalent." hint="Ask what it says about $f(x)$ and $g(x)$ that the graphs share no point, and compare the vectors one component at a time." >}}
The graphs do not intersect, so $f(x)\ne g(x)$ for every $x$ in $D,$ and the second components of the vectors are not equal. The components of $\mathbf{a}=\langle x,f(x)\rangle$ and $\mathbf{b}=\langle x,g(x)\rangle$ are not equal, so the vectors are not equivalent.
===CHECKS===
The graphs do not intersect, so f(x) ≠ g(x) for every x in D
The second components of the vectors are not equal
So the vectors are not equivalent
{{< /selfcheck >}}

### Perform basic vector operations (scalar multiplication, addition, subtraction)

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the vector $\overrightarrow{PQ}+\overrightarrow{PR}.$ Enter the vector in component form."
  answer="\langle0,6\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\overrightarrow{PQ}+\overrightarrow{PR}=\langle0,6\rangle$"
  hint="Find the components of $\overrightarrow{PQ}$ and of $\overrightarrow{PR}$ first, then combine matching components."
>}}

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the vector $\overrightarrow{PQ}+\overrightarrow{PR}.$ Enter the vector using the standard unit vectors $\mathbf{i}$ and $\mathbf{j}$."
  answer="6j"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\overrightarrow{PQ}+\overrightarrow{PR}=6\mathbf{j}$"
  hint="The first component multiplies $\mathbf{i}$ and the second multiplies $\mathbf{j}.$"
>}}

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the vector $2\overrightarrow{PQ}-2\overrightarrow{PR}.$ Enter the vector in component form."
  answer="\langle8,-4\rangle"
  answerForm="component-form decimal"
  answerDisplay="$2\overrightarrow{PQ}-2\overrightarrow{PR}=\langle8,-4\rangle$"
  hint="Find the components of each vector, multiply each vector by its scalar, then combine matching components."
>}}

{{< fillin
  question="Determine the vector sum $\mathbf{a}+\mathbf{b},$ where $\mathbf{a}=2\mathbf{i}+\mathbf{j}$ and $\mathbf{b}=\mathbf{i}+3\mathbf{j}.$ Enter the vector in component form."
  answer="\langle3,4\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\mathbf{a}+\mathbf{b}=\langle3,4\rangle$"
  hint="Read the components of each vector from its coefficients, then combine matching components."
>}}

{{< fillin
  question="Find the vector difference $\mathbf{a}-\mathbf{b},$ where $\mathbf{a}=2\mathbf{i}+\mathbf{j}$ and $\mathbf{b}=\mathbf{i}+3\mathbf{j}.$ Enter the vector in component form."
  answer="\langle1,-2\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\mathbf{a}-\mathbf{b}=\langle1,-2\rangle$"
  hint="Subtracting a vector is adding its negative."
>}}

{{< fillin
  question="Determine the vector $2\mathbf{a},$ where $\mathbf{a}=2\mathbf{i}+\mathbf{j}.$ Enter the vector in component form."
  answer="\langle4,2\rangle"
  answerForm="component-form decimal"
  answerDisplay="$2\mathbf{a}=\langle4,2\rangle$"
  hint="A scalar multiplies every component of the vector."
>}}

{{< fillin
  question="Determine the vector $-\mathbf{b},$ where $\mathbf{b}=\mathbf{i}+3\mathbf{j}.$ Enter the vector in component form."
  answer="\langle-1,-3\rangle"
  answerForm="component-form decimal"
  answerDisplay="$-\mathbf{b}=\langle-1,-3\rangle$"
  hint="Treat $-\mathbf{b}$ as a scalar multiple of $\mathbf{b}.$"
>}}

{{< fillin
  question="Determine the vector $2\mathbf{a}-\mathbf{b},$ where $\mathbf{a}=2\mathbf{i}+\mathbf{j}$ and $\mathbf{b}=\mathbf{i}+3\mathbf{j}.$ Enter the vector in component form."
  answer="\langle3,-1\rangle"
  answerForm="component-form decimal"
  answerDisplay="$2\mathbf{a}-\mathbf{b}=\langle3,-1\rangle$"
  hint="Do the scalar multiplication first, then the subtraction."
>}}

{{< fillin
  question="Let $\mathbf{u}$ and $\mathbf{v}$ be two nonzero vectors that are not parallel. Consider the vectors $\mathbf{a}=4\mathbf{u}+5\mathbf{v}$ and $\mathbf{b}=\mathbf{u}+2\mathbf{v}$ defined in terms of $\mathbf{u}$ and $\mathbf{v}.$ Find the scalar $\lambda$ such that vectors $\mathbf{a}+\lambda\mathbf{b}$ and $\mathbf{u}-\mathbf{v}$ are equivalent."
  answer="-3"
  answerForm="decimal"
  answerDisplay="$\lambda=-3$"
  hint="Collect the terms of $\mathbf{a}+\lambda\mathbf{b}$ in $\mathbf{u}$ and in $\mathbf{v},$ and match each coefficient with the one in $\mathbf{u}-\mathbf{v}.$"
>}}

*Source note:* the source says only that $\mathbf{u}$ and $\mathbf{v}$ are nonequivalent. Two nonequivalent vectors can still be parallel, and then more than one scalar can work (with $\mathbf{u}=-2\mathbf{v},$ every scalar does), so the exercise above says that they are not parallel.

### Express a vector in component form

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the vector $\overrightarrow{PQ}.$ Enter the vector in component form."
  answer="\langle2,2\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\overrightarrow{PQ}=\langle2,2\rangle$"
  hint="The first letter in the name is the initial point. Subtract its coordinates from those of the terminal point."
>}}

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the vector $\overrightarrow{PQ}.$ Enter the vector using the standard unit vectors $\mathbf{i}$ and $\mathbf{j}$."
  answer="2i+2j"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\overrightarrow{PQ}=2\mathbf{i}+2\mathbf{j}$"
  hint="The first component multiplies $\mathbf{i}$ and the second multiplies $\mathbf{j}.$"
>}}

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the vector $\overrightarrow{QP}.$ Enter the vector using the standard unit vectors $\mathbf{i}$ and $\mathbf{j}$."
  answer="-2i-2j"
  answerForm="unit-vector-form decimal"
  answerDisplay="$\overrightarrow{QP}=-2\mathbf{i}-2\mathbf{j}$"
  hint="Check which of the two points is the initial point before you subtract."
>}}

{{< fillin
  question="Consider the vector $\mathbf{a}(t)=\langle\cos t,\sin t\rangle$ with components that depend on a real number $t.$ As the number $t$ varies, the components of $\mathbf{a}(t)$ change as well, depending on the functions that define them. Write the vector $\mathbf{a}(0)$ in component form."
  answer="\langle1,0\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\mathbf{a}(0)=\langle1,0\rangle$"
  hint="Substitute the value of $t$ into both components and evaluate."
>}}

{{< fillin
  question="Consider the vector $\mathbf{a}(t)=\langle\cos t,\sin t\rangle$ with components that depend on a real number $t.$ As the number $t$ varies, the components of $\mathbf{a}(t)$ change as well, depending on the functions that define them. Write the vector $\mathbf{a}(\pi)$ in component form."
  answer="\langle-1,0\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\mathbf{a}(\pi)=\langle-1,0\rangle$"
  hint="Substitute the value of $t$ into both components and evaluate."
>}}

{{< fillin
  question="Find the component form of vector $\mathbf{u},$ given its magnitude $\lVert\mathbf{u}\rVert=2$ and the angle $\theta=30^\circ$ the vector makes with the positive $x$-axis. Enter exact components."
  answer="\langle\sqrt{3},1\rangle"
  answerForm="component-form evaluated-trig exact"
  answerDisplay="$\mathbf{u}=\langle\sqrt{3},1\rangle$"
  hint="Multiply the magnitude by the cosine of the angle for one component and by the sine for the other."
>}}

{{< fillin
  question="Find the component form of vector $\mathbf{u},$ given its magnitude $\lVert\mathbf{u}\rVert=5$ and the angle $\theta=\tfrac{\pi}{2}$ the vector makes with the positive $x$-axis. Enter exact components."
  answer="\langle0,5\rangle"
  answerForm="component-form evaluated-trig exact"
  answerDisplay="$\mathbf{u}=\langle0,5\rangle$"
  hint="Picture where a vector at this angle points, or use the cosine and sine of the angle."
>}}

{{< fillin
  question="Find the component form of vector $\mathbf{u},$ given its magnitude $\lVert\mathbf{u}\rVert=10$ and the angle $\theta=\tfrac{5\pi}{6}$ the vector makes with the positive $x$-axis. Enter exact components."
  answer="\langle-5\sqrt{3},5\rangle"
  answerForm="component-form evaluated-trig exact"
  answerDisplay="$\mathbf{u}=\langle-5\sqrt{3},5\rangle$"
  hint="Decide which quadrant the angle is in, and so the sign of each component, before you use the reference angle."
>}}

### Explain the formula for the magnitude of a vector

{{< fillin
  question="The vector $\mathbf{v}$ has initial point $P(1,0)$ and terminal point $Q$ that is on the $y$-axis and above the initial point. Find the coordinates of terminal point $Q$ such that the magnitude of the vector $\mathbf{v}$ is $\sqrt{5}.$ Enter the coordinates of $Q$ as an ordered pair."
  answer="(0,2)"
  answerForm="decimal"
  answerDisplay="$Q(0,2)$"
  hint="A point on the $y$-axis has the form $(0,y).$ Write the magnitude of $\mathbf{v}$ in terms of $y.$"
>}}

{{< fillin
  question="Let $\mathbf{a}$ be a standard-position vector with terminal point $(-2,-4).$ Let $\mathbf{b}$ be a vector with initial point $(1,2)$ and terminal point $(-1,4).$ Find the magnitude of vector $-3\mathbf{a}+\mathbf{b}-4\mathbf{i}+\mathbf{j}.$"
  answer="15"
  answerForm="decimal"
  answerDisplay="$15$"
  hint="Write all four vectors in component form and add them before you use the formula for the magnitude."
>}}

### Express a vector in terms of unit vectors

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the unit vector in the direction of $\overrightarrow{PQ}.$ Enter exact components. Enter the vector in component form."
  answer="\langle\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}}\rangle"
  answerForm="component-form exact"
  answerDisplay="$\left\langle\tfrac{1}{\sqrt{2}},\tfrac{1}{\sqrt{2}}\right\rangle$"
  hint="Find the components of $\overrightarrow{PQ}$ and its magnitude, then divide each component by the magnitude."
>}}

{{< fillin
  question="Consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the unit vector in the direction of $\overrightarrow{PQ}.$ Enter exact components. Enter the vector using the standard unit vectors $\mathbf{i}$ and $\mathbf{j}$."
  answer="\frac{1}{\sqrt{2}}i+\frac{1}{\sqrt{2}}j"
  answerForm="unit-vector-form exact"
  answerDisplay="$\tfrac{1}{\sqrt{2}}\mathbf{i}+\tfrac{1}{\sqrt{2}}\mathbf{j}$"
  hint="The first component multiplies $\mathbf{i}$ and the second multiplies $\mathbf{j}.$"
>}}

{{< fillin
  question="A vector $\mathbf{v}$ has initial point $(-1,-3)$ and terminal point $(2,1).$ Find the unit vector in the direction of $\mathbf{v}.$ Express the answer in component form."
  answer="\langle\frac{3}{5},\frac{4}{5}\rangle"
  answerForm="component-form decimal-or-fraction"
  answerDisplay="$\left\langle\tfrac{3}{5},\tfrac{4}{5}\right\rangle$"
  hint="Write $\mathbf{v}$ in component form, find its magnitude, and divide."
>}}

{{< fillin
  question="Find vector $\mathbf{v}$ with the given magnitude and in the same direction as vector $\mathbf{u}\text{:}$ $\lVert\mathbf{v}\rVert=7,$ $\mathbf{u}=\langle3,4\rangle.$"
  answer="\langle\frac{21}{5},\frac{28}{5}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{v}=\left\langle\tfrac{21}{5},\tfrac{28}{5}\right\rangle$"
  hint="Find the unit vector in the direction of $\mathbf{u}$ first, then scale it to the length you want."
>}}

{{< fillin
  question="Find vector $\mathbf{v}$ with the given magnitude and in the same direction as vector $\mathbf{u}\text{:}$ $\lVert\mathbf{v}\rVert=7,$ $\mathbf{u}=\langle3,-5\rangle.$ Enter exact components."
  answer="\langle\frac{21\sqrt{34}}{34},-\frac{35\sqrt{34}}{34}\rangle"
  answerForm="exact"
  answerDisplay="$\mathbf{v}=\left\langle\tfrac{21\sqrt{34}}{34},-\tfrac{35\sqrt{34}}{34}\right\rangle$"
  hint="Find the unit vector in the direction of $\mathbf{u}$ first, then scale it to the length you want."
>}}

For the following exercises, let $P(x_0,f(x_0))$ be a fixed point on the graph of the differentiable function $f$ with a domain that is the set of real numbers.

{{< multiplechoice
  question="Determine the real number $z_0$ such that point $Q(x_0+1,z_0)$ is situated on the line tangent to the graph of $f$ at point $P(x_0,f(x_0)).$"
  answer="$z_0=f(x_0)+f'(x_0)$"
  hint="Write the equation of the tangent line at $P,$ then find its height at the $x$-coordinate of $Q.$"
>}}
$z_0=f(x_0+1)+f'(x_0)$
$z_0=f(x_0)+(x_0+1)f'(x_0)$
$z_0=f(x_0+1)+(x_0+1)f'(x_0)$
$z_0=f(x_0)+f'(x_0)$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Point $Q(x_0+1,z_0)$ is situated on the line tangent to the graph of $f$ at point $P(x_0,f(x_0)).$ Determine the unit vector $\mathbf{u}$ with initial point $P$ in the direction of vector $\overrightarrow{PQ}.$"
  answer="$\mathbf{u}=\tfrac{1}{\sqrt{1+[f'(x_0)]^2}}\langle1,f'(x_0)\rangle$"
  hint="Write $\overrightarrow{PQ}$ in component form, using the slope of the tangent line, then normalize it."
>}}
$\mathbf{u}=\tfrac{1}{1+[f'(x_0)]^2}\langle f'(x_0),1\rangle$
$\mathbf{u}=\tfrac{1}{\sqrt{1+[f'(x_0)]^2}}\langle1,f'(x_0)\rangle$
$\mathbf{u}=\tfrac{1}{1+[f'(x_0)]^2}\langle1,f'(x_0)\rangle$
$\mathbf{u}=\tfrac{1}{\sqrt{1+[f'(x_0)]^2}}\langle f'(x_0),1\rangle$
{{< /multiplechoice >}}

### Give two examples of vector quantities

{{< apfigure kind="graph" >}}
{"ariaLabel":"The path of a thrown football, a curve that rises to the right, levels off, and comes down. A dot on the rising part is labeled football. An arrow at the start of the path shows the initial velocity, pointing up to the right.","xMin":0.5,"xMax":12.3,"yMin":0.6,"yMax":3.6,"unit":30,"grid":false,"xAxis":false,"yAxis":false,"quadratics":[{"a":-0.04328,"b":0.66391,"c":0.37937,"from":1,"to":11.8,"arrows":false}],"segments":[{"from":[1,1],"to":[4.2,2.8475],"arrows":"end"}],"points":[{"at":[5.6,2.74]}],"texts":[{"at":[5.9,2.2],"text":"football","anchor":"start"}]}
{{< /apfigure >}}

{{< fillin
  question="The speed of an object is the magnitude of its related velocity vector. A football thrown by a quarterback has an initial speed of $70$ mph and an angle of elevation of $30^\circ.$ Determine the velocity vector in mph and express it in component form. Round each component to two decimal places."
  answer="\langle60.62,35\rangle"
  answerForm="component-form decimal"
  answerDisplay="$\langle60.62,35\rangle$"
  hint="The speed is the magnitude and the angle of elevation is the direction. Use cosine for the horizontal component and sine for the vertical one."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A vector from the origin of a pair of axes into the first quadrant, labeled v₀ = 1,500 ft/sec. The angle between the vector and the positive x-axis is marked 60°.","unit":34,"segments":[{"from":[-1.6,0],"to":[6.6,0],"arrow":true},{"from":[0,-1.6],"to":[0,5.7],"arrow":true},{"from":[0,0],"to":[2.865,4.962],"arrow":true}],"circles":[{"at":[0,0],"r":1.22,"from":0,"to":60}],"texts":[{"at":[3,5.05],"text":"\\mathit{v}₀ = 1,500 ft/sec","anchor":"start"},{"at":[1.3,0.65],"text":"60°","anchor":"start"},{"at":[6.5,-0.6],"text":"x","italic":true,"anchor":"middle"},{"at":[-0.3,5.5],"text":"y","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="A bullet is fired with an initial velocity of $1{,}500$ ft/sec at an angle of $60^\circ$ with the horizontal. Find the horizontal component of the velocity vector of the bullet, in feet per second. (Round to two decimal places.)"
  answer="750"
  answerForm="decimal"
  answerDisplay="$750$ ft/sec"
  hint="In the right triangle under the vector, which ratio uses the side next to the angle?"
>}}

{{< fillin
  question="A bullet is fired with an initial velocity of $1{,}500$ ft/sec at an angle of $60^\circ$ with the horizontal. Find the vertical component of the velocity vector of the bullet, in feet per second. (Round to two decimal places.)"
  answer="1299.04"
  answerForm="decimal"
  answerDisplay="$1{,}299.04$ ft/sec"
  hint="In the right triangle under the vector, which ratio uses the side opposite the angle?"
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two arrows from the same point. One, labeled 45 lb, is horizontal and points right. The other, labeled 52 lb, rises to the right, and the angle between them is marked 25°.","unit":36,"segments":[{"from":[0,0],"to":[7.6,0],"arrow":true},{"from":[0,0],"to":[7.613,3.55],"arrow":true}],"circles":[{"at":[0,0],"r":1.4,"from":0,"to":25}],"texts":[{"at":[3.9,-0.6],"text":"45 lb","anchor":"middle"},{"at":[3.5,2.1],"text":"52 lb","anchor":"end"},{"at":[1.7,0.2],"text":"25°","anchor":"start"}]}
{{< /apfigure >}}

{{< fillin
  question="Two forces, a horizontal force of $45$ lb and another of $52$ lb, act on the same object. The angle between these forces is $25^\circ.$ Find the magnitude of the resultant force that acts on the object. Enter the magnitude in pounds. (Round to two decimal places.)"
  answer="94.71"
  answerForm="decimal"
  answerDisplay="$94.71$ lb"
  hint="Put the horizontal force along the positive $x$-axis, write both forces in component form, and add them."
>}}

{{< fillin
  question="Two forces, a horizontal force of $45$ lb and another of $52$ lb, act on the same object. The angle between these forces is $25^\circ.$ Find the direction angle from the positive $x$-axis of the resultant force that acts on the object. Enter the direction angle in degrees, from $0^\circ$ up to $360^\circ,$ rounded to two decimal places."
  answer="13.42"
  answerForm="decimal"
  answerDisplay="$13.42^\circ$"
  hint="The tangent of the direction angle is the vertical component of the resultant divided by its horizontal component."
>}}

{{< fillin
  question="Three forces act on an object. Two of the forces have the magnitudes $58$ N and $27$ N, and make angles $53^\circ$ and $152^\circ,$ respectively, with the positive $x$-axis. Find the magnitude of the third force such that the resultant force acting on the object is zero. Enter the magnitude in newtons. (Round to two decimal places.)"
  answer="60.03"
  answerForm="decimal"
  answerDisplay="$60.03$ N"
  hint="The third force must cancel the sum of the other two. How do the magnitudes of a vector and its negative compare?"
>}}

{{< fillin
  question="Three forces act on an object. Two of the forces have the magnitudes $58$ N and $27$ N, and make angles $53^\circ$ and $152^\circ,$ respectively, with the positive $x$-axis. Find the direction angle from the positive $x$-axis of the third force such that the resultant force acting on the object is zero. Enter the direction angle in degrees, from $0^\circ$ up to $360^\circ,$ rounded to two decimal places."
  answer="259.38"
  answerForm="decimal"
  answerDisplay="$259.38^\circ$"
  hint="Find the components of the third force, and use their signs to decide which quadrant it points into before you use the inverse tangent."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two arrows from the origin of a pair of axes. One, labeled 550 mi/hr, ends at the airplane and makes an angle of 43° with the positive y-axis. The other, labeled 25 mi/hr, is shorter and makes an angle of 15° with the positive y-axis. Both lie in the first quadrant.","unit":34,"segments":[{"from":[-1.6,0],"to":[7,0],"arrow":true},{"from":[0,-1.6],"to":[0,5.9],"arrow":true},{"from":[0,0],"to":[4.631,4.966],"arrow":true},{"from":[0,0],"to":[1.064,3.97],"arrow":true},{"from":[-0.45,3.95],"to":[0.35,3],"arrow":true}],"circles":[{"at":[0,0],"r":2.96,"from":75,"to":90},{"at":[0,0],"r":2.16,"from":47,"to":90}],"texts":[{"at":[-0.5,4],"text":"15°","anchor":"end"},{"at":[0.84,1.33],"text":"43°","anchor":"middle"},{"at":[0.95,4.2],"text":"25 mi/hr","anchor":"start"},{"at":[4.1,3.9],"text":"550 mi/hr","anchor":"start"},{"at":[4.8,5.1],"text":"airplane","anchor":"start"},{"at":[6.9,-0.6],"text":"x","italic":true,"anchor":"middle"},{"at":[-0.3,5.7],"text":"y","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="An airplane is flying in the direction of $43^\circ$ east of north (also abbreviated as $\text{N}43\text{E}$) at a speed of $550$ mph. A wind with speed $25$ mph comes from the southwest at a bearing of $\text{N}15\text{E}.$ What is the ground speed of the airplane? Enter the ground speed in miles per hour. Round to two decimal places."
  answer="572.19"
  answerForm="decimal"
  answerDisplay="$572.19$ mph"
  hint="A bearing is measured from north, so the sine of the bearing gives the east component and the cosine gives the north component."
>}}

{{< fillin
  question="An airplane is flying in the direction of $43^\circ$ east of north (also abbreviated as $\text{N}43\text{E}$) at a speed of $550$ mph. A wind with speed $25$ mph comes from the southwest at a bearing of $\text{N}15\text{E}.$ What is the new direction of the airplane? Enter the number of degrees east of north. Round to two decimal places."
  answer="41.82"
  answerForm="decimal"
  answerDisplay="$\text{N}41.82\text{E}$"
  hint="Add the two velocities in component form, then find the angle the sum makes with north, not with east."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A weight labeled 50 lb hangs from a point below a horizontal line. Two portions of cable run from that point up to the line, one to the left and one to the right, each with an arrow pointing up along it. The left portion makes an angle of 40° with the line and the right portion makes an angle of 53° with it.","unit":26,"segments":[{"from":[-7.95,6.1],"to":[5.3,6.1]},{"from":[0,0],"to":[-7.27,6.1]},{"from":[0,0],"to":[4.597,6.1]},{"from":[0,0],"to":[-2.903,2.436],"arrow":true},{"from":[0,0],"to":[2.401,3.187],"arrow":true},{"from":[0,0],"to":[0,-0.65]}],"polygons":[{"points":[[-1.3,-0.65],[1.3,-0.65],[1.3,-2.1],[-1.3,-2.1]]}],"circles":[{"at":[-7.27,6.1],"r":1.3,"from":-40,"to":0},{"at":[4.597,6.1],"r":1.3,"from":180,"to":233}],"texts":[{"at":[0,-1.6],"text":"50 lb","anchor":"middle"},{"at":[-5.75,5.2],"text":"40°","anchor":"start"},{"at":[3.2,5.2],"text":"53°","anchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="A 50-lb weight is hung by a cable so that the two portions of the cable make angles of $40^\circ$ and $53^\circ,$ respectively, with the horizontal. Find the magnitudes of the forces of tension $\mathbf{T}_1$ and $\mathbf{T}_2$ in the cables if the resultant force acting on the object is zero. Enter $\lVert\mathbf{T}_1\rVert,$ the tension in the portion at $40^\circ,$ in pounds. (Round to two decimal places.)"
  answer="30.13"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{T}_1\rVert=30.13$ lb"
  hint="The horizontal components of the two tensions cancel each other, and their vertical components together balance the weight. Write one equation for each."
>}}

{{< fillin
  question="A 50-lb weight is hung by a cable so that the two portions of the cable make angles of $40^\circ$ and $53^\circ,$ respectively, with the horizontal. Find the magnitudes of the forces of tension $\mathbf{T}_1$ and $\mathbf{T}_2$ in the cables if the resultant force acting on the object is zero. Enter $\lVert\mathbf{T}_2\rVert,$ the tension in the portion at $53^\circ,$ in pounds. (Round to two decimal places.)"
  answer="38.35"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{T}_2\rVert=38.35$ lb"
  hint="Use the same two equations, one for the horizontal components and one for the vertical components, and solve for the other tension."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A ramp that rises to the right at an angle of 30° above a horizontal base, with a dot labeled boat on it. Three arrows start at the boat: one labeled 1,500 lb points straight down, one points down along the ramp, and one points away from the ramp at a right angle to it.","unit":34,"segments":[{"from":[0,0],"to":[9.4,5.427]},{"from":[0,0],"to":[9.3,0]},{"from":[5.38,3.106],"to":[5.38,0.176],"arrow":true},{"from":[5.38,3.106],"to":[4.111,2.374],"arrow":true},{"from":[5.38,3.106],"to":[6.649,0.909],"arrow":true}],"points":[{"at":[5.38,3.106],"r":3.5}],"circles":[{"at":[0,0],"r":1.75,"from":0,"to":30}],"texts":[{"at":[5.1,3.6],"text":"boat","anchor":"end"},{"at":[5.2,1],"text":"1,500 lb","anchor":"end"},{"at":[2,0.35],"text":"30°","anchor":"start"}]}
{{< /apfigure >}}

{{< fillin
  question="A 1,500-lb boat is parked on a ramp that makes an angle of $30^\circ$ with the horizontal. The boat’s weight vector points downward and is a sum of two vectors: a vector $\mathbf{v}_1$ that is parallel to the ramp and a vector $\mathbf{v}_2$ that is perpendicular to the inclined surface. The magnitudes of vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ are the components of the boat’s weight along the ramp and perpendicular to it, respectively. Find the magnitude of $\mathbf{v}_1,$ in pounds. (Round to the nearest integer.)"
  answer="750"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{v}_1\rVert=750$ lb"
  hint="The weight is the hypotenuse of a right triangle whose legs are $\mathbf{v}_1$ and $\mathbf{v}_2.$ Find where the ramp’s angle appears in that triangle."
>}}

{{< fillin
  question="A 1,500-lb boat is parked on a ramp that makes an angle of $30^\circ$ with the horizontal. The boat’s weight vector points downward and is a sum of two vectors: a vector $\mathbf{v}_1$ that is parallel to the ramp and a vector $\mathbf{v}_2$ that is perpendicular to the inclined surface. The magnitudes of vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ are the components of the boat’s weight along the ramp and perpendicular to it, respectively. Find the magnitude of $\mathbf{v}_2,$ in pounds. (Round to the nearest integer.)"
  answer="1299"
  answerForm="decimal"
  answerDisplay="$\lVert\mathbf{v}_2\rVert=1{,}299$ lb"
  hint="The angle between the weight and the perpendicular to the ramp equals the ramp’s angle."
>}}

*Source note:* the source calls $\mathbf{v}_1$ a horizontal vector and $\mathbf{v}_2$ a vertical vector, and their magnitudes the horizontal and vertical components of the weight. A vector parallel to the ramp is not horizontal, so the two exercises above name each vector by its direction relative to the ramp.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle formed by a vertical pole 75 ft high, the ground, and a guy-wire from the top of the pole to a point on the ground 50 ft from its base. At the ground end of the wire, an arrow points up along the wire. From the same point, one arrow points along the ground toward the pole and another points straight up. Dashed segments complete a rectangle with the wire’s arrow as its diagonal.","unit":30,"segments":[{"from":[0,0],"to":[0,9]},{"from":[-1.2,0],"to":[6.9,0]},{"from":[0,9],"to":[6,0]},{"from":[6,0],"to":[3.6,3.6],"arrow":true},{"from":[6,0],"to":[3.6,0],"arrow":true},{"from":[6,0],"to":[6,3.6],"arrow":true},{"from":[3.6,3.6],"to":[3.6,0],"dashed":true},{"from":[3.6,3.6],"to":[6,3.6],"dashed":true}],"texts":[{"at":[-0.35,4.4],"text":"75 ft","anchor":"end"},{"at":[1.8,-0.65],"text":"50 ft","anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="A guy-wire supports a pole that is $75$ ft high. One end of the wire is attached to the top of the pole and the other end is anchored to the ground $50$ ft from the base of the pole. Determine the horizontal component of the force of tension in the wire if its magnitude is $50$ lb. Enter the component in pounds. (Round to the nearest integer.)"
  answer="28"
  answerForm="decimal"
  answerDisplay="$28$ lb"
  hint="The triangle of forces is similar to the triangle formed by the pole, the ground, and the wire. Find the length of the wire first."
>}}

{{< fillin
  question="A guy-wire supports a pole that is $75$ ft high. One end of the wire is attached to the top of the pole and the other end is anchored to the ground $50$ ft from the base of the pole. Determine the vertical component of the force of tension in the wire if its magnitude is $50$ lb. Enter the component in pounds. (Round to the nearest integer.)"
  answer="42"
  answerForm="decimal"
  answerDisplay="$42$ lb"
  hint="Compare the vertical side of the triangle of forces with the side of the larger triangle that it matches."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 2.1: Vectors in the Plane](https://openstax.org/books/calculus-volume-3/pages/2-1-vectors-in-the-plane) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: Every source figure is recreated as an apfigure spec in one color, with two-panel figures set as two figures. The figures of the example on combining vectors are all drawn from the one pair of vectors that the example gives, where the source draws $\mathbf{v}$ at a different angle in each. The car, the airplanes, the football, the boat, and the tower are drawn as dots and segments with word labels, and the football’s path and the guy-wire are drawn to the angle and lengths that their exercises state. Cross-references to numbered figures and examples are reworded to point to them in place; one, in the example on operations in component form, names the wrong figure in the source and is corrected. In the unit-circle figure the lowest point is numbered $-1,$ where the source prints 1. The sentence on the parallelogram method calls the diagonal, not its length, the sum; the sum of the airplane’s velocity and the wind’s is called a velocity, not a force; the magnitudes of the horizontal and vertical vectors that make up a vector are given as $|x|$ and $|y|,$ where the source gives $x$ and $y;$ and the exercise on the boat names the two vectors by their direction relative to the ramp, where the source calls them horizontal and vertical. The word “magnitude” is respelled in the glossary entry for a unit vector, a missing “an” is supplied in the exercise on three forces, a missing period is supplied in one caption, and two missing articles in the hint of the checkpoint on component form. The exercise on the scalar $\lambda$ says that $\mathbf{u}$ and $\mathbf{v}$ are not parallel, where the source says nonequivalent. Each checkpoint is an interactive component; the two that ask for a sketch are asked as a choice among drawings, and the one that asks for a proof of the additive inverse property, which has no printed answer, is left out. The checkpoint on operations in component form is divided into three questions and the one on standard unit vectors into two; the first one’s hint is divided between two of its questions, the second one’s goes with the question it fits, and the hint of each remaining question is written for this page. The hints in the practice are written for this page. A line on how to type a vector is added in the body and at the head of the practice. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction and given points in its own question, and the [T] technology marker is dropped. Of the exercises that ask for a vector both in component form and by using the standard unit vectors, some are asked in one writing only, and the exercise on $\mathbf{a}=2\mathbf{i}+\mathbf{j}$ and $\mathbf{b}=\mathbf{i}+3\mathbf{j}$ is asked in component form, without its part on the triangle inequality. The parts of the exercise on $\mathbf{a}(t)$ that ask for a demonstration are not asked. The answer to the exercise on two functions $f$ and $g$ opens with a sentence written for this page. The exercise on a tangent line is asked as two multiple choices. Instructions on the form of an answer, on its unit, and on rounding are added.</small>
