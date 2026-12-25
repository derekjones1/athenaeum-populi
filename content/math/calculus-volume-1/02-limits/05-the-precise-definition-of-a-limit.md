---
title: The Precise Definition of a Limit
description: >-
  The epsilon-delta definition of a limit, proofs of limits of specific
  functions by the geometric and algebraic approaches, a proof of a limit law,
  and the epsilon-delta definitions of one-sided and infinite limits — adapted
  from OpenStax Calculus Volume 1, Section 2.5.
source_section: "2.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the epsilon-delta definition of a limit.
- Apply the epsilon-delta definition to find the limit of a function.
- Describe the epsilon-delta definitions of one-sided limits and infinite limits.
- Use the epsilon-delta definition to prove the limit laws.
{{< /callout >}}

By now you have progressed from the very informal definition of a limit in the introduction of this chapter to the intuitive understanding of a limit. At this point, you should have a very strong intuitive sense of what the limit of a function means and how you can find it. In this section, we convert this intuitive idea of a limit into a formal definition using precise mathematical language. The formal definition of a limit is quite possibly one of the most challenging definitions you will encounter early in your study of calculus; however, it is well worth any effort you make to reconcile it with your intuitive notion of a limit. Understanding this definition is the key that opens the door to a better understanding of calculus.

## Quantifying Closeness

Before stating the formal definition of a limit, we must introduce a few preliminary ideas. Recall that the distance between two points $a$ and $b$ on a number line is given by $|a-b|.$

- The statement $|f(x)-L|<\varepsilon$ may be interpreted as: *The distance between $f(x)$ and $L$ is less than $\varepsilon.$*
- The statement $0<|x-a|<\delta$ may be interpreted as: *$x\ne a$ and the distance between $x$ and $a$ is less than $\delta.$*

It is also important to look at the following equivalences for absolute value:

- The statement $|f(x)-L|<\varepsilon$ is equivalent to the statement $L-\varepsilon<f(x)<L+\varepsilon.$
- The statement $0<|x-a|<\delta$ is equivalent to the statement $a-\delta<x<a+\delta$ and $x\ne a.$

With these clarifications, we can state the formal **epsilon-delta definition of the limit**.

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be defined for all $x\ne a$ over an open interval containing $a.$ Let $L$ be a real number. Then

$$\lim\limits_{x\to a}f(x)=L$$

if, for every $\varepsilon>0,$ there exists a $\delta>0,$ such that if $0<|x-a|<\delta,$ then $|f(x)-L|<\varepsilon.$
{{< /callout >}}

This definition may seem rather complex from a mathematical point of view, but it becomes easier to understand if we break it down phrase by phrase. The statement itself involves something called a *universal quantifier* (for every $\varepsilon>0$), an *existential quantifier* (there exists a $\delta>0$), and, last, a *conditional statement* (if $0<|x-a|<\delta,$ then $|f(x)-L|<\varepsilon$). Let’s take a look at the table below, which breaks down the definition and translates each part.

| Definition | Translation |
| :--- | :--- |
| 1. For every $\varepsilon>0,$ | 1. For every positive distance $\varepsilon$ from $L,$ |
| 2. there exists a $\delta>0,$ | 2. There is a positive distance $\delta$ from $a,$ |
| 3. such that | 3. such that |
| 4. if $0<\lvert x-a\rvert<\delta,$ then $\lvert f(x)-L\rvert<\varepsilon.$ | 4. if $x$ is closer than $\delta$ to $a$ and $x\ne a,$ then $f(x)$ is closer than $\varepsilon$ to $L.$ |

*Translation of the Epsilon-Delta Definition of the Limit*

