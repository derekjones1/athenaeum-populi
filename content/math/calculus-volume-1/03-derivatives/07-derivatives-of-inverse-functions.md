---
title: Derivatives of Inverse Functions
description: >-
  The inverse function theorem, the power rule extended to rational
  exponents, and the derivatives of the inverse trigonometric functions —
  adapted from OpenStax Calculus Volume 1, Section 3.7.
source_section: "3.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the derivative of an inverse function.
- Recognize the derivatives of the standard inverse trigonometric functions.
{{< /callout >}}

In this section we explore the relationship between the derivative of a function and the derivative of its inverse. For functions whose derivatives we already know, we can use this relationship to find derivatives of inverses without having to use the limit definition of the derivative. In particular, we will apply the formula for derivatives of inverse functions to trigonometric functions. This formula may also be used to extend the power rule to rational exponents.

## The Derivative of an Inverse Function

We begin by considering a function and its inverse. If $f(x)$ is both invertible and differentiable, it seems reasonable that the inverse of $f(x)$ is also differentiable. The figure below shows the relationship between a function $f(x)$ and its inverse $f^{-1}(x).$ Look at the point $\left(a,f^{-1}(a)\right)$ on the graph of $f^{-1}(x)$ having a tangent line with a slope of $\left(f^{-1}\right)'(a)=\tfrac{p}{q}.$ This point corresponds to a point $\left(f^{-1}(a),a\right)$ on the graph of $f(x)$ having a tangent line with a slope of $f'\left(f^{-1}(a)\right)=\tfrac{q}{p}.$ Thus, if $f^{-1}(x)$ is differentiable at $a,$ then it must be the case that

$$\left(f^{-1}\right)'(a)=\tfrac{1}{f'\left(f^{-1}(a)\right)}.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A function f(x) and its inverse f⁻¹(x) in the first quadrant, mirror images of each other across the line y = x. The graph of f(x) starts on the y-axis and rises ever more steeply; the graph of f⁻¹(x) starts on the x-axis and rises ever more gently. The point (f⁻¹(a), a) on the graph of f(x) and the point (a, f⁻¹(a)) on the graph of f⁻¹(x) are marked, and each has its tangent line drawn. At (f⁻¹(a), a) a step of p to the right and q up runs along the tangent line, labeled slope = f′(f⁻¹(a)) = q/p; at (a, f⁻¹(a)) a step of p up and q to the right runs along the tangent line, labeled slope = (f⁻¹)′(a) = p/q.","xMin":0,"xMax":12,"yMin":0,"yMax":12,"unit":26,"grid":false,"tickLabels":false,"xMarks":[{"at":0,"label":"0","italic":false}],"polynomials":[{"coeffs":[3.5,0,0.383,0.1447],"from":0,"to":3.05,"arrows":false}],"polylines":[{"through":[[3.5,0.0],[3.5002,0.0254],[3.501,0.0508],[3.5023,0.0762],[3.5041,0.1017],[3.5065,0.1271],[3.5094,0.1525],[3.5129,0.1779],[3.5171,0.2033],[3.5218,0.2287],[3.5271,0.2542],[3.5331,0.2796],[3.5397,0.305],[3.547,0.3304],[3.555,0.3558],[3.5637,0.3812],[3.5731,0.4067],[3.5832,0.4321],[3.594,0.4575],[3.6056,0.4829],[3.618,0.5083],[3.6311,0.5337],[3.645,0.5592],[3.6598,0.5846],[3.6754,0.61],[3.6918,0.6354],[3.709,0.6608],[3.7271,0.6862],[3.7461,0.7117],[3.766,0.7371],[3.7868,0.7625],[3.8086,0.7879],[3.8312,0.8133],[3.8548,0.8387],[3.8794,0.8642],[3.905,0.8896],[3.9315,0.915],[3.9591,0.9404],[3.9876,0.9658],[4.0173,0.9912],[4.0479,1.0167],[4.0797,1.0421],[4.1125,1.0675],[4.1464,1.0929],[4.1814,1.1183],[4.2175,1.1438],[4.2548,1.1692],[4.2932,1.1946],[4.3328,1.22],[4.3736,1.2454],[4.4155,1.2708],[4.4587,1.2962],[4.5031,1.3217],[4.5487,1.3471],[4.5956,1.3725],[4.6437,1.3979],[4.6932,1.4233],[4.7439,1.4487],[4.7959,1.4742],[4.8492,1.4996],[4.9039,1.525],[4.9599,1.5504],[5.0173,1.5758],[5.0761,1.6012],[5.1363,1.6267],[5.1978,1.6521],[5.2608,1.6775],[5.3252,1.7029],[5.3911,1.7283],[5.4585,1.7537],[5.5273,1.7792],[5.5976,1.8046],[5.6694,1.83],[5.7428,1.8554],[5.8176,1.8808],[5.8941,1.9062],[5.9721,1.9317],[6.0516,1.9571],[6.1328,1.9825],[6.2156,2.0079],[6.2999,2.0333],[6.386,2.0587],[6.4736,2.0842],[6.563,2.1096],[6.654,2.135],[6.7467,2.1604],[6.8411,2.1858],[6.9373,2.2112],[7.0351,2.2367],[7.1347,2.2621],[7.2361,2.2875],[7.3393,2.3129],[7.4442,2.3383],[7.551,2.3638],[7.6596,2.3892],[7.77,2.4146],[7.8823,2.44],[7.9964,2.4654],[8.1124,2.4908],[8.2303,2.5162],[8.3501,2.5417],[8.4718,2.5671],[8.5955,2.5925],[8.7211,2.6179],[8.8486,2.6433],[8.9782,2.6688],[9.1097,2.6942],[9.2433,2.7196],[9.3788,2.745],[9.5164,2.7704],[9.6561,2.7958],[9.7978,2.8212],[9.9416,2.8467],[10.0875,2.8721],[10.2354,2.8975],[10.3856,2.9229],[10.5378,2.9483],[10.6922,2.9737],[10.8487,2.9992],[11.0075,3.0246],[11.1684,3.05]]}],"segments":[{"from":[0,0],"to":[11,11]},{"from":[0,1.6615],"to":[4.4401,11.1]},{"from":[1.6615,0],"to":[11.1,4.4401]},{"from":[1.5,4.8501],"to":[2.7,4.8501]},{"from":[2.7,4.8501],"to":[2.7,7.401]},{"from":[4.8501,1.5],"to":[4.8501,2.7]},{"from":[4.8501,2.7],"to":[7.401,2.7]},{"from":[-0.9,5.9],"to":[1.42,4.95]}],"points":[{"at":[1.5,4.8501]},{"at":[4.8501,1.5],"label":"(\\mathit{a}, \\mathit{f}⁻¹(\\mathit{a}))","labelSide":"se"}],"texts":[{"at":[-0.95,6.1],"text":"(f⁻¹(a), a)","italic":true,"anchor":"end"},{"at":[2.0,11.6],"text":"f(x)","italic":true,"anchor":"end"},{"at":[5.0,11.6],"text":"slope = \\mathit{f}′(\\mathit{f}⁻¹(\\mathit{a})) = \\mathit{q}/\\mathit{p}"},{"at":[9.6,8.4],"text":"y = x","italic":true},{"at":[8.0,5.6],"text":"slope = (\\mathit{f}⁻¹)′(\\mathit{a}) = \\mathit{p}/\\mathit{q}"},{"at":[11.3,3.0],"text":"f⁻¹(x)","italic":true},{"at":[2.1,4.35],"text":"p","italic":true,"anchor":"middle"},{"at":[2.95,6.1],"text":"q","italic":true},{"at":[4.5,2.1],"text":"p","italic":true,"anchor":"end"},{"at":[6.1,2.95],"text":"q","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The tangent lines of a function and its inverse are related; so, too, are the derivatives of these functions.*

