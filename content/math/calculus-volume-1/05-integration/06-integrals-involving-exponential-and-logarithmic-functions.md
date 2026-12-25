---
title: Integrals Involving Exponential and Logarithmic Functions
description: >-
  Integrating exponential functions and the functions that integrate to
  logarithms, with substitution, applied to price–demand, bacterial growth,
  and population models — adapted from OpenStax Calculus Volume 1, Section
  5.6.
source_section: "5.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Integrate functions involving exponential functions.
- Integrate functions involving logarithmic functions.
{{< /callout >}}

Exponential and logarithmic functions are used to model population growth, cell growth, and financial growth, as well as depreciation, radioactive decay, and resource consumption, to name only a few applications. In this section, we explore integration involving exponential and logarithmic functions.

## Integrals of Exponential Functions

The exponential function is perhaps the most efficient function in terms of the operations of calculus. The exponential function, $y=e^x,$ is its own derivative and its own integral.

{{< callout type="info" >}}
**Rule: Integrals of Exponential Functions**

Exponential functions can be integrated using the following formulas.

$$
\begin{aligned}\int e^x\,dx&=e^x+C\\[4pt]\int a^x\,dx&=\tfrac{a^x}{\ln a}+C\end{aligned}
$$
{{< /callout >}}

### Example: Finding an Antiderivative of an Exponential Function

Find the antiderivative of the exponential function $e^{-x}.$

**Solution**

Use substitution, setting $u=-x,$ and then $du=-1\,dx.$ Multiply the $du$ equation by $-1,$ so you now have $-du=dx.$ Then,

$$
\begin{aligned}\int e^{-x}\,dx&=-\int e^u\,du\\[4pt]&=-e^u+C\\[4pt]&=-e^{-x}+C.\end{aligned}
$$

{{< fillin
  question="Find the antiderivative of the function using substitution: $x^2e^{-2x^3}.$"
  answer="-\frac{1}{6}e^{-2x^{3}}+C"
  answerForm="plus-constant"
  answerDisplay="$\int x^2e^{-2x^3}\,dx=-\tfrac{1}{6}e^{-2x^3}+C$"
  hint="Let $u$ equal the exponent on $e.$"
>}}

A common mistake when dealing with exponential expressions is treating the exponent on $e$ the same way we treat exponents in polynomial expressions. We cannot use the power rule for the exponent on $e.$ This can be especially confusing when we have both exponentials and polynomials in the same expression, as in the previous checkpoint. In these cases, we should always double-check to make sure we’re using the right rules for the functions we’re integrating.

### Example: Square Root of an Exponential Function

Find the antiderivative of the exponential function $e^x\sqrt{1+e^x}.$

**Solution**

First rewrite the problem using a rational exponent:

$$
\int e^x\sqrt{1+e^x}\,dx=\int e^x\left(1+e^x\right)^{1/2}dx.
$$

Using substitution, choose $u=1+e^x.$ Then, $du=e^x\,dx.$ We have (see the graph below)

$$
\int e^x\left(1+e^x\right)^{1/2}dx=\int u^{1/2}\,du.
$$

Then

$$
\int u^{1/2}\,du=\tfrac{u^{3/2}}{3/2}+C=\tfrac{2}{3}u^{3/2}+C=\tfrac{2}{3}\left(1+e^x\right)^{3/2}+C.
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = eˣ√(1 + eˣ) from x = −3, where it is about 0.05, rising and concave up, crossing the y-axis at √2 ≈ 1.41, and reaching 3 near x = 0.58.","xMin":-3.4,"xMax":3.4,"yMin":-1.5,"yMax":3.4,"unit":40,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":1,"xLabel":"x","yLabel":"y","xMarks":[{"at":-3},{"at":-1},{"at":1},{"at":3}],"polylines":[{"through":[[-3.0,0.051],[-2.9253,0.0551],[-2.8506,0.0595],[-2.776,0.0642],[-2.7013,0.0693],[-2.6266,0.0749],[-2.5519,0.0809],[-2.4772,0.0874],[-2.4025,0.0945],[-2.3279,0.1021],[-2.2532,0.1104],[-2.1785,0.1194],[-2.1038,0.1292],[-2.0291,0.1398],[-1.9544,0.1513],[-1.8798,0.1639],[-1.8051,0.1775],[-1.7304,0.1923],[-1.6557,0.2084],[-1.581,0.2259],[-1.5063,0.2451],[-1.4317,0.2659],[-1.357,0.2887],[-1.2823,0.3135],[-1.2076,0.3407],[-1.1329,0.3703],[-1.0582,0.4028],[-0.9836,0.4384],[-0.9089,0.4773],[-0.8342,0.52],[-0.7595,0.5669],[-0.6848,0.6183],[-0.6102,0.6749],[-0.5355,0.7371],[-0.4608,0.8055],[-0.3861,0.8809],[-0.3114,0.964],[-0.2367,1.0556],[-0.1621,1.1568],[-0.0874,1.2685],[-0.0127,1.392],[0.062,1.5285],[0.1367,1.6796],[0.2114,1.847],[0.286,2.0324],[0.3607,2.238],[0.4354,2.466],[0.5101,2.719],[0.5848,3.0]]}],"texts":[{"at":[-3.5,1.15],"text":"f(x) = eˣ √(1 + eˣ)","italic":true}]}
{{< /apfigure >}}

*The graph shows an exponential function times the square root of an exponential function.*

