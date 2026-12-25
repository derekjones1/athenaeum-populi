---
title: The Limit Laws
description: >-
  The basic limit results and the limit laws, limits of polynomial and
  rational functions, factoring, conjugates, and complex fractions for the
  indeterminate form 0/0, one-sided limits, and the squeeze theorem with its
  important trigonometric limits — adapted from OpenStax Calculus Volume 1,
  Section 2.3.
source_section: "2.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize the basic limit laws.
- Use the limit laws to evaluate the limit of a function.
- Evaluate the limit of a function by factoring.
- Use the limit laws to evaluate the limit of a polynomial or rational function.
- Evaluate the limit of a function by factoring or by using conjugates.
- Evaluate the limit of a function by using the squeeze theorem.
{{< /callout >}}

In the previous section, we evaluated limits by looking at graphs or by constructing a table of values. In this section, we establish laws for calculating limits and learn how to apply these laws. In the Student Project at the end of this section, you have the opportunity to apply these limit laws to derive the formula for the area of a circle by adapting a method devised by the Greek mathematician Archimedes. We begin by restating two useful limit results from the previous section. These two results, together with the limit laws, serve as a foundation for calculating many limits.

## Evaluating Limits with the Limit Laws

The first two limit laws were stated in the previous section and we repeat them here. These basic results, together with the other limit laws, allow us to evaluate limits of many algebraic functions.

{{< callout type="info" >}}
**Basic Limit Results.** For any real number $a$ and any constant $c,$

1. $\lim_{x\to a}x=a$
2. $\lim_{x\to a}c=c$
{{< /callout >}}

### Example: Evaluating a Basic Limit

Evaluate each of the following limits using the Basic Limit Results above.

a. $\lim_{x\to2}x$

b. $\lim_{x\to2}5$

**Solution**

a. The limit of $x$ as $x$ approaches $a$ is $a$: $\lim_{x\to2}x=2.$

b. The limit of a constant is that constant: $\lim_{x\to2}5=5.$

We now take a look at the **limit laws**, the individual properties of limits. The proofs that these laws hold are omitted here.

{{< callout type="info" >}}
**Limit Laws.** Let $f(x)$ and $g(x)$ be defined for all $x\ne a$ over some open interval containing $a$. Assume that $L$ and $M$ are real numbers such that $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M.$ Let $c$ be a constant. Then, each of the following statements holds:

**Sum law for limits**: $\lim_{x\to a}(f(x)+g(x))=\lim_{x\to a}f(x)+\lim_{x\to a}g(x)=L+M$

**Difference law for limits**: $\lim_{x\to a}(f(x)-g(x))=\lim_{x\to a}f(x)-\lim_{x\to a}g(x)=L-M$

**Constant multiple law for limits**: $\lim_{x\to a}cf(x)=c\cdot\lim_{x\to a}f(x)=cL$

**Product law for limits**: $\lim_{x\to a}(f(x)\cdot g(x))=\lim_{x\to a}f(x)\cdot\lim_{x\to a}g(x)=L\cdot M$

**Quotient law for limits**: $\lim_{x\to a}\tfrac{f(x)}{g(x)}=\tfrac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)}=\tfrac{L}{M}$ for $M\ne0$

**Power law for limits**: $\lim_{x\to a}(f(x))^n=\left(\lim_{x\to a}f(x)\right)^n=L^n$ for every positive integer $n$.

**Root law for limits**: $\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]{\lim_{x\to a}f(x)}=\sqrt[n]{L}$ for all $L$ if $n$ is odd and for $L\ge0$ if $n$ is even and $f(x)\ge0$.
{{< /callout >}}

We now practice applying these limit laws to evaluate a limit.

### Example: Evaluating a Limit Using Limit Laws

Use the limit laws to evaluate $\lim_{x\to-3}(4x+2).$

**Solution**

Let’s apply the limit laws one step at a time to be sure we understand how they work. We need to keep in mind the requirement that, at each application of a limit law, the new limits must exist for the limit law to be applied.

$$\begin{aligned}\lim\limits_{x\to-3}(4x+2)&=\lim\limits_{x\to-3}4x+\lim\limits_{x\to-3}2&&\quad\text{Apply the sum law.}\\[10pt] &=4\cdot\lim\limits_{x\to-3}x+\lim\limits_{x\to-3}2&&\quad\text{Apply the constant multiple law.}\\[10pt] &=4\cdot(-3)+2=-10.&&\quad\text{Apply the basic limit results; simplify.}\end{aligned}$$

### Example: Using Limit Laws Repeatedly

Use the limit laws to evaluate $\lim_{x\to2}\tfrac{2x^2-3x+1}{x^3+4}.$

**Solution**

To find this limit, we need to apply the limit laws several times. Again, we need to keep in mind that as we rewrite the limit in terms of other limits, each new limit must exist for the limit law to be applied.

$$\begin{aligned}\lim\limits_{x\to2}\tfrac{2x^2-3x+1}{x^3+4}&=\tfrac{\lim_{x\to2}(2x^2-3x+1)}{\lim_{x\to2}(x^3+4)}&&\quad\text{quotient law, as }(2)^3+4\ne0\\[10pt] &=\tfrac{2\cdot\lim_{x\to2}x^2-3\cdot\lim_{x\to2}x+\lim_{x\to2}1}{\lim_{x\to2}x^3+\lim_{x\to2}4}&&\quad\text{sum and constant multiple laws}\\[10pt] &=\tfrac{2\cdot\left(\lim_{x\to2}x\right)^2-3\cdot\lim_{x\to2}x+\lim_{x\to2}1}{\left(\lim_{x\to2}x\right)^3+\lim_{x\to2}4}&&\quad\text{power law}\\[10pt] &=\tfrac{2(4)-3(2)+1}{(2)^3+4}=\tfrac{1}{4}&&\quad\text{basic limit laws; simplify}\end{aligned}$$

{{< fillin
  question="Use the limit laws to evaluate $\lim_{x\to6}(2x-1)\sqrt{x+4}.$ In each step, indicate the limit law applied. Enter the exact value."
  answer="11\sqrt{10}"
  answerForm="exact-radical"
  answerDisplay="$\lim_{x\to6}(2x-1)\sqrt{x+4}=11\sqrt{10}$"
  hint="Begin by applying the product law."
>}}

## Limits of Polynomial and Rational Functions

By now you have probably noticed that, in each of the previous examples, it has been the case that $\lim_{x\to a}f(x)=f(a).$ This is not always true, but it does hold for all polynomials for any choice of $a$ and for all rational functions at all values of $a$ for which the rational function is defined.

{{< callout type="info" >}}
**Limits of Polynomial and Rational Functions.** Let $p(x)$ and $q(x)$ be polynomial functions. Let $a$ be a real number. Then,

$$\lim\limits_{x\to a}p(x)=p(a)$$

$$\lim\limits_{x\to a}\tfrac{p(x)}{q(x)}=\tfrac{p(a)}{q(a)}\ \text{when}\ q(a)\ne0.$$
{{< /callout >}}

To see that this theorem holds, consider the polynomial $p(x)=c_nx^n+c_{n-1}x^{n-1}+\cdots+c_1x+c_0.$ By applying the sum, constant multiple, and power laws, we end up with

$$\begin{array}{rcl}\lim\limits_{x\to a}p(x)&=&\lim\limits_{x\to a}(c_nx^n+c_{n-1}x^{n-1}+\cdots+c_1x+c_0)\\[10pt] &=&c_n\left(\lim\limits_{x\to a}x\right)^n+c_{n-1}\left(\lim\limits_{x\to a}x\right)^{n-1}+\cdots+c_1\left(\lim\limits_{x\to a}x\right)+\lim\limits_{x\to a}c_0\\[10pt] &=&c_na^n+c_{n-1}a^{n-1}+\cdots+c_1a+c_0\\[10pt] &=&p(a).\end{array}$$

It now follows from the quotient law that if $p(x)$ and $q(x)$ are polynomials for which $q(a)\ne0,$ then

$$\lim\limits_{x\to a}\tfrac{p(x)}{q(x)}=\tfrac{p(a)}{q(a)}.$$

The next example applies this result.

### Example: Evaluating a Limit of a Rational Function

Evaluate $\lim_{x\to3}\tfrac{2x^2-3x+1}{5x+4}.$

**Solution**

Since 3 is in the domain of the rational function $f(x)=\tfrac{2x^2-3x+1}{5x+4},$ we can calculate the limit by substituting 3 for $x$ into the function. Thus,

$$\lim\limits_{x\to3}\tfrac{2x^2-3x+1}{5x+4}=\tfrac{10}{19}.$$

{{< fillin
  question="Evaluate $\lim_{x\to-2}(3x^3-2x+7).$"
  answer="-13"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to-2}(3x^3-2x+7)=-13$"
  hint="Use the theorem Limits of Polynomial and Rational Functions."
>}}

## Additional Limit Evaluation Techniques

As we have seen, we may evaluate easily the limits of polynomials and limits of some (but not all) rational functions by direct substitution. However, as we saw in the introductory section on limits, it is certainly possible for $\lim_{x\to a}f(x)$ to exist when $f(a)$ is undefined. The following observation allows us to evaluate many limits of this type:

If for all $x\ne a,$ $f(x)=g(x)$ over some open interval containing $a$, then $\lim_{x\to a}f(x)=\lim_{x\to a}g(x).$