We may also derive the formula for the derivative of the inverse by first recalling that $x=f\left(f^{-1}(x)\right).$ Then by differentiating both sides of this equation (using the chain rule on the right), we obtain

$$1=f'\left(f^{-1}(x)\right)\left(f^{-1}\right)'(x).$$

Solving for $\left(f^{-1}\right)'(x),$ we obtain

$$\left(f^{-1}\right)'(x)=\tfrac{1}{f'\left(f^{-1}(x)\right)}.$$

We summarize this result in the following theorem.

{{< callout type="info" >}}
**Inverse Function Theorem.** Let $f(x)$ be a function that is both invertible and differentiable. Let $y=f^{-1}(x)$ be the inverse of $f(x).$ For all $x$ satisfying $f'\left(f^{-1}(x)\right)\ne0,$

$$\tfrac{dy}{dx}=\tfrac{d}{dx}\left(f^{-1}(x)\right)=\left(f^{-1}\right)'(x)=\tfrac{1}{f'\left(f^{-1}(x)\right)}.$$

Alternatively, if $y=g(x)$ is the inverse of $f(x),$ then

$$g'(x)=\tfrac{1}{f'(g(x))}.$$
{{< /callout >}}

### Example: Applying the Inverse Function Theorem

Use the inverse function theorem to find the derivative of $g(x)=\tfrac{x+2}{x}.$ Compare the resulting derivative to that obtained by differentiating the function directly.

**Solution**

The inverse of $g(x)=\tfrac{x+2}{x}$ is $f(x)=\tfrac{2}{x-1}.$ Since $g'(x)=\tfrac{1}{f'(g(x))},$ begin by finding $f'(x).$ Thus,

$$f'(x)=\tfrac{-2}{(x-1)^2}\quad\text{and}\quad f'(g(x))=\tfrac{-2}{(g(x)-1)^2}=\tfrac{-2}{\left(\tfrac{x+2}{x}-1\right)^2}=-\tfrac{x^2}{2}.$$

Finally,

$$g'(x)=\tfrac{1}{f'(g(x))}=-\tfrac{2}{x^2}.$$

We can verify that this is the correct derivative by applying the quotient rule to $g(x)$ to obtain

$$g'(x)=-\tfrac{2}{x^2}.$$

{{< fillin
  question="Use the inverse function theorem to find the derivative of $g(x)=\tfrac{1}{x+2}.$ Compare the result obtained by differentiating $g(x)$ directly."
  answer="-\frac{1}{(x+2)^2}"
  answerDisplay="$g'(x)=-\tfrac{1}{(x+2)^2}$"
  hint="Use the preceding example as a guide."
>}}

### Example: Applying the Inverse Function Theorem

Use the inverse function theorem to find the derivative of $g(x)=\sqrt[3]{x}.$

**Solution**

The function $g(x)=\sqrt[3]{x}$ is the inverse of the function $f(x)=x^3.$ Since $g'(x)=\tfrac{1}{f'(g(x))},$ begin by finding $f'(x).$ Thus,

$$f'(x)=3x^2\quad\text{and}\quad f'(g(x))=3\left(\sqrt[3]{x}\right)^2=3x^{2/3}.$$

Finally,

$$g'(x)=\tfrac{1}{3x^{2/3}}=\tfrac{1}{3}x^{-2/3}.$$

{{< fillin
  question="Find the derivative of $g(x)=\sqrt[5]{x}$ by applying the inverse function theorem."
  answer="\frac{1}{5}x^{-4/5}"
  answerDisplay="$g'(x)=\tfrac{1}{5}x^{-4/5}$"
  hint="$g(x)$ is the inverse of $f(x)=x^5.$"
>}}

From the previous example, we see that we can use the inverse function theorem to extend the power rule to exponents of the form $\tfrac{1}{n},$ where $n$ is a positive integer. This extension will ultimately allow us to differentiate $x^q,$ where $q$ is any rational number.

{{< callout type="info" >}}
**Extending the Power Rule to Rational Exponents.** The power rule may be extended to rational exponents. That is, if $n$ is a positive integer, then