{{< fillin
  question="Find the antiderivative of $e^x(3e^x-2)^2.$"
  answer="\frac{1}{9}(3e^{x}-2)^{3}+C"
  answerForm="plus-constant"
  answerDisplay="$\int e^x(3e^x-2)^2\,dx=\tfrac{1}{9}(3e^x-2)^3+C$"
  hint="Let $u=3e^x-2.$"
>}}

*Source note:* the source’s answer to this checkpoint omits the constant of integration, $+C,$ that an indefinite integral carries.

### Example: Using Substitution with an Exponential Function

Use substitution to evaluate the indefinite integral $\int3x^2e^{2x^3}\,dx.$

**Solution**

Here we choose to let $u$ equal the expression in the exponent on $e.$ Let $u=2x^3$ and $du=6x^2\,dx.$ Again, $du$ is off by a constant multiplier; the original function contains a factor of $3x^2,$ not $6x^2.$ Multiply both sides of the equation by $\tfrac{1}{2}$ so that the integrand in $u$ equals the integrand in $x.$ Thus,

$$
\int3x^2e^{2x^3}\,dx=\tfrac{1}{2}\int e^u\,du.
$$

Integrate the expression in $u$ and then substitute the original expression in $x$ back into the $u$ integral:

$$
\tfrac{1}{2}\int e^u\,du=\tfrac{1}{2}e^u+C=\tfrac{1}{2}e^{2x^3}+C.
$$

{{< fillin
  question="Evaluate the indefinite integral $\int2x^3e^{x^4}\,dx.$"
  answer="\frac{1}{2}e^{x^{4}}+C"
  answerForm="plus-constant"
  answerDisplay="$\int2x^3e^{x^4}\,dx=\tfrac{1}{2}e^{x^4}+C$"
  hint="Let $u=x^4.$"
>}}

*Source note:* the source’s answer to this checkpoint omits the constant of integration, $+C,$ that an indefinite integral carries.

As mentioned at the beginning of this section, exponential functions are used in many real-life applications. The number $e$ is often associated with compounded or accelerating growth, as we have seen in earlier sections about the derivative. Although the derivative represents a rate of change or a growth rate, the integral represents the total change or the total growth. Let’s look at an example in which integration of an exponential function solves a common business application.

A **price–demand function** tells us the relationship between the quantity of a product demanded and the price of the product. In general, price decreases as quantity demanded increases. The marginal price–demand function is the derivative of the price–demand function and it tells us how fast the price changes at a given level of production. These functions are used in business to determine the price elasticity of demand, and to help companies determine whether changing production levels would be profitable.

### Example: Finding a Price–Demand Equation

Find the price–demand equation for a particular brand of toothpaste at a supermarket chain when the demand is 50 tubes per week at \$2.35 per tube, given that the marginal price–demand function, $p'(x),$ for $x$ number of tubes per week, is given as

$$
p'(x)=-0.015e^{-0.01x}.
$$

If the supermarket chain sells 100 tubes per week, what price should it set?

**Solution**

To find the price–demand equation, integrate the marginal price–demand function. First find the antiderivative, then look at the particulars. Thus,

$$
\begin{aligned}p(x)&=\int-0.015e^{-0.01x}\,dx\\[4pt]&=-0.015\int e^{-0.01x}\,dx.\end{aligned}
$$

Using substitution, let $u=-0.01x$ and $du=-0.01\,dx.$ Then, divide both sides of the $du$ equation by $-0.01.$ This gives

$$
\begin{aligned}\tfrac{-0.015}{-0.01}\int e^u\,du&=1.5\int e^u\,du\\[4pt]&=1.5e^u+C\\[4pt]&=1.5e^{-0.01x}+C.\end{aligned}
$$

The next step is to solve for $C.$ We know that when the price is \$2.35 per tube, the demand is 50 tubes per week. This means

$$
\begin{aligned}p(50)&=1.5e^{-0.01(50)}+C\\[4pt]&=2.35.\end{aligned}
$$

Now, just solve for $C{:}$

$$
\begin{aligned}C&=2.35-1.5e^{-0.5}\\[4pt]&=2.35-0.91\\[4pt]&=1.44.\end{aligned}
$$

Thus,

$$
p(x)=1.5e^{-0.01x}+1.44.
$$

If the supermarket sells 100 tubes of toothpaste per week, the price would be

$$
p(100)=1.5e^{-0.01(100)}+1.44=1.5e^{-1}+1.44\approx1.99.
$$

The supermarket should charge \$1.99 per tube if it is selling 100 tubes per week.

### Example: Evaluating a Definite Integral Involving an Exponential Function

Evaluate the definite integral $\int_1^2e^{1-x}\,dx.$

**Solution**

Again, substitution is the method to use. Let $u=1-x,$ so $du=-1\,dx$ or $-du=dx.$ Then $\int e^{1-x}\,dx=-\int e^u\,du.$ Next, change the limits of integration. Using the equation $u=1-x,$ we have

$$
\begin{aligned}u&=1-(1)=0\\[4pt]u&=1-(2)=-1.\end{aligned}
$$

The integral then becomes

$$
\begin{aligned}\int_1^2e^{1-x}\,dx&=-\int_0^{-1}e^u\,du\\[4pt]&=\int_{-1}^0e^u\,du\\[4pt]&=e^u\Big|_{-1}^0\\[4pt]&=e^0-\left(e^{-1}\right)\\[4pt]&=-e^{-1}+1.\end{aligned}
$$