We can get a better handle on this definition by looking at the definition geometrically. The graphs below show possible values of $\delta$ for various choices of $\varepsilon>0$ for a given function $f(x),$ a number $a,$ and a limit $L$ at $a.$ Notice that as we choose smaller values of $\varepsilon$ (the distance between the function and the limit), we can always find a $\delta$ small enough so that if we have chosen an $x$ value within $\delta$ of $a,$ then the value of $f(x)$ is within $\varepsilon$ of the limit $L.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a decreasing, concave-down curve f(x) in the first quadrant, with a dot at height L on the y-axis and the point (a, L) on the curve. Horizontal lines at heights L + ε and L − ε, a distance ε above and below L that a bar beside the axis marks, run from the y-axis to the curve. Vertical lines drop from the curve to the x-axis at x = a − δ and x = a + δ, where the right-hand one meets the curve at height L − ε; one more vertical line, a little left of a − δ, drops from where the line at L + ε meets the curve, and a horizontal line just below L + ε marks the height of the curve above a − δ. The two intervals of length δ on either side of a are marked below the axis.","caption":"(a)","xMin":-1,"xMax":10,"yMin":-2.5,"yMax":10.5,"unit":18,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[8.72,0.58,-0.185],"from":1.4,"to":8.61,"arrows":false}],"segments":[{"from":[0,7.54],"to":[4.54,7.54]},{"from":[0,5.54],"to":[6,5.54]},{"from":[0,3.54],"to":[7.086,3.54]},{"from":[6,0],"to":[6,5.54]},{"from":[4.54,0],"to":[4.54,7.54]},{"from":[0,7.103],"to":[4.914,7.103]},{"from":[4.914,0],"to":[4.914,7.103]},{"from":[7.086,0],"to":[7.086,3.54]},{"from":[2.6,1.75],"to":[4.864,0.1],"arrows":"end"},{"from":[8.25,4.6],"to":[7.136,0.1],"arrows":"end"},{"from":[4.557,-1.45],"to":[4.914,0]},{"from":[4.557,-1.45],"to":[6,0]},{"from":[7.443,-1.45],"to":[6,0]},{"from":[7.443,-1.45],"to":[7.086,0]},{"from":[-0.65,5.64],"to":[-0.65,7.44]},{"from":[-0.65,3.64],"to":[-0.65,5.44]}],"points":[{"at":[0,5.54]}],"texts":[{"at":[9.2,1.9],"text":"f(x)","italic":true},{"at":[-1.05,6.34],"text":"ε","italic":true,"anchor":"end"},{"at":[-1.05,4.34],"text":"ε","italic":true,"anchor":"end"},{"at":[1.9,2.1],"text":"a − δ","italic":true},{"at":[8.6,5.1],"text":"a + δ","italic":true},{"at":[4.457,-2.3],"text":"δ","italic":true,"anchor":"middle"},{"at":[7.543,-2.3],"text":"δ","italic":true,"anchor":"middle"}],"yMarks":[{"at":7.54,"label":"L + ε"},{"at":5.54,"label":"L"},{"at":3.54,"label":"L − ε"}],"xMarks":[{"at":6,"label":"a"}],"yTickOffset":16}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same curve f(x) with a smaller ε. The lines at heights L + ε and L − ε lie closer to L, and the two equal intervals marked δ on either side of a are shorter. The vertical line at a + δ drops from where the line at L − ε meets the curve; the one at a − δ drops from the curve just below the line at L + ε.","caption":"(b)","xMin":-1,"xMax":10,"yMin":-2.5,"yMax":10.5,"unit":18,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[8.72,0.58,-0.185],"from":1.4,"to":8.61,"arrows":false}],"segments":[{"from":[0,6.84],"to":[5.12,6.84]},{"from":[0,5.54],"to":[6,5.54]},{"from":[0,4.24],"to":[6.732,4.24]},{"from":[6,0],"to":[6,5.54]},{"from":[5.268,0],"to":[5.268,6.641]},{"from":[6.732,0],"to":[6.732,4.24]},{"from":[4.734,-1.45],"to":[5.268,0]},{"from":[4.734,-1.45],"to":[6,0]},{"from":[7.266,-1.45],"to":[6,0]},{"from":[7.266,-1.45],"to":[6.732,0]}],"points":[{"at":[0,5.54]}],"texts":[{"at":[9.2,1.9],"text":"f(x)","italic":true},{"at":[4.634,-2.3],"text":"δ","italic":true,"anchor":"middle"},{"at":[7.366,-2.3],"text":"δ","italic":true,"anchor":"middle"}],"yMarks":[{"at":6.84,"label":"L + ε"},{"at":5.54,"label":"L"},{"at":4.24,"label":"L − ε"}],"xMarks":[{"at":6,"label":"a"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): the same curve f(x) with a still smaller ε. The lines at L + ε and L − ε hug the line at L, and the two equal intervals marked δ on either side of a are shorter again.","caption":"(c)","xMin":-1,"xMax":10,"yMin":-2.5,"yMax":10.5,"unit":18,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[8.72,0.58,-0.185],"from":1.4,"to":8.61,"arrows":false}],"segments":[{"from":[0,6.44],"to":[5.412,6.44]},{"from":[0,5.54],"to":[6,5.54]},{"from":[0,4.64],"to":[6.518,4.64]},{"from":[6,0],"to":[6,5.54]},{"from":[5.482,0],"to":[5.482,6.34]},{"from":[6.518,0],"to":[6.518,4.64]},{"from":[4.841,-1.45],"to":[5.482,0]},{"from":[4.841,-1.45],"to":[6,0]},{"from":[7.159,-1.45],"to":[6,0]},{"from":[7.159,-1.45],"to":[6.518,0]}],"points":[{"at":[0,5.54]}],"texts":[{"at":[9.2,1.9],"text":"f(x)","italic":true},{"at":[4.741,-2.3],"text":"δ","italic":true,"anchor":"middle"},{"at":[7.259,-2.3],"text":"δ","italic":true,"anchor":"middle"}],"yMarks":[{"at":6.44,"label":"L + ε"},{"at":5.54,"label":"L"},{"at":4.64,"label":"L − ε"}],"xMarks":[{"at":6,"label":"a"}]}
{{< /apfigure >}}

*These graphs show possible values of $\delta,$ given successively smaller choices of $\varepsilon.$*

*Source note:* in panels (b) and (c) the source marks two intervals of different lengths as $\delta$; both are drawn here with the length of the shorter one, since a single $\delta$ must serve on both sides of $a.$

Visit the following applet to experiment with finding values of $\delta$ for selected values of $\varepsilon$: [The epsilon-delta definition of limit](http://www.openstax.org/l/20_epsilondelt).

The next example shows how you can use this definition to prove a statement about the limit of a specific function at a specified value.

### Example: Proving a Statement about the Limit of a Specific Function

Prove that $\lim_{x\to1}(2x+1)=3.$

**Solution**

Let $\varepsilon>0.$

The first part of the definition begins “For every $\varepsilon>0.$” This means we must prove that whatever follows is true no matter what positive value of $\varepsilon$ is chosen. By stating “Let $\varepsilon>0,$” we signal our intent to do so.

Choose $\delta=\tfrac{\varepsilon}{2}.$

The definition continues with “there exists a $\delta>0.$” The phrase “there exists” in a mathematical statement is always a signal for a scavenger hunt. In other words, we must go and find $\delta.$ So, where exactly did $\delta=\varepsilon/2$ come from? There are two basic approaches to tracking down $\delta.$ One method is purely algebraic and the other is geometric.

We begin by tackling the problem from an algebraic point of view. Since ultimately we want $|(2x+1)-3|<\varepsilon,$ we begin by manipulating this expression: $|(2x+1)-3|<\varepsilon$ is equivalent to $|2x-2|<\varepsilon,$ which in turn is equivalent to $|2||x-1|<\varepsilon.$ Last, this is equivalent to $|x-1|<\varepsilon/2.$ Thus, it would seem that $\delta=\varepsilon/2$ is appropriate.

We may also find $\delta$ through geometric methods. The graph below demonstrates how this is done.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line f(x) = 2x + 1 from x = 0 to x = 2.2, crossing the horizontal line y = 3 at the point above x = 1, which is marked on the x-axis. Horizontal lines at 3 + ε and 3 − ε meet the line above x = 1 + ε/2 and x = 1 − ε/2, from which vertical lines drop to the x-axis. Callouts label these feet: 3 − ε = 2x + 1 gives x = 1 − ε/2, and 3 + ε = 2x + 1 gives x = 1 + ε/2. A note beside the graph reads: δ is the length of the smaller of the two distances marked on the x-axis; δ = min{1 + ε/2 − 1, 1 − (1 − ε/2)} = min{ε/2, ε/2} = ε/2.","xMin":-1.5,"xMax":6.5,"yMin":-1,"yMax":6.5,"unit":30,"grid":false,"tickLabels":false,"segments":[{"from":[0,1],"to":[2.2,5.4]},{"from":[0,4.6],"to":[5,4.6]},{"from":[0,3],"to":[3.75,3]},{"from":[0,1.4],"to":[5,1.4]},{"from":[1,0],"to":[1,6.4]},{"from":[0.19999999999999996,0],"to":[0.19999999999999996,1.4]},{"from":[1.8,0],"to":[1.8,4.6]},{"from":[0.4,-1.95],"to":[0.20999999999999996,-0.12],"arrows":"end"},{"from":[2.3,-1.5],"to":[1.85,-0.12],"arrows":"end"}],"points":[{"at":[1,0]}],"yMarks":[{"at":4.6,"label":"3 + ε","italic":true},{"at":3,"label":"3","italic":false},{"at":1.4,"label":"3 − ε","italic":true}],"xMarks":[{"at":1,"label":"1","italic":false}],"texts":[{"at":[2.35,5.55],"text":"f(x) = 2x + 1","italic":true,"anchor":"start"},{"at":[-0.6,-2.3],"text":"3 − ε = 2x + 1","italic":true},{"at":[-0.6,-2.9],"text":"x = 1 − ε/2","italic":true},{"at":[3.4,-1.75],"text":"3 + ε = 2x + 1","italic":true},{"at":[3.4,-2.35],"text":"x = 1 + ε/2","italic":true},{"at":[7.0,5.6],"text":"\\mathit{δ} is the length of the smaller of","anchor":"start"},{"at":[7.0,5.0],"text":"the two distances marked on the \\mathit{x}‐axis.","anchor":"start"},{"at":[7.0,4.1],"text":"δ = min{1 + ε/2 − 1, 1 − (1 − ε/2)}","italic":true,"anchor":"start"},{"at":[7.4,3.4],"text":"= min{ε/2, ε/2}","italic":true,"anchor":"start"},{"at":[7.4,2.7],"text":"= ε/2","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This graph shows how we find $\delta$ geometrically.*

Assume $0<|x-1|<\delta.$ When $\delta$ has been chosen, our goal is to show that if $0<|x-1|<\delta,$ then $|(2x+1)-3|<\varepsilon.$ To prove any statement of the form “If this, then that,” we begin by assuming “this” and trying to get “that.”

Thus,

$$
\begin{array}{rll}
|(2x+1)-3| & =|2x-2| & \text{property of absolute value} \\[4pt]
 & =|2(x-1)| & \\[4pt]
 & =|2||x-1| & |2|=2 \\[4pt]
 & =2|x-1| & \\[4pt]
 & <2\cdot\delta & \text{by our assumption }0<|x-1|<\delta \\[4pt]
 & =2\cdot\tfrac{\varepsilon}{2}=\varepsilon & \text{by our choice }\delta=\varepsilon/2
\end{array}
$$

**Analysis**

In this part of the proof, we started with $|(2x+1)-3|$ and used our assumption $0<|x-1|<\delta$ in a key part of the chain of inequalities to get $|(2x+1)-3|$ to be less than $\varepsilon.$ We could just as easily have manipulated the assumed inequality $0<|x-1|<\delta$ to arrive at $|(2x+1)-3|<\varepsilon$ as follows:

$$
\begin{array}{rl}
0<|x-1|<\delta & \Rightarrow|x-1|<\delta \\[4pt]
 & \Rightarrow-\delta<x-1<\delta \\[4pt]
 & \Rightarrow-\tfrac{\varepsilon}{2}<x-1<\tfrac{\varepsilon}{2} \\[4pt]
 & \Rightarrow-\varepsilon<2x-2<\varepsilon \\[4pt]
 & \Rightarrow|2x-2|<\varepsilon \\[4pt]
 & \Rightarrow|(2x+1)-3|<\varepsilon.
\end{array}
$$

Therefore, $\lim_{x\to1}(2x+1)=3.$ (Having completed the proof, we state what we have accomplished.)

After removing all the remarks, here is a final version of the proof:

Let $\varepsilon>0.$

Choose $\delta=\varepsilon/2.$

Assume $0<|x-1|<\delta.$

Thus,

$$
\begin{array}{rl}
|(2x+1)-3| & =|2x-2| \\[4pt]
 & =|2(x-1)| \\[4pt]
 & =|2||x-1| \\[4pt]
 & =2|x-1| \\[4pt]
 & <2\cdot\delta \\[4pt]
 & =2\cdot\tfrac{\varepsilon}{2} \\[4pt]
 & =\varepsilon.
\end{array}
$$

Therefore, $\lim_{x\to1}(2x+1)=3.$

The following Problem-Solving Strategy summarizes the type of proof we worked out in the example above.

{{< callout type="info" >}}
**Problem-Solving Strategy: Proving That $\lim_{x\to a}f(x)=L$ for a Specific Function $f(x)$**

1. Let’s begin the proof with the following statement: Let $\varepsilon>0.$
2. Next, we need to obtain a value for $\delta.$ After we have obtained this value, we make the following statement, filling in the blank with our choice of $\delta$: Choose $\delta=\underline{\qquad}.$
3. The next statement in the proof should be (at this point, we fill in our given value for $a$): Assume $0<|x-a|<\delta.$
4. Next, based on this assumption, we need to show that $|f(x)-L|<\varepsilon,$ where $f(x)$ and $L$ are our function $f(x)$ and our limit $L.$ At some point, we need to use $0<|x-a|<\delta.$
5. We conclude our proof with the statement: Therefore, $\lim_{x\to a}f(x)=L.$
{{< /callout >}}

### Example: Proving a Statement about a Limit

Complete the proof that $\lim_{x\to-1}(4x+1)=-3$ by filling in the blanks.

Let $\underline{\qquad}.$

Choose $\delta=\underline{\qquad}.$

Assume $0<|x-\underline{\qquad}|<\delta.$

Thus, $|\underline{\qquad}-\underline{\qquad}|=\underline{\qquad\qquad\qquad\qquad}\,\varepsilon.$

**Solution**

We begin by filling in the blanks where the choices are specified by the definition. Thus, we have

Let $\varepsilon>0.$

Choose $\delta=\underline{\qquad}.$

Assume $0<|x-(-1)|<\delta.$ (or equivalently, $0<|x+1|<\delta.$)

Thus, $|(4x+1)-(-3)|=|4x+4|=|4||x+1|<4\delta\,\underline{\qquad}\,\varepsilon.$

Focusing on the final line of the proof, we see that we should choose $\delta=\tfrac{\varepsilon}{4}.$

We now complete the final write-up of the proof:

Let $\varepsilon>0.$

Choose $\delta=\tfrac{\varepsilon}{4}.$

Assume $0<|x-(-1)|<\delta$ (or equivalently, $0<|x+1|<\delta.$)

Thus, $|(4x+1)-(-3)|=|4x+4|=|4||x+1|<4\delta=4(\varepsilon/4)=\varepsilon.$

{{< callout type="info" >}}
**Checkpoint.** Complete the proof that $\lim_{x\to2}(3x-2)=4$ by filling in the blanks.

Let $\underline{\qquad}.$

Choose $\delta=\underline{\qquad}.$

Assume $0<|x-\underline{\quad}|<\underline{\quad}.$

Thus,

$|\underline{\qquad}-\underline{\quad}|=\underline{\qquad\qquad\qquad\qquad}\,\varepsilon.$

Therefore, $\lim_{x\to2}(3x-2)=4.$
{{< /callout >}}

{{< fillin
  question="Complete the proof that $\lim_{x\to2}(3x-2)=4$ by filling in the blanks of the outline above, starting with the blank in “Choose $\delta=\underline{\qquad}$.” Enter the largest $\delta$ that works, in terms of $\varepsilon$."
  answer="\frac{\varepsilon}{3}"
  answerDisplay="$\delta=\tfrac{\varepsilon}{3}$"
  hint="Follow the outline in the Problem-Solving Strategy that we worked out in full in the first example of this section: write $|(3x-2)-4|$ as a constant times $|x-2|.$"
>}}

{{< selfcheck question="Complete the proof that $\lim_{x\to2}(3x-2)=4$ by filling in every blank of the outline above." hint="Follow the outline in the Problem-Solving Strategy that we worked out in full in the first example of this section." >}}
Let $\varepsilon>0;$ choose $\delta=\tfrac{\varepsilon}{3};$ assume $0<|x-2|<\delta.$

Thus, $|(3x-2)-4|=|3x-6|=|3|\cdot|x-2|<3\cdot\delta=3\cdot(\varepsilon/3)=\varepsilon.$

Therefore, $\lim_{x\to2}(3x-2)=4.$
===CHECKS===
Let ε > 0; choose δ = ε/3; assume 0 < |x − 2| < δ
|(3x − 2) − 4| = |3x − 6| = |3| · |x − 2| < 3 · δ = 3 · (ε/3) = ε
Therefore, lim (3x − 2) = 4 as x → 2
{{< /selfcheck >}}

In the two examples above, the proofs were fairly straightforward, since the functions with which we were working were linear. In the next example, we see how to modify the proof to accommodate a nonlinear function.

### Example: Proving a Statement about the Limit of a Specific Function (Geometric Approach)

Prove that $\lim_{x\to2}x^2=4.$

**Solution**

1. Let $\varepsilon>0.$ The first part of the definition begins “For every $\varepsilon>0,$” so we must prove that whatever follows is true no matter what positive value of $\varepsilon$ is chosen. By stating “Let $\varepsilon>0,$” we signal our intent to do so.
2. Without loss of generality, assume $\varepsilon\le4.$ Two questions present themselves: Why do we want $\varepsilon\le4$ and why is it okay to make this assumption? In answer to the first question: Later on, in the process of solving for $\delta,$ we will discover that $\delta$ involves the quantity $\sqrt{4-\varepsilon}.$ Consequently, we need $\varepsilon\le4.$ In answer to the second question: If we can find $\delta>0$ that “works” for $\varepsilon\le4,$ then it will “work” for any $\varepsilon>4$ as well. Keep in mind that, although it is always okay to put an upper bound on $\varepsilon,$ it is never okay to put a lower bound (other than zero) on $\varepsilon.$
3. Choose $\delta=\min\left\{2-\sqrt{4-\varepsilon},\sqrt{4+\varepsilon}-2\right\}.$ The graph below shows how we made this choice of $\delta.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x² from x = −1 to about x = 2.6, passing through the origin and the point (2, 4), with 2 marked on the x-axis. Horizontal lines at heights 4 + ε, 4, and 4 − ε run from the y-axis to the curve, and vertical lines drop from those crossings to the x-axis. Callouts label the feet: x² = 4 − ε gives x = √(4 − ε), and x² = 4 + ε gives x = √(4 + ε). A note beside the graph reads: δ is the smaller of the two distances marked on the x-axis; δ = min{2 − √(4 − ε), √(4 + ε) − 2}.","xMin":-1.5,"xMax":5.5,"yMin":-1,"yMax":7.2,"xUnit":32,"yUnit":24,"grid":false,"tickLabels":false,"quadratics":[{"a":1,"from":-1,"to":2.62,"arrows":false}],"segments":[{"from":[0,6.2],"to":[2.49,6.2]},{"from":[0,4],"to":[2,4]},{"from":[0,1.7999999999999998],"to":[1.342,1.7999999999999998]},{"from":[2,0],"to":[2,4]},{"from":[1.342,0],"to":[1.342,1.7999999999999998]},{"from":[2.49,0],"to":[2.49,6.2]},{"from":[1.05,-1.75],"to":[1.31,-0.12],"arrows":"end"},{"from":[4.2,-1.9],"to":[2.54,-0.1],"arrows":"end"}],"points":[{"at":[2,0]}],"yMarks":[{"at":6.2,"label":"4 + ε","italic":true},{"at":4,"label":"4","italic":false},{"at":1.7999999999999998,"label":"4 − ε","italic":true}],"xMarks":[{"at":2,"label":"2","italic":false}],"texts":[{"at":[2.8,6.75],"text":"f(x) = x²","italic":true,"anchor":"start"},{"at":[0.35,-2.3],"text":"x² = 4 − ε","italic":true},{"at":[0.35,-3.0],"text":"x = √(4 − ε)","italic":true},{"at":[4.4,-2.4],"text":"x² = 4 + ε","italic":true},{"at":[4.4,-3.1],"text":"x = √(4 + ε)","italic":true},{"at":[6.0,6.6],"text":"\\mathit{δ} is the smaller of the","anchor":"start"},{"at":[6.0,5.9],"text":"two distances marked on the \\mathit{x}‐axis.","anchor":"start"},{"at":[6.0,4.8],"text":"δ = min{2 − √(4 − ε), √(4 + ε) − 2}","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*This graph shows how we find $\delta$ geometrically for a given $\varepsilon$ for the proof in this example.*

4. We must show: If $0<|x-2|<\delta,$ then $|x^2-4|<\varepsilon,$ so we must begin by assuming

   $$0<|x-2|<\delta.$$

   We don’t really need $0<|x-2|$ (in other words, $x\ne2$) for this proof. Since $0<|x-2|<\delta\Rightarrow|x-2|<\delta,$ it is okay to drop $0<|x-2|.$

   $$|x-2|<\delta.$$

   Hence,

   $$-\delta<x-2<\delta.$$

   Recall that $\delta=\min\left\{2-\sqrt{4-\varepsilon},\sqrt{4+\varepsilon}-2\right\}.$ Thus, $\delta\le2-\sqrt{4-\varepsilon}$ and consequently $-(2-\sqrt{4-\varepsilon})\le-\delta.$ We also use $\delta\le\sqrt{4+\varepsilon}-2$ here. We might ask at this point: Why did we substitute $2-\sqrt{4-\varepsilon}$ for $\delta$ on the left-hand side of the inequality and $\sqrt{4+\varepsilon}-2$ on the right-hand side of the inequality? If we look at the graph above, we see that $2-\sqrt{4-\varepsilon}$ corresponds to the distance on the left of 2 on the $x$-axis and $\sqrt{4+\varepsilon}-2$ corresponds to the distance on the right. Thus,

   $$-(2-\sqrt{4-\varepsilon})\le-\delta<x-2<\delta\le\sqrt{4+\varepsilon}-2.$$

   We simplify the expression on the left:

   $$-2+\sqrt{4-\varepsilon}<x-2<\sqrt{4+\varepsilon}-2.$$

   Then, we add 2 to all parts of the inequality:

   $$\sqrt{4-\varepsilon}<x<\sqrt{4+\varepsilon}.$$

   We square all parts of the inequality. It is okay to do so, since all parts of the inequality are positive:

   $$4-\varepsilon<x^2<4+\varepsilon.$$

   We subtract 4 from all parts of the inequality:

   $$-\varepsilon<x^2-4<\varepsilon.$$

   Last,

   $$|x^2-4|<\varepsilon.$$

5. Therefore,

   $$\lim\limits_{x\to2}x^2=4.$$

{{< multiplechoice
  question="Find $\delta$ corresponding to $\varepsilon>0$ for a proof that $\lim_{x\to9}\sqrt{x}=3.$ Assume $0<\varepsilon<3.$"
  answer="$\delta=\min\left\{9-(3-\varepsilon)^2,(3+\varepsilon)^2-9\right\}$"
  hint="Draw a graph similar to the one for $\lim_{x\to2}x^2=4$ above: solve $\sqrt{x}=3-\varepsilon$ and $\sqrt{x}=3+\varepsilon$ for $x,$ and compare the two distances from $9.$"
>}}
$\delta=\max\left\{9-(3-\varepsilon)^2,(3+\varepsilon)^2-9\right\}$
$\delta=\min\left\{9-(3-\varepsilon)^2,(3+\varepsilon)^2-9\right\}$
$\delta=6\varepsilon$
{{< /multiplechoice >}}

The geometric approach to proving that the limit of a function takes on a specific value works quite well for some functions. Also, the insight into the formal definition of the limit that this method provides is invaluable. However, we may also approach limit proofs from a purely algebraic point of view. In many cases, an algebraic approach may not only provide us with additional insight into the definition, it may prove to be simpler as well. Furthermore, an algebraic approach is the primary tool used in proofs of statements about limits. For the next example, we take on a purely algebraic approach.

### Example: Proving a Statement about the Limit of a Specific Function (Algebraic Approach)

Prove that $\lim_{x\to-1}(x^2-2x+3)=6.$

**Solution**

Let’s use our outline from the Problem-Solving Strategy:

1. Let $\varepsilon>0.$
2. Choose $\delta=\min\{1,\varepsilon/5\}.$ This choice of $\delta$ may appear odd at first glance, but it was obtained by taking a look at our ultimate desired inequality: $|(x^2-2x+3)-6|<\varepsilon.$ This inequality is equivalent to $|x+1|\cdot|x-3|<\varepsilon.$ At this point, the temptation simply to choose $\delta=\tfrac{\varepsilon}{x-3}$ is very strong. Unfortunately, our choice of $\delta$ must depend on $\varepsilon$ only and no other variable. If we can replace $|x-3|$ by a numerical value, our problem can be resolved. This is the place where assuming $\delta\le1$ comes into play. The choice of $\delta\le1$ here is arbitrary. We could have just as easily used any other positive number. In some proofs, greater care in this choice may be necessary. Now, since $\delta\le1$ and $|x+1|<\delta\le1,$ we are able to show that $|x-3|<5.$ Consequently, $|x+1|\cdot|x-3|<|x+1|\cdot5.$ At this point we realize that we also need $\delta\le\varepsilon/5.$ Thus, we choose $\delta=\min\{1,\varepsilon/5\}.$
3. Assume $0<|x+1|<\delta.$ Thus,

   $$|x+1|<1\ \text{and}\ |x+1|<\tfrac{\varepsilon}{5}.$$

   Since $|x+1|<1,$ we may conclude that $-1<x+1<1.$ Thus, by subtracting 4 from all parts of the inequality, we obtain $-5<x-3<-3.$ Consequently, $|x-3|<5.$ This gives us

   $$|(x^2-2x+3)-6|=|x+1|\cdot|x-3|<\tfrac{\varepsilon}{5}\cdot5=\varepsilon.$$

   Therefore,

   $$\lim\limits_{x\to-1}(x^2-2x+3)=6.$$

{{< selfcheck question="Complete the proof that $\lim_{x\to1}x^2=1.$ Let $\varepsilon>0;$ choose $\delta=\min\{1,\varepsilon/3\};$ assume $0<|x-1|<\delta.$ Since $|x-1|<1,$ we may conclude that $-1<x-1<1.$ Thus, $1<x+1<3.$ Hence, $|x+1|<3.$" hint="Use the algebraic-approach example above as a guide: factor $|x^2-1|$ and bound each factor." >}}
$|x^2-1|=|x-1|\cdot|x+1|<\varepsilon/3\cdot3=\varepsilon$
===CHECKS===
|x² − 1| = |x − 1| · |x + 1| < ε/3 · 3 = ε
{{< /selfcheck >}}

You will find that, in general, the more complex a function, the more likely it is that the algebraic approach is the easiest to apply. The algebraic approach is also more useful in proving statements about limits.

## Proving Limit Laws

We now demonstrate how to use the epsilon-delta definition of a limit to construct a rigorous proof of one of the limit laws. The **triangle inequality** is used at a key point of the proof, so we first review this key property of absolute value.

{{< callout type="info" >}}
**Definition.** The **triangle inequality** states that if $a$ and $b$ are any real numbers, then $|a+b|\le|a|+|b|.$
{{< /callout >}}

**Proof**

We prove the following limit law: If $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M,$ then $\lim_{x\to a}(f(x)+g(x))=L+M.$

Let $\varepsilon>0.$

Choose $\delta_1>0$ so that if $0<|x-a|<\delta_1,$ then $|f(x)-L|<\varepsilon/2.$

Choose $\delta_2>0$ so that if $0<|x-a|<\delta_2,$ then $|g(x)-M|<\varepsilon/2.$

Choose $\delta=\min\{\delta_1,\delta_2\}.$

Assume $0<|x-a|<\delta.$

Thus,

$$0<|x-a|<\delta_1\ \text{and}\ 0<|x-a|<\delta_2.$$

Hence,

$$
\begin{array}{rl}
|(f(x)+g(x))-(L+M)| & =|(f(x)-L)+(g(x)-M)| \\[4pt]
 & \le|f(x)-L|+|g(x)-M| \\[4pt]
 & <\tfrac{\varepsilon}{2}+\tfrac{\varepsilon}{2}=\varepsilon.
\end{array}
$$

□

We now explore what it means for a limit not to exist. The limit $\lim_{x\to a}f(x)$ does not exist if there is no real number $L$ for which $\lim_{x\to a}f(x)=L.$ Thus, for all real numbers $L,$ $\lim_{x\to a}f(x)\ne L.$ To understand what this means, we look at each part of the definition of $\lim_{x\to a}f(x)=L$ together with its opposite. A translation of the definition is given in the table below.

| Definition | Opposite |
| :--- | :--- |
| 1. For every $\varepsilon>0,$ | 1. There exists $\varepsilon>0$ so that |
| 2. there exists a $\delta>0,$ so that | 2. for every $\delta>0,$ |
| 3. if $0<\lvert x-a\rvert<\delta,$ then $\lvert f(x)-L\rvert<\varepsilon.$ | 3. There is an $x$ satisfying $0<\lvert x-a\rvert<\delta$ so that $\lvert f(x)-L\rvert\ge\varepsilon.$ |

*Translation of the Definition of $\lim_{x\to a}f(x)=L$ and its Opposite*

Finally, we may state what it means for a limit not to exist. The limit $\lim_{x\to a}f(x)$ does not exist if for every real number $L,$ there exists a real number $\varepsilon>0$ so that for all $\delta>0,$ there is an $x$ satisfying $0<|x-a|<\delta,$ so that $|f(x)-L|\ge\varepsilon.$ Let’s apply this in the next example to show that a limit does not exist.

### Example: Showing That a Limit Does Not Exist

Show that $\lim_{x\to0}\tfrac{|x|}{x}$ does not exist. The graph of $f(x)=|x|/x$ is shown here:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = |x|/x: a horizontal ray at y = 1 for x > 0 starting at an open circle at (0, 1), and a horizontal ray at y = −1 for x < 0 ending at an open circle at (0, −1).","xMin":-2.2,"xMax":2.2,"yMin":-2.2,"yMax":2.2,"unit":40,"grid":false,"tickLabels":"y","yTickStep":1,"segments":[{"from":[0,1],"to":[2,1]},{"from":[-2,-1],"to":[0,-1]}],"points":[{"at":[0,1],"open":true},{"at":[0,-1],"open":true}],"texts":[{"at":[1.1,-1],"text":"f(x) = |x|/x","italic":true}]}
{{< /apfigure >}}

**Solution**

Suppose that $L$ is a candidate for a limit. Choose $\varepsilon=1/2.$

Let $\delta>0.$ Either $L\ge0$ or $L<0.$ If $L\ge0,$ then let $x=-\delta/2.$ Thus,

$$|x-0|=\left\lvert -\tfrac{\delta}{2}-0\right\rvert=\tfrac{\delta}{2}<\delta$$

and

$$\left\lvert \tfrac{\left\lvert -\frac{\delta}{2}\right\rvert}{-\frac{\delta}{2}}-L\right\rvert=\lvert -1-L\rvert=L+1\ge1>\tfrac{1}{2}=\varepsilon.$$

On the other hand, if $L<0,$ then let $x=\delta/2.$ Thus,

$$|x-0|=\left\lvert\tfrac{\delta}{2}-0\right\rvert=\tfrac{\delta}{2}<\delta$$

and

$$\left\lvert\tfrac{\left\lvert\frac{\delta}{2}\right\rvert}{\frac{\delta}{2}}-L\right\rvert=|1-L|=|L|+1\ge1>\tfrac{1}{2}=\varepsilon.$$

Thus, for any value of $L,$ $\lim_{x\to0}\tfrac{|x|}{x}\ne L.$

## One-Sided and Infinite Limits

Just as we first gained an intuitive understanding of limits and then moved on to a more rigorous definition of a limit, we now revisit one-sided limits. To do this, we modify the epsilon-delta definition of a limit to give formal epsilon-delta definitions for limits from the right and left at a point. These definitions only require slight modifications from the definition of the limit. In the definition of the limit from the right, the inequality $0<x-a<\delta$ replaces $0<|x-a|<\delta,$ which ensures that we only consider values of $x$ that are greater than (to the right of) $a.$ Similarly, in the definition of the limit from the left, the inequality $-\delta<x-a<0$ replaces $0<|x-a|<\delta,$ which ensures that we only consider values of $x$ that are less than (to the left of) $a.$

{{< callout type="info" >}}
**Definition.** **Limit from the Right:** Let $f(x)$ be defined over an open interval of the form $(a,b)$ where $a<b.$ Then,

$$\lim\limits_{x\to a^+}f(x)=L$$

if for every $\varepsilon>0,$ there exists a $\delta>0$ such that if $0<x-a<\delta,$ then $|f(x)-L|<\varepsilon.$

**Limit from the Left:** Let $f(x)$ be defined over an open interval of the form $(b,a)$ where $b<a.$ Then,

$$\lim\limits_{x\to a^-}f(x)=L$$

if for every $\varepsilon>0,$ there exists a $\delta>0$ such that if $-\delta<x-a<0,$ then $|f(x)-L|<\varepsilon.$
{{< /callout >}}

### Example: Proving a Statement about a Limit From the Right

Prove that $\lim_{x\to4^+}\sqrt{x-4}=0.$

**Solution**

Let $\varepsilon>0.$

Choose $\delta=\varepsilon^2.$ Since we ultimately want $|\sqrt{x-4}-0|<\varepsilon,$ we manipulate this inequality to get $\sqrt{x-4}<\varepsilon$ or, equivalently, $0<x-4<\varepsilon^2,$ making $\delta=\varepsilon^2$ a clear choice. We may also determine $\delta$ geometrically, as shown in the graph below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x) = √(x − 4) starting at (4, 0) and rising to the right. Horizontal lines at heights 0 + ε and 0 − ε are drawn; only the upper one meets the curve, and a vertical line drops from that point to the x-axis at x = ε² + 4. The distance from 4 to that point is marked δ. A callout reads √(x − 4) = ε, x = ε² + 4, and a note reads δ = (ε² + 4) − 4 = ε².","xMin":-2,"xMax":14,"yMin":-2.5,"yMax":3.8,"xUnit":18.75,"yUnit":40,"grid":false,"tickLabels":false,"xTickStep":2,"yMarks":[{"at":1.75,"label":"0 + ε","italic":true},{"at":-1.75,"label":"0 − ε","italic":true}],"xMarks":[{"at":4,"label":"4","italic":false}],"curves":[{"kind":"sqrt","h":4,"from":4,"to":13.25,"arrows":false}],"segments":[{"from":[0,1.75],"to":[13,1.75]},{"from":[0,-1.75],"to":[14.5,-1.75]},{"from":[7.062,0],"to":[7.062,1.75]},{"from":[9.2,-2.15],"to":[7.062,-0.1],"arrows":"end"}],"texts":[{"at":[5.55,-0.45],"text":"δ","italic":true},{"at":[7.6,2.95],"text":"f(x) = √(x − 4)","italic":true},{"at":[15.0,1.3],"text":"δ = (ε² + 4) − 4","italic":true,"anchor":"start"},{"at":[15.6,0.65],"text":"= ε²","italic":true,"anchor":"start"},{"at":[11.4,-2.45],"text":"√(x − 4) = ε","italic":true},{"at":[11.4,-3.05],"text":"x = ε² + 4","italic":true}]}
{{< /apfigure >}}

*This graph shows how we find $\delta$ for the proof in this example.*

Assume $0<x-4<\delta.$ Thus, $0<x-4<\varepsilon^2.$ Hence, $0<\sqrt{x-4}<\varepsilon.$ Finally, $|\sqrt{x-4}-0|<\varepsilon.$

Therefore, $\lim_{x\to4^+}\sqrt{x-4}=0.$

{{< fillin
  question="Find $\delta$ corresponding to $\varepsilon$ for a proof that $\lim_{x\to1^-}\sqrt{1-x}=0.$ Enter the largest $\delta$ that works, in terms of $\varepsilon$."
  answer="\varepsilon^2"
  answerDisplay="$\delta=\varepsilon^2$"
  hint="Sketch the graph and use the graph for $\lim_{x\to4^+}\sqrt{x-4}=0$ above as a solving guide: for $x<1,$ solve $\sqrt{1-x}<\varepsilon$ for $1-x.$"
>}}

We conclude the process of converting our intuitive ideas of various types of limits to rigorous formal definitions by pursuing a formal definition of infinite limits. To have $\lim_{x\to a}f(x)=+\infty,$ we want the values of the function $f(x)$ to get larger and larger as $x$ approaches $a.$ Instead of the requirement that $|f(x)-L|<\varepsilon$ for arbitrarily small $\varepsilon$ when $0<|x-a|<\delta$ for small enough $\delta,$ we want $f(x)>M$ for arbitrarily large positive $M$ when $0<|x-a|<\delta$ for small enough $\delta.$ The graphs below illustrate this idea by showing the value of $\delta$ for successively larger values of $M.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): on a grid, a curve f(x) with two branches above the x-axis that rise without bound on either side of a dashed vertical line at x = a and level off toward the x-axis far from a. A horizontal line at height M crosses both branches, and vertical lines drop from the crossings to the x-axis on either side of a.","caption":"(a)","xMin":-2,"xMax":9,"yMin":0,"yMax":8,"unit":22,"grid":true,"tickLabels":false,"curves":[{"kind":"reciprocal-squared","a":4.35,"h":4.33,"k":0.53,"from":-2,"to":3.569,"arrows":false},{"kind":"exp","a":10.835,"b":0.336216,"h":4.33,"k":0.746,"from":4.692,"to":9,"arrows":false}],"lines":[{"x":4.33,"dashed":true,"arrows":false}],"segments":[{"from":[0,4],"to":[9,4]},{"from":[3.21,0],"to":[3.21,4]},{"from":[5.434,0],"to":[5.434,4]}],"points":[{"at":[4.33,0]}],"texts":[{"at":[6.7,2.2],"text":"f(x)","italic":true}],"yMarks":[{"at":4,"label":"M"}],"xMarks":[{"at":4.33,"label":"a"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same curve f(x) with a larger M. The horizontal line at height M crosses the branches nearer the dashed line x = a, so the vertical lines dropped from the crossings land closer to a.","caption":"(b)","xMin":-2,"xMax":9,"yMin":0,"yMax":8,"unit":22,"grid":true,"tickLabels":false,"curves":[{"kind":"reciprocal-squared","a":4.35,"h":4.33,"k":0.53,"from":-2,"to":3.569,"arrows":false},{"kind":"exp","a":10.835,"b":0.336216,"h":4.33,"k":0.746,"from":4.692,"to":9,"arrows":false}],"lines":[{"x":4.33,"dashed":true,"arrows":false}],"segments":[{"from":[0,6],"to":[9,6]},{"from":[3.438,0],"to":[3.438,6]},{"from":[4.994,0],"to":[4.994,6]}],"points":[{"at":[4.33,0]}],"texts":[{"at":[6.7,2.2],"text":"f(x)","italic":true}],"yMarks":[{"at":6,"label":"M"}],"xMarks":[{"at":4.33,"label":"a"}]}
{{< /apfigure >}}

