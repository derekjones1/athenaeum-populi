---
title: "Integrals, Exponential Functions, and Logarithms"
description: >-
  The natural logarithm defined as an integral, the number e and the
  exponential function built from it, their derivatives, integrals, and
  properties, and general exponential and logarithm functions written in terms
  of them — adapted from OpenStax Calculus Volume 1, Section 6.7.
source_section: "6.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write the definition of the natural logarithm as an integral.
- Recognize the derivative of the natural logarithm.
- Integrate functions involving the natural logarithmic function.
- Define the number $e$ through an integral.
- Recognize the derivative and integral of the exponential function.
- Prove properties of logarithms and exponential functions using integrals.
- Express general logarithmic and exponential functions in terms of natural logarithms and exponentials.
{{< /callout >}}

We already examined exponential functions and logarithms in earlier chapters. However, we glossed over some key details in the previous discussions. For example, we did not study how to treat exponential functions with exponents that are irrational. The definition of the number *e* is another area where the previous development was somewhat incomplete. We now have the tools to deal with these concepts in a more mathematically rigorous way, and we do so in this section.

For purposes of this section, assume we have not yet defined the natural logarithm, the number *e*, or any of the integration and differentiation formulas associated with these functions. By the end of the section, we will have studied these concepts in a mathematically rigorous way (and we will see they are consistent with the concepts we learned earlier).

We begin the section by defining the natural logarithm in terms of an integral. This definition forms the foundation for the section. From this definition, we derive differentiation formulas, define the number $e,$ and expand these concepts to logarithms and exponential functions of any base.

## The Natural Logarithm as an Integral

Recall the power rule for integrals:

$$\int x^n\,dx=\tfrac{x^{n+1}}{n+1}+C,\ n\ne-1.$$

Clearly, this does not work when $n=-1,$ as it would force us to divide by zero. So, what do we do with $\int\tfrac{1}{x}\,dx?$ Recall from the Fundamental Theorem of Calculus that $\int_1^x\tfrac{1}{t}\,dt$ is an antiderivative of $1/x.$ Therefore, we can make the following definition.

{{< callout type="info" >}}
**Definition.** For $x>0,$ define the natural logarithm function by

$$\ln x=\int_1^x\tfrac{1}{t}\,dt.$$
{{< /callout >}}

For $x>1,$ this is just the area under the curve $y=1/t$ from $1$ to $x.$ For $x<1,$ we have $\int_1^x\tfrac{1}{t}\,dt=-\int_x^1\tfrac{1}{t}\,dt,$ so in this case it is the negative of the area under the curve from $x$ to $1$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the curve y = 1/t for t from 0.2 to 5, falling steeply from (0.2, 5) and leveling off toward the t-axis. The area under the curve from t = 1 to t = x, a point marked on the t-axis at about 2.3, is shaded, and a leader line joins it to the label Area = ln x.","caption":"(a)","xMin":-1.4,"xMax":5.6,"yMin":-1.4,"yMax":5.4,"unit":34,"grid":false,"tickLabels":true,"xLabel":"t","xMarks":[{"at":2.3,"label":"x"}],"curves":[{"kind":"reciprocal","from":0.2,"to":5,"arrows":false}],"areas":[{"top":{"curve":{"kind":"reciprocal"}},"from":1,"to":2.3}],"segments":[{"from":[1.67,0.34],"to":[2.13,0.88]}],"texts":[{"at":[0.55,3.3],"text":"y = 1/t","italic":true},{"at":[2.2,1.12],"text":"Area = ln \\mathit{x}"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same curve y = 1/t for t from 0.2 to 5. The area under the curve from t = x, a point marked on the t-axis at about 1/3, to t = 1 is shaded, and a leader line joins it to the label Area = −ln x.","caption":"(b)","xMin":-1.4,"xMax":5.6,"yMin":-1.4,"yMax":5.4,"unit":34,"grid":false,"tickLabels":true,"xLabel":"t","xMarks":[{"at":0.33333,"label":"x"}],"curves":[{"kind":"reciprocal","from":0.2,"to":5,"arrows":false}],"areas":[{"top":{"curve":{"kind":"reciprocal"}},"from":0.33333,"to":1}],"segments":[{"from":[0.67,0.34],"to":[1.27,0.97]}],"texts":[{"at":[0.58,3.3],"text":"y = 1/t","italic":true},{"at":[1.45,1.12],"text":"Area = −ln \\mathit{x}"}]}
{{< /apfigure >}}

*(a) When $x>1,$ the natural logarithm is the area under the curve $y=1/t$ from $1$ to $x.$ (b) When $x<1,$ the natural logarithm is the negative of the area under the curve from $x$ to $1.$*

Notice that $\ln1=0.$ Furthermore, the function $y=1/t>0$ for $t>0.$ Therefore, by the properties of integrals, it is clear that $\ln x$ is increasing for $x>0.$

## Properties of the Natural Logarithm

Because of the way we defined the natural logarithm, the following differentiation formula falls out immediately as a result of the Fundamental Theorem of Calculus.

