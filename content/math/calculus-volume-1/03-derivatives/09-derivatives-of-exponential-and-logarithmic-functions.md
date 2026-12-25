---
title: Derivatives of Exponential and Logarithmic Functions
description: >-
  The derivatives of the natural exponential and natural logarithmic
  functions, of exponential and logarithmic functions with any base, and the
  technique of logarithmic differentiation — adapted from OpenStax Calculus
  Volume 1, Section 3.9.
source_section: "3.9"
weight: 9
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the derivative of exponential functions.
- Find the derivative of logarithmic functions.
- Use logarithmic differentiation to determine the derivative of a function.
{{< /callout >}}

So far, we have learned how to differentiate a variety of functions, including trigonometric, inverse, and implicit functions. In this section, we explore derivatives of exponential and logarithmic functions. As we discussed in [Exponential and Logarithmic Functions](/math/calculus-volume-1/01-functions-and-graphs/05-exponential-and-logarithmic-functions/), exponential functions play an important role in modeling population growth and the decay of radioactive materials. Logarithmic functions can help rescale large quantities and are particularly helpful for rewriting complicated expressions.

## Derivative of the Exponential Function

Just as when we found the derivatives of other functions, we can find the derivatives of exponential and logarithmic functions using formulas. As we develop these formulas, we need to make certain basic assumptions. The proofs that these assumptions hold are beyond the scope of this course.

First of all, we begin with the assumption that the function $B(x)=b^x,$ $b>0,$ is defined for every real number and is continuous. In previous courses, the values of exponential functions for all rational numbers were defined—beginning with the definition of $b^n,$ where $n$ is a positive integer—as the product of $b$ multiplied by itself $n$ times. Later, we defined $b^0=1,$ $b^{-n}=\tfrac{1}{b^n},$ for a positive integer $n,$ and $b^{s/t}=(\sqrt[t]{b})^s$ for positive integers $s$ and $t.$ These definitions leave open the question of the value of $b^r$ where $r$ is an arbitrary real number. By assuming the *continuity* of $B(x)=b^x,$ $b>0,$ we may interpret $b^r$ as $\lim\limits_{x\to r}b^x$ where the values of $x$ as we take the limit are rational. For example, we may view $4^{\pi}$ as the number satisfying

$$\begin{array}{l}4^3<4^{\pi}<4^4,\ 4^{3.1}<4^{\pi}<4^{3.2},\ 4^{3.14}<4^{\pi}<4^{3.15},\\[4pt] 4^{3.141}<4^{\pi}<4^{3.142},\ 4^{3.1415}<4^{\pi}<4^{3.1416},\ \ldots.\end{array}$$

As we see in the following table, $4^{\pi}\approx77.88.$

| $x$ | $4^x$ | $x$ | $4^x$ |
| :--- | :--- | :--- | :--- |
| $3$ | $64$ | $3.141593$ | $77.8802710486$ |
| $3.1$ | $73.5166947198$ | $3.1416$ | $77.8810268071$ |
| $3.14$ | $77.7084726013$ | $3.142$ | $77.9242251944$ |
| $3.141$ | $77.8162741237$ | $3.15$ | $78.7932424541$ |
| $3.1415$ | $77.8702309526$ | $3.2$ | $84.4485062895$ |
| $3.14159$ | $77.8799471543$ | $4$ | $256$ |

*Approximating a Value of $4^{\pi}$*

We also assume that for $B(x)=b^x,$ $b>0,$ the value $B'(0)$ of the derivative exists. In this section, we show that by making this one additional assumption, it is possible to prove that the function $B(x)$ is differentiable everywhere.

We make one final assumption: that there is a unique value of $b>0$ for which $B'(0)=1.$ We define $e$ to be this unique value, as we did in [Exponential and Logarithmic Functions](/math/calculus-volume-1/01-functions-and-graphs/05-exponential-and-logarithmic-functions/). The figure below provides graphs of the functions $y=2^x,$ $y=3^x,$ $y=2.7^x,$ and $y=2.8^x.$ A visual estimate of the slopes of the tangent lines to these functions at $0$ provides evidence that the value of $e$ lies somewhere between $2.7$ and $2.8.$ The function $E(x)=e^x$ is called the **natural exponential function**. Its inverse, $L(x)=\log_ex=\ln x$ is called the **natural logarithmic function**.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = 2ˣ, y = 2.7ˣ, y = 2.8ˣ, and y = 3ˣ for x from −0.6 to about 0.6, on a y-axis running from 0.5 to 1.8. All four curves pass through (0, 1). To the right of the y-axis they rise in the order 2ˣ, 2.7ˣ, 2.8ˣ, 3ˣ from lowest to highest; to the left of the y-axis the order is reversed, with 2ˣ highest.","xMin":-0.68,"xMax":0.7,"yMin":0.45,"yMax":1.85,"xUnit":300,"yUnit":230,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":0.2,"xMarks":[{"at":-0.5},{"at":-0.3},{"at":-0.1},{"at":0.1},{"at":0.3},{"at":0.5}],"yMarks":[{"at":0.5},{"at":0.7},{"at":0.9},{"at":1.1},{"at":1.3},{"at":1.5},{"at":1.7}],"curves":[{"kind":"exp","b":2,"from":-0.6,"to":0.6,"arrows":false},{"kind":"exp","b":2.7,"from":-0.6,"to":0.5918,"arrows":false},{"kind":"exp","b":2.8,"from":-0.6,"to":0.5709,"arrows":false},{"kind":"exp","b":3,"from":-0.6,"to":0.535,"arrows":false}],"texts":[{"at":[0.63,1.53],"text":"2ˣ","italic":true,"anchor":"start"},{"at":[0.61,1.76],"text":"2.7ˣ","italic":true,"anchor":"start"},{"at":[0.585,1.84],"text":"2.8ˣ","italic":true,"anchor":"start"},{"at":[0.5,1.84],"text":"3ˣ","italic":true,"anchor":"end"}],"yTickOffset":14}
{{< /apfigure >}}

