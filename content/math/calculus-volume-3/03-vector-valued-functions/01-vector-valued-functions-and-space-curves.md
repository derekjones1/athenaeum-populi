---
title: Vector-Valued Functions and Space Curves
description: >-
  Vector-valued functions in component and unit-vector form, plane curves,
  space curves, and the helix, and the limit and continuity of a
  vector-valued function — adapted from OpenStax Calculus Volume 3,
  Section 3.1.
source_section: "3.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write the general equation of a vector-valued function in component form and unit-vector form.
- Recognize parametric equations for a space curve.
- Describe the shape of a helix and write its equation.
- Define the limit of a vector-valued function.
{{< /callout >}}

Our study of vector-valued functions combines ideas from our earlier examination of single-variable calculus with our description of vectors in three dimensions from the preceding chapter. In this section we extend concepts from earlier chapters and also examine new ideas concerning curves in three-dimensional space. These definitions and theorems support the presentation of material in the rest of this chapter and also in the remaining chapters of the text.

## Definition of a Vector-Valued Function

Our first step in studying the calculus of vector-valued functions is to define what exactly a vector-valued function is. We can then look at graphs of vector-valued functions and see how they define curves in both two and three dimensions.

{{< callout type="info" >}}
**Definition.** A **vector-valued function** is a function of the form

$$\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}\quad\text{or}\quad\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k},$$

where the **component functions** $f,$ $g,$ and $h,$ are real-valued functions of the parameter $t.$ Vector-valued functions are also written in the form

$$\mathbf{r}(t)=\langle f(t),g(t)\rangle\quad\text{or}\quad\mathbf{r}(t)=\langle f(t),g(t),h(t)\rangle.$$

In both cases, the first form of the function defines a two-dimensional vector-valued function; the second form describes a three-dimensional vector-valued function.
{{< /callout >}}

The parameter $t$ can lie between two real numbers: $a\le t\le b.$ Another possibility is that the value of $t$ might take on all real numbers. Last, the component functions themselves may have domain restrictions that enforce restrictions on the value of $t.$ We often use $t$ as a parameter because $t$ can represent time.

### Example: Evaluating Vector-Valued Functions and Determining Domains

For each of the following vector-valued functions, evaluate $\mathbf{r}(0),$ $\mathbf{r}\left(\tfrac{\pi}{2}\right),$ and $\mathbf{r}\left(\tfrac{2\pi}{3}\right).$ Do any of these functions have domain restrictions?

a. $\mathbf{r}(t)=4\cos t\,\mathbf{i}+3\sin t\,\mathbf{j}$

b. $\mathbf{r}(t)=3\tan t\,\mathbf{i}+4\sec t\,\mathbf{j}+5t\,\mathbf{k}$

**Solution**

a. To calculate each of the function values, substitute the appropriate value of $t$ into the function:

$$
\begin{array}{rcl}\mathbf{r}(0)&=&4\cos(0)\,\mathbf{i}+3\sin(0)\,\mathbf{j}\\[4pt]&=&4\mathbf{i}+0\mathbf{j}=4\mathbf{i}\\[4pt]\mathbf{r}\left(\tfrac{\pi}{2}\right)&=&4\cos\left(\tfrac{\pi}{2}\right)\mathbf{i}+3\sin\left(\tfrac{\pi}{2}\right)\mathbf{j}\\[4pt]&=&0\mathbf{i}+3\mathbf{j}=3\mathbf{j}\\[4pt]\mathbf{r}\left(\tfrac{2\pi}{3}\right)&=&4\cos\left(\tfrac{2\pi}{3}\right)\mathbf{i}+3\sin\left(\tfrac{2\pi}{3}\right)\mathbf{j}\\[4pt]&=&4\left(-\tfrac{1}{2}\right)\mathbf{i}+3\left(\tfrac{\sqrt{3}}{2}\right)\mathbf{j}=-2\mathbf{i}+\tfrac{3\sqrt{3}}{2}\mathbf{j}.\end{array}
$$

To determine whether this function has any domain restrictions, consider the component functions separately. The first component function is $f(t)=4\cos t$ and the second component function is $g(t)=3\sin t.$ Neither of these functions has a domain restriction, so the domain of $\mathbf{r}(t)=4\cos t\,\mathbf{i}+3\sin t\,\mathbf{j}$ is all real numbers.

b. To calculate each of the function values, substitute the appropriate value of $t$ into the function:

$$
\begin{array}{rcl}\mathbf{r}(0)&=&3\tan(0)\,\mathbf{i}+4\sec(0)\,\mathbf{j}+5(0)\,\mathbf{k}\\[4pt]&=&0\mathbf{i}+4\mathbf{j}+0\mathbf{k}=4\mathbf{j}\\[4pt]\mathbf{r}\left(\tfrac{\pi}{2}\right)&=&3\tan\left(\tfrac{\pi}{2}\right)\mathbf{i}+4\sec\left(\tfrac{\pi}{2}\right)\mathbf{j}+5\left(\tfrac{\pi}{2}\right)\mathbf{k},\ \text{which does not exist}\\[4pt]\mathbf{r}\left(\tfrac{2\pi}{3}\right)&=&3\tan\left(\tfrac{2\pi}{3}\right)\mathbf{i}+4\sec\left(\tfrac{2\pi}{3}\right)\mathbf{j}+5\left(\tfrac{2\pi}{3}\right)\mathbf{k}\\[4pt]&=&3\left(-\sqrt{3}\right)\mathbf{i}+4(-2)\,\mathbf{j}+\tfrac{10\pi}{3}\mathbf{k}\\[4pt]&=&-3\sqrt{3}\,\mathbf{i}-8\mathbf{j}+\tfrac{10\pi}{3}\mathbf{k}.\end{array}
$$

To determine whether this function has any domain restrictions, consider the component functions separately. The first component function is $f(t)=3\tan t,$ the second component function is $g(t)=4\sec t,$ and the third component function is $h(t)=5t.$ The first two functions are not defined for odd multiples of $\pi/2,$ so the function is not defined for odd multiples of $\pi/2.$ Therefore, $\text{dom}(\mathbf{r}(t))=\left\{t\,\middle|\,t\ne\tfrac{(2n+1)\pi}{2}\right\},$ where $n$ is any integer.

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="For the vector-valued function $\mathbf{r}(t)=(t^2-3t)\,\mathbf{i}+(4t+1)\,\mathbf{j},$ evaluate $\mathbf{r}(0),$ $\mathbf{r}(1),$ and $\mathbf{r}(-4).$ Does this function have any domain restrictions? Enter $\mathbf{r}(0).$"
  answer="\langle 0,1\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{r}(0)=\mathbf{j}$"
  hint="Substitute the appropriate values of $t$ into the function."
>}}

