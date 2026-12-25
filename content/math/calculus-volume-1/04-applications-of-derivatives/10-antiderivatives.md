---
title: Antiderivatives
description: >-
  Antiderivatives and the general form of an antiderivative, indefinite
  integrals and their notation, the power rule for integrals, and
  initial-value problems — adapted from OpenStax Calculus Volume 1,
  Section 4.10.
source_section: "4.10"
weight: 10
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the general antiderivative of a given function.
- Explain the terms and notation used for an indefinite integral.
- State the power rule for integrals.
- Use antidifferentiation to solve simple initial-value problems.
{{< /callout >}}

At this point, we have seen how to calculate derivatives of many functions and have been introduced to a variety of their applications. We now ask a question that turns this process around: Given a function $f,$ how do we find a function with the derivative $f$ and why would we be interested in such a function?

We answer the first part of this question by defining antiderivatives. The antiderivative of a function $f$ is a function with a derivative $f.$ Why are we interested in antiderivatives? The need for antiderivatives arises in many situations, and we look at various examples throughout the remainder of the text. Here we examine one specific example that involves rectilinear motion. In our examination of rectilinear motion in [Derivatives](/math/calculus-volume-1/03-derivatives/), we showed that given a position function $s(t)$ of an object, then its velocity function $v(t)$ is the derivative of $s(t)$—that is, $v(t)=s'(t).$ Furthermore, the acceleration $a(t)$ is the derivative of the velocity $v(t)$—that is, $a(t)=v'(t)=s''(t).$ Now suppose we are given an acceleration function $a,$ but not the velocity function $v$ or the position function $s.$ Since $a(t)=v'(t),$ determining the velocity function requires us to find an antiderivative of the acceleration function. Then, since $v(t)=s'(t),$ determining the position function requires us to find an antiderivative of the velocity function. Rectilinear motion is just one case in which the need for antiderivatives arises. We will see many more examples throughout the remainder of the text. For now, let’s look at the terminology and notation for antiderivatives, and determine the antiderivatives for several types of functions. We examine various techniques for finding antiderivatives of more complicated functions later in the text (see [Techniques of Integration](/math/calculus-volume-2/03-techniques-of-integration/) in Volume 2).

## The Reverse of Differentiation

At this point, we know how to find derivatives of various functions. We now ask the opposite question. Given a function $f,$ how can we find a function with derivative $f?$ If we can find a function $F$ with derivative $f,$ we call $F$ an antiderivative of $f.$

{{< callout type="info" >}}
**Definition.** A function $F$ is an **antiderivative** of the function $f$ if

$$F'(x)=f(x)$$

for all $x$ in the domain of $f.$
{{< /callout >}}

Consider the function $f(x)=2x.$ Knowing the power rule of differentiation, we conclude that $F(x)=x^2$ is an antiderivative of $f$ since $F'(x)=2x.$ Are there any other antiderivatives of $f?$ Yes; since the derivative of any constant $C$ is zero, $x^2+C$ is also an antiderivative of $2x.$ Therefore, $x^2+5$ and $x^2-\sqrt{2}$ are also antiderivatives. Are there any others that are not of the form $x^2+C$ for some constant $C?$ The answer is no. From Corollary $2$ of the Mean Value Theorem, we know that if $F$ and $G$ are differentiable functions such that $F'(x)=G'(x),$ then $F(x)-G(x)=C$ for some constant $C.$ This fact leads to the following important theorem.

{{< callout type="info" >}}
**General Form of an Antiderivative**

Let $F$ be an antiderivative of $f$ over an interval $I.$ Then,

i. for each constant $C,$ the function $F(x)+C$ is also an antiderivative of $f$ over $I;$

ii. if $G$ is an antiderivative of $f$ over $I,$ there is a constant $C$ for which $G(x)=F(x)+C$ over $I.$

In other words, the most general form of the antiderivative of $f$ over $I$ is $F(x)+C.$
{{< /callout >}}

We use this fact and our knowledge of derivatives to find all the antiderivatives for several functions.

### Example: Finding Antiderivatives

For each of the following functions, find all antiderivatives.

a. $f(x)=3x^2$

b. $f(x)=\tfrac{1}{x}$

c. $f(x)=\cos x$

d. $f(x)=e^x$

**Solution**

a. Because

$$\tfrac{d}{dx}(x^3)=3x^2$$

then $F(x)=x^3$ is an antiderivative of $3x^2.$ Therefore, every antiderivative of $3x^2$ is of the form $x^3+C$ for some constant $C,$ and every function of the form $x^3+C$ is an antiderivative of $3x^2.$

b. Let $F(x)=\ln\lvert x\rvert.$ For $x>0,$ $F(x)=\ln(x)$ and

$$\tfrac{d}{dx}(\ln x)=\tfrac{1}{x}.$$

For $x<0,$ $F(x)=\ln(-x)$ and

$$\tfrac{d}{dx}(\ln(-x))=-\tfrac{1}{-x}=\tfrac{1}{x}.$$

Therefore,

$$\tfrac{d}{dx}(\ln\lvert x\rvert)=\tfrac{1}{x}.$$

