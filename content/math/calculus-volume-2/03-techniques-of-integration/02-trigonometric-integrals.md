---
title: Trigonometric Integrals
description: >-
  Integrals of products and powers of sine and cosine and of tangent and
  secant, by identities and substitution, and the reduction formulas for
  powers of secant and tangent — adapted from OpenStax Calculus Volume 2,
  Section 3.2.
source_section: "3.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Solve integration problems involving products and powers of $\sin x$ and $\cos x.$
- Solve integration problems involving products and powers of $\tan x$ and $\sec x.$
- Use reduction formulas to solve trigonometric integrals.
{{< /callout >}}

In this section we look at how to integrate a variety of products of trigonometric functions. These integrals are called **trigonometric integrals**. They are an important part of the integration technique called *trigonometric substitution*, which is featured in Trigonometric Substitution. This technique allows us to convert algebraic expressions that we may not be able to integrate into expressions involving trigonometric functions, which we may be able to integrate using the techniques described in this section. In addition, these types of integrals appear frequently when we study polar, cylindrical, and spherical coordinate systems later. Let’s begin our study with products of $\sin x$ and $\cos x.$

## Integrating Products and Powers of $\sin x$ and $\cos x$

A key idea behind the strategy used to integrate combinations of products and powers of $\sin x$ and $\cos x$ involves rewriting these expressions as sums and differences of integrals of the form $\int\sin^jx\cos x\,dx$ or $\int\cos^jx\sin x\,dx.$ After rewriting these integrals, we evaluate them using *u*-substitution. Before describing the general process in detail, let’s take a look at the following examples.

### Example: Integrating $\int\cos^jx\sin x\,dx$

Evaluate $\int\cos^3x\sin x\,dx.$

**Solution**

Use $u$-substitution and let $u=\cos x.$ In this case, $du=-\sin x\,dx.$ Thus,

$$
\begin{aligned}\int\cos^3x\sin x\,dx&=-\int u^3\,du\\[4pt]&=-\tfrac{1}{4}u^4+C\\[4pt]&=-\tfrac{1}{4}\cos^4x+C.\end{aligned}
$$

{{< fillin
  question="Evaluate $\int\sin^4x\cos x\,dx.$"
  answer="\frac{1}{5}\sin^{5}x+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{5}\sin^5x+C$"
  hint="Let $u=\sin x.$"
>}}

### Example: A Preliminary Example: Integrating $\int\cos^jx\sin^kx\,dx$ Where $k$ is Odd

Evaluate $\int\cos^2x\sin^3x\,dx.$

**Solution**

To convert this integral to integrals of the form $\int\cos^jx\sin x\,dx,$ rewrite $\sin^3x=\sin^2x\sin x$ and make the substitution $\sin^2x=1-\cos^2x.$ Thus,

$$
\begin{aligned}\int\cos^2x\sin^3x\,dx&=\int\cos^2x\left(1-\cos^2x\right)\sin x\,dx&&\begin{matrix*}[l]\text{Let }u=\cos x;\\\text{then }du=-\sin x\,dx.\end{matrix*}\\[4pt]&=-\int u^2\left(1-u^2\right)du\\[4pt]&=\int\left(u^4-u^2\right)du\\[4pt]&=\tfrac{1}{5}u^5-\tfrac{1}{3}u^3+C\\[4pt]&=\tfrac{1}{5}\cos^5x-\tfrac{1}{3}\cos^3x+C.\end{aligned}
$$

{{< fillin
  question="Evaluate $\int\cos^3x\sin^2x\,dx.$"
  answer="\frac{1}{3}\sin^{3}x-\frac{1}{5}\sin^{5}x+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{3}\sin^3x-\tfrac{1}{5}\sin^5x+C$"
  hint="Write $\cos^3x=\cos^2x\cos x=\left(1-\sin^2x\right)\cos x$ and let $u=\sin x.$"
>}}

In the next example, we see the strategy that must be applied when there are only even powers of $\sin x$ and $\cos x.$ For integrals of this type, the identities

$$\sin^2x=\tfrac{1}{2}-\tfrac{1}{2}\cos(2x)=\tfrac{1-\cos(2x)}{2}$$

and

$$\cos^2x=\tfrac{1}{2}+\tfrac{1}{2}\cos(2x)=\tfrac{1+\cos(2x)}{2}$$

are invaluable. These identities are sometimes known as *power-reducing identities* and they may be derived from the double-angle identity $\cos(2x)=\cos^2x-\sin^2x$ and the Pythagorean identity $\cos^2x+\sin^2x=1.$

### Example: Integrating an Even Power of $\sin x$

Evaluate $\int\sin^2x\,dx.$

**Solution**

To evaluate this integral, let’s use the trigonometric identity $\sin^2x=\tfrac{1}{2}-\tfrac{1}{2}\cos(2x).$ Thus,

$$
\begin{aligned}\int\sin^2x\,dx&=\int\left(\tfrac{1}{2}-\tfrac{1}{2}\cos(2x)\right)dx\\[4pt]&=\tfrac{1}{2}x-\tfrac{1}{4}\sin(2x)+C.\end{aligned}
$$

{{< fillin
  question="Evaluate $\int\cos^2x\,dx.$"
  answer="\frac{1}{2}x+\frac{1}{4}\sin(2x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}x+\tfrac{1}{4}\sin(2x)+C$"
  hint="$\cos^2x=\tfrac{1}{2}+\tfrac{1}{2}\cos(2x)$"
>}}