{{< callout type="info" >}}
**Derivative of the Natural Logarithm**

For $x>0,$ the derivative of the natural logarithm is given by

$$\tfrac{d}{dx}\ln x=\tfrac{1}{x}.$$
{{< /callout >}}

{{< callout type="info" >}}
**Corollary to the Derivative of the Natural Logarithm**

The function $\ln x$ is differentiable; therefore, it is continuous.
{{< /callout >}}

A graph of $\ln x$ is shown in the following figure. Notice that it is continuous throughout its domain of $(0,\infty).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = ln x for x from about 0.02 to 5. The curve rises steeply from (0.02, −4) beside the y-axis, crosses the x-axis at x = 1, and keeps rising more and more slowly to about (5, 1.6).","xMin":-1.4,"xMax":5.6,"yMin":-4.4,"yMax":4.4,"unit":30,"grid":false,"tickLabels":true,"curves":[{"kind":"log","b":2.718281828459045,"from":0.0183156,"to":5,"arrows":false}],"texts":[{"at":[1.25,1.55],"text":"f(x) = ln x","italic":true}]}
{{< /apfigure >}}

*The graph of $f(x)=\ln x$ shows that it is a continuous function.*

### Example: Calculating Derivatives of Natural Logarithms

Calculate the following derivatives:

a. $\tfrac{d}{dx}\ln(5x^3-2)$

b. $\tfrac{d}{dx}(\ln(3x))^2$

**Solution**

We need to apply the chain rule in both cases.

a. $\tfrac{d}{dx}\ln(5x^3-2)=\tfrac{15x^2}{5x^3-2}$

b. $\tfrac{d}{dx}(\ln(3x))^2=\tfrac{2(\ln(3x))\cdot3}{3x}=\tfrac{2(\ln(3x))}{x}$

{{< fillin
  question="Calculate the derivative $\tfrac{d}{dx}\ln(2x^2+x).$"
  answer="\frac{4x+1}{2x^{2}+x}"
  answerDisplay="$\tfrac{d}{dx}\ln(2x^2+x)=\tfrac{4x+1}{2x^2+x}$"
  hint="Apply the differentiation formula just provided and use the chain rule as necessary."
>}}

{{< fillin
  question="Calculate the derivative $\tfrac{d}{dx}(\ln(x^3))^2.$"
  answer="\frac{6\ln(x^{3})}{x}"
  answerDisplay="$\tfrac{d}{dx}(\ln(x^3))^2=\tfrac{6\ln(x^3)}{x}$"
  hint="Apply the differentiation formula just provided and use the chain rule as necessary."
>}}

Note that if we use the absolute value function and create a new function $\ln|x|,$ we can extend the domain of the natural logarithm to include $x<0.$ Then $(d/dx)\ln|x|=1/x.$ This gives rise to the familiar integration formula.

{{< callout type="info" >}}
**Integral of $(1/u)\,du$**

The natural logarithm is the antiderivative of the function $f(u)=1/u$:

$$\int\tfrac{1}{u}\,du=\ln|u|+C.$$
{{< /callout >}}

### Example: Calculating Integrals Involving Natural Logarithms

Calculate the integral $\int\tfrac{x}{x^2+4}\,dx.$

**Solution**

Using $u$-substitution, let $u=x^2+4.$ Then $du=2x\,dx$ and we have

$$\int\tfrac{x}{x^2+4}\,dx=\tfrac{1}{2}\int\tfrac{1}{u}\,du=\tfrac{1}{2}\ln|u|+C=\tfrac{1}{2}\ln\left|x^2+4\right|+C=\tfrac{1}{2}\ln(x^2+4)+C.$$

{{< fillin
  question="Calculate the integral $\int\tfrac{x^2}{x^3+6}\,dx.$"
  answer="\frac{1}{3}\ln|x^{3}+6|+C"
  answerForm="plus-constant"
  answerDisplay="$\int\tfrac{x^2}{x^3+6}\,dx=\tfrac{1}{3}\ln\left|x^3+6\right|+C$"
  hint="Apply the integration formula provided earlier and use $u$-substitution as necessary."
>}}

Although we have called our function a “logarithm,” we have not actually proved that any of the properties of logarithms hold for this function. We do so here.

{{< callout type="info" >}}
**Properties of the Natural Logarithm**

If $a,b>0$ and $r$ is a rational number, then

i. $\ln1=0$

ii. $\ln(ab)=\ln a+\ln b$

iii. $\ln\left(\tfrac{a}{b}\right)=\ln a-\ln b$

iv. $\ln(a^r)=r\ln a$
{{< /callout >}}

**Proof**

i. By definition, $\ln1=\int_1^1\tfrac{1}{t}\,dt=0.$

ii. We have

$$\ln(ab)=\int_1^{ab}\tfrac{1}{t}\,dt=\int_1^a\tfrac{1}{t}\,dt+\int_a^{ab}\tfrac{1}{t}\,dt.$$