To understand this idea better, consider the limit $\lim_{x\to1}\tfrac{x^2-1}{x-1}.$

The function

$$\begin{array}{rcl}f(x)&=&\tfrac{x^2-1}{x-1}\\[4pt] &=&\tfrac{(x-1)(x+1)}{x-1}\end{array}$$

and the function $g(x)=x+1$ are identical for all values of $x\ne1.$ The graphs of these two functions are shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of g(x) = x + 1, a straight line rising from (−5, −4) to (4, 5) that crosses the x-axis at −1 and the y-axis at 1.","caption":"(a) \\mathit{g}(\\mathit{x}) = \\mathit{x} + 1","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":22,"grid":false,"tickLabels":true,"segments":[{"from":[-5,-4],"to":[4,5]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graph of f(x) = (x² − 1)/(x − 1), the same straight line rising from (−5, −4) to (4, 5) through (−1, 0) and (0, 1), with an open circle at (1, 2).","caption":"(b) \\mathit{f}(\\mathit{x}) = (\\mathit{x}² − 1)/(\\mathit{x} − 1)","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":22,"grid":false,"tickLabels":true,"segments":[{"from":[-5,-4],"to":[4,5]}],"points":[{"at":[1,2],"open":true}]}
{{< /apfigure >}}

*The graphs of $f(x)$ and $g(x)$ are identical for all $x\ne1.$ Their limits at 1 are equal.*

We see that

$$\begin{array}{rcl}\lim\limits_{x\to1}\tfrac{x^2-1}{x-1}&=&\lim\limits_{x\to1}\tfrac{(x-1)(x+1)}{x-1}\\[10pt] &=&\lim\limits_{x\to1}(x+1)\\[10pt] &=&2.\end{array}$$

The limit has the form $\lim_{x\to a}\tfrac{f(x)}{g(x)},$ where $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=0.$ (In this case, we say that $f(x)/g(x)$ has the indeterminate form $0/0.$) The following Problem-Solving Strategy provides a general outline for evaluating limits of this type.

{{< callout type="info" >}}
**Problem-Solving Strategy: Calculating a Limit When $f(x)/g(x)$ has the Indeterminate Form 0/0**

1. First, we need to make sure that our function has the appropriate form and cannot be evaluated immediately using the limit laws.
2. We then need to find a function that is equal to $h(x)=f(x)/g(x)$ for all $x\ne a$ over some interval containing $a$. To do this, we may need to try one or more of the following steps:
   1. If $f(x)$ and $g(x)$ are polynomials, we should factor each function and cancel out any common factors.
   2. If the numerator or denominator contains a difference involving a square root, we should try multiplying the numerator and denominator by the conjugate of the expression involving the square root.
   3. If $f(x)/g(x)$ is a complex fraction, we begin by simplifying it.
3. Last, we apply the limit laws.
{{< /callout >}}

The next examples demonstrate the use of this Problem-Solving Strategy. The first of them, Evaluating a Limit by Factoring and Canceling, illustrates the factor-and-cancel technique; the second, Evaluating a Limit by Multiplying by a Conjugate, shows multiplying by a conjugate. In the third, Evaluating a Limit by Simplifying a Complex Fraction, we look at simplifying a complex fraction.

### Example: Evaluating a Limit by Factoring and Canceling

Evaluate $\lim_{x\to3}\tfrac{x^2-3x}{2x^2-5x-3}.$

**Solution**

**Step 1.** The function $f(x)=\tfrac{x^2-3x}{2x^2-5x-3}$ is undefined for $x=3.$ In fact, if we substitute 3 into the function we get $0/0,$ which is indeterminate. Factoring and canceling is a good strategy:

$$\lim\limits_{x\to3}\tfrac{x^2-3x}{2x^2-5x-3}=\lim\limits_{x\to3}\tfrac{x(x-3)}{(x-3)(2x+1)}$$

**Step 2.** For all $x\ne3,$ $\tfrac{x^2-3x}{2x^2-5x-3}=\tfrac{x}{2x+1}.$ Therefore,

$$\lim\limits_{x\to3}\tfrac{x(x-3)}{(x-3)(2x+1)}=\lim\limits_{x\to3}\tfrac{x}{2x+1}.$$

**Step 3.** Evaluate using the limit laws:

$$\lim\limits_{x\to3}\tfrac{x}{2x+1}=\tfrac{3}{7}.$$

{{< fillin
  question="Evaluate $\lim_{x\to-3}\tfrac{x^2+4x+3}{x^2-9}.$ Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="lowest-terms"
  answerDisplay="$\lim_{x\to-3}\tfrac{x^2+4x+3}{x^2-9}=\tfrac{1}{3}$"
  hint="Follow the steps in the Problem-Solving Strategy and the example above."
>}}

### Example: Evaluating a Limit by Multiplying by a Conjugate

Evaluate $\lim_{x\to-1}\tfrac{\sqrt{x+2}-1}{x+1}.$

**Solution**

**Step 1.** $\tfrac{\sqrt{x+2}-1}{x+1}$ has the form $0/0$ at $-1.$ Let’s begin by multiplying by $\sqrt{x+2}+1,$ the conjugate of $\sqrt{x+2}-1,$ on the numerator and denominator:

$$\lim\limits_{x\to-1}\tfrac{\sqrt{x+2}-1}{x+1}=\lim\limits_{x\to-1}\tfrac{\sqrt{x+2}-1}{x+1}\cdot\tfrac{\sqrt{x+2}+1}{\sqrt{x+2}+1}.$$

**Step 2.** We then multiply out the numerator. We don’t multiply out the denominator because we are hoping that the $(x+1)$ in the denominator cancels out in the end:

$$=\lim\limits_{x\to-1}\tfrac{x+1}{(x+1)(\sqrt{x+2}+1)}.$$

**Step 3.** Then we cancel:

$$=\lim\limits_{x\to-1}\tfrac{1}{\sqrt{x+2}+1}.$$

**Step 4.** Last, we apply the limit laws:

$$\lim\limits_{x\to-1}\tfrac{1}{\sqrt{x+2}+1}=\tfrac{1}{2}.$$

{{< fillin
  question="Evaluate $\lim_{x\to5}\tfrac{\sqrt{x-1}-2}{x-5}.$ Enter it as a fraction or a decimal."
  answer="\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\lim_{x\to5}\tfrac{\sqrt{x-1}-2}{x-5}=\tfrac{1}{4}$"
  hint="Follow the steps in the Problem-Solving Strategy and the example above."
>}}

### Example: Evaluating a Limit by Simplifying a Complex Fraction

Evaluate $\lim_{x\to1}\tfrac{\tfrac{1}{x+1}-\tfrac{1}{2}}{x-1}.$

**Solution**

**Step 1.** $\tfrac{\tfrac{1}{x+1}-\tfrac{1}{2}}{x-1}$ has the form $0/0$ at 1. We simplify the algebraic fraction by multiplying by $2(x+1)/2(x+1)$:

$$\lim\limits_{x\to1}\tfrac{\tfrac{1}{x+1}-\tfrac{1}{2}}{x-1}=\lim\limits_{x\to1}\tfrac{\tfrac{1}{x+1}-\tfrac{1}{2}}{x-1}\cdot\tfrac{2(x+1)}{2(x+1)}.$$

**Step 2.** Next, we multiply through the numerators. Do not multiply the denominators because we want to be able to cancel the factor $(x-1)$:

$$=\lim\limits_{x\to1}\tfrac{2-(x+1)}{2(x-1)(x+1)}.$$

**Step 3.** Then, we simplify the numerator:

$$=\lim\limits_{x\to1}\tfrac{-x+1}{2(x-1)(x+1)}.$$

**Step 4.** Now we factor out $-1$ from the numerator:

$$=\lim\limits_{x\to1}\tfrac{-(x-1)}{2(x-1)(x+1)}.$$

**Step 5.** Then, we cancel the common factors of $(x-1)$:

$$=\lim\limits_{x\to1}\tfrac{-1}{2(x+1)}.$$

**Step 6.** Last, we evaluate using the limit laws:

$$\lim\limits_{x\to1}\tfrac{-1}{2(x+1)}=-\tfrac{1}{4}.$$

{{< fillin
  question="Evaluate $\lim_{x\to-3}\tfrac{\tfrac{1}{x+2}+1}{x+3}.$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to-3}\tfrac{\tfrac{1}{x+2}+1}{x+3}=-1$"
  hint="Follow the steps in the Problem-Solving Strategy and the example above."
>}}

The next example does not fall neatly into any of the patterns established in the previous examples. However, with a little creativity, we can still use these same techniques.

### Example: Evaluating a Limit When the Limit Laws Do Not Apply

Evaluate $\lim_{x\to0}\left(\tfrac{1}{x}+\tfrac{5}{x(x-5)}\right).$

**Solution**

Both $1/x$ and $5/x(x-5)$ fail to have a limit at zero. Since neither of the two functions has a limit at zero, we cannot apply the sum law for limits; we must use a different strategy. In this case, we find the limit by performing addition and then applying one of our previous strategies. Observe that

$$\begin{array}{rcl}\tfrac{1}{x}+\tfrac{5}{x(x-5)}&=&\tfrac{x-5+5}{x(x-5)}\\[4pt] &=&\tfrac{x}{x(x-5)}.\end{array}$$

Thus,