*In each graph, $\delta$ is the smaller of the lengths of the two intervals marked on the $x$-axis on either side of $a.$*

*These graphs plot values of $\delta$ for $M$ to show that $\lim_{x\to a}f(x)=+\infty.$*

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be defined for all $x\ne a$ in an open interval containing $a.$ Then, we have an infinite limit

$$\lim\limits_{x\to a}f(x)=+\infty$$

if for every $M>0,$ there exists $\delta>0$ such that if $0<|x-a|<\delta,$ then $f(x)>M.$

Let $f(x)$ be defined for all $x\ne a$ in an open interval containing $a.$ Then, we have a negative infinite limit

$$\lim\limits_{x\to a}f(x)=-\infty$$

if for every $M>0,$ there exists $\delta>0$ such that if $0<|x-a|<\delta,$ then $f(x)<-M.$
{{< /callout >}}

## Key concepts

- The intuitive notion of a limit may be converted into a rigorous mathematical definition known as the **epsilon-delta definition of the limit**.
- The epsilon-delta definition may be used to prove statements about limits.
- The epsilon-delta definition of a limit may be modified to define one-sided limits.

## Key terms

- **epsilon-delta definition of the limit** — $\lim_{x\to a}f(x)=L$ if for every $\varepsilon>0,$ there exists a $\delta>0$ such that if $0<|x-a|<\delta,$ then $|f(x)-L|<\varepsilon$
- **triangle inequality** — If $a$ and $b$ are any real numbers, then $|a+b|\le|a|+|b|$