The general process for integrating products of powers of $\sin x$ and $\cos x$ is summarized in the following set of guidelines.

{{< callout type="info" >}}
**Problem-Solving Strategy: Integrating Products and Powers of $\sin x$ and $\cos x$**

To integrate $\int\cos^jx\sin^kx\,dx$ use the following strategies:

1. If $k$ is odd, rewrite $\sin^kx=\sin^{k-1}x\sin x$ and use the identity $\sin^2x=1-\cos^2x$ to rewrite $\sin^{k-1}x$ in terms of $\cos x.$ Integrate using the substitution $u=\cos x.$ This substitution makes $du=-\sin x\,dx.$
2. If $j$ is odd, rewrite $\cos^jx=\cos^{j-1}x\cos x$ and use the identity $\cos^2x=1-\sin^2x$ to rewrite $\cos^{j-1}x$ in terms of $\sin x.$ Integrate using the substitution $u=\sin x.$ This substitution makes $du=\cos x\,dx.$ (*Note*: If both $j$ and $k$ are odd, either strategy 1 or strategy 2 may be used.)
3. If both $j$ and $k$ are even, use $\sin^2x=(1/2)-(1/2)\cos(2x)$ and $\cos^2x=(1/2)+(1/2)\cos(2x).$ After applying these formulas, simplify and reapply strategies 1 through 3 as appropriate.
{{< /callout >}}

### Example: Integrating $\int\cos^jx\sin^kx\,dx$ where $k$ is Odd

Evaluate $\int\cos^8x\sin^5x\,dx.$

**Solution**

Since the power on $\sin x$ is odd, use strategy 1. Thus,

$$
\begin{aligned}\int\cos^8x\sin^5x\,dx&=\int\cos^8x\sin^4x\sin x\,dx&&\text{Break off }\sin x.\\[4pt]&=\int\cos^8x\left(\sin^2x\right)^2\sin x\,dx&&\text{Rewrite }\sin^4x.\\[4pt]&=\int\cos^8x\left(1-\cos^2x\right)^2\sin x\,dx&&\begin{matrix*}[l]\text{Substitute}\\\sin^2x=1-\cos^2x.\end{matrix*}\\[4pt]&=\int u^8\left(1-u^2\right)^2(-du)&&\begin{matrix*}[l]\text{Let }u=\cos x\\\text{and }du=-\sin x\,dx.\end{matrix*}\\[4pt]&=\int\left(-u^8+2u^{10}-u^{12}\right)du&&\text{Expand.}\\[4pt]&=-\tfrac{1}{9}u^9+\tfrac{2}{11}u^{11}-\tfrac{1}{13}u^{13}+C&&\text{Evaluate the integral.}\\[4pt]&=-\tfrac{1}{9}\cos^9x+\tfrac{2}{11}\cos^{11}x-\tfrac{1}{13}\cos^{13}x+C.&&\text{Substitute }u=\cos x.\end{aligned}
$$

### Example: Integrating $\int\cos^jx\sin^kx\,dx$ where $k$ and $j$ are Even

Evaluate $\int\sin^4x\,dx.$

**Solution**

Since the power on $\sin x$ is even $(k=4)$ and the power on $\cos x$ is even $(j=0),$ we must use strategy 3. Thus,

$$
\begin{aligned}\int\sin^4x\,dx&=\int\left(\sin^2x\right)^2dx&&\text{Rewrite }\sin^4x=\left(\sin^2x\right)^2.\\[4pt]&=\int\left(\tfrac{1}{2}-\tfrac{1}{2}\cos(2x)\right)^2dx&&\begin{matrix*}[l]\text{Substitute}\\\sin^2x=\tfrac{1}{2}-\tfrac{1}{2}\cos(2x).\end{matrix*}\\[4pt]&=\int\left(\tfrac{1}{4}-\tfrac{1}{2}\cos(2x)+\tfrac{1}{4}\cos^2(2x)\right)dx.&&\text{Expand the square.}\end{aligned}
$$

Since $\cos^2(2x)$ has an even power, substitute $\cos^2(2x)=\tfrac{1}{2}+\tfrac{1}{2}\cos(4x)$:

$$
\begin{aligned}&=\int\left(\tfrac{1}{4}-\tfrac{1}{2}\cos(2x)+\tfrac{1}{4}\left(\tfrac{1}{2}+\tfrac{1}{2}\cos(4x)\right)\right)dx\\[4pt]&=\int\left(\tfrac{3}{8}-\tfrac{1}{2}\cos(2x)+\tfrac{1}{8}\cos(4x)\right)dx&&\text{Simplify.}\\[4pt]&=\tfrac{3}{8}x-\tfrac{1}{4}\sin(2x)+\tfrac{1}{32}\sin(4x)+C.&&\text{Evaluate the integral.}\end{aligned}
$$

{{< fillin
  question="Evaluate $\int\cos^3x\,dx.$"
  answer="\sin x-\frac{1}{3}\sin^{3}x+C"
  answerForm="plus-constant"
  answerDisplay="$\sin x-\tfrac{1}{3}\sin^3x+C$"
  hint="Use strategy 2. Write $\cos^3x=\cos^2x\cos x$ and substitute $\cos^2x=1-\sin^2x.$"
>}}