{{< fillin
  question="For the vector-valued function $\mathbf{r}(t)=(t^2-3t)\,\mathbf{i}+(4t+1)\,\mathbf{j},$ evaluate $\mathbf{r}(0),$ $\mathbf{r}(1),$ and $\mathbf{r}(-4).$ Does this function have any domain restrictions? Enter $\mathbf{r}(1).$"
  answer="\langle -2,5\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{r}(1)=-2\mathbf{i}+5\mathbf{j}$"
  hint="Substitute the appropriate values of $t$ into the function."
>}}

{{< fillin
  question="For the vector-valued function $\mathbf{r}(t)=(t^2-3t)\,\mathbf{i}+(4t+1)\,\mathbf{j},$ evaluate $\mathbf{r}(0),$ $\mathbf{r}(1),$ and $\mathbf{r}(-4).$ Does this function have any domain restrictions? Enter $\mathbf{r}(-4).$"
  answer="\langle 28,-15\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{r}(-4)=28\mathbf{i}-15\mathbf{j}$"
  hint="Substitute the appropriate values of $t$ into the function."
>}}

{{< fillin
  question="For the vector-valued function $\mathbf{r}(t)=(t^2-3t)\,\mathbf{i}+(4t+1)\,\mathbf{j},$ evaluate $\mathbf{r}(0),$ $\mathbf{r}(1),$ and $\mathbf{r}(-4).$ Does this function have any domain restrictions? Enter the domain in interval notation."
  answer="(-\infty,\infty)"
  answerDisplay="$(-\infty,\infty),$ all real numbers"
  hint="Consider the component functions separately, and ask which values of $t$ each of them allows."
>}}

The example above illustrates an important concept. The domain of a vector-valued function consists of real numbers. The domain can be all real numbers or a subset of the real numbers. The range of a vector-valued function consists of vectors. Each real number in the domain of a vector-valued function is mapped to either a two- or a three-dimensional vector.

## Graphing Vector-Valued Functions

Recall that a plane vector consists of two quantities: direction and magnitude. Given any point in the plane (the *initial point*), if we move in a specific direction for a specific distance, we arrive at a second point. This represents the *terminal point* of the vector. We calculate the components of the vector by subtracting the coordinates of the initial point from the coordinates of the terminal point.

A vector is considered to be in *standard position* if the initial point is located at the origin. When graphing a vector-valued function, we typically graph the vectors in the range of the function in standard position, because doing so guarantees the uniqueness of the graph. This convention applies to the graphs of three-dimensional vector-valued functions as well. The graph of a vector-valued function of the form $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ consists of the set of all $(t,\mathbf{r}(t)),$ and the path it traces is called a **plane curve**. The graph of a vector-valued function of the form $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k}$ consists of the set of all $(t,\mathbf{r}(t)),$ and the path it traces is called a **space curve**. Any representation of a plane curve or space curve using a vector-valued function is called a **vector parameterization** of the curve.

*Source note:* the source writes “the vectors in the domain of the function”; the domain consists of real numbers and the vectors make up the range, as the paragraph before this heading says.

### Example: Graphing a Vector-Valued Function

Create a graph of each of the following vector-valued functions:

a. The plane curve represented by $\mathbf{r}(t)=4\cos t\,\mathbf{i}+3\sin t\,\mathbf{j},$ $0\le t\le2\pi$

b. The plane curve represented by $\mathbf{r}(t)=4\cos2t\,\mathbf{i}+3\sin2t\,\mathbf{j},$ $0\le t\le\pi$

c. The space curve represented by $\mathbf{r}(t)=4\cos t\,\mathbf{i}+4\sin t\,\mathbf{j}+t\,\mathbf{k},$ $0\le t\le4\pi$

**Solution**

a. As with any graph, we start with a table of values. We then graph each of the vectors in the second column of the table in standard position and connect the terminal points of each vector to form a curve (see the figure below the table). This curve turns out to be an ellipse centered at the origin.

**Table of Values for $\mathbf{r}(t)=4\cos t\,\mathbf{i}+3\sin t\,\mathbf{j},$ $0\le t\le2\pi$**

| $t$ | $\mathbf{r}(t)$ | $t$ | $\mathbf{r}(t)$ |
| :--- | :--- | :--- | :--- |
| $0$ | $4\mathbf{i}$ | $\pi$ | $-4\mathbf{i}$ |
| $\tfrac{\pi}{4}$ | $2\sqrt{2}\,\mathbf{i}+\tfrac{3\sqrt{2}}{2}\mathbf{j}$ | $\tfrac{5\pi}{4}$ | $-2\sqrt{2}\,\mathbf{i}-\tfrac{3\sqrt{2}}{2}\mathbf{j}$ |
| $\tfrac{\pi}{2}$ | $3\mathbf{j}$ | $\tfrac{3\pi}{2}$ | $-3\mathbf{j}$ |
| $\tfrac{3\pi}{4}$ | $-2\sqrt{2}\,\mathbf{i}+\tfrac{3\sqrt{2}}{2}\mathbf{j}$ | $\tfrac{7\pi}{4}$ | $2\sqrt{2}\,\mathbf{i}-\tfrac{3\sqrt{2}}{2}\mathbf{j}$ |
| $2\pi$ | $4\mathbf{i}$ | | |

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse centered at the origin, crossing the x-axis at −4 and 4 and the y-axis at −3 and 3, traced counterclockwise. Eight vectors run from the origin to points of the ellipse; the points at (4, 0), (2.83, 2.12), (0, 3), and (−2.83, 2.12) are marked t = 0, t = π/4, t = π/2, and t = 3π/4.","xMin":-5.5,"xMax":5.5,"yMin":-4.5,"yMax":6.4,"unit":36,"grid":false,"tickLabels":true,"parametric":[{"x":"4cos(t)","y":"3sin(t)","from":0,"to":"2pi","orientation":[0.35,1.92,3.47,5.07]}],"segments":[{"from":[0,0],"to":[4,0],"arrows":"end"},{"from":[0,0],"to":[2.8284,2.1213],"arrows":"end"},{"from":[0,0],"to":[0,3],"arrows":"end"},{"from":[0,0],"to":[-2.8284,2.1213],"arrows":"end"},{"from":[0,0],"to":[-4,0],"arrows":"end"},{"from":[0,0],"to":[-2.8284,-2.1213],"arrows":"end"},{"from":[0,0],"to":[0,-3],"arrows":"end"},{"from":[0,0],"to":[2.8284,-2.1213],"arrows":"end"}],"texts":[{"at":[4.15,0.25],"text":"t = 0","italic":true},{"at":[2.8,2.45],"text":"t = π/4","italic":true},{"at":[0.15,3.25],"text":"t = π/2","italic":true},{"at":[-4.45,2.45],"text":"t = 3π/4","italic":true},{"at":[0.6,5.1],"text":"\\mathbf{r}(t) = 4 cos t \\mathbf{i} + 3 sin t \\mathbf{j}","italic":true},{"at":[1.6,4.45],"text":"0 ≤ t ≤ 2π","italic":true}]}
{{< /apfigure >}}