See the graph below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = e¹⁻ˣ from x = 0, where it is e ≈ 2.72, decreasing and concave up to about 0.14 at x = 3. The region between the curve and the x-axis over [1, 2] is shaded.","xMin":-1.4,"xMax":3.5,"yMin":-1.5,"yMax":3.4,"unit":40,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xLabel":"x","yLabel":"y","xBareTicks":[3],"yBareTicks":[-1,1,3],"curves":[{"kind":"exp","a":1,"b":0.36787944117144233,"h":1,"from":0,"to":3,"arrows":false}],"areas":[{"top":{"curve":{"kind":"exp","a":1,"b":0.36787944117144233,"h":1}},"from":1,"to":2}],"texts":[{"at":[1.6,1.75],"text":"f(x) = e¹⁻ˣ","italic":true}]}
{{< /apfigure >}}

*The indicated area can be calculated by evaluating a definite integral using substitution.*

{{< fillin
  question="Evaluate $\int_0^2e^{2x}\,dx.$ Enter the exact value."
  answer="\frac{1}{2}(e^{4}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2}\int_0^4e^u\,du=\tfrac{1}{2}\left(e^4-1\right)$"
  hint="Let $u=2x.$"
>}}

### Example: Growth of Bacteria in a Culture

Suppose the rate of **growth of bacteria** in a Petri dish is given by $q(t)=3^t,$ where $t$ is given in hours and $q(t)$ is given in thousands of bacteria per hour. If a culture starts with 10,000 bacteria, find a function $Q(t)$ that gives the number of bacteria in the Petri dish at any time $t.$ How many bacteria are in the dish after 2 hours?

**Solution**

We have

$$
Q(t)=\int3^t\,dt=\tfrac{3^t}{\ln3}+C.
$$

Then, at $t=0$ we have $Q(0)=10=\tfrac{1}{\ln3}+C,$ so $C\approx9.090$ and we get

$$
Q(t)=\tfrac{3^t}{\ln3}+9.090.
$$

At time $t=2,$ we have

$$
\begin{aligned}Q(2)&=\tfrac{3^2}{\ln3}+9.090\\[4pt]&=17.282.\end{aligned}
$$

After 2 hours, there are 17,282 bacteria in the dish.

{{< fillin
  question="From the preceding example, suppose the bacteria grow at a rate of $q(t)=2^t.$ Assume the culture still starts with 10,000 bacteria. Find $Q(t).$ How many bacteria are in the dish after 3 hours? Enter the number of bacteria. Round to the nearest whole number."
  answer="20099"
  answerForm="decimal"
  answerDisplay="$Q(t)=\tfrac{2^t}{\ln2}+8.557;$ there are $20{,}099$ bacteria in the dish after 3 hours."
  hint="Use the procedure from the preceding example to solve the problem."
>}}

### Example: Fruit Fly Population Growth

Suppose a population of **fruit flies** increases at a rate of $g(t)=2e^{0.02t},$ in flies per day. If the initial population of fruit flies is 100 flies, how many flies are in the population after 10 days?

**Solution**

Let $G(t)$ represent the number of flies in the population at time $t.$ Applying the net change theorem, we have

$$
\begin{aligned}G(10)&=G(0)+\int_0^{10}2e^{0.02t}\,dt\\[4pt]&=100+\left[\tfrac{2}{0.02}e^{0.02t}\right]\Big|_0^{10}\\[4pt]&=100+\left[100e^{0.02t}\right]\Big|_0^{10}\\[4pt]&=100+100e^{0.2}-100\\[4pt]&\approx122.\end{aligned}
$$

There are 122 flies in the population after 10 days.

{{< fillin
  question="Suppose the rate of growth of the fly population is given by $g(t)=e^{0.01t},$ and the initial fly population is 100 flies. How many flies are in the population after 15 days? Round to the nearest whole number."
  answer="116"
  answerForm="decimal"
  answerDisplay="There are $116$ flies."
  hint="Use the process from the preceding example to solve the problem."
>}}

### Example: Evaluating a Definite Integral Using Substitution

Evaluate the definite integral using substitution: $\int_1^2\tfrac{e^{1/x}}{x^2}\,dx.$

**Solution**

This problem requires some rewriting to simplify applying the properties. First, rewrite the exponent on $e$ as a power of $x,$ then bring the $x^2$ in the denominator up to the numerator using a negative exponent. We have

$$
\int_1^2\tfrac{e^{1/x}}{x^2}\,dx=\int_1^2e^{x^{-1}}x^{-2}\,dx.
$$

Let $u=x^{-1},$ the exponent on $e.$ Then

$$
\begin{aligned}du&=-x^{-2}\,dx\\[4pt]-du&=x^{-2}\,dx.\end{aligned}
$$

Bringing the negative sign outside the integral sign, the problem now reads

$$
-\int e^u\,du.
$$

Next, change the limits of integration:

$$
\begin{aligned}u&=(1)^{-1}=1\\[4pt]u&=(2)^{-1}=\tfrac{1}{2}.\end{aligned}
$$

Notice that now the limits begin with the larger number, meaning we must multiply by $-1$ and interchange the limits. Thus,

$$
\begin{aligned}-\int_1^{1/2}e^u\,du&=\int_{1/2}^1e^u\,du\\[4pt]&=e^u\Big|_{1/2}^1\\[4pt]&=e-e^{1/2}\\[4pt]&=e-\sqrt{e}.\end{aligned}
$$