{{< fillin
  question="Evaluate $\int\cos^2(3x)\,dx.$"
  answer="\frac{1}{2}x+\frac{1}{12}\sin(6x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}x+\tfrac{1}{12}\sin(6x)+C$"
  hint="Use strategy 3. Substitute $\cos^2(3x)=\tfrac{1}{2}+\tfrac{1}{2}\cos(6x).$"
>}}

In some areas of physics, such as quantum mechanics, signal processing, and the computation of Fourier series, it is often necessary to integrate products that include $\sin(ax),$ $\sin(bx),$ $\cos(ax),$ and $\cos(bx).$ These integrals are evaluated by applying trigonometric identities, as outlined in the following rule.

{{< callout type="info" >}}
**Rule: Integrating Products of Sines and Cosines of Different Angles**

To integrate products involving $\sin(ax),$ $\sin(bx),$ $\cos(ax),$ and $\cos(bx),$ use the substitutions

$$\sin(ax)\sin(bx)=\tfrac{1}{2}\cos((a-b)x)-\tfrac{1}{2}\cos((a+b)x)$$

$$\sin(ax)\cos(bx)=\tfrac{1}{2}\sin((a-b)x)+\tfrac{1}{2}\sin((a+b)x)$$

$$\cos(ax)\cos(bx)=\tfrac{1}{2}\cos((a-b)x)+\tfrac{1}{2}\cos((a+b)x)$$
{{< /callout >}}

These formulas may be derived from the sum-of-angle formulas for sine and cosine.

### Example: Evaluating $\int\sin(ax)\cos(bx)\,dx$

Evaluate $\int\sin(5x)\cos(3x)\,dx.$

**Solution**

Apply the identity $\sin(5x)\cos(3x)=\tfrac{1}{2}\sin(2x)+\tfrac{1}{2}\sin(8x).$ Thus,

$$
\begin{aligned}\int\sin(5x)\cos(3x)\,dx&=\int\tfrac{1}{2}\sin(2x)\,dx+\int\tfrac{1}{2}\sin(8x)\,dx\\[4pt]&=-\tfrac{1}{4}\cos(2x)-\tfrac{1}{16}\cos(8x)+C.\end{aligned}
$$

{{< fillin
  question="Evaluate $\int\cos(6x)\cos(5x)\,dx.$"
  answer="\frac{1}{2}\sin x+\frac{1}{22}\sin(11x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\sin x+\tfrac{1}{22}\sin(11x)+C$"
  hint="Substitute $\cos(6x)\cos(5x)=\tfrac{1}{2}\cos x+\tfrac{1}{2}\cos(11x).$"
>}}

## Integrating Products and Powers of $\tan x$ and $\sec x$

Before discussing the integration of products and powers of $\tan x$ and $\sec x,$ it is useful to recall the integrals involving $\tan x$ and $\sec x$ we have already learned:

1. $\int\sec^2x\,dx=\tan x+C$
2. $\int\sec x\tan x\,dx=\sec x+C$
3. $\int\tan x\,dx=\ln|\sec x|+C$
4. $\int\sec x\,dx=\ln|\sec x+\tan x|+C.$

For most integrals of products and powers of $\tan x$ and $\sec x,$ we rewrite the expression we wish to integrate as the sum or difference of integrals of the form $\int\tan^jx\sec^2x\,dx$ or $\int\sec^jx\tan x\,dx.$ As we see in the following example, we can evaluate these new integrals by using *u*-substitution.

### Example: Evaluating $\int\sec^jx\tan x\,dx$

Evaluate $\int\sec^5x\tan x\,dx.$

**Solution**

Start by rewriting $\sec^5x\tan x$ as $\sec^4x\sec x\tan x.$

$$
\begin{aligned}\int\sec^5x\tan x\,dx&=\int\sec^4x\sec x\tan x\,dx&&\begin{matrix*}[l]\text{Let }u=\sec x;\\\text{then, }du=\sec x\tan x\,dx.\end{matrix*}\\[4pt]&=\int u^4\,du&&\text{Evaluate the integral.}\\[4pt]&=\tfrac{1}{5}u^5+C&&\text{Substitute }\sec x=u.\\[4pt]&=\tfrac{1}{5}\sec^5x+C\end{aligned}
$$