*The graph of $E(x)=e^x$ is between $y=2^x$ and $y=3^x.$*

For a better estimate of $e,$ we may construct a table of estimates of $B'(0)$ for functions of the form $B(x)=b^x.$ Before doing this, recall that

$$B'(0)=\lim\limits_{x\to0}\tfrac{b^x-b^0}{x-0}=\lim\limits_{x\to0}\tfrac{b^x-1}{x}\approx\tfrac{b^x-1}{x}$$

for values of $x$ very close to zero. For our estimates, we choose $x=0.00001$ and $x=-0.00001$ to obtain the estimate

$$\tfrac{b^{-0.00001}-1}{-0.00001}<B'(0)<\tfrac{b^{0.00001}-1}{0.00001}.$$

See the following table.

| $b$ | $\tfrac{b^{-0.00001}-1}{-0.00001}<B'(0)<\tfrac{b^{0.00001}-1}{0.00001}$ | $b$ | $\tfrac{b^{-0.00001}-1}{-0.00001}<B'(0)<\tfrac{b^{0.00001}-1}{0.00001}$ |
| :--- | :--- | :--- | :--- |
| $2$ | $0.693145<B'(0)<0.69315$ | $2.7183$ | $1.000002<B'(0)<1.000012$ |
| $2.7$ | $0.993247<B'(0)<0.993257$ | $2.719$ | $1.000259<B'(0)<1.000269$ |
| $2.71$ | $0.996944<B'(0)<0.996954$ | $2.72$ | $1.000627<B'(0)<1.000637$ |
| $2.718$ | $0.999891<B'(0)<0.999901$ | $2.8$ | $1.029614<B'(0)<1.029625$ |
| $2.7182$ | $0.999965<B'(0)<0.999975$ | $3$ | $1.098606<B'(0)<1.098618$ |

*Estimating a Value of $e$*

The evidence from the table suggests that $2.7182<e<2.7183.$

The graph of $E(x)=e^x$ together with the line $y=x+1$ are shown in the figure below. This line is tangent to the graph of $E(x)=e^x$ at $x=0.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = eˣ for x from −1 to about 0.92, rising from about (−1, 0.37) through (0, 1) to a height of 2.5, and the line y = x + 1 from (−1, 0) to about (0.98, 1.98). The line touches the curve at (0, 1) and lies below it everywhere else.","xMin":-1.15,"xMax":1.15,"yMin":0,"yMax":2.7,"xUnit":120,"yUnit":60,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.5,"xMarks":[{"at":-0.75},{"at":-0.25},{"at":0.25},{"at":0.75}],"curves":[{"kind":"exp","b":2.718281828459045,"from":-1,"to":0.9163,"arrows":false}],"segments":[{"from":[-1,0],"to":[0.98,1.98]}],"texts":[{"at":[0.98,2.6],"text":"eˣ","italic":true,"anchor":"start"},{"at":[1.03,1.98],"text":"x + 1","italic":true,"anchor":"start"}],"yTickOffset":14}
{{< /apfigure >}}

*The tangent line to $E(x)=e^x$ at $x=0$ has slope $1.$*

Now that we have laid out our basic assumptions, we begin our investigation by exploring the derivative of $B(x)=b^x,$ $b>0.$ Recall that we have assumed that $B'(0)$ exists. By applying the limit definition to the derivative we conclude that

$$B'(0)=\lim\limits_{h\to0}\tfrac{b^{0+h}-b^0}{h}=\lim\limits_{h\to0}\tfrac{b^h-1}{h}.$$

Turning to $B'(x),$ we obtain the following.

$$\begin{array}{rcll}B'(x)&=&\lim\limits_{h\to0}\tfrac{b^{x+h}-b^x}{h}&\quad\text{Apply the limit definition of the derivative.}\\[8pt] &=&\lim\limits_{h\to0}\tfrac{b^xb^h-b^x}{h}&\quad\text{Note that }b^{x+h}=b^xb^h.\\[8pt] &=&\lim\limits_{h\to0}\tfrac{b^x(b^h-1)}{h}&\quad\text{Factor out }b^x.\\[8pt] &=&b^x\lim\limits_{h\to0}\tfrac{b^h-1}{h}&\quad\text{Apply a property of limits.}\\[8pt] &=&b^xB'(0)&\quad\text{Use }B'(0)=\lim\limits_{h\to0}\tfrac{b^{0+h}-b^0}{h}=\lim\limits_{h\to0}\tfrac{b^h-1}{h}.\end{array}$$

We see that on the basis of the assumption that $B(x)=b^x$ is differentiable at $0,$ $B(x)$ is not only differentiable everywhere, but its derivative is

$$B'(x)=b^xB'(0).$$