## Practice

### Describe the epsilon-delta definition of a limit

{{< multiplechoice
  question="Write the appropriate $\varepsilon$-$\delta$ definition for the statement $\lim_{t\to b}g(t)=M.$"
  answer="For every $\varepsilon>0,$ there exists a $\delta>0,$ so that if $0<|t-b|<\delta,$ then $|g(t)-M|<\varepsilon$"
  hint="Follow the definition clause by clause: which distance is chosen first, which one must then be found, and which inequality is assumed and which concluded."
>}}
For every $\delta>0,$ there exists an $\varepsilon>0,$ so that if $0<|t-b|<\delta,$ then $|g(t)-M|<\varepsilon$
For every $\varepsilon>0,$ there exists a $\delta>0,$ so that if $|g(t)-M|<\varepsilon,$ then $0<|t-b|<\delta$
For every $\varepsilon>0,$ there exists a $\delta>0,$ so that if $0<|t-b|<\delta,$ then $|g(t)-M|<\varepsilon$
For every $\varepsilon>0,$ there exists a $\delta>0,$ so that if $0<|t-M|<\delta,$ then $|g(t)-b|<\varepsilon$
{{< /multiplechoice >}}

The following graph of the function $f$ satisfies $\lim_{x\to3}f(x)=-1.$ In the following exercise, determine a value of $\delta>0$ that satisfies the statement.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A line on axes numbered from −5 to 5, falling from the point (0, 2) through (2, 0) to the point (5, −3).","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":22,"grid":false,"tickLabels":true,"segments":[{"from":[0,2],"to":[5,-3]}]}
{{< /apfigure >}}