*The graph of the first vector-valued function is an ellipse.*

b. The table of values for $\mathbf{r}(t)=4\cos2t\,\mathbf{i}+3\sin2t\,\mathbf{j},$ $0\le t\le\pi$ is as follows:

**Table of Values for $\mathbf{r}(t)=4\cos(2t)\,\mathbf{i}+3\sin(2t)\,\mathbf{j},$ $0\le t\le\pi$**

| $t$ | $\mathbf{r}(t)$ | $t$ | $\mathbf{r}(t)$ |
| :--- | :--- | :--- | :--- |
| $0$ | $4\mathbf{i}$ | $\tfrac{\pi}{2}$ | $-4\mathbf{i}$ |
| $\tfrac{\pi}{8}$ | $2\sqrt{2}\,\mathbf{i}+\tfrac{3\sqrt{2}}{2}\mathbf{j}$ | $\tfrac{5\pi}{8}$ | $-2\sqrt{2}\,\mathbf{i}-\tfrac{3\sqrt{2}}{2}\mathbf{j}$ |
| $\tfrac{\pi}{4}$ | $3\mathbf{j}$ | $\tfrac{3\pi}{4}$ | $-3\mathbf{j}$ |
| $\tfrac{3\pi}{8}$ | $-2\sqrt{2}\,\mathbf{i}+\tfrac{3\sqrt{2}}{2}\mathbf{j}$ | $\tfrac{7\pi}{8}$ | $2\sqrt{2}\,\mathbf{i}-\tfrac{3\sqrt{2}}{2}\mathbf{j}$ |
| | | $\pi$ | $4\mathbf{i}$ |

The graph of this curve is also an ellipse centered at the origin.

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse centered at the origin, crossing the x-axis at −4 and 4 and the y-axis at −3 and 3, traced counterclockwise, on axes from −10 to 10.","xMin":-11,"xMax":11,"yMin":-11,"yMax":11,"unit":17,"grid":false,"tickLabels":true,"tickStep":2,"parametric":[{"x":"4cos(2t)","y":"3sin(2t)","from":0,"to":"pi","orientation":[0.39,1.18,1.96,2.75]}],"texts":[{"at":[1.2,5.2],"text":"\\mathbf{r}(t) = 4 cos 2t \\mathbf{i} + 3 sin 2t \\mathbf{j}","italic":true},{"at":[3.8,3.9],"text":"0 ≤ t ≤ π","italic":true}]}
{{< /apfigure >}}

*The graph of the second vector-valued function is also an ellipse.*

c. We go through the same procedure for a three-dimensional vector function.

**Table of Values for $\mathbf{r}(t)=4\cos t\,\mathbf{i}+4\sin t\,\mathbf{j}+t\,\mathbf{k},$ $0\le t\le4\pi$**

| $t$ | $\mathbf{r}(t)$ | $t$ | $\mathbf{r}(t)$ |
| :--- | :--- | :--- | :--- |
| $0$ | $4\mathbf{i}$ | $\pi$ | $-4\mathbf{i}+\pi\mathbf{k}$ |
| $\tfrac{\pi}{4}$ | $2\sqrt{2}\,\mathbf{i}+2\sqrt{2}\,\mathbf{j}+\tfrac{\pi}{4}\mathbf{k}$ | $\tfrac{5\pi}{4}$ | $-2\sqrt{2}\,\mathbf{i}-2\sqrt{2}\,\mathbf{j}+\tfrac{5\pi}{4}\mathbf{k}$ |
| $\tfrac{\pi}{2}$ | $4\mathbf{j}+\tfrac{\pi}{2}\mathbf{k}$ | $\tfrac{3\pi}{2}$ | $-4\mathbf{j}+\tfrac{3\pi}{2}\mathbf{k}$ |
| $\tfrac{3\pi}{4}$ | $-2\sqrt{2}\,\mathbf{i}+2\sqrt{2}\,\mathbf{j}+\tfrac{3\pi}{4}\mathbf{k}$ | $\tfrac{7\pi}{4}$ | $2\sqrt{2}\,\mathbf{i}-2\sqrt{2}\,\mathbf{j}+\tfrac{7\pi}{4}\mathbf{k}$ |
| $2\pi$ | $4\mathbf{i}+2\pi\mathbf{k}$ | | |

*Source note:* the source prints the entry for $t=\pi$ as $-4\mathbf{j}+\pi\mathbf{k};$ since $4\cos\pi=-4$ and $4\sin\pi=0,$ it reads $-4\mathbf{i}+\pi\mathbf{k}$ here.

The values then repeat themselves, except for the fact that the coefficient of $\mathbf{k}$ is always increasing (see the following figure). This curve is called a **helix**. Notice that if the $\mathbf{k}$ component is eliminated, then the function becomes $\mathbf{r}(t)=4\cos t\,\mathbf{i}+4\sin t\,\mathbf{j},$ which is a circle of radius $4$ centered at the origin.

{{< apfigure kind="space" >}}
{"ariaLabel":"A helix around the z-axis. It starts at 4 on the x-axis, winds counterclockwise as seen from above, and climbs through two full turns, ending just above z = 12, over its starting point. Arrows on the curve point in the direction of the climb.","unit":22,"projection":{"x":[203.6,1.19],"y":[-14.7,1.48],"z":[90,1]},"axes":{"x":{"from":-4.6,"to":5.2,"tickStep":1,"tickLabels":[-4,-2,2,4]},"y":{"from":-4.35,"to":5,"tickStep":1,"tickLabels":[-4,-2,2,4]},"z":{"from":-0.9,"to":13.7,"tickStep":1,"tickLabels":[2,4,6,8,10,12],"tickLabelOffset":[8,4]}},"curves":[{"x":"4cos(t)","y":"4sin(t)","z":"t","from":0,"to":"4pi","orientation":[1.6,7.88]}],"texts":[{"at":[0,0,13.7],"text":"\\mathbf{r}(t) = 4 cos t \\mathbf{i} + 4 sin t \\mathbf{j} + t \\mathbf{k}","italic":true,"dx":26,"dy":4}]}
{{< /apfigure >}}

*The graph of the third vector-valued function is a helix.*

*Source note:* the source writes $\mathbf{r}(t)=\cos t\,\mathbf{i}+\sin t\,\mathbf{j}$ and “a unit circle” in the last sentence above the figure; the function of part c. has the coefficient $4$ in both components.