Use $u$-substitution on the last integral in this expression. Let $u=t/a.$ Then $du=(1/a)\,dt.$ Furthermore, when $t=a,$ $u=1,$ and when $t=ab,$ $u=b.$ So we get

$$\begin{aligned}\ln(ab)&=\int_1^a\tfrac{1}{t}\,dt+\int_a^{ab}\tfrac{1}{t}\,dt\\[8pt]&=\int_1^a\tfrac{1}{t}\,dt+\int_a^{ab}\tfrac{a}{t}\cdot\tfrac{1}{a}\,dt\\[8pt]&=\int_1^a\tfrac{1}{t}\,dt+\int_1^b\tfrac{1}{u}\,du=\ln a+\ln b.\end{aligned}$$

iv. Note that

$$\tfrac{d}{dx}\ln(x^r)=\tfrac{rx^{r-1}}{x^r}=\tfrac{r}{x}.$$

Furthermore,

$$\tfrac{d}{dx}(r\ln x)=\tfrac{r}{x}.$$

Since the derivatives of these two functions are the same, by the Constant Difference Theorem (a corollary of the Mean Value Theorem), they must differ by a constant. So we have

$$\ln(x^r)=r\ln x+C$$

for some constant $C.$ Taking $x=1,$ we get

$$\begin{array}{rcl}\ln(1^r)&=&r\ln(1)+C\\[4pt]0&=&r(0)+C\\[4pt]C&=&0.\end{array}$$

*Source note:* the source names the Fundamental Theorem of Calculus for the step above; that two functions with the same derivative differ by a constant is the Constant Difference Theorem.

Thus $\ln(x^r)=r\ln x$ and the proof is complete. Note that we can extend this property to irrational values of $r$ later in this section.

Part iii. follows from parts ii. and iv. and the proof is left to you.

□

### Example: Using Properties of Logarithms

Use properties of logarithms to simplify the following expression into a single logarithm:

$$\ln9-2\ln3+\ln\left(\tfrac{1}{3}\right).$$

**Solution**

We have

$$\ln9-2\ln3+\ln\left(\tfrac{1}{3}\right)=\ln(3^2)-2\ln3+\ln(3^{-1})=2\ln3-2\ln3-\ln3=-\ln3.$$

{{< fillin
  question="Use properties of logarithms to simplify the following expression into a single logarithm: $\ln8-\ln2-\ln\left(\tfrac{1}{4}\right).$"
  answer="4\ln2"
  answerForm="exact-log"
  answerDisplay="$4\ln2$"
  hint="Apply the properties of logarithms."
>}}

## Defining the Number $e$

Now that we have the natural logarithm defined, we can use that function to define the number $e.$

{{< callout type="info" >}}
**Definition.** The number $e$ is defined to be the real number such that

$$\ln e=1.$$
{{< /callout >}}

To put it another way, the area under the curve $y=1/t$ between $t=1$ and $t=e$ is $1$ (see the following figure). The proof that such a number exists and is unique is left to you. (*Hint*: Use the Intermediate Value Theorem to prove existence and the fact that $\ln x$ is increasing to prove uniqueness.)

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = 1/t for t from 1/6 to 6, falling steeply from (1/6, 6) and leveling off toward the t-axis. The area under the curve from t = 1 to t = e, about 2.72, is shaded, and a leader line joins it to the label Area = 1. A tick on the t-axis at e is labeled e.","xMin":-1.4,"xMax":6.6,"yMin":-1.4,"yMax":6.4,"unit":30,"grid":false,"tickLabels":true,"xLabel":"t","xMarks":[{"at":2.718281828459045,"label":"e"}],"curves":[{"kind":"reciprocal","from":0.16667,"to":6,"arrows":false}],"areas":[{"top":{"curve":{"kind":"reciprocal"}},"from":1,"to":2.718281828459045}],"segments":[{"from":[2.0,0.3],"to":[2.38,1.05]}],"texts":[{"at":[0.6,3.4],"text":"y = 1/t","italic":true},{"at":[2.45,1.3],"text":"Area = 1"}]}
{{< /apfigure >}}

*The area under the curve from $1$ to $e$ is equal to one.*

The number $e$ can be shown to be irrational, although we won’t do so here (see the Student Project in [Taylor and Maclaurin Series](/math/calculus-volume-2/06-power-series/03-taylor-and-maclaurin-series/)). Its approximate value is given by

$$e\approx2.71828182846.$$

## The Exponential Function

We now turn our attention to the function $e^x.$ Note that the natural logarithm is one-to-one and therefore has an inverse function. For now, we denote this inverse function by $\exp x.$ Then,

$$\exp(\ln x)=x\text{ for }x>0\text{ and }\ln(\exp x)=x\text{ for all }x.$$