For $E(x)=e^x,$ $E'(0)=1.$ Thus, we have $E'(x)=e^x.$ (The value of $B'(0)$ for an arbitrary function of the form $B(x)=b^x,$ $b>0,$ will be derived later.)

{{< callout type="info" >}}
**Derivative of the Natural Exponential Function.** Let $E(x)=e^x$ be the natural exponential function. Then

$$E'(x)=e^x.$$

In general,

$$\tfrac{d}{dx}\left(e^{g(x)}\right)=e^{g(x)}g'(x).$$
{{< /callout >}}

### Example: Derivative of an Exponential Function

Find the derivative of $f(x)=e^{\tan(2x)}.$

**Solution**

Using the derivative formula and the chain rule,

$$\begin{array}{rcl}f'(x)&=&e^{\tan(2x)}\tfrac{d}{dx}(\tan(2x))\\[8pt] &=&e^{\tan(2x)}\sec^2(2x)\cdot2.\end{array}$$

### Example: Combining Differentiation Rules

Find the derivative of $y=\tfrac{e^{x^2}}{x}.$

**Solution**

Use the derivative of the natural exponential function, the quotient rule, and the chain rule.

$$\begin{array}{rcll}y'&=&\tfrac{\left(e^{x^2}\cdot2\right)x\cdot x-1\cdot e^{x^2}}{x^2}&\quad\text{Apply the quotient rule.}\\[8pt] &=&\tfrac{e^{x^2}\left(2x^2-1\right)}{x^2}&\quad\text{Simplify.}\end{array}$$

{{< fillin
  question="Find the derivative of $h(x)=xe^{2x}.$"
  answer="e^{2x}+2xe^{2x}"
  answerDisplay="$h'(x)=e^{2x}+2xe^{2x}$"
  hint="Don’t forget to use the product rule."
>}}

### Example: Applying the Natural Exponential Function

A colony of mosquitoes has an initial population of 1,000. After $t$ days, the population is given by $A(t)=1{,}000e^{0.3t}.$ Show that the ratio of the rate of change of the population, $A'(t),$ to the population, $A(t),$ is constant.

**Solution**

First find $A'(t).$ By using the chain rule, we have $A'(t)=300e^{0.3t}.$ Thus, the ratio of the rate of change of the population to the population is given by

$$\tfrac{A'(t)}{A(t)}=\tfrac{300e^{0.3t}}{1{,}000e^{0.3t}}=0.3.$$

The ratio of the rate of change of the population to the population is the constant $0.3.$

{{< fillin
  question="If $A(t)=1{,}000e^{0.3t}$ describes the mosquito population after $t$ days, as in the preceding example, what is the rate of change of $A(t)$ after 4 days? Round to the nearest whole number."
  answer="996"
  answerForm="decimal"
  answerDisplay="$A'(4)\approx996$"
  hint="Find $A'(4).$"
>}}

## Derivative of the Logarithmic Function

Now that we have the derivative of the natural exponential function, we can use implicit differentiation to find the derivative of its inverse, the natural logarithmic function.

{{< callout type="info" >}}
**The Derivative of the Natural Logarithmic Function.** If $x>0$ and $y=\ln x,$ then

$$\tfrac{dy}{dx}=\tfrac{1}{x}.$$

More generally, let $g(x)$ be a differentiable function. For all values of $x$ for which $g(x)>0,$ the derivative of $h(x)=\ln(g(x))$ is given by

$$h'(x)=\tfrac{1}{g(x)}g'(x).$$
{{< /callout >}}

**Proof**

If $x>0$ and $y=\ln x,$ then $e^y=x.$ Differentiating both sides of this equation results in the equation

$$e^y\tfrac{dy}{dx}=1.$$

Solving for $\tfrac{dy}{dx}$ yields

$$\tfrac{dy}{dx}=\tfrac{1}{e^y}.$$

Finally, we substitute $x=e^y$ to obtain

$$\tfrac{dy}{dx}=\tfrac{1}{x}.$$

We may also derive this result by applying the inverse function theorem, as follows. Since $y=g(x)=\ln x$ is the inverse of $f(x)=e^x,$ by applying the inverse function theorem we have

$$\tfrac{dy}{dx}=\tfrac{1}{f'(g(x))}=\tfrac{1}{e^{\ln x}}=\tfrac{1}{x}.$$

Using this result and applying the chain rule to $h(x)=\ln(g(x))$ yields

$$h'(x)=\tfrac{1}{g(x)}g'(x).$$

□

The graph of $y=\ln x$ and its derivative $\tfrac{dy}{dx}=\tfrac{1}{x}$ are shown in the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = ln x and its derivative y′ = 1/x for x from about 0.35 to 6. The curve y = ln x rises from below the x-axis, crosses it at x = 1, and keeps rising more and more slowly to about 1.8 at x = 6. The curve y′ = 1/x falls steeply from a height of 3 near the y-axis, crosses ln x near x = 1.8, and levels off toward the x-axis, staying above it.","xMin":-0.3,"xMax":6.5,"yMin":-1.2,"yMax":3.3,"xUnit":44,"yUnit":44,"grid":false,"tickLabels":true,"curves":[{"kind":"log","b":2.718281828459045,"from":0.3679,"to":6,"arrows":false},{"kind":"reciprocal","from":0.3333,"to":6,"arrows":false}],"texts":[{"at":[6.15,1.95],"text":"y = ln x","italic":true,"anchor":"start"},{"at":[6.15,0.75],"text":"y′ = 1/x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The function $y=\ln x$ is increasing on $(0,+\infty).$ Its derivative $y'=\tfrac{1}{x}$ is greater than zero on $(0,+\infty).$*

### Example: Taking a Derivative of a Natural Logarithm

Find the derivative of $f(x)=\ln\left(x^3+3x-4\right).$

**Solution**

Use $h'(x)=\tfrac{1}{g(x)}g'(x)$ directly.

$$\begin{array}{rcll}f'(x)&=&\tfrac{1}{x^3+3x-4}\cdot\left(3x^2+3\right)&\quad\text{Use }g(x)=x^3+3x-4\text{ in }h'(x)=\tfrac{1}{g(x)}g'(x).\\[8pt] &=&\tfrac{3x^2+3}{x^3+3x-4}&\quad\text{Rewrite.}\end{array}$$

### Example: Using Properties of Logarithms in a Derivative

Find the derivative of $f(x)=\ln\left(\tfrac{x^2\sin x}{2x+1}\right).$

**Solution**

At first glance, taking this derivative appears rather complicated. However, by using the properties of logarithms prior to finding the derivative, we can make the problem much simpler.

$$\begin{array}{rcll}f(x)&=&\ln\left(\tfrac{x^2\sin x}{2x+1}\right)=2\ln x+\ln(\sin x)-\ln(2x+1)&\quad\kern-5pt\begin{array}{l}\text{Apply properties}\\[2pt] \text{of logarithms.}\\[7pt]\end{array}\\[8pt] f'(x)&=&\tfrac{2}{x}+\cot x-\tfrac{2}{2x+1}&\quad\kern-5pt\begin{array}{l}\text{Apply sum rule and}\\[2pt] h'(x)=\tfrac{1}{g(x)}g'(x).\end{array}\end{array}$$

{{< fillin
  question="Differentiate: $f(x)=\ln(3x+2)^5.$"
  answer="\frac{15}{3x+2}"
  answerDisplay="$f'(x)=\tfrac{15}{3x+2}$"
  hint="Use a property of logarithms to simplify before taking the derivative."
>}}

Now that we can differentiate the natural logarithmic function, we can use this result to find the derivatives of $y=\log_bx$ and $y=b^x$ for $b>0,$ $b\ne1.$

{{< callout type="info" >}}
**Derivatives of General Exponential and Logarithmic Functions.** Let $b>0,$ $b\ne1,$ and let $g(x)$ be a differentiable function.

1. If $y=\log_bx,$ then

   $$\tfrac{dy}{dx}=\tfrac{1}{x\ln b}.$$

   More generally, if $h(x)=\log_b(g(x)),$ then for all values of $x$ for which $g(x)>0,$

   $$h'(x)=\tfrac{g'(x)}{g(x)\ln b}.$$

2. If $y=b^x,$ then

   $$\tfrac{dy}{dx}=b^x\ln b.$$

   More generally, if $h(x)=b^{g(x)},$ then

   $$h'(x)=b^{g(x)}g'(x)\ln b.$$
{{< /callout >}}

**Proof**

If $y=\log_bx,$ then $b^y=x.$ It follows that $\ln\left(b^y\right)=\ln x.$ Thus $y\ln b=\ln x.$ Solving for $y,$ we have $y=\tfrac{\ln x}{\ln b}.$ Differentiating and keeping in mind that $\ln b$ is a constant, we see that

$$\tfrac{dy}{dx}=\tfrac{1}{x\ln b}.$$

The derivative $h'(x)=\tfrac{g'(x)}{g(x)\ln b}$ now follows from the chain rule.

If $y=b^x,$ then $\ln y=x\ln b.$ Using implicit differentiation, again keeping in mind that $\ln b$ is constant, it follows that $\tfrac{1}{y}\tfrac{dy}{dx}=\ln b.$ Solving for $\tfrac{dy}{dx}$ and substituting $y=b^x,$ we see that

$$\tfrac{dy}{dx}=y\ln b=b^x\ln b.$$

The more general derivative, $h'(x)=b^{g(x)}g'(x)\ln b,$ follows from the chain rule.

□

### Example: Applying Derivative Formulas

Find the derivative of $h(x)=\tfrac{3^x}{3^x+2}.$

**Solution**

Use the quotient rule and the derivatives of general exponential and logarithmic functions above.

$$\begin{array}{rcll}h'(x)&=&\tfrac{3^x\ln3\left(3^x+2\right)-3^x\ln3\left(3^x\right)}{\left(3^x+2\right)^2}&\quad\text{Apply the quotient rule.}\\[8pt] &=&\tfrac{2\cdot3^x\ln3}{\left(3^x+2\right)^2}&\quad\text{Simplify.}\end{array}$$

### Example: Finding the Slope of a Tangent Line

Find the slope of the line tangent to the graph of $y=\log_2(3x+1)$ at $x=1.$

**Solution**

To find the slope, we must evaluate $\tfrac{dy}{dx}$ at $x=1.$ Using $h'(x)=\tfrac{g'(x)}{g(x)\ln b},$ we see that