$$\tfrac{d}{dx}\left(x^{1/n}\right)=\tfrac{1}{n}x^{(1/n)-1}.$$

Also, if $n$ is a positive integer and $m$ is an arbitrary integer, then

$$\tfrac{d}{dx}\left(x^{m/n}\right)=\tfrac{m}{n}x^{(m/n)-1}.$$
{{< /callout >}}

**Proof**

The function $g(x)=x^{1/n}$ is the inverse of the function $f(x)=x^n.$ Since $g'(x)=\tfrac{1}{f'(g(x))},$ begin by finding $f'(x).$ Thus,

$$f'(x)=nx^{n-1}\quad\text{and}\quad f'(g(x))=n\left(x^{1/n}\right)^{n-1}=nx^{(n-1)/n}.$$

Finally,

$$g'(x)=\tfrac{1}{nx^{(n-1)/n}}=\tfrac{1}{n}x^{(1-n)/n}=\tfrac{1}{n}x^{(1/n)-1}.$$

To differentiate $x^{m/n}$ we must rewrite it as $\left(x^{1/n}\right)^m$ and apply the chain rule. Thus,

$$\tfrac{d}{dx}\left(x^{m/n}\right)=\tfrac{d}{dx}\left(\left(x^{1/n}\right)^m\right)=m\left(x^{1/n}\right)^{m-1}\cdot\tfrac{1}{n}x^{(1/n)-1}=\tfrac{m}{n}x^{(m/n)-1}.$$

□

### Example: Applying the Power Rule to a Rational Power

Find an equation of the line tangent to the graph of $y=x^{2/3}$ at $x=8.$

**Solution**

First find $\tfrac{dy}{dx}$ and evaluate it at $x=8.$ Since

$$\tfrac{dy}{dx}=\tfrac{2}{3}x^{-1/3}\quad\text{and}\quad\left.\tfrac{dy}{dx}\right|_{x=8}=\tfrac{1}{3}$$

the slope of the tangent line to the graph at $x=8$ is $\tfrac{1}{3}.$

Substituting $x=8$ into the original function, we obtain $y=4.$ Thus, the tangent line passes through the point $(8,4).$ Substituting into the point-slope formula for a line, we obtain the tangent line

$$y=\tfrac{1}{3}x+\tfrac{4}{3}.$$

{{< fillin
  question="Find the derivative of $s(t)=\sqrt{2t+1}.$"
  answer="(2t+1)^{-1/2}"
  answerDisplay="$s'(t)=(2t+1)^{-1/2}$"
  hint="Use the chain rule."
>}}

## Derivatives of Inverse Trigonometric Functions

We now turn our attention to finding derivatives of inverse trigonometric functions. These derivatives will prove invaluable in the study of integration later in this text. The derivatives of inverse trigonometric functions are quite surprising in that their derivatives are actually algebraic functions. Previously, derivatives of algebraic functions have proven to be algebraic functions and derivatives of trigonometric functions have been shown to be trigonometric functions. Here, for the first time, we see that the derivative of a function need not be of the same type as the original function.

### Example: Derivative of the Inverse Sine Function

Use the inverse function theorem to find the derivative of $g(x)=\sin^{-1}x.$

**Solution**

Since for $x$ in the interval $\left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right],$ $f(x)=\sin x$ is the inverse of $g(x)=\sin^{-1}x,$ begin by finding $f'(x).$ Since

$$f'(x)=\cos x\quad\text{and}\quad f'(g(x))=\cos\left(\sin^{-1}x\right)=\sqrt{1-x^2},$$

we see that

$$g'(x)=\tfrac{d}{dx}\left(\sin^{-1}x\right)=\tfrac{1}{f'(g(x))}=\tfrac{1}{\sqrt{1-x^2}}.$$

**Analysis**

To see that $\cos\left(\sin^{-1}x\right)=\sqrt{1-x^2},$ consider the following argument. Set $\sin^{-1}x=\theta.$ In this case, $\sin\theta=x$ where $-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}.$ We begin by considering the case where $0<\theta<\tfrac{\pi}{2}.$ Since $\theta$ is an acute angle, we may construct a right triangle having acute angle $\theta,$ a hypotenuse of length $1$ and the side opposite angle $\theta$ having length $x.$ From the Pythagorean theorem, the side adjacent to angle $\theta$ has length $\sqrt{1-x^2}.$ This triangle is shown in the figure below. Using the triangle, we see that $\cos\left(\sin^{-1}x\right)=\cos\theta=\sqrt{1-x^2}.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle with an acute angle θ at its left corner and the right angle, marked with a square, at its lower right corner. The hypotenuse is labeled 1, the vertical side opposite θ is labeled x, and the horizontal side adjacent to θ is labeled √(1 − x²).","unit":220,"polygons":[{"points":[[0,0],[0.8415,0],[0.8415,0.5402]],"rightAngles":[1],"edgeLabels":["√(1 − \\mathit{x}²)","\\mathit{x}","1"]}],"circles":[{"at":[0,0],"r":0.13,"from":0,"to":32.7}],"texts":[{"at":[0.16,0.035],"text":"θ","italic":true}]}
{{< /apfigure >}}

*Using a right triangle having acute angle $\theta,$ a hypotenuse of length $1,$ and the side opposite angle $\theta$ having length $x,$ we can see that $\cos\left(\sin^{-1}x\right)=\cos\theta=\sqrt{1-x^2}.$*

In the case where $-\tfrac{\pi}{2}<\theta<0,$ we make the observation that $0<-\theta<\tfrac{\pi}{2}$ and hence

$$\cos\left(\sin^{-1}x\right)=\cos\theta=\cos(-\theta)=\sqrt{1-x^2}.$$

Now if $\theta=\tfrac{\pi}{2}$ or $\theta=-\tfrac{\pi}{2},$ $x=1$ or $x=-1,$ and since in either case $\cos\theta=0$ and $\sqrt{1-x^2}=0,$ we have

