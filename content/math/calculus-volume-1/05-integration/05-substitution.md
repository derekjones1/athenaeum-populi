---
title: Substitution
description: >-
  Integration by substitution, or change of variables, for indefinite
  integrals and for definite integrals with their limits of integration
  changed — adapted from OpenStax Calculus Volume 1, Section 5.5.
source_section: "5.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use substitution to evaluate indefinite integrals.
- Use substitution to evaluate definite integrals.
{{< /callout >}}

The Fundamental Theorem of Calculus gave us a method to evaluate integrals without using Riemann sums. The drawback of this method, though, is that we must be able to find an antiderivative, and this is not always easy. In this section we examine a technique, called **integration by substitution**, to help us find antiderivatives. Specifically, this method helps us find antiderivatives when the integrand is the result of a chain-rule derivative.

At first, the approach to the substitution procedure may not appear very obvious. However, it is primarily a visual task—that is, the integrand shows you what to do; it is a matter of recognizing the form of the function. So, what are we supposed to see? We are looking for an integrand of the form $f[g(x)]g'(x)\,dx.$ For example, in the integral $\int\left(x^2-3\right)^3 2x\,dx,$ we have $f(x)=x^3,$ $g(x)=x^2-3,$ and $g'(x)=2x.$ Then,

$$
f[g(x)]g'(x)=\left(x^2-3\right)^3(2x),
$$

and we see that our integrand is in the correct form.

## Substitution for Indefinite Integrals

The method is called *substitution* because we substitute part of the integrand with the variable $u$ and part of the integrand with $du.$ It is also referred to as **change of variables** because we are changing variables to obtain an expression that is easier to work with for applying the integration rules.

{{< callout type="info" >}}
**Substitution with Indefinite Integrals**

Let $u=g(x),$ where $g'(x)$ is continuous over an interval, let $f(x)$ be continuous over the corresponding range of $g,$ and let $F(x)$ be an antiderivative of $f(x).$ Then,

$$
\begin{aligned}\int f[g(x)]g'(x)\,dx&=\int f(u)\,du\\[4pt]&=F(u)+C\\[4pt]&=F(g(x))+C.\end{aligned}
$$
{{< /callout >}}

**Proof**

Let $f,$ $g,$ $u,$ and $F$ be as specified in the theorem. Then

$$
\begin{aligned}\tfrac{d}{dx}F(g(x))&=F'(g(x))g'(x)\\[4pt]&=f[g(x)]g'(x).\end{aligned}
$$

Integrating both sides with respect to $x,$ we see that

$$
\int f[g(x)]g'(x)\,dx=F(g(x))+C.
$$

If we now substitute $u=g(x),$ and $du=g'(x)\,dx,$ we get

$$
\begin{aligned}\int f[g(x)]g'(x)\,dx&=\int f(u)\,du\\[4pt]&=F(u)+C\\[4pt]&=F(g(x))+C.\end{aligned}
$$

□

Returning to the problem we looked at originally, we let $u=x^2-3$ and then $du=2x\,dx.$ Rewrite the integral in terms of $u$:

$$
\int\Big(\underbrace{x^2-3}_{u}\Big)^3\underbrace{(2x\,dx)}_{du}=\int u^3\,du.
$$

Using the power rule for integrals, we have

$$
\int u^3\,du=\tfrac{u^4}{4}+C.
$$

Substitute the original expression in $x$ back into the solution for $u$:

$$
\tfrac{u^4}{4}+C=\tfrac{\left(x^2-3\right)^4}{4}+C.
$$

We can generalize the procedure in the following Problem-Solving Strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Integration by Substitution**

1. Look carefully at the integrand and select an expression $g(x)$ within the integrand to set equal to $u.$ Let’s select $g(x)$ such that $g'(x)$ is also part of the integrand.
2. Substitute $u=g(x)$ and $du=g'(x)\,dx$ into the integral.
3. We should now be able to evaluate the integral with respect to $u.$ If the integral can’t be evaluated we need to go back and select a different expression to use as $u.$
4. Evaluate the integral in terms of $u.$
5. Write the result in terms of $x$ and the expression $g(x).$
{{< /callout >}}

### Example: Using Substitution to Find an Antiderivative

Use substitution to find the antiderivative $\int6x\left(3x^2+4\right)^4dx.$

**Solution**

The first step is to choose an expression for $u.$ We choose $u=3x^2+4$ because then $du=6x\,dx,$ and we already have $du$ in the integrand. Write the integral in terms of $u$:

$$
\int6x\left(3x^2+4\right)^4dx=\int u^4\,du.
$$

Remember that $du$ is the differential of the expression chosen for $u$ (its derivative times $dx$), regardless of what is inside the integrand. Now we can evaluate the integral with respect to $u$:

$$
\begin{aligned}\int u^4\,du&=\tfrac{u^5}{5}+C\\[4pt]&=\tfrac{\left(3x^2+4\right)^5}{5}+C.\end{aligned}
$$

*Source note:* the source says that $du$ is the derivative of the expression chosen for $u;$ it is the differential, the derivative times $dx,$ as in $du=6x\,dx$ above.

**Analysis**

We can check our answer by taking the derivative of the result of integration. We should obtain the integrand. Picking a value for $C$ of 1, we let $y=\tfrac{1}{5}\left(3x^2+4\right)^5+1.$ We have

$$
y=\tfrac{1}{5}\left(3x^2+4\right)^5+1,
$$

so

$$
\begin{aligned}y'&=\left(\tfrac{1}{5}\right)5\left(3x^2+4\right)^4 6x\\[4pt]&=6x\left(3x^2+4\right)^4.\end{aligned}
$$

This is exactly the expression we started with inside the integrand.

{{< fillin
  question="Use substitution to find the antiderivative $\int3x^2\left(x^3-3\right)^2dx.$"
  answer="\frac{1}{3}(x^{3}-3)^{3}+C"
  answerForm="plus-constant"
  answerDisplay="$\int3x^2\left(x^3-3\right)^2dx=\tfrac{1}{3}\left(x^3-3\right)^3+C$"
  hint="Let $u=x^3-3.$"
>}}

Sometimes we need to adjust the constants in our integral if they don’t match up exactly with the expressions we are substituting.