$$\tfrac{dy}{dx}=\tfrac{3}{(3x+1)\ln2}.$$

By evaluating the derivative at $x=1,$ we see that the tangent line has slope

$$\left.\tfrac{dy}{dx}\right|_{x=1}=\tfrac{3}{4\ln2}=\tfrac{3}{\ln16}.$$

{{< fillin
  question="Find the slope for the line tangent to $y=3^x$ at $x=2.$ Enter the exact value."
  answer="9\ln3"
  answerForm="exact-log"
  answerDisplay="$9\ln(3)$"
  hint="Evaluate the derivative at $x=2.$"
>}}

## Logarithmic Differentiation

At this point, we can take derivatives of functions of the form $y=(g(x))^n$ for certain values of $n,$ as well as functions of the form $y=b^{g(x)},$ where $b>0$ and $b\ne1.$ Unfortunately, we still do not know the derivatives of functions such as $y=x^x$ or $y=x^{\pi}.$ These functions require a technique called **logarithmic differentiation**, which allows us to differentiate any function of the form $h(x)=g(x)^{f(x)}.$ It can also be used to convert a very complex differentiation problem into a simpler one, such as finding the derivative of $y=\tfrac{x\sqrt{2x+1}}{e^x\sin^3x}.$ We outline this technique in the following problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Using Logarithmic Differentiation**