The following figure shows the graphs of $\exp x$ and $\ln x.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three graphs on one set of axes. The curve labeled exp x rises from just above the x-axis at x = −5, crosses the y-axis at y = 1, and climbs steeply to (1.61, 5). The line y = x runs straight from (−5, −5) to (5, 5). The curve labeled ln x rises steeply from (0.0067, −5) beside the y-axis, crosses the x-axis at x = 1, and keeps rising more slowly to about (5, 1.61). The two curves are mirror images of each other across the line.","xMin":-5.6,"xMax":5.6,"yMin":-5.6,"yMax":5.6,"unit":26,"grid":false,"tickLabels":true,"curves":[{"kind":"exp","b":2.718281828459045,"from":-5,"to":1.6094379,"arrows":false},{"kind":"log","b":2.718281828459045,"from":0.0067379,"to":5,"arrows":false}],"segments":[{"from":[-5,-5],"to":[5,5]}],"texts":[{"at":[1.75,4.55],"text":"exp x","italic":true},{"at":[4.0,1.85],"text":"ln x","italic":true}]}
{{< /apfigure >}}

*The graphs of $\ln x$ and $\exp x.$*

We hypothesize that $\exp x=e^x.$ For rational values of $x,$ this is easy to show. If $x$ is rational, then we have $\ln(e^x)=x\ln e=x.$ Thus, when $x$ is rational, $e^x=\exp x.$ For irrational values of $x,$ we simply define $e^x$ as the inverse function of $\ln x.$

{{< callout type="info" >}}
**Definition.** For any real number $x,$ define $y=e^x$ to be the number for which

$$\ln y=\ln(e^x)=x.$$
{{< /callout >}}

Then we have $e^x=\exp(x)$ for all $x,$ and thus

$$e^{\ln x}=x\text{ for }x>0\text{ and }\ln(e^x)=x$$

for all $x.$

## Properties of the Exponential Function

Since the exponential function was defined in terms of an inverse function, and not in terms of a power of $e,$ we must verify that the usual laws of exponents hold for the function $e^x.$

{{< callout type="info" >}}
**Properties of the Exponential Function**

If $p$ and $q$ are any real numbers and $r$ is a rational number, then

i. $e^pe^q=e^{p+q}$

ii. $\tfrac{e^p}{e^q}=e^{p-q}$

iii. $(e^p)^r=e^{pr}$
{{< /callout >}}

**Proof**

Note that if $p$ and $q$ are rational, the properties hold. However, if $p$ or $q$ is irrational, we must apply the inverse function definition of $e^x$ and verify the properties. Only the first property is verified here; the other two are left to you. We have

$$\ln(e^pe^q)=\ln(e^p)+\ln(e^q)=p+q=\ln(e^{p+q}).$$

Since $\ln x$ is one-to-one, then

$$e^pe^q=e^{p+q}.$$

□

As with part iv. of the logarithm properties, we can extend property iii. to irrational values of $r,$ and we do so by the end of the section.

We also want to verify the differentiation formula for the function $y=e^x.$ To do this, we need to use implicit differentiation. Let $y=e^x.$ Then

$$\begin{array}{rcl}\ln y&=&x\\[4pt]\tfrac{d}{dx}\ln y&=&\tfrac{d}{dx}x\\[4pt]\tfrac{1}{y}\tfrac{dy}{dx}&=&1\\[4pt]\tfrac{dy}{dx}&=&y.\end{array}$$

Thus, we see

$$\tfrac{d}{dx}e^x=e^x$$

as desired, which leads immediately to the integration formula

$$\int e^x\,dx=e^x+C.$$

We apply these formulas in the following examples.

### Example: Using Properties of Exponential Functions

Evaluate the following derivatives:

a. $\tfrac{d}{dt}e^{3t}e^{t^2}$

b. $\tfrac{d}{dx}e^{3x^2}$

**Solution**

We apply the chain rule as necessary.

a. $\tfrac{d}{dt}e^{3t}e^{t^2}=\tfrac{d}{dt}e^{3t+t^2}=e^{3t+t^2}(3+2t)$

b. $\tfrac{d}{dx}e^{3x^2}=e^{3x^2}6x$

{{< fillin
  question="Evaluate the derivative $\tfrac{d}{dx}\left(\tfrac{e^{x^2}}{e^{5x}}\right).$"
  answer="e^{x^{2}-5x}(2x-5)"
  answerDisplay="$\tfrac{d}{dx}\left(\tfrac{e^{x^2}}{e^{5x}}\right)=e^{x^2-5x}(2x-5)$"
  hint="Use the properties of exponential functions and the chain rule as necessary."
>}}

{{< fillin
  question="Evaluate the derivative $\tfrac{d}{dt}(e^{2t})^3.$"
  answer="6e^{6t}"
  answerDisplay="$\tfrac{d}{dt}(e^{2t})^3=6e^{6t}$"
  hint="Use the properties of exponential functions and the chain rule as necessary."
>}}

### Example: Using Properties of Exponential Functions

Evaluate the following integral: $\int2xe^{-x^2}\,dx.$

**Solution**

Using $u$-substitution, let $u=-x^2.$ Then $du=-2x\,dx,$ and we have

