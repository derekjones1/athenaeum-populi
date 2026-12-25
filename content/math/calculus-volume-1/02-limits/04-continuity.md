---
title: Continuity
description: >-
  The three conditions for continuity at a point, removable, jump, and
  infinite discontinuities, continuity over an interval, the Composite
  Function Theorem, and the Intermediate Value Theorem — adapted from
  OpenStax Calculus Volume 1, Section 2.4.
source_section: "2.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the three conditions for continuity at a point.
- Describe three kinds of discontinuities.
- Define continuity on an interval.
- State the theorem for limits of composite functions.
- Provide an example of the intermediate value theorem.
{{< /callout >}}

Many functions have the property that their graphs can be traced with a pencil without lifting the pencil from the page. Such functions are called *continuous*. Other functions have points at which a break in the graph occurs, but satisfy this property over intervals contained in their domains. They are continuous on these intervals and are said to have a *discontinuity at a point* where a break occurs.

We begin our investigation of continuity by exploring what it means for a function to have *continuity at a point*. Intuitively, a function is continuous at a particular point if there is no break in its graph at that point.

## Continuity at a Point

Before we look at a formal definition of what it means for a function to be continuous at a point, let’s consider various functions that fail to meet our intuitive notion of what it means to be continuous at a point. We then create a list of conditions that prevent such failures.

Our first function of interest is shown in the graph below. We see that the graph of $f(x)$ has a hole at $a.$ In fact, $f(a)$ is undefined. At the very least, for $f(x)$ to be continuous at $a,$ we need the following condition:

$$\text{i. }f(a)\text{ is defined.}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A straight line labeled f(x), rising from the lower left to the upper right, crossing the negative x-axis and then the positive y-axis. A point a is marked on the positive x-axis, and the line has an open circle directly above a.","xMin":-4.8,"xMax":4.8,"yMin":-4.8,"yMax":4.8,"unit":21,"grid":false,"tickLabels":false,"segments":[{"from":[-4,-1.6],"to":[4,3.2]}],"points":[{"at":[2,2],"open":true}],"texts":[{"at":[3.4,2.0],"text":"f(x)","italic":true}],"xMarks":[{"at":2,"label":"a"}]}
{{< /apfigure >}}

*The function $f(x)$ is not continuous at $a$ because $f(a)$ is undefined.*

However, as we see in the next graph, this condition alone is insufficient to guarantee continuity at the point $a.$ Although $f(a)$ is defined, the function has a gap at $a.$ In this example, the gap exists because $\lim_{x\to a}f(x)$ does not exist. We must add another condition for continuity at $a$—namely,

$$\text{ii. }\lim\limits_{x\to a}f(x)\text{ exists.}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph in two pieces with a point a marked on the positive x-axis. The first piece is a line rising through the origin from the lower left to a filled dot above a. The second piece, labeled f(x), starts at an open circle higher up above a and rises to the right, parallel to the first.","xMin":-4.8,"xMax":4.8,"yMin":-4.8,"yMax":4.8,"unit":21,"grid":false,"tickLabels":false,"segments":[{"from":[-4,-2.4],"to":[2,1.2]},{"from":[2,2.6],"to":[4,3.8]}],"points":[{"at":[2,1.2]},{"at":[2,2.6],"open":true}],"texts":[{"at":[3.5,2.5],"text":"f(x)","italic":true}],"xMarks":[{"at":2,"label":"a"}]}
{{< /apfigure >}}

*The function $f(x)$ is not continuous at $a$ because $\lim_{x\to a}f(x)$ does not exist.*

However, as we see in the graph below, these two conditions by themselves do not guarantee continuity at a point. The function in this figure satisfies both of our first two conditions, but is still not continuous at $a.$ We must add a third condition to our list:

$$\text{iii. }\lim\limits_{x\to a}f(x)=f(a).$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A straight line labeled f(x), rising from the lower left to the upper right, crossing the negative x-axis and then the positive y-axis. A point a is marked on the positive x-axis; the line has an open circle directly above a, and a separate filled dot sits higher up, also directly above a.","xMin":-4.8,"xMax":4.8,"yMin":-4.8,"yMax":4.8,"unit":21,"grid":false,"tickLabels":false,"segments":[{"from":[-4,-1.6],"to":[4,3.2]}],"points":[{"at":[2,2],"open":true},{"at":[2,3.4]}],"texts":[{"at":[3.4,2.0],"text":"f(x)","italic":true}],"xMarks":[{"at":2,"label":"a"}]}
{{< /apfigure >}}

*The function $f(x)$ is not continuous at $a$ because $\lim_{x\to a}f(x)\ne f(a).$*

Now we put our list of conditions together and form a definition of continuity at a point.

{{< callout type="info" >}}
**Definition.** A function $f(x)$ is **continuous at a point** $a$ if and only if the following three conditions are satisfied:

i. $f(a)$ is defined

ii. $\lim_{x\to a}f(x)$ exists

iii. $\lim_{x\to a}f(x)=f(a)$

A function is **discontinuous at a point** $a$ if it fails to be continuous at $a.$
{{< /callout >}}

The following procedure can be used to analyze the continuity of a function at a point using this definition.

{{< callout type="info" >}}
**Problem-Solving Strategy: Determining Continuity at a Point**

1. Check to see if $f(a)$ is defined. If $f(a)$ is undefined, we need go no further. The function is not continuous at $a.$ If $f(a)$ is defined, continue to step 2.
2. Compute $\lim_{x\to a}f(x).$ In some cases, we may need to do this by first computing $\lim_{x\to a^-}f(x)$ and $\lim_{x\to a^+}f(x).$ If $\lim_{x\to a}f(x)$ does not exist (that is, it is not a real number), then the function is not continuous at $a$ and the problem is solved. If $\lim_{x\to a}f(x)$ exists, then continue to step 3.
3. Compare $f(a)$ and $\lim_{x\to a}f(x).$ If $\lim_{x\to a}f(x)\ne f(a),$ then the function is not continuous at $a.$ If $\lim_{x\to a}f(x)=f(a),$ then the function is continuous at $a.$
{{< /callout >}}