You can read some interesting information at this [website](http://www.openstax.org/l/20_intseccube) to learn about a common integral involving the secant.

{{< fillin
  question="Evaluate $\int\tan^5x\sec^2x\,dx.$"
  answer="\frac{1}{6}\tan^{6}x+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{6}\tan^6x+C$"
  hint="Let $u=\tan x$ and $du=\sec^2x\,dx.$"
>}}

We now take a look at the various strategies for integrating products and powers of $\sec x$ and $\tan x.$

{{< callout type="info" >}}
**Problem-Solving Strategy: Integrating $\int\tan^kx\sec^jx\,dx$**

To integrate $\int\tan^kx\sec^jx\,dx,$ use the following strategies:

1. If $j$ is even and $j\ge2,$ rewrite $\sec^jx=\sec^{j-2}x\sec^2x$ and use $\sec^2x=\tan^2x+1$ to rewrite $\sec^{j-2}x$ in terms of $\tan x.$ Let $u=\tan x$ and $du=\sec^2x\,dx.$
2. If $k$ is odd and $j\ge1,$ rewrite $\tan^kx\sec^jx=\tan^{k-1}x\sec^{j-1}x\sec x\tan x$ and use $\tan^2x=\sec^2x-1$ to rewrite $\tan^{k-1}x$ in terms of $\sec x.$ Let $u=\sec x$ and $du=\sec x\tan x\,dx.$ (*Note*: If $j$ is even and $k$ is odd, then either strategy 1 or strategy 2 may be used.)
3. If $k$ is odd where $k\ge3$ and $j=0,$ rewrite $\tan^kx=\tan^{k-2}x\tan^2x=\tan^{k-2}x\left(\sec^2x-1\right)=\tan^{k-2}x\sec^2x-\tan^{k-2}x.$ It may be necessary to repeat this process on the $\tan^{k-2}x$ term.
4. If $k$ is even and $j$ is odd, then use $\tan^2x=\sec^2x-1$ to express $\tan^kx$ in terms of $\sec x.$ Use integration by parts to integrate odd powers of $\sec x.$
{{< /callout >}}

### Example: Integrating $\int\tan^kx\sec^jx\,dx$ when $j$ is Even

Evaluate $\int\tan^6x\sec^4x\,dx.$

**Solution**

Since the power on $\sec x$ is even, rewrite $\sec^4x=\sec^2x\sec^2x$ and use $\sec^2x=\tan^2x+1$ to rewrite the first $\sec^2x$ in terms of $\tan x.$ Thus,

$$
\begin{aligned}\int\tan^6x\sec^4x\,dx&=\int\tan^6x\left(\tan^2x+1\right)\sec^2x\,dx&&\begin{matrix*}[l]\text{Let }u=\tan x\\\text{and }du=\sec^2x\,dx.\end{matrix*}\\[4pt]&=\int u^6\left(u^2+1\right)du&&\text{Expand.}\\[4pt]&=\int\left(u^8+u^6\right)du&&\text{Evaluate the integral.}\\[4pt]&=\tfrac{1}{9}u^9+\tfrac{1}{7}u^7+C&&\text{Substitute }\tan x=u.\\[4pt]&=\tfrac{1}{9}\tan^9x+\tfrac{1}{7}\tan^7x+C.\end{aligned}
$$

### Example: Integrating $\int\tan^kx\sec^jx\,dx$ when $k$ is Odd

Evaluate $\int\tan^5x\sec^3x\,dx.$

**Solution**

Since the power on $\tan x$ is odd, begin by rewriting $\tan^5x\sec^3x=\tan^4x\sec^2x\sec x\tan x.$ Thus,

$$
\begin{aligned}\tan^5x\sec^3x&=\tan^4x\sec^2x\sec x\tan x.&&\begin{matrix*}[l]\text{Write}\\\tan^4x=\left(\tan^2x\right)^2.\end{matrix*}\\[4pt]\int\tan^5x\sec^3x\,dx&=\int\left(\tan^2x\right)^2\sec^2x\sec x\tan x\,dx&&\text{Use }\tan^2x=\sec^2x-1.\\[4pt]&=\int\left(\sec^2x-1\right)^2\sec^2x\sec x\tan x\,dx&&\begin{matrix*}[l]\text{Let }u=\sec x\\\text{and }du=\sec x\tan x\,dx.\end{matrix*}\\[4pt]&=\int\left(u^2-1\right)^2u^2\,du&&\text{Expand.}\\[4pt]&=\int\left(u^6-2u^4+u^2\right)du&&\text{Integrate.}\\[4pt]&=\tfrac{1}{7}u^7-\tfrac{2}{5}u^5+\tfrac{1}{3}u^3+C&&\text{Substitute }\sec x=u.\\[4pt]&=\tfrac{1}{7}\sec^7x-\tfrac{2}{5}\sec^5x+\tfrac{1}{3}\sec^3x+C.\end{aligned}
$$

### Example: Integrating $\int\tan^kx\,dx$ where $k$ is Odd and $k\ge3$

Evaluate $\int\tan^3x\,dx.$

**Solution**

Begin by rewriting $\tan^3x=\tan x\tan^2x=\tan x\left(\sec^2x-1\right)=\tan x\sec^2x-\tan x.$ Thus,

$$
\begin{aligned}\int\tan^3x\,dx&=\int\left(\tan x\sec^2x-\tan x\right)dx\\[4pt]&=\int\tan x\sec^2x\,dx-\int\tan x\,dx\\[4pt]&=\tfrac{1}{2}\tan^2x-\ln|\sec x|+C.\end{aligned}
$$

For the first integral, use the substitution $u=\tan x.$ For the second integral, use the formula.

### Example: Integrating $\int\sec^3x\,dx$

Integrate $\int\sec^3x\,dx.$

**Solution**

This integral requires integration by parts. To begin, let $u=\sec x$ and $dv=\sec^2x\,dx.$ These choices make $du=\sec x\tan x\,dx$ and $v=\tan x.$ Thus,

$$
\begin{aligned}\int\sec^3x\,dx&=\sec x\tan x-\int\tan x\sec x\tan x\,dx\\[4pt]&=\sec x\tan x-\int\tan^2x\sec x\,dx&&\text{Simplify.}\\[4pt]&=\sec x\tan x-\int\left(\sec^2x-1\right)\sec x\,dx&&\begin{matrix*}[l]\text{Substitute}\\\tan^2x=\sec^2x-1.\end{matrix*}\\[4pt]&=\sec x\tan x+\int\sec x\,dx-\int\sec^3x\,dx&&\text{Rewrite.}\\[4pt]&=\sec x\tan x+\ln|\sec x+\tan x|-\int\sec^3x\,dx.&&\text{Evaluate }\int\sec x\,dx.\end{aligned}
$$

We now have

$$\int\sec^3x\,dx=\sec x\tan x+\ln|\sec x+\tan x|-\int\sec^3x\,dx.$$

Since the integral $\int\sec^3x\,dx$ has reappeared on the right-hand side, we can solve for $\int\sec^3x\,dx$ by adding it to both sides. In doing so, we obtain

$$2\int\sec^3x\,dx=\sec x\tan x+\ln|\sec x+\tan x|.$$

Dividing by 2, we arrive at

$$\int\sec^3x\,dx=\tfrac{1}{2}\sec x\tan x+\tfrac{1}{2}\ln|\sec x+\tan x|+C.$$

*Source note:* in the choices for the integration by parts, the source writes $du$ without its $dx;$ it is supplied here.

{{< fillin
  question="Evaluate $\int\tan^3x\sec^7x\,dx.$"
  answer="\frac{1}{9}\sec^{9}x-\frac{1}{7}\sec^{7}x+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{9}\sec^9x-\tfrac{1}{7}\sec^7x+C$"
  hint="The power on $\tan x$ is odd: set aside a factor of $\sec x\tan x$ and write what is left in terms of $\sec x.$"
>}}

## Reduction Formulas

Evaluating $\int\sec^nx\,dx$ for values of $n$ where $n$ is odd requires integration by parts. In addition, we must also know the value of $\int\sec^{n-2}x\,dx$ to evaluate $\int\sec^nx\,dx.$ The evaluation of $\int\tan^nx\,dx$ also requires being able to integrate $\int\tan^{n-2}x\,dx.$ To make the process easier, we can derive and apply the following **power reduction formulas**. These rules allow us to replace the integral of a power of $\sec x$ or $\tan x$ with the integral of a lower power of $\sec x$ or $\tan x.$

{{< callout type="info" >}}
**Rule: Reduction Formulas for $\int\sec^nx\,dx$ and $\int\tan^nx\,dx$**

$$\int\sec^nx\,dx=\tfrac{1}{n-1}\sec^{n-2}x\tan x+\tfrac{n-2}{n-1}\int\sec^{n-2}x\,dx,\quad n\ne1$$

$$\int\tan^nx\,dx=\tfrac{1}{n-1}\tan^{n-1}x-\int\tan^{n-2}x\,dx,\quad n\ne1$$

The first power reduction rule may be verified by applying integration by parts. The second may be verified by following the strategy outlined for integrating odd powers of $\tan x.$
{{< /callout >}}

*Source note:* both formulas divide by $n-1,$ so neither holds at $n=1.$ The source states this only in its list of key equations, and there only for the secant; the condition is written with both formulas here and in the key equations.

### Example: Revisiting $\int\sec^3x\,dx$

Apply a reduction formula to evaluate $\int\sec^3x\,dx.$

**Solution**

By applying the first reduction formula, we obtain

$$
\begin{aligned}\int\sec^3x\,dx&=\tfrac{1}{2}\sec x\tan x+\tfrac{1}{2}\int\sec x\,dx\\[4pt]&=\tfrac{1}{2}\sec x\tan x+\tfrac{1}{2}\ln|\sec x+\tan x|+C.\end{aligned}
$$

### Example: Using a Reduction Formula

Evaluate $\int\tan^4x\,dx.$

**Solution**

Applying the reduction formula for $\int\tan^4x\,dx$ we have

$$
\begin{aligned}\int\tan^4x\,dx&=\tfrac{1}{3}\tan^3x-\int\tan^2x\,dx\\[4pt]&=\tfrac{1}{3}\tan^3x-\left(\tan x-\int\tan^0x\,dx\right)&&\begin{matrix*}[l]\text{Apply the reduction}\\\text{formula to }\int\tan^2x\,dx.\end{matrix*}\\[4pt]&=\tfrac{1}{3}\tan^3x-\tan x+\int1\,dx&&\text{Simplify.}\\[4pt]&=\tfrac{1}{3}\tan^3x-\tan x+x+C.&&\text{Evaluate }\int1\,dx.\end{aligned}
$$

{{< multiplechoice
  question="Apply the reduction formula to $\int\sec^5x\,dx.$"
  answer="$\tfrac{1}{4}\sec^3x\tan x+\tfrac{3}{4}\int\sec^3x\,dx$"
  hint="Use the first reduction formula and let $n=5.$"
>}}
$\tfrac{1}{5}\sec^3x\tan x+\tfrac{4}{5}\int\sec^3x\,dx$
$\tfrac{1}{4}\sec^3x\tan x+\tfrac{3}{4}\int\sec^4x\,dx$
$\tfrac{1}{4}\sec^3x\tan x+\tfrac{3}{4}\int\sec^3x\,dx$
$\tfrac{1}{5}\sec^3x\tan x+\tfrac{4}{5}\int\sec^4x\,dx$
{{< /multiplechoice >}}

*Source note:* the source’s answer leaves out the $dx$ of the integral that remains; the choices here write it.

## Key concepts

- Integrals of trigonometric functions can be evaluated by the use of various strategies. These strategies include
  1. Applying trigonometric identities to rewrite the integral so that it may be evaluated by *u*-substitution
  2. Using integration by parts
  3. Applying trigonometric identities to rewrite products of sines and cosines with different arguments as the sum of individual sine and cosine functions
  4. Applying reduction formulas

## Key equations

To integrate products involving $\sin(ax),$ $\sin(bx),$ $\cos(ax),$ and $\cos(bx),$ use the substitutions.

| | |
| :--- | :--- |
| **Sine Products** | $\sin(ax)\sin(bx)=\tfrac{1}{2}\cos((a-b)x)-\tfrac{1}{2}\cos((a+b)x)$ |
| **Sine and Cosine Products** | $\sin(ax)\cos(bx)=\tfrac{1}{2}\sin((a-b)x)+\tfrac{1}{2}\sin((a+b)x)$ |
| **Cosine Products** | $\cos(ax)\cos(bx)=\tfrac{1}{2}\cos((a-b)x)+\tfrac{1}{2}\cos((a+b)x)$ |
| **Power Reduction Formula** | $\int\sec^nx\,dx=\tfrac{\sec^{n-2}x\tan x}{n-1}+\tfrac{n-2}{n-1}\int\sec^{n-2}x\,dx;\ n\ne1$ |
| **Power Reduction Formula** | $\int\tan^nx\,dx=\tfrac{1}{n-1}\tan^{n-1}x-\int\tan^{n-2}x\,dx;\ n\ne1$ |

## Key terms

- **power reduction formula** — a rule that allows an integral of a power of a trigonometric function to be exchanged for an integral involving a lower power
- **trigonometric integral** — an integral involving powers and products of trigonometric functions

## Practice

### Solve integration problems involving products and powers of $\sin x$ and $\cos x$

{{< multiplechoice
  question="Fill in the blank to make a true statement. $\sin^2x+$ ________ $=1$"
  answer="$\cos^2x$"
  hint="Recall the Pythagorean identities, and check a candidate at $x=0$ and at one other angle."
>}}
$\sec^2x$
$\cos^2x$
$\cos(2x)$
$\tan^2x$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use an identity to reduce the power of the trigonometric function to a trigonometric function raised to the first power. $\sin^2x=$ ________"
  answer="$\tfrac{1-\cos(2x)}{2}$"
  hint="Start from the double-angle identity for $\cos(2x)$ and write it in terms of one squared function."
>}}
$\tfrac{1+\cos(2x)}{2}$
$1-\cos(2x)$
$\tfrac{1-\cos x}{2}$
$\tfrac{1-\cos(2x)}{2}$
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the integral by $u$-substitution. $\int\sin^3x\cos x\,dx$"
  answer="\frac{\sin^{4}x}{4}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{\sin^4x}{4}+C$"
  hint="Look for a function whose derivative is the other factor of the integrand."