{{< fillin
  question="The graph above of the function $f$ satisfies $\lim_{x\to3}f(x)=-1.$ Determine a value of $\delta>0$ that satisfies the statement: If $0<|x-3|<\delta,$ then $|f(x)+1|<2.$ Enter the largest such $\delta.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$\delta=2$"
  hint="Read off the graph the $x$-values near $3$ where $f(x)$ stays strictly between $-3$ and $1,$ and take the smaller distance from $3.$"
>}}

The following graph of the function $f$ satisfies $\lim_{x\to3}f(x)=2.$ In the following exercise, for the given value of $\varepsilon,$ find a value of $\delta>0$ such that the precise definition of limit holds true.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A steep line on axes numbered from −5 to 5, rising from about (0.7, −5) through (3, 2) to the point (4, 5); it crosses the x-axis between 2 and 3.","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":22,"grid":false,"tickLabels":true,"segments":[{"from":[0.6667,-5],"to":[4,5]}]}
{{< /apfigure >}}

{{< fillin
  question="The graph above of the function $f$ satisfies $\lim_{x\to3}f(x)=2.$ For $\varepsilon=3,$ find a value of $\delta>0$ such that the precise definition of limit holds true. Enter the largest such $\delta.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$\delta=1$"
  hint="Find on the graph the $x$-values where $f(x)=2-3$ and $f(x)=2+3,$ and take the smaller of their distances from $3.$"
>}}