$$\cos\left(\sin^{-1}x\right)=\cos\theta=\sqrt{1-x^2}.$$

Finally, if $\theta=0,$ $x=0$ and $\cos\theta=\sqrt{1-0}=1.$

Consequently, in all cases, $\cos\left(\sin^{-1}x\right)=\sqrt{1-x^2}.$

### Example: Applying the Chain Rule to the Inverse Sine Function

Apply the chain rule to the formula derived in the example above to find the derivative of $h(x)=\sin^{-1}(g(x))$ and use this result to find the derivative of $h(x)=\sin^{-1}\left(2x^3\right).$

**Solution**

Applying the chain rule to $h(x)=\sin^{-1}(g(x)),$ we have

$$h'(x)=\tfrac{1}{\sqrt{1-(g(x))^2}}g'(x).$$

Now let $g(x)=2x^3,$ so $g'(x)=6x^2.$ Substituting into the previous result, we obtain

$$\begin{array}{rcl}h'(x)&=&\tfrac{1}{\sqrt{1-4x^6}}\cdot6x^2\\[4pt] &=&\tfrac{6x^2}{\sqrt{1-4x^6}}.\end{array}$$

{{< fillin
  question="Use the inverse function theorem to find the derivative of $g(x)=\tan^{-1}x.$"
  answer="\frac{1}{1+x^2}"
  answerDisplay="$g'(x)=\tfrac{1}{1+x^2}$"
  hint="The inverse of $g(x)$ is $f(x)=\tan x.$ Use the example on the derivative of the inverse sine function as a guide."
>}}

The derivatives of the remaining inverse trigonometric functions may also be found by using the inverse function theorem. These formulas are provided in the following theorem.

{{< callout type="info" >}}
**Derivatives of Inverse Trigonometric Functions.**

$$\tfrac{d}{dx}\sin^{-1}x=\tfrac{1}{\sqrt{1-x^2}}$$

$$\tfrac{d}{dx}\cos^{-1}x=\tfrac{-1}{\sqrt{1-x^2}}$$

$$\tfrac{d}{dx}\tan^{-1}x=\tfrac{1}{1+x^2}$$

$$\tfrac{d}{dx}\cot^{-1}x=\tfrac{-1}{1+x^2}$$

$$\tfrac{d}{dx}\sec^{-1}x=\tfrac{1}{\lvert x\rvert\sqrt{x^2-1}}$$

$$\tfrac{d}{dx}\csc^{-1}x=\tfrac{-1}{\lvert x\rvert\sqrt{x^2-1}}$$
{{< /callout >}}

### Example: Applying Differentiation Formulas to an Inverse Tangent Function

Find the derivative of $f(x)=\tan^{-1}\left(x^2\right).$

**Solution**

Let $g(x)=x^2,$ so $g'(x)=2x.$ Substituting into the formula for $\tfrac{d}{dx}\tan^{-1}x$ above, we obtain

$$f'(x)=\tfrac{1}{1+\left(x^2\right)^2}\cdot(2x).$$

Simplifying, we have

$$f'(x)=\tfrac{2x}{1+x^4}.$$

### Example: Applying Differentiation Formulas to an Inverse Sine Function

Find the derivative of $h(x)=x^2\sin^{-1}x.$

**Solution**

By applying the product rule, we have

$$h'(x)=2x\sin^{-1}x+\tfrac{1}{\sqrt{1-x^2}}\cdot x^2.$$

{{< fillin
  question="Find the derivative of $h(x)=\cos^{-1}(3x-1).$"
  answer="\frac{-3}{\sqrt{6x-9x^2}}"
  answerDisplay="$h'(x)=\tfrac{-3}{\sqrt{6x-9x^2}}$"
  hint="Use the formula for $\tfrac{d}{dx}\cos^{-1}x$ with $g(x)=3x-1.$"
>}}

### Example: Applying the Inverse Tangent Function

The position of a particle at time $t$ is given by $s(t)=\tan^{-1}\left(\tfrac{1}{t}\right)$ for $t\ge\tfrac{1}{2}.$ Find the velocity of the particle at time $t=1.$

**Solution**

Begin by differentiating $s(t)$ in order to find $v(t).$ Thus,

$$v(t)=s'(t)=\tfrac{1}{1+\left(\tfrac{1}{t}\right)^2}\cdot\tfrac{-1}{t^2}.$$

Simplifying, we have

$$v(t)=-\tfrac{1}{t^2+1}.$$

Thus, $v(1)=-\tfrac{1}{2}.$

{{< fillin
  question="Find an equation of the line tangent to the graph of $f(x)=\sin^{-1}x$ at $x=0.$ Enter the equation in the form $y=mx+b.$"
  answer="y=x"
  answerForm="slope-intercept-form"
  answerDisplay="$y=x$"
  hint="$f'(0)$ is the slope of the tangent line."
>}}

## Key concepts

- The inverse function theorem allows us to compute derivatives of inverse functions without using the limit definition of the derivative.
- We can use the inverse function theorem to develop differentiation formulas for the inverse trigonometric functions.

## Key equations

| | |
| :--- | :--- |
| **Inverse function theorem** | $\left(f^{-1}\right)'(x)=\tfrac{1}{f'\left(f^{-1}(x)\right)}$ whenever $f'\left(f^{-1}(x)\right)\ne0$ and $f(x)$ is differentiable. |
| **Power rule with rational exponents** | $\tfrac{d}{dx}\left(x^{m/n}\right)=\tfrac{m}{n}x^{(m/n)-1}.$ |
| **Derivative of inverse sine function** | $\tfrac{d}{dx}\sin^{-1}x=\tfrac{1}{\sqrt{1-(x)^2}}$ |
| **Derivative of inverse cosine function** | $\tfrac{d}{dx}\cos^{-1}x=\tfrac{-1}{\sqrt{1-(x)^2}}$ |
| **Derivative of inverse tangent function** | $\tfrac{d}{dx}\tan^{-1}x=\tfrac{1}{1+(x)^2}$ |
| **Derivative of inverse cotangent function** | $\tfrac{d}{dx}\cot^{-1}x=\tfrac{-1}{1+(x)^2}$ |
| **Derivative of inverse secant function** | $\tfrac{d}{dx}\sec^{-1}x=\tfrac{1}{\lvert x\rvert\sqrt{(x)^2-1}}$ |
| **Derivative of inverse cosecant function** | $\tfrac{d}{dx}\csc^{-1}x=\tfrac{-1}{\lvert x\rvert\sqrt{(x)^2-1}}$ |