Thus, $F(x)=\ln\lvert x\rvert$ is an antiderivative of $\tfrac{1}{x}.$ Therefore, every antiderivative of $\tfrac{1}{x}$ is of the form $\ln\lvert x\rvert+C$ for some constant $C$ and every function of the form $\ln\lvert x\rvert+C$ is an antiderivative of $\tfrac{1}{x}.$

c. We have

$$\tfrac{d}{dx}(\sin x)=\cos x,$$

so $F(x)=\sin x$ is an antiderivative of $\cos x.$ Therefore, every antiderivative of $\cos x$ is of the form $\sin x+C$ for some constant $C$ and every function of the form $\sin x+C$ is an antiderivative of $\cos x.$

d. Since

$$\tfrac{d}{dx}(e^x)=e^x,$$

then $F(x)=e^x$ is an antiderivative of $e^x.$ Therefore, every antiderivative of $e^x$ is of the form $e^x+C$ for some constant $C$ and every function of the form $e^x+C$ is an antiderivative of $e^x.$

{{< fillin
  question="Find all antiderivatives of $f(x)=\sin x.$"
  answer="-\cos x+C"
  answerForm="plus-constant"
  answerDisplay="$-\cos x+C$"
  hint="What function has a derivative of $\sin x?$"
>}}

## Indefinite Integrals

We now look at the formal notation used to represent antiderivatives and examine some of their properties. These properties allow us to find antiderivatives of more complicated functions. Given a function $f,$ we use the notation $f'(x)$ or $\tfrac{df}{dx}$ to denote the derivative of $f.$ Here we introduce notation for antiderivatives. If $F$ is an antiderivative of $f,$ we say that $F(x)+C$ is the most general antiderivative of $f$ and write

$$\int f(x)\,dx=F(x)+C.$$

The symbol $\int$ is called an *integral sign*, and $\int f(x)\,dx$ is called the indefinite integral of $f.$

{{< callout type="info" >}}
**Definition.** Given a function $f,$ the **indefinite integral** of $f,$ denoted

$$\int f(x)\,dx,$$

is the most general antiderivative of $f.$ If $F$ is an antiderivative of $f,$ then

$$\int f(x)\,dx=F(x)+C.$$

The expression $f(x)$ is called the *integrand* and the variable $x$ is the *variable of integration*.
{{< /callout >}}

Given the terminology introduced in this definition, the act of finding the antiderivatives of a function $f$ is usually referred to as *integrating* $f.$

For a function $f$ and an antiderivative $F,$ the functions $F(x)+C,$ where $C$ is any real number, are often referred to as *the family of antiderivatives of* $f.$ For example, since $x^2$ is an antiderivative of $2x$ and any antiderivative of $2x$ is of the form $x^2+C,$ we write

$$\int 2x\,dx=x^2+C.$$

The collection of all functions of the form $x^2+C,$ where $C$ is any real number, is known as the *family of antiderivatives of* $2x.$ The figure below shows a graph of this family of antiderivatives.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = x² + 2, y = x² + 1, y = x², y = x² − 1, and y = x² − 2: five parabolas opening upward, one inside the next, with their lowest points on the y-axis at 2, 1, 0, −1, and −2. Each is drawn up to a height of about 4.5. The parabola y = x² − 1 crosses the x-axis at −1 and 1, and y = x² − 2 crosses it at about −1.41 and 1.41.","xMin":-4.3,"xMax":4.4,"yMin":-2.6,"yMax":4.9,"unit":74.0,"maxWidth":644,"grid":false,"tickLabels":true,"tickStep":1,"quadratics":[{"a":1,"c":2,"from":-1.5811,"to":1.5811,"arrows":false},{"a":1,"c":1,"from":-1.8708,"to":1.8708,"arrows":false},{"a":1,"c":0,"from":-2.1213,"to":2.1213,"arrows":false},{"a":1,"c":-1,"from":-2.3452,"to":2.3452,"arrows":false},{"a":1,"c":-2,"from":-2.5495,"to":2.5495,"arrows":false}],"xMarks":[{"at":-3.5},{"at":-2.5},{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5},{"at":2.5},{"at":3.5}],"yMarks":[{"at":-2.5},{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5},{"at":2.5},{"at":3.5},{"at":4.5}],"texts":[{"at":[0.06,2.7199999999999998],"text":"y = x² + 2","italic":true,"fontSize":11},{"at":[0.06,1.72],"text":"y = x² + 1","italic":true,"fontSize":11},{"at":[0.06,0.72],"text":"y = x²","italic":true,"fontSize":11},{"at":[0.06,-0.28],"text":"y = x² − 1","italic":true,"fontSize":11},{"at":[0.06,-1.28],"text":"y = x² − 2","italic":true,"fontSize":11}]}
{{< /apfigure >}}

*The family of antiderivatives of $2x$ consists of all functions of the form $x^2+C,$ where $C$ is any real number.*

For some functions, evaluating indefinite integrals follows directly from properties of derivatives. For example, for $n\ne-1,$

$$\int x^n\,dx=\tfrac{x^{n+1}}{n+1}+C,$$

which comes directly from

$$\tfrac{d}{dx}\left(\tfrac{x^{n+1}}{n+1}\right)=(n+1)\tfrac{x^n}{n+1}=x^n.$$

This fact is known as *the power rule for integrals*.

