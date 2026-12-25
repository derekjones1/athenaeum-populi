---
title: 'Knowledge Check: Chapters 4–6'
description: >-
  A cumulative self-test covering applications of derivatives, integration,
  and applications of integration — adapted from the Chapter Review
  Exercises of OpenStax Calculus Volume 1 and graded against the book's
  official Answer Key.
source_chapters: "4-6"
weight: 8
---

{{< callout type="info" >}}
  **Test yourself on Chapters 4–6.** The questions come from the source
  textbook's Chapter Review Exercises and are graded against the book's
  official Answer Key; the two exceptions, in Sections 5.4 and 6.7, are
  described at the foot of the page. There are no hints — treat it like a
  test. Questions are grouped by the section they cover, so a miss tells
  you exactly which section to review.
{{< /callout >}}

*Typing an answer: type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line.*

## Chapter 4: Applications of Derivatives

### 4.1 Related Rates

{{< fillin
  question="A car is being compacted into a rectangular solid. The volume is decreasing at a rate of $2$ m³/sec. The length and width of the compactor are square, but the height is not the same length as the length and width. If the length and width walls move toward each other at a rate of $0.25$ m/sec, so that the length and the width each decrease at $0.25$ m/sec, find the rate at which the height is changing when the length and width are $2$ m and the height is $1.5$ m. Enter the rate of change in meters per second, negative if the quantity is decreasing."
  answer="-0.125"
  answerForm="decimal-or-fraction"
  answerDisplay="$-0.125$ m/sec: the height is decreasing at $0.125$ m/sec"
>}}

### 4.2 Linear Approximations and Differentials

{{< fillin
  question="Find the linear approximation $L(x)$ to $y=x^2+\tan(\pi x)$ near $x=\tfrac{1}{4}.$ Enter $L(x)$ with exact coefficients."
  answer="\frac{17}{16}+\frac{1}{2}(1+4\pi)(x-\frac{1}{4})"
  answerDisplay="$L(x)=\tfrac{17}{16}+\tfrac{1}{2}(1+4\pi)\left(x-\tfrac{1}{4}\right)$"
>}}

### 4.3 Maxima and Minima

{{< fillin
  question="Find the critical points and the local and absolute extrema of the function $f(x)=x+\sin^2(x)$ over $[0,\pi].$ Enter the $x$-value(s) of every critical point in $(0,\pi).$ Enter the exact value(s)."
  answer="\frac{3\pi}{4}"
  answerForm="radians single-term"
  answerDisplay="$x=\tfrac{3\pi}{4}$"
>}}

{{< fillin
  question="Find the critical points and the local and absolute extrema of the function $f(x)=x+\sin^2(x)$ over $[0,\pi].$ Enter the $x$-value(s) where the absolute minimum occurs. Enter the exact value(s)."
  answer="0"
  answerForm="radians single-term"
  answerDisplay="$x=0$"
>}}

{{< fillin
  question="Find the critical points and the local and absolute extrema of the function $f(x)=x+\sin^2(x)$ over $[0,\pi].$ Enter the $x$-value(s) where the absolute maximum occurs. Enter the exact value(s)."
  answer="\pi"
  answerForm="radians single-term"
  answerDisplay="$x=\pi$"
>}}

{{< fillin
  question="Graph the function $y=\tfrac{1}{x(x+1)^2}$ by hand. Make sure to label the inflection points, critical points, zeros, and asymptotes. Enter the $x$-value(s) of every critical point. Enter the exact value(s)."
  answer="-\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=-\tfrac{1}{3}$"
>}}

### 4.4 The Mean Value Theorem