$$\begin{array}{rcl}\lim\limits_{x\to0}\left(\tfrac{1}{x}+\tfrac{5}{x(x-5)}\right)&=&\lim\limits_{x\to0}\tfrac{x}{x(x-5)}\\[10pt] &=&\lim\limits_{x\to0}\tfrac{1}{x-5}\\[10pt] &=&-\tfrac{1}{5}.\end{array}$$

{{< fillin
  question="Evaluate $\lim_{x\to3}\left(\tfrac{1}{x-3}-\tfrac{4}{x^2-2x-3}\right).$ Enter it as a fraction or a decimal."
  answer="\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\lim_{x\to3}\left(\tfrac{1}{x-3}-\tfrac{4}{x^2-2x-3}\right)=\tfrac{1}{4}$"
  hint="Use the same technique as the example above. Don’t forget to factor $x^2-2x-3$ before getting a common denominator."
>}}

Let’s now revisit one-sided limits. Simple modifications in the limit laws allow us to apply them to one-sided limits. For example, to apply the limit laws to a limit of the form $\lim_{x\to a^-}h(x),$ we require the function $h(x)$ to be defined over an open interval of the form $(b,a);$ for a limit of the form $\lim_{x\to a^+}h(x),$ we require the function $h(x)$ to be defined over an open interval of the form $(a,c).$ The next example illustrates this point.

### Example: Evaluating a One-Sided Limit Using the Limit Laws

Evaluate each of the following limits, if possible.

a. $\lim_{x\to3^-}\sqrt{x-3}$

b. $\lim_{x\to3^+}\sqrt{x-3}$

**Solution**

The graph below illustrates the function $f(x)=\sqrt{x-3}$ and aids in our understanding of these limits.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √(x − 3): a curve that starts at (3, 0) on the x-axis and rises ever more slowly to the right, reaching about (7.2, 2.05). Nothing is drawn to the left of x = 3.","xMin":-0.5,"xMax":7.5,"yMin":-0.5,"yMax":3.5,"unit":34,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","h":3,"from":3,"to":7.2,"arrows":false}],"texts":[{"at":[4.6,2.25],"text":"y = √(x − 3)","italic":true}]}
{{< /apfigure >}}

*The graph shows the function $f(x)=\sqrt{x-3}.$*

a. The function $f(x)=\sqrt{x-3}$ is defined over the interval $[3,+\infty).$ Since this function is not defined to the left of 3, we cannot apply the limit laws to compute $\lim_{x\to3^-}\sqrt{x-3}.$ In fact, since $f(x)=\sqrt{x-3}$ is undefined to the left of 3, $\lim_{x\to3^-}\sqrt{x-3}$ does not exist.

b. Since $f(x)=\sqrt{x-3}$ is defined to the right of 3, the limit laws do apply to $\lim_{x\to3^+}\sqrt{x-3}.$ By applying these limit laws we obtain $\lim_{x\to3^+}\sqrt{x-3}=0.$

In the next example we look at one-sided limits of a piecewise-defined function and use these limits to draw a conclusion about a two-sided limit of the same function.

### Example: Evaluating a Two-Sided Limit Using the Limit Laws

For ${f(x)=\begin{cases}4x-3 & \text{if } x<2\\ (x-3)^2 & \text{if } x\ge2\end{cases}},$ evaluate each of the following limits:

a. $\lim_{x\to2^-}f(x)$

b. $\lim_{x\to2^+}f(x)$

c. $\lim_{x\to2}f(x)$

**Solution**

The graph below illustrates the function $f(x)$ and aids in our understanding of these limits.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 4x − 3 for x < 2 and (x − 3)² for x ≥ 2. A steep straight line rises from (0.25, −2) through (0.75, 0) to an open circle at (2, 5); a parabola starts at a filled point at (2, 1), falls to its vertex at (3, 0) on the x-axis, and rises steeply to about (5.5, 6.25).","xMin":-0.5,"xMax":6.5,"yMin":-2.5,"yMax":7.5,"unit":30,"grid":false,"tickLabels":true,"segments":[{"from":[0.25,-2],"to":[2,5]}],"quadratics":[{"a":1,"b":-6,"c":9,"from":2,"to":5.5,"arrows":false}],"points":[{"at":[2,5],"open":true},{"at":[2,1]}],"texts":[{"at":[5.3,3.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*This graph shows a function $f(x).$*

a. Since $f(x)=4x-3$ for all $x$ in $(-\infty,2),$ replace $f(x)$ in the limit with $4x-3$ and apply the limit laws:

$$\lim\limits_{x\to2^-}f(x)=\lim\limits_{x\to2^-}(4x-3)=5.$$

b. Since $f(x)=(x-3)^2$ for all $x$ in $(2,+\infty),$ replace $f(x)$ in the limit with $(x-3)^2$ and apply the limit laws:

$$\lim\limits_{x\to2^+}f(x)=\lim\limits_{x\to2^+}(x-3)^2=1.$$

c. Since $\lim_{x\to2^-}f(x)=5$ and $\lim_{x\to2^+}f(x)=1,$ we conclude that $\lim_{x\to2}f(x)$ does not exist.

{{< fillin
  question="Graph ${f(x)=\begin{cases}-x-2 & \text{if } x<-1\\ 2 & \text{if } x=-1\\ x^3 & \text{if } x>-1\end{cases}}$ and evaluate $\lim_{x\to-1^-}f(x).$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to-1^-}f(x)=-1$"
  hint="Use the method in the example Evaluating a Two-Sided Limit Using the Limit Laws to evaluate the limit."
>}}

We now turn our attention to evaluating a limit of the form $\lim_{x\to a}\tfrac{f(x)}{g(x)},$ where $\lim_{x\to a}f(x)=K,$ where $K\ne0$ and $\lim_{x\to a}g(x)=0.$ That is, $f(x)/g(x)$ has the form $K/0,$ $K\ne0$ at $a$.

### Example: Evaluating a Limit of the Form $K/0,$ $K\ne0$ Using the Limit Laws

Evaluate $\lim_{x\to2^-}\tfrac{x-3}{x^2-2x}.$

**Solution**

**Step 1.** After substituting in $x=2,$ we see that this limit has the form $-1/0.$ That is, as $x$ approaches 2 from the left, the numerator approaches $-1,$ and the denominator approaches 0. Consequently, the magnitude of $\tfrac{x-3}{x(x-2)}$ becomes infinite. To get a better idea of what the limit is, we need to factor the denominator:

$$\lim\limits_{x\to2^-}\tfrac{x-3}{x^2-2x}=\lim\limits_{x\to2^-}\tfrac{x-3}{x(x-2)}.$$

**Step 2.** Since $x-2$ is the only part of the denominator that is zero when 2 is substituted, we then separate $1/(x-2)$ from the rest of the function:

$$=\lim\limits_{x\to2^-}\tfrac{x-3}{x}\cdot\tfrac{1}{x-2}.$$

**Step 3.** $\lim_{x\to2^-}\tfrac{x-3}{x}=-\tfrac{1}{2}$ and $\lim_{x\to2^-}\tfrac{1}{x-2}=-\infty.$ Therefore, the product of $(x-3)/x$ and $1/(x-2)$ has a limit of $+\infty$:

$$\lim\limits_{x\to2^-}\tfrac{x-3}{x^2-2x}=+\infty.$$

{{< fillin
  question="Evaluate $\lim_{x\to1}\tfrac{x+2}{(x-1)^2}.$ Enter a number, $\infty$, or $-\infty$."
  answer="\infty"
  answerDisplay="$\lim_{x\to1}\tfrac{x+2}{(x-1)^2}=+\infty$"
  hint="Use the methods from the example Evaluating a Limit of the Form $K/0,$ $K\ne0$ Using the Limit Laws."
>}}

## The Squeeze Theorem

The techniques we have developed thus far work very well for algebraic functions, but we are still unable to evaluate limits of very basic trigonometric functions. The next theorem, called the **squeeze theorem**, proves very useful for establishing basic trigonometric limits. This theorem allows us to calculate limits by “squeezing” a function, with a limit at a point $a$ that is unknown, between two functions having a common known limit at $a$. The figure below illustrates this idea.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three curves near a point a on the x-axis. The upper curve h(x) falls from the upper left, passes through a common point above x = a, and levels off to a shallow minimum on the right. The lowest curve f(x) rises from below the x-axis on the left to a peak just left of a, passes through the same common point, and then falls steeply, crossing the x-axis. The middle curve g(x) stays between them everywhere: it rises to a peak left of a, passes through the common point, and falls more gently than f(x), crossing the x-axis further right. All three curves meet at the point above x = a.","xMin":-1.3,"xMax":4.9,"yMin":-2.9,"yMax":3.4,"unit":50,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[2.326199,-0.732494,0.205945,-0.058239,0.008604],"from":-0.78,"to":4.5,"arrows":false},{"coeffs":[1.9767,0.212343,-0.821957,0.620159,-0.302515,0.071463,-0.006178],"from":-0.84,"to":4.5,"arrows":false},{"coeffs":[1.580261,0.923094,-0.869202,0.105973,0.012957,-0.00307],"from":-1.0,"to":4.49,"arrows":false}],"xMarks":[{"at":1,"label":"a"}],"texts":[{"at":[4.5,1.78],"text":"h(x)","italic":true},{"at":[4.5,-0.9],"text":"g(x)","italic":true},{"at":[3.0,-1.55],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*The Squeeze Theorem applies when $f(x)\le g(x)\le h(x)$ and $\lim_{x\to a}f(x)=\lim_{x\to a}h(x).$*