{{< callout type="info" >}}
**Power Rule for Integrals**

For $n\ne-1,$

$$\int x^n\,dx=\tfrac{x^{n+1}}{n+1}+C.$$
{{< /callout >}}

Evaluating indefinite integrals for some other functions is also a straightforward calculation. The following table lists the indefinite integrals for several common functions.

| Differentiation Formula | Indefinite Integral |
| :--- | :--- |
| $\tfrac{d}{dx}(k)=0$ | $\int k\,dx=\int kx^0\,dx=kx+C$ |
| $\tfrac{d}{dx}(x^n)=nx^{n-1}$ | $\int x^n\,dx=\tfrac{x^{n+1}}{n+1}+C$ for $n\ne-1$ |
| $\tfrac{d}{dx}(\ln\lvert x\rvert)=\tfrac{1}{x}$ | $\int\tfrac{1}{x}\,dx=\ln\lvert x\rvert+C$ |
| $\tfrac{d}{dx}(e^x)=e^x$ | $\int e^x\,dx=e^x+C$ |
| $\tfrac{d}{dx}(\sin x)=\cos x$ | $\int\cos x\,dx=\sin x+C$ |
| $\tfrac{d}{dx}(\cos x)=-\sin x$ | $\int\sin x\,dx=-\cos x+C$ |
| $\tfrac{d}{dx}(\tan x)=\sec^2x$ | $\int\sec^2x\,dx=\tan x+C$ |
| $\tfrac{d}{dx}(\csc x)=-\csc x\cot x$ | $\int\csc x\cot x\,dx=-\csc x+C$ |
| $\tfrac{d}{dx}(\sec x)=\sec x\tan x$ | $\int\sec x\tan x\,dx=\sec x+C$ |
| $\tfrac{d}{dx}(\cot x)=-\csc^2x$ | $\int\csc^2x\,dx=-\cot x+C$ |
| $\tfrac{d}{dx}(\sin^{-1}x)=\tfrac{1}{\sqrt{1-x^2}}$ | $\int\tfrac{1}{\sqrt{1-x^2}}\,dx=\sin^{-1}x+C$ |
| $\tfrac{d}{dx}(\tan^{-1}x)=\tfrac{1}{1+x^2}$ | $\int\tfrac{1}{1+x^2}\,dx=\tan^{-1}x+C$ |
| $\tfrac{d}{dx}(\sec^{-1}\lvert x\rvert)=\tfrac{1}{x\sqrt{x^2-1}}$ | $\int\tfrac{1}{x\sqrt{x^2-1}}\,dx=\sec^{-1}\lvert x\rvert+C$ |

*Integration Formulas*

*Source note:* the source’s last row has $\sec^{-1}x$ in both columns, which is right only for $x>1;$ with $\lvert x\rvert$ both formulas also hold for $x<-1.$

From the definition of indefinite integral of $f,$ we know

$$\int f(x)\,dx=F(x)+C$$

if and only if $F$ is an antiderivative of $f.$ Therefore, when claiming that

$$\int f(x)\,dx=F(x)+C$$

it is important to check whether this statement is correct by verifying that $F'(x)=f(x).$

### Example: Verifying an Indefinite Integral

Each of the following statements is of the form $\int f(x)\,dx=F(x)+C.$ Verify that each statement is correct by showing that $F'(x)=f(x).$

a. $\int(x+e^x)\,dx=\tfrac{x^2}{2}+e^x+C$

b. $\int xe^x\,dx=xe^x-e^x+C$

**Solution**

a. Since

$$\tfrac{d}{dx}\left(\tfrac{x^2}{2}+e^x+C\right)=x+e^x,$$

the statement

$$\int(x+e^x)\,dx=\tfrac{x^2}{2}+e^x+C$$

is correct.

Note that we are verifying an indefinite integral for a sum. Furthermore, $\tfrac{x^2}{2}$ and $e^x$ are antiderivatives of $x$ and $e^x,$ respectively, and the sum of the antiderivatives is an antiderivative of the sum. We discuss this fact again later in this section.

b. Using the product rule, we see that

$$\tfrac{d}{dx}(xe^x-e^x+C)=e^x+xe^x-e^x=xe^x.$$

Therefore, the statement

$$\int xe^x\,dx=xe^x-e^x+C$$

is correct.

Note that we are verifying an indefinite integral for a product. The antiderivative $xe^x-e^x$ is not a product of the antiderivatives. Furthermore, the product of antiderivatives, $x^2e^x/2$ is not an antiderivative of $xe^x$ since

$$\tfrac{d}{dx}\left(\tfrac{x^2e^x}{2}\right)=xe^x+\tfrac{x^2e^x}{2}\ne xe^x.$$

In general, the product of antiderivatives is not an antiderivative of a product.

{{< selfcheck question="Verify that $\int x\cos x\,dx=x\sin x+\cos x+C.$" hint="Calculate $\tfrac{d}{dx}(x\sin x+\cos x+C).$" >}}
$$\tfrac{d}{dx}(x\sin x+\cos x+C)=\sin x+x\cos x-\sin x=x\cos x$$
===CHECKS===
sin x + x cos x − sin x = x cos x
{{< /selfcheck >}}