## Practice

### Calculate the derivative of an inverse function

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = f(x) on a grid from −4 to 4 on both axes: a curve that starts at the point (−2, 0) and rises, ever more gently, through (−1, 1) and (2, 2), reaching a height of about 2.4 at x = 4.","xMin":-4.4,"xMax":4.4,"yMin":-4.4,"yMax":4.4,"unit":30,"grid":true,"tickLabels":true,"curves":[{"kind":"sqrt","h":-2,"from":-2,"to":4,"arrows":false}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Sketch the graph of $y=f^{-1}(x)$ from the graph of $y=f(x)$ above, and use it to estimate $\left(f^{-1}\right)'(1).$ Which value is the best estimate?"
  answer="$2$"
  hint="Reflect the graph across the line $y=x,$ then estimate the slope of the reflected graph where $x=1;$ or find where $f(x)=1,$ estimate the slope of $f$ there, and take its reciprocal."
>}}
$0.3$
$0.5$
$2$
$3.5$
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = f(x) on a grid from −4 to 4 on both axes: a quarter of a circle centered at the origin, starting at the point (0, 4) and falling, ever more steeply, to the point (4, 0).","xMin":-4.4,"xMax":4.4,"yMin":-4.4,"yMax":4.4,"unit":30,"grid":true,"tickLabels":true,"polylines":[{"through":[[0.0,4.0],[0.0393,3.9998],[0.0785,3.9992],[0.1178,3.9983],[0.157,3.9969],[0.1963,3.9952],[0.2355,3.9931],[0.2747,3.9906],[0.3138,3.9877],[0.353,3.9844],[0.3921,3.9807],[0.4311,3.9767],[0.4701,3.9723],[0.5091,3.9675],[0.548,3.9623],[0.5869,3.9567],[0.6257,3.9508],[0.6645,3.9444],[0.7032,3.9377],[0.7418,3.9306],[0.7804,3.9231],[0.8188,3.9153],[0.8572,3.9071],[0.8956,3.8985],[0.9338,3.8895],[0.9719,3.8801],[1.01,3.8704],[1.0479,3.8603],[1.0858,3.8498],[1.1235,3.839],[1.1611,3.8278],[1.1987,3.8162],[1.2361,3.8042],[1.2734,3.7919],[1.3105,3.7792],[1.3476,3.7662],[1.3845,3.7528],[1.4212,3.739],[1.4579,3.7249],[1.4944,3.7104],[1.5307,3.6955],[1.5669,3.6803],[1.603,3.6648],[1.6389,3.6488],[1.6746,3.6326],[1.7102,3.616],[1.7456,3.599],[1.7809,3.5817],[1.816,3.564],[1.8509,3.546],[1.8856,3.5277],[1.9201,3.509],[1.9545,3.49],[1.9887,3.4706],[2.0226,3.4509],[2.0564,3.4309],[2.09,3.4106],[2.1234,3.3899],[2.1566,3.3689],[2.1895,3.3475],[2.2223,3.3259],[2.2548,3.3039],[2.2872,3.2816],[2.3193,3.259],[2.3511,3.2361],[2.3828,3.2128],[2.4142,3.1893],[2.4454,3.1654],[2.4764,3.1413],[2.5071,3.1168],[2.5376,3.092],[2.5678,3.067],[2.5978,3.0416],[2.6275,3.016],[2.657,2.99],[2.6862,2.9638],[2.7152,2.9373],[2.7439,2.9105],[2.7723,2.8834],[2.8005,2.8561],[2.8284,2.8284],[2.8561,2.8005],[2.8834,2.7723],[2.9105,2.7439],[2.9373,2.7152],[2.9638,2.6862],[2.99,2.657],[3.016,2.6275],[3.0416,2.5978],[3.067,2.5678],[3.092,2.5376],[3.1168,2.5071],[3.1413,2.4764],[3.1654,2.4454],[3.1893,2.4142],[3.2128,2.3828],[3.2361,2.3511],[3.259,2.3193],[3.2816,2.2872],[3.3039,2.2548],[3.3259,2.2223],[3.3475,2.1895],[3.3689,2.1566],[3.3899,2.1234],[3.4106,2.09],[3.4309,2.0564],[3.4509,2.0226],[3.4706,1.9887],[3.49,1.9545],[3.509,1.9201],[3.5277,1.8856],[3.546,1.8509],[3.564,1.816],[3.5817,1.7809],[3.599,1.7456],[3.616,1.7102],[3.6326,1.6746],[3.6488,1.6389],[3.6648,1.603],[3.6803,1.5669],[3.6955,1.5307],[3.7104,1.4944],[3.7249,1.4579],[3.739,1.4212],[3.7528,1.3845],[3.7662,1.3476],[3.7792,1.3105],[3.7919,1.2734],[3.8042,1.2361],[3.8162,1.1987],[3.8278,1.1611],[3.839,1.1235],[3.8498,1.0858],[3.8603,1.0479],[3.8704,1.01],[3.8801,0.9719],[3.8895,0.9338],[3.8985,0.8956],[3.9071,0.8572],[3.9153,0.8188],[3.9231,0.7804],[3.9306,0.7418],[3.9377,0.7032],[3.9444,0.6645],[3.9508,0.6257],[3.9567,0.5869],[3.9623,0.548],[3.9675,0.5091],[3.9723,0.4701],[3.9767,0.4311],[3.9807,0.3921],[3.9844,0.353],[3.9877,0.3138],[3.9906,0.2747],[3.9931,0.2355],[3.9952,0.1963],[3.9969,0.157],[3.9983,0.1178],[3.9992,0.0785],[3.9998,0.0393],[4.0,0.0]]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Sketch the graph of $y=f^{-1}(x)$ from the graph of $y=f(x)$ above, and use it to estimate $\left(f^{-1}\right)'(1).$ Which value is the best estimate?"
  answer="$-\tfrac{1}{\sqrt{15}}$"
  hint="Reflect the graph across the line $y=x$ and compare the reflection with the original; then find the slope of the reflected graph where $x=1.$"