You may notice that the graphs in parts a. and b. are identical. This happens because the function describing curve b is a so-called **reparameterization** of the function describing curve a. In fact, any curve has an infinite number of reparameterizations; for example, we can replace $t$ with $2t$ in any of the three previous curves without changing the shape of the curve. The interval over which $t$ is defined may change, but that is all. We return to this idea later in this chapter when we study arc-length parameterization.

As mentioned, the name of the shape of the curve of the graph in part c. of the preceding example is a **helix**. The curve resembles a spring, with a circular cross-section looking down along the $z$-axis. It is possible for a helix to be elliptical in cross-section as well. For example, the vector-valued function $\mathbf{r}(t)=4\cos t\,\mathbf{i}+3\sin t\,\mathbf{j}+t\,\mathbf{k}$ describes an elliptical helix. The projection of this helix into the $x,y$-plane is an ellipse. Last, the arrows in the graph of the helix in part c. indicate the orientation of the curve as $t$ progresses from $0$ to $4\pi.$

{{< multiplechoice
  question="Create a graph of the vector-valued function $\mathbf{r}(t)=(t^2-1)\,\mathbf{i}+(2t-3)\,\mathbf{j},$ $0\le t\le3.$ Which graph shows the curve and its orientation?"
  mode="graph"
  answerIndex="1"
  hint="Start by making a table of values, then graph the vectors for each value of $t.$"
>}}
{"ariaLabel":"A curve between (−1, −3) and (8, 3), steep near (−1, −3) and flatter toward (8, 3). Its arrows point down and to the left, toward (−1, −3).","xMin":-3.6,"xMax":8.6,"yMin":-3.6,"yMax":8.6,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"(3-t)^2-1","y":"2(3-t)-3","from":0,"to":3,"orientation":[0.4,1.82]}]}
===OPT===
{"ariaLabel":"A curve between (−1, −3) and (8, 3), steep near (−1, −3) and flatter toward (8, 3). Its arrows point up and to the right, toward (8, 3).","xMin":-3.6,"xMax":8.6,"yMin":-3.6,"yMax":8.6,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"t^2-1","y":"2t-3","from":0,"to":3,"orientation":[1.18,2.6]}]}
===OPT===
{"ariaLabel":"A curve between (−3, −1) and (3, 8), flat near (−3, −1) and steeper toward (3, 8). Its arrows point up and to the right, toward (3, 8).","xMin":-3.6,"xMax":8.6,"yMin":-3.6,"yMax":8.6,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"2t-3","y":"t^2-1","from":0,"to":3,"orientation":[1.18,2.6]}]}
===OPT===
{"ariaLabel":"A curve between (−3, −1) and (3, 8), flat near (−3, −1) and steeper toward (3, 8). Its arrows point down and to the left, toward (−3, −1).","xMin":-3.6,"xMax":8.6,"yMin":-3.6,"yMax":8.6,"unit":26,"grid":false,"tickLabels":true,"parametric":[{"x":"2(3-t)-3","y":"(3-t)^2-1","from":0,"to":3,"orientation":[0.4,1.82]}]}
{{< /multiplechoice >}}

At this point, you may notice a similarity between vector-valued functions and parameterized curves. Indeed, given a vector-valued function $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j},$ we can define $x=f(t)$ and $y=g(t).$ If a restriction exists on the values of $t$ (for example, $t$ is restricted to the interval $[a,b]$ for some constants $a<b),$ then this restriction is enforced on the parameter. The graph of the parameterized function would then agree with the graph of the vector-valued function, except that the vector-valued graph would represent vectors rather than points. Since we can parameterize a curve defined by a function $y=f(x),$ it is also possible to represent an arbitrary plane curve by a vector-valued function.

## Limits and Continuity of a Vector-Valued Function

We now take a look at the **limit of a vector-valued function**. This is important to understand to study the calculus of vector-valued functions.

{{< callout type="info" >}}
**Definition.** A vector-valued function $\mathbf{r}$ approaches the limit $\mathbf{L}$ as $t$ approaches $a,$ written

$$\lim\limits_{t\to a}\mathbf{r}(t)=\mathbf{L},$$

provided

$$\lim\limits_{t\to a}\lVert\mathbf{r}(t)-\mathbf{L}\rVert=0.$$
{{< /callout >}}

This is a rigorous definition of the limit of a vector-valued function. In practice, we use the following theorem:

{{< callout type="info" >}}
**Limit of a Vector-Valued Function**

Let $f,$ $g,$ and $h$ be functions of $t.$ Then the limit of the vector-valued function $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ as $t$ approaches $a$ is given by

$$\lim\limits_{t\to a}\mathbf{r}(t)=\left[\lim\limits_{t\to a}f(t)\right]\mathbf{i}+\left[\lim\limits_{t\to a}g(t)\right]\mathbf{j},$$

provided the limits $\lim\limits_{t\to a}f(t)$ and $\lim\limits_{t\to a}g(t)$ exist. Similarly, the limit of the vector-valued function $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k}$ as $t$ approaches $a$ is given by

$$\lim\limits_{t\to a}\mathbf{r}(t)=\left[\lim\limits_{t\to a}f(t)\right]\mathbf{i}+\left[\lim\limits_{t\to a}g(t)\right]\mathbf{j}+\left[\lim\limits_{t\to a}h(t)\right]\mathbf{k},$$

provided the limits $\lim\limits_{t\to a}f(t),$ $\lim\limits_{t\to a}g(t)$ and $\lim\limits_{t\to a}h(t)$ exist.
{{< /callout >}}

In the following example, we show how to calculate the limit of a vector-valued function.

### Example: Evaluating the Limit of a Vector-Valued Function

For each of the following vector-valued functions, calculate $\lim\limits_{t\to3}\mathbf{r}(t).$

a. $\mathbf{r}(t)=(t^2-3t+4)\,\mathbf{i}+(4t+3)\,\mathbf{j}$

b. $\mathbf{r}(t)=\tfrac{2t-4}{t+1}\,\mathbf{i}+\tfrac{t}{t^2+1}\,\mathbf{j}+(4t-3)\,\mathbf{k}$

**Solution**

a. Use the first limit formula of the preceding theorem and substitute the value $t=3$ into the two component expressions:

$$
\begin{array}{rcl}\lim\limits_{t\to3}\mathbf{r}(t)&=&\lim\limits_{t\to3}\left[(t^2-3t+4)\,\mathbf{i}+(4t+3)\,\mathbf{j}\right]\\[4pt]&=&\left[\lim\limits_{t\to3}(t^2-3t+4)\right]\mathbf{i}+\left[\lim\limits_{t\to3}(4t+3)\right]\mathbf{j}\\[4pt]&=&4\mathbf{i}+15\mathbf{j}.\end{array}
$$