$$\int2xe^{-x^2}\,dx=-\int e^u\,du=-e^u+C=-e^{-x^2}+C.$$

{{< fillin
  question="Evaluate the following integral: $\int\tfrac{4}{e^{3x}}\,dx.$"
  answer="-\frac{4}{3}e^{-3x}+C"
  answerForm="plus-constant"
  answerDisplay="$\int\tfrac{4}{e^{3x}}\,dx=-\tfrac{4}{3}e^{-3x}+C$"
  hint="Use the properties of exponential functions and $u$-substitution as necessary."
>}}

## General Logarithmic and Exponential Functions

We close this section by looking at exponential functions and logarithms with bases other than $e.$ Exponential functions are functions of the form $f(x)=a^x.$ Note that unless $a=e,$ we still do not have a mathematically rigorous definition of these functions for irrational exponents. Let’s rectify that here by defining the function $f(x)=a^x$ in terms of the exponential function $e^x.$ We then examine logarithms with bases other than $e$ as inverse functions of exponential functions.

{{< callout type="info" >}}
**Definition.** For any $a>0,$ and for any real number $x,$ define $y=a^x$ as follows:

$$y=a^x=e^{x\ln a}.$$
{{< /callout >}}

Now $a^x$ is defined rigorously for all values of *x*. This definition also allows us to generalize property iv. of logarithms and property iii. of exponential functions to apply to both rational and irrational values of $r.$ It is straightforward to show that properties of exponents hold for general exponential functions defined in this way.

Let’s now apply this definition to calculate a differentiation formula for $a^x.$ We have

$$\tfrac{d}{dx}a^x=\tfrac{d}{dx}e^{x\ln a}=e^{x\ln a}\ln a=a^x\ln a.$$

The corresponding integration formula follows immediately.

{{< callout type="info" >}}
**Derivatives and Integrals Involving General Exponential Functions**

Let $a>0.$ Then,

$$\tfrac{d}{dx}a^x=a^x\ln a$$

and, if $a\ne1,$

$$\int a^x\,dx=\tfrac{1}{\ln a}a^x+C.$$
{{< /callout >}}

*Source note:* the source states both formulas for every $a>0;$ the second divides by $\ln a,$ which is $0$ for $a=1,$ so that value is excluded here.

If $a\ne1,$ then the function $a^x$ is one-to-one and has a well-defined inverse. Its inverse is denoted by $\log_ax.$ Then,

$$y=\log_ax\text{ if and only if }x=a^y.$$

Note that general logarithm functions can be written in terms of the natural logarithm. Let $y=\log_ax.$ Then, $x=a^y.$ Taking the natural logarithm of both sides of this second equation, we get

$$\begin{array}{rcl}\ln x&=&\ln(a^y)\\[4pt]\ln x&=&y\ln a\\[4pt]y&=&\tfrac{\ln x}{\ln a}\\[4pt]\log_ax&=&\tfrac{\ln x}{\ln a}.\end{array}$$

Thus, we see that all logarithmic functions are constant multiples of one another. Next, we use this formula to find a differentiation formula for a logarithm with base $a.$ Again, let $y=\log_ax.$ Then,

$$\begin{array}{rl}\tfrac{dy}{dx}&=\tfrac{d}{dx}(\log_ax)\\[4pt]&=\tfrac{d}{dx}\left(\tfrac{\ln x}{\ln a}\right)\\[4pt]&=\left(\tfrac{1}{\ln a}\right)\tfrac{d}{dx}(\ln x)\\[4pt]&=\tfrac{1}{\ln a}\cdot\tfrac{1}{x}\\[4pt]&=\tfrac{1}{x\ln a}.\end{array}$$

{{< callout type="info" >}}
**Derivatives of General Logarithm Functions**

Let $a>0$ and $a\ne1.$ Then,

$$\tfrac{d}{dx}\log_ax=\tfrac{1}{x\ln a}.$$
{{< /callout >}}

*Source note:* the source asks only that $a>0;$ there is no logarithm with base $1,$ so that value is excluded here.

### Example: Calculating Derivatives of General Exponential and Logarithm Functions

Evaluate the following derivatives:

a. $\tfrac{d}{dt}(4^t\cdot2^{t^2})$

b. $\tfrac{d}{dx}\log_8(7x^2+4)$

**Solution**

We need to apply the chain rule as necessary.

a. $\tfrac{d}{dt}(4^t\cdot2^{t^2})=\tfrac{d}{dt}(2^{2t}\cdot2^{t^2})=\tfrac{d}{dt}(2^{2t+t^2})=2^{2t+t^2}\ln(2)(2+2t)$

b. $\tfrac{d}{dx}\log_8(7x^2+4)=\tfrac{1}{(7x^2+4)(\ln8)}(14x)$

{{< fillin
  question="Evaluate the derivative $\tfrac{d}{dt}4^{t^4}.$"
  answer="4^{t^{4}}(\ln4)(4t^{3})"
  answerDisplay="$\tfrac{d}{dt}4^{t^4}=4^{t^4}(\ln4)(4t^3)$"
  hint="Use the formulas and apply the chain rule as necessary."
>}}