The next three examples demonstrate how to apply this definition to determine whether a function is continuous at a given point. These examples illustrate situations in which each of the conditions for continuity in the definition succeed or fail.

### Example: Determining Continuity at a Point, Condition 1

Using the definition, determine whether the function $f(x)=\tfrac{x^2-4}{x-2}$ is continuous at $x=2.$ Justify the conclusion.

**Solution**

Let’s begin by trying to calculate $f(2).$ We can see that $f(2)=0/0,$ which is undefined. Therefore, $f(x)=\tfrac{x^2-4}{x-2}$ is discontinuous at 2 because $f(2)$ is undefined. The graph of $f(x)$ is shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = (x² − 4)/(x − 2), a straight line rising from (−5, −3) through (−2, 0) and (0, 2) to (5, 7), with an open circle at (2, 4).","xMin":-5.6,"xMax":5.6,"yMin":-3.6,"yMax":7.6,"unit":24,"grid":false,"tickLabels":true,"segments":[{"from":[-5,-3],"to":[5,7]}],"points":[{"at":[2,4],"open":true}],"texts":[{"at":[3.7,4.2],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*The function $f(x)$ is discontinuous at 2 because $f(2)$ is undefined.*

### Example: Determining Continuity at a Point, Condition 2

Using the definition, determine whether the function ${f(x)=\begin{cases}-x^2+4 & \text{if } x\le3\\ 4x-8 & \text{if } x>3\end{cases}}$ is continuous at $x=3.$ Justify the conclusion.

**Solution**

Let’s begin by trying to calculate $f(3).$

$$f(3)=-(3^2)+4=-5.$$

Thus, $f(3)$ is defined. Next, we calculate $\lim_{x\to3}f(x).$ To do this, we must compute $\lim_{x\to3^-}f(x)$ and $\lim_{x\to3^+}f(x):$

$$\lim\limits_{x\to3^-}f(x)=-(3^2)+4=-5$$

and

$$\lim\limits_{x\to3^+}f(x)=4(3)-8=4.$$

Therefore, $\lim_{x\to3}f(x)$ does not exist. Thus, $f(x)$ is not continuous at 3. The graph of $f(x)$ is shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = −x² + 4 if x ≤ 3 and 4x − 8 if x > 3. A downward-opening parabola with its vertex at (0, 4) runs from (−3, −5) to a filled dot at (3, −5); a steep line starts at an open circle at (3, 4) and rises to (4, 8).","xMin":-5.6,"xMax":5.6,"yMin":-6.5,"yMax":8.6,"unit":22,"grid":false,"tickLabels":true,"quadratics":[{"a":-1,"b":0,"c":4,"from":-3,"to":3,"arrows":false}],"segments":[{"from":[3,4],"to":[4,8]}],"points":[{"at":[3,-5]},{"at":[3,4],"open":true}],"texts":[{"at":[4.3,5.4],"text":"f(x)","italic":true}],"xTickSides":[{"at":-2,"side":"nw"},{"at":2,"side":"ne"}],"yTickSides":[{"at":4,"side":"ne"}]}
{{< /apfigure >}}

*The function $f(x)$ is not continuous at 3 because $\lim_{x\to3}f(x)$ does not exist.*

### Example: Determining Continuity at a Point, Condition 3

Using the definition, determine whether the function ${f(x)=\begin{cases}\tfrac{\sin x}{x} & \text{if } x\ne0\\ 1 & \text{if } x=0\end{cases}}$ is continuous at $x=0.$

**Solution**

First, observe that

$$f(0)=1.$$

Next,

$$\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}\tfrac{\sin x}{x}=1.$$

Last, compare $f(0)$ and $\lim_{x\to0}f(x).$ We see that

$$f(0)=1=\lim\limits_{x\to0}f(x).$$

Since all three of the conditions in the definition of continuity are satisfied, $f(x)$ is continuous at $x=0.$

{{< multiplechoice
  question="Using the definition, determine whether the function ${f(x)=\begin{cases}2x+1 & \text{if } x<1\\ 2 & \text{if } x=1\\ -x+4 & \text{if } x>1\end{cases}}$ is continuous at $x=1.$ If the function is not continuous at 1, indicate the condition for continuity at a point that fails to hold."
  answer="$\lim_{x\to1}f(x)$ exists but differs from $f(1)$"
  hint="Check each condition of the definition."
>}}
$f$ is continuous at $1$
$f(1)$ is undefined
$\lim_{x\to1}f(x)$ does not exist
$\lim_{x\to1}f(x)$ exists but differs from $f(1)$
{{< /multiplechoice >}}

By applying the definition of continuity and previously established theorems concerning the evaluation of limits, we can state the following theorem.

{{< callout type="info" >}}
**Continuity of Polynomials and Rational Functions.** Polynomials and rational functions are continuous at every point in their domains.
{{< /callout >}}

**Proof**

Previously, we showed that if $p(x)$ and $q(x)$ are polynomials, $\lim_{x\to a}p(x)=p(a)$ for every polynomial $p(x)$ and $\lim_{x\to a}\tfrac{p(x)}{q(x)}=\tfrac{p(a)}{q(a)}$ as long as $q(a)\ne0.$ Therefore, polynomials and rational functions are continuous on their domains.

□

We now apply the theorem Continuity of Polynomials and Rational Functions to determine the points at which a given rational function is continuous.

### Example: Continuity of a Rational Function

For what values of $x$ is $f(x)=\tfrac{x+1}{x-5}$ continuous?

**Solution**

The rational function $f(x)=\tfrac{x+1}{x-5}$ is continuous for every value of $x$ except $x=5.$

{{< fillin
  question="For what values of $x$ is $f(x)=3x^4-4x^2$ continuous? Enter the set in interval notation."
  answer="(-\infty,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,\infty)$: $f(x)$ is continuous at every real number."
  hint="Use the theorem Continuity of Polynomials and Rational Functions."
>}}

