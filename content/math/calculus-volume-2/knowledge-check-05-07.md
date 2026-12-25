---
title: 'Knowledge Check: Chapters 5–7'
description: >-
  A cumulative self-test covering sequences and series, power series, and
  parametric equations and polar coordinates — adapted from the Chapter
  Review Exercises of OpenStax Calculus Volume 2 and graded against the
  book's official Answer Key, corrected where the printed answer is wrong.
source_chapters: "5-7"
weight: 9
---

{{< callout type="info" >}}
  **Test yourself on Chapters 5–7.** The questions come from the source
  textbook's Chapter Review Exercises and are graded against the book's
  official Answer Key, corrected where the printed answer is wrong; the
  corrections are described at the foot of the page. There are no hints — treat it like a test.
  Questions are grouped by the section they cover, so a miss tells you
  exactly which section to review.
{{< /callout >}}

*Typing an answer: type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line.*

## Chapter 5: Sequences and Series

### 5.1 Sequences

{{< multiplechoice
  question="Is the sequence $a_n=\tfrac{3+n^2}{1-n},$ $n\ge2,$ bounded?"
  answer="not bounded"
>}}
bounded
not bounded
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the sequence $a_n=\tfrac{\ln(n+1)}{\sqrt{n+1}}$ bounded?"
  answer="bounded"
>}}
bounded
not bounded
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the sequence $a_n=\tfrac{3+n^2}{1-n},$ $n\ge2.$ Does the sequence converge or diverge?"
  answer="diverges"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the sequence $a_n=\tfrac{\ln(n+1)}{\sqrt{n+1}}.$ Does the sequence converge or diverge?"
  answer="converges"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $a_n=\tfrac{\ln(n+1)}{\sqrt{n+1}}$ converges. Enter its limit."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider a simple population model of the housefly, which can be exhibited by the recursive formula $x_{n+1}=bx_n,$ where $x_n$ is the population of houseflies at generation $n,$ and $b$ is the average number of offspring per housefly who survive to the next generation. Assume a starting population $x_0.$ Find $\lim_{n\to\infty}x_n$ if $b>1.$"
  answer="$\infty$"
>}}
$0$
$x_0$
$\infty$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider a simple population model of the housefly, which can be exhibited by the recursive formula $x_{n+1}=bx_n,$ where $x_n$ is the population of houseflies at generation $n,$ and $b$ is the average number of offspring per housefly who survive to the next generation. Assume a starting population $x_0.$ Find $\lim_{n\to\infty}x_n$ if $b<1.$"
  answer="$0$"
>}}
$0$
$x_0$
$\infty$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider a simple population model of the housefly, which can be exhibited by the recursive formula $x_{n+1}=bx_n,$ where $x_n$ is the population of houseflies at generation $n,$ and $b$ is the average number of offspring per housefly who survive to the next generation. Assume a starting population $x_0.$ Find $\lim_{n\to\infty}x_n$ if $b=1.$"
  answer="$x_0$"
>}}
$0$
$x_0$
$\infty$
{{< /multiplechoice >}}

### 5.2 Infinite Series

{{< fillin
  question="Consider a simple population model of the housefly, which can be exhibited by the recursive formula $x_{n+1}=bx_n,$ where $x_n$ is the population of houseflies at generation $n,$ and $b$ is the average number of offspring per housefly who survive to the next generation. If $b=\tfrac{3}{4}$ and the starting population is $x_0=100,$ find $S_{10}=\sum_{i=0}^{10}x_i.$ Round to the nearest whole number."
  answer="383"
  answerForm="decimal"
  answerDisplay="$S_{10}\approx383$"
>}}

{{< fillin
  question="Consider a simple population model of the housefly, which can be exhibited by the recursive formula $x_{n+1}=bx_n,$ where $x_n$ is the population of houseflies at generation $n,$ and $b$ is the average number of offspring per housefly who survive to the next generation. Let $S_n=\sum_{i=0}^{n}x_i.$ If $b=\tfrac{3}{4}$ and the starting population is $x_0=100,$ find $\lim_{n\to\infty}S_n.$"
  answer="400"
  answerForm="decimal"
  answerDisplay="$400$"
>}}

### 5.3 The Divergence and Integral Tests