b. Use the second limit formula of the preceding theorem and substitute the value $t=3$ into the three component expressions:

$$
\begin{array}{rcl}\lim\limits_{t\to3}\mathbf{r}(t)&=&\lim\limits_{t\to3}\left(\tfrac{2t-4}{t+1}\,\mathbf{i}+\tfrac{t}{t^2+1}\,\mathbf{j}+(4t-3)\,\mathbf{k}\right)\\[4pt]&=&\left[\lim\limits_{t\to3}\left(\tfrac{2t-4}{t+1}\right)\right]\mathbf{i}+\left[\lim\limits_{t\to3}\left(\tfrac{t}{t^2+1}\right)\right]\mathbf{j}+\left[\lim\limits_{t\to3}(4t-3)\right]\mathbf{k}\\[4pt]&=&\tfrac{1}{2}\mathbf{i}+\tfrac{3}{10}\mathbf{j}+9\mathbf{k}.\end{array}
$$

{{< fillin
  question="Calculate $\lim_{t\to-2}\mathbf{r}(t)$ for the function $\mathbf{r}(t)=\sqrt{t^2-3t-1}\,\mathbf{i}+(4t+3)\,\mathbf{j}+\sin\tfrac{(t+1)\pi}{2}\,\mathbf{k}.$ Enter the limit as a vector."
  answer="\langle 3,-5,-1\rangle"
  answerForm="decimal"
  answerDisplay="$3\mathbf{i}-5\mathbf{j}-\mathbf{k}$"
  hint="Use the second limit formula from the preceding theorem."
>}}

Now that we know how to calculate the limit of a vector-valued function, we can define continuity at a point for such a function.

{{< callout type="info" >}}
**Definition.** Let $f,$ $g,$ and $h$ be functions of $t.$ Then, the vector-valued function $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ is continuous at point $t=a$ if the following three conditions hold:

1. $\mathbf{r}(a)$ exists
2. $\lim\limits_{t\to a}\mathbf{r}(t)$ exists
3. $\lim\limits_{t\to a}\mathbf{r}(t)=\mathbf{r}(a)$

Similarly, the vector-valued function $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k}$ is continuous at point $t=a$ if the following three conditions hold:

1. $\mathbf{r}(a)$ exists
2. $\lim\limits_{t\to a}\mathbf{r}(t)$ exists
3. $\lim\limits_{t\to a}\mathbf{r}(t)=\mathbf{r}(a)$
{{< /callout >}}

## Key concepts

- A vector-valued function is a function of the form $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ or $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k},$ where the component functions $f,$ $g,$ and $h$ are real-valued functions of the parameter $t.$
- The graph of a vector-valued function of the form $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ is called a *plane curve*. The graph of a vector-valued function of the form $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k}$ is called a *space curve*.
- It is possible to represent an arbitrary plane curve by a vector-valued function.
- To calculate the limit of a vector-valued function, calculate the limits of the component functions separately.

## Key equations

| | |
| :--- | :--- |
| **Vector-valued function** | $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ or $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k},$ or $\mathbf{r}(t)=\langle f(t),g(t)\rangle$ or $\mathbf{r}(t)=\langle f(t),g(t),h(t)\rangle$ |
| **Limit of a vector-valued function** | $\lim\limits_{t\to a}\mathbf{r}(t)=\left[\lim\limits_{t\to a}f(t)\right]\mathbf{i}+\left[\lim\limits_{t\to a}g(t)\right]\mathbf{j}$ or $\lim\limits_{t\to a}\mathbf{r}(t)=\left[\lim\limits_{t\to a}f(t)\right]\mathbf{i}+\left[\lim\limits_{t\to a}g(t)\right]\mathbf{j}+\left[\lim\limits_{t\to a}h(t)\right]\mathbf{k}$ |

## Key terms

- **component functions** — the component functions of the vector-valued function $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ are $f(t)$ and $g(t),$ and the component functions of the vector-valued function $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k}$ are $f(t),$ $g(t)$ and $h(t)$
- **helix** — a three-dimensional curve in the shape of a spiral
- **limit of a vector-valued function** — a vector-valued function $\mathbf{r}(t)$ has a limit $\mathbf{L}$ as $t$ approaches $a$ if $\lim\limits_{t\to a}\lVert\mathbf{r}(t)-\mathbf{L}\rVert=0$
- **plane curve** — the set of ordered pairs $(f(t),g(t))$ together with their defining parametric equations $x=f(t)$ and $y=g(t)$
- **reparameterization** — an alternative parameterization of a given vector-valued function
- **space curve** — the set of ordered triples $(f(t),g(t),h(t))$ together with their defining parametric equations $x=f(t),$ $y=g(t)$ and $z=h(t)$
- **vector parameterization** — any representation of a plane or space curve using a vector-valued function
- **vector-valued function** — a function of the form $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}$ or $\mathbf{r}(t)=f(t)\,\mathbf{i}+g(t)\,\mathbf{j}+h(t)\,\mathbf{k},$ where the component functions $f,$ $g,$ and $h$ are real-valued functions of the parameter $t$

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Write the general equation of a vector-valued function in component form and unit-vector form

{{< multiplechoice
  question="Give the component functions $x=f(t)$ and $y=g(t)$ for the vector-valued function $\mathbf{r}(t)=3\sec t\,\mathbf{i}+2\tan t\,\mathbf{j}.$"
  answer="$f(t)=3\sec t,$ $g(t)=2\tan t$"
  hint="Match the function, term by term, with the general form in the definition of a vector-valued function."
>}}
$f(t)=\sec t,$ $g(t)=\tan t$
$f(t)=2\tan t,$ $g(t)=3\sec t$
$f(t)=3\sec t,$ $g(t)=2\tan t$
$f(t)=\tan t,$ $g(t)=\sec t$
{{< /multiplechoice >}}

{{< fillin
  question="Write the vector-valued function $\mathbf{r}(t)=(t^2+5)\,\mathbf{i}-7t\,\mathbf{j}+e^t\,\mathbf{k}$ in component form."
  answer="\langle t^2+5,-7t,e^{t}\rangle"
  answerForm="component-form"
  answerDisplay="$\mathbf{r}(t)=\langle t^2+5,-7t,e^t\rangle$"
  hint="Read off the three component functions, each with its sign, and list them in order."
>}}

{{< fillin
  question="Write the vector-valued function $\mathbf{r}(t)=\langle 2\sin t,0,1-t\rangle$ in unit-vector form."
  answer="2\sin t\,\mathbf{i}+(1-t)\mathbf{k}"
  answerForm="unit-vector-form"
  answerDisplay="$\mathbf{r}(t)=2\sin t\,\mathbf{i}+(1-t)\,\mathbf{k}$"
  hint="Multiply each component function by the standard unit vector that belongs to its place, and add the products."
>}}