## Types of Discontinuities

As we have seen in the examples on Condition 1 and Condition 2 above, discontinuities take on several different appearances. We classify the types of discontinuities we have seen thus far as removable discontinuities, infinite discontinuities, or jump discontinuities. Intuitively, a **removable discontinuity** is a discontinuity for which there is a hole in the graph, a **jump discontinuity** is a noninfinite discontinuity for which the sections of the function do not meet up, and an **infinite discontinuity** is a discontinuity located at a vertical asymptote. The three graphs below illustrate the differences in these types of discontinuities. Although these terms provide a handy way of describing three common types of discontinuities, keep in mind that not all discontinuities fit neatly into these categories.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a), labeled removable discontinuity: a straight line f(x) rising from the lower left to the upper right, with an open circle on the line above the point a on the positive x-axis and a filled dot higher up, also directly above a.","caption":"(a)","xMin":-4.8,"xMax":4.8,"yMin":-4.8,"yMax":4.8,"unit":20,"grid":false,"tickLabels":false,"segments":[{"from":[-4,-1.6],"to":[4,3.2]}],"points":[{"at":[2,2],"open":true},{"at":[2,3.4]}],"texts":[{"at":[3.5,2.0],"text":"f(x)","italic":true},{"at":[1.7,-2.4],"text":"removable"},{"at":[1.7,-3.1],"text":"discontinuity"}],"xMarks":[{"at":2,"label":"a"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b), labeled jump discontinuity: a line rising through the origin from the lower left to a filled dot above the point a on the positive x-axis, and a second line, labeled f(x), starting at an open circle higher up above a and rising to the right.","caption":"(b)","xMin":-4.8,"xMax":4.8,"yMin":-4.8,"yMax":4.8,"unit":20,"grid":false,"tickLabels":false,"segments":[{"from":[-4,-2.4],"to":[2,1.2]},{"from":[2,2.6],"to":[4,3.8]}],"points":[{"at":[2,1.2]},{"at":[2,2.6],"open":true}],"texts":[{"at":[3.6,2.5],"text":"f(x)","italic":true},{"at":[1.6,-2.4],"text":"jump"},{"at":[1.6,-3.1],"text":"discontinuity"}],"xMarks":[{"at":2,"label":"a"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c), labeled infinite discontinuity: a dashed vertical asymptote at x = a, with a on the positive x-axis. To the left of it the curve runs just above the x-axis from the left and then rises without bound as x approaches a; to the right of it the curve comes up from far below and levels off just below the x-axis.","caption":"(c)","xMin":-4.8,"xMax":4.8,"yMin":-4.8,"yMax":4.8,"unit":20,"grid":false,"tickLabels":false,"rationals":[{"num":[3.33,-4.8,2.4,-0.4],"den":[8,-12,6,-1],"from":-4,"to":1.98,"arrows":false},{"num":[-3.41,5.4,-2.7,0.45],"den":[8,-12,6,-1],"from":2.02,"to":4,"arrows":false}],"lines":[{"x":2,"dashed":true,"arrows":false}],"texts":[{"at":[3.6,-2.4],"text":"infinite"},{"at":[3.6,-3.1],"text":"discontinuity"}],"xMarks":[{"at":2,"label":"a"}]}
{{< /apfigure >}}

*Discontinuities are classified as (a) removable, (b) jump, or (c) infinite.*

These three discontinuities are formally defined as follows:

{{< callout type="info" >}}
**Definition.** If $f(x)$ is discontinuous at $a,$ then

1. $f$ has a **removable discontinuity** at $a$ if $\lim_{x\to a}f(x)$ exists. (Note: When we state that $\lim_{x\to a}f(x)$ exists, we mean that $\lim_{x\to a}f(x)=L,$ where $L$ is a real number.)
2. $f$ has a **jump discontinuity** at $a$ if $\lim_{x\to a^-}f(x)$ and $\lim_{x\to a^+}f(x)$ both exist, but $\lim_{x\to a^-}f(x)\ne\lim_{x\to a^+}f(x).$ (Note: When we state that $\lim_{x\to a^-}f(x)$ and $\lim_{x\to a^+}f(x)$ both exist, we mean that both are real-valued and that neither takes on the values $\pm\infty.$)
3. $f$ has an **infinite discontinuity** at $a$ if $\lim_{x\to a^-}f(x)=\pm\infty$ and/or $\lim_{x\to a^+}f(x)=\pm\infty.$
{{< /callout >}}

### Example: Classifying a Discontinuity

In the example Determining Continuity at a Point, Condition 1, we showed that $f(x)=\tfrac{x^2-4}{x-2}$ is discontinuous at $x=2.$ Classify this discontinuity as removable, jump, or infinite.

**Solution**

To classify the discontinuity at 2 we must evaluate $\lim_{x\to2}f(x):$

$$\begin{array}{rcl}\lim\limits_{x\to2}f(x)&=&\lim\limits_{x\to2}\tfrac{x^2-4}{x-2}\\[10pt] &=&\lim\limits_{x\to2}\tfrac{(x-2)(x+2)}{x-2}\\[10pt] &=&\lim\limits_{x\to2}(x+2)\\[10pt] &=&4.\end{array}$$

Since $f$ is discontinuous at 2 and $\lim_{x\to2}f(x)$ exists, $f$ has a removable discontinuity at $x=2.$

### Example: Classifying a Discontinuity

In the example Determining Continuity at a Point, Condition 2, we showed that ${f(x)=\begin{cases}-x^2+4 & \text{if } x\le3\\ 4x-8 & \text{if } x>3\end{cases}}$ is discontinuous at $x=3.$ Classify this discontinuity as removable, jump, or infinite.

**Solution**

Earlier, we showed that $f$ is discontinuous at 3 because $\lim_{x\to3}f(x)$ does not exist. However, since $\lim_{x\to3^-}f(x)=-5$ and $\lim_{x\to3^+}f(x)=4$ both exist, we conclude that the function has a jump discontinuity at 3.

### Example: Classifying a Discontinuity

Determine whether $f(x)=\tfrac{x+2}{x+1}$ is continuous at $-1.$ If the function is discontinuous at $-1,$ classify the discontinuity as removable, jump, or infinite.

**Solution**

The function value $f(-1)$ is undefined. Therefore, the function is not continuous at $-1.$ To determine the type of discontinuity, we must determine the limit at $-1.$ We see that $\lim_{x\to-1^-}\tfrac{x+2}{x+1}=-\infty$ and $\lim_{x\to-1^+}\tfrac{x+2}{x+1}=+\infty.$ Therefore, the function has an infinite discontinuity at $-1.$

{{< multiplechoice
  question="For ${f(x)=\begin{cases}x^2 & \text{if } x\ne1\\ 3 & \text{if } x=1\end{cases}},$ decide whether $f$ is continuous at 1. If $f$ is not continuous at 1, classify the discontinuity as removable, jump, or infinite."
  answer="removable discontinuity"
  hint="Follow the steps in the Problem-Solving Strategy, Determining Continuity at a Point. If the function is discontinuous at $1,$ look at $\lim_{x\to1}f(x)$ and use the definition to determine the type of discontinuity."
>}}
continuous
removable discontinuity
jump discontinuity
infinite discontinuity
{{< /multiplechoice >}}

## Continuity over an Interval

Now that we have explored the concept of continuity at a point, we extend that idea to **continuity over an interval**. As we develop this idea for different types of intervals, it may be useful to keep in mind the intuitive idea that a function is continuous over an interval if we can use a pencil to trace the function between any two points in the interval without lifting the pencil from the paper. In preparation for defining continuity on an interval, we begin by looking at the definition of what it means for a function to be continuous from the right at a point and continuous from the left at a point.

{{< callout type="info" >}}
**Continuity from the Right and from the Left.** A function $f(x)$ is said to be **continuous from the right** at $a$ if $\lim_{x\to a^+}f(x)=f(a).$

A function $f(x)$ is said to be **continuous from the left** at $a$ if $\lim_{x\to a^-}f(x)=f(a).$
{{< /callout >}}

A function is continuous over an open interval if it is continuous at every point in the interval. A function $f(x)$ is continuous over a closed interval of the form $[a,b]$ if it is continuous at every point in $(a,b)$ and is continuous from the right at $a$ and is continuous from the left at $b.$ Analogously, a function $f(x)$ is continuous over an interval of the form $(a,b]$ if it is continuous over $(a,b)$ and is continuous from the left at $b.$ Continuity over other types of intervals is defined in a similar fashion.

Requiring that $\lim_{x\to a^+}f(x)=f(a)$ and $\lim_{x\to b^-}f(x)=f(b)$ ensures that we can trace the graph of the function from the point $(a,f(a))$ to the point $(b,f(b))$ without lifting the pencil. If, for example, $\lim_{x\to a^+}f(x)\ne f(a),$ we would need to lift our pencil to jump from $f(a)$ to the graph of the rest of the function over $(a,b].$

### Example: Continuity on an Interval

State the interval(s) over which the function $f(x)=\tfrac{x-1}{x^2+2x}$ is continuous.

**Solution**

Since $f(x)=\tfrac{x-1}{x^2+2x}$ is a rational function, it is continuous at every point in its domain. The domain of $f(x)$ is the set $(-\infty,-2)\cup(-2,0)\cup(0,+\infty).$ Thus, $f(x)$ is continuous over each of the intervals $(-\infty,-2),$ $(-2,0),$ and $(0,+\infty).$

### Example: Continuity over an Interval

State the interval(s) over which the function $f(x)=\sqrt{4-x^2}$ is continuous.

**Solution**

From the limit laws, we know that $\lim_{x\to a}\sqrt{4-x^2}=\sqrt{4-a^2}$ for all values of $a$ in $(-2,2).$ We also know that $\lim_{x\to-2^+}\sqrt{4-x^2}=0$ exists and $\lim_{x\to2^-}\sqrt{4-x^2}=0$ exists. Therefore, $f(x)$ is continuous over the interval $[-2,2].$

{{< fillin
  question="State the interval(s) over which the function $f(x)=\sqrt{x+3}$ is continuous. Enter the interval in interval notation."
  answer="[-3,\infty)"
  answerForm="decimal"
  answerDisplay="$[-3,+\infty)$"
  hint="Use the example Continuity over an Interval, on $f(x)=\sqrt{4-x^2},$ as a guide for solving."
>}}

The Composite Function Theorem allows us to expand our ability to compute limits. In particular, this theorem ultimately allows us to demonstrate that trigonometric functions are continuous over their domains.

{{< callout type="info" >}}
**Composite Function Theorem.** If $f(x)$ is continuous at $L$ and $\lim_{x\to a}g(x)=L,$ then

$$\lim\limits_{x\to a}f(g(x))=f\left(\lim\limits_{x\to a}g(x)\right)=f(L).$$
{{< /callout >}}

Before we move on to the next example, recall that earlier, in the section on limit laws, we showed $\lim_{x\to0}\cos x=1=\cos(0).$ Consequently, we know that $f(x)=\cos x$ is continuous at 0. In the next example we see how to combine this result with the composite function theorem.

### Example: Limit of a Composite Cosine Function

Evaluate $\lim_{x\to\pi/2}\cos\left(x-\tfrac{\pi}{2}\right).$

**Solution**

The given function is a composite of $\cos x$ and $x-\tfrac{\pi}{2}.$ Since $\lim_{x\to\pi/2}\left(x-\tfrac{\pi}{2}\right)=0$ and $\cos x$ is continuous at 0, we may apply the composite function theorem. Thus,

$$\lim\limits_{x\to\pi/2}\cos\left(x-\tfrac{\pi}{2}\right)=\cos\left(\lim\limits_{x\to\pi/2}\left(x-\tfrac{\pi}{2}\right)\right)=\cos(0)=1.$$

{{< fillin
  question="Evaluate $\lim_{x\to\pi}\sin(x-\pi).$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="$f(x)=\sin x$ is continuous at $0.$ Use the example Limit of a Composite Cosine Function as a guide."
>}}

The proof of the next theorem uses the composite function theorem as well as the continuity of $f(x)=\sin x$ and $g(x)=\cos x$ at the point 0 to show that trigonometric functions are continuous over their entire domains.

{{< callout type="info" >}}
**Continuity of Trigonometric Functions.** Trigonometric functions are continuous over their entire domains.
{{< /callout >}}

**Proof**

We begin by demonstrating that $\cos x$ is continuous at every real number. To do this, we must show that $\lim_{x\to a}\cos x=\cos a$ for all values of $a.$

$$\begin{aligned}\lim\limits_{x\to a}\cos x&=\lim\limits_{x\to a}\cos((x-a)+a)&&x=x-a+a\\[10pt] &=\lim\limits_{x\to a}(\cos(x-a)\cos a-\sin(x-a)\sin a)&&\text{cosine of a sum}\\[10pt] &=\cos\bigl(\lim\limits_{x\to a}(x-a)\bigr)\cos a-\sin\bigl(\lim\limits_{x\to a}(x-a)\bigr)\sin a&&\text{continuity at }0\\[10pt] &=\cos(0)\cos a-\sin(0)\sin a&&\lim\limits_{x\to a}(x-a)=0\\[10pt] &=1\cdot\cos a-0\cdot\sin a=\cos a&&\text{evaluate and simplify}\end{aligned}$$

The proof that $\sin x$ is continuous at every real number is analogous. Because the remaining trigonometric functions may be expressed in terms of $\sin x$ and $\cos x,$ their continuity follows from the quotient limit law.

□

As you can see, the composite function theorem is invaluable in demonstrating the continuity of trigonometric functions. As we continue our study of calculus, we revisit this theorem many times.

## The Intermediate Value Theorem

Functions that are continuous over intervals of the form $[a,b],$ where $a$ and $b$ are real numbers, exhibit many useful properties. Throughout our study of calculus, we will encounter many powerful theorems concerning such functions. The first of these theorems is the **Intermediate Value Theorem**.

{{< callout type="info" >}}
**The Intermediate Value Theorem.** Let $f$ be continuous over a closed, bounded interval $[a,b].$ If $z$ is any real number between $f(a)$ and $f(b),$ then there is a number $c$ in $[a,b]$ satisfying $f(c)=z,$ as the figure below shows.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A continuous curve f(x) that rises from the left to a peak just right of the y-axis, falls through the point (a, f(a)) to a low point, and then climbs steeply through (c, z) and (b, f(b)). Dashed lines run from a, c, and b on the x-axis up to the curve and across to f(a), z, and f(b) on the y-axis; c lies between a and b, and z lies between f(a) and f(b).","xMin":-2.6,"xMax":8.4,"yMin":-0.6,"yMax":9.9,"unit":40,"grid":false,"tickLabels":false,"xLabel":"","yLabel":"","polynomials":[{"coeffs":[3.08714,0.232437,-0.484679,-0.0390548,0.036653,0.00256517,-0.00143528,9.48067e-05],"from":-2.08,"to":7.59,"arrows":false}],"segments":[{"from":[1.5,0],"to":[1.5,2.4],"dashed":true},{"from":[0,2.4],"to":[1.5,2.4],"dashed":true},{"from":[6.07,0],"to":[6.07,5.8],"dashed":true},{"from":[0,5.8],"to":[6.07,5.8],"dashed":true},{"from":[6.85,0],"to":[6.85,7.58],"dashed":true},{"from":[0,7.58],"to":[6.85,7.58],"dashed":true}],"xMarks":[{"at":1.5,"label":"a"},{"at":6.07,"label":"c"},{"at":6.85,"label":"b"}],"yMarks":[{"at":2.4,"label":"f(a)"},{"at":5.8,"label":"z"},{"at":7.58,"label":"f(b)"}],"texts":[{"at":[7.75,7.9],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*There is a number $c\in[a,b]$ that satisfies $f(c)=z.$*
{{< /callout >}}

### Example: Application of the Intermediate Value Theorem

Show that $f(x)=x-\cos x$ has at least one zero.

**Solution**

Since $f(x)=x-\cos x$ is continuous over $(-\infty,+\infty),$ it is continuous over any closed interval of the form $[a,b].$ If you can find an interval $[a,b]$ such that $f(a)$ and $f(b)$ have opposite signs, you can use the Intermediate Value Theorem to conclude there must be a real number $c$ in $(a,b)$ that satisfies $f(c)=0.$ Note that

$$f(0)=0-\cos(0)=-1<0$$

and

$$f\left(\tfrac{\pi}{2}\right)=\tfrac{\pi}{2}-\cos\tfrac{\pi}{2}=\tfrac{\pi}{2}>0.$$

Using the Intermediate Value Theorem, we can see that there must be a real number $c$ in $[0,\pi/2]$ that satisfies $f(c)=0.$ Therefore, $f(x)=x-\cos x$ has at least one zero.

### Example: When Can You Apply the Intermediate Value Theorem?

If $f(x)$ is continuous over $[0,2],$ $f(0)>0$ and $f(2)>0,$ can we use the Intermediate Value Theorem to conclude that $f(x)$ has no zeros in the interval $[0,2]?$ Explain.

**Solution**

No. The Intermediate Value Theorem only allows us to conclude that we can find a value between $f(0)$ and $f(2);$ it doesn’t allow us to conclude that we can’t find other values. To see this more clearly, consider the function $f(x)=(x-1)^2.$ It satisfies $f(0)=1>0,$ $f(2)=1>0,$ and $f(1)=0.$

### Example: When Can You Apply the Intermediate Value Theorem?

For $f(x)=1/x,$ $f(-1)=-1<0$ and $f(1)=1>0.$ Can we conclude that $f(x)$ has a zero in the interval $[-1,1]?$

**Solution**

No. The function is not continuous over $[-1,1].$ The Intermediate Value Theorem does not apply here.

{{< selfcheck question="Show that $f(x)=x^3-x^2-3x+1$ has a zero over the interval $[0,1].$" hint="Find $f(0)$ and $f(1).$ Apply the Intermediate Value Theorem." >}}
$f(0)=1>0,$ $f(1)=-2<0;$ $f(x)$ is continuous over $[0,1].$ It must have a zero on this interval.
===CHECKS===
f(0) = 1 > 0
f(1) = −2 < 0
f(x) is continuous over [0, 1]
It must have a zero on this interval
{{< /selfcheck >}}

## Key concepts

- For a function to be continuous at a point, it must be defined at that point, its limit must exist at the point, and the value of the function at that point must equal the value of the limit at that point.
- Discontinuities may be classified as removable, jump, or infinite.
- A function is continuous over an open interval if it is continuous at every point in the interval. It is continuous over a closed interval if it is continuous at every point in its interior and is continuous at its endpoints.
- The composite function theorem states: If $f(x)$ is continuous at $L$ and $\lim_{x\to a}g(x)=L,$ then $\lim_{x\to a}f(g(x))=f\left(\lim_{x\to a}g(x)\right)=f(L).$
- The Intermediate Value Theorem guarantees that if a function is continuous over a closed interval, then the function takes on every value between the values at its endpoints.

## Key terms

- **continuity at a point** — A function $f(x)$ is continuous at a point $a$ if and only if the following three conditions are satisfied: (1) $f(a)$ is defined, (2) $\lim_{x\to a}f(x)$ exists, and (3) $\lim_{x\to a}f(x)=f(a)$
- **continuity from the left** — A function is continuous from the left at $b$ if $\lim_{x\to b^-}f(x)=f(b)$
- **continuity from the right** — A function is continuous from the right at $a$ if $\lim_{x\to a^+}f(x)=f(a)$
- **continuity over an interval** — a function that can be traced with a pencil without lifting the pencil; a function is continuous over an open interval if it is continuous at every point in the interval; a function $f(x)$ is continuous over a closed interval of the form $[a,b]$ if it is continuous at every point in $(a,b),$ and it is continuous from the right at $a$ and from the left at $b$
- **discontinuity at a point** — A function is discontinuous at a point or has a discontinuity at a point if it is not continuous at the point
- **infinite discontinuity** — An infinite discontinuity occurs at a point $a$ if $\lim_{x\to a^-}f(x)=\pm\infty$ or $\lim_{x\to a^+}f(x)=\pm\infty$
- **Intermediate Value Theorem** — Let $f$ be continuous over a closed bounded interval $[a,b];$ if $z$ is any real number between $f(a)$ and $f(b),$ then there is a number $c$ in $[a,b]$ satisfying $f(c)=z$
- **jump discontinuity** — A jump discontinuity occurs at a point $a$ if $\lim_{x\to a^-}f(x)$ and $\lim_{x\to a^+}f(x)$ both exist, but $\lim_{x\to a^-}f(x)\ne\lim_{x\to a^+}f(x)$
- **removable discontinuity** — A removable discontinuity occurs at a point $a$ if $f(x)$ is discontinuous at $a,$ but $\lim_{x\to a}f(x)$ exists

## Practice

### Explain the three conditions for continuity at a point

{{< multiplechoice
  question="Decide if the function is continuous at the given point. If it is discontinuous, what type of discontinuity is it? $f(x)=\tfrac{2x^2-5x+3}{x-1}$ at $x=1$"
  answer="removable discontinuity"
  hint="Check whether $f(1)$ is defined, then factor the numerator to find $\lim_{x\to1}f(x).$"
>}}
continuous
removable discontinuity
jump discontinuity
infinite discontinuity
{{< /multiplechoice >}}

{{< multiplechoice
  question="Decide if the function is continuous at the given point. If it is discontinuous, what type of discontinuity is it? ${g(u)=\begin{cases}\tfrac{6u^2+u-2}{2u-1} & \text{if } u\ne\tfrac{1}{2}\\[6pt] \tfrac{7}{2} & \text{if } u=\tfrac{1}{2}\end{cases}},$ at $u=\tfrac{1}{2}$"
  answer="continuous"
  hint="Factor the numerator of the first piece, find the limit as $u\to\tfrac{1}{2},$ and compare it with $g\left(\tfrac{1}{2}\right).$"
>}}
continuous
removable discontinuity
jump discontinuity
infinite discontinuity
{{< /multiplechoice >}}

{{< multiplechoice
  question="Decide if the function is continuous at the given point. If it is discontinuous, what type of discontinuity is it? ${f(x)=\begin{cases}x^2-e^x & \text{if } x<0\\ x-1 & \text{if } x\ge0\end{cases}},$ at $x=0$"
  answer="continuous"
  hint="Compute $\lim_{x\to0^-}f(x)$ from the first piece and $\lim_{x\to0^+}f(x)$ and $f(0)$ from the second, then check the three conditions."
>}}
continuous
removable discontinuity
jump discontinuity
infinite discontinuity
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the given statement is true: If a function is not continuous at a point, then it is not defined at that point."
  answer="false"
  hint="Compare the statement with each of the three conditions in the definition of continuity at a point."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="The following problems consider the scalar form of Coulomb’s law, which describes the electrostatic force between two point charges, such as electrons. It is given by the equation $F(r)=k_e\tfrac{|q_1q_2|}{r^2},$ where $k_e$ is Coulomb’s constant, $q_i$ are the magnitudes of the charges of the two particles, and $r$ is the distance between the two particles. To simplify the calculation of a model with many interacting particles, after some threshold value $r=R,$ we approximate $F$ as zero. Instead of making the force 0 at $R,$ we let the force be $10^{-20}\text{ N}$ for $r\ge R.$ Assume two protons, which have a magnitude of charge $1.6022\times10^{-19}\text{ C},$ and the Coulomb constant $k_e=8.988\times10^9\text{ Nm}^2/\text{C}^2.$ Is there a value $R$ that can make this system continuous? If so, find it. Enter $R$ in meters as a decimal, rounded to four significant figures."
  answer="0.0001519"
  answerForm="decimal"
  answerDisplay="$R=0.0001519\text{ m}$"
  hint="For continuity at $R,$ Coulomb’s law at $r=R$ must equal $10^{-20}\text{ N}.$ Set $k_e\tfrac{q^2}{R^2}=10^{-20}$ and solve for $R.$"
>}}