{{< fillin
  question="Evaluate the definite integral using substitution: $\int_1^2\tfrac{1}{x^3}e^{4x^{-2}}\,dx.$ Enter the exact value."
  answer="\frac{1}{8}(e^{4}-e)"
  answerForm="exact"
  answerDisplay="$\int_1^2\tfrac{1}{x^3}e^{4x^{-2}}\,dx=\tfrac{1}{8}\left[e^4-e\right]$"
  hint="Let $u=4x^{-2}.$"
>}}

## Integrals Involving Logarithmic Functions

Integrating functions of the form $f(x)=x^{-1}$ results in the absolute value of the natural log function, as shown in the following rule. Integral formulas for other logarithmic functions, such as $f(x)=\ln x$ and $f(x)=\log_ax,$ are also included in the rule.

{{< callout type="info" >}}
**Rule: Integration Formulas Involving Logarithmic Functions**

The following formulas can be used to evaluate integrals involving logarithmic functions.

$$
\begin{aligned}\int x^{-1}\,dx&=\ln|x|+C\\[4pt]\int\ln x\,dx&=x\ln x-x+C=x(\ln x-1)+C\\[4pt]\int\log_ax\,dx&=\tfrac{x}{\ln a}(\ln x-1)+C\end{aligned}
$$
{{< /callout >}}

### Example: Finding an Antiderivative Involving $\ln x$

Find the antiderivative of the function $\tfrac{3}{x-10}.$

**Solution**

First factor the 3 outside the integral symbol. Then use the $u^{-1}$ rule. Thus,

$$
\begin{aligned}\int\tfrac{3}{x-10}\,dx&=3\int\tfrac{1}{x-10}\,dx\\[4pt]&=3\int\tfrac{du}{u}\\[4pt]&=3\ln|u|+C\\[4pt]&=3\ln|x-10|+C,\ x\ne10.\end{aligned}
$$

See the graph below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 3/(x − 10) from x = −10 to 30, in two pieces on either side of x = 10. To the left of 10 the curve falls from about −0.15 at x = −10 to −2 at x = 8.5; to the right it falls from 8 at x = 10.375 toward the x-axis, reaching 0.15 at x = 30.","xMin":-12,"xMax":33,"yMin":-2.8,"yMax":8.8,"xUnit":5,"yUnit":25,"grid":false,"tickLabels":true,"xTickStep":10,"yTickStep":2,"xLabel":"x","yLabel":"y","curves":[{"kind":"reciprocal","a":3,"h":10,"from":-10,"to":8.5,"arrows":false},{"kind":"reciprocal","a":3,"h":10,"from":10.375,"to":30,"arrows":false}],"texts":[{"at":[13,3.2],"text":"f(x) = 3/(x − 10)","italic":true}]}
{{< /apfigure >}}

*The domain of this function is $x\ne10.$*

{{< fillin
  question="Find the antiderivative of $\tfrac{1}{x+2}.$"
  answer="\ln|x+2|+C"
  answerForm="plus-constant"
  answerDisplay="$\ln|x+2|+C$"
  hint="Follow the pattern from the preceding example to solve the problem."
>}}

### Example: Finding an Antiderivative of a Rational Function

Find the antiderivative of $\tfrac{2x^3+3x}{x^4+3x^2}.$

**Solution**

This can be rewritten as $\int\left(2x^3+3x\right)\left(x^4+3x^2\right)^{-1}dx.$ Use substitution. Let $u=x^4+3x^2,$ then $du=\left(4x^3+6x\right)dx.$ Alter $du$ by factoring out the 2. Thus,

$$
\begin{aligned}du&=\left(4x^3+6x\right)dx\\[4pt]&=2\left(2x^3+3x\right)dx\\[4pt]\tfrac{1}{2}\,du&=\left(2x^3+3x\right)dx.\end{aligned}
$$

Rewrite the integrand in $u{:}$

$$
\int\left(2x^3+3x\right)\left(x^4+3x^2\right)^{-1}dx=\tfrac{1}{2}\int u^{-1}\,du.
$$

Then we have

$$
\begin{aligned}\tfrac{1}{2}\int u^{-1}\,du&=\tfrac{1}{2}\ln|u|+C\\[4pt]&=\tfrac{1}{2}\ln\left|x^4+3x^2\right|+C.\end{aligned}
$$

### Example: Finding an Antiderivative of a Logarithmic Function

Find the antiderivative of the log function $\log_2x.$

**Solution**

Follow the format in the formula listed in the rule on integration formulas involving logarithmic functions. Based on this format, we have

$$
\int\log_2x\,dx=\tfrac{x}{\ln2}(\ln x-1)+C.
$$

{{< fillin
  question="Find the antiderivative of $\log_3x.$"
  answer="\frac{x}{\ln 3}(\ln x-1)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{x}{\ln3}(\ln x-1)+C$"
  hint="Follow the preceding example and refer to the rule on integration formulas involving logarithmic functions."
>}}

The next example is a definite integral of a trigonometric function. With trigonometric functions, we often have to apply a trigonometric property or an identity before we can move forward. Finding the right form of the integrand is usually the key to a smooth integration.

### Example: Evaluating a Definite Integral

Find the definite integral of $\int_0^{\pi/2}\tfrac{\sin x}{1+\cos x}\,dx.$

**Solution**

We need substitution to evaluate this problem. Let $u=1+\cos x,$ so $du=-\sin x\,dx.$ Rewrite the integral in terms of $u,$ changing the limits of integration as well. Thus,

