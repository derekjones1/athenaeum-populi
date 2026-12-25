---
title: 'Knowledge Check: Chapters 1–4'
description: >-
  A cumulative self-test covering integration, applications of integration,
  techniques of integration, and differential equations — adapted from the
  Chapter Review Exercises of OpenStax Calculus Volume 2 and graded against
  the book's official Answer Key, corrected where the printed answer is wrong.
source_chapters: "1-4"
weight: 5
---

{{< callout type="info" >}}
  **Test yourself on Chapters 1–4.** The questions come from the source
  textbook's Chapter Review Exercises, with two exceptions, in Sections 2.7
  and 3.2, and are graded against the book's official Answer Key, corrected
  where the printed answer is wrong. The exceptions and the corrections are
  described at the foot of the page. There are no hints — treat it like a
  test. Questions are grouped by the section they cover, so a miss tells
  you exactly which section to review.
{{< /callout >}}

*Typing an answer: type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line.*

## Chapter 1: Integration

### 1.1 Approximating Areas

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

### 1.2 The Definite Integral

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

### 1.3 The Fundamental Theorem of Calculus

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

### 1.4 Integration Formulas and the Net Change Theorem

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

### 1.5 Substitution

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

### 1.6 Integrals Involving Exponential and Logarithmic Functions

{{< fillin
  question="The average cost per gigabyte of RAM can be approximated by the function $C(t)=8{,}500{,}000(0.65)^t,$ where $t$ is measured in years since 1980, and $C$ is cost in US\$. Find the average cost of 1GB RAM for 2005 to 2010. Enter the cost in dollars, rounded to the nearest cent."
  answer="73.36"
  answerForm="decimal"
  answerDisplay="\$73.36"
>}}

### 1.7 Integrals Resulting in Inverse Trigonometric Functions

{{< fillin
  question="Find the antiderivative: $\int\tfrac{4x^2}{\sqrt{1-x^6}}\,dx.$"
  answer="\frac{4}{3}\sin^{-1}(x^3)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{4}{3}\sin^{-1}(x^3)+C$"
>}}

## Chapter 2: Applications of Integration

### 2.1 Areas between Curves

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

### 2.2 Determining Volumes by Slicing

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

### 2.3 Volumes of Revolution: Cylindrical Shells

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

### 2.4 Arc Length of a Curve and Surface Area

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

### 2.5 Physical Applications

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

### 2.6 Moments and Centers of Mass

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

### 2.7 Integrals, Exponential Functions, and Logarithms

{{< fillin
  question="Compute $dy/dx$ by differentiating $\ln y$ for $y=x^{-1/x},$ and find its value at $x=\tfrac{1}{2}.$ Enter the exact value."
  answer="-16(1+\ln2)"
  answerForm="exact"
  answerDisplay="$-16(1+\ln2)$"
>}}

### 2.8 Exponential Growth and Decay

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

### 2.9 Calculus of the Hyperbolic Functions

{{< fillin
  question="Find the volume of the catenoid $y=\cosh(x)$ from $x=-1$ to $x=1$ that is created by rotating this curve around the $x$-axis. Enter the exact value."
  answer="\pi(1+\sinh(1)\cosh(1))"
  answerForm="exact"
  answerDisplay="$\pi(1+\sinh(1)\cosh(1))$"
>}}

## Chapter 3: Techniques of Integration

### 3.1 Integration by Parts

{{< multiplechoice
  question="True or false? Integration by parts can always yield the integral."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Integrate using whatever method you choose. $\int x^3\sqrt{x^2+2}\,dx$"
  answer="\frac{1}{15}(x^{2}+2)^{3/2}(3x^{2}-4)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{15}\left(x^2+2\right)^{3/2}\left(3x^2-4\right)+C$"
>}}

### 3.2 Trigonometric Integrals

{{< fillin
  question="Evaluate the definite integral $\int_0^{2\pi}\cos x\sin(2x)\,dx.$ Express the answer in exact form."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
>}}

### 3.3 Trigonometric Substitution

{{< fillin
  question="Evaluate the integral $\int\tfrac{1}{x^2\sqrt{x^2+16}}\,dx$ using trigonometric substitution."
  answer="-\frac{\sqrt{x^{2}+16}}{16x}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\sqrt{x^2+16}}{16x}+C$"
>}}

### 3.4 Partial Fractions