{{< fillin
  question="Use a graphing calculator to find a number $\delta$ such that the statement holds true: $|\sqrt{x-4}-2|<0.1,$ whenever $|x-8|<\delta.$ Enter the largest such $\delta.$"
  answer="0.39"
  answerForm="decimal"
  answerDisplay="$\delta=0.39$"
  hint="Graph $y=\sqrt{x-4}$ with the lines $y=1.9$ and $y=2.1,$ find the $x$-values where the curve meets them, and take the smaller distance from $8.$"
>}}

{{< fillin
  question="An engineer is using a machine to cut a flat square of Aerogel of area $144\text{ cm}^2.$ If there is a maximum error tolerance in the area of $8\text{ cm}^2,$ how accurately must the engineer cut on the side, assuming all sides have the same length? Enter the largest tolerance on the side, in cm, rounded down to the nearest thousandth."
  answer="0.328"
  answerForm="decimal"
  answerDisplay="within $0.328$ cm of $12$ cm on each side"
  hint="Find the side lengths whose squares are $144-8$ and $144+8,$ and take the smaller of their distances from $12.$"
>}}

{{< multiplechoice
  question="An engineer is using a machine to cut a flat square of Aerogel of area $144\text{ cm}^2.$ If there is a maximum error tolerance in the area of $8\text{ cm}^2,$ how accurately must the engineer cut on the side, assuming all sides have the same length? How do these numbers relate to $\delta,$ $\varepsilon,$ $a,$ and $L$?"
  answer="$\varepsilon=8,$ $\delta=$ the tolerance on the side, $a=12,$ $L=144$"
  hint="The area is a function of the side length: decide which numbers belong to the input (the side) and which to the output (the area), and which of each is a target and which a tolerance."
>}}
$\varepsilon=$ the tolerance on the side, $\delta=8,$ $a=12,$ $L=144$
$\varepsilon=8,$ $\delta=$ the tolerance on the side, $a=144,$ $L=12$
$\varepsilon=8,$ $\delta=12,$ $a=$ the tolerance on the side, $L=144$
$\varepsilon=8,$ $\delta=$ the tolerance on the side, $a=12,$ $L=144$
{{< /multiplechoice >}}