$$
\begin{aligned}u&=1+\cos(0)=2\\[4pt]u&=1+\cos\left(\tfrac{\pi}{2}\right)=1.\end{aligned}
$$

Then

$$
\begin{aligned}\int_0^{\pi/2}\tfrac{\sin x}{1+\cos x}\,dx&=-\int_2^1u^{-1}\,du\\[4pt]&=\int_1^2u^{-1}\,du\\[4pt]&=\ln|u|\Big|_1^2\\[4pt]&=[\ln2-\ln1]\\[4pt]&=\ln2.\end{aligned}
$$

## Key concepts

- Exponential and logarithmic functions arise in many real-world applications, especially those involving growth and decay.
- Substitution is often used to evaluate integrals involving exponential functions or logarithms.

## Key equations

| | |
| :--- | :--- |
| **Integrals of Exponential Functions** | $\begin{aligned}&\int e^x\,dx=e^x+C\\[4pt]&\int a^x\,dx=\tfrac{a^x}{\ln a}+C\end{aligned}$ |
| **Integration Formulas Involving Logarithmic Functions** | $\begin{aligned}&\int x^{-1}\,dx=\ln\lvert x\rvert+C\\[4pt]&\int\ln x\,dx=x\ln x-x+C=x(\ln x-1)+C\\[4pt]&\int\log_ax\,dx=\tfrac{x}{\ln a}(\ln x-1)+C\end{aligned}$ |

## Practice

### Integrate functions involving exponential functions

{{< fillin
  question="Write an integral to express the area under the graph of $y=e^t$ between $t=0$ and $t=\ln x,$ and evaluate the integral. Enter the value of the integral in terms of $x.$"
  answer="x-1"
  answerDisplay="$\int_0^{\ln x}e^t\,dt=e^t\big|_0^{\ln x}=e^{\ln x}-e^0=x-1$"
  hint="The integrand is its own antiderivative; evaluate it at the two limits and simplify."
>}}

{{< fillin
  question="Compute the integral of $f(x)=xe^{-x^2}$ and find the smallest value of $N$ such that the area under the graph $f(x)=xe^{-x^2}$ between $x=N$ and $x=N+1$ is, at most, 0.01. Enter the smallest whole number $N$ that works."
  answer="2"
  answerForm="decimal"
  answerDisplay="$\int_N^{N+1}xe^{-x^2}\,dx=\tfrac{1}{2}\left(e^{-N^2}-e^{-(N+1)^2}\right);$ the quantity is less than 0.01 when $N=2.$"
  hint="Integrate with $u=-x^2,$ write the area between $N$ and $N+1$ in terms of $N,$ and try whole numbers in turn."
>}}

{{< fillin
  question="Suppose that $f(x)>0$ for all $x$ and that $f$ and $g$ are differentiable. Use the identity $f^g=e^{g\ln f}$ and the chain rule to find the derivative of $f^g;$ then use it to find the antiderivative of $h(x)=x^x(1+\ln x)$ and evaluate $\int_2^3x^x(1+\ln x)\,dx.$ Enter the value of the integral."
  answer="23"
  answerForm="decimal"
  answerDisplay="$23$"
  hint="Differentiate $e^{g\ln f}$ with the chain rule, then take $f(x)=g(x)=x$ and compare the result with $h(x).$"
>}}

In the following exercises, compute each indefinite integral.

{{< fillin
  question="$\int e^{-3x}\,dx$"
  answer="-\frac{1}{3}e^{-3x}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{-1}{3}e^{-3x}+C$"
  hint="Let $u=-3x$ and adjust for the constant factor in $du.$"
>}}

{{< fillin
  question="$\int3^{-x}\,dx$"
  answer="-\frac{3^{-x}}{\ln 3}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{3^{-x}}{\ln3}+C$"
  hint="Let $u=-x$ and use the rule for $\int a^u\,du.$"
>}}

In the following exercises, find each indefinite integral by using appropriate substitutions.

{{< fillin
  question="$\int x^2e^{-x^3}\,dx$"
  answer="\frac{-e^{-x^{3}}}{3}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{-e^{-x^3}}{3}+C$"
  hint="Let $u$ equal the exponent on $e$ and compare $du$ with the rest of the integrand."
>}}

{{< fillin
  question="$\int e^{\tan x}\sec^2x\,dx$"
  answer="e^{\tan x}+C"
  answerForm="plus-constant"
  answerDisplay="$e^{\tan x}+C$"
  hint="Let $u=\tan x$ and find $du.$"
>}}

{{< fillin
  question="$\int\tfrac{e^{\ln(1-t)}}{1-t}\,dt$"
  answer="t+C"
  accept="-e^{\ln(1-t)}+C"
  answerForm="plus-constant"
  answerDisplay="$t+C$"
  hint="Simplify $e^{\ln(1-t)}$ before you integrate."
>}}

Does the right-endpoint approximation overestimate or underestimate the exact area? Calculate the right endpoint estimate $R_{50}$ and solve for the exact area, for $y=e^{-x}$ over $[0,1].$

{{< multiplechoice
  question="Does the right-endpoint approximation overestimate or underestimate the exact area?"
  answer="underestimate"
  hint="Decide whether the function is increasing or decreasing over the interval, and compare its height at each right endpoint with its heights across that subinterval."
>}}
overestimate
underestimate
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the right endpoint estimate $R_{50}.$ Round to 4 decimal places."
  answer="0.6258"
  answerForm="decimal"
  answerDisplay="$R_{50}=0.6258$"
  hint="Use 50 subintervals of equal width and add the function’s values at their right endpoints, times the width."