{{< multiplechoice
  question="True or false? $\int\tfrac{1}{x^4+1}\,dx$ cannot be integrated using partial fractions."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the integral $\int\tfrac{3x}{x^3+2x^2-5x-6}\,dx$ using partial fractions."
  answer="\frac{1}{10}(4\ln(2-x)+5\ln(x+1)-9\ln(x+3))+C"
  accept="\frac{1}{10}(4\ln(x-2)+5\ln(x+1)-9\ln(x+3))+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{10}\left(4\ln(2-x)+5\ln(x+1)-9\ln(x+3)\right)+C$"
>}}

{{< fillin
  question="Integrate using whatever method you choose. $\int\tfrac{1}{x^4+4}\,dx$"
  answer="\frac{1}{16}\ln(\frac{x^{2}+2x+2}{x^{2}-2x+2})-\frac{1}{8}\tan^{-1}(1-x)+\frac{1}{8}\tan^{-1}(x+1)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{16}\ln\left(\tfrac{x^2+2x+2}{x^2-2x+2}\right)-\tfrac{1}{8}\tan^{-1}(1-x)+\tfrac{1}{8}\tan^{-1}(x+1)+C$"
>}}

### 3.5 Other Strategies for Integration

{{< fillin
  question="Evaluate the integral $\int\tfrac{\sqrt{4-\sin^2(x)}}{\sin^2(x)}\cos(x)\,dx$ using a table of integrals or a CAS."
  answer="-\frac{\sqrt{4-\sin^{2}(x)}}{\sin(x)}-\sin^{-1}(\frac{\sin(x)}{2})+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\sqrt{4-\sin^2(x)}}{\sin(x)}-\sin^{-1}\left(\tfrac{\sin(x)}{2}\right)+C$"
>}}

*Source note:* one term of the source’s answer to this exercise is wrong, so that its derivative is not the integrand; the key here corrects that term.

### 3.6 Numerical Integration

{{< fillin
  question="Approximate the integral $\int_1^2\sqrt{x^5+2}\,dx$ using the midpoint rule with four subintervals, rounding to three decimals."
  answer="3.312"
  answerForm="decimal"
  answerDisplay="$3.312$"
>}}

{{< fillin
  question="Approximate the integral $\int_1^2\sqrt{x^5+2}\,dx$ using Simpson’s rule with four subintervals, rounding to three decimals."
  answer="3.326"
  answerForm="decimal"
  answerDisplay="$3.326$"
>}}

{{< fillin
  question="Approximate the integral $\int_1^4\tfrac{\ln(1/x)}{x}\,dx$ using the trapezoidal rule with four subintervals, rounding to three decimals."
  answer="-0.917"
  answerForm="decimal"
  answerDisplay="$-0.917$"
>}}

{{< fillin
  question="Approximate the integral $\int_1^4\tfrac{\ln(1/x)}{x}\,dx$ using the midpoint rule with four subintervals, rounding to three decimals."
  answer="-0.982"
  answerForm="decimal"
  answerDisplay="$-0.982$"
>}}

### 3.7 Improper Integrals

{{< fillin
  question="Evaluate the integral $\int_1^{\infty}\tfrac{e^{-x}}{x}\,dx.$ Use technology, and round to four decimal places."
  answer="0.2194"
  answerForm="decimal"
  answerDisplay="$0.2194$"
>}}

## Chapter 4: Introduction to Differential Equations

### 4.1 Basics of Differential Equations

{{< fillin
  question="Find the general solution to the differential equation $y'=2^x+\cos^{-1}x.$ Enter the general solution, ending in $+C.$"
  answer="\frac{2^{x}}{\ln(2)}+x\cos^{-1}x-\sqrt{1-x^{2}}+C"
  answerForm="plus-constant"
  answerDisplay="$y(x)=\tfrac{2^x}{\ln(2)}+x\cos^{-1}x-\sqrt{1-x^2}+C$"
>}}

{{< fillin
  question="Find the solution to the initial-value problem $y'=3x-\cos x+2,$ $y(0)=4.$ Enter the solution as an expression in $x.$"
  answer="4+\frac{3}{2}x^{2}+2x-\sin x"
  answerDisplay="$y(x)=4+\tfrac{3}{2}x^2+2x-\sin x$"
>}}

{{< fillin
  question="You throw a ball of mass $2$ kilograms into the air with an upward velocity of $8$ m/s. Find exactly the time the ball will remain in the air, assuming that gravity is given by $g=9.8$ m/s² and that the ball lands at the height from which it was thrown. Enter the time in seconds, as a fraction in lowest terms."
  answer="\frac{80}{49}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\tfrac{80}{49}$ seconds"
>}}

*Source note:* the source does not say where the ball lands; that condition is added here. The answer the source prints is not the time the ball remains in the air, and the answer graded here is computed from the exercise’s own data.

### 4.2 Direction Fields and Numerical Methods