1. To differentiate $y=h(x)$ using logarithmic differentiation, take the natural logarithm of both sides of the equation to obtain $\ln y=\ln(h(x)).$
2. Use properties of logarithms to expand $\ln(h(x))$ as much as possible.
3. Differentiate both sides of the equation. On the left we will have $\tfrac{1}{y}\tfrac{dy}{dx}.$
4. Multiply both sides of the equation by $y$ to solve for $\tfrac{dy}{dx}.$
5. Replace $y$ by $h(x).$
{{< /callout >}}

### Example: Using Logarithmic Differentiation

Find the derivative of $y=\left(2x^4+1\right)^{\tan x}.$

**Solution**

Use logarithmic differentiation to find this derivative.

$$\begin{array}{rcll}\ln y&=&\ln\left(2x^4+1\right)^{\tan x}&\quad\kern-5pt\begin{array}{l}\text{Step 1. Take the natural}\\[2pt] \text{logarithm of both sides.}\\[7pt]\end{array}\\[8pt] \ln y&=&\tan x\ln\left(2x^4+1\right)&\quad\kern-5pt\begin{array}{l}\text{Step 2. Expand using}\\[2pt] \text{properties of logarithms.}\\[7pt]\end{array}\\[8pt] \tfrac{1}{y}\tfrac{dy}{dx}&=&\sec^2x\ln\left(2x^4+1\right)+\tfrac{8x^3}{2x^4+1}\cdot\tan x&\quad\kern-5pt\begin{array}{l}\text{Step 3. Differentiate both}\\[2pt] \text{sides. Use the product rule}\\[2pt] \text{on the right.}\\[7pt]\end{array}\\[8pt] \tfrac{dy}{dx}&=&y\cdot\left(\sec^2x\ln\left(2x^4+1\right)+\tfrac{8x^3}{2x^4+1}\cdot\tan x\right)&\quad\kern-5pt\begin{array}{l}\text{Step 4. Multiply by }y\\[2pt] \text{on both sides.}\\[7pt]\end{array}\\[8pt] \tfrac{dy}{dx}&=&\left(2x^4+1\right)^{\tan x}&\quad\kern-5pt\begin{array}{l}\text{Step 5. Substitute}\\[2pt] y=\left(2x^4+1\right)^{\tan x}.\\[7pt]\end{array}\\[4pt] &&\quad\cdot\left(\sec^2x\ln\left(2x^4+1\right)+\tfrac{8x^3}{2x^4+1}\cdot\tan x\right)&\end{array}$$

### Example: Using Logarithmic Differentiation

Find the derivative of $y=\tfrac{x\sqrt{2x+1}}{e^x\sin^3x}.$

**Solution**

This problem really makes use of the properties of logarithms and the differentiation rules given in this chapter.

$$\begin{array}{rcll}\ln y&=&\ln\tfrac{x\sqrt{2x+1}}{e^x\sin^3x}&\quad\kern-5pt\begin{array}{l}\text{Step 1. Take the natural}\\[2pt] \text{logarithm of both sides.}\\[7pt]\end{array}\\[8pt] \ln y&=&\ln x+\tfrac{1}{2}\ln(2x+1)-x\ln e-3\ln\sin x&\quad\kern-5pt\begin{array}{l}\text{Step 2. Expand using}\\[2pt] \text{properties of logarithms.}\\[7pt]\end{array}\\[8pt] \tfrac{1}{y}\tfrac{dy}{dx}&=&\tfrac{1}{x}+\tfrac{1}{2x+1}-1-3\tfrac{\cos x}{\sin x}&\quad\kern-5pt\begin{array}{l}\text{Step 3. Differentiate}\\[2pt] \text{both sides.}\\[7pt]\end{array}\\[8pt] \tfrac{dy}{dx}&=&y\left(\tfrac{1}{x}+\tfrac{1}{2x+1}-1-3\cot x\right)&\quad\kern-5pt\begin{array}{l}\text{Step 4. Multiply by }y\\[2pt] \text{on both sides.}\\[7pt]\end{array}\\[8pt] \tfrac{dy}{dx}&=&\tfrac{x\sqrt{2x+1}}{e^x\sin^3x}\left(\tfrac{1}{x}+\tfrac{1}{2x+1}-1-3\cot x\right)&\quad\kern-5pt\begin{array}{l}\text{Step 5. Substitute}\\[2pt] y=\tfrac{x\sqrt{2x+1}}{e^x\sin^3x}.\end{array}\end{array}$$