>}}

Compute the following integrals using the guidelines for integrating powers of trigonometric functions. Use a CAS to check the solutions. (*Note*: Some of the problems may be done using techniques of integration learned previously.)

{{< fillin
  question="$\int\sin^3x\,dx$"
  answer="-\cos x+\frac{1}{3}\cos^{3}x+C"
  answerForm="plus-constant"
  answerDisplay="$-\cos x+\tfrac{1}{3}\cos^3x+C$"
  hint="The power on $\sin x$ is odd: break off one factor of $\sin x$ and rewrite the rest with a Pythagorean identity."
>}}

{{< fillin
  question="$\int\sin x\cos x\,dx$"
  answer="-\frac{1}{2}\cos^{2}x+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}\cos^2x+C$ or $\tfrac{1}{2}\sin^2x+C$"
  hint="Both powers are odd, so either function may be taken as $u.$"
>}}

{{< fillin
  question="$\int\sin^5x\cos^2x\,dx$"
  answer="-\frac{1}{3}\cos^{3}x+\frac{2}{5}\cos^{5}x-\frac{1}{7}\cos^{7}x+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{3}\cos^3x+\tfrac{2}{5}\cos^5x-\tfrac{1}{7}\cos^7x+C$"
  hint="Break off one factor of $\sin x,$ write $\sin^4x$ in terms of $\cos x,$ and expand after substituting."
>}}