*Source note:* the source gives the constant force beyond $R$ without a unit; it is in newtons, the unit Coulomb’s law gives here.

{{< selfcheck question="Prove the following function is continuous everywhere: $f(\theta)=\sin\theta.$" hint="Check each of the three conditions in the definition of continuity at an arbitrary point $a.$" >}}
For all values of $a,$ $f(a)$ is defined, $\lim_{\theta\to a}f(\theta)$ exists, and $\lim_{\theta\to a}f(\theta)=f(a).$ Therefore, $f(\theta)$ is continuous everywhere.
===CHECKS===
For all values of a, f(a) is defined
lim f(θ) exists
lim f(θ) = f(a)
{{< /selfcheck >}}

{{< multiplechoice
  question="Where is ${f(x)=\begin{cases}0 & \text{if } x\text{ is irrational}\\ 1 & \text{if } x\text{ is rational}\end{cases}}$ continuous?"
  answer="nowhere"
  hint="At an arbitrary point $a,$ test condition ii of the definition of continuity, looking at the values $f(x)$ takes at rational and at irrational $x$ near $a.$"
>}}
everywhere
only at the rational numbers
only at the irrational numbers
nowhere
{{< /multiplechoice >}}

### Describe three kinds of discontinuities

{{< multiplechoice
  question="Determine the point(s), if any, at which $f(x)=\tfrac{x}{x^2-x}$ is discontinuous. Classify any discontinuity as jump, removable, infinite, or other."
  answer="removable discontinuity at $x=0;$ infinite discontinuity at $x=1$"
  hint="Find where the denominator is zero, then cancel any common factor and compute the limit at each of those points."
>}}
infinite discontinuities at $x=0$ and $x=1$
infinite discontinuity at $x=1$ only
removable discontinuity at $x=0;$ infinite discontinuity at $x=1$
removable discontinuities at $x=0$ and $x=1$
{{< /multiplechoice >}}