### Apply the epsilon-delta definition to find the limit of a function

In the following exercises, use the precise definition of limit to prove the given limits.

{{< fillin
  question="Use the precise definition of limit to prove the limit $\lim_{x\to3}\tfrac{x^2-9}{x-3}=6.$ Enter the largest $\delta$ that works, in terms of $\varepsilon$."
  answer="\varepsilon"
  answerDisplay="$\delta=\varepsilon$"
  hint="For $x\ne3,$ simplify $\tfrac{x^2-9}{x-3}$ first, then write $|f(x)-6|$ in terms of $|x-3|.$"
>}}

{{< selfcheck question="Use the precise definition of limit to prove the limit $\lim_{x\to3}\tfrac{x^2-9}{x-3}=6.$ Write out the proof." hint="Follow the Problem-Solving Strategy: state your choice of $\delta,$ assume $0<|x-3|<\delta,$ and show that $|f(x)-6|<\varepsilon.$" >}}
Let $\delta=\varepsilon.$ If $0<|x-3|<\varepsilon,$ then $|x+3-6|=|x-3|<\varepsilon.$
===CHECKS===
Let δ = ε
If 0 < |x − 3| < ε, then |x + 3 − 6| = |x − 3| < ε
{{< /selfcheck >}}

{{< fillin
  question="Use the precise definition of limit to prove the limit $\lim_{x\to0}x^4=0.$ Enter the largest $\delta$ that works, in terms of $\varepsilon$."
  answer="\sqrt[4]{\varepsilon}"
  answerDisplay="$\delta=\sqrt[4]{\varepsilon}$"
  hint="Solve $|x^4-0|<\varepsilon$ for $|x|.$"
>}}