{{< fillin
  question="$\int\sqrt{\sin x}\cos x\,dx$"
  answer="\frac{2}{3}(\sin x)^{\frac{3}{2}}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{2}{3}(\sin x)^{\frac{3}{2}}+C$"
  hint="Substitute for the function under the radical and write the radical as a power."
>}}

Find a general formula for the integral.

{{< fillin
  question="$\int\sin^2ax\cos ax\,dx$"
  answer="\frac{\sin^{3}(ax)}{3a}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{\sin^3(ax)}{3a}+C$"
  hint="Treat $a$ as a nonzero constant and let $u=\sin(ax);$ the chain rule puts a factor of $a$ in $du.$"
>}}

Use the double-angle formulas to evaluate the following integrals.

{{< fillin
  question="$\int_0^\pi\sin^2x\,dx.$ Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="Reduce the power with an identity, integrate, and evaluate at both limits."
>}}

{{< fillin
  question="$\int\sin^2x\,dx+\int\cos^2x\,dx$"
  answer="x+C"
  answerForm="plus-constant"
  answerDisplay="$x+C$"
  hint="Rewrite each integrand with its power-reducing identity, then add the two integrands."
>}}

For the following exercises, evaluate the definite integrals. Express answers in exact form whenever possible.

{{< fillin
  question="$\int_0^\pi\cos(99x)\sin(101x)\,dx$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Rewrite the product as a sum with the rule for sines and cosines of different angles, then evaluate each part at both limits."
>}}