In the table of integration formulas above, we listed the indefinite integrals for many elementary functions. Let’s now turn our attention to evaluating indefinite integrals for more complicated functions. For example, consider finding an antiderivative of a sum $f+g.$ In part a. of the example on verifying an indefinite integral we showed that an antiderivative of the sum $x+e^x$ is given by the sum $\left(\tfrac{x^2}{2}\right)+e^x$—that is, an antiderivative of a sum is given by a sum of antiderivatives. This result was not specific to this example. In general, if $F$ and $G$ are antiderivatives of any functions $f$ and $g,$ respectively, then

$$\tfrac{d}{dx}(F(x)+G(x))=F'(x)+G'(x)=f(x)+g(x).$$

Therefore, $F(x)+G(x)$ is an antiderivative of $f(x)+g(x)$ and we have

$$\int(f(x)+g(x))\,dx=F(x)+G(x)+C.$$

Similarly,

$$\int(f(x)-g(x))\,dx=F(x)-G(x)+C.$$

In addition, consider the task of finding an antiderivative of $kf(x),$ where $k$ is any real number. Since

$$\tfrac{d}{dx}(kF(x))=k\tfrac{d}{dx}F(x)=kf(x)$$

for any real number $k,$ we conclude that

$$\int kf(x)\,dx=kF(x)+C.$$

*Source note:* the source prints the derivative above as $\tfrac{d}{dx}(kf(x))=k\tfrac{d}{dx}F(x)=kf'(x);$ since $F$ is the antiderivative of $f,$ it reads $\tfrac{d}{dx}(kF(x))=k\tfrac{d}{dx}F(x)=kf(x)$ here.

These properties are summarized next.

{{< callout type="info" >}}
**Properties of Indefinite Integrals**

Let $F$ and $G$ be antiderivatives of $f$ and $g,$ respectively, and let $k$ be any real number.

Sums and Differences

$$\int(f(x)\pm g(x))\,dx=F(x)\pm G(x)+C$$

Constant Multiples

$$\int kf(x)\,dx=kF(x)+C$$
{{< /callout >}}

From this theorem, we can evaluate any integral involving a sum, difference, or constant multiple of functions with antiderivatives that are known. Evaluating integrals involving products, quotients, or compositions is more complicated (see part b. of the example on verifying an indefinite integral for an example involving an antiderivative of a product.) We look at and address integrals involving these more complicated functions in [Integration](/math/calculus-volume-1/05-integration/). In the next example, we examine how to use this theorem to calculate the indefinite integrals of several functions.

### Example: Evaluating Indefinite Integrals

Evaluate each of the following indefinite integrals:

a. $\int(5x^3-7x^2+3x+4)\,dx$

b. $\int\tfrac{x^2+4\sqrt[3]{x}}{x}\,dx$

c. $\int\tfrac{4}{1+x^2}\,dx$

d. $\int\tan x\cos x\,dx$

**Solution**

a. Using the properties of indefinite integrals above, we can integrate each of the four terms in the integrand separately. We obtain

$$\int(5x^3-7x^2+3x+4)\,dx=\int5x^3\,dx-\int7x^2\,dx+\int3x\,dx+\int4\,dx.$$

From the second part of the properties of indefinite integrals, each coefficient can be written in front of the integral sign, which gives

$$\begin{aligned}&\int5x^3\,dx-\int7x^2\,dx+\int3x\,dx+\int4\,dx\\[6pt]&\qquad=5\int x^3\,dx-7\int x^2\,dx+3\int x\,dx+4\int1\,dx.\end{aligned}$$

Using the power rule for integrals, we conclude that

$$\int(5x^3-7x^2+3x+4)\,dx=\tfrac{5}{4}x^4-\tfrac{7}{3}x^3+\tfrac{3}{2}x^2+4x+C.$$

b. Rewrite the integrand as

$$\tfrac{x^2+4\sqrt[3]{x}}{x}=\tfrac{x^2}{x}+\tfrac{4\sqrt[3]{x}}{x}.$$

Then, to evaluate the integral, integrate each of these terms separately. Using the power rule, we have

$$\begin{aligned}\int\left(x+\tfrac{4}{x^{2/3}}\right)dx&=\int x\,dx+4\int x^{-2/3}\,dx\\[4pt]&=\tfrac{1}{2}x^2+4\tfrac{1}{\left(\tfrac{-2}{3}\right)+1}x^{(-2/3)+1}+C\\[4pt]&=\tfrac{1}{2}x^2+12x^{1/3}+C.\end{aligned}$$

c. Using the properties of indefinite integrals, write the integral as

$$4\int\tfrac{1}{1+x^2}\,dx.$$

Then, use the fact that $\tan^{-1}(x)$ is an antiderivative of $\tfrac{1}{(1+x^2)}$ to conclude that

$$\int\tfrac{4}{1+x^2}\,dx=4\tan^{-1}(x)+C.$$

d. Rewrite the integrand as

$$\tan x\cos x=\tfrac{\sin x}{\cos x}\cos x=\sin x.$$

Therefore,

$$\int\tan x\cos x\,dx=\int\sin x\,dx=-\cos x+C.$$

*Source note:* the source prints both integrals in this line without $dx$; it is added here.