>}}
$-\sqrt{15}$
$-\tfrac{1}{\sqrt{15}}$
$\tfrac{1}{\sqrt{15}}$
$\sqrt{15}$
{{< /multiplechoice >}}

{{< fillin
  question="Use the function $f(x)=2x^3-3$ to find $\tfrac{df}{dx}$ at $x=1.$"
  answer="6"
  answerForm="decimal"
  answerDisplay="$6$"
  hint="Differentiate $f(x)$ with the power rule and substitute $x=1.$"
>}}

{{< fillin
  question="Use the function $y=f(x)=2x^3-3$ to find $x=f^{-1}(y).$ Enter the expression for $x$ in terms of $y.$"
  answer="\left(\frac{y+3}{2}\right)^{1/3}"
  answerDisplay="$x=f^{-1}(y)=\left(\tfrac{y+3}{2}\right)^{1/3}$"
  hint="Solve $y=2x^3-3$ for $x.$"
>}}

{{< fillin
  question="For $f(x)=2x^3-3,$ use the inverse function $x=f^{-1}(y)$ to find $\tfrac{df^{-1}}{dy}$ at $y=f(1).$ Enter the exact value."
  answer="\frac{1}{6}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{6}$"
  hint="Find $y=f(1),$ differentiate $f^{-1}(y)$ with respect to $y$ by the chain rule, and evaluate at that $y.$"
>}}

{{< fillin
  question="Find $\left(f^{-1}\right)'(a)$ for $f(x)=x^3+2x+3,$ $a=0.$"
  answer="\frac{1}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{5}$"
  hint="Find the $x$ with $f(x)=a,$ then use $\left(f^{-1}\right)'(a)=\tfrac{1}{f'\left(f^{-1}(a)\right)}.$"
>}}

{{< fillin
  question="Find $\left(f^{-1}\right)'(a)$ for $f(x)=x-\tfrac{2}{x},$ $x<0,$ $a=1.$ Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{3}$"
  hint="Solve $f(x)=a$ for the $x$ in the given domain, then use $\left(f^{-1}\right)'(a)=\tfrac{1}{f'\left(f^{-1}(a)\right)}.$"
>}}

{{< fillin
  question="For the function $y=f(x)=\sqrt{x-4},$ find the slope of the tangent line to its inverse function $f^{-1}$ at the indicated point $P(2,8).$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
  hint="$P$ lies on the graph of $f^{-1},$ so $f(8)=2;$ the slope there is $\tfrac{1}{f'(8)}.$"
>}}

{{< fillin
  question="For the function $y=f(x)=\sqrt{x-4},$ find an equation of the tangent line to the graph of $f^{-1}$ at the indicated point $P(2,8).$ Enter the equation in the form $y=mx+b.$"
  answer="y=4x"
  answerForm="slope-intercept-form"
  answerDisplay="$y=4x$"
  hint="Use the point $P$ and the slope of $f^{-1}$ at $P$ in the point-slope equation, then solve it for $y.$"
>}}

{{< fillin
  question="For the function $y=f(x)=-x^3-x+2,$ find the slope of the tangent line to its inverse function $f^{-1}$ at the indicated point $P(-8,2).$ Enter the exact value."
  answer="-\frac{1}{13}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{1}{13}$"
  hint="$P$ lies on the graph of $f^{-1},$ so $f(2)=-8;$ the slope there is $\tfrac{1}{f'(2)}.$"
>}}

{{< fillin
  question="For the function $y=f(x)=-x^3-x+2,$ find an equation of the tangent line to the graph of $f^{-1}$ at the indicated point $P(-8,2).$ Enter the equation in the form $y=mx+b.$"
  answer="y=-\frac{1}{13}x+\frac{18}{13}"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-\tfrac{1}{13}x+\tfrac{18}{13}$"
  hint="Use the point $P$ and the slope of $f^{-1}$ at $P$ in the point-slope equation, then solve it for $y.$"
>}}

{{< fillin
  question="Use the given values to find $\left(f^{-1}\right)'(a){:}$ $f(\pi)=0,$ $f'(\pi)=-1,$ $a=0.$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="Since $f(\pi)=a,$ $f^{-1}(a)=\pi;$ use $\left(f^{-1}\right)'(a)=\tfrac{1}{f'\left(f^{-1}(a)\right)}.$"
>}}

{{< fillin
  question="Use the given values to find $\left(f^{-1}\right)'(a){:}$ $f\left(\tfrac{1}{3}\right)=-8,$ $f'\left(\tfrac{1}{3}\right)=2,$ $a=-8.$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Since $f\left(\tfrac{1}{3}\right)=a,$ $f^{-1}(a)=\tfrac{1}{3};$ use $\left(f^{-1}\right)'(a)=\tfrac{1}{f'\left(f^{-1}(a)\right)}.$"
>}}

{{< fillin
  question="Use the given values to find $\left(f^{-1}\right)'(a){:}$ $f(1)=-3,$ $f'(1)=10,$ $a=-3.$"
  answer="\frac{1}{10}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{10}$"
  hint="Since $f(1)=a,$ $f^{-1}(a)=1;$ use $\left(f^{-1}\right)'(a)=\tfrac{1}{f'\left(f^{-1}(a)\right)}.$"
>}}