{{< callout type="info" >}}
**The Squeeze Theorem.** Let $f(x),$ $g(x),$ and $h(x)$ be defined for all $x\ne a$ over an open interval containing $a$. If

$$f(x)\le g(x)\le h(x)$$

for all $x\ne a$ in an open interval containing $a$ and

$$\lim\limits_{x\to a}f(x)=L=\lim\limits_{x\to a}h(x)$$

where $L$ is a real number, then $\lim_{x\to a}g(x)=L.$
{{< /callout >}}

### Example: Applying the Squeeze Theorem

Apply the squeeze theorem to evaluate $\lim_{x\to0}x\cos x.$

**Solution**

Because $-1\le\cos x\le1$ for all $x$, we have $-|x|\le x\cos x\le|x|$. Since $\lim_{x\to0}(-|x|)=0=\lim_{x\to0}|x|,$ from the squeeze theorem, we obtain $\lim_{x\to0}x\cos x=0.$ The graphs of $f(x)=-|x|,$ $g(x)=x\cos x,$ and $h(x)=|x|$ are shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = |x|, y = −|x|, and g(x) = x cos x for x from −2.7 to 2.7. The lines y = |x| and y = −|x| form an X through the origin. The curve g(x) = x cos x passes through the origin, rises to about 0.56 near x = 0.86, falls through the x-axis near x = 1.57 to about −2.4 at x = 2.7, just above the line y = −|x|; on the left it mirrors this, dipping to about −0.56 near x = −0.86 and rising to about 2.4 at x = −2.7, just below the line y = |x|. The curve stays between the two lines.","xMin":-3.2,"xMax":3.2,"yMin":-3.2,"yMax":3.2,"unit":34,"grid":false,"tickLabels":true,"segments":[{"from":[-2.7,2.7],"to":[0,0]},{"from":[0,0],"to":[2.7,2.7]},{"from":[-2.7,-2.7],"to":[0,0]},{"from":[0,0],"to":[2.7,-2.7]}],"polylines":[{"through":[[-2.7,2.441],[-2.6775,2.3943],[-2.655,2.3468],[-2.6325,2.2987],[-2.61,2.2498],[-2.5875,2.2004],[-2.565,2.1503],[-2.5425,2.0997],[-2.52,2.0486],[-2.4975,1.9971],[-2.475,1.9452],[-2.4525,1.8929],[-2.43,1.8403],[-2.4075,1.7874],[-2.385,1.7343],[-2.3625,1.681],[-2.34,1.6276],[-2.3175,1.5741],[-2.295,1.5205],[-2.2725,1.4669],[-2.25,1.4134],[-2.2275,1.3599],[-2.205,1.3065],[-2.1825,1.2533],[-2.16,1.2003],[-2.1375,1.1475],[-2.115,1.095],[-2.0925,1.0428],[-2.07,0.991],[-2.0475,0.9395],[-2.025,0.8885],[-2.0025,0.8379],[-1.98,0.7878],[-1.9575,0.7382],[-1.935,0.6893],[-1.9125,0.6409],[-1.89,0.5931],[-1.8675,0.546],[-1.845,0.4996],[-1.8225,0.4539],[-1.8,0.409],[-1.7775,0.3648],[-1.755,0.3215],[-1.7325,0.2789],[-1.71,0.2373],[-1.6875,0.1965],[-1.665,0.1566],[-1.6425,0.1177],[-1.62,0.0797],[-1.5975,0.0427],[-1.575,0.0066],[-1.5525,-0.0284],[-1.53,-0.0624],[-1.5075,-0.0954],[-1.485,-0.1273],[-1.4625,-0.1581],[-1.44,-0.1878],[-1.4175,-0.2164],[-1.395,-0.244],[-1.3725,-0.2704],[-1.35,-0.2957],[-1.3275,-0.3198],[-1.305,-0.3428],[-1.2825,-0.3646],[-1.26,-0.3853],[-1.2375,-0.4049],[-1.215,-0.4232],[-1.1925,-0.4404],[-1.17,-0.4565],[-1.1475,-0.4714],[-1.125,-0.4851],[-1.1025,-0.4976],[-1.08,-0.509],[-1.0575,-0.5193],[-1.035,-0.5284],[-1.0125,-0.5364],[-0.99,-0.5432],[-0.9675,-0.5489],[-0.945,-0.5535],[-0.9225,-0.557],[-0.9,-0.5594],[-0.8775,-0.5608],[-0.855,-0.5611],[-0.8325,-0.5603],[-0.81,-0.5585],[-0.7875,-0.5557],[-0.765,-0.5519],[-0.7425,-0.5471],[-0.72,-0.5413],[-0.6975,-0.5346],[-0.675,-0.527],[-0.6525,-0.5185],[-0.63,-0.5091],[-0.6075,-0.4988],[-0.585,-0.4877],[-0.5625,-0.4758],[-0.54,-0.4632],[-0.5175,-0.4497],[-0.495,-0.4356],[-0.4725,-0.4207],[-0.45,-0.4052],[-0.4275,-0.389],[-0.405,-0.3722],[-0.3825,-0.3549],[-0.36,-0.3369],[-0.3375,-0.3185],[-0.315,-0.2995],[-0.2925,-0.2801],[-0.27,-0.2602],[-0.2475,-0.24],[-0.225,-0.2193],[-0.2025,-0.1984],[-0.18,-0.1771],[-0.1575,-0.1556],[-0.135,-0.1338],[-0.1125,-0.1118],[-0.09,-0.0896],[-0.0675,-0.0673],[-0.045,-0.045],[-0.0225,-0.0225],[0.0,0.0],[0.0225,0.0225],[0.045,0.045],[0.0675,0.0673],[0.09,0.0896],[0.1125,0.1118],[0.135,0.1338],[0.1575,0.1556],[0.18,0.1771],[0.2025,0.1984],[0.225,0.2193],[0.2475,0.24],[0.27,0.2602],[0.2925,0.2801],[0.315,0.2995],[0.3375,0.3185],[0.36,0.3369],[0.3825,0.3549],[0.405,0.3722],[0.4275,0.389],[0.45,0.4052],[0.4725,0.4207],[0.495,0.4356],[0.5175,0.4497],[0.54,0.4632],[0.5625,0.4758],[0.585,0.4877],[0.6075,0.4988],[0.63,0.5091],[0.6525,0.5185],[0.675,0.527],[0.6975,0.5346],[0.72,0.5413],[0.7425,0.5471],[0.765,0.5519],[0.7875,0.5557],[0.81,0.5585],[0.8325,0.5603],[0.855,0.5611],[0.8775,0.5608],[0.9,0.5594],[0.9225,0.557],[0.945,0.5535],[0.9675,0.5489],[0.99,0.5432],[1.0125,0.5364],[1.035,0.5284],[1.0575,0.5193],[1.08,0.509],[1.1025,0.4976],[1.125,0.4851],[1.1475,0.4714],[1.17,0.4565],[1.1925,0.4404],[1.215,0.4232],[1.2375,0.4049],[1.26,0.3853],[1.2825,0.3646],[1.305,0.3428],[1.3275,0.3198],[1.35,0.2957],[1.3725,0.2704],[1.395,0.244],[1.4175,0.2164],[1.44,0.1878],[1.4625,0.1581],[1.485,0.1273],[1.5075,0.0954],[1.53,0.0624],[1.5525,0.0284],[1.575,-0.0066],[1.5975,-0.0427],[1.62,-0.0797],[1.6425,-0.1177],[1.665,-0.1566],[1.6875,-0.1965],[1.71,-0.2373],[1.7325,-0.2789],[1.755,-0.3215],[1.7775,-0.3648],[1.8,-0.409],[1.8225,-0.4539],[1.845,-0.4996],[1.8675,-0.546],[1.89,-0.5931],[1.9125,-0.6409],[1.935,-0.6893],[1.9575,-0.7382],[1.98,-0.7878],[2.0025,-0.8379],[2.025,-0.8885],[2.0475,-0.9395],[2.07,-0.991],[2.0925,-1.0428],[2.115,-1.095],[2.1375,-1.1475],[2.16,-1.2003],[2.1825,-1.2533],[2.205,-1.3065],[2.2275,-1.3599],[2.25,-1.4134],[2.2725,-1.4669],[2.295,-1.5205],[2.3175,-1.5741],[2.34,-1.6276],[2.3625,-1.681],[2.385,-1.7343],[2.4075,-1.7874],[2.43,-1.8403],[2.4525,-1.8929],[2.475,-1.9452],[2.4975,-1.9971],[2.52,-2.0486],[2.5425,-2.0997],[2.565,-2.1503],[2.5875,-2.2004],[2.61,-2.2498],[2.6325,-2.2987],[2.655,-2.3468],[2.6775,-2.3943],[2.7,-2.441]]}],"texts":[{"at":[1.0,2.3],"text":"y = |x|","italic":true},{"at":[1.75,0.95],"text":"g(x) = x cos x","italic":true},{"at":[-2.05,-2.75],"text":"y = −|x|","italic":true}]}
{{< /apfigure >}}

*The graphs of $f(x),$ $g(x),$ and $h(x)$ are shown around the point $x=0.$*

{{< fillin
  question="Use the squeeze theorem to evaluate $\lim_{x\to0}x^2\sin\tfrac{1}{x}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}x^2\sin\tfrac{1}{x}=0$"
  hint="Use the fact that $-x^2\le x^2\sin(1/x)\le x^2$ to help you find two functions such that $x^2\sin(1/x)$ is squeezed between them."
>}}