{{< fillin
  question="Determine the point(s), if any, at which $f(x)=\tfrac{5}{e^x-2}$ is discontinuous. Enter the exact $x$-value."
  answer="\ln2"
  answerForm="exact-log"
  answerDisplay="$x=\ln2$"
  hint="Find where the denominator $e^x-2$ equals zero."
>}}

{{< multiplechoice
  question="Classify the discontinuity of $f(x)=\tfrac{5}{e^x-2}$ as jump, removable, infinite, or other."
  answer="infinite"
  hint="Find the one-sided limits of $f(x)$ at the point where its denominator is zero."
>}}
jump
removable
infinite
other
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine the point(s), if any, at which $H(x)=\tan2x$ is discontinuous. Classify any discontinuity as jump, removable, infinite, or other."
  answer="infinite discontinuities at $x=\tfrac{(2k+1)\pi}{4},$ for $k=0,\pm1,\pm2,\pm3,\ldots$"
  hint="Find where $\cos2x=0,$ then use the one-sided limits there to classify."
>}}
infinite discontinuities at $x=\tfrac{(2k+1)\pi}{2},$ for $k=0,\pm1,\pm2,\pm3,\ldots$
infinite discontinuities at $x=\tfrac{(2k+1)\pi}{4},$ for $k=0,\pm1,\pm2,\pm3,\ldots$
jump discontinuities at $x=\tfrac{(2k+1)\pi}{4},$ for $k=0,\pm1,\pm2,\pm3,\ldots$
infinite discontinuities at $x=\tfrac{k\pi}{2},$ for $k=0,\pm1,\pm2,\pm3,\ldots$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let ${f(x)=\begin{cases}3x, & x>1\\ x^3, & x<1\end{cases}}.$ Is it possible to find a value $k$ such that $f(1)=k,$ which makes $f(x)$ continuous for all real numbers?"
  answer="no"
  hint="Compute $\lim_{x\to1^-}f(x)$ and $\lim_{x\to1^+}f(x)$ and decide what type of discontinuity $f$ has at $1.$"