{{< fillin
  question="Evaluate $\int(4x^3-5x^2+x-7)\,dx.$"
  answer="x^{4}-\frac{5}{3}x^{3}+\frac{1}{2}x^{2}-7x+C"
  answerForm="plus-constant"
  answerDisplay="$x^4-\tfrac{5}{3}x^3+\tfrac{1}{2}x^2-7x+C$"
  hint="Integrate each term in the integrand separately, making use of the power rule."
>}}

## Initial-Value Problems

We look at techniques for integrating a large variety of functions involving products, quotients, and compositions later in the text. Here we turn to one common use for antiderivatives that arises often in many applications: solving differential equations.

A *differential equation* is an equation that relates an unknown function and one or more of its derivatives. The equation

$$\tfrac{dy}{dx}=f(x)$$

is a simple example of a differential equation. Solving this equation means finding a function $y$ with a derivative $f.$ Therefore, the solutions of this equation are the antiderivatives of $f.$ If $F$ is one antiderivative of $f,$ every function of the form $y=F(x)+C$ is a solution of that differential equation. For example, the solutions of

$$\tfrac{dy}{dx}=6x^2$$

are given by

$$y=\int6x^2\,dx=2x^3+C.$$

Sometimes we are interested in determining whether a particular solution curve passes through a certain point $(x_0,y_0)$—that is, $y(x_0)=y_0.$ The problem of finding a function $y$ that satisfies a differential equation

$$\tfrac{dy}{dx}=f(x)$$

with the additional condition

$$y(x_0)=y_0$$

is an example of an **initial-value problem**. The condition $y(x_0)=y_0$ is known as an *initial condition*. For example, looking for a function $y$ that satisfies the differential equation

$$\tfrac{dy}{dx}=6x^2$$

and the initial condition

$$y(1)=5$$

is an example of an initial-value problem. Since the solutions of the differential equation are $y=2x^3+C,$ to find a function $y$ that also satisfies the initial condition, we need to find $C$ such that $y(1)=2(1)^3+C=5.$ From this equation, we see that $C=3,$ and we conclude that $y=2x^3+3$ is the solution of this initial-value problem as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = 2x³ + 6, y = 2x³ + 3, y = 2x³, and y = 2x³ − 3: four cubic curves of the same shape, each rising from a height of about −4 to a height of 8 and levelling off where it crosses the y-axis, at 6, 3, 0, and −3. A dot marks the point (1, 5) on the curve y = 2x³ + 3.","xMin":-4.3,"xMax":4.4,"yMin":-4.5,"yMax":8.6,"xUnit":70.0,"yUnit":35.0,"maxWidth":609,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"cubics":[{"a":2,"b":0,"c":0,"d":6,"from":-1.71,"to":1.0,"arrows":false},{"a":2,"b":0,"c":0,"d":3,"from":-1.518,"to":1.357,"arrows":false},{"a":2,"b":0,"c":0,"d":0,"from":-1.26,"to":1.587,"arrows":false},{"a":2,"b":0,"c":0,"d":-3,"from":-0.794,"to":1.765,"arrows":false}],"points":[{"at":[1,5]}],"xMarks":[{"at":-3.5},{"at":-2.5},{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5},{"at":2.5},{"at":3.5}],"yMarks":[{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5},{"at":7}],"texts":[{"at":[-0.08,6.45],"text":"y = 2x³ + 6","italic":true,"anchor":"end"},{"at":[-0.06,3.22],"text":"y = 2x³ + 3","italic":true,"anchor":"end"},{"at":[-0.06,0.4],"text":"y = 2x³","italic":true,"anchor":"end"},{"at":[0.08,-3.55],"text":"y = 2x³ − 3","italic":true}]}
{{< /apfigure >}}

*Some of the solution curves of the differential equation $\tfrac{dy}{dx}=6x^2$ are displayed. The function $y=2x^3+3$ satisfies the differential equation and the initial condition $y(1)=5.$*

### Example: Solving an Initial-Value Problem

Solve the initial-value problem

$$\tfrac{dy}{dx}=\sin x,\ y(0)=5.$$

**Solution**

First we need to solve the differential equation. If $\tfrac{dy}{dx}=\sin x,$ then

$$y=\int\sin(x)\,dx=-\cos x+C.$$

Next we need to look for a solution $y$ that satisfies the initial condition. The initial condition $y(0)=5$ means we need a constant $C$ such that $-\cos(0)+C=5.$ Therefore,

$$C=5+\cos(0)=6.$$

*Source note:* the source writes the condition as $-\cos x+C=5;$ the initial condition is at $x=0,$ so it reads $-\cos(0)+C=5$ here.

The solution of the initial-value problem is $y=-\cos x+6.$

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dx}=3x^{-2},$ $y(1)=2.$ Enter the answer in terms of $x.$"
  answer="-\frac{3}{x}+5"
  answerDisplay="$y=-\tfrac{3}{x}+5$"
  hint="Find all antiderivatives of $f(x)=3x^{-2}.$"
>}}

Initial-value problems arise in many applications. Next we consider a problem in which a driver applies the brakes in a car. We are interested in how long it takes for the car to stop. Recall that the velocity function $v(t)$ is the derivative of a position function $s(t),$ and the acceleration $a(t)$ is the derivative of the velocity function. In earlier examples in the text, we could calculate the velocity from the position and then compute the acceleration from the velocity. In the next example we work the other way around. Given an acceleration function, we calculate the velocity function. We then use the velocity function to determine the position function.