{{< multiplechoice
  question="True or false? Assume that $f(x)$ is continuous and differentiable. If $f(-1)=-6$ and $f(1)=2,$ then there exists at least one point $x\in[-1,1]$ such that $f'(x)=4.$"
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

### 4.5 Derivatives and the Shape of a Graph

{{< multiplechoice
  question="True or false? Assume that $f(x)$ is continuous and differentiable. There is a function such that $f(x)<0,$ $f'(x)>0,$ and $f''(x)<0.$"
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f′, from about (−3.1, −4) to a point just right of x = 4 at height 1. The curve rises through the x-axis at x = −2 to a high point near (−1.1, 0.9), falls through the origin to a low point near (0.8, −0.4), rises to touch the x-axis at x = 2 without crossing it, falls to a low point near (3.5, −3.7), and rises steeply through the x-axis at x = 4.","xMin":-4.6,"xMax":6.6,"yMin":-4.6,"yMax":1.6,"unit":40,"grid":false,"tickLabels":"x","xTickSides":[{"at":-2,"side":"nw"},{"at":2,"side":"ne"},{"at":4,"side":"se"}],"xTickStep":1,"yTickStep":1,"xBareTicks":[-3,-1,1,3,5],"yMarks":[{"at":1},{"at":-1},{"at":-2},{"at":-3},{"at":-4}],"polynomials":[{"coeffs":[0,-0.96419059,0.299664202,0.383074896,-0.085211752,-0.043061887,0.002573925,0.001888769],"from":-3.1,"to":2,"arrows":false},{"coeffs":[-669.332980766,1810.120497893,-2070.141672243,1296.195129497,-479.653920971,105.001463772,-12.6286138,0.646443875],"from":2,"to":4.0426,"arrows":false}]}
{{< /apfigure >}}

{{< fillin
  question="Given the graph of $f'$ above, determine where $f$ is increasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(-2,0)\cup(4,\infty)"
  answerForm="decimal"
  answerDisplay="$(-2,0)\cup(4,\infty)$"
>}}

{{< fillin
  question="Determine over which intervals the function $x(t)=3t^4-8t^3-18t^2$ is increasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(-1,0)\cup(3,\infty)"
  answerForm="decimal"
  answerDisplay="$(-1,0)\cup(3,\infty)$"
>}}

{{< fillin
  question="Determine over which intervals the function $x(t)=3t^4-8t^3-18t^2$ is concave up. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\infty,\frac{1}{3}(2-\sqrt{13}))\cup(\frac{1}{3}(2+\sqrt{13}),\infty)"
  answerDisplay="$\left(-\infty,\tfrac{1}{3}\left(2-\sqrt{13}\right)\right)\cup\left(\tfrac{1}{3}\left(2+\sqrt{13}\right),\infty\right)$"
>}}

{{< fillin
  question="Determine over which intervals the function $g(x)=x-\sqrt{x}$ is decreasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(0,\frac{1}{4})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(0,\tfrac{1}{4}\right)$"
>}}

{{< multiplechoice
  question="Determine over which intervals the function $g(x)=x-\sqrt{x}$ is concave down."
  answer="nowhere"
>}}
only to the left of the critical point of $g$ inside its domain
only to the right of the critical point of $g$ inside its domain
everywhere inside the domain of $g$
nowhere
{{< /multiplechoice >}}

{{< multiplechoice
  question="Graph the function $y=\tfrac{1}{x(x+1)^2}$ by hand. Make sure to label the inflection points, critical points, zeros, and asymptotes. At which $x$-value(s) does the graph have an inflection point?"
  answer="none"
>}}
$x=-\tfrac{2}{3}$
the $x$-value where the graph changes concavity across a vertical asymptote
$x=\tfrac{-2-\sqrt{10}}{6}$ and $x=\tfrac{-2+\sqrt{10}}{6}$
none
{{< /multiplechoice >}}

### 4.6 Limits at Infinity and Asymptotes

{{< fillin
  question="Evaluate the limit $\lim_{x\to\infty}\tfrac{3x\sqrt{x^2+1}}{\sqrt{x^4-1}}.$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$3$"
>}}

{{< fillin
  question="Graph the function $y=\tfrac{1}{x(x+1)^2}$ by hand. Make sure to label the inflection points, critical points, zeros, and asymptotes. Enter the equation of each vertical asymptote, separated by commas."
  answer="x=-1,x=0"
  answerMode="unordered"
  answerForm="solved:x decimal"
  answerDisplay="$x=-1$ and $x=0$"
>}}

{{< multiplechoice
  question="Graph the function $y=\tfrac{1}{x(x+1)^2}$ by hand. Make sure to label the inflection points, critical points, zeros, and asymptotes. Which of the following describes the horizontal asymptotes of the graph?"
  answer="$y=0$ only"
>}}
$y=-1$ only
$y=0$ only
$y=1$ only
none
{{< /multiplechoice >}}

### 4.7 Applied Optimization Problems

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two right triangles share a horizontal leg of length x, drawn at eye level from the viewer’s eye on the left to the wall on the right. One reaches up the wall to the bottom of the picture, the other to the top of the picture. The angle at the eye between the two hypotenuses is marked θ, and dimension lines beside the wall mark the height a of the bottom of the picture above eye level, the picture itself, and the height b of the top of the picture above eye level.","unit":32,"segments":[{"from":[0,0],"to":[8.92,0]},{"from":[0,0],"to":[8.92,2.95]},{"from":[0,0],"to":[8.92,5.93]},{"from":[8.92,0],"to":[8.92,6.75]},{"from":[8.77,2.95],"to":[9.07,2.95]},{"from":[8.77,5.93],"to":[9.07,5.93]},{"from":[-1.65,0],"to":[0,0]},{"from":[0,-0.5],"to":[8.92,-0.5],"arrow":true},{"from":[9.42,0],"to":[9.42,2.95],"arrow":"both"},{"from":[9.42,2.95],"to":[9.42,5.93],"arrow":"both"},{"from":[11.8,0],"to":[11.8,5.93],"arrow":"both"},{"from":[9.07,5.93],"to":[12.1,5.93]},{"from":[8.92,0],"to":[12.1,0]}],"points":[{"at":[0,0]}],"texts":[{"at":[-1.8,-0.13],"text":"Eye level","anchor":"end"},{"at":[4.45,-1.1],"text":"x","italic":true,"anchor":"middle"},{"at":[9.65,1.3],"text":"a","italic":true,"anchor":"start"},{"at":[12.03,2.85],"text":"b","italic":true,"anchor":"start"},{"at":[9.65,4.3],"text":"Picture","anchor":"start"},{"at":[2.47,1.02],"text":"θ","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="The famous Regiomontanus’ problem for angle maximization was proposed during the 15th century. A painting hangs on a wall with the bottom of the painting a distance $a$ feet above eye level, and the top $b$ feet above eye level, as in the figure above. What distance $x$ (in feet) from the wall should the viewer stand to maximize the angle subtended by the painting, $\theta$? Enter the distance in terms of $a$ and $b.$"
  answer="\sqrt{ab}"
  answerDisplay="$x=\sqrt{ab}$ feet"
>}}

### 4.8 L’Hôpital’s Rule

{{< fillin
  question="Evaluate the limit $\lim_{x\to1}\tfrac{x-1}{\sin(\pi x)}.$ Enter the exact value."
  answer="-\frac{1}{\pi}"
  answerForm="evaluated-trig radians"
  answerDisplay="$-\tfrac{1}{\pi}$"
>}}

### 4.9 Newton’s Method

{{< fillin
  question="Use Newton’s method to find the first two iterations for $y=x^3+1,$ given the starting point $x_0=0.5.$ Enter $x_1.$"
  answer="-1"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_1=-1$"
>}}

{{< fillin
  question="Use Newton’s method to find the first two iterations for $y=x^3+1,$ given the starting point $x_0=0.5.$ Enter $x_2.$"
  answer="-1"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_2=-1$"
>}}

### 4.10 Antiderivatives

{{< fillin
  question="Find the antiderivatives $F(x)$ of the function $g(x)=\sqrt{x}-\tfrac{1}{x^2}.$"
  answer="\frac{2x^{3/2}}{3}+\frac{1}{x}+C"
  answerForm="plus-constant"
  answerDisplay="$F(x)=\tfrac{2x^{3/2}}{3}+\tfrac{1}{x}+C$"
>}}

## Chapter 5: Integration

### 5.1 Approximating Areas

{{< multiplechoice
  question="True or false? Assume the function $f$ is continuous over its domain. If $f(x)>0$ and $f'(x)>0$ for all $x,$ then the right-hand rule underestimates the integral $\int_a^bf(x)\,dx.$"
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the Riemann sum $L_4$ for $y=3x^2-2x+1$ over $[-1,1].$"
  answer="5.25"
  answerForm="decimal-or-fraction"
  answerDisplay="$L_4=5.25$"
>}}

{{< fillin
  question="Evaluate the Riemann sum $R_4$ for $y=3x^2-2x+1$ over $[-1,1].$"
  answer="3.25"
  answerForm="decimal-or-fraction"
  answerDisplay="$R_4=3.25$"
>}}

{{< fillin
  question="Evaluate the Riemann sum $L_4$ for $y=x^2\sin x$ over $[0,\pi].$ Round to three decimal places."
  answer="5.364"
  answerForm="decimal"
  answerDisplay="$L_4=5.364$"
>}}

{{< fillin
  question="Evaluate the Riemann sum $R_4$ for $y=x^2\sin x$ over $[0,\pi].$ Round to three decimal places."
  answer="5.364"
  answerForm="decimal"
  answerDisplay="$R_4=5.364$"
>}}

### 5.2 The Definite Integral

{{< multiplechoice
  question="True or false? Assume the functions $f$ and $g$ are continuous over their domains. If $f(x)\le g(x)$ for all $x\in[a,b],$ then $\int_a^bf(x)\,dx\le\int_a^bg(x)\,dx.$"
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="The Riemann sums $L_4$ and $R_4$ for $y=x^2\sin x$ over $[0,\pi]$ approximate the definite integral $\int_0^{\pi}x^2\sin x\,dx.$ Use a calculator to determine the value of the integral. Round to three decimal places."
  answer="5.870"
  answerForm="decimal"
  answerDisplay="$5.870$"
>}}

### 5.3 The Fundamental Theorem of Calculus

{{< fillin
  question="The Riemann sums $L_4$ and $R_4$ for $y=3x^2-2x+1$ over $[-1,1]$ approximate the definite integral $\int_{-1}^1(3x^2-2x+1)\,dx.$ Find the value of the integral."
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
>}}

{{< fillin
  question="Evaluate the integral $\int_{-1}^1(x^3-2x^2+4x)\,dx.$ Enter the exact value."
  answer="-\frac{4}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{4}{3}$"
>}}

{{< fillin
  question="Find the derivative: $\tfrac{d}{dt}\int_0^t\tfrac{\sin x}{\sqrt{1+x^2}}\,dx.$"
  answer="\frac{\sin t}{\sqrt{1+t^2}}"
  answerDisplay="$\tfrac{\sin t}{\sqrt{1+t^2}}$"
>}}

{{< fillin
  question="Find the derivative: $\tfrac{d}{dx}\int_1^{\ln(x)}(4t+e^t)\,dt.$"
  answer="4\frac{\ln x}{x}+1"
  answerDisplay="$4\tfrac{\ln x}{x}+1$"
>}}

### 5.4 Integration Formulas and the Net Change Theorem

The following problem considers the historic average cost per gigabyte of RAM on a computer.

| Year | 5-Year Change (\$) |
|---|---|
| $1980$ | $0$ |
| $1985$ | $-5{,}468{,}750$ |
| $1990$ | $-755{,}495$ |
| $1995$ | $-73{,}005$ |
| $2000$ | $-29{,}768$ |
| $2005$ | $-918$ |
| $2010$ | $-177$ |

{{< fillin
  question="Use the table above. If the average cost per gigabyte of RAM in 2010 is \$12, find the average cost per gigabyte of RAM in 1980. Enter the cost in dollars."
  answer="6328125"
  answerForm="decimal"
  answerDisplay="\$6,328,125"
>}}

*Source note:* the source’s printed answer to this exercise does not agree with the exercise’s own data; the answer graded here is computed from the table and the stated 2010 cost.

{{< fillin
  question="The velocity of a bullet from a rifle can be approximated by $v(t)=6{,}400t^2-6{,}505t+2{,}686,$ where $t$ is seconds after the shot and $v$ is the velocity measured in feet per second. This equation only models the velocity for the first half-second after the shot: $0\le t\le0.5.$ What is the average velocity of the bullet for the first half-second? Enter the exact value, in feet per second."
  answer="\frac{19117}{12}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{19{,}117}{12}$ ft/sec"
>}}

### 5.5 Substitution

{{< fillin
  question="Find the antiderivative: $\int\tfrac{dx}{(x+4)^3}.$"
  answer="-\frac{1}{2(x+4)^2}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2(x+4)^2}+C$"
>}}

{{< fillin
  question="Evaluate the integral $\int_{\pi/3}^{\pi/2}2\sec(2\theta)\tan(2\theta)\,d\theta.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
>}}

### 5.6 Integrals Involving Exponential and Logarithmic Functions

{{< fillin
  question="The average cost per gigabyte of RAM can be approximated by the function $C(t)=8{,}500{,}000(0.65)^t,$ where $t$ is measured in years since 1980, and $C$ is cost in US\$. Find the average cost of 1GB RAM for 2005 to 2010. Enter the cost in dollars, rounded to the nearest cent."
  answer="73.36"
  answerForm="decimal"
  answerDisplay="\$73.36"
>}}

### 5.7 Integrals Resulting in Inverse Trigonometric Functions

{{< fillin
  question="Find the antiderivative: $\int\tfrac{4x^2}{\sqrt{1-x^6}}\,dx.$"
  answer="\frac{4}{3}\sin^{-1}(x^3)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{4}{3}\sin^{-1}(x^3)+C$"
>}}

## Chapter 6: Applications of Integration

### 6.1 Areas between Curves

{{< fillin
  question="Find the area of the region bounded by $y=x^3,$ $x=0,$ $y=0,$ and $x=2.$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
>}}

{{< fillin
  question="Find the area of the region bounded by $y=\ln(x)+2$ and $y=x.$ Round to three decimal places."
  answer="1.949"
  answerForm="decimal"
  answerDisplay="$1.949$"
>}}

{{< fillin
  question="Find the area of the region bounded by $y=5+x,$ $y=x^2,$ $x=0,$ and $x=1.$ Enter the exact value."
  answer="\frac{31}{6}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{31}{6}$"
>}}

### 6.2 Determining Volumes by Slicing

{{< multiplechoice
  question="True or false? The disk method can be used in any situation in which the washer method is successful at finding the volume of a solid of revolution."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Use the method of slicing to determine the volume of the solid that has a base of the ellipse $x^2/4+y^2/9=1$ and cross-sections of an equilateral triangle perpendicular to the $y$-axis. Enter the exact value."
  answer="16\sqrt{3}"
  answerForm="simplified-radical"
  answerDisplay="$16\sqrt{3}$"
>}}

{{< fillin
  question="Use the washer method to determine the volume of the solid formed when the region bounded by $x=y^2$ and $x=3y$ is rotated around the $y$-axis. Enter the exact value."
  answer="\frac{162\pi}{5}"
  answerForm="single-term"
  answerDisplay="$\tfrac{162\pi}{5}$"
>}}

{{< fillin
  question="Find the volume of the solid when the region bounded by $y=x^3,$ $x=0,$ $y=0,$ and $x=2$ is rotated around the $x$-axis. Use whichever method seems most appropriate to you. Enter the exact value."
  answer="\frac{128\pi}{7}"
  answerForm="single-term"
  answerDisplay="$\tfrac{128\pi}{7}$"
>}}

{{< fillin
  question="Find the volume of the solid when the region bounded by $y=\ln(x)+2$ and $y=x$ is rotated around the $x$-axis. Use whichever method seems most appropriate to you. Round to three decimal places."
  answer="21.952"
  answerForm="decimal"
  answerDisplay="$21.952$"
>}}

{{< fillin
  question="Find the volume of the solid when the region bounded by $y=5+x,$ $y=x^2,$ $x=0,$ and $x=1$ is rotated around the $x$-axis. Use whichever method seems most appropriate to you. Enter the exact value."
  answer="\frac{452\pi}{15}"
  answerForm="single-term"
  answerDisplay="$\tfrac{452\pi}{15}$"
>}}

{{< fillin
  question="Find the volume when the given curve is revolved around the specified axis: the loudspeaker created by revolving $y=1/x$ from $x=1$ to $x=4$ around the $x$-axis. Enter the exact value."
  answer="\frac{3\pi}{4}"
  answerForm="single-term"
  answerDisplay="$\tfrac{3\pi}{4}$"
>}}

### 6.3 Volumes of Revolution: Cylindrical Shells

{{< fillin
  question="Find the volume of the solid when the region bounded by $y=x^3,$ $x=0,$ $y=0,$ and $x=2$ is rotated around the $y$-axis. Use whichever method seems most appropriate to you. Enter the exact value."
  answer="\frac{64\pi}{5}"
  answerForm="single-term"
  answerDisplay="$\tfrac{64\pi}{5}$"
>}}

{{< fillin
  question="Find the volume of the solid when the region bounded by $y=\ln(x)+2$ and $y=x$ is rotated around the $y$-axis. Use whichever method seems most appropriate to you. Round to three decimal places."
  answer="17.099"
  answerForm="decimal"
  answerDisplay="$17.099$"
>}}

{{< fillin
  question="Find the volume of the solid when the region bounded by $y=5+x,$ $y=x^2,$ $x=0,$ and $x=1$ is rotated around the $y$-axis. Use whichever method seems most appropriate to you. Enter the exact value."
  answer="\frac{31\pi}{6}"
  answerForm="single-term"
  answerDisplay="$\tfrac{31\pi}{6}$"
>}}

### 6.4 Arc Length of a Curve and Surface Area

{{< fillin
  question="Find the requested arc length: the length of $y$ for $x=3-\sqrt{y}$ from $y=0$ to $y=4.$ You may use the fact that an antiderivative of $\sqrt{1+u^2}$ is $\tfrac{1}{2}\left(u\sqrt{1+u^2}+\ln\left(u+\sqrt{1+u^2}\right)\right).$ Enter the exact value."
  answer="\sqrt{17}+\frac{1}{8}\ln(33+8\sqrt{17})"
  answerForm="exact"
  answerDisplay="$\sqrt{17}+\tfrac{1}{8}\ln(33+8\sqrt{17})$"
>}}

{{< fillin
  question="Find the surface area when the given curve is revolved around the specified axis: the loudspeaker created by revolving $y=1/x$ from $x=1$ to $x=4$ around the $x$-axis. You may use the fact that an antiderivative of $\tfrac{\sqrt{1+u^2}}{u^2}$ is $\sinh^{-1}(u)-\tfrac{\sqrt{1+u^2}}{u}.$ Enter the exact value."
  answer="\pi(\sqrt{2}-\sinh^{-1}(1)+\sinh^{-1}(16)-\frac{\sqrt{257}}{16})"
  answerForm="exact"
  answerDisplay="$\pi\left(\sqrt{2}-\sinh^{-1}(1)+\sinh^{-1}(16)-\tfrac{\sqrt{257}}{16}\right)$"
>}}

### 6.5 Physical Applications

{{< multiplechoice
  question="True or false? The amount of work to pump the water out of a half-full cylinder is half the amount of work to pump the water out of the full cylinder."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the mass of $\rho=\tfrac{1}{x^2+1}$ on a disk centered at the origin with radius $4,$ where $\rho$ is the radial density of the disk. Enter the exact value."
  answer="\pi\ln17"
  answerForm="exact"
  answerDisplay="$\pi\ln17$"
>}}

### 6.6 Moments and Centers of Mass

{{< fillin
  question="Find the mass of $\rho=1$ on the region bounded by $y=x^5$ and $y=\sqrt{x}.$ Enter the exact value."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
>}}

{{< fillin
  question="Find the center of mass of $\rho=1$ on the region bounded by $y=x^5$ and $y=\sqrt{x}.$ Enter the exact coordinates as an ordered pair."
  answer="(\frac{18}{35},\frac{9}{22})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{18}{35},\tfrac{9}{22}\right)$"
>}}

### 6.7 Integrals, Exponential Functions, and Logarithms

{{< fillin
  question="Compute $dy/dx$ by differentiating $\ln y$ for $y=x^{-1/x},$ and find its value at $x=\tfrac{1}{2}.$ Enter the exact value."
  answer="-16(1+\ln2)"
  answerForm="exact"
  answerDisplay="$-16(1+\ln2)$"
>}}

### 6.8 Exponential Growth and Decay

{{< multiplechoice
  question="You are a crime scene investigator attempting to determine the time of death of a victim. It is noon and $45^\circ\text{F}$ outside and the temperature of the body is $78^\circ\text{F}.$ You know the cooling constant is $k=0.00824$ per minute. When did the victim die, assuming that a human’s temperature is $98^\circ\text{F}?$"
  answer="11:02 a.m."
>}}
10:26 a.m.
10:53 a.m.
11:02 a.m.
11:32 a.m.
{{< /multiplechoice >}}

*Source note:* the source gives the unit of the cooling constant as °F/min; the constant in Newton’s law of cooling is a rate per minute.

### 6.9 Calculus of the Hyperbolic Functions

{{< fillin
  question="Find the volume of the catenoid $y=\cosh(x)$ from $x=-1$ to $x=1$ that is created by rotating this curve around the $x$-axis. Enter the exact value."
  answer="\pi(1+\sinh(1)\cosh(1))"
  answerForm="exact"
  answerDisplay="$\pi(1+\sinh(1)\cosh(1))$"
>}}

---

<small>This knowledge check is adapted from the Chapter 4–6 [Chapter Review Exercises](https://openstax.org/books/calculus-volume-1/pages/4-review-exercises) of Calculus Volume 1 by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: the review exercises for which the source prints an answer are converted to interactive exercises with instant feedback and grouped under the section each one tests, where the source prints one mixed set per chapter. Exercises with several answers (the extrema of $x+\sin^2x$; the two Newton iterates; the labeled features of $1/(x(x+1)^2)$; the Riemann sums $L_4$ and $R_4$ and the value they approximate; an area and two volumes; a mass and a center of mass; a volume and a surface area) are split into one question per part, each placed under the section whose method it uses. True-or-false statements are multiple choices; the proof, counterexample, or graph the source asks for with each is not asked, and the $dx$ the source omits from the integrals in two of them is supplied. For the exercise that gives the graph of $f'$ only the intervals where $f$ is increasing are asked, and for $x+\sin^2x$ the questions ask where the critical point and the absolute extrema occur, not the local extrema or the extreme values. Of the four parts of each exercise on intervals of increase, decrease, and concavity, two are asked, one of them as a multiple choice in words. The graph of $1/(x(x+1)^2)$ is not asked for; its labeled features are asked instead. The time of death is a multiple choice among clock times. The questions on the average cost of RAM for 2005 to 2010 and on the bullet’s average velocity carry the function and description that the source gives in the exercise before each. Instructions on the form of an answer (interval notation, exact values, units, rounding, a sign for a decreasing quantity) are added where the source left them to the answer, and the [T] technology marker is dropped. The compactor exercise says that the length and the width each decrease at the stated rate, the reading the source’s answer takes of walls that “move toward each other”. The density on the disk is named as a radial density, which the source leaves unsaid, and the two exact values in Section 6.4 are asked with the antiderivative each one needs, which the source does not supply. The graph of $f'$ and the diagram for Regiomontanus’ problem are recreated as accessible inline figures, the first as a curve fitted to the source’s graph; in the graph the numbers at the curve’s crossings stand beside it, and in the diagram the heights $a$ and $b$ are dimension lines outside the wall; the photograph of the catenoid and the words “as shown here” are omitted. Corrections: the source’s printed answer for the 1980 cost of RAM does not agree with the exercise’s own table and 2010 cost, and the answer here is computed from them; the unit the source prints for the cooling constant is corrected to a rate per minute. The exercises the source leaves without an answer are not included. One exception to the source of the questions: the Chapter 6 review exercises print no answer for an exercise on Section 6.7, and the section page already asks every end-of-section exercise of that section that has one, so the question under Section 6.7 takes one of those exercises and asks for the derivative the Answer Key prints, evaluated at a point chosen for this check.</small>