>}}
yes
no
{{< /multiplechoice >}}

### Define continuity on an interval

{{< fillin
  question="Find the value(s) of $k$ that makes ${f(x)=\begin{cases}3x+2, & x<k\\ 2x-3, & k\le x\le8\end{cases}}$ continuous over the given interval."
  answer="-5"
  answerForm="decimal"
  answerDisplay="$k=-5$"
  hint="The two pieces meet at $x=k;$ set the values of the two pieces at $x=k$ equal and solve for $k.$"
>}}

{{< fillin
  question="Find the value(s) of $k$ that makes ${f(x)=\begin{cases}\tfrac{x^2+3x+2}{x+2}, & x\ne-2\\ k, & x=-2\end{cases}}$ continuous over the given interval."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$k=-1$"
  hint="Factor the numerator of the first piece and find its limit as $x\to-2;$ continuity requires $f(-2)$ to equal that limit."
>}}

{{< fillin
  question="Find the value(s) of $k$ that makes ${f(x)=\begin{cases}\sqrt{kx}, & 0\le x\le3\\ x+1, & 3<x\le10\end{cases}}$ continuous over the given interval."
  answer="\frac{16}{3}"
  answerForm="lowest-terms"
  answerDisplay="$k=\tfrac{16}{3}$"
  hint="Make the value of the first piece at $x=3$ equal $\lim_{x\to3^+}f(x)$ from the second piece, then solve for $k.$"
>}}