{{< fillin
  question="Evaluate the derivative $\tfrac{d}{dx}\log_3\left(\sqrt{x^2+1}\right).$"
  answer="\frac{x}{(\ln3)(x^{2}+1)}"
  answerDisplay="$\tfrac{d}{dx}\log_3\left(\sqrt{x^2+1}\right)=\tfrac{x}{(\ln3)(x^2+1)}$"
  hint="Use the formulas and apply the chain rule as necessary."
>}}

### Example: Integrating General Exponential Functions

Evaluate the following integral: $\int\tfrac{3}{2^{3x}}\,dx.$

**Solution**

Use $u$-substitution and let $u=-3x.$ Then $du=-3\,dx$ and we have

$$\int\tfrac{3}{2^{3x}}\,dx=\int3\cdot2^{-3x}\,dx=-\int2^u\,du=-\tfrac{1}{\ln2}2^u+C=-\tfrac{1}{\ln2}2^{-3x}+C.$$

{{< fillin
  question="Evaluate the following integral: $\int x^22^{x^3}\,dx.$"
  answer="\frac{1}{3\ln2}2^{x^{3}}+C"
  answerForm="plus-constant"
  answerDisplay="$\int x^22^{x^3}\,dx=\tfrac{1}{3\ln2}2^{x^3}+C$"
  hint="Use the properties of exponential functions and $u$-substitution as necessary."
>}}

## Key concepts

- The earlier treatment of logarithms and exponential functions did not define the functions precisely and formally. This section develops the concepts in a mathematically rigorous way.
- The cornerstone of the development is the definition of the natural logarithm in terms of an integral.
- The function $e^x$ is then defined as the inverse of the natural logarithm.
- General exponential functions are defined in terms of $e^x,$ and the corresponding inverse functions are general logarithms.
- Familiar properties of logarithms and exponents still hold in this more rigorous context.

## Key equations

| | |
| :--- | :--- |
| **Natural logarithm function** | $\ln x=\int_1^x\tfrac{1}{t}\,dt$ |
| **Exponential function** $y=e^x$ | $\ln y=\ln(e^x)=x$ |

## Practice

### Write the definition of the natural logarithm as an integral

For the following exercises, evaluate by any method.

{{< fillin
  question="$\int_1^{e^{\pi}}\tfrac{dx}{x}+\int_{-2}^{-1}\tfrac{dx}{x}.$ Enter the exact value."
  answer="\pi-\ln(2)"
  answerForm="exact"
  answerDisplay="$\pi-\ln(2)$"
  hint="Each integrand is $\tfrac{1}{x};$ use the natural logarithm, with $\ln|x|$ on the interval where $x$ is negative."
>}}

{{< fillin
  question="$\tfrac{d}{dx}\int_x^{x^2}\tfrac{dt}{t}$"
  answer="\frac{1}{x}"
  answerDisplay="$\tfrac{1}{x}$"
  hint="Write the integral in terms of the natural logarithm, or use the Fundamental Theorem of Calculus with the chain rule at each limit."
>}}

### Recognize the derivative of the natural logarithm

{{< fillin
  question="Compute $dy/dx$ by differentiating $\ln y$ for $y=\sqrt{x^2+1}\sqrt{x^2-1}.$"
  answer="\frac{2x^{3}}{\sqrt{x^{2}+1}\sqrt{x^{2}-1}}"
  answerDisplay="$\tfrac{2x^3}{\sqrt{x^2+1}\sqrt{x^2-1}}$"
  hint="Take the natural logarithm of both sides, split the product with the properties of logarithms, differentiate, and multiply by $y.$"
>}}

{{< fillin
  question="Compute $dy/dx$ by differentiating $\ln y$ for $y=\sqrt{x}\sqrt[3]{x}\sqrt[6]{x}.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Write each root as a power of $x,$ so that $\ln y$ is a sum of multiples of $\ln x.$"
>}}

For the following exercises, find the derivative $\tfrac{dy}{dx}.$

{{< fillin
  question="$y=\ln(2x)$"
  answer="\frac{1}{x}"
  answerDisplay="$\tfrac{1}{x}$"
  hint="Use the chain rule with the inside function $2x,$ or first split the logarithm with a property of logarithms."
>}}

{{< fillin
  question="$y=\tfrac{1}{\ln x}$"
  answer="-\frac{1}{x(\ln x)^{2}}"
  answerDisplay="$-\tfrac{1}{x(\ln x)^2}$"
  hint="Write $y=(\ln x)^{-1}$ and use the chain rule."
>}}

{{< fillin
  question="$y=x\ln(x)$"
  answer="\ln(x)+1"
  answerDisplay="$\ln(x)+1$"
  hint="Use the product rule."
>}}

{{< fillin
  question="$y=\ln(\sin x)$"
  answer="\cot(x)"
  answerDisplay="$\cot(x)$"
  hint="Use the chain rule with the inside function $\sin x.$"
>}}