### Example: Decelerating Car

A car is traveling at the rate of $88$ ft/sec ($60$ mph) when the brakes are applied. The car begins decelerating at a constant rate of $15$ ft/sec².

a. How many seconds elapse before the car stops?

b. How far does the car travel during that time?

**Solution**

a. First we introduce variables for this problem. Let $t$ be the time (in seconds) after the brakes are first applied. Let $a(t)$ be the acceleration of the car (in feet per second squared) at time $t.$ Let $v(t)$ be the velocity of the car (in feet per second) at time $t.$ Let $s(t)$ be the car’s position (in feet) beyond the point where the brakes are applied at time $t.$

*Source note:* the source reads “feet per seconds squared”; corrected to “feet per second squared.”

The car is traveling at a rate of $88\text{ ft/sec}.$ Therefore, the initial velocity is $v(0)=88$ ft/sec. Since the car is decelerating, the acceleration is

$$a(t)=-15\text{ ft/s}^2.$$

The acceleration is the derivative of the velocity,

$$v'(t)=-15.$$

Therefore, we have an initial-value problem to solve:

$$v'(t)=-15,\ v(0)=88.$$

Integrating, we find that

$$v(t)=-15t+C.$$

Since $v(0)=88,$ $C=88.$ Thus, the velocity function is

$$v(t)=-15t+88.$$

To find how long it takes for the car to stop, we need to find the time $t$ such that the velocity is zero. Solving $-15t+88=0,$ we obtain $t=\tfrac{88}{15}$ sec.

b. To find how far the car travels during this time, we need to find the position of the car after $\tfrac{88}{15}$ sec. We know the velocity $v(t)$ is the derivative of the position $s(t).$ Consider the initial position to be $s(0)=0.$ Therefore, we need to solve the initial-value problem

$$s'(t)=-15t+88,\ s(0)=0.$$

Integrating, we have

$$s(t)=-\tfrac{15}{2}t^2+88t+C.$$

Since $s(0)=0,$ the constant is $C=0.$ Therefore, the position function is

$$s(t)=-\tfrac{15}{2}t^2+88t.$$

After $t=\tfrac{88}{15}$ sec, the position is $s\left(\tfrac{88}{15}\right)\approx258.133$ ft.

{{< fillin
  question="Suppose the car in the example above, still decelerating at $15$ ft/sec², is traveling at the rate of $44$ ft/sec when the brakes are applied. How long does it take for the car to stop? Enter the time in seconds. Round to 2 decimal places."
  answer="2.93"
  answerForm="decimal"
  answerDisplay="$2.93$ sec"
  hint="$v(t)=-15t+44.$"
>}}

{{< fillin
  question="Suppose the car in the example above, still decelerating at $15$ ft/sec², is traveling at the rate of $44$ ft/sec when the brakes are applied. How far will the car travel? Enter the distance in feet. Round to 1 decimal place."
  answer="64.5"
  answerForm="decimal"
  answerDisplay="$64.5$ ft"
  hint="$v(t)=-15t+44.$"
>}}

## Key concepts

- If $F$ is an antiderivative of $f,$ then every antiderivative of $f$ is of the form $F(x)+C$ for some constant $C.$
- Solving the initial-value problem

  $$\tfrac{dy}{dx}=f(x),\ y(x_0)=y_0$$

  requires us first to find the set of antiderivatives of $f$ and then to look for the particular antiderivative that also satisfies the initial condition.

## Key terms

- **antiderivative** — a function $F$ such that $F'(x)=f(x)$ for all $x$ in the domain of $f$ is an antiderivative of $f$
- **indefinite integral** — the most general antiderivative of $f(x)$ is the indefinite integral of $f;$ we use the notation $\int f(x)\,dx$ to denote the indefinite integral of $f$
- **initial-value problem** — a problem that requires finding a function $y$ that satisfies the differential equation $\tfrac{dy}{dx}=f(x)$ together with the initial condition $y(x_0)=y_0$

## Practice

### Find the general antiderivative of a given function

{{< fillin
  question="Find the general form for the antiderivative of the function $f(x)=e^x-3x^2+\sin x.$"
  answer="e^{x}-x^{3}-\cos(x)+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=e^x-x^3-\cos(x)+C$"
  hint="Antidifferentiate term by term, using the table of integration formulas and the power rule for integrals."
>}}

{{< fillin
  question="Find the general form for the antiderivative of the function $f(x)=x-1+4\sin(2x).$"
  answer="\frac{x^{2}}{2}-x-2\cos(2x)+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=\tfrac{x^2}{2}-x-2\cos(2x)+C$"
  hint="Antidifferentiate term by term; for $4\sin(2x),$ guess a multiple of $\cos(2x)$ and differentiate the guess to fix its coefficient."
>}}

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=\sec^2(x)+1.$"
  answer="x+\tan(x)+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=x+\tan(x)+C$"
  hint="Find each term in the table of integration formulas."
>}}

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=\sin^2(x)\cos(x).$"
  answer="\frac{1}{3}\sin^{3}(x)+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=\tfrac{1}{3}\sin^3(x)+C$"
  hint="Reverse the chain rule: $\cos(x)$ is the derivative of $\sin(x),$ so try a power of $\sin(x)$ and differentiate the guess."