{{< multiplechoice
  question="Determine whether the given statement is true: $f(t)=\tfrac{2}{e^t-e^{-t}}$ is continuous everywhere."
  answer="false"
  hint="Compare the domain of $f(t)$ with the set of all real numbers."
>}}
true
false
{{< /multiplechoice >}}

### State the theorem for limits of composite functions

{{< multiplechoice
  question="To evaluate $\lim_{x\to1}\sqrt{x+3}$ with the Composite Function Theorem, take the inner function $g(x)=x+3$ and the outer function $f(u)=\sqrt{u}.$ Which continuity does the theorem require?"
  answer="$f(u)=\sqrt{u}$ is continuous at $u=4$"
  hint="Identify the value the inner function approaches as $x\to1,$ then reread the theorem’s hypotheses."
>}}
$f(u)=\sqrt{u}$ is continuous at $u=1$
$g(x)=x+3$ is continuous at $x=1$
$f(u)=\sqrt{u}$ is continuous at $u=4$
$g(x)=x+3$ is continuous at $x=4$
{{< /multiplechoice >}}

{{< fillin
  question="Use the composite function theorem to evaluate $\lim_{x\to\pi}\cos(x-\pi).$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Find the limit of the inside function $x-\pi$ first, then use the continuity of $\cos x$ at that value."
>}}