>}}

{{< fillin
  question="Solve for the exact area. Enter the exact value."
  answer="\frac{e-1}{e}"
  answerForm="exact"
  answerDisplay="$\tfrac{e-1}{e}$"
  hint="Integrate over $[0,1]$ with the substitution $u=-x,$ changing the limits."
>}}

In the following exercises, $f(x)\ge0$ for $a\le x\le b.$ Find the area under the graph of $f(x)$ between the given values $a$ and $b$ by integrating.

{{< fillin
  question="$f(x)=2^{-x};$ $a=3,$ $b=4.$ Enter the exact value."
  answer="\frac{1}{\ln(65536)}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{\ln(65{,}536)}$"
  hint="Let $u=-x$ and use the rule for $\int a^u\,du,$ changing the limits."
>}}

The normal distribution in probability is given by $p(x)=\tfrac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2},$ where $\sigma$ is the standard deviation and $\mu$ is the average. The *standard normal distribution* in probability, $p_s,$ corresponds to $\mu=0$ and $\sigma=1.$ Compute the right endpoint estimates $R_{10}$ and $R_{100}$ of $\int_{-1}^1\tfrac{1}{\sqrt{2\pi}}e^{-\frac{x^2}{2}}\,dx.$

{{< fillin
  question="Compute the right endpoint estimate $R_{10}.$ Round to 4 decimal places."
  answer="0.6811"
  answerForm="decimal"
  answerDisplay="$R_{10}=0.6811$"
  hint="Use 10 subintervals of equal width over $[-1,1]$ and add the integrand’s values at their right endpoints, times the width."
>}}

{{< fillin
  question="Compute the right endpoint estimate $R_{100}.$ Round to 4 decimal places."
  answer="0.6827"
  answerForm="decimal"
  answerDisplay="$R_{100}=0.6827$"
  hint="Use 100 subintervals of equal width over $[-1,1]$ and add the integrand’s values at their right endpoints, times the width; a calculator or a short program does the sum."
>}}

### Integrate functions involving logarithmic functions

{{< selfcheck question="Show that $\int_a^b\tfrac{dt}{t}=\int_{1/b}^{1/a}\tfrac{dt}{t}$ when $0<a\le b.$" hint="Evaluate each integral with the natural logarithm and compare the two results with a property of logarithms." >}}
$$\int_a^b\tfrac{dx}{x}=\ln(b)-\ln(a)=\ln\left(\tfrac{1}{a}\right)-\ln\left(\tfrac{1}{b}\right)=\int_{1/b}^{1/a}\tfrac{dx}{x}$$
===CHECKS===
∫ dx/x = ln(b) − ln(a)
= ln(1/a) − ln(1/b)
{{< /selfcheck >}}

In the following exercises, compute each indefinite integral.

{{< fillin
  question="$\int\tfrac{2}{x}\,dx$"
  answer="2\ln|x|+C"
  answerForm="plus-constant"
  answerDisplay="$2\ln|x|+C$ or $\ln\left(x^2\right)+C$"
  hint="Move the constant outside the integral and use the rule for $\int x^{-1}\,dx.$"
>}}

{{< fillin
  question="$\int\tfrac{1}{\sqrt{x}}\,dx$"
  answer="2\sqrt{x}+C"
  answerForm="plus-constant"
  answerDisplay="$2\sqrt{x}+C$"
  hint="Write the integrand as a power of $x$ and check whether that power is $-1$ before you integrate."
>}}

In the following exercises, find each indefinite integral by using appropriate substitutions.

{{< fillin
  question="$\int\tfrac{dx}{x(\ln x)^2}$"
  answer="-\frac{1}{\ln x}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{\ln x}+C$"
  hint="Let $u=\ln x$ and find $du.$"
>}}

{{< fillin
  question="$\int\tfrac{dx}{x\ln x\ln(\ln x)}$"
  answer="\ln(\ln(\ln x))+C"
  answerForm="plus-constant"
  answerDisplay="$\ln(\ln(\ln x))+C$"
  hint="Let $u=\ln(\ln x)$ and find $du.$"
>}}

{{< fillin
  question="$\int\tfrac{\cos x-x\sin x}{x\cos x}\,dx$"
  answer="\ln(x\cos x)+C"
  answerForm="plus-constant"
  answerDisplay="$\ln(x\cos x)+C$"
  hint="Let $u$ be the denominator and compare $du$ with the numerator."
>}}

{{< fillin
  question="$\int\ln(\cos x)\tan x\,dx$"
  answer="-\frac{1}{2}(\ln(\cos(x)))^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}(\ln(\cos(x)))^2+C$"
  hint="Let $u=\ln(\cos x)$ and find $du.$"
>}}

In the following exercises, verify by differentiation that $\int\ln x\,dx=x(\ln x-1)+C,$ then use appropriate changes of variables to compute the integral.

{{< fillin
  question="$\int x^2\ln\left(x^2\right)dx$"
  answer="\frac{2}{9}x^{3}(\ln(x^{3})-1)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{2}{9}x^3\left(\ln\left(x^3\right)-1\right)+C$"
  hint="Write $\ln\left(x^2\right)$ as $\tfrac{2}{3}\ln\left(x^3\right),$ let $u=x^3,$ and use the formula for $\int\ln u\,du.$"
>}}