{{< multiplechoice
  question="Which graph shows the direction field associated with the differential equation $y'=\tfrac{1}{x}+\ln x-y,$ for $x>0,$ with a sample solution drawn on it?"
  mode="graph"
  answerIndex="2"
>}}
{"ariaLabel":"A direction field to the right of the y-axis with one curve. The arrows are nearly horizontal close to y = 1, point up above that height, and point down below it. The curve falls steeply beside the y-axis, turns between x = 0.5 and x = 1 at a height a little above 1, and then rises slowly.","xMin":-0.25,"xMax":2.75,"yMin":-3.5,"yMax":3.5,"xUnit":92,"yUnit":44,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"xTickOffset":154,"yTickOffset":23,"segments":[{"from":[-0.25,-3.5],"to":[2.75,-3.5]},{"from":[2.75,-3.5],"to":[2.75,3.5]},{"from":[2.75,3.5],"to":[-0.25,3.5]},{"from":[-0.25,3.5],"to":[-0.25,-3.5]}],"slopeField":{"f":"y-1/x-ln(x)","xStep":0.5,"yStep":0.5,"xFrom":0.5,"xTo":2.5,"yFrom":-3,"yTo":3,"length":17,"arrows":true,"solutions":[{"through":[1,1.2]}]}}
===OPT===
{"ariaLabel":"A direction field to the right of the y-axis with one curve. The arrows are nearly horizontal close to y = −1, point down above that height, and point up below it. The curve falls steeply beside the y-axis, crosses the x-axis between x = 0.5 and x = 1, and then falls slowly to a height near −1.","xMin":-0.25,"xMax":2.75,"yMin":-3.5,"yMax":3.5,"xUnit":92,"yUnit":44,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"xTickOffset":154,"yTickOffset":23,"segments":[{"from":[-0.25,-3.5],"to":[2.75,-3.5]},{"from":[2.75,-3.5],"to":[2.75,3.5]},{"from":[2.75,3.5],"to":[-0.25,3.5]},{"from":[-0.25,3.5],"to":[-0.25,-3.5]}],"slopeField":{"f":"-1/x-ln(x)-y","xStep":0.5,"yStep":0.5,"xFrom":0.5,"xTo":2.5,"yFrom":-3,"yTo":3,"length":17,"arrows":true,"solutions":[{"through":[1,-0.3679]}]}}
===OPT===
{"ariaLabel":"A direction field to the right of the y-axis with one curve. The arrows are nearly horizontal close to y = 1, point down above that height, and point up below it. The curve rises steeply beside the y-axis, crosses the x-axis between x = 0.5 and x = 1, and then rises slowly to a height near 1.","xMin":-0.25,"xMax":2.75,"yMin":-3.5,"yMax":3.5,"xUnit":92,"yUnit":44,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"xTickOffset":154,"yTickOffset":23,"segments":[{"from":[-0.25,-3.5],"to":[2.75,-3.5]},{"from":[2.75,-3.5],"to":[2.75,3.5]},{"from":[2.75,3.5],"to":[-0.25,3.5]},{"from":[-0.25,3.5],"to":[-0.25,-3.5]}],"slopeField":{"f":"1/x+ln(x)-y","xStep":0.5,"yStep":0.5,"xFrom":0.5,"xTo":2.5,"yFrom":-3,"yTo":3,"length":17,"arrows":true,"solutions":[{"through":[1,0.3679]}]}}
===OPT===
{"ariaLabel":"A direction field to the right of the y-axis with one curve. The arrows are nearly horizontal close to y = −1, point up above that height, and point down below it. The curve rises steeply beside the y-axis, turns between x = 0.5 and x = 1 at a height a little below −1, and then falls slowly.","xMin":-0.25,"xMax":2.75,"yMin":-3.5,"yMax":3.5,"xUnit":92,"yUnit":44,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"xTickOffset":154,"yTickOffset":23,"segments":[{"from":[-0.25,-3.5],"to":[2.75,-3.5]},{"from":[2.75,-3.5],"to":[2.75,3.5]},{"from":[2.75,3.5],"to":[-0.25,3.5]},{"from":[-0.25,3.5],"to":[-0.25,-3.5]}],"slopeField":{"f":"1/x+ln(x)+y","xStep":0.5,"yStep":0.5,"xFrom":0.5,"xTo":2.5,"yFrom":-3,"yTo":3,"length":17,"arrows":true,"solutions":[{"through":[1,-1.2]}]}}
{{< /multiplechoice >}}