### Example: Using Substitution with Alteration

Use substitution to find $\int z\sqrt{z^2-5}\,dz.$

**Solution**

Rewrite the integral as $\int z\left(z^2-5\right)^{1/2}dz.$ Let $u=z^2-5$ and $du=2z\,dz.$ Now we have a problem because $du=2z\,dz$ and the original expression has only $z\,dz.$ We have to alter our expression for $du$ or the integral in $u$ will be twice as large as it should be. If we multiply both sides of the $du$ equation by $\tfrac{1}{2},$ we can solve this problem. Thus,

$$
\begin{aligned}u&=z^2-5\\[4pt]du&=2z\,dz\\[4pt]\tfrac{1}{2}du&=\tfrac{1}{2}(2z)\,dz=z\,dz.\end{aligned}
$$

Write the integral in terms of $u,$ but pull the $\tfrac{1}{2}$ outside the integration symbol:

$$
\int z\left(z^2-5\right)^{1/2}dz=\tfrac{1}{2}\int u^{1/2}\,du.
$$

Integrate the expression in $u$:

$$
\begin{aligned}\tfrac{1}{2}\int u^{1/2}\,du&=\left(\tfrac{1}{2}\right)\tfrac{u^{3/2}}{\frac{3}{2}}+C\\[4pt]&=\left(\tfrac{1}{2}\right)\left(\tfrac{2}{3}\right)u^{3/2}+C\\[4pt]&=\tfrac{1}{3}u^{3/2}+C\\[4pt]&=\tfrac{1}{3}\left(z^2-5\right)^{3/2}+C.\end{aligned}
$$

{{< fillin
  question="Use substitution to find $\int x^2\left(x^3+5\right)^9dx.$"
  answer="\frac{(x^{3}+5)^{10}}{30}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{\left(x^3+5\right)^{10}}{30}+C$"
  hint="Multiply the $du$ equation by $\tfrac{1}{3}.$"
>}}

### Example: Using Substitution with Integrals of Trigonometric Functions

Use substitution to evaluate the integral $\int\tfrac{\sin t}{\cos^3t}\,dt.$

**Solution**

We know the derivative of $\cos t$ is $-\sin t,$ so we set $u=\cos t.$ Then $du=-\sin t\,dt.$ Substituting into the integral, we have

$$
\int\tfrac{\sin t}{\cos^3t}\,dt=-\int\tfrac{du}{u^3}.
$$

Evaluating the integral, we get

$$
\begin{aligned}-\int\tfrac{du}{u^3}&=-\int u^{-3}\,du\\[4pt]&=-\left(-\tfrac{1}{2}\right)u^{-2}+C.\end{aligned}
$$

Putting the answer back in terms of $t,$ we get

$$
\begin{aligned}\int\tfrac{\sin t}{\cos^3t}\,dt&=\tfrac{1}{2u^2}+C\\[4pt]&=\tfrac{1}{2\cos^2t}+C.\end{aligned}
$$

{{< fillin
  question="Use substitution to evaluate the integral $\int\tfrac{\cos t}{\sin^2t}\,dt.$"
  answer="-\frac{1}{\sin t}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{\sin t}+C$"
  hint="Use the process from the preceding example to solve the problem."
>}}

Sometimes we need to manipulate an integral in ways that are more complicated than just multiplying or dividing by a constant. We need to eliminate all the expressions within the integrand that are in terms of the original variable. When we are done, $u$ should be the only variable in the integrand. In some cases, this means solving for the original variable in terms of $u.$ This technique should become clear in the next example.

### Example: Finding an Antiderivative Using $u$-Substitution

Use substitution to find the antiderivative $\int\tfrac{x}{\sqrt{x-1}}\,dx.$

**Solution**

If we let $u=x-1,$ then $du=dx.$ But this does not account for the $x$ in the numerator of the integrand. We need to express $x$ in terms of $u.$ If $u=x-1,$ then $x=u+1.$ Now we can rewrite the integral in terms of $u$:

$$
\begin{aligned}\int\tfrac{x}{\sqrt{x-1}}\,dx&=\int\tfrac{u+1}{\sqrt{u}}\,du\\[4pt]&=\int\left(\sqrt{u}+\tfrac{1}{\sqrt{u}}\right)du\\[4pt]&=\int\left(u^{1/2}+u^{-1/2}\right)du.\end{aligned}
$$

Then we integrate in the usual way, replace $u$ with the original expression, and factor and simplify the result. Thus,

$$
\begin{aligned}\int\left(u^{1/2}+u^{-1/2}\right)du&=\tfrac{2}{3}u^{3/2}+2u^{1/2}+C\\[4pt]&=\tfrac{2}{3}(x-1)^{3/2}+2(x-1)^{1/2}+C\\[4pt]&=(x-1)^{1/2}\left[\tfrac{2}{3}(x-1)+2\right]+C\\[4pt]&=(x-1)^{1/2}\left(\tfrac{2}{3}x-\tfrac{2}{3}+\tfrac{6}{3}\right)+C\\[4pt]&=(x-1)^{1/2}\left(\tfrac{2}{3}x+\tfrac{4}{3}\right)+C\\[4pt]&=\tfrac{2}{3}(x-1)^{1/2}(x+2)+C.\end{aligned}
$$

{{< fillin
  question="Use substitution to evaluate the indefinite integral $\int\cos^3t\sin t\,dt.$"
  answer="-\frac{\cos^{4}t}{4}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\cos^4t}{4}+C$"
  hint="Let $u=\cos t,$ as in the example with trigonometric functions, and watch the sign of $du.$"
>}}

## Substitution for Definite Integrals

Substitution can be used with definite integrals, too. However, using substitution to evaluate a definite integral requires a change to the limits of integration. If we change variables in the integrand, the limits of integration change as well.

{{< callout type="info" >}}
**Substitution with Definite Integrals**

Let $u=g(x)$ and let $g'$ be continuous over an interval $[a,b],$ and let $f$ be continuous over the range of $u=g(x).$ Then,