We now use the squeeze theorem to tackle several very important limits. Although this discussion is somewhat lengthy, these limits prove invaluable for the development of the material in both the next section and the next chapter. The first of these limits is $\lim_{\theta\to0}\sin\theta.$ Consider the unit circle shown below. In the figure, we see that $\sin\theta$ is the $y$-coordinate on the unit circle and it corresponds to the line segment labeled $\sin\theta$. The radian measure of angle $\theta$ is the length of the arc it subtends on the unit circle. Therefore, we see that for $0<\theta<\tfrac{\pi}{2},$ $0<\sin\theta<\theta.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The unit circle centered at the origin. A ray from the origin at angle θ, about 60°, meets the circle at the filled point (cos θ, sin θ), and a vertical segment labeled sin θ drops from that point to the x-axis. The point (1, 0) is marked where the circle meets the positive x-axis, and a solid double-headed arc labeled θ runs just outside the circle from near (1, 0) to near (cos θ, sin θ). Beneath the circle: For 0 < θ < π/2, 0 < sin θ < θ.","xMin":-1.39,"xMax":1.39,"yMin":-1.39,"yMax":1.39,"unit":110,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1}],"segments":[{"from":[0,0],"to":[0.7,1.2124]},{"from":[0.5,0],"to":[0.5,0.866]}],"points":[{"at":[0.5,0.866],"label":"(cos \\mathit{θ}, sin \\mathit{θ})","labelSide":"ne","labelNudge":[6,0]},{"at":[1,0],"label":"(1, 0)","labelSide":"se"}],"polylines":[{"through":[[1.0885,0.057],[1.0866,0.0855],[1.084,0.1139],[1.0807,0.1423],[1.0766,0.1705],[1.0717,0.1986],[1.0662,0.2266],[1.0599,0.2545],[1.0529,0.2821],[1.0451,0.3096],[1.0367,0.3368],[1.0275,0.3638],[1.0176,0.3906],[1.007,0.4171],[0.9958,0.4433],[0.9838,0.4693],[0.9712,0.4948],[0.9579,0.5201],[0.944,0.545],[0.9294,0.5695],[0.9142,0.5937],[0.8983,0.6174],[0.8818,0.6407],[0.8648,0.6635],[0.8471,0.686],[0.8288,0.7079],[0.81,0.7294],[0.7907,0.7503],[0.7707,0.7707],[0.7503,0.7907],[0.7294,0.81],[0.7079,0.8288],[0.686,0.8471],[0.6635,0.8648],[0.6407,0.8818],[0.6174,0.8983],[0.5937,0.9142]],"arrows":true}],"texts":[{"at":[0.13,0.06],"text":"θ","italic":true},{"at":[0.54,0.3],"text":"sin θ","italic":true},{"at":[1.1,0.64],"text":"θ","italic":true},{"at":[0.02,-1.2],"text":"For 0 < \\mathit{θ} < \\mathit{π}/2, 0 < sin \\mathit{θ} < \\mathit{θ}.","anchor":"start"}]}
{{< /apfigure >}}

*The sine function is shown as a line on the unit circle.*

Because $\lim_{\theta\to0^+}0=0$ and $\lim_{\theta\to0^+}\theta=0,$ by using the squeeze theorem we conclude that

$$\lim\limits_{\theta\to0^+}\sin\theta=0.$$

To see that $\lim_{\theta\to0^-}\sin\theta=0$ as well, observe that for $-\tfrac{\pi}{2}<\theta<0,$ $0<-\theta<\tfrac{\pi}{2}$ and hence, $0<\sin(-\theta)<-\theta.$ Consequently, $0<-\sin\theta<-\theta.$ It follows that $0>\sin\theta>\theta.$ An application of the squeeze theorem produces the desired limit. Thus, since $\lim_{\theta\to0^+}\sin\theta=0$ and $\lim_{\theta\to0^-}\sin\theta=0,$

$$\lim\limits_{\theta\to0}\sin\theta=0.$$

Next, using the identity $\cos\theta=\sqrt{1-\sin^2\theta}$ for $-\tfrac{\pi}{2}<\theta<\tfrac{\pi}{2},$ we see that

$$\lim\limits_{\theta\to0}\cos\theta=\lim\limits_{\theta\to0}\sqrt{1-\sin^2\theta}=1.$$

We now take a look at a limit that plays an important role in later chapters—namely, $\lim_{\theta\to0}\tfrac{\sin\theta}{\theta}.$ To evaluate this limit, we use the unit circle in the figure below. Notice that this figure adds one additional triangle to the previous figure. We see that the length of the side opposite angle $\theta$ in this new triangle is $\tan\theta.$ Thus, we see that for $0<\theta<\tfrac{\pi}{2},$ $\sin\theta<\theta<\tan\theta.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The unit circle centered at the origin, as in the previous figure, with a second triangle added. A ray from the origin at angle θ, about 60°, passes through the filled point where it meets the circle and continues to the point (1, tan θ). A vertical segment labeled sin θ drops from the point on the circle to the x-axis, and a longer vertical segment labeled tan θ rises from the filled point (1, 0) to the end of the ray. A solid double-headed arc labeled θ runs just outside the circle, between the tan θ segment and the ray. Beneath the circle: For 0 < θ < π/2, sin θ < θ < tan θ.","xMin":-1.39,"xMax":1.39,"yMin":-1.39,"yMax":1.39,"unit":110,"grid":false,"tickLabels":false,"circles":[{"at":[0,0],"r":1}],"segments":[{"from":[0,0],"to":[1,1.7321]},{"from":[0.5,0],"to":[0.5,0.866]},{"from":[1,0],"to":[1,1.7321]}],"points":[{"at":[0.5,0.866]},{"at":[1,0],"label":"(1, 0)","labelSide":"se"}],"polylines":[{"through":[[0.9797,0.4778],[0.9712,0.4948],[0.9624,0.5117],[0.9533,0.5284],[0.944,0.545],[0.9343,0.5614],[0.9244,0.5776],[0.9142,0.5937],[0.9037,0.6095],[0.8929,0.6252],[0.8818,0.6407],[0.8705,0.656],[0.8589,0.6711],[0.8471,0.686],[0.835,0.7006],[0.8226,0.7151],[0.81,0.7294],[0.7972,0.7434],[0.7841,0.7572],[0.7707,0.7707],[0.7572,0.7841],[0.7434,0.7972],[0.7294,0.81],[0.7151,0.8226],[0.7006,0.835],[0.686,0.8471],[0.6711,0.8589],[0.656,0.8705],[0.6407,0.8818],[0.6252,0.8929],[0.6095,0.9037],[0.5937,0.9142]],"arrows":true}],"texts":[{"at":[0.13,0.06],"text":"θ","italic":true},{"at":[0.54,0.3],"text":"sin θ","italic":true},{"at":[0.9,0.9],"text":"θ","italic":true},{"at":[1.08,1.15],"text":"tan θ","italic":true,"anchor":"start"},{"at":[0.02,-1.2],"text":"For 0 < \\mathit{θ} < \\mathit{π}/2, sin \\mathit{θ} < \\mathit{θ} < tan \\mathit{θ}.","anchor":"start"}]}
{{< /apfigure >}}

*The sine and tangent functions are shown as lines on the unit circle.*

By dividing by $\sin\theta$ in all parts of the inequality, we obtain

$$1<\tfrac{\theta}{\sin\theta}<\tfrac{1}{\cos\theta}.$$

Equivalently, we have

$$1>\tfrac{\sin\theta}{\theta}>\cos\theta.$$

Since $\lim_{\theta\to0^+}1=1=\lim_{\theta\to0^+}\cos\theta,$ we conclude that $\lim_{\theta\to0^+}\tfrac{\sin\theta}{\theta}=1.$ By applying a manipulation similar to that used in demonstrating that $\lim_{\theta\to0^-}\sin\theta=0,$ we can show that $\lim_{\theta\to0^-}\tfrac{\sin\theta}{\theta}=1.$ Thus,

$$\lim\limits_{\theta\to0}\tfrac{\sin\theta}{\theta}=1.$$

In the next example we use this limit to establish $\lim_{\theta\to0}\tfrac{1-\cos\theta}{\theta}=0.$ This limit also proves useful in later chapters.

### Example: Evaluating an Important Trigonometric Limit

Evaluate $\lim_{\theta\to0}\tfrac{1-\cos\theta}{\theta}.$

**Solution**

In the first step, we multiply by the conjugate so that we can use a trigonometric identity to convert the cosine in the numerator to a sine:

$$\begin{array}{rcl}\lim\limits_{\theta\to0}\tfrac{1-\cos\theta}{\theta}&=&\lim\limits_{\theta\to0}\tfrac{1-\cos\theta}{\theta}\cdot\tfrac{1+\cos\theta}{1+\cos\theta}\\[10pt] &=&\lim\limits_{\theta\to0}\tfrac{1-\cos^2\theta}{\theta(1+\cos\theta)}\\[10pt] &=&\lim\limits_{\theta\to0}\tfrac{\sin^2\theta}{\theta(1+\cos\theta)}\\[10pt] &=&\lim\limits_{\theta\to0}\tfrac{\sin\theta}{\theta}\cdot\tfrac{\sin\theta}{1+\cos\theta}\\[10pt] &=&1\cdot\tfrac{0}{2}=0.\end{array}$$