{{< fillin
  question="Use Euler’s Method with $n=5$ steps over the interval $[0,1]$ to estimate the solution of the initial-value problem $y'=3^x-2y,$ $y(0)=0.$ Enter the estimate of $y(1),$ rounded to four decimal places."
  answer="0.9051"
  answerForm="decimal"
  answerDisplay="$0.9051$"
>}}

*Source note:* the estimate the source prints is not the value that five steps of Euler’s Method give; the answer graded here is recomputed.

### 4.3 Separable Equations

{{< multiplechoice
  question="True or false? The differential equation $y'=x-y$ is separable."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the general solution to the differential equation $y'=e^{-y}\sin x.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="\ln(C-\cos x)"
  answerForm="general-solution"
  answerDisplay="$y(x)=\ln(C-\cos x)$"
>}}

{{< fillin
  question="Find the general solution to the differential equation $y'=y\ln y.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="e^{Ce^{x}}"
  accept="e^{e^{C+x}}"
  answerForm="general-solution"
  answerDisplay="$y(x)=e^{Ce^x}$"
>}}

{{< fillin
  question="Find the solution to the initial-value problem $y'=3y^2(x+\cos x),$ $y(0)=-2.$ Enter the solution as an expression in $x.$"
  answer="-\frac{2}{1+3(x^{2}+2\sin x)}"
  answerDisplay="$y(x)=-\tfrac{2}{1+3(x^2+2\sin x)}$"
>}}

{{< fillin
  question="A $1{,}000$-liter tank contains pure water and a solution of $0.2$ kg salt/L is pumped into the tank at a rate of $1$ L/min and is drained at the same rate. Assume the tank is well mixed. Set up and solve the differential equation for the total amount of salt in the tank at time $t.$ Enter the amount in kilograms as an expression in $t,$ with $t$ in minutes. Type 1000 without a comma."
  answer="200(1-e^{-\frac{t}{1000}})"
  answerDisplay="$T(t)=200\left(1-e^{-t/1{,}000}\right)$"
>}}

*Source note:* the source does not say that the tank is well mixed; that condition is added here.

### 4.4 The Logistic Equation

{{< fillin
  question="The human population (in thousands) of Nevada in $1950$ was roughly $160.$ If the carrying capacity is estimated at $10$ million individuals, and assuming a growth rate of $2\%$ per year, develop a logistic growth model and solve for the population in Nevada at any time (use $1950$ as time $=0$). Enter the population $P(t),$ in thousands, as an expression in $t,$ with $t$ in years."
  answer="\frac{1600000e^{0.02t}}{9840+160e^{0.02t}}"
  answerDisplay="$P(t)=\tfrac{1{,}600{,}000e^{0.02t}}{9{,}840+160e^{0.02t}}$"
>}}

### 4.5 First-Order Linear Equations

{{< fillin
  question="Find the solution to the initial-value problem $y'=3y-x+6x^2,$ $y(0)=-1.$ Enter the solution as an expression in $x.$"
  answer="-2x^{2}-x-\frac{1}{3}-\frac{2}{3}e^{3x}"
  answerDisplay="$y(x)=-2x^2-x-\tfrac{1}{3}-\tfrac{2}{3}e^{3x}$"
>}}

*Source note:* one coefficient in the source’s printed answer is wrong, so that it does not satisfy the differential equation; the answer graded here does.

{{< fillin
  question="Solve the differential equation $y'=\tfrac{1}{x}+\ln x-y,$ for $x>0.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{-x}+\ln x"
  answerForm="general-solution"
  answerDisplay="$y(x)=Ce^{-x}+\ln x$"
>}}

{{< fillin
  question="Solve the initial-value problem $y'=3^x-2y,$ $y(0)=0$ exactly. Enter the solution as an expression in $x.$"
  answer="\frac{3^{x}-e^{-2x}}{2+\ln(3)}"
  answerDisplay="$y(x)=\tfrac{3^x-e^{-2x}}{2+\ln(3)}$"
>}}

{{< fillin
  question="You drop a ball of mass $5$ kilograms out of an airplane window at a height of $5{,}000$ m. You assume a drag force proportional to the ball’s velocity, using a proportionality constant of $3,$ and the ball reaches terminal velocity. Take $g=9.8$ m/s². Set up the differential equation and solve for the distance fallen as a function of time. Enter the distance in meters as an expression in $t$ with exact coefficients, with $t$ in seconds."
  answer="\frac{49}{3}t-\frac{245}{9}+\frac{245}{9}e^{-\frac{3}{5}t}"
  answerDisplay="$\tfrac{49}{3}t-\tfrac{245}{9}+\tfrac{245}{9}e^{-3t/5}$"
>}}