### Example: Extending the Power Rule

Find the derivative of $y=x^r$ where $r$ is an arbitrary real number.

**Solution**

The process is the same as in the previous example, though with fewer complications.

$$\begin{array}{rcll}\ln y&=&\ln x^r&\quad\text{Step 1. Take the natural logarithm of both sides.}\\[8pt] \ln y&=&r\ln x&\quad\text{Step 2. Expand using properties of logarithms.}\\[8pt] \tfrac{1}{y}\tfrac{dy}{dx}&=&r\tfrac{1}{x}&\quad\text{Step 3. Differentiate both sides.}\\[8pt] \tfrac{dy}{dx}&=&y\tfrac{r}{x}&\quad\text{Step 4. Multiply by }y\text{ on both sides.}\\[8pt] \tfrac{dy}{dx}&=&x^r\tfrac{r}{x}&\quad\text{Step 5. Substitute }y=x^r.\\[8pt] \tfrac{dy}{dx}&=&rx^{r-1}&\quad\text{Simplify.}\end{array}$$

{{< fillin
  question="Use logarithmic differentiation to find the derivative of $y=x^x.$"
  answer="x^x(1+\ln x)"
  answerDisplay="$\tfrac{dy}{dx}=x^x(1+\ln x)$"
  hint="Follow the problem solving strategy."
>}}

{{< fillin
  question="Find the derivative of $y=(\tan x)^{\pi}.$"
  answer="\pi(\tan x)^{\pi-1}\sec^2x"
  answerDisplay="$y'=\pi(\tan x)^{\pi-1}\sec^2x$"
  hint="Use the result from the example on extending the power rule above."
>}}

## Key concepts

- On the basis of the assumption that the exponential function $y=b^x,$ $b>0$ is continuous everywhere and differentiable at $0,$ this function is differentiable everywhere and there is a formula for its derivative.
- We can use a formula to find the derivative of $y=\ln x,$ and the relationship $\log_bx=\tfrac{\ln x}{\ln b}$ allows us to extend our differentiation formulas to include logarithms with arbitrary bases.
- Logarithmic differentiation allows us to differentiate functions of the form $y=g(x)^{f(x)}$ or very complex functions by taking the natural logarithm of both sides and exploiting the properties of logarithms before differentiating.

## Key equations