{{< multiplechoice
  question="Find the domain of the vector-valued function $\mathbf{r}(t)=\langle t^2,\tan t,\ln t\rangle.$"
  answer="$t>0,$ $t\ne(2k+1)\tfrac{\pi}{2},$ where $k$ is an integer"
  hint="Find the values of $t$ that each component function allows, then keep the values that all three allow."
>}}
$t\ge0,$ $t\ne(2k+1)\tfrac{\pi}{2},$ where $k$ is an integer
$t>0,$ $t\ne(2k+1)\tfrac{\pi}{2},$ where $k$ is an integer
$t\ge0,$ $t\ne k\pi,$ where $k$ is an integer
$t>0,$ $t\ne k\pi,$ where $k$ is an integer
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the domain of the vector-valued function $\mathbf{r}(t)=\left\langle\csc(t),\tfrac{1}{\sqrt{t-3}},\ln(t-2)\right\rangle.$"
  answer="$t>3,$ $t\ne n\pi,$ where $n$ is an integer"
  hint="Find the values of $t$ that each component function allows, then keep the values that all three allow."
>}}
$t>2,$ $t\ne(2n+1)\tfrac{\pi}{2},$ where $n$ is an integer
$t>2,$ $t\ne n\pi,$ where $n$ is an integer
$t>3,$ $t\ne(2n+1)\tfrac{\pi}{2},$ where $n$ is an integer
$t>3,$ $t\ne n\pi,$ where $n$ is an integer
{{< /multiplechoice >}}

### Recognize parametric equations for a space curve

{{< fillin
  question="Consider the curve described by the vector-valued function $\mathbf{r}(t)=(50e^{-t}\cos t)\,\mathbf{i}+(50e^{-t}\sin t)\,\mathbf{j}+(5-5e^{-t})\,\mathbf{k}.$ What is the initial point of the path corresponding to $\mathbf{r}(0)?$ Enter the point as an ordered triple $(x,y,z).$"
  answer="(50,0,0)"
  answerForm="decimal"
  answerDisplay="$(50,0,0)$"
  hint="The components of $\mathbf{r}(t)$ give parametric equations for $x,$ $y,$ and $z.$ Evaluate each of them at the starting value of $t.$"
>}}

{{< fillin
  question="Eliminate the parameter $t,$ write the equation in Cartesian coordinates, then sketch the graph of the vector-valued function $\mathbf{r}(t)=t^3\,\mathbf{i}+2t\,\mathbf{j}.$ Enter the rectangular equation."
  answer="y=2\sqrt[3]{x}"
  accept="y^3=8x;;x=\frac{y^3}{8}"
  answerDisplay="$y=2\sqrt[3]{x}$"
  hint="Write $x$ and $y$ as the two component functions, solve one of these equations for $t,$ and substitute into the other."
>}}

{{< fillin
  question="Eliminate the parameter $t,$ write the equation in Cartesian coordinates, then sketch the graph of the vector-valued function $\mathbf{r}(t)=3(\cos t)\,\mathbf{i}+3(\sin t)\,\mathbf{j}.$ Enter the rectangular equation."
  answer="x^2+y^2=9"
  accept="y=\sqrt{9-x^2},y=-\sqrt{9-x^2};;y=-\sqrt{9-x^2},y=\sqrt{9-x^2};;x=\sqrt{9-y^2},x=-\sqrt{9-y^2};;x=-\sqrt{9-y^2},x=\sqrt{9-y^2};;y=\pm\sqrt{9-x^2};;x=\pm\sqrt{9-y^2};;\sqrt{x^2+y^2}=3"
  answerDisplay="$x^2+y^2=9$"
  hint="Write $x$ and $y$ as the two component functions, and use an identity that relates the sine and the cosine."
>}}

{{< multiplechoice
  question="In which direction is the curve described by $\mathbf{r}(t)=3(\cos t)\,\mathbf{i}+3(\sin t)\,\mathbf{j}$ traced as $t$ increases?"
  answer="counterclockwise"
  hint="Plot the terminal points of $\mathbf{r}(t)$ for two or three increasing values of $t.$"
>}}
clockwise
counterclockwise
{{< /multiplechoice >}}

{{< multiplechoice
  question="Sketch the curve of the vector-valued function $\mathbf{r}(t)=3\sec t\,\mathbf{i}+2\tan t\,\mathbf{j}$ and give the orientation of the curve. Sketch asymptotes as a guide to the graph. Which graph shows the curve, its orientation, and its asymptotes?"
  mode="graph"
  answerIndex="0"
  hint="Decide which of $x$ and $y$ can never be zero, then follow both components as $t$ increases through $0.$"
>}}
{"ariaLabel":"A hyperbola with one branch opening right from (3, 0) and one opening left from (−3, 0), and dashed asymptotes through the origin with slopes 2/3 and −2/3. The arrows on both branches point upward.","xMin":-26,"xMax":26,"yMin":-16.5,"yMax":16.5,"unit":7.5,"grid":false,"tickLabels":true,"tickStep":5,"parametric":[{"x":"3sec(t)","y":"2tan(t)","from":-1.438,"to":1.438,"orientation":[-1.15,1.15]},{"x":"-3sec(t)","y":"2tan(t)","from":-1.438,"to":1.438,"orientation":[-1.15,1.15]}],"segments":[{"from":[-22.5,-15],"to":[22.5,15],"dashed":true},{"from":[-22.5,15],"to":[22.5,-15],"dashed":true}]}
===OPT===
{"ariaLabel":"A hyperbola with one branch opening up from (0, 3) and one opening down from (0, −3), and dashed asymptotes through the origin with slopes 3/2 and −3/2. The arrows on both branches point to the right.","xMin":-26,"xMax":26,"yMin":-16.5,"yMax":16.5,"unit":7.5,"grid":false,"tickLabels":true,"tickStep":5,"parametric":[{"x":"2tan(t)","y":"3sec(t)","from":-1.369,"to":1.369,"orientation":[-1.15,1.15]},{"x":"2tan(t)","y":"-3sec(t)","from":-1.369,"to":1.369,"orientation":[-1.15,1.15]}],"segments":[{"from":[-10,-15],"to":[10,15],"dashed":true},{"from":[-10,15],"to":[10,-15],"dashed":true}]}
===OPT===
{"ariaLabel":"A hyperbola with one branch opening right from (3, 0) and one opening left from (−3, 0), and dashed asymptotes through the origin with slopes 2/3 and −2/3. The arrows on both branches point downward.","xMin":-26,"xMax":26,"yMin":-16.5,"yMax":16.5,"unit":7.5,"grid":false,"tickLabels":true,"tickStep":5,"parametric":[{"x":"3sec(t)","y":"-2tan(t)","from":-1.438,"to":1.438,"orientation":[-1.15,1.15]},{"x":"-3sec(t)","y":"-2tan(t)","from":-1.438,"to":1.438,"orientation":[-1.15,1.15]}],"segments":[{"from":[-22.5,-15],"to":[22.5,15],"dashed":true},{"from":[-22.5,15],"to":[22.5,-15],"dashed":true}]}
===OPT===
{"ariaLabel":"A hyperbola with one branch opening up from (0, 3) and one opening down from (0, −3), and dashed asymptotes through the origin with slopes 3/2 and −3/2. The arrows on both branches point to the left.","xMin":-26,"xMax":26,"yMin":-16.5,"yMax":16.5,"unit":7.5,"grid":false,"tickLabels":true,"tickStep":5,"parametric":[{"x":"-2tan(t)","y":"3sec(t)","from":-1.369,"to":1.369,"orientation":[-1.15,1.15]},{"x":"-2tan(t)","y":"-3sec(t)","from":-1.369,"to":1.369,"orientation":[-1.15,1.15]}],"segments":[{"from":[-10,-15],"to":[10,15],"dashed":true},{"from":[-10,15],"to":[10,-15],"dashed":true}]}
{{< /multiplechoice >}}