{{< fillin
  question="Using precise definitions of limits, determine $\lim_{x\to0}f(x)$ for ${f(x)=\begin{cases}x & \text{if }x\text{ is rational}\\0 & \text{if }x\text{ is irrational}\end{cases}}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}f(x)=0$"
  hint="Break into two cases, $x$ rational and $x$ irrational."
>}}

### Describe the epsilon-delta definitions of one-sided limits and infinite limits

In the following exercises, use the precise definition of limit to prove the given one-sided limits.

{{< fillin
  question="Use the precise definition of limit to prove the one-sided limit $\lim_{x\to5^-}\sqrt{5-x}=0.$ Enter the largest $\delta$ that works, in terms of $\varepsilon$."
  answer="\varepsilon^2"
  answerDisplay="$\delta=\varepsilon^2$"
  hint="For $x<5,$ the definition of the limit from the left asks for $-\delta<x-5<0$; solve $\sqrt{5-x}<\varepsilon$ for $5-x.$"
>}}

{{< fillin
  question="Use the precise definition of limit to prove the one-sided limit $\lim_{x\to1^-}f(x)=3,$ where ${f(x)=\begin{cases}5x-2, & \text{if }x<1\\7x-1, & \text{if }x\ge1\end{cases}}.$ Enter the largest $\delta$ that works, in terms of $\varepsilon$."
  answer="\frac{\varepsilon}{5}"
  answerDisplay="$\delta=\tfrac{\varepsilon}{5}$"
  hint="Only $x<1$ matters for a limit from the left, so use the piece $5x-2$ and write $|f(x)-3|$ in terms of $1-x.$"
>}}

In the following exercise, use the precise definition of limit to prove the given infinite limit.

{{< fillin
  question="Use the precise definition of limit to prove the infinite limit $\lim_{x\to-1}\tfrac{3}{(x+1)^2}=\infty.$ Enter the largest $\delta$ that works, in terms of $M$."
  answer="\sqrt{\frac{3}{M}}"
  answerDisplay="$\delta=\sqrt{\tfrac{3}{M}}$"
  hint="Use the definition of an infinite limit: solve $\tfrac{3}{(x+1)^2}>M$ for $|x+1|.$"
>}}

{{< selfcheck question="Use the precise definition of limit to prove the infinite limit $\lim_{x\to-1}\tfrac{3}{(x+1)^2}=\infty.$ Write out the proof." hint="State your choice of $\delta$ in terms of $M,$ assume $0<|x+1|<\delta,$ and show that $f(x)>M.$" >}}
Let $\delta=\sqrt{\tfrac{3}{M}}.$ If $0<|x+1|<\sqrt{\tfrac{3}{M}},$ then $f(x)=\tfrac{3}{(x+1)^2}>M.$
===CHECKS===
Let δ = √(3/M)
If 0 < |x + 1| < √(3/M), then f(x) = 3/(x + 1)² > M
{{< /selfcheck >}}

### Use the epsilon-delta definition to prove the limit laws

These two items build on the proof of the sum law in this section’s Proving Limit Laws subsection.

{{< fillin
  question="Suppose $\lim_{x\to a}f(x)=L,$ $\lim_{x\to a}g(x)=M,$ and $\lim_{x\to a}h(x)=N.$ A proof by the method of this section that $\lim_{x\to a}\bigl(f(x)+g(x)+h(x)\bigr)=L+M+N$ chooses $\delta_1,$ $\delta_2,$ $\delta_3$ for the three functions so that $|f(x)-L|,$ $|g(x)-M|,$ and $|h(x)-N|$ are each less than one common bound, and the triangle inequality then makes the total $|(f(x)+g(x)+h(x))-(L+M+N)|$ less than $\varepsilon.$ What is the largest such common bound? Enter the bound in terms of $\varepsilon.$"
  answer="\frac{\varepsilon}{3}"
  answerDisplay="$\tfrac{\varepsilon}{3}$"
  hint="Apply the triangle inequality to a sum of three differences, and ask how much each one may contribute to the total."
>}}

{{< multiplechoice
  question="In this section’s proof that $\lim_{x\to a}(f(x)+g(x))=L+M,$ which choice of $\delta$ makes $0<|x-a|<\delta$ imply both $0<|x-a|<\delta_1$ and $0<|x-a|<\delta_2$?"
  answer="$\delta=\min\{\delta_1,\delta_2\}$"
  hint="A number below $\delta$ must also be below each of $\delta_1$ and $\delta_2.$"
>}}
$\delta=\max\{\delta_1,\delta_2\}$
$\delta=\min\{\delta_1,\delta_2\}$
$\delta=\delta_1+\delta_2$
$\delta=\tfrac{\varepsilon}{2}$
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 2.5: The Precise Definition of a Limit](https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec in one color, so the notes inside the geometric-approach figures that point at distances “marked in brown” or “in red”, and the note under the infinite-limit graphs that points at “the two brown intervals,” name them as marked on the $x$-axis instead; the decreasing curve of the opening three graphs is fitted to a quadratic and the curve of the infinite-limit graphs to $\tfrac{c}{(x-a)^2}+k$, both read off the source art, and the graph for $\lim_{x\to1}(2x+1)=3$ draws the line $f(x)=2x+1$ that its label and the text name, where the source art draws $y=3x$. The note under the infinite-limit graphs is set as a caption line. Cross-references to numbered figures, tables, and examples are reworded to point to them in place. Each checkpoint is an interactive component: the $\delta$ of a “complete the proof” or “find $\delta$” checkpoint is a fill-in pinned to the largest $\delta$ that works, the completed proof is a self-check after it, and the checkpoint for $\lim_{x\to9}\sqrt{x}=3$ is a multiple choice; the parentheses missing from $(3x-2)$ in the last line of that checkpoint’s printed solution are restored. Selected end-of-section exercises are adapted into interactive practice: an exercise that asks for “a value of $\delta$” or a proof asks for the largest $\delta$ that works, with the proof of two exercises as a self-check; the exercise on writing the $\varepsilon$-$\delta$ definition is a multiple choice; and the Aerogel exercise is asked as the tolerance, rounded down, and a multiple choice for how its numbers relate to $\delta,$ $\varepsilon,$ $a,$ and $L.$ The objective on proving the limit laws, whose one exercise with a printed answer prints no proof, takes two items written from the section’s proof of the sum law: one extends its method to a sum of three functions, one asks its choice of $\delta.$ The bound $0<\varepsilon<3$ on the checkpoint for $\lim_{x\to9}\sqrt{x}=3$ is stated in its question, as the source’s geometric example states its own. The first of the three exercise graphs, the curve for which the printed bound $\delta\le0.25$ does not hold, is not used; the exercises keyed “Answers may vary” are not asked. The source’s Chapter Review exercises, which follow this section in its module, are not used. In panels (b) and (c) of the opening graphs the left interval is drawn at the length of the right one, with one vertical line at $a-\delta,$ and in panel (a) a bar marks each of the two distances $\varepsilon.$ The reasons beside two steps of the first proof are shortened, and the outline of the first “complete the proof” checkpoint is set in a box.</small>