Therefore,

$$\lim\limits_{\theta\to0}\tfrac{1-\cos\theta}{\theta}=0.$$

{{< fillin
  question="Evaluate $\lim_{\theta\to0}\tfrac{1-\cos\theta}{\sin\theta}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{\theta\to0}\tfrac{1-\cos\theta}{\sin\theta}=0$"
  hint="Multiply numerator and denominator by $1+\cos\theta.$"
>}}

### Student Project: Deriving the Formula for the Area of a Circle

Some of the geometric formulas we take for granted today were first derived by methods that anticipate some of the methods of calculus. The Greek mathematician Archimedes (ca. 287–212 BCE) was particularly inventive, using polygons inscribed within circles to approximate the area of the circle as the number of sides of the polygon increased. He never came up with the idea of a limit, but we can use this idea to see what his geometric constructions could have predicted about the limit.

We can estimate the area of a circle by computing the area of an inscribed regular polygon. Think of the regular polygon as being made up of $n$ triangles. By taking the limit as the vertex angle of these triangles goes to zero, you can obtain the area of the circle. To see this, carry out the following steps:

1. Express the height $h$ and the base $b$ of the isosceles triangle in the figure below in terms of $\theta$ and $r$.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A circle with a regular eight-sided polygon inscribed in it. An isosceles triangle joins the center of the circle to the two ends of the top side of the polygon: its two equal sides are radii labeled r, its base, the top side of the polygon, is labeled b, and its height h runs from the center to the midpoint of the base. The angle θ at the center lies between the two radii r, split in half by the height h. An arrow points from this triangle to a copy of it drawn on its own to the right, apex up, with the same labels: sides r, base b, height h, and the angle θ between the two sides r at the apex.","unit":110,"polygons":[{"points":[[0.3827,0.9239],[-0.3827,0.9239],[-0.9239,0.3827],[-0.9239,-0.3827],[-0.3827,-0.9239],[0.3827,-0.9239],[0.9239,-0.3827],[0.9239,0.3827]]},{"points":[[0,0],[-0.3827,0.9239],[0.3827,0.9239]],"edgeLabels":[null,"\\mathit{b}","\\mathit{r}"]},{"points":[[2.0,0.55],[1.6173,-0.3739],[2.3827,-0.3739]],"edgeLabels":["\\mathit{r}","\\mathit{b}",null]}],"segments":[{"from":[0,0],"to":[0,0.9239]},{"from":[2.0,0.55],"to":[2.0,-0.3739]},{"from":[0.35,0.8],"to":[1.62,0.5],"arrow":true},{"from":[0.62,-1.02],"to":[0.45,-0.86]}],"circles":[{"at":[0,0],"r":1,"label":{"text":"Circle","angle":62}},{"at":[0,0],"r":0.26,"from":67.5,"to":112.5},{"at":[2.0,0.55],"r":0.2,"from":247.5,"to":292.5}],"texts":[{"at":[0.072,0.43],"text":"θ","italic":true},{"at":[-0.13,0.66],"text":"h","italic":true},{"at":[1.9,0.08],"text":"θ","italic":true},{"at":[2.12,-0.17],"text":"h","italic":true},{"at":[0.65,-1.08],"text":"Inscribed polygon","anchor":"start"}]}
{{< /apfigure >}}

2. Using the expressions that you obtained in step 1, express the area of the isosceles triangle in terms of $\theta$ and $r$. (Substitute $(1/2)\sin\theta$ for $\sin(\theta/2)\cos(\theta/2)$ in your expression.)
3. If an $n$-sided regular polygon is inscribed in a circle of radius $r$, find a relationship between $\theta$ and $n$. Solve this for $n$. Keep in mind there are $2\pi$ radians in a circle. (Use radians, not degrees.)
4. Find an expression for the area of the $n$-sided polygon in terms of $r$ and $\theta$.
5. To find a formula for the area of the circle, find the limit of the expression in step 4 as $\theta$ goes to zero. (*Hint:* $\lim_{\theta\to0}\tfrac{(\sin\theta)}{\theta}=1$).

The technique of estimating areas of regions by using polygons is revisited in the chapter [Integration](/math/calculus-volume-1/05-integration/).

## Key concepts

- The limit laws allow us to evaluate limits of functions without having to go through step-by-step processes each time.
- For polynomials, and for rational functions at every $a$ in their domain, $\lim_{x\to a}f(x)=f(a).$
- You can evaluate the limit of a function by factoring and canceling, by multiplying by a conjugate, or by simplifying a complex fraction.
- The squeeze theorem allows you to find the limit of a function if the function is always greater than one function and less than another function with limits that are known.

*Source note:* the source states the rule for polynomials and rational functions without a condition; “at every $a$ in their domain” is added here, as the theorem in this section requires.

## Key equations

| | |
| :--- | :--- |
| **Basic Limit Results** | $\lim_{x\to a}x=a\qquad\lim_{x\to a}c=c$ |
| **Important Limits** | $\lim_{\theta\to0}\sin\theta=0\qquad\lim_{\theta\to0}\cos\theta=1\qquad\lim_{\theta\to0}\tfrac{\sin\theta}{\theta}=1\qquad\lim_{\theta\to0}\tfrac{1-\cos\theta}{\theta}=0$ |

## Key terms

- **constant multiple law for limits** — the limit law $\lim_{x\to a}cf(x)=c\cdot\lim_{x\to a}f(x)=cL$
- **difference law for limits** — the limit law $\lim_{x\to a}(f(x)-g(x))=\lim_{x\to a}f(x)-\lim_{x\to a}g(x)=L-M$
- **limit laws** — the individual properties of limits; for each of the individual laws, let $f(x)$ and $g(x)$ be defined for all $x\ne a$ over some open interval containing $a$; assume that $L$ and $M$ are real numbers so that $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M;$ let $c$ be a constant
- **power law for limits** — the limit law $\lim_{x\to a}(f(x))^n=\left(\lim_{x\to a}f(x)\right)^n=L^n$ for every positive integer $n$
- **product law for limits** — the limit law $\lim_{x\to a}(f(x)\cdot g(x))=\lim_{x\to a}f(x)\cdot\lim_{x\to a}g(x)=L\cdot M$
- **quotient law for limits** — the limit law $\lim_{x\to a}\tfrac{f(x)}{g(x)}=\tfrac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)}=\tfrac{L}{M}$ for $M\ne0$
- **root law for limits** — the limit law $\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]{\lim_{x\to a}f(x)}=\sqrt[n]{L}$ for all $L$ if $n$ is odd and for $L\ge0$ if $n$ is even and $f(x)\ge0$
- **squeeze theorem** — states that if $f(x)\le g(x)\le h(x)$ for all $x\ne a$ over an open interval containing $a$ and $\lim_{x\to a}f(x)=L=\lim_{x\to a}h(x)$ where $L$ is a real number, then $\lim_{x\to a}g(x)=L$
- **sum law for limits** — The limit law $\lim_{x\to a}(f(x)+g(x))=\lim_{x\to a}f(x)+\lim_{x\to a}g(x)=L+M$

*Source note:* the source’s glossary entry for the root law leaves out the condition $f(x)\ge0$ for even $n$; it is stated here, as the Limit Laws box above states it.

## Practice

### Recognize the basic limit laws

In the following exercises, use the limit laws to evaluate each limit. Justify each step by indicating the appropriate limit law(s).

{{< fillin
  question="Use the limit laws to evaluate $\lim_{x\to0}(4x^2-2x+3).$ Justify each step by indicating the appropriate limit law(s)."
  answer="3"
  answerForm="decimal"
  answerDisplay="Use constant multiple law and difference law: $\lim_{x\to0}(4x^2-2x+3)=4\lim_{x\to0}x^2-2\lim_{x\to0}x+\lim_{x\to0}3=3$"
  hint="Split the limit into one limit per term, take each constant factor outside its limit, and then apply the basic limit results."
>}}

{{< fillin
  question="Use the limit laws to evaluate $\lim_{x\to-2}\sqrt{x^2-6x+3}.$ Justify each step by indicating the appropriate limit law(s). Enter the exact value."
  answer="\sqrt{19}"
  answerForm="exact-radical"
  answerDisplay="$\lim_{x\to-2}\sqrt{x^2-6x+3}=\sqrt{19}$"
  hint="Work from the outside in: deal with the square root first, then evaluate the limit of the polynomial under it."
>}}

{{< multiplechoice
  question="In evaluating $\lim_{x\to-2}\sqrt{x^2-6x+3},$ which limit law justifies the step $\lim_{x\to-2}\sqrt{x^2-6x+3}=\sqrt{\lim_{x\to-2}(x^2-6x+3)}$?"
  answer="root law for limits"
  hint="Compare the step with each statement in the Limit Laws theorem, and ask which operation the limit has been moved through."
>}}
sum law for limits
difference law for limits
constant multiple law for limits
product law for limits
quotient law for limits
power law for limits
root law for limits
{{< /multiplechoice >}}

### Use the limit laws to evaluate the limit of a function

In the following exercises, assume that $\lim_{x\to6}f(x)=4,$ $\lim_{x\to6}g(x)=9,$ and $\lim_{x\to6}h(x)=6.$ Use these three facts and the limit laws to evaluate each limit.