### Recognize the derivatives of the standard inverse trigonometric functions

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\sin^{-1}\left(x^2\right).$"
  answer="\frac{2x}{\sqrt{1-x^4}}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{2x}{\sqrt{1-x^4}}$"
  hint="Use the formula for $\tfrac{d}{dx}\sin^{-1}x$ with the chain rule, the inner function being $x^2.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\sec^{-1}\left(\tfrac{1}{x}\right).$"
  answer="\frac{-1}{\sqrt{1-x^2}}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{-1}{\sqrt{1-x^2}}$"
  hint="Use the formula for $\tfrac{d}{dx}\sec^{-1}x$ with the chain rule, the inner function being $\tfrac{1}{x};$ then simplify, writing $\tfrac{1}{x^2}-1=\tfrac{1-x^2}{x^2}.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\left(1+\tan^{-1}x\right)^3.$"
  answer="\frac{3(1+\tan^{-1}x)^2}{1+x^2}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{3\left(1+\tan^{-1}x\right)^2}{1+x^2}$"
  hint="Use the power rule with the chain rule, and the formula for $\tfrac{d}{dx}\tan^{-1}x$ for the inner function."
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\tfrac{1}{\tan^{-1}(x)}.$"
  answer="\frac{-1}{(1+x^2)(\tan^{-1}x)^2}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{-1}{\left(1+x^2\right)\left(\tan^{-1}x\right)^2}$"
  hint="Write $y=\left(\tan^{-1}x\right)^{-1}$ and use the chain rule with the formula for $\tfrac{d}{dx}\tan^{-1}x.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\cot^{-1}\sqrt{4-x^2}.$"
  answer="\frac{x}{(5-x^2)\sqrt{4-x^2}}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{x}{\left(5-x^2\right)\sqrt{4-x^2}}$"
  hint="Use the formula for $\tfrac{d}{dx}\cot^{-1}x$ with the chain rule, the inner function being $\sqrt{4-x^2}.$"
>}}

{{< fillin
  question="Use the function $f(x)=\sin x$ to find $\tfrac{df}{dx}$ at $x=0.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Differentiate $\sin x$ and substitute $x=0.$"
>}}

{{< fillin
  question="Use the function $y=f(x)=\sin x$ to find $x=f^{-1}(y).$ Enter the expression for $x$ in terms of $y.$"
  answer="\sin^{-1}y"
  answerDisplay="$x=f^{-1}(y)=\sin^{-1}y$"
  hint="Solve $y=\sin x$ for $x$ with an inverse trigonometric function."
>}}

{{< fillin
  question="For $f(x)=\sin x,$ use the inverse function $x=f^{-1}(y)$ to find $\tfrac{df^{-1}}{dy}$ at $y=f(0).$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Find $y=f(0),$ differentiate $f^{-1}(y)$ with respect to $y$ with the formula for the inverse function, and evaluate at that $y.$"
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A pole standing on level ground, labeled 75 ft. A wire, labeled x, runs from the top of the pole down to a point on the ground to its right, where it makes an angle θ with the ground.","unit":60,"polygons":[{"points":[[-0.14,0],[0,0],[0,3],[-0.14,3]],"fill":true}],"segments":[{"from":[-0.6,0],"to":[2.8,0]},{"from":[0,3],"to":[2.4,0]}],"circles":[{"at":[2.4,0],"r":0.35,"from":128.6598,"to":180}],"texts":[{"at":[-0.3,1.5],"text":"75 ft","anchor":"end"},{"at":[1.35,1.75],"text":"x","italic":true},{"at":[1.82,0.1],"text":"θ","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="A pole stands 75 feet tall. An angle $\theta$ is formed when wires of various lengths of $x$ feet are attached from the ground to the top of the pole, as shown in the figure above. Find the rate of change of the angle $\tfrac{d\theta}{dx}$ when a wire of length 90 feet is attached, in radians per foot. Round to four decimal places."
  answer="-0.0168"
  answerForm="decimal"
  answerDisplay="$-0.0168$ radians per foot"
  hint="The pole is the side opposite $\theta$ and the wire is the hypotenuse: write $\theta$ in terms of $x$ with an inverse trigonometric function, differentiate with the chain rule, and substitute $x=90.$"
>}}

The position of a moving hockey puck after $t$ seconds is $s(t)=\tan^{-1}t$ where $s$ is in meters.

{{< fillin
  question="Find the velocity of the hockey puck at any time $t.$"
  answer="\frac{1}{1+t^2}"
  answerDisplay="$v(t)=\tfrac{1}{1+t^2}$"
  hint="The velocity is $s'(t);$ use the formula for $\tfrac{d}{dx}\tan^{-1}x.$"
>}}

{{< fillin
  question="Find the acceleration of the puck at any time $t.$"
  answer="\frac{-2t}{(1+t^2)^2}"
  answerDisplay="$a(t)=\tfrac{-2t}{\left(1+t^2\right)^2}$"
  hint="The acceleration is the derivative of the velocity; use the chain rule."
>}}

{{< fillin
  question="Evaluate the velocity at $t=2$ seconds."
  answer="0.2"
  answerForm="decimal-or-fraction"
  answerDisplay="$0.2$"
  hint="Substitute $t=2$ into the velocity function."
>}}

{{< fillin
  question="Evaluate the acceleration at $t=2$ seconds."
  answer="-0.16"
  answerForm="decimal-or-fraction"
  answerDisplay="$-0.16$"
  hint="Substitute $t=2$ into the acceleration function."
>}}

{{< fillin
  question="Evaluate the acceleration at $t=4$ seconds. Round to three decimal places."
  answer="-0.028"
  answerForm="decimal"
  answerDisplay="$-0.028$"
  hint="Substitute $t=4$ into the acceleration function."
>}}

{{< multiplechoice
  question="What conclusion can be drawn from the velocity and the acceleration at $t=2,$ $4,$ and $6$ seconds?"
  answer="The hockey puck is slowing down at 2, 4, and 6 seconds."
  hint="Compare the sign of the velocity with the sign of the acceleration at each of these times."
>}}
The hockey puck is speeding up at 2, 4, and 6 seconds.
The hockey puck is slowing down at 2, 4, and 6 seconds.
The hockey puck is moving backward at 2, 4, and 6 seconds.
{{< /multiplechoice >}}