### Describe the shape of a helix and write its equation

{{< multiplechoice
  question="Let $\mathbf{r}(t)=\langle\cos t,t,\sin t\rangle.$ Sketch the graph of $\mathbf{r}(t).$ Which graph shows the part of the curve with $0\le t\le4\pi?$"
  mode="graph"
  answerIndex="2"
  hint="Ask which of the three components keeps increasing and which two only repeat their values."
>}}
{"kind":"space","ariaLabel":"A coil of radius 1 around the x-axis, making two turns between x = 0 and a point just past x = 12.","unit":36,"projection":{"x":[212,0.5],"y":[-12,1],"z":[90,1]},"axes":{"x":{"from":-1.5,"to":14.5,"tickStep":5,"tickLabels":[10]},"y":{"from":-1.5,"to":6,"tickStep":5,"tickLabels":true},"z":{"from":-1.5,"to":6,"tickStep":5,"tickLabels":true}},"curves":[{"x":"t","y":"cos(t)","z":"sin(t)","from":0,"to":"4pi","orientation":["3pi/4","11pi/4"]}]}
===OPT===
{"kind":"space","ariaLabel":"A coil of radius 1 around the z-axis, making two turns between z = 0 and a point just past z = 12.","unit":36,"projection":{"x":[212,1],"y":[-12,1],"z":[90,0.4]},"axes":{"x":{"from":-1.5,"to":6,"tickStep":5,"tickLabels":true},"y":{"from":-1.5,"to":6,"tickStep":5,"tickLabels":true},"z":{"from":-1.5,"to":14.5,"tickStep":5,"tickLabels":[10]}},"curves":[{"x":"cos(t)","y":"sin(t)","z":"t","from":0,"to":"4pi","orientation":["3pi/4","11pi/4"]}]}
===OPT===
{"kind":"space","ariaLabel":"A coil of radius 1 around the y-axis, making two turns between y = 0 and a point just past y = 12.","unit":36,"projection":{"x":[212,1],"y":[-12,0.45],"z":[90,1]},"axes":{"x":{"from":-1.5,"to":6,"tickStep":5,"tickLabels":true},"y":{"from":-1.5,"to":14.5,"tickStep":5,"tickLabels":[10]},"z":{"from":-1.5,"to":6,"tickStep":5,"tickLabels":true}},"curves":[{"x":"cos(t)","y":"t","z":"sin(t)","from":0,"to":"4pi","orientation":["3pi/4","11pi/4"]}]}
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which phrase describes the curve $\mathbf{r}(t)=3t\,\mathbf{i}+5\cos t\,\mathbf{j}+2\sin t\,\mathbf{k}?$"
  answer="a helix around the $x$-axis, elliptical in cross-section"
  hint="Leave out the component that keeps increasing, and ask what curve the other two components trace by themselves."
>}}
a helix around the $x$-axis, circular in cross-section
a helix around the $x$-axis, elliptical in cross-section
a helix around the $z$-axis, circular in cross-section
a helix around the $z$-axis, elliptical in cross-section
{{< /multiplechoice >}}

{{< fillin
  question="A helix with a circular cross-section of radius $6$ winds around the $z$-axis. It starts at the point $(6,0,0)$ when $t=0$ and turns counterclockwise, as seen from above, at a constant rate, making one full turn each time $t$ increases by $2\pi.$ It climbs at a constant rate, $10\pi$ units in each full turn. Write its equation. Enter $\mathbf{r}(t)$ as a vector."
  answer="\langle 6\cos t,6\sin t,5t\rangle"
  answerDisplay="$\mathbf{r}(t)=6\cos t\,\mathbf{i}+6\sin t\,\mathbf{j}+5t\,\mathbf{k}$"
  hint="Write the circle in the first two components. For the third, find how far the helix climbs for each unit of $t.$"
>}}

### Define the limit of a vector-valued function

{{< fillin
  question="Given the vector-valued function $\mathbf{r}(t)=\langle\cos t,\sin t\rangle,$ find the following value: $\lim_{t\to\pi/3}\mathbf{r}(t).$ Enter exact components."
  answer="\langle\frac{1}{2},\frac{\sqrt{3}}{2}\rangle"
  answerForm="evaluated-trig exact"
  answerDisplay="$\left\langle\tfrac{1}{2},\tfrac{\sqrt{3}}{2}\right\rangle$"
  hint="Take the limit of each component function separately."
>}}

{{< fillin
  question="Given the vector-valued function $\mathbf{r}(t)=\langle\cos t,\sin t\rangle,$ find the following value: $\mathbf{r}\left(\tfrac{\pi}{3}\right).$ Enter exact components."
  answer="\langle\frac{1}{2},\frac{\sqrt{3}}{2}\rangle"
  answerForm="evaluated-trig exact"
  answerDisplay="$\left\langle\tfrac{1}{2},\tfrac{\sqrt{3}}{2}\right\rangle$"
  hint="Substitute the value of $t$ into both component functions."
>}}