{{< fillin
  question="Assume that $\lim_{x\to6}f(x)=4,$ $\lim_{x\to6}g(x)=9,$ and $\lim_{x\to6}h(x)=6.$ Use these three facts and the limit laws to evaluate $\lim_{x\to6}2f(x)g(x).$ Enter a number, $\infty$, or $-\infty$."
  answer="72"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to6}2f(x)g(x)=2\lim_{x\to6}f(x)\lim_{x\to6}g(x)=72$"
  hint="Use the constant multiple law and the product law, then substitute the given limits."
>}}

{{< fillin
  question="Assume that $\lim_{x\to6}f(x)=4,$ $\lim_{x\to6}g(x)=9,$ and $\lim_{x\to6}h(x)=6.$ Use these three facts and the limit laws to evaluate $\lim_{x\to6}\sqrt{g(x)-f(x)}.$ Enter the exact value. Enter a number, $\infty$, or $-\infty$."
  answer="\sqrt{5}"
  answerForm="exact-radical"
  answerDisplay="$\lim_{x\to6}\sqrt{g(x)-f(x)}=\sqrt{\lim_{x\to6}g(x)-\lim_{x\to6}f(x)}=\sqrt{5}$"
  hint="Apply the root law and then the difference law before substituting the given limits."
>}}

{{< fillin
  question="Assume that $\lim_{x\to6}f(x)=4,$ $\lim_{x\to6}g(x)=9,$ and $\lim_{x\to6}h(x)=6.$ Use these three facts and the limit laws to evaluate $\lim_{x\to6}[(x+1)\cdot f(x)].$ Enter a number, $\infty$, or $-\infty$."
  answer="28"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to6}[(x+1)f(x)]=\left(\lim_{x\to6}(x+1)\right)\left(\lim_{x\to6}f(x)\right)=28$"
  hint="Apply the product law, and find $\lim_{x\to6}(x+1)$ by direct substitution."
>}}

In the following exercises, use a calculator to draw the graph of each piecewise-defined function and study the graph to evaluate the given limits.

{{< fillin
  question="Use a calculator to draw the graph of ${f(x)=\begin{cases}x^2, & x\le3\\ x+4, & x>3\end{cases}}$ and study the graph to evaluate $\lim_{x\to3^-}f(x).$ Enter a number, $\infty$, or $-\infty$."
  answer="9"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to3^-}f(x)=9$"
  hint="For $x$ just less than $3,$ use the formula that applies there and substitute."
>}}

{{< fillin
  question="Use a calculator to draw the graph of ${f(x)=\begin{cases}x^2, & x\le3\\ x+4, & x>3\end{cases}}$ and study the graph to evaluate $\lim_{x\to3^+}f(x).$ Enter a number, $\infty$, or $-\infty$."
  answer="7"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to3^+}f(x)=7$"
  hint="For $x$ just greater than $3,$ use the formula that applies there and substitute."
>}}

{{< fillin
  question="Use a calculator to draw the graph of ${h(x)=\begin{cases}x^2-2x+1, & x<2\\ 3-x, & x\ge2\end{cases}}$ and study the graph to evaluate $\lim_{x\to2^-}h(x).$ Enter a number, $\infty$, or $-\infty$."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to2^-}h(x)=1$"
  hint="For $x$ just less than $2,$ use the formula that applies there and substitute."
>}}

{{< fillin
  question="Use a calculator to draw the graph of ${h(x)=\begin{cases}x^2-2x+1, & x<2\\ 3-x, & x\ge2\end{cases}}$ and study the graph to evaluate $\lim_{x\to2^+}h(x).$ Enter a number, $\infty$, or $-\infty$."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to2^+}h(x)=1$"
  hint="For $x$ just greater than $2,$ use the formula that applies there and substitute."
>}}

In the following exercises, use the following graphs and the limit laws to evaluate each limit.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = f(x) in two straight pieces. For x < −3 a line falls with slope −1 from (−12, 9) through (−9, 6), (−7, 4), and (−5, 2) to the point (−3, 0). For x > −3 a line rises with slope 1 from the point (−3, −2) through (0, 1) and (1, 2) to (9, 10).","xMin":-13,"xMax":11,"yMin":-11,"yMax":11,"unit":13,"grid":false,"tickLabels":true,"tickStep":2,"segments":[{"from":[-12,9],"to":[-3,0]},{"from":[-3,-2],"to":[9,10]}],"caption":"\\mathit{y} = \\mathit{f}(\\mathit{x})"}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = g(x) in two pieces. For x < −3 a straight line falls with slope −1 from (−15, 10) through (−9, 4), (−7, 2), and (−5, 0) to the point (−3, −2). For x > −3 the right half of a downward-opening parabola starts at its vertex (−3, 2), crosses the x-axis at −1, crosses the y-axis a little below −2, and falls steeply to about (1.9, −10).","xMin":-17,"xMax":5,"yMin":-11,"yMax":11,"unit":13,"grid":false,"tickLabels":true,"tickStep":2,"segments":[{"from":[-15,10],"to":[-3,-2]}],"quadratics":[{"a":-0.5,"b":-3,"c":-2.5,"from":-3,"to":1.9,"arrows":false}],"caption":"\\mathit{y} = \\mathit{g}(\\mathit{x})"}
{{< /apfigure >}}

{{< fillin
  question="Use the graphs of $y=f(x)$ and $y=g(x)$ above and the limit laws to evaluate $\lim_{x\to-3^-}(f(x)-3g(x)).$ Enter a number, $\infty$, or $-\infty$."
  answer="6"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to-3^-}(f(x)-3g(x))=\lim_{x\to-3^-}f(x)-3\lim_{x\to-3^-}g(x)=0+6=6$"
  hint="Apply the difference and constant multiple laws, then read each one-sided limit from the piece of each graph to the left of $x=-3.$"
>}}

{{< fillin
  question="Use the graphs of $y=f(x)$ and $y=g(x)$ above and the limit laws to evaluate $\lim_{x\to-5}\tfrac{2+g(x)}{f(x)}.$ Enter a number, $\infty$, or $-\infty$."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to-5}\tfrac{2+g(x)}{f(x)}=\tfrac{2+\lim_{x\to-5}g(x)}{\lim_{x\to-5}f(x)}=\tfrac{2+0}{2}=1$"
  hint="Apply the quotient law, checking that the limit of the denominator is not zero, then read the heights of both graphs at $x=-5.$"
>}}

{{< fillin
  question="Use the graphs of $y=f(x)$ and $y=g(x)$ above and the limit laws to evaluate $\lim_{x\to-9}[x\cdot f(x)+2\cdot g(x)].$ Enter a number, $\infty$, or $-\infty$."
  answer="-46"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to-9}(xf(x)+2g(x))=\left(\lim_{x\to-9}x\right)\left(\lim_{x\to-9}f(x)\right)+2\lim_{x\to-9}g(x)=(-9)(6)+2(4)=-46$"
  hint="Apply the sum, product, and constant multiple laws, then read the heights of both graphs at $x=-9.$"
>}}

In physics, the magnitude of an electric field generated by a point charge at a distance $r$ in vacuum is governed by Coulomb’s law: $E(r)=\tfrac{q}{4\pi\varepsilon_0r^2},$ where $E$ represents the magnitude of the electric field, $q$ is the charge of the particle, $r$ is the distance between the particle and where the strength of the field is measured, and $\tfrac{1}{4\pi\varepsilon_0}$ is Coulomb’s constant: $8.988\times10^9\,\text{N}\cdot\text{m}^2/\text{C}^2.$

{{< fillin
  question="For the electric field $E(r)$ given by Coulomb’s law above, given that the charge of the particle is $q=10^{-10},$ evaluate $\lim_{r\to0^+}E(r).$ Enter a number, $\infty$, or $-\infty$."
  answer="\infty"
  answerDisplay="$\lim_{r\to0^+}E(r)=\infty$"
  hint="Find what the numerator and the denominator each approach as $r\to0^+,$ and note the sign of the denominator."
>}}

{{< selfcheck question="For the electric field $E(r)$ given by Coulomb’s law above, what is the physical meaning of $\lim_{r\to0^+}E(r)$? Is it physically relevant? Why are you evaluating from the right?" hint="Think about what happens to the field strength as the distance to the charge shrinks, and about which values of $r$ make sense as distances." >}}
$\infty.$ The magnitude of the electric field as you approach the particle $q$ becomes infinite. It does not make physical sense to evaluate negative distance.
===CHECKS===
The magnitude of the electric field as you approach the particle becomes infinite
It does not make physical sense to evaluate negative distance
{{< /selfcheck >}}

### Evaluate the limit of a function by factoring

In the following exercises, use direct substitution to show that each limit leads to the indeterminate form $0/0.$ Then, evaluate the limit.

{{< fillin
  question="Use direct substitution to show that $\lim_{x\to4}\tfrac{x^2-16}{x-4}$ leads to the indeterminate form $0/0.$ Then, evaluate the limit. Enter a number, $\infty$, or $-\infty$."
  answer="8"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to4}\tfrac{x^2-16}{x-4}=\tfrac{16-16}{4-4}=\tfrac{0}{0};$ then, $\lim_{x\to4}\tfrac{x^2-16}{x-4}=\lim_{x\to4}\tfrac{(x+4)(x-4)}{x-4}=8$"
  hint="Factor the numerator and cancel the factor it shares with the denominator before you substitute."
>}}