### Provide an example of the intermediate value theorem

{{< selfcheck question="Use the Intermediate Value Theorem (IVT). A particle moving along a line has at each time $t$ a position function $s(t),$ which is continuous. Assume $s(2)=5$ and $s(5)=2.$ Another particle moves such that its position is given by $h(t)=s(t)-t.$ Explain why there must be a value $c$ for $2<c<5$ such that $h(c)=0.$" hint="Decide whether $h$ is continuous on $[2,5],$ evaluate $h$ at the two endpoints, and apply the IVT." >}}
Since both $s$ and $y=t$ are continuous everywhere, then $h(t)=s(t)-t$ is continuous everywhere and, in particular, it is continuous over the closed interval $[2,5].$ Also, $h(2)=3>0$ and $h(5)=-3<0.$ Therefore, by the IVT, there is a value $x=c$ such that $h(c)=0.$
===CHECKS===
both s and y = t are continuous everywhere
h(t) = s(t) − t is continuous over the closed interval [2, 5]
h(2) = 3 > 0 and h(5) = −3 < 0
by the IVT, there is a value x = c such that h(c) = 0
{{< /selfcheck >}}

{{< multiplechoice
  question="Use the Intermediate Value Theorem (IVT). Apply the IVT to determine whether $2^x=x^3$ has a solution in one of the intervals $[1.25,1.375]$ or $[1.375,1.5].$"
  answer="the IVT guarantees a solution in $[1.25,1.375]$ only"
  hint="Let $f(x)=2^x-x^3$ and compare the signs of $f(1.25),$ $f(1.375),$ and $f(1.5).$"
>}}
the IVT guarantees a solution in $[1.375,1.5]$ only
the IVT guarantees a solution in $[1.25,1.375]$ only
the IVT guarantees a solution in both intervals
the IVT guarantees a solution in neither interval
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the given statement is true: If $f(x)$ is continuous such that $f(a)$ and $f(b)$ have opposite signs, then $f(x)=0$ has exactly one solution in $[a,b].$"
  answer="false"
  hint="Reread what the Intermediate Value Theorem guarantees about $c,$ and what it does not."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the given statement is true: If $f(x)$ is continuous everywhere and $f(a),f(b)>0,$ then there is no root of $f(x)$ in the interval $[a,b].$"
  answer="false"
  hint="Recall exactly what the hypotheses and the conclusion of the Intermediate Value Theorem are."
>}}
true
false
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 2.4: Continuity](https://openstax.org/books/calculus-volume-1/pages/2-4-continuity) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec. The generic graphs that illustrate the three conditions and the three types of discontinuity are drawn with lines of a chosen slope and the point $a$ at a chosen place, the infinite-discontinuity branches and the Intermediate Value Theorem curve are fitted to formulas read off the source art, the two colors of the source art are drawn in one, and tick labels are added to the graphs of the Condition 1 and Condition 2 examples, whose source art has no ticks. Cross-references to numbered figures, examples, and theorems are reworded to point to them in place. Each checkpoint is an interactive component: the condition that fails is asked as one multiple choice among the three conditions of the definition and continuity, a classification as one multiple choice among continuous and the three types, and the Intermediate Value Theorem checkpoint as a self-check against its printed solution. Selected end-of-section exercises are adapted into interactive practice, each item carrying its exercise set’s instruction in its own stem: each continuity-at-a-point exercise is one multiple choice among continuous and the three types; an exercise whose answer names two points or a family of points is one multiple choice among complete descriptions, and the one whose answer names one point asks for the point and then the type; true-or-false exercises ask only for the verdict, not the justification; the yes-or-no exercise on redefining $f(1)$ and the exercise on $2^x=x^3$ ask only for the answer, not the brief explanation, and the sketch the first asks for is not asked; the Coulomb’s-law exercise carries the set’s instruction and the setup of the exercise before it in its stem and asks for $R$ as a decimal rounded to four significant figures; and the particle exercise and the proof that $\sin\theta$ is continuous are self-checks against their printed solutions, the proof asked of the one function $\sin\theta$ (“the following function”) rather than the set’s “the following functions”. The first exercise, $f(x)=\tfrac{1}{\sqrt{x}},$ is not asked, because its printed answer names no classification; the rocket exercise is not asked; and the sketch exercises whose printed answers vary are not asked. The objective on the theorem for limits of composite functions, which no exercise with a printed answer serves, takes two items written from the section’s Composite Function Theorem: which continuity the theorem requires to evaluate $\lim_{x\to1}\sqrt{x+3},$ and a limit in the pattern of its composite cosine example. A missing word is restored in the instruction “decide if the function is continuous at the given point”. The reasons beside the steps of the proof that $\cos x$ is continuous are shortened, and the limit of $x-a$ is named at the step that uses it. In the Coulomb’s-law exercise the constant force is given its unit and a doubled “instead” is dropped. “Neither take on” reads “neither takes on,” and “Continuity over other types of intervals are defined” reads “is defined.”</small>