| | |
| :--- | :--- |
| **Derivative of the natural exponential function** | $\tfrac{d}{dx}\left(e^{g(x)}\right)=e^{g(x)}g'(x)$ |
| **Derivative of the natural logarithmic function** | $\tfrac{d}{dx}(\ln g(x))=\tfrac{1}{g(x)}g'(x)$ |
| **Derivative of the general exponential function** | $\tfrac{d}{dx}\left(b^{g(x)}\right)=b^{g(x)}g'(x)\ln b$ |
| **Derivative of the general logarithmic function** | $\tfrac{d}{dx}(\log_bg(x))=\tfrac{g'(x)}{g(x)\ln b}$ |

## Key terms

- **logarithmic differentiation** — is a technique that allows us to differentiate a function by first taking the natural logarithm of both sides of an equation, applying properties of logarithms to simplify the equation, and differentiating implicitly

## Practice

### Find the derivative of exponential functions

{{< fillin
  question="Find $f'(x)$ for $f(x)=x^2e^x.$"
  answer="2xe^x+x^2e^x"
  answerDisplay="$f'(x)=2xe^x+x^2e^x$"
  hint="Use the product rule with $\tfrac{d}{dx}\left(e^x\right)=e^x.$"
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=e^{x^3\ln x}.$"
  answer="e^{x^3\ln x}(3x^2\ln x+x^2)"
  answerDisplay="$f'(x)=e^{x^3\ln x}\left(3x^2\ln x+x^2\right)$"
  hint="Use $\tfrac{d}{dx}\left(e^{g(x)}\right)=e^{g(x)}g'(x)$ with $g(x)=x^3\ln x,$ and find $g'(x)$ with the product rule."
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=\tfrac{e^x-e^{-x}}{e^x+e^{-x}}.$"
  answer="\frac{4}{(e^x+e^{-x})^2}"
  answerDisplay="$f'(x)=\tfrac{4}{\left(e^x+e^{-x}\right)^2}$"
  hint="Use the quotient rule, with $\tfrac{d}{dx}\left(e^{-x}\right)=-e^{-x},$ and expand the squares in the numerator."
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=2^{4x}+4x^2.$"
  answer="2^{4x+2}\cdot\ln2+8x"
  answerDisplay="$f'(x)=2^{4x+2}\cdot\ln2+8x$"
  hint="Use $\tfrac{d}{dx}\left(b^{g(x)}\right)=b^{g(x)}g'(x)\ln b$ on the first term and the power rule on the second."
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=x^{\pi}\cdot\pi^x.$"
  answer="\pi x^{\pi-1}\cdot\pi^x+x^{\pi}\cdot\pi^x\ln\pi"
  answerDisplay="$f'(x)=\pi x^{\pi-1}\cdot\pi^x+x^{\pi}\cdot\pi^x\ln\pi$"
  hint="Use the product rule: $x^{\pi}$ is a power of $x,$ and $\pi^x$ is an exponential function with base $\pi.$"
>}}

{{< fillin
  question="Find an equation of the line that is normal to the graph of $f(x)=x\cdot5^x$ at the point where $x=1.$ Enter the equation in the form $y=mx+b$ with exact coefficients."
  answer="y=\frac{-1}{5+5\ln5}x+(5+\frac{1}{5+5\ln5})"
  answerForm="solved:y"
  answerDisplay="$y=\tfrac{-1}{5+5\ln5}x+\left(5+\tfrac{1}{5+5\ln5}\right)$"
  hint="The normal line is perpendicular to the tangent line: find $f(1)$ and $f'(1),$ and use the slope $-\tfrac{1}{f'(1)}$ through the point $(1,f(1)).$"
>}}

The population of Toledo, Ohio, in 2000 was approximately 500,000. Assume the population is increasing at a rate of 5% per year, and let $t$ be the number of years after 2000.

{{< fillin
  question="Write the exponential function that relates the total population as a function of $t.$ Enter the function in the form $P(t)=ab^t.$"
  answer="500000(1.05)^t"
  answerForm="exponential-model"
  answerDisplay="$P=500{,}000(1.05)^t$"
  hint="A population that grows by the same percent each year is multiplied by the same factor each year; start from the population in 2000."
>}}

{{< fillin
  question="Determine the rate at which the population is increasing in $t$ years, and use it to determine the rate at which the population is increasing in 10 years, in individuals per year. Round to the nearest whole number."
  answer="39737"
  answerForm="decimal"
  answerDisplay="$39{,}737$ individuals per year"
  hint="Differentiate the population function with $\tfrac{d}{dt}\left(b^t\right)=b^t\ln b,$ then evaluate the derivative at $t=10.$"
>}}

The number of cases of influenza in New York City from the beginning of 1960 to the beginning of 1964 is modeled by the function $N(t)=5.3e^{0.093t^2-0.87t},$ $(0\le t\le4),$ where $N(t)$ gives the number of cases (in thousands) and $t$ is measured in years, with $t=0$ corresponding to the beginning of 1960.

{{< fillin
  question="Evaluate $N(4).$ Round to three decimal places."
  answer="0.723"
  answerForm="decimal"
  answerDisplay="$N(4)\approx0.723,$ about 723 cases"
  hint="Substitute $t=4$ into the exponent first, then evaluate the exponential."
>}}

{{< fillin
  question="Evaluate $N'(0).$"
  answer="-4.611"
  answerForm="decimal-or-fraction"
  answerDisplay="$N'(0)=-4.611$"
  hint="Differentiate with $\tfrac{d}{dt}\left(e^{g(t)}\right)=e^{g(t)}g'(t),$ then substitute $t=0.$"
>}}

{{< fillin
  question="Evaluate $N'(3).$ Round to four decimal places."
  answer="-0.2808"
  answerForm="decimal"
  answerDisplay="$N'(3)\approx-0.2808$"
  hint="Differentiate with $\tfrac{d}{dt}\left(e^{g(t)}\right)=e^{g(t)}g'(t),$ then substitute $t=3.$"
>}}

{{< multiplechoice
  question="What does the value of $N'(0)$ indicate about the disease in New York City?"
  answer="At the beginning of 1960, the number of cases of the disease was decreasing, and $N'(0)$ is measured in thousands of cases per year."
  hint="Check what the sign of a derivative says about the quantity, and what the units of a rate of change are."
>}}
At the beginning of 1960, the number of cases of the disease was increasing, and $N'(0)$ is measured in thousands of cases per year.
At the beginning of 1960, the number of cases of the disease was decreasing, and $N'(0)$ is measured in years per thousand cases.
At the beginning of 1960, the number of cases of the disease was decreasing, and $N'(0)$ is measured in thousands of cases per year.
At the beginning of 1960, the number of cases of the disease was increasing, and $N'(0)$ is measured in years per thousand cases.
{{< /multiplechoice >}}

### Find the derivative of logarithmic functions

{{< fillin
  question="Find $f'(x)$ for $f(x)=\ln\sqrt{5x-7}.$"
  answer="\frac{5}{2(5x-7)}"
  answerDisplay="$f'(x)=\tfrac{5}{2(5x-7)}$"
  hint="Use a property of logarithms to write $\ln\sqrt{5x-7}$ as a multiple of $\ln(5x-7)$ before taking the derivative."
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=\log(\sec x).$"
  answer="\frac{\tan x}{\ln10}"
  answerDisplay="$f'(x)=\tfrac{\tan x}{\ln10}$"
  hint="The base of $\log$ is $10;$ use $h'(x)=\tfrac{g'(x)}{g(x)\ln b}$ with $\tfrac{d}{dx}(\sec x)=\sec x\tan x.$"
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=2^x\cdot\log_37^{x^2-4}.$"
  answer="2^x\cdot\ln2\cdot\log_3 7^{x^2-4}+2^x\cdot\frac{2x\ln7}{\ln3}"
  answerDisplay="$f'(x)=2^x\cdot\ln2\cdot\log_37^{x^2-4}+2^x\cdot\tfrac{2x\ln7}{\ln3}$"
  hint="Use the product rule; a property of logarithms writes $\log_37^{x^2-4}$ as $\left(x^2-4\right)\log_37$ before you differentiate it."
>}}

### Use logarithmic differentiation to determine the derivative of a function

{{< fillin
  question="Use logarithmic differentiation to find $\tfrac{dy}{dx}$ for $y=(\sin2x)^{4x}.$"
  answer="(\sin2x)^{4x}[4\cdot\ln(\sin2x)+8x\cdot\cot2x]"
  answerDisplay="$\tfrac{dy}{dx}=(\sin2x)^{4x}[4\cdot\ln(\sin2x)+8x\cdot\cot2x]$"
  hint="Take the natural logarithm of both sides, expand with a property of logarithms, and differentiate the right side with the product rule."
>}}

{{< fillin
  question="Use logarithmic differentiation to find $\tfrac{dy}{dx}$ for $y=x^{\log_2x}.$"
  answer="x^{\log_2x}\cdot\frac{2\ln x}{x\ln2}"
  answerDisplay="$\tfrac{dy}{dx}=x^{\log_2x}\cdot\tfrac{2\ln x}{x\ln2}$"
  hint="Take the natural logarithm of both sides and write $\log_2x=\tfrac{\ln x}{\ln2}$ before differentiating."
>}}

{{< fillin
  question="Use logarithmic differentiation to find $\tfrac{dy}{dx}$ for $y=x^{\cot x}.$"
  answer="x^{\cot x}\cdot[-\csc^2x\cdot\ln x+\frac{\cot x}{x}]"
  answerDisplay="$\tfrac{dy}{dx}=x^{\cot x}\cdot\left[-\csc^2x\cdot\ln x+\tfrac{\cot x}{x}\right]$"
  hint="Take the natural logarithm of both sides, expand with a property of logarithms, and differentiate the right side with the product rule."
>}}

{{< fillin
  question="Use logarithmic differentiation to find $\tfrac{dy}{dx}$ for $y=x^{-1/2}\left(x^2+3\right)^{2/3}(3x-4)^4.$"
  answer="x^{-1/2}(x^2+3)^{2/3}(3x-4)^4\cdot[\frac{-1}{2x}+\frac{4x}{3(x^2+3)}+\frac{12}{3x-4}]"
  answerDisplay="$\tfrac{dy}{dx}=x^{-1/2}\left(x^2+3\right)^{2/3}(3x-4)^4\cdot\left[\tfrac{-1}{2x}+\tfrac{4x}{3\left(x^2+3\right)}+\tfrac{12}{3x-4}\right]$"
  hint="Take the natural logarithm of both sides and expand it into a sum of three logarithms before differentiating."
>}}

Consider the function $y=x^{1/x}$ for $x>0.$

{{< fillin
  question="Determine the points on the graph where the tangent line is horizontal. Enter the $x$-coordinate. Enter the exact value."
  answer="e"
  answerForm="single-term"
  answerDisplay="$x=e\approx2.718$"
  hint="Find $y'$ by logarithmic differentiation and set it equal to zero; $x^{1/x}$ is never zero."
>}}

{{< fillin
  question="Determine the points on the graph where $y'>0.$ Enter the open interval in interval notation, with exact endpoints."
  answer="(0,e)"
  answerForm="no-like-terms"
  answerDisplay="$(0,e)$"
  hint="Find $y'$ by logarithmic differentiation; for $x>0$ only one of its factors can change sign, so find where that factor is positive and where it is negative."
>}}

{{< fillin
  question="Determine the points on the graph where $y'<0.$ Enter the open interval in interval notation, with exact endpoints."
  answer="(e,\infty)"
  answerForm="no-like-terms"
  answerDisplay="$(e,\infty)$"
  hint="Find $y'$ by logarithmic differentiation; for $x>0$ only one of its factors can change sign, so find where that factor is positive and where it is negative."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 3.9: Derivatives of Exponential and Logarithmic Functions](https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window and drawn in one color; the graphs of $2^x,$ $2.7^x,$ $2.8^x,$ and $3^x$ are drawn with the $x$-axis along the bottom edge of the window, without the source's axis-break mark. Equation numbers are dropped, and cross-references to numbered figures, equations, theorems, and examples are reworded to point to them in place or to write the equation out; in the proof of the derivatives of general exponential and logarithmic functions, the derivative said to follow from the chain rule is written as the general formula $h'(x)=\tfrac{g'(x)}{g(x)\ln b},$ where the source points to the formula for $\log_bx$ just derived, the stray comma in “If, $y=\log_bx$” is removed, and the missing comma after $A(t)$ in the mosquito example is supplied. The two pointers to the chapter the source calls Introduction to Functions and Graphs name and link the section of this site that holds the material. Each checkpoint is an interactive component; the mosquito checkpoint asks for its rate rounded to the nearest whole number, the slope checkpoint asks for the exact value, and the hint that points to the example on extending the power rule names it. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the normal-line exercise asks for the equation and not the graph; the Toledo exercise says what $t$ counts, which the source leaves unstated, and asks for the exponential function and the rate in 10 years, with the rate in $t$ years, whose printed coefficient is rounded, folded into the second item; the influenza exercise asks for $N(4),$ $N'(0),$ and $N'(3)$ and for what $N'(0)$ indicates, as a choice among descriptions, while the descriptions of $N(0),$ $N(4),$ and $N'(3)$ are not asked; for $y=x^{1/x},$ the point with a horizontal tangent is asked as its $x$-coordinate and the sets where $y'>0$ and $y'<0$ in interval notation. The exercises that need curve-fitting software (the New York City population table) are not asked.</small>
