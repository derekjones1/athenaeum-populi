---
title: Exponential and Logarithmic Functions
description: Exponential functions and the number e, logarithmic functions and their properties, the change-of-base formula, and the hyperbolic functions.
source_section: "1.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify the form of an exponential function.
- Explain the difference between the graphs of $x^b$ and $b^x$.
- Recognize the significance of the number $e$.
- Identify the form of a logarithmic function.
- Explain the relationship between exponential and logarithmic functions.
- Describe how to calculate a logarithm to a different base.
- Identify the hyperbolic functions, their graphs, and basic identities.
{{< /callout >}}

In this section we examine exponential and logarithmic functions. We use the properties of these functions to solve equations involving exponential or logarithmic terms, and we study the meaning and importance of the number $e.$ We also define hyperbolic and inverse hyperbolic functions, which involve combinations of exponential and logarithmic functions. (Note that we present alternative definitions of exponential and logarithmic functions in the chapter Applications of Integration, and prove that the functions have the same properties with either definition.)

## Exponential Functions

Exponential functions arise in many applications. One common example is population growth.

For example, if a population starts with $P_0$ individuals and then grows at an annual rate of $2\%,$ its population after 1 year is

$$P(1)=P_0+0.02P_0=P_0(1+0.02)=P_0(1.02).$$

Its population after 2 years is

$$P(2)=P(1)+0.02P(1)=P(1)(1.02)=P_0(1.02)^2.$$

In general, its population after $t$ years is

$$P(t)=P_0(1.02)^t,$$

which is an exponential function. More generally, any function of the form $f(x)=b^x,$ where $b>0,$ $b\ne1,$ is an exponential function with **base** $b$ and **exponent** *x*. Exponential functions have constant bases and variable exponents. Note that a function of the form $f(x)=x^b$ for some constant $b$ is not an exponential function but a power function.

To see the difference between an exponential function and a power function, we compare the functions $y=x^2$ and $y=2^x.$ In the table below, we see that both $2^x$ and $x^2$ approach infinity as $x\to\infty.$ Eventually, however, $2^x$ becomes larger than $x^2$ and grows more rapidly as $x\to\infty.$ In the opposite direction, as $x\to-\infty,$ $x^2\to\infty,$ whereas $2^x\to0.$ The line $y=0$ is a horizontal asymptote for $y=2^x.$

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $x^2$ | $9$ | $4$ | $1$ | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ |
| $2^x$ | $1/8$ | $1/4$ | $1/2$ | $1$ | $2$ | $4$ | $8$ | $16$ | $32$ | $64$ |

*Values of $x^2$ and $2^x$*

In the graph below, we graph both $y=x^2$ and $y=2^x$ to show how the graphs differ.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = x² and y = 2ˣ for x from −8 to 8 on a y-axis from 0 to 50. The parabola y = x² falls to the origin and rises again, reaching 50 near x = ±7. The curve y = 2ˣ runs just above the x-axis on the left, crosses the parabola three times, near x = −0.8, x = 2, and x = 4, and then rises far more steeply, reaching 50 near x = 5.6.","xMin":-8.5,"xMax":8.5,"yMin":-2,"yMax":52,"xUnit":16,"yUnit":5.2,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":10,"quadratics":[{"a":1,"from":-7.07,"to":7.07,"arrows":false}],"curves":[{"kind":"exp","b":2,"from":-8,"to":5.64,"arrows":false}],"texts":[{"at":[2.99,44],"text":"y = 2ˣ","italic":true},{"at":[6.1,30],"text":"y = x²","italic":true}],"xMarks":[{"at":-7.5},{"at":-2.5},{"at":2.5},{"at":7.5}],"yMarks":[{"at":5},{"at":15},{"at":25},{"at":35},{"at":45}]}
{{< /apfigure >}}

*Both $2^x$ and $x^2$ approach infinity as $x\to\infty,$ but $2^x$ grows more rapidly than $x^2.$ As $x\to-\infty,$ $x^2\to\infty,$ whereas $2^x\to0.$*

## Evaluating Exponential Functions

Recall the properties of exponents: If $x$ is a positive integer, then we define $b^x=b\cdot b\cdots b$ (with $x$ factors of $b$). If $x$ is a negative integer, then $x=-y$ for some positive integer $y,$ and we define $b^x=b^{-y}=1/b^y.$ Also, $b^0$ is defined to be $1.$ If $x$ is a rational number, then $x=p/q,$ where $p$ and $q$ are integers and $b^x=b^{p/q}=\sqrt[q]{b^p}.$ For example, $9^{3/2}=\sqrt{9^3}=27.$ However, how is $b^x$ defined if $x$ is an irrational number? For example, what do we mean by $2^{\sqrt{2}}?$ This is too complex a question for us to answer fully right now; however, we can make an approximation. In the table below, we list some rational numbers approaching $\sqrt{2},$ and the values of $2^x$ for each rational number $x$ are presented as well. We claim that if we choose rational numbers $x$ getting closer and closer to $\sqrt{2},$ the values of $2^x$ get closer and closer to some number $L.$ We define that number $L$ to be $2^{\sqrt{2}}.$

| $x$ | $1.4$ | $1.41$ | $1.414$ | $1.4142$ | $1.41421$ | $1.414213$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $2^x$ | $2.639$ | $2.65737$ | $2.66475$ | $2.665119$ | $2.665138$ | $2.665143$ |

*Values of $2^x$ for a List of Rational Numbers Approximating $\sqrt{2}$*

### Example: Bacterial Growth

Suppose a particular population of bacteria is known to double in size every $4$ hours. If a culture starts with $1000$ bacteria, the number of bacteria after $4$ hours is $n(4)=1000\cdot2.$ The number of bacteria after $8$ hours is $n(8)=n(4)\cdot2=1000\cdot2^2.$ In general, the number of bacteria after $4m$ hours is $n(4m)=1000\cdot2^m.$ Letting $t=4m,$ we see that the number of bacteria after $t$ hours is $n(t)=1000\cdot2^{t/4}.$ Find the number of bacteria after $6$ hours, $10$ hours, and $24$ hours.

**Solution**

The number of bacteria after 6 hours is given by $n(6)=1000\cdot2^{6/4}\approx2{,}828$ bacteria. The number of bacteria after $10$ hours is given by $n(10)=1000\cdot2^{10/4}\approx5{,}657$ bacteria. The number of bacteria after $24$ hours is given by $n(24)=1000\cdot2^6=64{,}000$ bacteria.

{{< fillin
  question="Given the exponential function $f(x)=100\cdot3^{x/2},$ evaluate $f(4).$"
  answer="900"
  answerForm="decimal"
  answerDisplay="$f(4)=900$"
  hint="Substitute $x=4$ into the exponent first: $x/2$ becomes $2.$"
>}}

{{< fillin
  question="Given the exponential function $f(x)=100\cdot3^{x/2},$ evaluate $f(10).$"
  answer="24300"
  answerForm="decimal"
  answerDisplay="$f(10)=24{,}300$"
  hint="Substitute $x=10,$ work out the power of $3,$ and multiply by $100.$"
>}}