>}}

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=\tfrac{1}{2}\csc^2(x)+\tfrac{1}{x^2}.$"
  answer="-\frac{1}{2}\cot(x)-\frac{1}{x}+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=-\tfrac{1}{2}\cot(x)-\tfrac{1}{x}+C$"
  hint="Use the table row for $\csc^2x$ and the power rule for integrals with $x^{-2}.$"
>}}

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=4\csc x\cot x-\sec x\tan x.$"
  answer="-\sec x-4\csc x+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=-\sec x-4\csc x+C$"
  hint="Use the table rows for $\csc x\cot x$ and $\sec x\tan x,$ keeping each coefficient."
>}}

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=\tfrac{1}{2}e^{-4x}+\sin x.$"
  answer="-\frac{1}{8}e^{-4x}-\cos x+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=-\tfrac{1}{8}e^{-4x}-\cos x+C$"
  hint="Guess an antiderivative of $e^{-4x}$ of the form $ke^{-4x}$ and differentiate the guess to find $k.$"
>}}

### Explain the terms and notation used for an indefinite integral

{{< fillin
  question="A function $F$ is an antiderivative of $f$ when $F'(x)=f(x).$ To show that $F(x)=5x^3+2x^2+3x+1$ is an antiderivative of a function $f(x),$ find $F'(x).$"
  answer="15x^{2}+4x+3"
  answerDisplay="$F'(x)=15x^2+4x+3$"
  hint="Differentiate term by term with the power rule."
>}}

{{< fillin
  question="A function $F$ is an antiderivative of $f$ when $F'(x)=f(x).$ To show that $F(x)=x^2e^x$ is an antiderivative of a function $f(x),$ find $F'(x).$"
  answer="2xe^{x}+x^{2}e^{x}"
  answerDisplay="$F'(x)=2xe^x+x^2e^x$"
  hint="Use the product rule."
>}}

{{< fillin
  question="Evaluate the integral $\int\tfrac{3x^2+2}{x^2}\,dx.$"
  answer="3x-\frac{2}{x}+C"
  answerForm="plus-constant"
  answerDisplay="$3x-\tfrac{2}{x}+C$"
  hint="Divide each term of the numerator by $x^2,$ then integrate term by term."
>}}

{{< fillin
  question="Evaluate the integral $\int\tfrac{14x^3+2x+1}{x^3}\,dx.$"
  answer="14x-\frac{2}{x}-\frac{1}{2x^{2}}+C"
  answerForm="plus-constant"
  answerDisplay="$14x-\tfrac{2}{x}-\tfrac{1}{2x^2}+C$"
  hint="Divide each term of the numerator by $x^3,$ then integrate term by term."
>}}

{{< multiplechoice
  question="Determine whether the statement is true or false: If $f(x)$ is the antiderivative of $v(x),$ then $2f(x)$ is the antiderivative of $2v(x).$"
  answer="true"
  hint="Differentiate the proposed antiderivative and compare the result with the proposed integrand."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the statement is true or false: If $f(x)$ is the antiderivative of $v(x),$ then $f(x)+1$ is the antiderivative of $v(x)+1.$"
  answer="false"
  hint="Differentiate the proposed antiderivative and compare the result with the proposed integrand."
>}}
true
false
{{< /multiplechoice >}}

### State the power rule for integrals

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=x+12x^2.$"
  answer="\frac{1}{2}x^{2}+4x^{3}+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=\tfrac{1}{2}x^2+4x^3+C$"
  hint="Apply the power rule for integrals to each term."
>}}

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=(\sqrt{x})^3.$"
  answer="\frac{2}{5}(\sqrt{x})^{5}+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=\tfrac{2}{5}(\sqrt{x})^5+C$"
  hint="Write $(\sqrt{x})^3$ as a power of $x,$ then apply the power rule for integrals."
>}}

{{< fillin
  question="Find the general form for the antiderivative $F(x)$ of the function $f(x)=\tfrac{x^{1/3}}{x^{2/3}}.$"
  answer="\frac{3}{2}x^{2/3}+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=\tfrac{3}{2}x^{2/3}+C$"
  hint="Simplify the quotient to a single power of $x$ first."
>}}

{{< fillin
  question="Evaluate the integral $\int(4\sqrt{x}+\sqrt[4]{x})\,dx.$"
  answer="\frac{8}{3}x^{3/2}+\frac{4}{5}x^{5/4}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{8}{3}x^{3/2}+\tfrac{4}{5}x^{5/4}+C$"
  hint="Write each radical as a power of $x,$ then apply the power rule for integrals."
>}}

### Use antidifferentiation to solve simple initial-value problems

{{< fillin
  question="Solve the initial-value problem $f'(x)=x^{-3},$ $f(1)=1.$ Enter the answer in terms of $x.$"
  answer="-\frac{1}{2x^{2}}+\frac{3}{2}"
  answerDisplay="$f(x)=-\tfrac{1}{2x^2}+\tfrac{3}{2}$"
  hint="Find all antiderivatives of $x^{-3},$ then use the initial condition to find the constant."
>}}