A local movie theater with a 30-foot-high screen that is 10 feet above a person’s eye level when seated has a viewing angle $\theta$ (in radians) given by $\theta=\cot^{-1}\tfrac{x}{40}-\cot^{-1}\tfrac{x}{10},$ where $x$ is the distance in feet away from the movie screen that the person is sitting, as shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A side view of a seated person's line of sight to a movie screen. From the person's eye, a horizontal line labeled x runs to the foot of a vertical segment labeled 10, which rises to the bottom of the screen; the shaded screen above it is labeled 30. Lines from the eye run to the bottom and to the top of the screen, and the angle between them at the eye is labeled θ.","unit":4.2,"polygons":[{"points":[[0,10],[0,40],[20,36],[20,11]],"fill":true}],"segments":[{"from":[0,0],"to":[46,0]},{"from":[0,0],"to":[0,10]},{"from":[46,0],"to":[0,10]},{"from":[46,0],"to":[0,40]}],"circles":[{"at":[46,0],"r":9,"from":138.9909,"to":167.7352}],"texts":[{"at":[-2,25],"text":"30","anchor":"end"},{"at":[-2,5],"text":"10","anchor":"end"},{"at":[23,-3.5],"text":"x","italic":true,"anchor":"middle"},{"at":[34,5.2],"text":"θ","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Find $\tfrac{d\theta}{dx}.$"
  answer="\frac{10}{100+x^2}-\frac{40}{1600+x^2}"
  answerDisplay="$\tfrac{d\theta}{dx}=\tfrac{10}{100+x^2}-\tfrac{40}{1{,}600+x^2}$"
  hint="Differentiate each term with the formula for $\tfrac{d}{dx}\cot^{-1}x$ and the chain rule, then simplify each fraction."
>}}

{{< fillin
  question="Evaluate $\tfrac{d\theta}{dx}$ for $x=10.$ Enter the exact value."
  answer="\frac{9}{340}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{9}{340}$"
  hint="Substitute $x=10$ into $\tfrac{d\theta}{dx}$ and combine the two fractions."
>}}

{{< multiplechoice
  question="Interpret the values of $\tfrac{d\theta}{dx}$ for $x=5,$ $10,$ $15,$ and $20.$"
  answer="Between 5 and 20 feet, the viewing angle increases as the person moves farther from the screen."
  hint="Look at the sign of $\tfrac{d\theta}{dx}$ at these distances, and recall what that sign says about $\theta.$"
>}}
Between 5 and 20 feet, the viewing angle decreases as the person moves farther from the screen.
Between 5 and 20 feet, the rate of change of the viewing angle increases as the person moves farther from the screen.
Between 5 and 20 feet, the viewing angle increases as the person moves farther from the screen.
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate $\tfrac{d\theta}{dx}$ for $x=30.$"
  answer="-\frac{3}{500}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{3}{500}$"
  hint="Substitute $x=30$ into $\tfrac{d\theta}{dx}$ and combine the two fractions."
>}}

{{< multiplechoice
  question="Interpret the values of $\tfrac{d\theta}{dx}$ for $x=25,$ $30,$ $35,$ and $40.$"
  answer="Between 25 and 40 feet, the viewing angle decreases as the person moves farther from the screen."
  hint="Look at the sign of $\tfrac{d\theta}{dx}$ at these distances, and recall what that sign says about $\theta.$"
>}}
Between 25 and 40 feet, the viewing angle decreases as the person moves farther from the screen.
Between 25 and 40 feet, the viewing angle increases as the person moves farther from the screen.
Between 25 and 40 feet, the viewing angle is negative.
{{< /multiplechoice >}}

{{< fillin
  question="At what distance $x$ should the person sit to maximize his or her viewing angle? Enter the distance in feet."
  answer="20"
  answerForm="decimal"
  answerDisplay="$20$ feet"
  hint="The viewing angle stops increasing and starts decreasing where $\tfrac{d\theta}{dx}$ changes sign; find the distance where $\tfrac{d\theta}{dx}=0.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 3.7: Derivatives of Inverse Functions](https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source figure is recreated as an apfigure spec: the function and its inverse with their tangent lines are drawn in one colour from a fitted cubic and its reflection across $y=x,$ and the right triangle is drawn as a diagram; cross-references to numbered figures, examples, and equations are reworded to point to them in place, and equation numbers are dropped. The example applying the chain rule to the inverse sine function, and the hint of the checkpoint on $\tan^{-1}x,$ refer in the source to the example on $\sqrt[3]{x};$ both are reworded to point to the example on the derivative of the inverse sine function, which derives the formula they use. The hint of the checkpoint on $\cos^{-1}(3x-1)$ names the formula in place of its equation number, without the source’s stray period. The answer to the checkpoint on $\sqrt[5]{x},$ labelled $g(x)$ in the source, is labelled $g'(x).$ Each checkpoint is an interactive component, and the tangent-line checkpoint asks for the equation in the form $y=mx+b.$ Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the graphs of the first exercise set are redrawn on their grids and their sketches are not asked, each estimate of $\left(f^{-1}\right)'(1)$ being asked as a choice among values; one exercise of the set asking for $\left(f^{-1}\right)'(a)$ is not asked; the parts of the multipart exercises are asked one at a time; the hockey-puck exercise asks the velocity and acceleration at $t=2$ and the acceleration at $t=4$ (rounded to three decimal places) and its conclusion as a choice; the pole exercise pins its rounding; the movie-theater exercise asks $\tfrac{d\theta}{dx}$ at $x=10$ and at $x=30,$ its two interpretations as choices, and the best distance as a number; and the illustrations of the pole and the movie theater are drawn as diagrams, without the pictures of the pole and the person.</small>