{{< fillin
  question="$y=7\ln(4x)$"
  answer="\frac{7}{x}"
  answerDisplay="$\tfrac{7}{x}$"
  hint="The constant $7$ stays as a factor; use the chain rule on $\ln(4x).$"
>}}

{{< fillin
  question="$y=\ln(\tan x)$"
  answer="\csc(x)\sec x"
  answerDisplay="$\csc(x)\sec x$"
  hint="Use the chain rule with the inside function $\tan x,$ then write the result in sines and cosines."
>}}

{{< fillin
  question="$y=\ln(\cos^2x)$"
  answer="-2\tan x"
  answerDisplay="$-2\tan x$"
  hint="Bring the exponent down with a property of logarithms, then use the chain rule."
>}}

### Integrate functions involving the natural logarithmic function

{{< fillin
  question="Find the area of the region enclosed by $x=1$ and $y=5$ above $y=\ln x.$ Enter the exact value."
  answer="e^{5}-6"
  answerForm="exact"
  answerDisplay="$e^5-6$"
  hint="Find where $y=\ln x$ meets $y=5,$ then integrate with respect to $x$ or with respect to $y.$"
>}}

{{< fillin
  question="Find the area between $\ln x$ and the $x$-axis from $x=1$ to $x=2.$ Enter the exact value."
  answer="\ln(4)-1"
  answerForm="exact"
  answerDisplay="$\ln(4)-1$"
  hint="Use the antiderivative $x\ln x-x$ of $\ln x;$ check it by differentiating."
>}}

{{< fillin
  question="Find the surface area of the shape created when rotating the curve $\ln x$ from $x=1$ to $x=2$ around the $x$-axis. Round to four decimal places."
  answer="2.8656"
  answerForm="decimal"
  answerDisplay="$2.8656$"
  hint="Use the surface area formula $\int_a^b2\pi f(x)\sqrt{1+\left(f'(x)\right)^2}\,dx$ with $f(x)=\ln x,$ and evaluate it with a calculator."
>}}

{{< fillin
  question="Use a calculator to find the arc length of $y=1/x$ from $x=1$ to $x=4.$ Round to four decimal places."
  answer="3.1502"
  answerForm="decimal"
  answerDisplay="$3.1502$"
  hint="Use the arc length formula $\int_a^b\sqrt{1+\left(f'(x)\right)^2}\,dx$ with $f(x)=1/x,$ and evaluate it with a calculator."
>}}

{{< fillin
  question="Find the indefinite integral $\int\tfrac{dx}{1+x}.$"
  answer="\ln(x+1)+C"
  answerForm="plus-constant"
  answerDisplay="$\ln(x+1)+C$"
  hint="Let $u=1+x.$"
>}}

For the following exercises, find the definite or indefinite integral.

{{< fillin
  question="$\int_0^1\tfrac{dt}{3+2t}.$ Enter the exact value."
  answer="\frac{1}{2}\ln(\frac{5}{3})"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2}\ln\left(\tfrac{5}{3}\right)$"
  hint="Let $u=3+2t$ and change the limits of integration."
>}}

{{< fillin
  question="$\int_0^2\tfrac{x^3\,dx}{x^2+1}.$ Enter the exact value."
  answer="2-\frac{1}{2}\ln(5)"
  answerForm="exact"
  answerDisplay="$2-\tfrac{1}{2}\ln(5)$"
  hint="Divide first: $\tfrac{x^3}{x^2+1}=x-\tfrac{x}{x^2+1}.$"
>}}

{{< fillin
  question="$\int_2^e\tfrac{dx}{x(\ln x)^2}.$ Enter the exact value."
  answer="\frac{1}{\ln(2)}-1"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{\ln(2)}-1$"
  hint="Let $u=\ln x$ and change the limits of integration."
>}}

{{< fillin
  question="$\int_0^{\pi/4}\tan x\,dx.$ Enter the exact value."
  answer="\frac{1}{2}\ln(2)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2}\ln(2)$"
  hint="Write $\tan x=\tfrac{\sin x}{\cos x}$ and let $u=\cos x.$"
>}}

{{< fillin
  question="$\int\tfrac{(\ln x)^2\,dx}{x}$"
  answer="\frac{1}{3}(\ln x)^{3}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{3}(\ln x)^3+C$"
  hint="Let $u=\ln x.$"
>}}

*Source note:* the source’s answer to this exercise omits the constant of integration, $+C,$ that an indefinite integral carries.

### Define the number $e$ through an integral

{{< fillin
  question="Find the number $b>1$ for which the area under the curve $y=1/t$ between $t=1$ and $t=b$ is $3.$ Enter the exact value."
  answer="e^{3}"
  answerForm="exact"
  answerDisplay="$e^3$"
  hint="Write the area as an integral from $1$ to $b,$ which is $\ln b$ by definition, and use the definition of $e$ with a property of logarithms."
>}}