{{< fillin
  question="$\int_{\pi/6}^{\pi/3}\tfrac{\cos^3x}{\sqrt{\sin x}}\,dx$ (Round this answer to three decimal places.)"
  answer="0.239"
  answerForm="decimal"
  answerDisplay="$0.239$"
  hint="Break off one factor of $\cos x,$ let $u=\sin x,$ and change the limits of integration."
>}}

{{< fillin
  question="$\int_0^{\pi/2}\sqrt{1-\cos(2x)}\,dx.$ Enter the exact value."
  answer="\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$\sqrt{2}$"
  hint="Use a power-reducing identity to write the expression under the radical as a multiple of a square, and check the sign of the root on the interval."
>}}

{{< fillin
  question="$\int_0^{2\pi}\sin x\sin(2x)\sin(3x)\,dx$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Rewrite the product of two of the factors as a difference, multiply by the third factor, and integrate each term."
>}}

{{< fillin
  question="Find the area of the region bounded by the graphs of the equations $y=\cos^2x,$ $y=\sin^2x,$ $x=-\tfrac{\pi}{4},$ and $x=\tfrac{\pi}{4}.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Decide which graph is on top over the interval, then use a double-angle identity on the difference."
>}}

{{< fillin
  question="Find the average value of the function $f(x)=\sin^2x\cos^3x$ over the interval $[-\pi,\pi].$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Divide the integral over the interval by the interval’s length; the power on $\cos x$ is odd."
>}}

Solve the differential equation.

{{< fillin
  question="$\tfrac{dy}{d\theta}=\sin^4(\pi\theta).$ Enter the general solution for $y,$ ending in $+C.$"
  answer="\frac{3\theta}{8}-\frac{1}{4\pi}\sin(2\pi\theta)+\frac{1}{32\pi}\sin(4\pi\theta)+C"
  answerForm="plus-constant"
  answerDisplay="$y=\tfrac{3\theta}{8}-\tfrac{1}{4\pi}\sin(2\pi\theta)+\tfrac{1}{32\pi}\sin(4\pi\theta)+C$"
  hint="Integrate both sides with respect to $\theta,$ reducing the even power twice."
>}}

Use this information: The inner product of two functions $f$ and $g$ over $[a,b]$ is defined by $\langle f,g\rangle=\int_a^bf(x)g(x)\,dx.$ Two distinct functions $f$ and $g$ are said to be orthogonal if $\langle f,g\rangle=0.$

*Source note:* the source also writes the inner product as $f(x)\cdot g(x),$ the notation of the ordinary product under the integral; that writing is left out here.

{{< multiplechoice
  question="Show that $\{\sin(2x),\cos(3x)\}$ are orthogonal over the interval $[-\pi,\pi].$ Which sum does the integrand $\sin(2x)\cos(3x)$ become?"
  answer="$-\tfrac{1}{2}\sin x+\tfrac{1}{2}\sin(5x)$"
  hint="Match the integrand to one of the three formulas in the rule for products of sines and cosines of different angles, and take $a$ and $b$ in the order the formula has them."
>}}
$\tfrac{1}{2}\cos x+\tfrac{1}{2}\cos(5x)$
$\tfrac{1}{2}\sin x+\tfrac{1}{2}\sin(5x)$
$-\tfrac{1}{2}\sin x+\tfrac{1}{2}\sin(5x)$
$-\sin x+\sin(5x)$
{{< /multiplechoice >}}

### Solve integration problems involving products and powers of $\tan x$ and $\sec x$

{{< fillin
  question="Evaluate the integral by $u$-substitution. $\int\tan^5(2x)\sec^2(2x)\,dx$"
  answer="\frac{1}{12}\tan^{6}(2x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{12}\tan^6(2x)+C$"
  hint="Let $u=\tan(2x)$ and account for the inner function when you find $du.$"
>}}

{{< fillin
  question="Evaluate the integral by $u$-substitution. $\int\tan\left(\tfrac{x}{2}\right)\sec^2\left(\tfrac{x}{2}\right)dx$"
  answer="\sec^{2}\left(\frac{x}{2}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\sec^2\left(\tfrac{x}{2}\right)+C$"
  hint="Choose $u$ so that its derivative is a multiple of the rest of the integrand; the inner function $\tfrac{x}{2}$ puts a constant in $du.$"
>}}

{{< fillin
  question="Compute the integral using the guidelines for integrating powers of trigonometric functions. $\int\tan^2x\sec x\,dx$"
  answer="\frac{1}{2}\sec x\tan x-\frac{1}{2}\ln|\sec x+\tan x|+C"
  accept="\frac{1}{2}\sec x\tan x-\frac{1}{2}\ln(\sec x+\tan x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\sec x\tan x-\tfrac{1}{2}\ln|\sec x+\tan x|+C$"
  hint="Use strategy 4: write the integrand in powers of $\sec x$ alone, then integrate each term."
>}}

*Source note:* the source prints the logarithm in this answer without absolute value bars, which leaves the answer undefined on part of the integrand’s domain; the key here has them, and the source’s form is also accepted.