Go to [Population Balance](http://www.openstax.org/l/20_exponengrow) for another example of exponential population growth.

## Graphing Exponential Functions

For any base $b>0,$ $b\ne1,$ the exponential function $f(x)=b^x$ is defined for all real numbers $x$ and $b^x>0.$ Therefore, the domain of $f(x)=b^x$ is $(-\infty,\infty)$ and the range is $(0,\infty).$ To graph $b^x,$ we note that for $b>1,$ $b^x$ is increasing on $(-\infty,\infty)$ and $b^x\to\infty$ as $x\to\infty,$ whereas $b^x\to0$ as $x\to-\infty.$ On the other hand, if $0<b<1,$ $f(x)=b^x$ is decreasing on $(-\infty,\infty)$ and $b^x\to0$ as $x\to\infty$ whereas $b^x\to\infty$ as $x\to-\infty$ (see the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of f(x) = 2ˣ, f(x) = 4ˣ, f(x) = (1/2)ˣ, and f(x) = (1/4)ˣ for x from −3 to 3. All four pass through (0, 1). The curves 2ˣ and 4ˣ rise from just above the x-axis on the left, 4ˣ more steeply; the curves (1/2)ˣ and (1/4)ˣ are their mirror images in the y-axis, falling toward the x-axis on the right, (1/4)ˣ more steeply.","xMin":-4.2,"xMax":4.0,"yMin":-0.6,"yMax":4.6,"unit":40,"grid":false,"tickLabels":true,"curves":[{"kind":"exp","b":2,"from":-3,"to":2.15,"arrows":false},{"kind":"exp","b":4,"from":-3,"to":1.08,"arrows":false},{"kind":"exp","b":0.5,"from":-2.15,"to":3,"arrows":false},{"kind":"exp","b":0.25,"from":-1.08,"to":3,"arrows":false}],"texts":[{"at":[2.3,4.2],"text":"f(x) = 2ˣ","italic":true},{"at":[0.6,4.9],"text":"f(x) = 4ˣ","italic":true},{"at":[-3.1,2.22],"text":"f(x) = (1/2)ˣ","italic":true},{"at":[-1.8,4.9],"text":"f(x) = (1/4)ˣ","italic":true}]}
{{< /apfigure >}}

*If $b>1,$ then $b^x$ is increasing on $(-\infty,\infty).$ If $0<b<1,$ then $b^x$ is decreasing on $(-\infty,\infty).$*

Visit this [site](http://www.openstax.org/l/20_inverse) for more exploration of the graphs of exponential functions.

Note that exponential functions satisfy the general laws of exponents. To remind you of these laws, we state them as rules.

{{< callout type="info" >}}
**Rule: Laws of Exponents.** For any constants $a>0,$ $b>0,$ and for all *x* and *y*,

1. $b^x\cdot b^y=b^{x+y}$
2. $\tfrac{b^x}{b^y}=b^{x-y}$
3. $(b^x)^y=b^{xy}$
4. $(ab)^x=a^xb^x$
5. $\tfrac{a^x}{b^x}=\left(\tfrac{a}{b}\right)^x$
{{< /callout >}}

### Example: Using the Laws of Exponents

Use the laws of exponents to simplify each of the following expressions.

a. $\tfrac{(2x^{2/3})^3}{(4x^{-1/3})^2}$

b. $\tfrac{(x^3y^{-1})^2}{(xy^2)^{-2}}$

**Solution**

a. We can simplify as follows:

$$\tfrac{(2x^{2/3})^3}{(4x^{-1/3})^2}=\tfrac{2^3(x^{2/3})^3}{4^2(x^{-1/3})^2}=\tfrac{8x^2}{16x^{-2/3}}=\tfrac{x^2x^{2/3}}{2}=\tfrac{x^{8/3}}{2}.$$

b. We can simplify as follows:

$$\tfrac{(x^3y^{-1})^2}{(xy^2)^{-2}}=\tfrac{(x^3)^2(y^{-1})^2}{x^{-2}(y^2)^{-2}}=\tfrac{x^6y^{-2}}{x^{-2}y^{-4}}=x^6x^2y^{-2}y^4=x^8y^2.$$

{{< fillin
  question="Use the laws of exponents to simplify $(6x^{-3}y^2)/(12x^{-4}y^5).$"
  answer="\frac{x}{2y^{3}}"
  answerForm="single-fraction"
  answerDisplay="$\tfrac{x}{2y^3}$"
  hint="$x^a/x^b=x^{a-b}$"
>}}

## The Number *e*

A special type of exponential function appears frequently in real-world applications. To describe it, consider the following example of exponential growth, which arises from compounding interest in a savings account. Suppose a person invests $P$ dollars in a savings account with an annual interest rate $r,$ compounded annually. The amount of money after 1 year is

$$A(1)=P+rP=P(1+r).$$

The amount of money after $2$ years is

$$A(2)=A(1)+rA(1)=P(1+r)+rP(1+r)=P(1+r)^2.$$

More generally, the amount after $t$ years is

$$A(t)=P(1+r)^t.$$

If the money is compounded 2 times per year, the amount of money after half a year is

$$A\left(\tfrac{1}{2}\right)=P+\left(\tfrac{r}{2}\right)P=P\left(1+\left(\tfrac{r}{2}\right)\right).$$

The amount of money after $1$ year is

$$A(1)=A\left(\tfrac{1}{2}\right)+\left(\tfrac{r}{2}\right)A\left(\tfrac{1}{2}\right)=P\left(1+\tfrac{r}{2}\right)+\tfrac{r}{2}\left(P\left(1+\tfrac{r}{2}\right)\right)=P\left(1+\tfrac{r}{2}\right)^2.$$

After $t$ years, the amount of money in the account is

$$A(t)=P\left(1+\tfrac{r}{2}\right)^{2t}.$$

More generally, if the money is compounded $n$ times per year, the amount of money in the account after $t$ years is given by the function

$$A(t)=P\left(1+\tfrac{r}{n}\right)^{nt}.$$

What happens as $n\to\infty?$ To answer this question, we let $m=n/r$ and write

$$\left(1+\tfrac{r}{n}\right)^{nt}=\left(1+\tfrac{1}{m}\right)^{mrt},$$

and examine the behavior of $(1+1/m)^m$ as $m\to\infty,$ using a table of values (the table below).

| $m$ | $10$ | $100$ | $1000$ | $10{,}000$ | $100{,}000$ | $1{,}000{,}000$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\left(1+\tfrac{1}{m}\right)^m$ | $2.5937$ | $2.7048$ | $2.71692$ | $2.71815$ | $2.718268$ | $2.718280$ |

*Values of $\left(1+\tfrac{1}{m}\right)^m$ as $m\to\infty$*

Looking at this table, it appears that $(1+1/m)^m$ is approaching a number between $2.7$ and $2.8$ as $m\to\infty.$ In fact, $(1+1/m)^m$ does approach some number as $m\to\infty.$ We call this **number $e$**. To six decimal places of accuracy,

$$e\approx2.718282.$$

The letter $e$ was first used to represent this number by the Swiss mathematician Leonhard Euler during the 1720s. Although Euler did not discover the number, he showed many important connections between $e$ and logarithmic functions. We still use the notation $e$ today to honor Euler’s work because it appears in many areas of mathematics and because we can use it in many practical applications.

Returning to our savings account example, we can conclude that if a person puts $P$ dollars in an account at an annual interest rate $r,$ compounded continuously, then $A(t)=Pe^{rt}.$ This function may be familiar. Since functions involving base $e$ arise often in applications, we call the function $f(x)=e^x$ the **natural exponential function**. Not only is this function interesting because of the definition of the number $e,$ but also, as discussed next, its graph has an important property.

Since $e>1,$ we know $e^x$ is increasing on $(-\infty,\infty).$ In the graph below, we show a graph of $f(x)=e^x$ along with a *tangent line* to the graph of $f$ at $x=0.$ We give a precise definition of tangent line in the next chapter; but, informally, we say a tangent line to a graph of $f$ at $x=a$ is a line that passes through the point $(a,f(a))$ and has the same “slope” as $f$ at that point. The function $f(x)=e^x$ is the only exponential function $b^x$ with tangent line at $x=0$ that has a slope of 1. As we see later in the text, having this property makes the natural exponential function the most simple exponential function to use in many instances.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = eˣ for x from −3 to about 1.5, rising from just above the x-axis on the left through (0, 1) and steeply upward. A tangent line touches the curve at (0, 1), and an arrow points from the label “slope = 1” to the line.","xMin":-3.2,"xMax":3.2,"yMin":-0.6,"yMax":4.6,"unit":40,"grid":false,"tickLabels":true,"curves":[{"kind":"exp","from":-3,"to":1.48,"arrows":false}],"segments":[{"from":[-0.9,0.1],"to":[1,2]},{"from":[1.25,1.12],"to":[0.62,1.55],"arrows":"end"}],"texts":[{"at":[1.75,3.9],"text":"f(x) = eˣ","italic":true},{"at":[1.75,1.0],"text":"slope = 1"}]}
{{< /apfigure >}}

*The graph of $f(x)=e^x$ has a tangent line with slope $1$ at $x=0.$*

### Example: Compounding Interest

Suppose \$500 is invested in an account at an annual interest rate of $r=5.5\%,$ compounded continuously.

a. Let $t$ denote the number of years after the initial investment and $A(t)$ denote the amount of money in the account at time $t.$ Find a formula for $A(t).$

b. Find the amount of money in the account after $10$ years and after $20$ years.

**Solution**

a. If $P$ dollars are invested in an account at an annual interest rate $r,$ compounded continuously, then $A(t)=Pe^{rt}.$ Here $P=$ \$500 and $r=0.055.$ Therefore, $A(t)=500e^{0.055t}.$

b. After $10$ years, the amount of money in the account is

$$A(10)=500e^{0.055\cdot10}=500e^{0.55}\approx\$866.63.$$

After $20$ years, the amount of money in the account is

$$A(20)=500e^{0.055\cdot20}=500e^{1.1}\approx\$1{,}502.08.$$

{{< fillin
  question="If \$750 is invested in an account at an annual interest rate of $4\%,$ compounded continuously, find a formula for the amount of money in the account after $t$ years."
  answer="750e^{0.04t}"
  answerForm="exponential-model"
  answerDisplay="$A(t)=750e^{0.04t}$"
  hint="$A(t)=Pe^{rt},$ with the rate written as a decimal."
>}}

{{< fillin
  question="If \$750 is invested in an account at an annual interest rate of $4\%,$ compounded continuously, find the amount of money after $30$ years. Round to the nearest cent."
  answer="2490.09"
  answerForm="decimal"
  answerDisplay="\$2,490.09"
  hint="Evaluate $A(t)=Pe^{rt}$ at $t=30.$"
>}}

## Logarithmic Functions

Using our understanding of exponential functions, we can discuss their inverses, which are the logarithmic functions. These come in handy when we need to consider any phenomenon that varies over a wide range of values, such as pH in chemistry or decibels in sound levels.

The exponential function $f(x)=b^x$ is one-to-one, with domain $(-\infty,\infty)$ and range $(0,\infty).$ Therefore, it has an inverse function, called the *logarithmic function with base* $b.$ For any $b>0,$ $b\ne1,$ the logarithmic function with base *b*, denoted $\log_b,$ has domain $(0,\infty)$ and range $(-\infty,\infty),$ and satisfies

$$\log_b(x)=y\text{ if and only if }b^y=x.$$

For example,

$$\begin{array}{lll}\log_2(8)=3 & \quad\text{since}\quad & 2^3=8,\\[4pt] \log_{10}\left(\tfrac{1}{100}\right)=-2 & \quad\text{since}\quad & 10^{-2}=\tfrac{1}{10^2}=\tfrac{1}{100},\\[4pt] \log_b(1)=0 & \quad\text{since}\quad & b^0=1\text{ for any base }b>0.\end{array}$$

Furthermore, since $y=\log_b(x)$ and $y=b^x$ are inverse functions,

$$\log_b(b^x)=x\text{ and }b^{\log_b(x)}=x.$$

The most commonly used logarithmic function is the function $\log_e.$ Since this function uses natural $e$ as its base, it is called the **natural logarithm**. Here we use the notation $\ln(x)$ or $\ln x$ to mean $\log_e(x).$ For example,

$$\ln(e)=\log_e(e)=1,\ \ln(e^3)=\log_e(e^3)=3,\ \ln(1)=\log_e(1)=0.$$

Since the functions $f(x)=e^x$ and $g(x)=\ln(x)$ are inverses of each other,

$$\ln(e^x)=x\text{ and }e^{\ln x}=x,$$

and their graphs are symmetric about the line $y=x$ (the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of f(x) = eˣ and y = ln(x) with the dashed line y = x. The curve eˣ rises from just above the negative x-axis through (0, 1); the curve ln(x) rises from deep below the x-axis near the y-axis through (1, 0) and levels off slowly. Each curve is the mirror image of the other in the dashed line y = x.","xMin":-3.2,"xMax":3.4,"yMin":-3.6,"yMax":4.2,"unit":36,"grid":false,"tickLabels":true,"curves":[{"kind":"exp","from":-3,"to":1.39,"arrows":false},{"kind":"log","from":0.03,"to":3.1,"arrows":false}],"lines":[{"slope":1,"intercept":0,"dashed":true,"arrows":false,"label":"\\mathit{y} = \\mathit{x}"}],"texts":[{"at":[1.75,3.6],"text":"f(x) = eˣ","italic":true},{"at":[1.5,-1.4],"text":"y = ln(x)","italic":true}]}
{{< /apfigure >}}

*The functions $y=e^x$ and $y=\ln(x)$ are inverses of each other, so their graphs are symmetric about the line $y=x.$*

At this [site](http://www.openstax.org/l/20_logscale) you can see an example of a base-10 logarithmic scale.

In general, for any base $b>0,$ $b\ne1,$ the function $g(x)=\log_b(x)$ is symmetric about the line $y=x$ with the function $f(x)=b^x.$ Using this fact and the graphs of the exponential functions, we graph functions $\log_b$ for several values of $b>1$ (the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = log₂(x), y = ln(x), and y = log₁₀(x) for x from near 0 to 3. All three rise from deep below the x-axis next to the y-axis and cross the x-axis at (1, 0). To the right of 1, log₂(x) is highest, ln(x) is in the middle, and log₁₀(x) is lowest; to the left of 1 the order reverses.","xMin":-1.4,"xMax":5.6,"yMin":-3.4,"yMax":3.4,"unit":36,"grid":false,"tickLabels":true,"curves":[{"kind":"log","b":2,"from":0.105,"to":3,"arrows":false},{"kind":"log","from":0.045,"to":3,"arrows":false},{"kind":"log","b":10,"from":0.0005,"to":3,"arrows":false}],"texts":[{"at":[3.15,1.7],"text":"y = log₂(x)","italic":true},{"at":[3.15,1.15],"text":"y = ln(x)","italic":true},{"at":[3.15,0.55],"text":"y = log₁₀(x)","italic":true}]}
{{< /apfigure >}}

*Graphs of $y=\log_b(x)$ are depicted for $b=2,$ $e,$ $10.$*

Before solving some equations involving exponential and logarithmic functions, let’s review the basic properties of logarithms.

{{< callout type="info" >}}
**Rule: Properties of Logarithms.** If $a,$ $b,$ $c>0,$ $b\ne1,$ and $r$ is any real number, then

$$\begin{array}{lll}1. & \log_b(ac)=\log_b(a)+\log_b(c) & \quad\text{(Product property)}\\[4pt] 2. & \log_b\left(\tfrac{a}{c}\right)=\log_b(a)-\log_b(c) & \quad\text{(Quotient property)}\\[4pt] 3. & \log_b(a^r)=r\log_b(a) & \quad\text{(Power property)}\end{array}$$
{{< /callout >}}

### Example: Solving Equations Involving Exponential Functions

Solve each of the following equations for $x.$

a. $5^x=2$

b. $e^x+6e^{-x}=5$

**Solution**

a. Applying the natural logarithm function to both sides of the equation, we have

$$\ln5^x=\ln2.$$

Using the power property of logarithms,

$$x\ln5=\ln2.$$

Therefore, $x=\ln2/\ln5.$

b. Multiplying both sides of the equation by $e^x,$ we arrive at the equation

$$e^{2x}+6=5e^x.$$

Rewriting this equation as

$$e^{2x}-5e^x+6=0,$$

we can then rewrite it as a quadratic equation in $e^x$:

$$(e^x)^2-5(e^x)+6=0.$$

Now we can solve the quadratic equation. Factoring this equation, we obtain

$$(e^x-3)(e^x-2)=0.$$

Therefore, the solutions satisfy $e^x=3$ and $e^x=2.$ Taking the natural logarithm of both sides gives us the solutions $x=\ln3,$ $\ln2.$

{{< fillin
  question="Solve $e^{2x}/(3+e^{2x})=1/2.$ Enter the exact solution."
  answer="\frac{\ln 3}{2}"
  answerForm="exact-log"
  answerDisplay="$x=\tfrac{\ln 3}{2}$"
  hint="First solve the equation for $e^{2x}.$"
>}}

### Example: Solving Equations Involving Logarithmic Functions

Solve each of the following equations for $x.$

a. $\ln\left(\tfrac{1}{x}\right)=4$

b. $\log_{10}\sqrt{x}+\log_{10}x=2$

c. $\ln(2x)-3\ln(x^2)=0$

**Solution**

a. By the definition of the natural logarithm function,

$$\ln\left(\tfrac{1}{x}\right)=4\text{ if and only if }e^4=\tfrac{1}{x}.$$

Therefore, the solution is $x=1/e^4.$

b. Using the product and power properties of logarithmic functions, rewrite the left-hand side of the equation as

$$\log_{10}\sqrt{x}+\log_{10}x=\log_{10}x\sqrt{x}=\log_{10}x^{3/2}=\tfrac{3}{2}\log_{10}x.$$

Therefore, the equation can be rewritten as

$$\tfrac{3}{2}\log_{10}x=2\text{ or }\log_{10}x=\tfrac{4}{3}.$$

The solution is $x=10^{4/3}=10\sqrt[3]{10}.$

c. Using the power property of logarithmic functions, we can rewrite the equation as $\ln(2x)-\ln(x^6)=0.$

Using the quotient property, this becomes

$$\ln\left(\tfrac{2}{x^5}\right)=0.$$

Therefore, $2/x^5=1,$ which implies $x=\sqrt[5]{2}.$ We should then check for any extraneous solutions.

{{< fillin
  question="Solve $\ln(x^3)-4\ln(x)=1.$ Enter the exact solution."
  answer="\frac{1}{e}"
  answerForm="exact"
  answerDisplay="$x=\tfrac{1}{e}$"
  hint="First use the power property, then combine the like terms."
>}}

When evaluating a logarithmic function with a calculator, you may have noticed that the only options are $\log_{10}$ or log, called the *common logarithm*, or ln, which is the natural logarithm. However, exponential functions and logarithm functions can be expressed in terms of any desired base $b.$ If you need to use a calculator to evaluate an expression with a different base, you can apply the change-of-base formulas first. Using this change of base, we typically write a given exponential or logarithmic function in terms of the natural exponential and natural logarithmic functions.

{{< callout type="info" >}}
**Rule: Change-of-Base Formulas.** Let $a>0,$ $b>0,$ and $a\ne1,$ $b\ne1.$

1. $a^x=b^{x\log_b a}$ for any real number $x.$

   If $b=e,$ this equation reduces to $a^x=e^{x\log_e a}=e^{x\ln a}.$
2. $\log_a x=\tfrac{\log_b x}{\log_b a}$ for any real number $x>0.$

   If $b=e,$ this equation reduces to $\log_a x=\tfrac{\ln x}{\ln a}.$
{{< /callout >}}

**Proof**

For the first change-of-base formula, we begin by making use of the power property of logarithmic functions. We know that for any base $b>0,$ $b\ne1,$ $\log_b(a^x)=x\log_b a.$ Therefore,

$$b^{\log_b(a^x)}=b^{x\log_b a}.$$

In addition, we know that $b^x$ and $\log_b(x)$ are inverse functions. Therefore,

$$b^{\log_b(a^x)}=a^x.$$

Combining these last two equalities, we conclude that $a^x=b^{x\log_b a}.$

To prove the second property, we show that

$$(\log_b a)\cdot(\log_a x)=\log_b x.$$

Let $u=\log_b a,$ $v=\log_a x,$ and $w=\log_b x.$ We will show that $u\cdot v=w.$ By the definition of logarithmic functions, we know that $b^u=a,$ $a^v=x,$ and $b^w=x.$ From the previous equations, we see that

$$b^{uv}=(b^u)^v=a^v=x=b^w.$$

Therefore, $b^{uv}=b^w.$ Since exponential functions are one-to-one, we can conclude that $u\cdot v=w.$

□

### Example: Changing Bases

Use a calculating utility to evaluate $\log_3 7$ with the change-of-base formula presented earlier.

**Solution**

Use the second equation with $a=3$ and $b=e$:

$$\log_3 7=\tfrac{\ln7}{\ln3}\approx1.77124.$$

*Source note:* the source prints “$a=3$ and $e=3$” for the values used; the second change-of-base formula is applied with $a=3$ and $b=e,$ as the line above shows.

{{< fillin
  question="Use the change-of-base formula and a calculating utility to evaluate $\log_4 6.$ Round to five decimal places."
  answer="1.29248"
  answerForm="decimal"
  hint="Use the change of base to rewrite this expression in terms of expressions involving the natural logarithm function."
>}}

### Example: Chapter Opener: The Richter Scale for Earthquakes

In 1935, Charles Richter developed a scale (now known as the *Richter scale*) to measure the magnitude of an earthquake. The scale is a base-10 logarithmic scale, and it can be described as follows: Consider one earthquake with magnitude $R_1$ on the Richter scale and a second earthquake with magnitude $R_2$ on the Richter scale. Suppose $R_1>R_2,$ which means the earthquake of magnitude $R_1$ is stronger, but how much stronger is it than the other earthquake? A way of measuring the intensity of an earthquake is by using a seismograph to measure the amplitude of the earthquake waves. If $A_1$ is the amplitude measured for the first earthquake and $A_2$ is the amplitude measured for the second earthquake, then the amplitudes and magnitudes of the two earthquakes satisfy the following equation:

$$R_1-R_2=\log_{10}\left(\tfrac{A_1}{A_2}\right).$$

Consider an earthquake that measures 8 on the Richter scale and an earthquake that measures 7 on the Richter scale. Then,

$$8-7=\log_{10}\left(\tfrac{A_1}{A_2}\right).$$

Therefore,

$$\log_{10}\left(\tfrac{A_1}{A_2}\right)=1,$$

which implies $A_1/A_2=10$ or $A_1=10A_2.$ Since $A_1$ is 10 times the size of $A_2,$ we say that the first earthquake is 10 times as intense as the second earthquake. On the other hand, if one earthquake measures 8 on the Richter scale and another measures 6, then the relative intensity of the two earthquakes satisfies the equation

$$\log_{10}\left(\tfrac{A_1}{A_2}\right)=8-6=2.$$

Therefore, $A_1=100A_2.$ That is, the first earthquake is 100 times more intense than the second earthquake.

How can we use logarithmic functions to compare the relative severity of the magnitude 9 earthquake in Japan in 2011 with the magnitude 7.0 earthquake in Haiti in 2010?

**Solution**

To compare the Japan and Haiti earthquakes, we can use an equation presented earlier:

$$9-7.0=\log_{10}\left(\tfrac{A_1}{A_2}\right).$$

Therefore, $A_1/A_2=10^2=100,$ and we conclude that the earthquake in Japan was $100$ times more intense than the earthquake in Haiti.

*Source note:* the source gives the Haiti earthquake a magnitude of 7.3. The U.S. Geological Survey lists it at 7.0, and the comparison is worked with that value here.

{{< fillin
  question="Compare the relative severity of a magnitude $8.4$ earthquake with a magnitude $7.4$ earthquake. Enter how many times as severe the stronger earthquake is."
  answer="10"
  answerForm="decimal"
  answerDisplay="The magnitude $8.4$ earthquake is roughly $10$ times as severe as the magnitude $7.4$ earthquake."
  hint="$R_1-R_2=\log_{10}(A_1/A_2).$"
>}}

## Hyperbolic Functions

The hyperbolic functions are defined in terms of certain combinations of $e^x$ and $e^{-x}.$ These functions arise naturally in various engineering and physics applications, including the study of water waves and vibrations of elastic membranes. Another common use for a hyperbolic function is the representation of a hanging chain or cable, also known as a catenary (the photograph described below). If we introduce a coordinate system so that the low point of the chain lies along the $y$-axis, we can describe the height of the chain in terms of a hyperbolic function. First, we define the **hyperbolic functions**.

*The shape of a strand of silk in a spider’s web can be described in terms of a hyperbolic function. The same shape applies to a chain or cable hanging from two supports with only its own weight. (The source shows a photograph of a spider web collecting dew drops here.)*

{{< callout type="info" >}}
**Definition.**

**Hyperbolic cosine**

$$\cosh x=\tfrac{e^x+e^{-x}}{2}$$

**Hyperbolic sine**

$$\sinh x=\tfrac{e^x-e^{-x}}{2}$$

**Hyperbolic tangent**

$$\tanh x=\tfrac{\sinh x}{\cosh x}=\tfrac{e^x-e^{-x}}{e^x+e^{-x}}$$

**Hyperbolic cosecant**

$$\operatorname{csch}x=\tfrac{1}{\sinh x}=\tfrac{2}{e^x-e^{-x}}$$

**Hyperbolic secant**

$$\operatorname{sech}x=\tfrac{1}{\cosh x}=\tfrac{2}{e^x+e^{-x}}$$

**Hyperbolic cotangent**

$$\coth x=\tfrac{\cosh x}{\sinh x}=\tfrac{e^x+e^{-x}}{e^x-e^{-x}}$$
{{< /callout >}}

The name *cosh* rhymes with “gosh,” whereas the name *sinh* is pronounced “cinch.” *Tanh*, *sech*, *csch*, and *coth* are pronounced “tanch,” “seech,” “coseech,” and “cotanch,” respectively.

Using the definition of $\cosh(x)$ and principles of physics, it can be shown that the height of a hanging chain, such as the one in the photograph described above, can be described by the function $h(x)=a\cosh(x/a)+c$ for certain constants $a$ and $c.$

But why are these functions called *hyperbolic functions*? To answer this question, consider the quantity $\cosh^2t-\sinh^2t.$ Using the definition of $\cosh$ and $\sinh,$ we see that

$$\cosh^2t-\sinh^2t=\tfrac{e^{2t}+2+e^{-2t}}{4}-\tfrac{e^{2t}-2+e^{-2t}}{4}=1.$$

This identity is the analog of the trigonometric identity $\cos^2t+\sin^2t=1.$ Here, given a value $t,$ the point $(x,y)=(\cosh t,\sinh t)$ lies on the unit hyperbola $x^2-y^2=1$ (the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The right branch of the unit hyperbola x² − y² = 1, opening to the right from its vertex (1, 0), with the point (cosh(1), sinh(1)), about (1.54, 1.18), marked on its upper half.","xMin":-1.4,"xMax":3.4,"yMin":-3.3,"yMax":3.3,"unit":34,"grid":false,"tickLabels":true,"polylines":[{"through":[[2.9364,-2.7609],[2.8576,-2.6769],[2.7811,-2.5951],[2.707,-2.5156],[2.6352,-2.4381],[2.5656,-2.3627],[2.4982,-2.2893],[2.4328,-2.2178],[2.3695,-2.1482],[2.3082,-2.0803],[2.2488,-2.0143],[2.1914,-1.9499],[2.1357,-1.8872],[2.0819,-1.826],[2.0298,-1.7664],[1.9794,-1.7083],[1.9307,-1.6516],[1.8836,-1.5963],[1.8381,-1.5423],[1.7942,-1.4896],[1.7517,-1.4382],[1.7107,-1.388],[1.6712,-1.339],[1.6331,-1.2911],[1.5963,-1.2443],[1.5609,-1.1985],[1.5268,-1.1537],[1.494,-1.1099],[1.4624,-1.0671],[1.4321,-1.0251],[1.4029,-0.984],[1.375,-0.9437],[1.3482,-0.9042],[1.3225,-0.8655],[1.298,-0.8275],[1.2745,-0.7902],[1.2521,-0.7536],[1.2308,-0.7176],[1.2105,-0.6822],[1.1912,-0.6473],[1.173,-0.6131],[1.1557,-0.5793],[1.1394,-0.546],[1.124,-0.5132],[1.1096,-0.4808],[1.0961,-0.4488],[1.0836,-0.4172],[1.0719,-0.386],[1.0612,-0.3551],[1.0513,-0.3244],[1.0423,-0.2941],[1.0343,-0.264],[1.027,-0.2341],[1.0207,-0.2044],[1.0152,-0.1749],[1.0105,-0.1455],[1.0067,-0.1163],[1.0038,-0.0871],[1.0017,-0.058],[1.0004,-0.029],[1.0,0.0],[1.0004,0.029],[1.0017,0.058],[1.0038,0.0871],[1.0067,0.1163],[1.0105,0.1455],[1.0152,0.1749],[1.0207,0.2044],[1.027,0.2341],[1.0343,0.264],[1.0423,0.2941],[1.0513,0.3244],[1.0612,0.3551],[1.0719,0.386],[1.0836,0.4172],[1.0961,0.4488],[1.1096,0.4808],[1.124,0.5132],[1.1394,0.546],[1.1557,0.5793],[1.173,0.6131],[1.1912,0.6473],[1.2105,0.6822],[1.2308,0.7176],[1.2521,0.7536],[1.2745,0.7902],[1.298,0.8275],[1.3225,0.8655],[1.3482,0.9042],[1.375,0.9437],[1.4029,0.984],[1.4321,1.0251],[1.4624,1.0671],[1.494,1.1099],[1.5268,1.1537],[1.5609,1.1985],[1.5963,1.2443],[1.6331,1.2911],[1.6712,1.339],[1.7107,1.388],[1.7517,1.4382],[1.7942,1.4896],[1.8381,1.5423],[1.8836,1.5963],[1.9307,1.6516],[1.9794,1.7083],[2.0298,1.7664],[2.0819,1.826],[2.1357,1.8872],[2.1914,1.9499],[2.2488,2.0143],[2.3082,2.0803],[2.3695,2.1482],[2.4328,2.2178],[2.4982,2.2893],[2.5656,2.3627],[2.6352,2.4381],[2.707,2.5156],[2.7811,2.5951],[2.8576,2.6769],[2.9364,2.7609]]}],"points":[{"at":[1.5431,1.1752],"label":"(cosh(1), sinh(1))","labelSide":"e"}],"texts":[{"at":[2.9,3.05],"text":"x² − y² = 1","italic":true}]}
{{< /apfigure >}}

*The unit hyperbola $\cosh^2t-\sinh^2t=1.$*

## Graphs of Hyperbolic Functions

To graph $\cosh x$ and $\sinh x,$ we make use of the fact that both functions approach $(1/2)e^x$ as $x\to\infty,$ since $e^{-x}\to0$ as $x\to\infty.$ As $x\to-\infty,$ $\cosh x$ approaches $(1/2)e^{-x},$ whereas $\sinh x$ approaches $-(1/2)e^{-x}.$ Therefore, using the graphs of $(1/2)e^x,$ $(1/2)e^{-x},$ and $-(1/2)e^{-x}$ as guides, we graph $\cosh x$ and $\sinh x.$ To graph $\tanh x,$ we use the fact that $\tanh(0)=0,$ $-1<\tanh(x)<1$ for all $x,$ $\tanh x\to1$ as $x\to\infty,$ and $\tanh x\to-1$ as $x\to-\infty.$ The graphs of the other three hyperbolic functions can be sketched using the graphs of $\cosh x,$ $\sinh x,$ and $\tanh x$ (the six graphs below).

{{< apfigure kind="graph" >}}
{"xMin":-4.8,"xMax":4.8,"yMin":-4,"yMax":4,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"The graph of y = cosh(x): a U-shaped curve with its lowest point at (0, 1), rising steeply on both sides. It stays above the two dashed guide curves y = (1/2)e⁻ˣ, falling from the upper left toward the x-axis, and y = (1/2)eˣ, rising from the x-axis to the upper right; the guides cross at (0, 1/2).","caption":"\\mathit{y} = cosh(\\mathit{x})","polylines":[{"through":[[-2.05,3.9483],[-2.025,3.8541],[-2.0,3.7622],[-1.975,3.6727],[-1.95,3.5855],[-1.925,3.5005],[-1.9,3.4177],[-1.875,3.3371],[-1.85,3.2585],[-1.825,3.182],[-1.8,3.1075],[-1.775,3.0349],[-1.75,2.9642],[-1.725,2.8953],[-1.7,2.8283],[-1.675,2.7631],[-1.65,2.6995],[-1.625,2.6377],[-1.6,2.5775],[-1.575,2.5189],[-1.55,2.4619],[-1.525,2.4064],[-1.5,2.3524],[-1.475,2.2999],[-1.45,2.2488],[-1.425,2.1992],[-1.4,2.1509],[-1.375,2.104],[-1.35,2.0583],[-1.325,2.014],[-1.3,1.9709],[-1.275,1.9291],[-1.25,1.8884],[-1.225,1.849],[-1.2,1.8107],[-1.175,1.7735],[-1.15,1.7374],[-1.125,1.7024],[-1.1,1.6685],[-1.075,1.6356],[-1.05,1.6038],[-1.025,1.5729],[-1.0,1.5431],[-0.975,1.5142],[-0.95,1.4862],[-0.925,1.4592],[-0.9,1.4331],[-0.875,1.4079],[-0.85,1.3835],[-0.825,1.3601],[-0.8,1.3374],[-0.775,1.3156],[-0.75,1.2947],[-0.725,1.2745],[-0.7,1.2552],[-0.675,1.2366],[-0.65,1.2188],[-0.625,1.2018],[-0.6,1.1855],[-0.575,1.1699],[-0.55,1.1551],[-0.525,1.141],[-0.5,1.1276],[-0.475,1.1149],[-0.45,1.103],[-0.425,1.0917],[-0.4,1.0811],[-0.375,1.0711],[-0.35,1.0619],[-0.325,1.0533],[-0.3,1.0453],[-0.275,1.0381],[-0.25,1.0314],[-0.225,1.0254],[-0.2,1.0201],[-0.175,1.0154],[-0.15,1.0113],[-0.125,1.0078],[-0.1,1.005],[-0.075,1.0028],[-0.05,1.0013],[-0.025,1.0003],[0.0,1.0],[0.025,1.0003],[0.05,1.0013],[0.075,1.0028],[0.1,1.005],[0.125,1.0078],[0.15,1.0113],[0.175,1.0154],[0.2,1.0201],[0.225,1.0254],[0.25,1.0314],[0.275,1.0381],[0.3,1.0453],[0.325,1.0533],[0.35,1.0619],[0.375,1.0711],[0.4,1.0811],[0.425,1.0917],[0.45,1.103],[0.475,1.1149],[0.5,1.1276],[0.525,1.141],[0.55,1.1551],[0.575,1.1699],[0.6,1.1855],[0.625,1.2018],[0.65,1.2188],[0.675,1.2366],[0.7,1.2552],[0.725,1.2745],[0.75,1.2947],[0.775,1.3156],[0.8,1.3374],[0.825,1.3601],[0.85,1.3835],[0.875,1.4079],[0.9,1.4331],[0.925,1.4592],[0.95,1.4862],[0.975,1.5142],[1.0,1.5431],[1.025,1.5729],[1.05,1.6038],[1.075,1.6356],[1.1,1.6685],[1.125,1.7024],[1.15,1.7374],[1.175,1.7735],[1.2,1.8107],[1.225,1.849],[1.25,1.8884],[1.275,1.9291],[1.3,1.9709],[1.325,2.014],[1.35,2.0583],[1.375,2.104],[1.4,2.1509],[1.425,2.1992],[1.45,2.2488],[1.475,2.2999],[1.5,2.3524],[1.525,2.4064],[1.55,2.4619],[1.575,2.5189],[1.6,2.5775],[1.625,2.6377],[1.65,2.6995],[1.675,2.7631],[1.7,2.8283],[1.725,2.8953],[1.75,2.9642],[1.775,3.0349],[1.8,3.1075],[1.825,3.182],[1.85,3.2585],[1.875,3.3371],[1.9,3.4177],[1.925,3.5005],[1.95,3.5855],[1.975,3.6727],[2.0,3.7622],[2.025,3.8541],[2.05,3.9483]]}],"curves":[{"kind":"exp","a":0.5,"from":-3,"to":3,"arrows":false,"dashed":true},{"kind":"exp","a":0.5,"b":0.367879441,"from":-3,"to":3,"arrows":false,"dashed":true}],"texts":[{"at":[3.4,1.35],"text":"y = (1/2)eˣ","italic":true},{"at":[-4.3,1.35],"text":"y = (1/2)e⁻ˣ","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-4.8,"xMax":4.8,"yMin":-4,"yMax":4,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"The graph of y = sinh(x): a curve rising from the lower left through the origin to the upper right. It runs between the two dashed guide curves y = (1/2)eˣ, rising from just above the x-axis on the left, and y = −(1/2)e⁻ˣ, rising from far below on the left toward the x-axis on the right.","caption":"\\mathit{y} = sinh(\\mathit{x})","polylines":[{"through":[[-2.075,-3.9195],[-2.05,-3.8196],[-2.025,-3.7221],[-2.0,-3.6269],[-1.975,-3.5339],[-1.95,-3.4432],[-1.925,-3.3546],[-1.9,-3.2682],[-1.875,-3.1837],[-1.85,-3.1013],[-1.825,-3.0208],[-1.8,-2.9422],[-1.775,-2.8654],[-1.75,-2.7904],[-1.725,-2.7172],[-1.7,-2.6456],[-1.675,-2.5757],[-1.65,-2.5075],[-1.625,-2.4408],[-1.6,-2.3756],[-1.575,-2.3119],[-1.55,-2.2496],[-1.525,-2.1888],[-1.5,-2.1293],[-1.475,-2.0711],[-1.45,-2.0143],[-1.425,-1.9587],[-1.4,-1.9043],[-1.375,-1.8511],[-1.35,-1.7991],[-1.325,-1.7482],[-1.3,-1.6984],[-1.275,-1.6496],[-1.25,-1.6019],[-1.225,-1.5552],[-1.2,-1.5095],[-1.175,-1.4647],[-1.15,-1.4208],[-1.125,-1.3778],[-1.1,-1.3356],[-1.075,-1.2943],[-1.05,-1.2539],[-1.025,-1.2141],[-1.0,-1.1752],[-0.975,-1.137],[-0.95,-1.0995],[-0.925,-1.0627],[-0.9,-1.0265],[-0.875,-0.991],[-0.85,-0.9561],[-0.825,-0.9218],[-0.8,-0.8881],[-0.775,-0.8549],[-0.75,-0.8223],[-0.725,-0.7902],[-0.7,-0.7586],[-0.675,-0.7274],[-0.65,-0.6967],[-0.625,-0.6665],[-0.6,-0.6367],[-0.575,-0.6072],[-0.55,-0.5782],[-0.525,-0.5495],[-0.5,-0.5211],[-0.475,-0.4931],[-0.45,-0.4653],[-0.425,-0.4379],[-0.4,-0.4108],[-0.375,-0.3839],[-0.35,-0.3572],[-0.325,-0.3308],[-0.3,-0.3045],[-0.275,-0.2785],[-0.25,-0.2526],[-0.225,-0.2269],[-0.2,-0.2013],[-0.175,-0.1759],[-0.15,-0.1506],[-0.125,-0.1253],[-0.1,-0.1002],[-0.075,-0.0751],[-0.05,-0.05],[-0.025,-0.025],[0.0,0.0],[0.025,0.025],[0.05,0.05],[0.075,0.0751],[0.1,0.1002],[0.125,0.1253],[0.15,0.1506],[0.175,0.1759],[0.2,0.2013],[0.225,0.2269],[0.25,0.2526],[0.275,0.2785],[0.3,0.3045],[0.325,0.3308],[0.35,0.3572],[0.375,0.3839],[0.4,0.4108],[0.425,0.4379],[0.45,0.4653],[0.475,0.4931],[0.5,0.5211],[0.525,0.5495],[0.55,0.5782],[0.575,0.6072],[0.6,0.6367],[0.625,0.6665],[0.65,0.6967],[0.675,0.7274],[0.7,0.7586],[0.725,0.7902],[0.75,0.8223],[0.775,0.8549],[0.8,0.8881],[0.825,0.9218],[0.85,0.9561],[0.875,0.991],[0.9,1.0265],[0.925,1.0627],[0.95,1.0995],[0.975,1.137],[1.0,1.1752],[1.025,1.2141],[1.05,1.2539],[1.075,1.2943],[1.1,1.3356],[1.125,1.3778],[1.15,1.4208],[1.175,1.4647],[1.2,1.5095],[1.225,1.5552],[1.25,1.6019],[1.275,1.6496],[1.3,1.6984],[1.325,1.7482],[1.35,1.7991],[1.375,1.8511],[1.4,1.9043],[1.425,1.9587],[1.45,2.0143],[1.475,2.0711],[1.5,2.1293],[1.525,2.1888],[1.55,2.2496],[1.575,2.3119],[1.6,2.3756],[1.625,2.4408],[1.65,2.5075],[1.675,2.5757],[1.7,2.6456],[1.725,2.7172],[1.75,2.7904],[1.775,2.8654],[1.8,2.9422],[1.825,3.0208],[1.85,3.1013],[1.875,3.1837],[1.9,3.2682],[1.925,3.3546],[1.95,3.4432],[1.975,3.5339],[2.0,3.6269],[2.025,3.7221],[2.05,3.8196],[2.075,3.9195]]}],"curves":[{"kind":"exp","a":0.5,"from":-3,"to":3,"arrows":false,"dashed":true},{"kind":"exp","a":-0.5,"b":0.367879441,"from":-3,"to":3,"arrows":false,"dashed":true}],"texts":[{"at":[-3.3,1.0],"text":"y = (1/2)eˣ","italic":true},{"at":[1.5,-2.2],"text":"y = −(1/2)e⁻ˣ","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-3,"xMax":3,"yMin":-4,"yMax":4,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"The graph of y = sech(x): a hump with its highest point at (0, 1), falling on both sides toward the x-axis without reaching it.","caption":"\\mathit{y} = sech(\\mathit{x})","polylines":[{"through":[[-3.0,0.0993],[-2.975,0.1018],[-2.95,0.1044],[-2.925,0.107],[-2.9,0.1097],[-2.875,0.1125],[-2.85,0.1153],[-2.825,0.1182],[-2.8,0.1212],[-2.775,0.1242],[-2.75,0.1273],[-2.725,0.1305],[-2.7,0.1338],[-2.675,0.1372],[-2.65,0.1406],[-2.625,0.1441],[-2.6,0.1477],[-2.575,0.1514],[-2.55,0.1552],[-2.525,0.1591],[-2.5,0.1631],[-2.475,0.1671],[-2.45,0.1713],[-2.425,0.1756],[-2.4,0.18],[-2.375,0.1844],[-2.35,0.189],[-2.325,0.1937],[-2.3,0.1985],[-2.275,0.2034],[-2.25,0.2085],[-2.225,0.2136],[-2.2,0.2189],[-2.175,0.2243],[-2.15,0.2298],[-2.125,0.2355],[-2.1,0.2413],[-2.075,0.2472],[-2.05,0.2533],[-2.025,0.2595],[-2.0,0.2658],[-1.975,0.2723],[-1.95,0.2789],[-1.925,0.2857],[-1.9,0.2926],[-1.875,0.2997],[-1.85,0.3069],[-1.825,0.3143],[-1.8,0.3218],[-1.775,0.3295],[-1.75,0.3374],[-1.725,0.3454],[-1.7,0.3536],[-1.675,0.3619],[-1.65,0.3704],[-1.625,0.3791],[-1.6,0.388],[-1.575,0.397],[-1.55,0.4062],[-1.525,0.4156],[-1.5,0.4251],[-1.475,0.4348],[-1.45,0.4447],[-1.425,0.4547],[-1.4,0.4649],[-1.375,0.4753],[-1.35,0.4858],[-1.325,0.4965],[-1.3,0.5074],[-1.275,0.5184],[-1.25,0.5295],[-1.225,0.5408],[-1.2,0.5523],[-1.175,0.5639],[-1.15,0.5756],[-1.125,0.5874],[-1.1,0.5993],[-1.075,0.6114],[-1.05,0.6235],[-1.025,0.6357],[-1.0,0.6481],[-0.975,0.6604],[-0.95,0.6728],[-0.925,0.6853],[-0.9,0.6978],[-0.875,0.7103],[-0.85,0.7228],[-0.825,0.7353],[-0.8,0.7477],[-0.775,0.7601],[-0.75,0.7724],[-0.725,0.7846],[-0.7,0.7967],[-0.675,0.8087],[-0.65,0.8205],[-0.625,0.8321],[-0.6,0.8436],[-0.575,0.8548],[-0.55,0.8657],[-0.525,0.8764],[-0.5,0.8868],[-0.475,0.8969],[-0.45,0.9066],[-0.425,0.916],[-0.4,0.925],[-0.375,0.9336],[-0.35,0.9417],[-0.325,0.9494],[-0.3,0.9566],[-0.275,0.9633],[-0.25,0.9695],[-0.225,0.9752],[-0.2,0.9803],[-0.175,0.9849],[-0.15,0.9889],[-0.125,0.9922],[-0.1,0.995],[-0.075,0.9972],[-0.05,0.9988],[-0.025,0.9997],[0.0,1.0],[0.025,0.9997],[0.05,0.9988],[0.075,0.9972],[0.1,0.995],[0.125,0.9922],[0.15,0.9889],[0.175,0.9849],[0.2,0.9803],[0.225,0.9752],[0.25,0.9695],[0.275,0.9633],[0.3,0.9566],[0.325,0.9494],[0.35,0.9417],[0.375,0.9336],[0.4,0.925],[0.425,0.916],[0.45,0.9066],[0.475,0.8969],[0.5,0.8868],[0.525,0.8764],[0.55,0.8657],[0.575,0.8548],[0.6,0.8436],[0.625,0.8321],[0.65,0.8205],[0.675,0.8087],[0.7,0.7967],[0.725,0.7846],[0.75,0.7724],[0.775,0.7601],[0.8,0.7477],[0.825,0.7353],[0.85,0.7228],[0.875,0.7103],[0.9,0.6978],[0.925,0.6853],[0.95,0.6728],[0.975,0.6604],[1.0,0.6481],[1.025,0.6357],[1.05,0.6235],[1.075,0.6114],[1.1,0.5993],[1.125,0.5874],[1.15,0.5756],[1.175,0.5639],[1.2,0.5523],[1.225,0.5408],[1.25,0.5295],[1.275,0.5184],[1.3,0.5074],[1.325,0.4965],[1.35,0.4858],[1.375,0.4753],[1.4,0.4649],[1.425,0.4547],[1.45,0.4447],[1.475,0.4348],[1.5,0.4251],[1.525,0.4156],[1.55,0.4062],[1.575,0.397],[1.6,0.388],[1.625,0.3791],[1.65,0.3704],[1.675,0.3619],[1.7,0.3536],[1.725,0.3454],[1.75,0.3374],[1.775,0.3295],[1.8,0.3218],[1.825,0.3143],[1.85,0.3069],[1.875,0.2997],[1.9,0.2926],[1.925,0.2857],[1.95,0.2789],[1.975,0.2723],[2.0,0.2658],[2.025,0.2595],[2.05,0.2533],[2.075,0.2472],[2.1,0.2413],[2.125,0.2355],[2.15,0.2298],[2.175,0.2243],[2.2,0.2189],[2.225,0.2136],[2.25,0.2085],[2.275,0.2034],[2.3,0.1985],[2.325,0.1937],[2.35,0.189],[2.375,0.1844],[2.4,0.18],[2.425,0.1756],[2.45,0.1713],[2.475,0.1671],[2.5,0.1631],[2.525,0.1591],[2.55,0.1552],[2.575,0.1514],[2.6,0.1477],[2.625,0.1441],[2.65,0.1406],[2.675,0.1372],[2.7,0.1338],[2.725,0.1305],[2.75,0.1273],[2.775,0.1242],[2.8,0.1212],[2.825,0.1182],[2.85,0.1153],[2.875,0.1125],[2.9,0.1097],[2.925,0.107],[2.95,0.1044],[2.975,0.1018],[3.0,0.0993]]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-3,"xMax":3,"yMin":-4,"yMax":4,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"The graph of y = csch(x) in two branches. For x > 0 the curve falls from high up next to the y-axis toward the x-axis; for x < 0 it falls from just below the x-axis down along the y-axis. It never touches either axis.","caption":"\\mathit{y} = csch(\\mathit{x})","polylines":[{"through":[[0.2492,3.9716],[0.2642,3.7421],[0.2791,3.5368],[0.2941,3.3523],[0.309,3.1853],[0.324,3.0336],[0.3389,2.895],[0.3539,2.7679],[0.3688,2.651],[0.3838,2.543],[0.3987,2.4429],[0.4137,2.3499],[0.4286,2.2632],[0.4436,2.1823],[0.4585,2.1064],[0.4735,2.0353],[0.4884,1.9683],[0.5033,1.9052],[0.5183,1.8456],[0.5333,1.7893],[0.5482,1.7359],[0.5632,1.6852],[0.5781,1.6371],[0.5931,1.5913],[0.608,1.5476],[0.623,1.506],[0.6379,1.4662],[0.6529,1.4281],[0.6678,1.3917],[0.6828,1.3568],[0.6977,1.3233],[0.7127,1.2911],[0.7276,1.2602],[0.7426,1.2305],[0.7575,1.2019],[0.7725,1.1743],[0.7874,1.1477],[0.8024,1.122],[0.8173,1.0972],[0.8323,1.0733],[0.8472,1.0501],[0.8622,1.0278],[0.8771,1.0061],[0.8921,0.9851],[0.907,0.9647],[0.922,0.945],[0.9369,0.9258],[0.9519,0.9072],[0.9668,0.8892],[0.9818,0.8717],[0.9967,0.8546],[1.0117,0.838],[1.0266,0.8219],[1.0415,0.8062],[1.0565,0.7909],[1.0715,0.7761],[1.0864,0.7616],[1.1014,0.7474],[1.1163,0.7337],[1.1313,0.7202],[1.1462,0.7071],[1.1612,0.6943],[1.1761,0.6818],[1.191,0.6697],[1.206,0.6577],[1.221,0.6461],[1.2359,0.6347],[1.2509,0.6236],[1.2658,0.6128],[1.2808,0.6021],[1.2957,0.5917],[1.3107,0.5816],[1.3256,0.5716],[1.3406,0.5619],[1.3555,0.5524],[1.3705,0.543],[1.3854,0.5339],[1.4003,0.5249],[1.4153,0.5161],[1.4303,0.5076],[1.4452,0.4991],[1.4602,0.4909],[1.4751,0.4828],[1.4901,0.4748],[1.505,0.4671],[1.52,0.4594],[1.5349,0.4519],[1.5499,0.4446],[1.5648,0.4374],[1.5798,0.4303],[1.5947,0.4234],[1.6097,0.4166],[1.6246,0.4099],[1.6396,0.4033],[1.6545,0.3969],[1.6695,0.3906],[1.6844,0.3843],[1.6994,0.3782],[1.7143,0.3723],[1.7293,0.3664],[1.7442,0.3606],[1.7592,0.3549],[1.7741,0.3493],[1.7891,0.3438],[1.804,0.3385],[1.819,0.3332],[1.8339,0.328],[1.8489,0.3228],[1.8638,0.3178],[1.8787,0.3129],[1.8937,0.308],[1.9087,0.3032],[1.9236,0.2985],[1.9386,0.2939],[1.9535,0.2894],[1.9685,0.2849],[1.9834,0.2805],[1.9984,0.2762],[2.0133,0.2719],[2.0282,0.2678],[2.0432,0.2637],[2.0581,0.2596],[2.0731,0.2556],[2.088,0.2517],[2.103,0.2479],[2.1179,0.2441],[2.1329,0.2404],[2.1479,0.2367],[2.1628,0.2331],[2.1777,0.2295],[2.1927,0.226],[2.2077,0.2226],[2.2226,0.2192],[2.2376,0.2159],[2.2525,0.2126],[2.2674,0.2094],[2.2824,0.2062],[2.2973,0.2031],[2.3123,0.2],[2.3272,0.197],[2.3422,0.194],[2.3571,0.1911],[2.3721,0.1882],[2.387,0.1854],[2.402,0.1826],[2.4169,0.1798],[2.4319,0.1771],[2.4468,0.1744],[2.4618,0.1718],[2.4768,0.1692],[2.4917,0.1667],[2.5067,0.1642],[2.5216,0.1617],[2.5366,0.1593],[2.5515,0.1569],[2.5664,0.1545],[2.5814,0.1522],[2.5963,0.1499],[2.6113,0.1477],[2.6262,0.1455],[2.6412,0.1433],[2.6561,0.1411],[2.6711,0.139],[2.686,0.1369],[2.701,0.1349],[2.7159,0.1329],[2.7309,0.1309],[2.7459,0.1289],[2.7608,0.127],[2.7758,0.1251],[2.7907,0.1232],[2.8056,0.1214],[2.8206,0.1196],[2.8356,0.1178],[2.8505,0.116],[2.8655,0.1143],[2.8804,0.1126],[2.8954,0.1109],[2.9103,0.1092],[2.9253,0.1076],[2.9402,0.106],[2.9552,0.1044],[2.9701,0.1029],[2.985,0.1013],[3.0,0.0998]]},{"through":[[-3.0,-0.0998],[-2.9851,-0.1013],[-2.9701,-0.1029],[-2.9552,-0.1044],[-2.9402,-0.106],[-2.9253,-0.1076],[-2.9103,-0.1092],[-2.8954,-0.1109],[-2.8804,-0.1126],[-2.8655,-0.1143],[-2.8505,-0.116],[-2.8356,-0.1178],[-2.8206,-0.1196],[-2.8056,-0.1214],[-2.7907,-0.1232],[-2.7757,-0.1251],[-2.7608,-0.127],[-2.7458,-0.1289],[-2.7309,-0.1309],[-2.7159,-0.1329],[-2.701,-0.1349],[-2.686,-0.1369],[-2.6711,-0.139],[-2.6561,-0.1411],[-2.6412,-0.1433],[-2.6262,-0.1455],[-2.6113,-0.1477],[-2.5964,-0.1499],[-2.5814,-0.1522],[-2.5665,-0.1545],[-2.5515,-0.1569],[-2.5366,-0.1593],[-2.5216,-0.1617],[-2.5067,-0.1642],[-2.4917,-0.1667],[-2.4768,-0.1692],[-2.4618,-0.1718],[-2.4468,-0.1744],[-2.4319,-0.1771],[-2.4169,-0.1798],[-2.402,-0.1826],[-2.387,-0.1854],[-2.3721,-0.1882],[-2.3571,-0.1911],[-2.3422,-0.194],[-2.3272,-0.197],[-2.3123,-0.2],[-2.2973,-0.2031],[-2.2824,-0.2062],[-2.2674,-0.2094],[-2.2525,-0.2126],[-2.2375,-0.2159],[-2.2226,-0.2192],[-2.2077,-0.2226],[-2.1927,-0.226],[-2.1778,-0.2295],[-2.1628,-0.2331],[-2.1479,-0.2367],[-2.1329,-0.2404],[-2.1179,-0.2441],[-2.103,-0.2479],[-2.088,-0.2517],[-2.0731,-0.2556],[-2.0581,-0.2596],[-2.0432,-0.2637],[-2.0282,-0.2678],[-2.0133,-0.2719],[-1.9983,-0.2762],[-1.9834,-0.2805],[-1.9685,-0.2849],[-1.9535,-0.2894],[-1.9385,-0.2939],[-1.9236,-0.2985],[-1.9086,-0.3032],[-1.8937,-0.308],[-1.8787,-0.3129],[-1.8638,-0.3178],[-1.8488,-0.3228],[-1.8339,-0.328],[-1.819,-0.3332],[-1.804,-0.3385],[-1.789,-0.3438],[-1.7741,-0.3493],[-1.7591,-0.3549],[-1.7442,-0.3606],[-1.7292,-0.3664],[-1.7143,-0.3723],[-1.6993,-0.3782],[-1.6844,-0.3843],[-1.6694,-0.3906],[-1.6545,-0.3969],[-1.6395,-0.4033],[-1.6246,-0.4099],[-1.6097,-0.4166],[-1.5947,-0.4234],[-1.5797,-0.4303],[-1.5648,-0.4374],[-1.5498,-0.4446],[-1.5349,-0.4519],[-1.5199,-0.4594],[-1.505,-0.4671],[-1.49,-0.4748],[-1.4751,-0.4828],[-1.4601,-0.4909],[-1.4452,-0.4991],[-1.4302,-0.5076],[-1.4153,-0.5161],[-1.4003,-0.5249],[-1.3854,-0.5339],[-1.3704,-0.543],[-1.3555,-0.5524],[-1.3405,-0.5619],[-1.3256,-0.5716],[-1.3106,-0.5816],[-1.2957,-0.5917],[-1.2807,-0.6021],[-1.2658,-0.6128],[-1.2508,-0.6236],[-1.2359,-0.6347],[-1.2209,-0.6461],[-1.206,-0.6577],[-1.191,-0.6697],[-1.1761,-0.6818],[-1.1611,-0.6943],[-1.1462,-0.7071],[-1.1313,-0.7202],[-1.1163,-0.7337],[-1.1013,-0.7474],[-1.0864,-0.7616],[-1.0714,-0.7761],[-1.0565,-0.7909],[-1.0415,-0.8062],[-1.0266,-0.8219],[-1.0116,-0.838],[-0.9967,-0.8546],[-0.9817,-0.8717],[-0.9668,-0.8892],[-0.9518,-0.9072],[-0.9369,-0.9258],[-0.9219,-0.945],[-0.907,-0.9647],[-0.892,-0.9851],[-0.8771,-1.0061],[-0.8621,-1.0278],[-0.8472,-1.0501],[-0.8323,-1.0733],[-0.8173,-1.0972],[-0.8023,-1.122],[-0.7874,-1.1477],[-0.7724,-1.1743],[-0.7575,-1.2019],[-0.7426,-1.2305],[-0.7276,-1.2602],[-0.7127,-1.2911],[-0.6977,-1.3233],[-0.6827,-1.3568],[-0.6678,-1.3917],[-0.6528,-1.4281],[-0.6379,-1.4662],[-0.6229,-1.506],[-0.608,-1.5476],[-0.593,-1.5913],[-0.5781,-1.6371],[-0.5631,-1.6852],[-0.5482,-1.7359],[-0.5332,-1.7893],[-0.5183,-1.8456],[-0.5033,-1.9052],[-0.4884,-1.9683],[-0.4734,-2.0353],[-0.4585,-2.1064],[-0.4436,-2.1823],[-0.4286,-2.2632],[-0.4137,-2.3499],[-0.3987,-2.4429],[-0.3838,-2.543],[-0.3688,-2.651],[-0.3538,-2.7679],[-0.3389,-2.895],[-0.3239,-3.0336],[-0.309,-3.1853],[-0.294,-3.3523],[-0.2791,-3.5368],[-0.2641,-3.7421],[-0.2492,-3.9716]]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-3,"xMax":3,"yMin":-4,"yMax":4,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"The graph of y = tanh(x): an S-shaped curve rising through the origin, approaching the dashed line y = 1 on the right and the dashed line y = −1 on the left without touching either.","caption":"\\mathit{y} = tanh(\\mathit{x})","polylines":[{"through":[[-3.0,-0.9951],[-2.975,-0.9948],[-2.95,-0.9945],[-2.925,-0.9943],[-2.9,-0.994],[-2.875,-0.9937],[-2.85,-0.9933],[-2.825,-0.993],[-2.8,-0.9926],[-2.775,-0.9923],[-2.75,-0.9919],[-2.725,-0.9914],[-2.7,-0.991],[-2.675,-0.9905],[-2.65,-0.9901],[-2.625,-0.9896],[-2.6,-0.989],[-2.575,-0.9885],[-2.55,-0.9879],[-2.525,-0.9873],[-2.5,-0.9866],[-2.475,-0.9859],[-2.45,-0.9852],[-2.425,-0.9845],[-2.4,-0.9837],[-2.375,-0.9828],[-2.35,-0.982],[-2.325,-0.9811],[-2.3,-0.9801],[-2.275,-0.9791],[-2.25,-0.978],[-2.225,-0.9769],[-2.2,-0.9757],[-2.175,-0.9745],[-2.15,-0.9732],[-2.125,-0.9719],[-2.1,-0.9705],[-2.075,-0.969],[-2.05,-0.9674],[-2.025,-0.9658],[-2.0,-0.964],[-1.975,-0.9622],[-1.95,-0.9603],[-1.925,-0.9583],[-1.9,-0.9562],[-1.875,-0.954],[-1.85,-0.9517],[-1.825,-0.9493],[-1.8,-0.9468],[-1.775,-0.9442],[-1.75,-0.9414],[-1.725,-0.9385],[-1.7,-0.9354],[-1.675,-0.9322],[-1.65,-0.9289],[-1.625,-0.9253],[-1.6,-0.9217],[-1.575,-0.9178],[-1.55,-0.9138],[-1.525,-0.9096],[-1.5,-0.9051],[-1.475,-0.9005],[-1.45,-0.8957],[-1.425,-0.8906],[-1.4,-0.8854],[-1.375,-0.8798],[-1.35,-0.8741],[-1.325,-0.868],[-1.3,-0.8617],[-1.275,-0.8551],[-1.25,-0.8483],[-1.225,-0.8411],[-1.2,-0.8337],[-1.175,-0.8259],[-1.15,-0.8178],[-1.125,-0.8093],[-1.1,-0.8005],[-1.075,-0.7913],[-1.05,-0.7818],[-1.025,-0.7719],[-1.0,-0.7616],[-0.975,-0.7509],[-0.95,-0.7398],[-0.925,-0.7283],[-0.9,-0.7163],[-0.875,-0.7039],[-0.85,-0.6911],[-0.825,-0.6778],[-0.8,-0.664],[-0.775,-0.6498],[-0.75,-0.6351],[-0.725,-0.62],[-0.7,-0.6044],[-0.675,-0.5883],[-0.65,-0.5717],[-0.625,-0.5546],[-0.6,-0.537],[-0.575,-0.519],[-0.55,-0.5005],[-0.525,-0.4815],[-0.5,-0.4621],[-0.475,-0.4422],[-0.45,-0.4219],[-0.425,-0.4011],[-0.4,-0.3799],[-0.375,-0.3584],[-0.35,-0.3364],[-0.325,-0.314],[-0.3,-0.2913],[-0.275,-0.2683],[-0.25,-0.2449],[-0.225,-0.2213],[-0.2,-0.1974],[-0.175,-0.1732],[-0.15,-0.1489],[-0.125,-0.1244],[-0.1,-0.0997],[-0.075,-0.0749],[-0.05,-0.05],[-0.025,-0.025],[0.0,0.0],[0.025,0.025],[0.05,0.05],[0.075,0.0749],[0.1,0.0997],[0.125,0.1244],[0.15,0.1489],[0.175,0.1732],[0.2,0.1974],[0.225,0.2213],[0.25,0.2449],[0.275,0.2683],[0.3,0.2913],[0.325,0.314],[0.35,0.3364],[0.375,0.3584],[0.4,0.3799],[0.425,0.4011],[0.45,0.4219],[0.475,0.4422],[0.5,0.4621],[0.525,0.4815],[0.55,0.5005],[0.575,0.519],[0.6,0.537],[0.625,0.5546],[0.65,0.5717],[0.675,0.5883],[0.7,0.6044],[0.725,0.62],[0.75,0.6351],[0.775,0.6498],[0.8,0.664],[0.825,0.6778],[0.85,0.6911],[0.875,0.7039],[0.9,0.7163],[0.925,0.7283],[0.95,0.7398],[0.975,0.7509],[1.0,0.7616],[1.025,0.7719],[1.05,0.7818],[1.075,0.7913],[1.1,0.8005],[1.125,0.8093],[1.15,0.8178],[1.175,0.8259],[1.2,0.8337],[1.225,0.8411],[1.25,0.8483],[1.275,0.8551],[1.3,0.8617],[1.325,0.868],[1.35,0.8741],[1.375,0.8798],[1.4,0.8854],[1.425,0.8906],[1.45,0.8957],[1.475,0.9005],[1.5,0.9051],[1.525,0.9096],[1.55,0.9138],[1.575,0.9178],[1.6,0.9217],[1.625,0.9253],[1.65,0.9289],[1.675,0.9322],[1.7,0.9354],[1.725,0.9385],[1.75,0.9414],[1.775,0.9442],[1.8,0.9468],[1.825,0.9493],[1.85,0.9517],[1.875,0.954],[1.9,0.9562],[1.925,0.9583],[1.95,0.9603],[1.975,0.9622],[2.0,0.964],[2.025,0.9658],[2.05,0.9674],[2.075,0.969],[2.1,0.9705],[2.125,0.9719],[2.15,0.9732],[2.175,0.9745],[2.2,0.9757],[2.225,0.9769],[2.25,0.978],[2.275,0.9791],[2.3,0.9801],[2.325,0.9811],[2.35,0.982],[2.375,0.9828],[2.4,0.9837],[2.425,0.9845],[2.45,0.9852],[2.475,0.9859],[2.5,0.9866],[2.525,0.9873],[2.55,0.9879],[2.575,0.9885],[2.6,0.989],[2.625,0.9896],[2.65,0.9901],[2.675,0.9905],[2.7,0.991],[2.725,0.9914],[2.75,0.9919],[2.775,0.9923],[2.8,0.9926],[2.825,0.993],[2.85,0.9933],[2.875,0.9937],[2.9,0.994],[2.925,0.9943],[2.95,0.9945],[2.975,0.9948],[3.0,0.9951]]}],"lines":[{"y":1,"dashed":true,"arrows":false,"label":"\\mathit{y} = 1"},{"y":-1,"dashed":true,"arrows":false,"label":"\\mathit{y} = −1"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-3,"xMax":3,"yMin":-4,"yMax":4,"unit":26,"grid":false,"tickLabels":true,"ariaLabel":"The graph of y = coth(x) in two branches. For x > 0 the curve falls from high up next to the y-axis toward the dashed line y = 1; for x < 0 it falls from just below the dashed line y = −1 down along the y-axis. It never touches the y-axis or the dashed lines.","caption":"\\mathit{y} = coth(\\mathit{x})","polylines":[{"through":[[0.2642,3.8734],[0.2791,3.6755],[0.2941,3.4982],[0.309,3.3386],[0.324,3.1941],[0.3389,3.0628],[0.3539,2.943],[0.3688,2.8333],[0.3838,2.7325],[0.3987,2.6397],[0.4137,2.5538],[0.4286,2.4743],[0.4436,2.4005],[0.4585,2.3318],[0.4735,2.2677],[0.4884,2.2078],[0.5033,2.1517],[0.5183,2.0991],[0.5333,2.0498],[0.5482,2.0033],[0.5632,1.9596],[0.5781,1.9183],[0.5931,1.8794],[0.608,1.8426],[0.623,1.8077],[0.6379,1.7747],[0.6529,1.7434],[0.6678,1.7137],[0.6828,1.6855],[0.6977,1.6586],[0.7127,1.6331],[0.7276,1.6088],[0.7426,1.5856],[0.7575,1.5635],[0.7725,1.5424],[0.7874,1.5222],[0.8024,1.503],[0.8173,1.4846],[0.8323,1.467],[0.8472,1.4501],[0.8622,1.434],[0.8771,1.4185],[0.8921,1.4037],[0.907,1.3895],[0.922,1.3759],[0.9369,1.3628],[0.9519,1.3502],[0.9668,1.3382],[0.9818,1.3266],[0.9967,1.3154],[1.0117,1.3047],[1.0266,1.2944],[1.0415,1.2845],[1.0565,1.275],[1.0715,1.2658],[1.0864,1.257],[1.1014,1.2485],[1.1163,1.2403],[1.1313,1.2324],[1.1462,1.2248],[1.1612,1.2174],[1.1761,1.2103],[1.191,1.2035],[1.206,1.1969],[1.221,1.1906],[1.2359,1.1844],[1.2509,1.1785],[1.2658,1.1728],[1.2808,1.1673],[1.2957,1.162],[1.3107,1.1568],[1.3256,1.1518],[1.3406,1.147],[1.3555,1.1424],[1.3705,1.1379],[1.3854,1.1336],[1.4003,1.1294],[1.4153,1.1253],[1.4303,1.1214],[1.4452,1.1176],[1.4602,1.114],[1.4751,1.1104],[1.4901,1.107],[1.505,1.1037],[1.52,1.1005],[1.5349,1.0974],[1.5499,1.0944],[1.5648,1.0915],[1.5798,1.0887],[1.5947,1.0859],[1.6097,1.0833],[1.6246,1.0807],[1.6396,1.0783],[1.6545,1.0759],[1.6695,1.0736],[1.6844,1.0713],[1.6994,1.0691],[1.7143,1.067],[1.7293,1.065],[1.7442,1.063],[1.7592,1.0611],[1.7741,1.0593],[1.7891,1.0575],[1.804,1.0557],[1.819,1.054],[1.8339,1.0524],[1.8489,1.0508],[1.8638,1.0493],[1.8787,1.0478],[1.8937,1.0464],[1.9087,1.045],[1.9236,1.0436],[1.9386,1.0423],[1.9535,1.041],[1.9685,1.0398],[1.9834,1.0386],[1.9984,1.0374],[2.0133,1.0363],[2.0282,1.0352],[2.0432,1.0342],[2.0581,1.0331],[2.0731,1.0322],[2.088,1.0312],[2.103,1.0303],[2.1179,1.0294],[2.1329,1.0285],[2.1479,1.0276],[2.1628,1.0268],[2.1777,1.026],[2.1927,1.0252],[2.2077,1.0245],[2.2226,1.0237],[2.2376,1.023],[2.2525,1.0224],[2.2674,1.0217],[2.2824,1.021],[2.2973,1.0204],[2.3123,1.0198],[2.3272,1.0192],[2.3422,1.0186],[2.3571,1.0181],[2.3721,1.0176],[2.387,1.017],[2.402,1.0165],[2.4169,1.016],[2.4319,1.0156],[2.4468,1.0151],[2.4618,1.0147],[2.4768,1.0142],[2.4917,1.0138],[2.5067,1.0134],[2.5216,1.013],[2.5366,1.0126],[2.5515,1.0122],[2.5664,1.0119],[2.5814,1.0115],[2.5963,1.0112],[2.6113,1.0108],[2.6262,1.0105],[2.6412,1.0102],[2.6561,1.0099],[2.6711,1.0096],[2.686,1.0093],[2.701,1.0091],[2.7159,1.0088],[2.7309,1.0085],[2.7459,1.0083],[2.7608,1.008],[2.7758,1.0078],[2.7907,1.0076],[2.8056,1.0073],[2.8206,1.0071],[2.8356,1.0069],[2.8505,1.0067],[2.8655,1.0065],[2.8804,1.0063],[2.8954,1.0061],[2.9103,1.0059],[2.9253,1.0058],[2.9402,1.0056],[2.9552,1.0054],[2.9701,1.0053],[2.985,1.0051],[3.0,1.005]]},{"through":[[-3.0,-1.005],[-2.9851,-1.0051],[-2.9701,-1.0053],[-2.9552,-1.0054],[-2.9402,-1.0056],[-2.9253,-1.0058],[-2.9103,-1.0059],[-2.8954,-1.0061],[-2.8804,-1.0063],[-2.8655,-1.0065],[-2.8505,-1.0067],[-2.8356,-1.0069],[-2.8206,-1.0071],[-2.8056,-1.0073],[-2.7907,-1.0076],[-2.7757,-1.0078],[-2.7608,-1.008],[-2.7458,-1.0083],[-2.7309,-1.0085],[-2.7159,-1.0088],[-2.701,-1.0091],[-2.686,-1.0093],[-2.6711,-1.0096],[-2.6561,-1.0099],[-2.6412,-1.0102],[-2.6262,-1.0105],[-2.6113,-1.0108],[-2.5964,-1.0112],[-2.5814,-1.0115],[-2.5665,-1.0119],[-2.5515,-1.0122],[-2.5366,-1.0126],[-2.5216,-1.013],[-2.5067,-1.0134],[-2.4917,-1.0138],[-2.4768,-1.0142],[-2.4618,-1.0147],[-2.4468,-1.0151],[-2.4319,-1.0156],[-2.4169,-1.016],[-2.402,-1.0165],[-2.387,-1.017],[-2.3721,-1.0176],[-2.3571,-1.0181],[-2.3422,-1.0186],[-2.3272,-1.0192],[-2.3123,-1.0198],[-2.2973,-1.0204],[-2.2824,-1.021],[-2.2674,-1.0217],[-2.2525,-1.0224],[-2.2375,-1.023],[-2.2226,-1.0237],[-2.2077,-1.0245],[-2.1927,-1.0252],[-2.1778,-1.026],[-2.1628,-1.0268],[-2.1479,-1.0276],[-2.1329,-1.0285],[-2.1179,-1.0294],[-2.103,-1.0303],[-2.088,-1.0312],[-2.0731,-1.0322],[-2.0581,-1.0331],[-2.0432,-1.0342],[-2.0282,-1.0352],[-2.0133,-1.0363],[-1.9983,-1.0374],[-1.9834,-1.0386],[-1.9685,-1.0398],[-1.9535,-1.041],[-1.9385,-1.0423],[-1.9236,-1.0436],[-1.9086,-1.045],[-1.8937,-1.0464],[-1.8787,-1.0478],[-1.8638,-1.0493],[-1.8488,-1.0508],[-1.8339,-1.0524],[-1.819,-1.054],[-1.804,-1.0557],[-1.789,-1.0575],[-1.7741,-1.0593],[-1.7591,-1.0611],[-1.7442,-1.063],[-1.7292,-1.065],[-1.7143,-1.067],[-1.6993,-1.0691],[-1.6844,-1.0713],[-1.6694,-1.0736],[-1.6545,-1.0759],[-1.6395,-1.0783],[-1.6246,-1.0807],[-1.6097,-1.0833],[-1.5947,-1.0859],[-1.5797,-1.0887],[-1.5648,-1.0915],[-1.5498,-1.0944],[-1.5349,-1.0974],[-1.5199,-1.1005],[-1.505,-1.1037],[-1.49,-1.107],[-1.4751,-1.1104],[-1.4601,-1.114],[-1.4452,-1.1176],[-1.4302,-1.1214],[-1.4153,-1.1253],[-1.4003,-1.1294],[-1.3854,-1.1336],[-1.3704,-1.1379],[-1.3555,-1.1424],[-1.3405,-1.147],[-1.3256,-1.1518],[-1.3106,-1.1568],[-1.2957,-1.162],[-1.2807,-1.1673],[-1.2658,-1.1728],[-1.2508,-1.1785],[-1.2359,-1.1844],[-1.2209,-1.1906],[-1.206,-1.1969],[-1.191,-1.2035],[-1.1761,-1.2103],[-1.1611,-1.2174],[-1.1462,-1.2248],[-1.1313,-1.2324],[-1.1163,-1.2403],[-1.1013,-1.2485],[-1.0864,-1.257],[-1.0714,-1.2658],[-1.0565,-1.275],[-1.0415,-1.2845],[-1.0266,-1.2944],[-1.0116,-1.3047],[-0.9967,-1.3154],[-0.9817,-1.3266],[-0.9668,-1.3382],[-0.9518,-1.3502],[-0.9369,-1.3628],[-0.9219,-1.3759],[-0.907,-1.3895],[-0.892,-1.4037],[-0.8771,-1.4185],[-0.8621,-1.434],[-0.8472,-1.4501],[-0.8323,-1.467],[-0.8173,-1.4846],[-0.8023,-1.503],[-0.7874,-1.5222],[-0.7724,-1.5424],[-0.7575,-1.5635],[-0.7426,-1.5856],[-0.7276,-1.6088],[-0.7127,-1.6331],[-0.6977,-1.6586],[-0.6827,-1.6855],[-0.6678,-1.7137],[-0.6528,-1.7434],[-0.6379,-1.7747],[-0.6229,-1.8077],[-0.608,-1.8426],[-0.593,-1.8794],[-0.5781,-1.9183],[-0.5631,-1.9596],[-0.5482,-2.0033],[-0.5332,-2.0498],[-0.5183,-2.0991],[-0.5033,-2.1517],[-0.4884,-2.2078],[-0.4734,-2.2677],[-0.4585,-2.3318],[-0.4436,-2.4005],[-0.4286,-2.4743],[-0.4137,-2.5538],[-0.3987,-2.6397],[-0.3838,-2.7325],[-0.3688,-2.8333],[-0.3538,-2.943],[-0.3389,-3.0628],[-0.3239,-3.1941],[-0.309,-3.3386],[-0.294,-3.4982],[-0.2791,-3.6755],[-0.2641,-3.8734]]}],"lines":[{"y":1,"dashed":true,"arrows":false,"label":"\\mathit{y} = 1"},{"y":-1,"dashed":true,"arrows":false,"label":"\\mathit{y} = −1"}]}
{{< /apfigure >}}

*The hyperbolic functions involve combinations of $e^x$ and $e^{-x}.$*

## Identities Involving Hyperbolic Functions

The identity $\cosh^2t-\sinh^2t=1,$ shown in the unit-hyperbola graph above, is one of several identities involving the hyperbolic functions, some of which are listed next. The first four properties follow easily from the definitions of hyperbolic sine and hyperbolic cosine. Except for some differences in signs, most of these properties are analogous to identities for trigonometric functions.

{{< callout type="info" >}}
**Rule: Identities Involving Hyperbolic Functions.**

1. $\cosh(-x)=\cosh x$
2. $\sinh(-x)=-\sinh x$
3. $\cosh x+\sinh x=e^x$
4. $\cosh x-\sinh x=e^{-x}$
5. $\cosh^2x-\sinh^2x=1$
6. $1-\tanh^2x=\operatorname{sech}^2x$
7. $\coth^2x-1=\operatorname{csch}^2x$
8. $\sinh(x\pm y)=\sinh x\cosh y\pm\cosh x\sinh y$
9. $\cosh(x\pm y)=\cosh x\cosh y\pm\sinh x\sinh y$
{{< /callout >}}

### Example: Evaluating Hyperbolic Functions

a. Simplify $\sinh(5\ln x).$

b. If $\sinh x=3/4,$ find the values of the remaining five hyperbolic functions.

**Solution**

a. Using the definition of the $\sinh$ function, we write

$$\sinh(5\ln x)=\tfrac{e^{5\ln x}-e^{-5\ln x}}{2}=\tfrac{e^{\ln(x^5)}-e^{\ln(x^{-5})}}{2}=\tfrac{x^5-x^{-5}}{2}.$$

b. Using the identity $\cosh^2x-\sinh^2x=1,$ we see that

$$\cosh^2x=1+\left(\tfrac{3}{4}\right)^2=\tfrac{25}{16}.$$

Since $\cosh x\ge1$ for all $x,$ we must have $\cosh x=5/4.$ Then, using the definitions for the other hyperbolic functions, we conclude that $\tanh x=3/5,$ $\operatorname{csch}x=4/3,$ $\operatorname{sech}x=4/5,$ and $\coth x=5/3.$

{{< fillin
  question="Simplify $\cosh(2\ln x).$"
  answer="\frac{x^{2}+x^{-2}}{2}"
  answerForm="evaluated-logarithm no-like-terms"
  answerDisplay="$\tfrac{x^2+x^{-2}}{2}$"
  hint="Use the definition of the cosh function and the power property of logarithm functions."
>}}

## Inverse Hyperbolic Functions

From the graphs of the hyperbolic functions, we see that all of them are one-to-one except $\cosh x$ and $\operatorname{sech}x.$ If we restrict the domains of these two functions to the interval $[0,\infty),$ then all the hyperbolic functions are one-to-one, and we can define the **inverse hyperbolic functions**. Since the hyperbolic functions themselves involve exponential functions, the inverse hyperbolic functions involve logarithmic functions.

{{< callout type="info" >}}
**Definition.**

**Inverse Hyperbolic Functions**

$$\begin{aligned}\sinh^{-1}x&=\operatorname{arcsinh}x=\ln\left(x+\sqrt{x^2+1}\right)\\[6pt] \cosh^{-1}x&=\operatorname{arccosh}x=\ln\left(x+\sqrt{x^2-1}\right)\\[6pt] \tanh^{-1}x&=\operatorname{arctanh}x=\tfrac{1}{2}\ln\left(\tfrac{1+x}{1-x}\right)\\[6pt] \coth^{-1}x&=\operatorname{arccoth}x=\tfrac{1}{2}\ln\left(\tfrac{x+1}{x-1}\right)\\[6pt] \operatorname{sech}^{-1}x&=\operatorname{arcsech}x=\ln\left(\tfrac{1+\sqrt{1-x^2}}{x}\right)\\[6pt] \operatorname{csch}^{-1}x&=\operatorname{arccsch}x=\ln\left(\tfrac{1}{x}+\tfrac{\sqrt{1+x^2}}{\lvert x\rvert}\right)\end{aligned}$$
{{< /callout >}}

Let’s look at how to derive the first equation. The others follow similarly. Suppose $y=\sinh^{-1}x.$ Then, $x=\sinh y$ and, by the definition of the hyperbolic sine function, $x=\tfrac{e^y-e^{-y}}{2}.$ Therefore,

$$e^y-2x-e^{-y}=0.$$

Multiplying this equation by $e^y,$ we obtain

$$e^{2y}-2xe^y-1=0.$$

This can be solved like a quadratic equation, with the solution

$$e^y=\tfrac{2x\pm\sqrt{4x^2+4}}{2}=x\pm\sqrt{x^2+1}.$$

Since $e^y>0,$ the only solution is the one with the positive sign. Applying the natural logarithm to both sides of the equation, we conclude that

$$y=\ln\left(x+\sqrt{x^2+1}\right).$$

### Example: Evaluating Inverse Hyperbolic Functions

Evaluate each of the following expressions.

$$\sinh^{-1}(2)$$

$$\tanh^{-1}(1/4)$$

**Solution**

$$\sinh^{-1}(2)=\ln\left(2+\sqrt{2^2+1}\right)=\ln\left(2+\sqrt{5}\right)\approx1.4436$$

$$\tanh^{-1}(1/4)=\tfrac{1}{2}\ln\left(\tfrac{1+1/4}{1-1/4}\right)=\tfrac{1}{2}\ln\left(\tfrac{5/4}{3/4}\right)=\tfrac{1}{2}\ln\left(\tfrac{5}{3}\right)\approx0.2554$$

{{< fillin
  question="Evaluate $\tanh^{-1}(1/2).$ Enter the exact value."
  answer="\frac{1}{2}\ln 3"
  answerForm="exact-log"
  answerDisplay="$\tfrac{1}{2}\ln(3)\approx0.5493$"
  hint="Use the definition of $\tanh^{-1}x$ and simplify."
>}}

## Key concepts

- The exponential function $y=b^x$ is increasing if $b>1$ and decreasing if $0<b<1.$ Its domain is $(-\infty,\infty)$ and its range is $(0,\infty).$
- The logarithmic function $y=\log_b(x)$ is the inverse of $y=b^x.$ Its domain is $(0,\infty)$ and its range is $(-\infty,\infty).$
- The natural exponential function is $y=e^x$ and the natural logarithmic function is $y=\ln x=\log_e x.$
- Given an exponential function or logarithmic function in base $a,$ we can make a change of base to convert this function to any base $b>0,$ $b\ne1.$ We typically convert to base $e.$
- The hyperbolic functions involve combinations of the exponential functions $e^x$ and $e^{-x}.$ As a result, the inverse hyperbolic functions involve the natural logarithm.

## Key terms

- **base** — the number $b$ in the exponential function $f(x)=b^x$ and the logarithmic function $f(x)=\log_b x$
- **exponent** — the value $x$ in the expression $b^x$
- **hyperbolic functions** — the functions denoted $\sinh,$ $\cosh,$ $\tanh,$ $\operatorname{csch},$ $\operatorname{sech},$ and $\coth,$ which involve certain combinations of $e^x$ and $e^{-x}$
- **inverse hyperbolic functions** — the inverses of the hyperbolic functions where $\cosh$ and $\operatorname{sech}$ are restricted to the domain $[0,\infty);$ each of these functions can be expressed in terms of a composition of the natural logarithm function and an algebraic function
- **natural exponential function** — the function $f(x)=e^x$
- **natural logarithm** — the function $\ln x=\log_e x$
- **number $e$** — as $m$ gets larger, the quantity $(1+(1/m))^m$ gets closer to some real number; we define that real number to be $e;$ the value of $e$ is approximately $2.718282$

## Practice

### Identify the form of an exponential function

{{< fillin
  question="Evaluate the exponential function $f(x)=5^x$ at $x=\tfrac{1}{2},$ accurate to two significant digits after the decimal."
  answer="2.24"
  answerForm="decimal"
  hint="Rewrite $5^{1/2}$ as a square root, evaluate it, and round to two decimal places."
>}}

{{< fillin
  question="Evaluate the exponential function $f(x)=5^x$ at $x=\sqrt{2},$ accurate to two significant digits after the decimal."
  answer="9.74"
  answerForm="decimal"
  hint="Use a calculator for the irrational exponent, then round to two decimal places."
>}}

{{< fillin
  question="Evaluate the exponential function $f(x)=10^x$ at $x=-2,$ accurate to two significant digits after the decimal."
  answer="0.01"
  answerForm="decimal"
  hint="A negative exponent means the reciprocal of the positive power: $b^{-y}=1/b^y.$"
>}}

{{< fillin
  question="Evaluate the exponential function $f(x)=10^x$ at $x=\tfrac{5}{3},$ accurate to two significant digits after the decimal."
  answer="46.42"
  answerForm="decimal"
  hint="A rational exponent $p/q$ is a $q$th root of the $p$th power; a calculator gives the value directly."
>}}

### Explain the difference between the graphs of $x^b$ and $b^x$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve on a grid with x from −5 to 5 and y from −2 to 8. It falls from the top of the grid near x = −2.6, passes through (0, 3), and levels off toward a dashed horizontal line at y = 2 on the right.","xMin":-5,"xMax":5,"yMin":-2,"yMax":8,"unit":22,"grid":true,"tickLabels":true,"curves":[{"kind":"exp","b":0.5,"k":2,"from":-2.585,"to":5,"arrows":false}],"lines":[{"y":2,"dashed":true,"arrows":false}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Match the exponential equation to the graph above."
  answer="$y=\left(\tfrac{1}{2}\right)^x+2$"
  hint="Read the height the graph levels off at and the height where it crosses the $y$-axis, then compare each equation's value at $x=0$ and its behavior for large $x.$"
>}}
$y=4^{-x}$
$y=3^{x-1}$
$y=2^{x+1}$
$y=\left(\tfrac{1}{2}\right)^x+2$
$y=-3^{-x}$
$y=1-5^x$
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve on a grid with x from −5 to 5 and y from −5 to 5. It runs just above the x-axis on the left, crosses the y-axis a little above 0, passes through (1, 1) and (2, 3), and rises steeply off the top of the grid near x = 2.5.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":22,"grid":true,"tickLabels":true,"curves":[{"kind":"exp","b":3,"h":1,"from":-5,"to":2.465,"arrows":false}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Match the exponential equation to the graph above."
  answer="$y=3^{x-1}$"
  hint="Read the point where the graph has height $1$ and the direction it rises, then test each equation at that $x$-value."
>}}
$y=4^{-x}$
$y=3^{x-1}$
$y=2^{x+1}$
$y=\left(\tfrac{1}{2}\right)^x+2$
$y=-3^{-x}$
$y=1-5^x$
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve on a grid with x from −5 to 5 and y from −5 to 5. It rises steeply from the bottom of the grid near x = −1.5, passes through (−1, −3) and (0, −1), and levels off just below the x-axis on the right.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":22,"grid":true,"tickLabels":true,"curves":[{"kind":"exp","a":-1,"b":0.333333333,"from":-1.465,"to":5,"arrows":false}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Match the exponential equation to the graph above."
  answer="$y=-3^{-x}$"
  hint="Read the graph’s heights at $x=0$ and $x=-1,$ and compare each equation’s values there."
>}}
$y=4^{-x}$
$y=3^{x-1}$
$y=2^{x+1}$
$y=\left(\tfrac{1}{2}\right)^x+2$
$y=-3^{-x}$
$y=1-5^x$
{{< /multiplechoice >}}

{{< fillin
  question="For the exponential function $f(x)=3^{x+1},$ determine the domain. Enter the domain in interval notation."
  answer="(-\infty,\infty)"
  answerForm="decimal"
  hint="Ask whether any real number cannot be used as an exponent."
>}}

{{< fillin
  question="For the exponential function $f(x)=3^{x+1},$ determine the range. Enter the range in interval notation."
  answer="(0,\infty)"
  answerForm="decimal"
  hint="A power of a positive base is always positive; shifting the graph left does not change its heights."
>}}

{{< fillin
  question="For the exponential function $f(x)=1-2^{-x},$ determine the range. Enter the range in interval notation."
  answer="(-\infty,1)"
  answerForm="decimal"
  hint="Start from the range of $2^{-x},$ then see what reflecting it and adding $1$ does to that interval."
>}}

{{< fillin
  question="For the exponential function $f(x)=1-2^{-x},$ determine the horizontal asymptote. Enter its equation."
  answer="y=1"
  answerForm="solved:y decimal"
  hint="See what value $2^{-x}$ approaches as $x\to\infty,$ and what $f(x)$ approaches then."
>}}

### Recognize the significance of the number $e$

{{< fillin
  question="For the exponential function $f(x)=e^x+2,$ determine the range. Enter the range in interval notation."
  answer="(2,\infty)"
  answerForm="decimal"
  hint="The range of $e^x$ is $(0,\infty);$ see how adding a constant moves it."
>}}

{{< fillin
  question="For the exponential function $f(x)=e^{-x}-1,$ determine the horizontal asymptote. Enter its equation."
  answer="y=-1"
  answerForm="solved:y decimal"
  hint="See what value $e^{-x}$ approaches as $x\to\infty.$"
>}}

{{< fillin
  question="The amount $A$ of a \$100,000 investment paying continuously and compounded for $t$ years is given by $A(t)=100{,}000\cdot e^{0.055t}.$ Find the amount $A$ accumulated in 5 years. Round to the nearest dollar."
  answer="131653"
  answerForm="decimal"
  answerDisplay="\$131,653"
  hint="Substitute $t=5$ and evaluate the power of $e$ with a calculator."
>}}

{{< fillin
  question="According to the World Bank, at the end of 2013 ($t=0$) the U.S. population was 316 million and was increasing according to the model $P(t)=316e^{0.0074t},$ where $P$ is measured in millions of people and $t$ is measured in years after 2013. Based on this model, what will be the population of the United States in 2020? Enter $P,$ rounded to the nearest whole number."
  answer="333"
  answerForm="decimal"
  answerDisplay="about $333$ million"
  hint="Find the value of $t$ that corresponds to that year, then evaluate $P(t).$"
>}}

{{< fillin
  question="According to the World Bank, at the end of 2013 ($t=0$) the U.S. population was 316 million and was increasing according to the model $P(t)=316e^{0.0074t},$ where $P$ is measured in millions of people and $t$ is measured in years after 2013. Determine when the U.S. population will be twice what it is in 2013. Enter $t,$ rounded to the nearest whole number."
  answer="94"
  answerForm="decimal"
  answerDisplay="$94$ years from 2013, or in 2107"
  hint="Set $316e^{0.0074t}$ equal to twice $316,$ divide, and take the natural logarithm of both sides."
>}}

{{< fillin
  question="A bacterial colony grown in a lab is known to double in number in 12 hours. Suppose, initially, there are 1000 bacteria present. Use the exponential function $Q=Q_0e^{kt}$ to determine the value $k,$ which is the growth rate of the bacteria. Round to four decimal places."
  answer="0.0578"
  answerForm="decimal"
  answerDisplay="$k\approx0.0578$"
  hint="Doubling means $Q=2Q_0$ when $t=12;$ solve $e^{12k}=2$ with a natural logarithm."
>}}

{{< fillin
  question="A bacterial colony grown in a lab is known to double in number in 12 hours. Suppose, initially, there are 1000 bacteria present. Using the exponential function $Q=Q_0e^{kt},$ determine approximately how long it takes for 200,000 bacteria to grow. Round to the nearest hour."
  answer="92"
  answerForm="decimal"
  answerDisplay="$\approx92$ hours"
  hint="Find $k$ from the doubling time first, then set $Q_0e^{kt}$ equal to the target count and solve for $t$ with a natural logarithm."
>}}

### Identify the form of a logarithmic function

{{< fillin
  question="Write the equation $\log_8 2=\tfrac{1}{3}$ in equivalent exponential form."
  answer="8^{\frac{1}{3}}=2"
  answerForm="exponential-form"
  answerDisplay="$8^{1/3}=2$"
  hint="$\log_b(x)=y$ if and only if $b^y=x:$ the base stays the base and the logarithm becomes the exponent."
>}}

{{< fillin
  question="Write the equation $\ln\left(\tfrac{1}{e^3}\right)=-3$ in equivalent exponential form."
  answer="e^{-3}=\frac{1}{e^{3}}"
  answerForm="exponential-form"
  answerDisplay="$e^{-3}=\tfrac{1}{e^3}$"
  hint="The natural logarithm has base $e.$"
>}}

{{< fillin
  question="Write the equation $4^{-2}=\tfrac{1}{16}$ in equivalent logarithmic form."
  answer="\log_{4}(\frac{1}{16})=-2"
  answerForm="logarithmic-form"
  answerDisplay="$\log_4\left(\tfrac{1}{16}\right)=-2$"
  hint="$b^y=x$ if and only if $\log_b(x)=y:$ the exponent is the value of the logarithm."
>}}

{{< fillin
  question="Write the equation $4^{-3/2}=0.125$ in equivalent logarithmic form."
  answer="\log_{4}0.125=-\frac{3}{2}"
  answerForm="logarithmic-form"
  answerDisplay="$\log_4 0.125=-\tfrac{3}{2}$"
  hint="Identify the base and the exponent, then write the logarithm of the result."
>}}

{{< fillin
  question="For the logarithmic function $f(x)=\ln(x-1),$ determine the domain. Enter the domain in interval notation."
  answer="(1,\infty)"
  answerForm="decimal"
  hint="A logarithm is defined only for a positive argument."
>}}

{{< fillin
  question="For the logarithmic function $f(x)=\ln(x-1),$ determine the vertical asymptote. Enter its equation."
  answer="x=1"
  answerForm="solved:x decimal"
  hint="The graph of $\ln x$ has its vertical asymptote where the argument is $0;$ find where $x-1$ is $0.$"
>}}

{{< fillin
  question="For the logarithmic function $f(x)=\ln(x+1),$ determine the domain. Enter the domain in interval notation."
  answer="(-1,\infty)"
  answerForm="decimal"
  hint="Solve the inequality that keeps the argument of the logarithm positive."
>}}

### Explain the relationship between exponential and logarithmic functions

{{< fillin
  question="Use properties of logarithms to write the expression $\log_3\tfrac{9a^3}{b}$ as a sum, difference, and/or product of logarithms."
  answer="2+3\log_{3}a-\log_{3}b"
  answerForm="expanded-logarithms"
  answerDisplay="$2+3\log_3 a-\log_3 b$"
  hint="Apply the quotient property, then the product property, then the power property, and evaluate any logarithm of a power of $3.$"
>}}

{{< fillin
  question="Use properties of logarithms to write the expression $\ln\left(\tfrac{6}{\sqrt{e^3}}\right)$ as a sum, difference, and/or product of logarithms."
  answer="-\frac{3}{2}+\ln 6"
  answerForm="expanded-logarithms"
  answerDisplay="$-\tfrac{3}{2}+\ln6$"
  hint="Write the square root as a power of $\tfrac{1}{2},$ then use the quotient and power properties; $\ln e=1.$"
>}}

{{< fillin
  question="Solve the exponential equation $e^{3x}-15=0$ exactly."
  answer="\frac{\ln 15}{3}"
  answerForm="exact-log"
  answerDisplay="$x=\tfrac{\ln15}{3}$"
  hint="Isolate the exponential term, then take the natural logarithm of both sides."
>}}

{{< fillin
  question="Solve the exponential equation $4^{x+1}-32=0$ exactly."
  answer="\frac{3}{2}"
  answerForm="lowest-terms"
  answerDisplay="$x=\tfrac{3}{2}$"
  hint="Write both $4$ and $32$ as powers of $2,$ then set the exponents equal."
>}}

{{< fillin
  question="Solve the logarithmic equation $\log_6(x+9)+\log_6x=2$ exactly, if possible."
  answer="3"
  answerForm="decimal"
  answerDisplay="$x=3$"
  hint="Combine the logarithms with the product property, rewrite in exponential form, and check each solution in the original equation."
>}}

{{< fillin
  question="Solve the logarithmic equation $\ln x+\ln(x-2)=\ln4$ exactly, if possible."
  answer="1+\sqrt{5}"
  answerForm="simplified-radical no-like-terms"
  answerDisplay="$x=1+\sqrt{5}$"
  hint="Combine the left side into one logarithm, set the arguments equal, solve the quadratic, and keep only a solution that makes every argument positive."
>}}

{{< fillin
  question="The pH of a substance is defined by $\text{pH}=-\log[\text{H}^+],$ where $[\text{H}^+]$ is the concentration of hydrogen ions in moles per liter. Find the pH of eggs, for which $[\text{H}^+]=1.6\times10^{-8}$ mol/L. Round answers to one digit: enter the pH to the nearest whole number."
  answer="8"
  answerForm="decimal"
  answerDisplay="$\text{pH}=8$"
  hint="Take the common logarithm of the concentration with a calculator and change its sign."
>}}

{{< multiplechoice
  question="The pH of water is 7. A substance with a pH less than 7 is an acid, whereas one that has a pH of more than 7 is a base. Determine whether eggs, for which $[\text{H}^+]=1.6\times10^{-8}$ mol/L and $\text{pH}=-\log[\text{H}^+],$ are an acid or a base."
  answer="base"
  hint="Compute the pH from the concentration and compare it with 7."
>}}
acid
base
{{< /multiplechoice >}}

{{< fillin
  question="The 1906 earthquake in San Francisco had a magnitude of 8.3 on the Richter scale. At the same time, in Japan, an earthquake with magnitude 4.9 caused only minor damage. Approximately how much more intense was the San Francisco earthquake than the Japanese earthquake? Round to the nearest whole number."
  answer="2512"
  answerForm="decimal"
  answerDisplay="$10^{3.4}\approx2{,}512$ times"
  hint="Use the Richter-scale equation $R_1-R_2=\log_{10}(A_1/A_2)$ from the earthquake example and solve for $A_1/A_2.$"
>}}

### Describe how to calculate a logarithm to a different base

{{< fillin
  question="Use the change-of-base formula and either base 10 or base $e$ to evaluate $\log_7 82$ in exact form. Enter the exact form as a quotient of natural logarithms."
  answer="\frac{\ln 82}{\ln 7}"
  answerForm="natural-log single-fraction exact"
  answerDisplay="$\tfrac{\ln82}{\ln7}$"
  hint="$\log_a x=\tfrac{\log_b x}{\log_b a};$ choose $b=e.$"
>}}

{{< fillin
  question="Use the change-of-base formula and either base 10 or base $e$ to evaluate $\log_7 82$ in approximate form. Round to four decimal places."
  answer="2.2646"
  answerForm="decimal"
  hint="Rewrite the logarithm as a quotient of natural logarithms and divide with a calculator."
>}}

{{< fillin
  question="Use the change-of-base formula and either base 10 or base $e$ to evaluate $\log_{0.5}211$ in approximate form. Round to four decimal places."
  answer="-7.7211"
  answerForm="decimal"
  hint="Rewrite the logarithm as a quotient of natural logarithms, argument over base, and divide with a calculator, keeping track of the sign of each logarithm."
>}}

{{< fillin
  question="Use the change-of-base formula and either base 10 or base $e$ to evaluate $\log_{0.2}0.452$ in approximate form. Round to four decimal places."
  answer="0.4934"
  answerForm="decimal"
  hint="Both logarithms in the quotient are negative here."
>}}

### Identify the hyperbolic functions, their graphs, and basic identities

{{< fillin
  question="If $\sinh x=\tfrac{5}{12},$ find $\cosh x.$ Enter the exact value."
  answer="\frac{13}{12}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\cosh x=\tfrac{13}{12}$"
  hint="Use the identity $\cosh^2x-\sinh^2x=1,$ and remember that $\cosh x\ge1.$"
>}}

{{< fillin
  question="Evaluate $\cosh(\ln3)$ exactly."
  answer="\frac{5}{3}"
  answerForm="lowest-terms"
  answerDisplay="$\tfrac{5}{3}$"
  hint="Write $\cosh$ with its definition in terms of $e^x$ and $e^{-x},$ and use $e^{\ln a}=a.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 1.5: Exponential and Logarithmic Functions](https://openstax.org/books/calculus-volume-1/pages/1-5-exponential-and-logarithmic-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window, and tick labels are added where the source draws unlabeled ticks (the graphs of the four exponential functions, of $e^x$ with its tangent line, of $e^x$ and $\ln x,$ of the three logarithms, of the unit hyperbola, and the six hyperbolic-function graphs); the six-panel figure of the hyperbolic functions is drawn as six graphs, each captioned with its function, and the hyperbolic curves are sampled from their exact formulas. The photographs of an earthquake fault and of a spider web are omitted; the spider-web caption is kept as text. Four-digit numbers are grouped with a comma (the source prints 2828 and 5657 ungrouped). The module's subsections are set as headings at the level of its sections, cross-references to numbered figures and tables are reworded to point to them in place, the missing $f$ in “the graph of $f$ at $x=0$” and the missing “$=1$” in “the identity $\cosh^2t-\sinh^2t=1$” are restored, and the source’s $1/2e^{-x}$ style is written $(1/2)e^{-x}$ throughout the paragraph on graphing the hyperbolic functions, as its first instance is. In the Changing Bases example the source prints “$e=3$” for $b=e$; the page corrects it with a source note. Each checkpoint is an interactive component, a two-part checkpoint split into two items, and its answer pinned (exact, or rounded to the source’s places). Selected end-of-section exercises are adapted into interactive practice: the [T] technology marker is dropped; a sketch asked beside the domain, range, and asymptote is not asked, and every domain and range is asked in interval notation where the source prints “all real numbers” or an interval; the matching exercises show each graph with the six equations as options; the change-of-base exercises ask the approximation, and for $\log_7 82$ also the exact form, as a quotient of natural logarithms where the source prints common logarithms; the pH exercise asks the eggs part only, and each application restates its given data in its own stem. The source keys no exercise on the hyperbolic functions, so that objective’s two items are written from the section’s identities and definitions. The magnitude of the Haiti earthquake is corrected from 7.3 to 7.0, with a source note, and the comparison reworked; the hint that sends an equation in $\ln(x^3)$ and $\ln(x)$ to the product property asks for the like terms to be combined; the chapter title “Applications of Integrations” reads “Integration”; the inverse hyperbolic functions are listed in one column; and the guide curves of $\cosh x$ and $\sinh x$ are dashed.</small>