{{< multiplechoice
  question="Given the vector-valued function $\mathbf{r}(t)=\langle\cos t,\sin t\rangle,$ is $\mathbf{r}(t)$ continuous at $t=\tfrac{\pi}{3}?$"
  answer="yes"
  hint="Check the three conditions in the definition of continuity at a point."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $\mathbf{r}(t)=\left\langle 5t-1,\tfrac{t^2-4}{t-2},\cos(\pi t)\right\rangle.$ Is $\mathbf{r}(t)$ continuous at $t=2?$"
  answer="no"
  hint="Check the three conditions in the definition of continuity at a point."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Let $\mathbf{r}(t)=e^t\,\mathbf{i}+\sin t\,\mathbf{j}+\ln t\,\mathbf{k}.$ Find the following value: $\mathbf{r}\left(\tfrac{\pi}{4}\right).$ Enter exact components."
  answer="\langle e^{\pi/4},\frac{\sqrt{2}}{2},\ln(\frac{\pi}{4})\rangle"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\left\langle e^{\pi/4},\tfrac{\sqrt{2}}{2},\ln\left(\tfrac{\pi}{4}\right)\right\rangle$"
  hint="Substitute the value of $t$ into all three component functions."
>}}

{{< fillin
  question="Let $\mathbf{r}(t)=e^t\,\mathbf{i}+\sin t\,\mathbf{j}+\ln t\,\mathbf{k}.$ Find the following value: $\lim_{t\to\pi/4}\mathbf{r}(t).$ Enter exact components."
  answer="\langle e^{\pi/4},\frac{\sqrt{2}}{2},\ln(\frac{\pi}{4})\rangle"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\left\langle e^{\pi/4},\tfrac{\sqrt{2}}{2},\ln\left(\tfrac{\pi}{4}\right)\right\rangle$"
  hint="Take the limit of each component function separately."
>}}

{{< multiplechoice
  question="Let $\mathbf{r}(t)=e^t\,\mathbf{i}+\sin t\,\mathbf{j}+\ln t\,\mathbf{k}.$ Is $\mathbf{r}(t)$ continuous at $t=\tfrac{\pi}{4}?$"
  answer="yes"
  hint="Check the three conditions in the definition of continuity at a point."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the limit of the following vector-valued function at the indicated value of $t$: $\lim_{t\to\pi/2}\mathbf{r}(t)$ for $\mathbf{r}(t)=e^t\,\mathbf{i}+\sin t\,\mathbf{j}+\ln t\,\mathbf{k}.$ Does the limit exist?"
  answer="the limit exists"
  hint="Take the limit of each component function separately. The theorem on the limit of a vector-valued function says what has to be true of all of them."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find the limit of the following vector-valued function at the indicated value of $t$: $\lim_{t\to\pi/2}\mathbf{r}(t)$ for $\mathbf{r}(t)=e^t\,\mathbf{i}+\sin t\,\mathbf{j}+\ln t\,\mathbf{k}.$ The limit exists. Enter it, with exact components."
  answer="\langle e^{\pi/2},1,\ln(\frac{\pi}{2})\rangle"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\left\langle e^{\pi/2},1,\ln\left(\tfrac{\pi}{2}\right)\right\rangle$"
  hint="Each component function is continuous at this value of $t,$ so its limit is its value there."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Find the limit of the following vector-valued function at the indicated value of $t$: $\lim_{t\to\infty}\mathbf{r}(t)$ for $\mathbf{r}(t)=2e^{-t}\,\mathbf{i}+e^{-t}\,\mathbf{j}+\ln(t-1)\,\mathbf{k}.$ Does the limit exist?"
  answer="the limit does not exist"
  hint="Take the limit of each component function separately. The theorem on the limit of a vector-valued function says what has to be true of all of them."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the limit of the following vector-valued function at the indicated value of $t$: $\lim_{t\to e^2}\left\langle t\ln(t),\tfrac{\ln t}{t^2},\sqrt{\ln(t^2)}\right\rangle.$ Does the limit exist?"
  answer="the limit exists"
  hint="Take the limit of each component function separately. The theorem on the limit of a vector-valued function says what has to be true of all of them."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find the limit of the following vector-valued function at the indicated value of $t$: $\lim_{t\to e^2}\left\langle t\ln(t),\tfrac{\ln t}{t^2},\sqrt{\ln(t^2)}\right\rangle.$ The limit exists. Enter it, with exact components and every logarithm evaluated."
  answer="\langle 2e^{2},\frac{2}{e^{4}},2\rangle"
  answerForm="exact evaluated-logarithm"
  answerDisplay="$2e^2\,\mathbf{i}+\tfrac{2}{e^4}\,\mathbf{j}+2\,\mathbf{k}$"
  hint="Substitute the value of $t$ into each component, and use the fact that the natural logarithm undoes a power of $e.$"
>}}
{{< /followup >}}

{{< fillin
  question="For what values of $t$ is $\mathbf{r}(t)=2e^{-t}\,\mathbf{i}+e^{-t}\,\mathbf{j}+\ln(t-1)\,\mathbf{k}$ continuous? Enter the set in interval notation."
  answer="(1,\infty)"
  answerForm="decimal"
  answerDisplay="$(1,\infty)$"
  hint="Find where each component function is defined and continuous, then keep the values of $t$ that all three allow."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 3.1: Vector-Valued Functions and Space Curves](https://openstax.org/books/calculus-volume-3/pages/3-1-vector-valued-functions-and-space-curves) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source’s figures are redrawn in one color as apfigure specs, and the helix is drawn in a parallel projection, so its second turn stands exactly over its first. Cross-references to numbered examples, figures, and equations are reworded to point to them in place, and a unit vector that the source prints in plain type is set in bold. Three statements are corrected, each with a source note: the vectors that are graphed belong to the range of the function, not its domain; one entry in the table of values for the helix; and the circle that is left when the last component of the helix is dropped. The checkpoints are interactive: the first is asked as four items, three values and the domain, and the second as a choice among four graphs. The hint of the first checkpoint is replaced for the item on the domain, and the hint of the last names the formula in words. Selected end-of-section exercises are adapted into interactive practice, with instructions added on how to enter a vector, a point, an equation, a set, and exact components. The component functions, the domains of the two functions with an excluded family of values, and the sketches of the curve with asymptotes and of the helix are asked as multiple choice; the helix is asked for two turns of the curve, and in each of its graphs the axis of the coil is drawn to a shorter scale than the other two axes. The exercises on limits ask first whether the limit exists. Where a function is said to be continuous or not, the reason is not asked, and the graph in the exercise on $\langle\cos t,\sin t\rangle$ is not asked. In the two exercises on eliminating the parameter, the sketches and the names of the curves are not asked, and for the second the direction of the curve is asked apart. One of the questions on continuity, two of the questions on helices, and the two questions on writing a function in component form and in unit-vector form were written for this page. The exercises that ask only for a plot made with technology are not asked, nor are the one that asks for a vector-valued function that traces $\langle t,t^2\rangle,$ which prints the function it asks for, and the one that asks for the path of a roller coaster, which has many right answers. Three small slips are corrected: the sentence on the arrows of a helix names the helix that is graphed, a repeated “for” is dropped from the instruction of the example on limits, and the key term on the limit writes the magnitude of a vector with double bars.</small>