{{< fillin
  question="Compute the integral using the guidelines for integrating powers of trigonometric functions. $\int\sec^4x\,dx$"
  answer="\tan x+\frac{\tan^{3}x}{3}+C"
  answerForm="plus-constant"
  answerDisplay="$\tan x+\tfrac{\tan^3x}{3}+C$"
  hint="The power on $\sec x$ is even: set aside $\sec^2x$ and write what is left in terms of $\tan x.$"
>}}

{{< fillin
  question="Compute the integral using the guidelines for integrating powers of trigonometric functions. $\int\csc x\,dx$"
  answer="-\ln|\cot x+\csc x|+C"
  answerForm="plus-constant"
  answerDisplay="$-\ln|\cot x+\csc x|+C$"
  hint="Multiply the integrand by $\tfrac{\csc x+\cot x}{\csc x+\cot x}$ and look at the derivative of the denominator."
>}}

{{< fillin
  question="Find the length of the curve $y=\ln(\sin x),$ $\tfrac{\pi}{3}\le x\le\tfrac{\pi}{2}.$ Enter the exact value."
  answer="\ln(\sqrt{3})"
  answerForm="exact"
  answerDisplay="$\ln\left(\sqrt{3}\right)$"
  hint="Set up the arc length integral and simplify the expression under the radical with a Pythagorean identity."
>}}

{{< fillin
  question="Integrate $y'=\sqrt{\tan x}\sec^4x.$ Enter the general antiderivative, ending in $+C.$"
  answer="\sqrt{\tan x}\left(\frac{8\tan x}{21}+\frac{2}{7}\sec^{2}x\tan x\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\sqrt{\tan x}\left(\tfrac{8\tan x}{21}+\tfrac{2}{7}\sec^2x\tan x\right)+C$"
  hint="Set aside $\sec^2x,$ write the remaining factor of $\sec^2x$ in terms of $\tan x,$ and let $u=\tan x.$"
>}}

*Source note:* the source’s answer sets the exponent of its secant on $x$ instead of on the secant; the key here moves it.

{{< multiplechoice
  question="For the pair of integrals, determine which one is more difficult to evaluate. Explain your reasoning. The first integral is $\int\tan^{350}x\sec^2x\,dx$ and the second integral is $\int\tan^{350}x\sec x\,dx.$"
  answer="the second integral"
  hint="For each integral, decide which of the strategies for products and powers of $\tan x$ and $\sec x$ applies and how many steps it would take."
>}}
the first integral
the second integral
{{< /multiplechoice >}}

### Use reduction formulas to solve trigonometric integrals

{{< fillin
  question="Apply a reduction formula to evaluate $\int\tan^5x\,dx.$"
  answer="\frac{1}{4}\tan^{4}x-\frac{1}{2}\tan^{2}x+\ln|\sec x|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{4}\tan^4x-\tfrac{1}{2}\tan^2x+\ln|\sec x|+C$"
  hint="Use the reduction formula for powers of $\tan x$ more than once, and keep track of the signs."
>}}

{{< fillin
  question="Apply a reduction formula to evaluate $\int_0^{\pi/4}\sec^6x\,dx.$ Enter the exact value."
  answer="\frac{28}{15}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{28}{15}$"
  hint="Apply the reduction formula for powers of $\sec x$ until the integral that remains is one you know, evaluating each term at both limits."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 3.2: Trigonometric Integrals](https://openstax.org/books/calculus-volume-2/pages/3-2-trigonometric-integrals) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The equation numbers of the two rules are dropped. Each checkpoint is an interactive component; the one on $\int\sec^5x\,dx$ is a choice among complete right-hand sides, its hint names the first reduction formula instead of reduction formula 1, and its choices write the $dx$ the source’s answer leaves out. The checkpoint with no hint in the source is given one. In the example on $\int\sec^3x\,dx$ and in the hint of the checkpoint on $\int\tan^5x\sec^2x\,dx,$ the $dx$ missing from $du$ is supplied, and a missing closing parenthesis is supplied in the example on $\int\sin^4x\,dx,$ where the line that makes the second substitution is moved to follow the sentence that announces it. The condition $n\ne1$ is written with both reduction formulas, and the inner product is no longer also written as a product of the two functions. Periods missing after the last line of that example and in the hint of the checkpoint on $\int\cos^2(3x)\,dx$ are added. Long notes beside the displayed work are shortened or broken over two lines. Selected end-of-section exercises are adapted into interactive practice: the exercises on $\int\sec x\tan x\,dx$ and $\int\cos^23x\,dx,$ which repeat an integral the section lists and a checkpoint, are not asked, nor is the one on $\int_0^{2\pi}\cos x\sin2x\,dx,$ which is of the same kind and has the same answer as another exercise asked; the two exercises that complete an identity are choices among identities; the exercise on $y'=\sqrt{\tan x}\sec^4x$ puts the exponent in its answer on the secant; the exercise on $\int\tan^2x\sec x\,dx$ is keyed with absolute value bars, and also accepts the source’s form without them; the differential equation asks for $y$ where the source’s answer is labeled $f(x);$ the exercise on orthogonal functions asks which sum the integrand becomes, not the value of the integral; the exercise comparing two integrals asks which is more difficult, not the explanation; and instructions to enter an exact value, a general solution, or a general antiderivative are added. The two items on reduction formulas are written for this page.</small>