{{< multiplechoice
  question="True or false? If $\lim_{n\to\infty}a_n=0,$ then $\sum_{n=1}^{\infty}a_n$ converges."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

### 5.4 Comparison Tests

{{< multiplechoice
  question="Is the series $\sum_{n=1}^{\infty}\ln\left(\tfrac{n+1}{n}\right)$ convergent or divergent?"
  answer="diverges"
>}}
converges
diverges
{{< /multiplechoice >}}

### 5.5 Alternating Series

{{< multiplechoice
  question="True or false? If $\sum_{n=1}^{\infty}|a_n|$ converges, then $\sum_{n=1}^{\infty}a_n$ converges."
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the series $\sum_{n=1}^{\infty}\tfrac{(-1)^n}{\sqrt{n}}$ convergent or divergent? If convergent, is it absolutely convergent?"
  answer="converges conditionally"
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the series $\sum_{n=1}^{\infty}\cos(\pi n)e^{-n}$ convergent or divergent? If convergent, is it absolutely convergent?"
  answer="converges absolutely"
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

### 5.6 Ratio and Root Tests

{{< multiplechoice
  question="Is the series $\sum_{n=1}^{\infty}\tfrac{e^n}{n!}$ convergent or divergent?"
  answer="converges"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the series $\sum_{n=1}^{\infty}\tfrac{(-1)^nn!}{n^n}$ convergent or divergent? If convergent, is it absolutely convergent?"
  answer="converges absolutely"
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

## Chapter 6: Power Series

### 6.1 Power Series and Functions

{{< fillin
  question="Find the radius of convergence and the interval of convergence for the series $\sum_{n=0}^{\infty}n^2(x-1)^n.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=1$"
>}}

{{< fillin
  question="Find the radius of convergence and the interval of convergence for the series $\sum_{n=0}^{\infty}n^2(x-1)^n.$ Enter the interval of convergence in interval notation."
  answer="(0,2)"
  answerForm="decimal"
  answerDisplay="$(0,2)$"
>}}

{{< fillin
  question="Find the radius of convergence and the interval of convergence for the series $\sum_{n=0}^{\infty}\tfrac{3nx^n}{12^n}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="12"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=12$"
>}}

{{< fillin
  question="Find the radius of convergence and the interval of convergence for the series $\sum_{n=0}^{\infty}\tfrac{3nx^n}{12^n}.$ Enter the interval of convergence in interval notation."
  answer="(-12,12)"
  answerForm="decimal"
  answerDisplay="$(-12,12)$"
>}}

{{< fillin
  question="Find the power series representation, centered at $x=0,$ for $f(x)=\tfrac{x^2}{x+3}.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}}{3^{n+1}}x^{n+2}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{3^{n+1}}x^{n+2}$"
>}}

{{< fillin
  question="Find the power series representation, centered at $x=0,$ for $f(x)=\tfrac{x^2}{x+3},$ and determine the radius of convergence for that series. Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=3$"
>}}

{{< fillin
  question="Find the power series representation, centered at $x=0,$ for $f(x)=\tfrac{x^2}{x+3},$ and determine the interval of convergence for that series. Enter the interval of convergence in interval notation."
  answer="(-3,3)"
  answerForm="decimal"
  answerDisplay="$(-3,3)$"
>}}

### 6.2 Properties of Power Series

{{< multiplechoice
  question="True or false? If the radius of convergence for a power series $\sum_{n=0}^{\infty}a_nx^n$ is $5,$ then the radius of convergence for the series $\sum_{n=1}^{\infty}na_nx^{n-1}$ is also $5.$"
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the power series, centered at $x=0,$ for $f(x)=\tan^{-1}(2x)$ using term-by-term differentiation or integration. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}}{2n+1}(2x)^{2n+1}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{2n+1}(2x)^{2n+1}$"
>}}

{{< fillin
  question="A lottery winner has an annuity that has a present value of \$10 million. What interest rate would they need to live on perpetual annual payments of \$250,000, with the first payment at the end of the first year? Enter the rate as a percent, including the % sign."
  answer="2.5\%"
  answerForm="percent"
  answerDisplay="$2.5\%$"
>}}

### 6.3 Taylor and Maclaurin Series

{{< multiplechoice
  question="True or false? For small values of $x,$ $\sin x\approx x.$"
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the Taylor series expansion of degree four for $f(x)=x^3-2x^2+4$ at $a=-3,$ in the form $p_4(x)=c_0+c_1(x+3)+c_2(x+3)^2+c_3(x+3)^3+c_4(x+3)^4.$ Enter $c_0,c_1,c_2,c_3,c_4$ in order, separated by commas."
  answer="-41,39,-11,1,0"
  answerForm="decimal"
  answerDisplay="$-41,39,-11,1,0,$ so $p_4(x)=(x+3)^3-11(x+3)^2+39(x+3)-41,$ which is exact"
>}}

{{< fillin
  question="Find the Maclaurin series for $f(x)=\cos(3x).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}(3x)^{2n}}{(2n)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^n(3x)^{2n}}{(2n)!}$"
>}}

*Source note:* the source’s printed answer has a typographical error, so that as written it is not the series of the function; the answer graded here is.

{{< fillin
  question="Find the Taylor series for $f(x)=\sin x$ at $a=\tfrac{\pi}{2}.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n)!}\left(x-\frac{\pi}{2}\right)^{2n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{(2n)!}\left(x-\tfrac{\pi}{2}\right)^{2n}$"
>}}

### 6.4 Working with Taylor Series

{{< fillin
  question="Find the Maclaurin series for $f(x)=e^{-x^2}-1.$ Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n!}x^{2n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=1}^{\infty}\tfrac{(-1)^n}{n!}x^{2n}$"
>}}

{{< fillin
  question="Find the Maclaurin series for $F(x)=\int_0^xf(t)\,dt$ by integrating the Maclaurin series of $f(x)=\tfrac{\sin x}{x}$ term by term. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n+1)(2n+1)!}x^{2n+1}"
  answerForm="summation"
  answerDisplay="$F(x)=\sum_{n=0}^{\infty}\tfrac{(-1)^n}{(2n+1)(2n+1)!}x^{2n+1}$"
>}}

## Chapter 7: Parametric Equations and Polar Coordinates

### 7.1 Parametric Equations

{{< fillin
  question="Sketch the parametric curve and eliminate the parameter to find the Cartesian equation of the curve: $x=e^t,$ $y=1-e^{3t},$ $0\le t\le1.$ Enter the Cartesian equation."
  answer="y=1-x^3"
  accept="x=\sqrt[3]{1-y}"
  answerDisplay="$y=1-x^3$"
>}}

{{< multiplechoice
  question="Which graph is a sketch of the parametric curve $x=e^t,$ $y=1-e^{3t},$ $0\le t\le1?$"
  mode="graph"
  answerIndex="2"
>}}
{"ariaLabel":"A curve that rises more and more steeply from an endpoint at (1, 0) to an endpoint near (2.7, 19.1).","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"e^t","y":"e^(3t)-1","from":0,"to":1}]}
===OPT===
{"ariaLabel":"A curve that falls from the upper left, levels off as it crosses the y-axis at 1, passes through (1, 0), and falls steeply to the lower right, running off the graph at both ends.","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"t","y":"1-t^3","from":-3.2,"to":3.2}]}
===OPT===
{"ariaLabel":"A curve that falls more and more steeply from an endpoint at (1, 0) to an endpoint near (2.7, −19.1).","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"e^t","y":"1-e^(3t)","from":0,"to":1}]}
===OPT===
{"ariaLabel":"A curve that rises from the lower left, levels off as it crosses the y-axis at −1, passes through (1, 0), and rises steeply to the upper right, running off the graph at both ends.","xMin":-3.2,"xMax":3.2,"yMin":-22,"yMax":22,"xUnit":42,"yUnit":6,"grid":false,"tickLabels":true,"yTickStep":5,"parametric":[{"x":"t","y":"t^3-1","from":-3.2,"to":3.2}]}
{{< /multiplechoice >}}

{{< fillin
  question="Sketch the parametric curve and eliminate the parameter to find the Cartesian equation of the curve: $x=4\cos\phi,$ $y=1-\sin\phi,$ $0\le\phi\le2\pi.$ Enter the Cartesian equation."
  answer="\frac{x^2}{16}+(y-1)^2=1"
  accept="y=1+\sqrt{1-\frac{x^2}{16}},y=1-\sqrt{1-\frac{x^2}{16}};;y=1-\sqrt{1-\frac{x^2}{16}},y=1+\sqrt{1-\frac{x^2}{16}};;x=4\sqrt{1-(y-1)^2},x=-4\sqrt{1-(y-1)^2};;x=-4\sqrt{1-(y-1)^2},x=4\sqrt{1-(y-1)^2}"
  answerDisplay="$\tfrac{x^2}{16}+(y-1)^2=1$"
>}}

### 7.2 Calculus of Parametric Curves

{{< multiplechoice
  question="True or false? Given $x=f(t)$ and $y=g(t),$ if $\tfrac{dx}{dy}=\tfrac{dy}{dx},$ then $f(t)=g(t)+C,$ where $C$ is a constant."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the arc length of the curve over the given interval: $x=3t+4,$ $y=9t-2,$ $0\le t\le3.$ Enter the exact value."
  answer="9\sqrt{10}"
  answerForm="simplified-radical"
  answerDisplay="$9\sqrt{10}$"
>}}

### 7.3 Polar Coordinates

{{< multiplechoice
  question="Sketch the polar curve $r=5\cos(5\theta)$ and determine what type of symmetry exists, if any. The graph is symmetric about which of the polar axis, the line $\theta=\tfrac{\pi}{2},$ and the pole?"
  answer="the polar axis only"
>}}
the polar axis only
the line $\theta=\tfrac{\pi}{2}$ only
the pole only
all three
none of the three
{{< /multiplechoice >}}

*To enter $\theta,$ type theta.*

{{< fillin
  question="Find the polar equation for the curve given as a Cartesian equation: $y^2=4+x^2.$ Enter the polar equation."
  answer="r^2=\frac{4}{\sin^2\theta-\cos^2\theta}"
  accept="r=\frac{2}{\sqrt{-\cos(2\theta)}};;r=\pm\frac{2}{\sqrt{-\cos(2\theta)}};;r=\frac{2}{\sqrt{\sin^2\theta-\cos^2\theta}};;r=\pm\frac{2}{\sqrt{\sin^2\theta-\cos^2\theta}};;r=\pm\sqrt{\frac{4}{\sin^2\theta-\cos^2\theta}};;r=\pm2\sqrt{-\sec(2\theta)};;r=\pm\sqrt{-4\sec(2\theta)};;r=\pm\sqrt{\frac{-4}{\cos(2\theta)}};;r=\pm\sqrt{-\frac{4}{\cos(2\theta)}};;r=\pm\frac{2}{\sqrt{1-2\cos^2\theta}};;r=\pm\frac{2}{\sqrt{2\sin^2\theta-1}};;r=-\frac{2}{\sqrt{-\cos(2\theta)}};;r=\pm\sqrt{\frac{4}{1-2\cos^2\theta}};;r=\pm\sqrt{\frac{4}{2\sin^2\theta-1}}"
  answerDisplay="$r^2=\tfrac{4}{\sin^2\theta-\cos^2\theta}$"
>}}

### 7.4 Area and Arc Length in Polar Coordinates

{{< fillin
  question="Find an equation of the tangent line to the given curve, and graph both the function and its tangent line: $r=3+\cos(2\theta),$ $\theta=\tfrac{3\pi}{4}.$ Enter the equation in the form $y=mx+b$ with exact coefficients."
  answer="y=\frac{1}{5}x+\frac{9\sqrt{2}}{5}"
  answerForm="solved:y"
  answerDisplay="$y=\tfrac{3\sqrt{2}}{2}+\tfrac{1}{5}\left(x+\tfrac{3\sqrt{2}}{2}\right),$ or $y=\tfrac{1}{5}x+\tfrac{9\sqrt{2}}{5}$"
>}}

### 7.5 Conic Sections

{{< fillin
  question="Find the Cartesian equation describing the given shape: a parabola with focus $(2,-5)$ and directrix $x=6.$ Enter the equation in the form $(x-h)^2=4p(y-k)$ or $(y-k)^2=4p(x-h),$ where $p$ is negative if the parabola opens down or to the left."
  answer="(y+5)^2=-8(x-4)"
  answerForm="parabola-standard-form no-like-terms"
  answerDisplay="$(y+5)^2=-8(x-4)$"
>}}

{{< fillin
  question="Find the Cartesian equation describing the given shape: a hyperbola with vertices at $(-2,3)$ and $(-2,-5)$ and foci at $(-2,-6)$ and $(-2,4).$ Enter the equation in standard form."
  answer="\frac{(y+1)^2}{16}-\frac{(x+2)^2}{9}=1"
  answerForm="conic-standard-form"
  answerDisplay="$\tfrac{(y+1)^2}{16}-\tfrac{(x+2)^2}{9}=1$"
>}}

{{< multiplechoice
  question="Determine the eccentricity and identify the conic $r=\tfrac{4}{3-2\cos\theta},$ and sketch the conic. Which conic is it?"
  answer="ellipse"
>}}
parabola
ellipse
hyperbola
{{< /multiplechoice >}}

{{< fillin
  question="Determine the eccentricity of the conic $r=\tfrac{4}{3-2\cos\theta}.$ Enter the exact value."
  answer="\frac{2}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$e=\tfrac{2}{3}$"
>}}

{{< multiplechoice
  question="Determine the Cartesian equation describing the orbit of Pluto around the Sun. The length of the major axis is $39.26$ AU and the length of the minor axis is $38.07$ AU. Place the center of the orbit at the origin and the major axis along the $x$-axis."
  answer="$\tfrac{y^2}{19.035^2}+\tfrac{x^2}{19.63^2}=1$"
>}}
$\tfrac{y^2}{38.07^2}+\tfrac{x^2}{39.26^2}=1$
$\tfrac{y^2}{19.63^2}+\tfrac{x^2}{19.035^2}=1$
$\tfrac{y^2}{39.26^2}+\tfrac{x^2}{38.07^2}=1$
$\tfrac{y^2}{19.035^2}+\tfrac{x^2}{19.63^2}=1$
{{< /multiplechoice >}}

{{< fillin
  question="The orbit of Pluto around the Sun is an ellipse. The length of the major axis is $39.26$ AU and the length of the minor axis is $38.07$ AU. What is the eccentricity? Round to three decimal places."
  answer="0.244"
  answerForm="decimal"
  answerDisplay="$e\approx0.244$"
>}}

*Source note:* The eccentricity the source prints does not follow from the two lengths it gives; the answer graded here does. The two lengths are the source’s, and they are about half the lengths of the axes of Pluto’s real orbit.

---

<small>This knowledge check is adapted from the Chapter 5–7 [Chapter Review Exercises](https://openstax.org/books/calculus-volume-2/pages/5-review-exercises) of Calculus Volume 2 by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: the review exercises for which the source prints an answer are converted to interactive exercises with instant feedback and grouped under the section each one tests, where the source prints one mixed set per chapter. True-or-false statements are multiple choices, and the proof or counterexample the source asks for is not asked. Convergence questions are multiple choices; where the source asks about absolute convergence, the options are converges absolutely, converges conditionally, and diverges. Exercises with several answers are split into one question per answer: the two sequences of Section 5.1 (boundedness, convergence, and the limit where there is one), the housefly model (one question per case of $b,$ each a multiple choice, and one per value, each carrying the model’s description), the radius and the interval of convergence, the power series for $\tfrac{x^2}{x+3}$ with its radius and interval, the equation and the sketch for $x=e^t,$ $y=1-e^{3t},$ the conic and the eccentricity of $r=\tfrac{4}{3-2\cos\theta},$ and the equation and the eccentricity of Pluto’s orbit. Whether each of the two sequences is monotone is not asked, because the source’s two answers use the word in different senses, and the first of them is stated for $n\ge2,$ since its formula is undefined at $n=1.$ The partial sum $S_{10}$ of the housefly model is written out with its limits, taken from the exercise before it. The power series for $\tfrac{x^2}{x+3}$ and $\tan^{-1}(2x)$ are said to be centered at $x=0,$ and the question on the lottery winner’s annuity states when the first payment is made; the source leaves both unstated. The degree-four Taylor expansion of the cubic is asked as an ordered list of its coefficients, and the error in the approximation is not asked. The sketch for $x=e^t,$ $y=1-e^{3t}$ is a choice among four graphs, three of them drawn for this page, on a wider window than the source’s; the other sketches the source asks for (the ellipse $x=4\cos\phi,$ $y=1-\sin\phi$; the rose $r=5\cos(5\theta)$; the curve $r=3+\cos(2\theta)$ with its tangent line; the conic $r=\tfrac{4}{3-2\cos\theta}$) are not asked. The symmetry of the rose and the type of the conic are multiple choices. Instructions on the form of an answer (sigma notation, interval notation, the form of an equation, exact values, rounding) are added; the parabola is asked in factored form, where the source prints its right side multiplied out, and several equations are also accepted in a solved form. The equation of Pluto’s orbit is a choice among four; the position of the ellipse on the axes is added, and the source’s description of the orbit as the most eccentric around the Sun is omitted as incorrect. Corrections: the source’s printed Maclaurin series for $\cos(3x)$ has a typographical error and is corrected; one length in the source’s equation of Pluto’s orbit is cut short and is given in full here, with the source’s two lengths, about half the real ones, kept; and the eccentricity it prints, which does not follow from the lengths given, is recomputed. Not included: the sequence $\tfrac{\ln(\cos n)}{n},$ whose terms are undefined for infinitely many $n$; the series $\sum\tfrac{1}{(n+1)(n+2)},$ which the Section 5.2 page already asks; the proof of Euler’s formula, for which the source prints no answer; the statement on $x=\cosh(3t),$ $y=2\sinh(3t),$ whose verdict depends on how strictly it is read; and the area exercise on $x=t^2,$ $y=\ln t,$ whose curve encloses no region by itself.</small>