{{< fillin
  question="Find the number $b>2$ for which the area under the curve $y=1/t$ between $t=2$ and $t=b$ is $1.$ Enter the exact value."
  answer="2e"
  answerForm="exact"
  answerDisplay="$2e$"
  hint="Write the area as a difference of two natural logarithms and use the definition of $e.$"
>}}

### Recognize the derivative and integral of the exponential function

{{< fillin
  question="Compute $dy/dx$ by differentiating $\ln y$ for $y=e^{-\ln x}.$"
  answer="-\frac{1}{x^{2}}"
  answerDisplay="$-\tfrac{1}{x^2}$"
  hint="Since $\ln$ and $e^x$ are inverse functions, $\ln y$ has no exponential left in it; differentiate both sides and multiply by $y.$"
>}}

{{< fillin
  question="Evaluate $\int_0^{\ln3}e^{2x}\,dx.$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
  hint="Let $u=2x,$ and simplify the upper value with the properties of the exponential function."
>}}

### Prove properties of logarithms and exponential functions using integrals

{{< fillin
  question="In the proof that $\ln(ab)=\ln a+\ln b,$ the substitution $u=t/a$ turns $\int_a^{ab}\tfrac{1}{t}\,dt$ into $\int_1^b\tfrac{1}{u}\,du.$ Apply the substitution $u=t/4$ to $\int_4^{28}\tfrac{1}{t}\,dt.$ What is the upper limit of integration of the new integral?"
  answer="7"
  answerForm="decimal"
  answerDisplay="$7$"
  hint="Find the value of $u$ when $t$ is at the upper limit."
>}}

{{< fillin
  question="In the proof that $\ln(x^r)=r\ln x,$ two functions with the same derivative differ by a constant. The functions $\ln(5x)$ and $\ln x$ have the same derivative, so $\ln(5x)=\ln x+C$ for some constant $C.$ Find $C.$ Enter the exact value."
  answer="\ln5"
  answerForm="exact-log"
  answerDisplay="$\ln5$"
  hint="Choose a convenient value of $x,$ as the proof does."
>}}

### Express general logarithmic and exponential functions in terms of natural logarithms and exponentials

{{< fillin
  question="Compute $dy/dx$ by differentiating $\ln y$ for $y=x^{-1/x}.$"
  answer="x^{-2-(1/x)}(\ln x-1)"
  answerDisplay="$x^{-2-(1/x)}(\ln x-1)$"
  hint="Bring the exponent down with a property of logarithms, differentiate the quotient, and multiply by $y.$"
>}}

{{< fillin
  question="Compute $dy/dx$ by differentiating $\ln y$ for $y=x^e.$"
  answer="ex^{e-1}"
  answerDisplay="$ex^{e-1}$"
  hint="Bring the exponent down with a property of logarithms; $e$ is a constant."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 6.7: Integrals, Exponential Functions, and Logarithms](https://openstax.org/books/calculus-volume-1/pages/6-7-integrals-exponential-functions-and-logarithms) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source figure is recreated as an apfigure spec, drawn in one color, the two panels of the first figure drawn separately; each curve and shaded area is drawn from its function, and the end of each shaded area the art leaves unnamed is measured from the art. Theorem and equation numbers are dropped, and cross-references to numbered figures are reworded to point to them in place. The words “as a result of to the Fundamental Theorem of Calculus” read “as a result of the Fundamental Theorem of Calculus.” Each checkpoint is an interactive component, a checkpoint with two lettered parts asked as two items, each asking its part as “Calculate the derivative” or “Evaluate the derivative” with the source’s notation. Selected end-of-section exercises are adapted into interactive practice, grouped under the section’s objectives, each exercise’s instruction carried in its own stem or in a line above its group; the [T] technology marker and the sentence offering a calculator to plot a function and its derivative are dropped, and each definite integral and area carries an exact-value instruction and each calculator answer a rounding to four decimal places. The exercise on the surface area of the rotated curve carries the curve and the rotation of the unanswered exercise before it, in the source’s words, and that exercise’s picture of the solid is not drawn. The exercise on the integral of $(\ln x)^2/x$ has a source note under it: the source’s answer omits the constant of integration. Five practice items are written for this page, from the section’s own text, where the exercises do not serve an objective: two on the number $e$ defined through an integral, one on the integral of the exponential function, and two that apply steps of the proofs of the logarithm properties. The exercises the source leaves without an answer are not included. The condition on $y=1/t$ is written on $t,$ $\tfrac{d}{dx}$ is written $d/dx$ where the source writes $d/(dx),$ and “if $p$ or $q$ are” reads “if $p$ or $q$ is.” The proof of the power property names the Constant Difference Theorem where the source names the Fundamental Theorem of Calculus, and the base $a=1$ is excluded from the integral of $a^x$ and from the derivative of $\log_ax$ (notes mark all three). In the first figure the end of each shaded area is marked $x$ on the $t$-axis. The reference to the section on Taylor and Maclaurin series is a link to this site’s page. The arc length exercise on $y=1/x$ drops the words about finding intersection points, which belong to other exercises of its set.</small>