{{< fillin
  question="$\int\tfrac{\ln x}{\sqrt{x}}\,dx$ (Hint: Set $u=\sqrt{x}.$)"
  answer="2\sqrt{x}(\ln x-2)+C"
  answerForm="plus-constant"
  answerDisplay="$2\sqrt{x}(\ln x-2)+C$"
  hint="With $u=\sqrt{x},$ write $\ln x$ as $2\ln u$ and $\tfrac{dx}{\sqrt{x}}$ as $2\,du,$ then use the formula for $\int\ln u\,du.$"
>}}

In the following exercises, use appropriate substitutions to express the trigonometric integrals in terms of compositions with logarithms.

{{< fillin
  question="$\int\tfrac{\sin(3x)-\cos(3x)}{\sin(3x)+\cos(3x)}\,dx$"
  answer="-\frac{1}{3}\ln|\sin(3x)+\cos(3x)|+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{3}\ln\lvert\sin(3x)+\cos(3x)\rvert+C$"
  hint="Let $u$ be the denominator; the numerator is a constant multiple of $du.$"
>}}

{{< fillin
  question="$\int x\csc\left(x^2\right)dx$"
  answer="-\frac{1}{2}\ln|\csc(x^{2})+\cot(x^{2})|+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}\ln\left\lvert\csc\left(x^2\right)+\cot\left(x^2\right)\right\rvert+C$"
  hint="Let $u=x^2;$ then integrate $\csc u$ by multiplying it by $\tfrac{\csc u+\cot u}{\csc u+\cot u}.$"
>}}

{{< fillin
  question="$\int\ln(\csc x)\cot x\,dx$"
  answer="-\frac{1}{2}(\ln(\csc x))^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}(\ln(\csc x))^2+C$"
  hint="Let $u=\ln(\csc x)$ and find $du.$"
>}}

In the following exercises, evaluate the definite integral.

{{< fillin
  question="$\int_1^2\tfrac{1+2x+x^2}{3x+3x^2+x^3}\,dx.$ Enter the exact value."
  answer="\frac{1}{3}\ln(\frac{26}{7})"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{3}\ln\left(\tfrac{26}{7}\right)$"
  hint="Let $u$ be the denominator, compare $du$ with the numerator, and change the limits."
>}}

{{< fillin
  question="$\int_0^{\pi/3}\tfrac{\sin x-\cos x}{\sin x+\cos x}\,dx.$ Enter the exact value."
  answer="\ln(\sqrt{3}-1)"
  answerForm="exact"
  answerDisplay="$\ln\left(\sqrt{3}-1\right)$"
  hint="Let $u=\sin x+\cos x$ and change the limits."
>}}

{{< fillin
  question="$\int_{\pi/4}^{\pi/3}\cot x\,dx.$ Enter the exact value."
  answer="\frac{1}{2}\ln\frac{3}{2}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2}\ln\tfrac{3}{2}$"
  hint="Write $\cot x$ as $\tfrac{\cos x}{\sin x}$ and let $u=\sin x.$"
>}}

In the following exercises, integrate using the indicated substitution.

{{< fillin
  question="$\int\tfrac{y-1}{y+1}\,dy;$ $u=y+1$"
  answer="y-2\ln|y+1|+C"
  answerForm="plus-constant"
  answerDisplay="$y-2\ln|y+1|+C$"
  hint="With $u=y+1,$ write the numerator as $u-2$ and split the fraction."
>}}

{{< fillin
  question="$\int\tfrac{\sin x+\cos x}{\sin x-\cos x}\,dx;$ $u=\sin x-\cos x$"
  answer="\ln|\sin x-\cos x|+C"
  answerForm="plus-constant"
  answerDisplay="$\ln|\sin x-\cos x|+C$"
  hint="Find $du$ for the indicated $u$ and compare it with the numerator."
>}}

{{< fillin
  question="$\int\ln(x)\tfrac{\sqrt{1-(\ln x)^2}}{x}\,dx;$ $u=\ln x$"
  answer="-\frac{1}{3}(1-(\ln x)^{2})^{3/2}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{3}\left(1-(\ln x)^2\right)^{3/2}+C$"
  hint="With $u=\ln x,$ the integral becomes $\int u\sqrt{1-u^2}\,du;$ substitute once more for the expression under the root."
>}}

Does the right-endpoint approximation overestimate or underestimate the exact area? Calculate the right endpoint estimate $R_{50}$ and solve for the exact area, for $y=\tfrac{x+1}{x^2+2x+6}$ over $[0,1].$

{{< multiplechoice
  question="Does the right-endpoint approximation overestimate or underestimate the exact area?"
  answer="overestimate"
  hint="Decide whether the function is increasing or decreasing over the interval, and compare its height at each right endpoint with its heights across that subinterval."
>}}
overestimate
underestimate
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the right endpoint estimate $R_{50}.$ Round to 4 decimal places."
  answer="0.2033"
  answerForm="decimal"
  answerDisplay="$R_{50}=0.2033$"
  hint="Use 50 subintervals of equal width and add the function’s values at their right endpoints, times the width."
>}}

{{< fillin
  question="Solve for the exact area. Enter the exact value."
  answer="\frac{2\ln(3)-\ln(6)}{2}"
  answerForm="exact"
  answerDisplay="$\tfrac{2\ln(3)-\ln(6)}{2}$"
  hint="Compare the numerator with the derivative of the denominator, and let $u$ be the denominator."
>}}