{{< fillin
  question="Solve the initial-value problem $f'(x)=\cos x+\sec^2(x),$ $f\left(\tfrac{\pi}{4}\right)=2+\tfrac{\sqrt{2}}{2}.$ Enter the answer in terms of $x.$"
  answer="\sin x+\tan x+1"
  answerDisplay="$f(x)=\sin x+\tan x+1$"
  hint="Find all antiderivatives from the table of integration formulas, then use the initial condition to find the constant."
>}}

{{< fillin
  question="Solve the initial-value problem $f'(x)=\tfrac{2}{x^2}-\tfrac{x^2}{2},$ $f(1)=0.$ Enter the answer in terms of $x.$"
  answer="-\frac{1}{6}x^{3}-\frac{2}{x}+\frac{13}{6}"
  answerDisplay="$f(x)=-\tfrac{1}{6}x^3-\tfrac{2}{x}+\tfrac{13}{6}$"
  hint="Apply the power rule for integrals to each term, then use the initial condition to find the constant."
>}}

{{< fillin
  question="A car is being driven at a rate of $40$ mph when the brakes are applied. The car decelerates at a constant rate of $10$ ft/sec². How long before the car stops? Enter the time in seconds. Round to 3 decimal places."
  answer="5.867"
  answerForm="decimal"
  answerDisplay="$5.867$ sec"
  hint="Convert the speed to feet per second, find the velocity function from the acceleration, and solve for the time when the velocity is zero."
>}}

{{< fillin
  question="You are merging onto the freeway, accelerating from rest at a constant rate of $12$ ft/sec². How long does it take you to reach merging speed at $60$ mph? Enter the time in seconds. Round to 3 decimal places."
  answer="7.333"
  answerForm="decimal"
  answerDisplay="$7.333$ sec"
  hint="Convert the speed to feet per second, find the velocity function from the acceleration, and solve for the time when the velocity reaches that speed."
>}}

{{< fillin
  question="A car company wants to ensure its newest model can stop in $8$ sec when traveling at $75$ mph. If we assume constant deceleration, find the value of deceleration that accomplishes this. Enter the deceleration in feet per second squared."
  answer="13.75"
  answerForm="decimal-or-fraction"
  answerDisplay="$13.75$ ft/sec²"
  hint="Convert the speed to feet per second; with a constant deceleration $a,$ the velocity is $v(t)=v(0)-at,$ and it must be zero at the stopping time."
>}}

{{< fillin
  question="Find the antiderivative $F(x)$ of the function $f(x)=x^2+2,$ assuming $F(0)=0.$"
  answer="\frac{1}{3}x^{3}+2x"
  answerDisplay="$F(x)=\tfrac{1}{3}x^3+2x$"
  hint="Find the general antiderivative, then choose the constant so that $F(0)=0.$"
>}}

{{< fillin
  question="Find the antiderivative $F(x)$ of the function $f(x)=\sin x+2x,$ assuming $F(0)=0.$"
  answer="x^{2}-\cos x+1"
  answerDisplay="$F(x)=x^2-\cos x+1$"
  hint="Find the general antiderivative, then choose the constant so that $F(0)=0.$"
>}}

{{< fillin
  question="Find the antiderivative $F(x)$ of the function $f(x)=\tfrac{1}{(x+1)^2},$ assuming $F(0)=0.$"
  answer="-\frac{1}{(x+1)}+1"
  answerDisplay="$F(x)=-\tfrac{1}{(x+1)}+1$"
  hint="Write $f(x)$ as a power of $(x+1)$ and reverse the power rule, then choose the constant so that $F(0)=0.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.10: Antiderivatives](https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Both source graphs are recreated as apfigure specs on the source window; their curve labels, which the source prints across the $y$-axis, are set beside it, and the figures are drawn wider so the labels fit between the curves. Cross-references to numbered figures, the table, examples, a theorem, a numbered equation, and chapters are reworded to point to them in place, and the equation numbers are dropped. The checkpoint that asks to verify an indefinite integral is a self-check whose model answer is the source’s solution; the other checkpoints are interactive components, and the one on the car traveling at 44 ft/sec asks its time and its distance as two items, each with a rounding instruction and with the deceleration and the braking, which the source leaves to the example, stated. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. The exercises that ask to show that $F$ is an antiderivative of $f$ ask for $F'(x),$ and their stems print $F$ only, since $f$ is the answer. The true-or-false exercises are asked for their verdict; the proof or counterexample is not asked. The exercises that ask for a time or an initial-value solution add an instruction naming what to enter and, where the source rounds, to how many decimal places. The exercises that ask for two possible functions with a given higher derivative are not asked, since their answers vary. The chapter review exercises are not included. In the fourth part of the example on evaluating indefinite integrals, the two integrals the source prints without $dx$ are written with it. In the decelerating-car example, “feet per seconds squared” is corrected to “feet per second squared.” The inverse-secant row of the integration table is written with $\lvert x\rvert,$ with a note at the place; in the second part of the example on finding antiderivatives, $\ln\lvert x\rvert$ is named $F$ from the start, since $f$ is the given function; and a slip of grammar is corrected. The sentence that points to the appendix of integrals, which is not part of this site, is dropped, and “initial-value problem” is hyphenated throughout.</small>