{{< fillin
  question="Use direct substitution to show that $\lim_{x\to6}\tfrac{3x-18}{2x-12}$ leads to the indeterminate form $0/0.$ Then, evaluate the limit. Enter it as a fraction or a decimal. Enter a number, $\infty$, or $-\infty$."
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\lim_{x\to6}\tfrac{3x-18}{2x-12}=\tfrac{18-18}{12-12}=\tfrac{0}{0};$ then, $\lim_{x\to6}\tfrac{3x-18}{2x-12}=\lim_{x\to6}\tfrac{3(x-6)}{2(x-6)}=\tfrac{3}{2}$"
  hint="Factor the numerator and the denominator and cancel the factor they share."
>}}

In the following exercises, use direct substitution to obtain an undefined expression. Then, use the method of the example Evaluating a Limit of the Form $K/0,$ $K\ne0$ Using the Limit Laws to simplify the function to help determine the limit.

{{< fillin
  question="Use direct substitution to obtain an undefined expression for $\lim_{x\to-2^-}\tfrac{2x^2+7x-4}{x^2+x-2}.$ Then, use the method of the example Evaluating a Limit of the Form $K/0,$ $K\ne0$ Using the Limit Laws to simplify the function to help determine the limit. Enter a number, $\infty$, or $-\infty$."
  answer="-\infty"
  answerDisplay="$\lim_{x\to-2^-}\tfrac{2x^2+7x-4}{x^2+x-2}=-\infty$"
  hint="Factor the denominator, separate the factor that approaches $0,$ and find the sign of each piece for $x$ just less than $-2.$"
>}}

{{< fillin
  question="Use direct substitution to obtain an undefined expression for $\lim_{x\to1^-}\tfrac{2x^2+7x-4}{x^2+x-2}.$ Then, use the method of the example Evaluating a Limit of the Form $K/0,$ $K\ne0$ Using the Limit Laws to simplify the function to help determine the limit. Enter a number, $\infty$, or $-\infty$."
  answer="-\infty"
  answerDisplay="$\lim_{x\to1^-}\tfrac{2x^2+7x-4}{x^2+x-2}=-\infty$"
  hint="Factor the denominator, separate the factor that approaches $0,$ and find the sign of each piece for $x$ just less than $1.$"
>}}

### Use the limit laws to evaluate the limit of a polynomial or rational function

In the following exercises, use direct substitution to evaluate each limit.

{{< fillin
  question="Use direct substitution to evaluate $\lim_{x\to7}x^2.$"
  answer="49"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to7}x^2=49$"
  hint="The function is a polynomial, so substitute $x=7.$"
>}}

{{< fillin
  question="Use direct substitution to evaluate $\lim_{x\to1}\tfrac{2-7x}{x+6}.$ Enter the exact value."
  answer="-\frac{5}{7}"
  answerForm="lowest-terms"
  answerDisplay="$\lim_{x\to1}\tfrac{2-7x}{x+6}=-\tfrac{5}{7}$"
  hint="Check that the denominator is not zero at $x=1,$ then substitute."
>}}

### Evaluate the limit of a function by factoring or by using conjugates

In the following exercises, use direct substitution to show that each limit leads to the indeterminate form $0/0.$ Then, evaluate the limit.

{{< fillin
  question="Use direct substitution to show that $\lim_{t\to9}\tfrac{t-9}{\sqrt{t}-3}$ leads to the indeterminate form $0/0.$ Then, evaluate the limit."
  answer="6"
  answerForm="decimal"
  answerDisplay="$\lim_{t\to9}\tfrac{t-9}{\sqrt{t}-3}=\tfrac{9-9}{3-3}=\tfrac{0}{0};$ then, $\lim_{t\to9}\tfrac{t-9}{\sqrt{t}-3}=\lim_{t\to9}\tfrac{t-9}{\sqrt{t}-3}\tfrac{\sqrt{t}+3}{\sqrt{t}+3}=\lim_{t\to9}(\sqrt{t}+3)=6$"
  hint="Multiply the numerator and the denominator by the conjugate of the denominator, then cancel."
>}}

{{< fillin
  question="Use direct substitution to show that $\lim_{\theta\to\pi}\tfrac{\sin\theta}{\tan\theta}$ leads to the indeterminate form $0/0.$ Then, evaluate the limit."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\lim_{\theta\to\pi}\tfrac{\sin\theta}{\tan\theta}=\tfrac{\sin\pi}{\tan\pi}=\tfrac{0}{0};$ then, $\lim_{\theta\to\pi}\tfrac{\sin\theta}{\tan\theta}=\lim_{\theta\to\pi}\tfrac{\sin\theta}{\tfrac{\sin\theta}{\cos\theta}}=\lim_{\theta\to\pi}\cos\theta=-1$"
  hint="Write $\tan\theta$ as a quotient of sine and cosine, and simplify the complex fraction before substituting."
>}}

{{< fillin
  question="Use direct substitution to show that $\lim_{x\to1/2}\tfrac{2x^2+3x-2}{2x-1}$ leads to the indeterminate form $0/0.$ Then, evaluate the limit. Enter it as a fraction or a decimal."
  answer="\frac{5}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\lim_{x\to1/2}\tfrac{2x^2+3x-2}{2x-1}=\tfrac{\tfrac{1}{2}+\tfrac{3}{2}-2}{1-1}=\tfrac{0}{0};$ then, $\lim_{x\to1/2}\tfrac{2x^2+3x-2}{2x-1}=\lim_{x\to1/2}\tfrac{(2x-1)(x+2)}{2x-1}=\tfrac{5}{2}$"
  hint="Factor the numerator and cancel the factor it shares with the denominator before you substitute."
>}}

### Evaluate the limit of a function by using the squeeze theorem

For the following problems, evaluate the limit using the squeeze theorem. Use a calculator to graph the functions $f(x),$ $g(x),$ and $h(x)$ when possible.

{{< fillin
  question="Use the squeeze theorem to evaluate $\lim_{\theta\to0}\theta^2\cos\left(\tfrac{1}{\theta}\right).$"
  answer="0"
  answerForm="decimal"
  answerDisplay="The limit is zero: $\lim_{\theta\to0}\theta^2\cos\left(\tfrac{1}{\theta}\right)=0$"
  hint="Bound $\cos\left(\tfrac{1}{\theta}\right)$ between $-1$ and $1,$ multiply through by $\theta^2,$ and find the limits of the two bounding functions."
>}}

{{< fillin
  question="Suppose that $4-3x^2\le u(x)\le4+2x^2$ for all $x\ne0$ in an open interval containing $0.$ Use the squeeze theorem to evaluate $\lim_{x\to0}u(x).$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}u(x)=4$"
  hint="Use the squeeze theorem: find the limit of each bounding function as $x\to0.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 2.3: The Limit Laws](https://openstax.org/books/calculus-volume-1/pages/2-3-the-limit-laws) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window: the three curves of the squeeze-theorem figure are fitted to polynomials read off the source art, the curve $x\cos x$ is drawn from its equation on the source’s window $[-2.7,2.7],$ with its tick labels at the integers, where the source art’s evenly spaced ticks carry “1” and “2” at about $0.69$ and $2.07$ units, and tick labels are added where the source draws unlabeled ticks (the graphs of $g(x)=x+1$ and $f(x)=\tfrac{x^2-1}{x-1},$ set as two panels, the graph of $\sqrt{x-3},$ and the graph of the piecewise function). The figures are drawn in one color, so the sentence that names the sine segment as the one “shown in blue” names it by its label. Cross-references to numbered figures, examples, and theorems are reworded to point to them in place; in the paragraph before the sine-and-tangent figure, the reference that the source points at that figure itself is pointed at the sine figure before it. Equation numbers are dropped. The Student Project is transcribed in place; its polygon is drawn as a regular octagon and its curved arrow as a straight one. In the quotient-law step of the example Using Limit Laws Repeatedly, a period printed before $(2)^3+4\ne0$ is dropped; in the Student Project a semicolon printed inside Archimedes’ dates (“287−212; BCE”) is removed and the minus sign between them is set as a dash. The reasons beside the steps of the two examples on applying the limit laws are shortened. “Evaluate the” before the limit in the example on a rational function reads “Evaluate,” and a semicolon before “and the denominator approaches 0” is a comma. In Key concepts the rule for rational functions, and in Key terms the root law, carry the condition that the section states for each. The pointer to the later chapter on areas gives this site’s name for it. Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice: an exercise that asks for the limit laws that justify each step is graded on its value, and one step whose printed solution names a single law is asked as a choice among the laws of the Limit Laws theorem; each lettered part of a piecewise exercise is its own item; and the Coulomb’s-law exercise asks for the limit of part b as a fill-in and for its physical meaning as a self-check, carrying the charge $q=10^{-10}$ from its graphing part a, which is not asked. The answer graphs printed with the checkpoint on the piecewise function and with the piecewise exercises are not shown. The objective on the squeeze theorem, whose exercises carry one printed answer once the Coulomb’s-law exercise is placed under the limit-laws objective, takes one further item written by applying the theorem to bounds of its own. In each practice group that holds a limit equal to $\infty$ or $-\infty$, every limit fill-in ends with “Enter a number, ∞, or −∞”. The exercise on $\sqrt[3]{f(x)-g(x)}$ at $x=1$ is not asked: its printed answer and the source’s description of the graph of $g$ give $g(1)=-5,$ while the drawn curve passes near $-6.$ The printed solution of the exercise on $\tfrac{t-9}{\sqrt{t}-3}$ writes $x\to9$ in its first limit; the answer shown here writes $t\to9.$</small>