$$
\int_a^bf(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du.
$$
{{< /callout >}}

Although we will not formally prove this theorem, we justify it with some calculations here. From the substitution rule for indefinite integrals, if $F(x)$ is an antiderivative of $f(x),$ we have

$$
\int f(g(x))g'(x)\,dx=F(g(x))+C.
$$

Then

$$
\begin{aligned}\int_a^bf[g(x)]g'(x)\,dx&=F(g(x))\Big|_{x=a}^{x=b}\\[4pt]&=F(g(b))-F(g(a))\\[4pt]&=F(u)\Big|_{u=g(a)}^{u=g(b)}\\[4pt]&=\int_{g(a)}^{g(b)}f(u)\,du,\end{aligned}
$$

and we have the desired result.

### Example: Using Substitution to Evaluate a Definite Integral

Use substitution to evaluate $\int_0^1x^2\left(1+2x^3\right)^5dx.$

**Solution**

Let $u=1+2x^3,$ so $du=6x^2\,dx.$ Since the original function includes one factor of $x^2$ and $du=6x^2\,dx,$ multiply both sides of the $du$ equation by $1/6.$ Then,

$$
\begin{aligned}du&=6x^2\,dx\\[4pt]\tfrac{1}{6}du&=x^2\,dx.\end{aligned}
$$

To adjust the limits of integration, note that when $x=0,$ $u=1+2(0)=1,$ and when $x=1,$ $u=1+2(1)=3.$ Then

$$
\int_0^1x^2\left(1+2x^3\right)^5dx=\tfrac{1}{6}\int_1^3u^5\,du.
$$

Evaluating this expression, we get

$$
\begin{aligned}\tfrac{1}{6}\int_1^3u^5\,du&=\left(\tfrac{1}{6}\right)\left(\tfrac{u^6}{6}\right)\Big|_1^3\\[4pt]&=\tfrac{1}{36}\left[(3)^6-(1)^6\right]\\[4pt]&=\tfrac{182}{9}.\end{aligned}
$$

{{< fillin
  question="Use substitution to evaluate the definite integral $\int_{-1}^0y\left(2y^2-3\right)^5dy.$ Enter the exact value."
  answer="\frac{91}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{91}{3}$"
  hint="Use the steps from the preceding example to solve the problem."
>}}

### Example: Using Substitution with an Exponential Function

Use substitution to evaluate $\int_0^1xe^{4x^2+3}\,dx.$

**Solution**

Let $u=4x^2+3.$ Then, $du=8x\,dx.$ To adjust the limits of integration, we note that when $x=0,$ $u=3,$ and when $x=1,$ $u=7.$ So our substitution gives

$$
\begin{aligned}\int_0^1xe^{4x^2+3}\,dx&=\tfrac{1}{8}\int_3^7e^u\,du\\[4pt]&=\tfrac{1}{8}e^u\Big|_3^7\\[4pt]&=\tfrac{e^7-e^3}{8}\\[4pt]&\approx134.568.\end{aligned}
$$

{{< fillin
  question="Use substitution to evaluate $\int_0^1x^2\cos\left(\tfrac{\pi}{2}x^3\right)dx.$ Enter the exact value."
  answer="\frac{2}{3\pi}"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$\tfrac{2}{3\pi}\approx0.2122$"
  hint="Use the process from the preceding example to solve the problem."
>}}

Substitution may be only one of the techniques needed to evaluate a definite integral. All of the properties and rules of integration apply independently, and trigonometric functions may need to be rewritten using a trigonometric identity before we can apply substitution. Also, we have the option of replacing the original expression for $u$ after we find the antiderivative, which means that we do not have to change the limits of integration. These two approaches are shown in the next example.

### Example: Using Substitution to Evaluate a Trigonometric Integral

Use substitution to evaluate $\int_0^{\pi/2}\cos^2\theta\,d\theta.$

**Solution**

Let us first use a trigonometric identity to rewrite the integral. The trig identity $\cos^2\theta=\tfrac{1+\cos2\theta}{2}$ allows us to rewrite the integral as

$$
\int_0^{\pi/2}\cos^2\theta\,d\theta=\int_0^{\pi/2}\tfrac{1+\cos2\theta}{2}\,d\theta.
$$

Then,

$$
\begin{aligned}\int_0^{\pi/2}\left(\tfrac{1+\cos2\theta}{2}\right)d\theta&=\int_0^{\pi/2}\left(\tfrac{1}{2}+\tfrac{1}{2}\cos2\theta\right)d\theta\\[4pt]&=\tfrac{1}{2}\int_0^{\pi/2}d\theta+\tfrac{1}{2}\int_0^{\pi/2}\cos2\theta\,d\theta.\end{aligned}
$$

We can evaluate the first integral as it is, but we need to make a substitution to evaluate the second integral. Let $u=2\theta.$ Then, $du=2\,d\theta,$ or $\tfrac{1}{2}du=d\theta.$ Also, when $\theta=0,$ $u=0,$ and when $\theta=\pi/2,$ $u=\pi.$ Expressing the second integral in terms of $u,$ we have

$$
\begin{aligned}\tfrac{1}{2}\int_0^{\pi/2}d\theta+\tfrac{1}{2}\int_0^{\pi/2}\cos2\theta\,d\theta&=\tfrac{1}{2}\int_0^{\pi/2}d\theta+\tfrac{1}{2}\left(\tfrac{1}{2}\right)\int_0^{\pi}\cos u\,du\\[4pt]&=\tfrac{\theta}{2}\Big|_{\theta=0}^{\theta=\pi/2}+\tfrac{1}{4}\sin u\Big|_{u=0}^{u=\pi}\\[4pt]&=\left(\tfrac{\pi}{4}-0\right)+(0-0)=\tfrac{\pi}{4}.\end{aligned}
$$

## Key concepts

- Substitution is a technique that simplifies the integration of functions that are the result of a chain-rule derivative. The term ‘substitution’ refers to changing variables or substituting the variable $u$ and $du$ for appropriate expressions in the integrand.
- When using substitution for a definite integral, we also have to change the limits of integration.

## Key equations

| | |
| :--- | :--- |
| **Substitution with Indefinite Integrals** | $\int f[g(x)]g'(x)\,dx=\int f(u)\,du=F(u)+C=F(g(x))+C$ |
| **Substitution with Definite Integrals** | $\int_a^bf(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$ |

## Key terms

- **change of variables** — the substitution of a variable, such as $u,$ for an expression in the integrand
- **integration by substitution** — a technique for integration that allows integration of functions that are the result of a chain-rule derivative

## Practice

### Use substitution to evaluate indefinite integrals

{{< multiplechoice
  question="If $f=g\circ h,$ when reversing the chain rule, $\tfrac{d}{dx}(g\circ h)(x)=g'(h(x))h'(x),$ should you take $u=g(x)$ or $u=h(x)?$"
  answer="$u=h(x)$"
  hint="Compare the derivative with the form $f[g(x)]g'(x)$ in the theorem on substitution with indefinite integrals."
>}}
$u=g(x)$
$u=h(x)$
{{< /multiplechoice >}}

In the following exercises, verify each identity using differentiation. Then, using the indicated $u$-substitution, identify $f$ such that the integral takes the form $\int f(u)\,du.$

{{< fillin
  question="For $x>1$: $\int\tfrac{x^2}{\sqrt{x-1}}\,dx=\tfrac{2}{15}\sqrt{x-1}\left(3x^2+4x+8\right)+C;$ ${u=x-1}.$ Enter $f(u).$"
  answer="\frac{(u+1)^{2}}{\sqrt{u}}"
  answerDisplay="$f(u)=\tfrac{(u+1)^2}{\sqrt{u}}$"
  hint="Write $x$ in terms of $u$ and find $du;$ what multiplies $du$ in the integrand is then $f(u).$"
>}}

{{< fillin
  question="$\int\tfrac{x}{\sqrt{4x^2+9}}\,dx=\tfrac{1}{4}\sqrt{4x^2+9}+C;$ $u=4x^2+9.$ Enter $f(u).$"
  answer="\frac{1}{8\sqrt{u}}"
  answerDisplay="$du=8x\,dx;$ $f(u)=\tfrac{1}{8\sqrt{u}}$"
  hint="Find $du$ and solve it for $x\,dx;$ then rewrite the rest of the integrand in terms of $u.$"
>}}

In the following exercises, find the antiderivative using the indicated substitution.

{{< fillin
  question="$\int(x+1)^4\,dx;$ $u=x+1$"
  answer="\frac{1}{5}(x+1)^{5}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{5}(x+1)^5+C$"
  hint="Write the integral in terms of $u$ and $du,$ apply the power rule, and write the result in terms of $x.$"
>}}

{{< fillin
  question="$\int(2x-3)^{-7}\,dx;$ $u=2x-3$"
  answer="-\frac{1}{12(2x-3)^{6}}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{12(2x-3)^6}+C$"
  hint="Find $du$ and adjust for its constant, then apply the power rule with the negative exponent."
>}}

{{< fillin
  question="$\int\tfrac{x}{\sqrt{x^2+1}}\,dx;$ $u=x^2+1$"
  answer="\sqrt{x^{2}+1}+C"
  answerForm="plus-constant"
  answerDisplay="$\sqrt{x^2+1}+C$"
  hint="Compare $du=2x\,dx$ with the $x\,dx$ in the integrand, and write $\tfrac{1}{\sqrt{u}}$ as a power of $u.$"
>}}

{{< fillin
  question="$\int(x-1)\left(x^2-2x\right)^3dx;$ $u=x^2-2x$"
  answer="\frac{1}{8}(x^{2}-2x)^{4}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{8}\left(x^2-2x\right)^4+C$"
  hint="Compare $du$ with $(x-1)\,dx$ and adjust for the constant."
>}}

{{< fillin
  question="$\int\cos^3\theta\,d\theta;$ $u=\sin\theta$ (Hint: $\cos^2\theta=1-\sin^2\theta$)"
  answer="\sin\theta-\frac{\sin^{3}\theta}{3}+C"
  answerForm="plus-constant"
  answerDisplay="$\sin\theta-\tfrac{\sin^3\theta}{3}+C$"
  hint="Write $\cos^3\theta$ as $\cos^2\theta\cdot\cos\theta;$ the factor $\cos\theta\,d\theta$ is $du.$"
>}}

In the following exercises, use a suitable change of variables to determine the indefinite integral.

{{< fillin
  question="$\int x(1-x)^{99}\,dx$"
  answer="\frac{(1-x)^{101}}{101}-\frac{(1-x)^{100}}{100}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{(1-x)^{101}}{101}-\tfrac{(1-x)^{100}}{100}+C$"
  hint="Let $u=1-x,$ and express the remaining $x$ in terms of $u.$"
>}}

{{< fillin
  question="$\int(11x-7)^{-3}\,dx$"
  answer="-\frac{1}{22(11x-7)^{2}}+C"
  answerForm="plus-constant"
  answerDisplay="$\int(11x-7)^{-3}\,dx=-\tfrac{1}{22(11x-7)^2}+C$"
  hint="Substitute for the linear expression inside the power, and adjust for the constant in $du.$"
>}}

{{< fillin
  question="$\int\cos^2(\pi t)\sin(\pi t)\,dt$"
  answer="-\frac{\cos^{3}(\pi t)}{3\pi}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\cos^3(\pi t)}{3\pi}+C$"
  hint="Let $u$ be the cosine; its derivative brings in a factor of $\pi$ as well as a sign."
>}}

{{< fillin
  question="$\int t\sin\left(t^2\right)\cos\left(t^2\right)dt$"
  answer="-\frac{1}{4}\cos^{2}(t^{2})+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{4}\cos^2\left(t^2\right)+C$"
  hint="Let $u=\cos\left(t^2\right)$ and find $du$ by the chain rule."
>}}

{{< fillin
  question="$\int\tfrac{x^2}{\left(x^3-3\right)^2}\,dx$"
  answer="-\frac{1}{3(x^{3}-3)}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{3\left(x^3-3\right)}+C$"
  hint="Let $u$ be the expression that is squared in the denominator."
>}}

{{< fillin
  question="$\int\tfrac{y^5}{\left(1-y^3\right)^{3/2}}\,dy$"
  answer="-\frac{2(y^{3}-2)}{3\sqrt{1-y^{3}}}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{2\left(y^3-2\right)}{3\sqrt{1-y^3}}+C$"
  hint="Let $u=1-y^3,$ write $y^5\,dy$ as $y^3\cdot y^2\,dy,$ and express $y^3$ in terms of $u.$"
>}}

{{< fillin
  question="$\int\left(1-\cos^3\theta\right)^{10}\cos^2\theta\sin\theta\,d\theta$"
  answer="\frac{1}{33}(1-\cos^{3}\theta)^{11}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{33}\left(1-\cos^3\theta\right)^{11}+C$"
  hint="Let $u$ be the expression raised to the tenth power, and compare $du$ with the rest of the integrand."
>}}

{{< fillin
  question="$\int\left(\sin^2\theta-2\sin\theta\right)\left(\sin^3\theta-3\sin^2\theta\right)^3\cos\theta\,d\theta$"
  answer="\frac{1}{12}(\sin^{3}\theta-3\sin^{2}\theta)^{4}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{12}\left(\sin^3\theta-3\sin^2\theta\right)^4+C$"
  hint="Let $u$ be the expression raised to the third power; its derivative is a multiple of the first factor times $\cos\theta.$"
>}}

In the following exercises, find the antiderivative $\int f(x)\,dx$ using $u$-substitution, and decide whether a value of $C$ can be found that makes the antiderivative equal to the definite integral $F(x)=\int_a^xf(t)\,dt,$ with $a$ the left endpoint of the given interval.

{{< fillin
  question="$\int\tfrac{\cos(\ln(2x))}{x}\,dx$ on $[0,2].$ Enter the general antiderivative, ending in $+C.$"
  answer="\sin(\ln(2x))+C"
  answerForm="plus-constant"
  answerDisplay="$y=\sin(\ln(2x))+C$"
  hint="Let $u=\ln(2x)$ and find $du.$"
>}}

{{< multiplechoice
  question="$\int\tfrac{\cos(\ln(2x))}{x}\,dx$ on $[0,2].$ Can a value of $C$ be found that makes the antiderivative equal to $F(x)=\int_a^xf(t)\,dt?$"
  answer="no"
  hint="Check whether the antiderivative is defined and continuous over the whole interval, its left endpoint included."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="$\int\tfrac{\sin x}{\cos^3x}\,dx$ over $\left[-\tfrac{\pi}{3},\tfrac{\pi}{3}\right].$ Can a value of $C$ be found that makes the antiderivative equal to $F(x)=\int_a^xf(t)\,dt?$"
  answer="yes"
  hint="Check whether the antiderivative is defined and continuous over the whole interval, its left endpoint included."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="$\int3x^2\sqrt{2x^3+1}\,dx$ over $[0,1].$ Enter the general antiderivative, ending in $+C.$"
  answer="\frac{1}{3}(2x^{3}+1)^{3/2}+C"
  answerForm="plus-constant"
  answerDisplay="$y=\tfrac{1}{3}\left(2x^3+1\right)^{3/2}+C$"
  hint="Let $u=2x^3+1$ and compare $du$ with $3x^2\,dx.$"
>}}

{{< multiplechoice
  question="$\int3x^2\sqrt{2x^3+1}\,dx$ over $[0,1].$ Can a value of $C$ be found that makes the antiderivative equal to $F(x)=\int_a^xf(t)\,dt?$"
  answer="yes"
  hint="Check whether the antiderivative is defined and continuous over the whole interval, its left endpoint included."
>}}
yes
no
{{< /multiplechoice >}}

### Use substitution to evaluate definite integrals

{{< multiplechoice
  question="Is the substitution $u=1-x^2$ in the definite integral $\int_0^2\tfrac{x}{1-x^2}\,dx$ okay? If not, why not?"
  answer="no"
  hint="Check the hypotheses of the theorem on substitution with definite integrals over $[0,2].$"
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Show that the average value of $f(x)$ over an interval $[a,b]$ is the same as the average value of $f(cx)$ over the interval $\left[\tfrac{a}{c},\tfrac{b}{c}\right]$ for $c>0.$" hint="Write the average value of $f(cx)$ as an integral, then change variables so that the integrand is $f$ of a single variable." >}}
Setting $u=cx$ and $du=c\,dx$ gets you $\tfrac{1}{\tfrac{b}{c}-\tfrac{a}{c}}\int_{a/c}^{b/c}f(cx)\,dx=\tfrac{c}{b-a}\int_{u=a}^{u=b}f(u)\tfrac{du}{c}=\tfrac{1}{b-a}\int_a^bf(u)\,du.$
===CHECKS===
Setting u = cx and du = c dx
c/(b − a) ∫ f(u) du/c = 1/(b − a) ∫ f(u) du
{{< /selfcheck >}}

{{< multiplechoice
  question="The area of the top half of an ellipse with a major axis that is the $x$-axis from $x=-a$ to $x=a$ and with a minor axis that is the $y$-axis from $y=-b$ to $y=b$ can be written as $\int_{-a}^ab\sqrt{1-\tfrac{x^2}{a^2}}\,dx.$ Use the substitution $x=a\cos t$ to express this area in terms of an integral of a trigonometric function. You do not need to compute the integral."
  answer="$\int_0^{\pi}ab\sin^2t\,dt$"
  hint="Find $dx$ in terms of $dt,$ and find the values of $t$ at $x=-a$ and at $x=a.$"
>}}
$\int_{-a}^{a}ab\sin^2t\,dt$
$\int_{\pi}^{0}ab\sin^2t\,dt$
$\int_0^{\pi}b\sin t\,dt$
$\int_0^{\pi}ab\sin^2t\,dt$
{{< /multiplechoice >}}

In the following exercises, use a calculator to estimate the area under the curve using left Riemann sums with 50 terms, then use substitution to solve for the exact answer.

{{< fillin
  question="$y=x\left(1-x^2\right)^3$ over $[-1,2].$ Enter the left Riemann sum $L_{50}.$ Round to 4 decimal places."
  answer="-8.5779"
  answerForm="decimal"
  answerDisplay="$L_{50}=-8.5779$"
  hint="Use $\Delta x=\tfrac{3}{50}$ and add the heights at the left endpoints $x_i=-1+i\,\Delta x$ for $i=0,\ldots,49,$ times $\Delta x.$"
>}}

{{< fillin
  question="$y=x\left(1-x^2\right)^3$ over $[-1,2].$ Enter the exact answer."
  answer="-\frac{81}{8}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{-81}{8}$"
  hint="Let $u=1-x^2,$ change the limits of integration, and adjust for the constant in $du.$"
>}}

{{< fillin
  question="$y=\tfrac{x}{\left(x^2+1\right)^2}$ over $[-1,1].$ Enter the exact answer."
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$0$"
  hint="Let $u=x^2+1$ and change the limits of integration."
>}}

In the following exercises, use a change of variables to evaluate the definite integral.

{{< fillin
  question="$\int_0^1\tfrac{x}{\sqrt{1+x^2}}\,dx.$ Enter the exact value."
  answer="\sqrt{2}-1"
  answerForm="simplified-radical no-like-terms"
  answerDisplay="$u=1+x^2,$ $du=2x\,dx,$ $\tfrac{1}{2}\int_1^2u^{-1/2}\,du=\sqrt{2}-1$"
  hint="Let $u=1+x^2,$ change the limits of integration, and adjust for the constant in $du.$"
>}}

{{< fillin
  question="$\int_0^1\tfrac{t^2}{\sqrt{1+t^3}}\,dt.$ Enter the exact value."
  answer="\frac{2}{3}(\sqrt{2}-1)"
  answerForm="simplified-radical"
  answerDisplay="$u=1+t^3,$ $du=3t^2\,dt,$ $\tfrac{1}{3}\int_1^2u^{-1/2}\,du=\tfrac{2}{3}\left(\sqrt{2}-1\right)$"
  hint="Let $u=1+t^3$ and change the limits of integration."
>}}

{{< fillin
  question="$\int_0^{\pi/4}\tfrac{\sin\theta}{\cos^4\theta}\,d\theta.$ Enter the exact value."
  answer="\frac{1}{3}(2\sqrt{2}-1)"
  answerForm="simplified-radical"
  answerDisplay="$u=\cos\theta,$ $du=-\sin\theta\,d\theta,$ $\int_{1/\sqrt{2}}^1u^{-4}\,du=\tfrac{1}{3}\left(2\sqrt{2}-1\right)$"
  hint="Let $u=\cos\theta;$ the new limits are the cosines of the old ones, and the minus sign in $du$ can reverse them."
>}}

In the following exercises, use a change of variables to show that each definite integral is equal to zero.

{{< multiplechoice
  question="$\int_0^{\sqrt{\pi}}t\cos\left(t^2\right)\sin\left(t^2\right)dt.$ With $u=\sin\left(t^2\right),$ which integral does it become?"
  answer="$\tfrac{1}{2}\int_0^0u\,du$"
  hint="Find $du,$ and convert both limits of integration to values of $u.$"
>}}
$\tfrac{1}{2}\int_0^0u\,du$
$\tfrac{1}{2}\int_0^{\sqrt{\pi}}u\,du$
$\int_0^0u\,du$
$\int_0^{\sqrt{\pi}}u\,du$
{{< /multiplechoice >}}

{{< multiplechoice
  question="$\int_0^1\tfrac{1-2t}{\left(1+\left(t-\tfrac{1}{2}\right)^2\right)}\,dt.$ With $u=1+\left(t-\tfrac{1}{2}\right)^2,$ which integral does it become?"
  answer="$-\int_{5/4}^{5/4}\tfrac{1}{u}\,du$"
  hint="Find $du,$ and convert both limits of integration to values of $u.$"
>}}
$-\int_0^1\tfrac{1}{u}\,du$
$\int_{5/4}^{5/4}\tfrac{1}{u}\,du$
$\int_0^1\tfrac{1}{u}\,du$
$-\int_{5/4}^{5/4}\tfrac{1}{u}\,du$
{{< /multiplechoice >}}

Find the area under the graph of $g(t)=\tfrac{t}{\left(1-t^2\right)^a}$ between $t=0$ and $t=x,$ where $0<x<1$ and $a>0$ is fixed. Evaluate the limit as $x\to1.$

{{< fillin
  question="Find the area under the graph of $g(t)$ between $t=0$ and $t=x.$ Enter the area in terms of $x$ and $a,$ for $a\ne1.$"
  answer="\frac{1}{2(1-a)}\left(1-(1-x^{2})^{1-a}\right)"
  answerDisplay="$\int_0^xg(t)\,dt=\tfrac{1}{2}\int_{u=1-x^2}^1\tfrac{du}{u^a}=\tfrac{1}{2(1-a)}\left(1-\left(1-x^2\right)^{1-a}\right)$"
  hint="Let $u=1-t^2,$ change the limits of integration, and apply the power rule to $u^{-a}.$"
>}}

{{< multiplechoice
  question="What is the limit of the area as $x\to1?$"
  answer="the limit is $\tfrac{1}{2(1-a)}$ if $a<1,$ and the limit diverges to $+\infty$ if $a\ge1$"
  hint="Decide, by the sign of the exponent $1-a,$ whether $\left(1-x^2\right)^{1-a}$ goes to $0$ or grows without bound as $x\to1.$"
>}}
the limit is $\tfrac{1}{2(a-1)}$ if $a<1,$ and the limit diverges to $+\infty$ if $a\ge1$
the limit is $\tfrac{1}{2(1-a)}$ if $a<1,$ and the limit diverges to $+\infty$ if $a\ge1$
the limit is $\tfrac{1}{2(a-1)}$ if $a>1,$ and the limit diverges to $+\infty$ if $a\le1$
the limit is $\tfrac{1}{2(1-a)}$ if $a>1,$ and the limit diverges to $+\infty$ if $a\le1$
{{< /multiplechoice >}}

The following graph is of a function of the form $f(t)=a\cos(nt)+b\cos(mt).$ Estimate the coefficients $a$ and $b$ and the frequency parameters $n$ and $m.$ Use these estimates to approximate $\int_0^{\pi/2}f(t)\,dt.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function of the given form for t from 0 to 2\u03c0, with tick marks every \u03c0/4 on the horizontal axis and every 1 from \u22123 to 3 on the vertical axis. The curve begins at (0, 1), falls to a low point of about \u22121.6 just after \u03c0/4, rises to a high point of about 2.6 between \u03c0/2 and 3\u03c0/4, falls to \u22123 at \u03c0, rises to about 2.6 between 5\u03c0/4 and 3\u03c0/2, falls to about \u22121.6 just before 7\u03c0/4, and ends at (2\u03c0, 1). It crosses the horizontal axis six times: between 0 and \u03c0/4, just before \u03c0/2, just after 3\u03c0/4, just before 5\u03c0/4, just after 3\u03c0/2, and between 7\u03c0/4 and 2\u03c0.","xMin":0,"xMax":6.9,"yMin":-3.5,"yMax":3.6,"xUnit":44,"yUnit":26,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":0.25,"xBareTicks":[0.25,0.75,1.25,1.75],"xTickSides":[{"at":0.5,"side":"se"},{"at":1.5,"side":"sw"}],"yTickStep":1,"xLabel":"t","yLabel":"y","polylines":[{"through":[[0.0,1.0],[0.0218,0.9967],[0.0436,0.9867],[0.0654,0.9701],[0.0873,0.947],[0.1091,0.9176],[0.1309,0.8818],[0.1527,0.84],[0.1745,0.7924],[0.1963,0.7391],[0.2182,0.6804],[0.24,0.6167],[0.2618,0.5482],[0.2836,0.4753],[0.3054,0.3984],[0.3272,0.3178],[0.3491,0.234],[0.3709,0.1473],[0.3927,0.0583],[0.4145,-0.0327],[0.4363,-0.1251],[0.4581,-0.2186],[0.48,-0.3125],[0.5018,-0.4065],[0.5236,-0.5],[0.5454,-0.5926],[0.5672,-0.6837],[0.589,-0.7729],[0.6109,-0.8597],[0.6327,-0.9436],[0.6545,-1.0242],[0.6763,-1.101],[0.6981,-1.1736],[0.7199,-1.2417],[0.7418,-1.3047],[0.7636,-1.3623],[0.7854,-1.4142],[0.8072,-1.4601],[0.829,-1.4996],[0.8508,-1.5324],[0.8727,-1.5584],[0.8945,-1.5773],[0.9163,-1.5889],[0.9381,-1.5932],[0.9599,-1.5898],[0.9817,-1.5789],[1.0036,-1.5603],[1.0254,-1.534],[1.0472,-1.5],[1.069,-1.4584],[1.0908,-1.4093],[1.1126,-1.3528],[1.1345,-1.2891],[1.1563,-1.2183],[1.1781,-1.1407],[1.1999,-1.0565],[1.2217,-0.966],[1.2435,-0.8696],[1.2654,-0.7676],[1.2872,-0.6603],[1.309,-0.5482],[1.3308,-0.4317],[1.3526,-0.3112],[1.3744,-0.1873],[1.3963,-0.0603],[1.4181,0.0691],[1.4399,0.2006],[1.4617,0.3334],[1.4835,0.4672],[1.5053,0.6013],[1.5272,0.7351],[1.549,0.8682],[1.5708,1.0],[1.5926,1.1299],[1.6144,1.2572],[1.6362,1.3816],[1.6581,1.5024],[1.6799,1.6192],[1.7017,1.7313],[1.7235,1.8383],[1.7453,1.9397],[1.7671,2.035],[1.789,2.1238],[1.8108,2.2057],[1.8326,2.2802],[1.8544,2.3471],[1.8762,2.4059],[1.898,2.4563],[1.9199,2.4981],[1.9417,2.531],[1.9635,2.5549],[1.9853,2.5695],[2.0071,2.5746],[2.0289,2.5703],[2.0508,2.5565],[2.0726,2.533],[2.0944,2.5],[2.1162,2.4575],[2.138,2.4055],[2.1598,2.3443],[2.1817,2.2739],[2.2035,2.1946],[2.2253,2.1066],[2.2471,2.0102],[2.2689,1.9057],[2.2907,1.7935],[2.3126,1.6739],[2.3344,1.5473],[2.3562,1.4142],[2.378,1.2751],[2.3998,1.1304],[2.4216,0.9806],[2.4435,0.8264],[2.4653,0.6681],[2.4871,0.5065],[2.5089,0.3422],[2.5307,0.1756],[2.5525,0.0075],[2.5744,-0.1616],[2.5962,-0.3309],[2.618,-0.5],[2.6398,-0.6681],[2.6616,-0.8346],[2.6834,-0.9989],[2.7053,-1.1604],[2.7271,-1.3185],[2.7489,-1.4725],[2.7707,-1.6219],[2.7925,-1.766],[2.8143,-1.9045],[2.8362,-2.0367],[2.858,-2.1621],[2.8798,-2.2802],[2.9016,-2.3907],[2.9234,-2.493],[2.9452,-2.5868],[2.9671,-2.6717],[2.9889,-2.7475],[3.0107,-2.8137],[3.0325,-2.8702],[3.0543,-2.9167],[3.0761,-2.953],[3.098,-2.9791],[3.1198,-2.9948],[3.1416,-3.0],[3.1634,-2.9948],[3.1852,-2.9791],[3.207,-2.953],[3.2289,-2.9167],[3.2507,-2.8702],[3.2725,-2.8137],[3.2943,-2.7475],[3.3161,-2.6717],[3.3379,-2.5868],[3.3598,-2.493],[3.3816,-2.3907],[3.4034,-2.2802],[3.4252,-2.1621],[3.447,-2.0367],[3.4688,-1.9045],[3.4907,-1.766],[3.5125,-1.6219],[3.5343,-1.4725],[3.5561,-1.3185],[3.5779,-1.1604],[3.5997,-0.9989],[3.6216,-0.8346],[3.6434,-0.6681],[3.6652,-0.5],[3.687,-0.3309],[3.7088,-0.1616],[3.7306,0.0075],[3.7525,0.1756],[3.7743,0.3422],[3.7961,0.5065],[3.8179,0.6681],[3.8397,0.8264],[3.8615,0.9806],[3.8834,1.1304],[3.9052,1.2751],[3.927,1.4142],[3.9488,1.5473],[3.9706,1.6739],[3.9924,1.7935],[4.0143,1.9057],[4.0361,2.0102],[4.0579,2.1066],[4.0797,2.1946],[4.1015,2.2739],[4.1233,2.3443],[4.1452,2.4055],[4.167,2.4575],[4.1888,2.5],[4.2106,2.533],[4.2324,2.5565],[4.2542,2.5703],[4.2761,2.5746],[4.2979,2.5695],[4.3197,2.5549],[4.3415,2.531],[4.3633,2.4981],[4.3851,2.4563],[4.407,2.4059],[4.4288,2.3471],[4.4506,2.2802],[4.4724,2.2057],[4.4942,2.1238],[4.516,2.035],[4.5379,1.9397],[4.5597,1.8383],[4.5815,1.7313],[4.6033,1.6192],[4.6251,1.5024],[4.6469,1.3816],[4.6688,1.2572],[4.6906,1.1299],[4.7124,1.0],[4.7342,0.8682],[4.756,0.7351],[4.7778,0.6013],[4.7997,0.4672],[4.8215,0.3334],[4.8433,0.2006],[4.8651,0.0691],[4.8869,-0.0603],[4.9087,-0.1873],[4.9306,-0.3112],[4.9524,-0.4317],[4.9742,-0.5482],[4.996,-0.6603],[5.0178,-0.7676],[5.0396,-0.8696],[5.0615,-0.966],[5.0833,-1.0565],[5.1051,-1.1407],[5.1269,-1.2183],[5.1487,-1.2891],[5.1705,-1.3528],[5.1924,-1.4093],[5.2142,-1.4584],[5.236,-1.5],[5.2578,-1.534],[5.2796,-1.5603],[5.3014,-1.5789],[5.3233,-1.5898],[5.3451,-1.5932],[5.3669,-1.5889],[5.3887,-1.5773],[5.4105,-1.5584],[5.4323,-1.5324],[5.4542,-1.4996],[5.476,-1.4601],[5.4978,-1.4142],[5.5196,-1.3623],[5.5414,-1.3047],[5.5632,-1.2417],[5.5851,-1.1736],[5.6069,-1.101],[5.6287,-1.0242],[5.6505,-0.9436],[5.6723,-0.8597],[5.6941,-0.7729],[5.716,-0.6837],[5.7378,-0.5926],[5.7596,-0.5],[5.7814,-0.4065],[5.8032,-0.3125],[5.825,-0.2186],[5.8469,-0.1251],[5.8687,-0.0327],[5.8905,0.0583],[5.9123,0.1473],[5.9341,0.234],[5.9559,0.3178],[5.9778,0.3984],[5.9996,0.4753],[6.0214,0.5482],[6.0432,0.6167],[6.065,0.6804],[6.0868,0.7391],[6.1087,0.7924],[6.1305,0.84],[6.1523,0.8818],[6.1741,0.9176],[6.1959,0.947],[6.2177,0.9701],[6.2396,0.9867],[6.2614,0.9967],[6.2832,1.0]]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Which function, with its estimated coefficients and frequency parameters, matches the graph above?"
  answer="$f(t)=2\cos(3t)-\cos(2t)$"
  hint="Read $f(0)=a+b$ and the value at $t=\pi$ off the graph, and count the turning points to estimate the frequencies."
>}}
$f(t)=2\cos(2t)-\cos(3t)$
$f(t)=2\cos(3t)+\cos(2t)$
$f(t)=2\cos(3t)-\cos(2t)$
$f(t)=2\cos(6t)-\cos(4t)$
{{< /multiplechoice >}}

{{< fillin
  question="Use these estimates to approximate $\int_0^{\pi/2}f(t)\,dt.$ Enter the exact value of the integral of the estimated function."
  answer="-\frac{2}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_0^{\pi/2}\left(2\cos(3t)-\cos(2t)\right)dt=-\tfrac{2}{3}$"
  hint="Integrate each cosine term of the estimated function, with a substitution for its multiple angle."
>}}

*Source note:* the source’s answer integrates the estimated function over $[0,\pi],$ where the exercise asks for the integral over $\left[0,\tfrac{\pi}{2}\right];$ the key here is the integral over $\left[0,\tfrac{\pi}{2}\right].$

---

<small>This section is adapted from [Calculus Volume 1, Section 5.5: Substitution](https://openstax.org/books/calculus-volume-1/pages/5-5-substitution) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Theorem and equation numbers are dropped, the pointer to the trigonometric example by number is reworded to point to the next example, and the checkpoints’ hints name the preceding example instead of its number; in the example on substitution with alteration, the period after “by $\tfrac{1}{2}$” is written as a comma. Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice, with the [T] technology marker dropped: the stray “2.” that opens the chain-rule exercise is dropped; the identity exercises ask for $f(u)$, and the verification by differentiation and the $du$ that one answer also prints are not asked; of the left-Riemann-sum exercises, the one over $[-1,1]$ asks for the exact answer only; the exercises evaluated with $C=0$ ask for the general antiderivative with its $+C,$ do not ask for the graphs or for the value of $C,$ and ask instead whether a value of $C$ can be found, as yes or no, and their instruction line is reworded to ask what the items ask, and the antiderivative of $\tfrac{\sin x}{\cos^3x}$ is not asked, since the trigonometric example above works it; the substitution question asks yes or no, and its reason is not asked; the show-that-it-is-zero exercises ask which integral the source’s substitution gives; the average-value exercise is a self-check; the substitution question, the average-value exercise, and the ellipse exercise stand directly under their objective, apart from the instruction lines that do not govern them; the area exercise with $g(t)$ asks for the area, for $a\ne1,$ and then for its limit among four descriptions; the ellipse exercise asks which integral the substitution gives; and in the last exercise the graph is drawn as an apfigure spec on the source window, the form is written $f(t)$ where the source writes $f(x),$ the estimates are asked as one choice among functions, and the integral is keyed over $\left[0,\tfrac{\pi}{2}\right],$ the interval the exercise asks for, where the source’s answer integrates over $[0,\pi].$ A heading is added above the part on indefinite integrals. In the introductory problem the original expression in $x$ is put back for $u,$ where the source says it is put back “for $x$”; $du$ is called the differential of the chosen expression, with a source note; the integrand $\sqrt{u}+\tfrac{1}{\sqrt{u}}$ is set in parentheses; and the hint to the checkpoint on $\int\cos^3t\sin t\,dt$ points to the trigonometric example, whose method it needs, where the source points to the example just before it.</small>