In the following exercises, $f(x)\ge0$ for $a\le x\le b.$ Find the area under the graph of $f(x)$ between the given values $a$ and $b$ by integrating.

{{< fillin
  question="$f(x)=\tfrac{\log_2(x)}{x};$ $a=32,$ $b=64.$ Enter the exact value."
  answer="\frac{11}{2}\ln 2"
  answerForm="exact"
  answerDisplay="$\tfrac{11}{2}\ln2$"
  hint="Write $\log_2x$ as $\tfrac{\ln x}{\ln2}$ and let $u=\ln x,$ changing the limits."
>}}

The following exercises are intended to derive the fundamental properties of the natural log starting from the *definition* $\ln(x)=\int_1^x\tfrac{dt}{t},$ using properties of the definite integral and making no further assumptions.

{{< selfcheck question="Use the identity $\ln(x)=\int_1^x\tfrac{dt}{t}$ to derive the identity $\ln\left(\tfrac{1}{x}\right)=-\ln x.$" hint="Substitute $u=\tfrac{1}{t}$ in the integral that defines $\ln\left(\tfrac{1}{x}\right),$ and change the endpoints." >}}
We may assume that $x>1,$ so $\tfrac{1}{x}<1.$ Then, $\ln\left(\tfrac{1}{x}\right)=\int_1^{1/x}\tfrac{dt}{t}.$ Now make the substitution $u=\tfrac{1}{t},$ so $du=-\tfrac{dt}{t^2}$ and $\tfrac{du}{u}=-\tfrac{dt}{t},$ and change endpoints: $\int_1^{1/x}\tfrac{dt}{t}=-\int_1^x\tfrac{du}{u}=-\ln x.$
===CHECKS===
We may assume that x > 1, so 1/x < 1
make the substitution u = 1/t, so du = −dt/t² and du/u = −dt/t
change endpoints: ∫ dt/t = −∫ du/u = −ln x
{{< /selfcheck >}}

{{< selfcheck question="Pretend, for the moment, that we do not know that $e^x$ is the inverse function of $\ln x,$ but keep in mind that $\ln x$ has an inverse function defined on $(-\infty,\infty).$ Call it $E.$ Show that $E'(t)=E(t).$" hint="Differentiate both sides of $x=E(\ln x)$ with the chain rule." >}}
$x=E(\ln(x)).$ Then, $1=\tfrac{E'(\ln x)}{x}$ or $x=E'(\ln x).$ Since any number $t$ can be written $t=\ln x$ for some $x,$ and for such $t$ we have $x=E(t),$ it follows that for any $t,$ $E'(t)=E(t).$
===CHECKS===
x = E(ln(x))
1 = E′(ln x)/x or x = E′(ln x)
any number t can be written t = ln x for some x, and for such t we have x = E(t)
{{< /selfcheck >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 5.6: Integrals Involving Exponential and Logarithmic Functions](https://openstax.org/books/calculus-volume-1/pages/5-6-integrals-involving-exponential-and-logarithmic-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window and drawn in one color, the shaded region with the area primitive; the curve $y=e^x\sqrt{1+e^x},$ which has no primitive, is sampled from its formula, and the leftmost tick of the graph of $\tfrac{3}{x-10}$ is numbered $-10,$ which the source art prints overlapped by the origin’s $0.$ Equation numbers are dropped, and cross-references to numbered examples and figures are reworded to point to them in place; the checkpoints’ hints name the preceding example instead of its number. The checkpoint hint that prints its substitution twice prints it once; the doubled period after $du=6x^2\,dx$ and the doubled comma after $u=1+\cos x$ are removed, and the “marginal price—demand function” takes the en dash the section uses elsewhere. Each checkpoint is an interactive component: the two antiderivative checkpoints whose printed answers omit the constant of integration are keyed with $+C;$ the definite-integral checkpoints ask for the exact value; the bacteria checkpoint asks for the number of bacteria after 3 hours, rounded to the nearest whole number, and does not ask for $Q(t),$ whose printed constant is rounded; and the fly checkpoint adds the rounding to the nearest whole number. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped; the graph in the solution to the normal-distribution exercise is not drawn: the definite integrals and areas ask for the exact value; the right-endpoint estimates add the rounding to 4 decimal places the source’s answers use; the overestimate-or-underestimate exercises ask for the verdict as a choice, without the explanation; the smallest-$N$ exercise asks for the smallest whole number $N;$ the “write an integral … and evaluate” exercise asks for the value of the integral; the “verify by differentiation” step of its set is not asked; the exercise on the antiderivative of $x^x(1+\ln x)$ carries in its own stem the step of the exercise before it, the derivative of $f^g,$ and asks only for the value of the definite integral: the derivative of $f^g$ and the antiderivative of $h$ are not asked; exercises with several asks state their given data once above their items; and the three exercises that ask to show or derive a result are self-checks against the source’s solutions. Not asked: the overestimate-or-underestimate exercise for $y=-2^{-x},$ whose printed exact area is the signed value of the integral; and the exercise whose printed answer is “Answers will vary.” Small slips are corrected: “price–elasticity of demand” is written without its dash, and “Integrating functions … result in” reads “results in”; the $dx$ missing from the differential in the rational-function example and from the first integral in the last example is supplied; and in the answer that derives $\ln\left(\tfrac{1}{x}\right)=-\ln x$ the left side missing from one equation is supplied.</small>