*Source note:* the source does not state the value of $g;$ it is supplied here. The function the source prints is the ball’s height above the ground, not the distance fallen, and its exponent is wrong; the answer graded here is the distance the question asks for.

{{< fillin
  question="You drop a ball of mass $5$ kilograms out of an airplane window at a height of $5{,}000$ m. You assume a drag force proportional to the ball’s velocity, using a proportionality constant of $3,$ and the ball reaches terminal velocity. Take $g=9.8$ m/s². How long does it take the ball to reach the ground? Enter the time in seconds, rounded to one decimal place."
  answer="307.8"
  answerForm="decimal"
  answerDisplay="$307.8$ seconds"
>}}

---

<small>This knowledge check is adapted from the Chapter 1–4 [Chapter Review Exercises](https://openstax.org/books/calculus-volume-2/pages/1-review-exercises) of Calculus Volume 2 by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: the review exercises for which the source prints an answer are converted to interactive exercises with instant feedback and grouped under the section each one tests, where the source prints one mixed set per chapter. Exercises with several answers (the Riemann sums $L_4$ and $R_4$ and the value they approximate; an area and two volumes; a mass and a center of mass; a volume and a surface area; the estimates of numerical integration; a direction field and a general solution; an Euler estimate and an exact solution; the distance a falling ball has fallen and the time it takes to land) are split into one question per part, each placed under the section whose method it uses. True-or-false statements are multiple choices; the proof or counterexample the source asks for with each is not asked, and the $dx$ the source omits from the integrals in two of them is supplied. The time of death is a multiple choice among clock times. The questions on the average cost of RAM for 2005 to 2010 and on the bullet’s average velocity carry the function and description that the source gives in the exercise before each, and the question on the ball falling with drag carries the mass and height from the exercise before it. Of the three estimates each numerical-integration exercise asks for, two are asked: not the trapezoidal estimate of $\int_1^2\sqrt{x^5+2}\,dx,$ and not the Simpson’s rule estimate of $\int_1^4\tfrac{\ln(1/x)}{x}\,dx.$ The exercise on $\int_1^{\infty}\tfrac{e^{-x}}{x}\,dx$ drops the words “if possible” and is asked for a rounded value found with technology. For $y'=\tfrac{1}{x}+\ln x-y$ the direction field is not drawn by the reader but chosen among four graphs; the three other graphs are written for this page. For $y'=3^x-2y$ the question of how close the Euler estimate is to the exact value is not asked, and the Nevada exercise asks for the logistic model alone, not its prediction for 2000 or the comparison with the census. Instructions on the form of an answer (exact values, units, rounding, the variable, an arbitrary constant) are added where the source left them to the answer, and the [T] technology marker is dropped. The density on the disk is named as a radial density, which the source leaves unsaid, and the two exact values in Section 2.4 are asked with the antiderivative each one needs, which the source does not supply. The thrown-ball question adds that the ball lands at the height from which it was thrown, the question on the ball falling with drag states the value of $g,$ and the tank question adds that the tank is well mixed, none of which the source says. The photograph of the catenoid and the words “as shown here” are omitted, and the direction field is recreated as an accessible inline figure drawn for $x>0$ only. Corrections: the source’s printed answer for the 1980 cost of RAM does not agree with the exercise’s own table and 2010 cost, and the answer here is computed from them; the unit the source prints for the cooling constant is corrected to a rate per minute; one term of the source’s answer for the integral in Section 3.5, one coefficient of its answer for $y'=3y-x+6x^2,$ its Euler estimate, and its time for the thrown ball are corrected; for the ball falling with drag the source prints the height above the ground with a wrong exponent, and the distance fallen, which the exercise asks for, is graded here; and the general solution of $y'=y\ln y$ is graded as the whole family of solutions, of which the source prints a part, the source’s form being accepted too. For the integral by partial fractions in Section 3.4, whose printed answer holds on one interval only, the writing of the same answer that holds on the next interval is accepted as well. The exercise on the distance a car travels, whose printed answer rests on a curve the reader fits by eye, is not included; neither is the true-or-false statement on what direction fields and Euler’s method can determine for every first-order equation, whose verdict depends on how strictly the statement is read; and neither are the exercises the source leaves without an answer. Two exceptions to the source of the questions: the Chapter 2 review exercises print no answer for an exercise on Section 2.7, and the section page already asks every end-of-section exercise of that section that has one, so the question under Section 2.7 takes one of those exercises and asks for the derivative the Answer Key prints, evaluated at a point chosen for this check; and the Chapter 3 review exercises print no answer for an exercise on Section 3.2, so the question under Section 3.2 is an end-of-section exercise of that section, with its printed answer, that the section page does not ask.</small>
