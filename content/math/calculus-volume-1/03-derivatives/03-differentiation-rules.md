---
title: Differentiation Rules
description: >-
  The constant, power, sum, difference, constant multiple, product, and
  quotient rules for finding derivatives, the power rule extended to negative
  exponents, and combining the rules to differentiate polynomials and rational
  functions — adapted from OpenStax Calculus Volume 1, Section 3.3.
source_section: "3.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- State the constant, constant multiple, and power rules.
- Apply the sum and difference rules to combine derivatives.
- Use the product rule for finding the derivative of a product of functions.
- Use the quotient rule for finding the derivative of a quotient of functions.
- Extend the power rule to functions with negative exponents.
- Combine the differentiation rules to find the derivative of a polynomial or rational function.
{{< /callout >}}

Finding derivatives of functions by using the definition of the derivative can be a lengthy and, for certain functions, a rather challenging process. For example, previously we found that $\tfrac{d}{dx}\left(\sqrt{x}\right)=\tfrac{1}{2\sqrt{x}}$ by using a process that involved multiplying an expression by a conjugate prior to evaluating a limit. The process that we could use to evaluate $\tfrac{d}{dx}\left(\sqrt[3]{x}\right)$ using the definition, while similar, is more complicated. In this section, we develop rules for finding derivatives that allow us to bypass this process. We begin with the basics.

## The Basic Rules

The functions $f(x)=c$ and $g(x)=x^n$ where $n$ is a positive integer are the building blocks from which all polynomials and rational functions are constructed. To find derivatives of polynomials and rational functions efficiently without resorting to the limit definition of the derivative, we must first develop formulas for differentiating these basic functions.

## The Constant Rule

We first apply the limit definition of the derivative to find the derivative of the constant function, $f(x)=c.$ For this function, both $f(x)=c$ and $f(x+h)=c,$ so we obtain the following result:

$$\begin{array}{rcl}f'(x)&=&\lim\limits_{h\to0}\tfrac{f(x+h)-f(x)}{h}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{c-c}{h}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{0}{h}\\[10pt] &=&\lim\limits_{h\to0}0=0.\end{array}$$

The rule for differentiating constant functions is called the **constant rule**. It states that the derivative of a constant function is zero; that is, since a constant function is a horizontal line, the slope, or the rate of change, of a constant function is $0.$ We restate this rule in the following theorem.

{{< callout type="info" >}}
**The Constant Rule.** Let $c$ be a constant.

If $f(x)=c,$ then $f'(x)=0.$

Alternatively, we may express this rule as

$$\tfrac{d}{dx}(c)=0.$$
{{< /callout >}}

### Example: Applying the Constant Rule

Find the derivative of $f(x)=8.$

**Solution**

This is just a one-step application of the rule:

$$f'(x)=0.$$

{{< fillin
  question="Find the derivative of $g(x)=-3.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$g'(x)=0$"
  hint="Use the preceding example as a guide."
>}}

## The Power Rule

We have shown that

$$\tfrac{d}{dx}\left(x^2\right)=2x\quad\text{and}\quad\tfrac{d}{dx}\left(x^{1/2}\right)=\tfrac{1}{2}x^{-1/2}.$$

At this point, you might see a pattern beginning to develop for derivatives of the form $\tfrac{d}{dx}\left(x^n\right).$ We continue our examination of derivative formulas by differentiating power functions of the form $f(x)=x^n$ where $n$ is a positive integer. We develop formulas for derivatives of this type of function in stages, beginning with positive integer powers. Before stating and proving the general rule for derivatives of functions of this form, we take a look at a specific case, $\tfrac{d}{dx}\left(x^3\right).$ As we go through this derivation, note that the technique used in this case is essentially the same as the technique used to prove the general case.

### Example: Differentiating $x^3$

Find $\tfrac{d}{dx}\left(x^3\right).$

**Solution**

$$\begin{array}{rcll}\tfrac{d}{dx}\left(x^3\right)&=&\lim\limits_{h\to0}\tfrac{(x+h)^3-x^3}{h}&\\[8pt] &=&\lim\limits_{h\to0}\tfrac{x^3+3x^2h+3xh^2+h^3-x^3}{h}&\quad\kern-5pt\begin{array}{l}\text{Notice that the first term in the}\\[2pt] \text{expansion of }(x+h)^3\text{ is }x^3\text{ and}\\[2pt] \text{the second term is }3x^2h.\text{ All other}\\[2pt] \text{terms contain powers of }h\text{ that are}\\[2pt] \text{two or greater.}\\[7pt]\end{array}\\[8pt] &=&\lim\limits_{h\to0}\tfrac{3x^2h+3xh^2+h^3}{h}&\quad\kern-5pt\begin{array}{l}\text{In this step the }x^3\text{ terms have been}\\[2pt] \text{canceled, leaving only terms}\\[2pt] \text{containing }h.\\[7pt]\end{array}\\[8pt] &=&\lim\limits_{h\to0}\tfrac{h\left(3x^2+3xh+h^2\right)}{h}&\quad\text{Factor out the common factor of }h.\\[8pt] &=&\lim\limits_{h\to0}\left(3x^2+3xh+h^2\right)&\quad\kern-5pt\begin{array}{l}\text{After canceling the common factor}\\[2pt] \text{of }h,\text{ the only term not}\\[2pt] \text{containing }h\text{ is }3x^2.\\[7pt]\end{array}\\[8pt] &=&3x^2&\quad\text{Let }h\text{ go to }0.\end{array}$$

{{< fillin
  question="Find $\tfrac{d}{dx}\left(x^4\right).$"
  answer="4x^3"
  answerDisplay="$\tfrac{d}{dx}\left(x^4\right)=4x^3$"
  hint="Use $(x+h)^4=x^4+4x^3h+6x^2h^2+4xh^3+h^4$ and follow the procedure outlined in the preceding example."
>}}

As we shall see, the procedure for finding the derivative of the general form $f(x)=x^n$ is very similar. Although it is often unwise to draw general conclusions from specific examples, we note that when we differentiate $f(x)=x^3,$ the power on $x$ becomes the coefficient of $x^2$ in the derivative and the power on $x$ in the derivative decreases by 1. The following theorem states that the **power rule** holds for all positive integer powers of $x.$ We will eventually extend this result to negative integer powers. Later, we will see that this rule may also be extended first to rational powers of $x$ and then to arbitrary powers of $x.$ Be aware, however, that this rule does not apply to functions in which a constant is raised to a variable power, such as $f(x)=3^x.$

{{< callout type="info" >}}
**The Power Rule.** Let $n$ be a positive integer. If $f(x)=x^n,$ then

$$f'(x)=nx^{n-1}.$$

Alternatively, we may express this rule as

$$\tfrac{d}{dx}x^n=nx^{n-1}.$$
{{< /callout >}}

**Proof**

For $f(x)=x^n$ where $n$ is a positive integer, we have

$$f'(x)=\lim\limits_{h\to0}\tfrac{(x+h)^n-x^n}{h}.$$

$$\text{Since }(x+h)^n=x^n+nx^{n-1}h+\binom{n}{2}x^{n-2}h^2+\binom{n}{3}x^{n-3}h^3+\ldots+nxh^{n-1}+h^n,$$

we see that

$$(x+h)^n-x^n=nx^{n-1}h+\binom{n}{2}x^{n-2}h^2+\binom{n}{3}x^{n-3}h^3+\ldots+nxh^{n-1}+h^n.$$

Next, divide both sides by $h$:

$$\tfrac{(x+h)^n-x^n}{h}=\tfrac{nx^{n-1}h+\binom{n}{2}x^{n-2}h^2+\binom{n}{3}x^{n-3}h^3+\ldots+nxh^{n-1}+h^n}{h}.$$

Thus,

$$\tfrac{(x+h)^n-x^n}{h}=nx^{n-1}+\binom{n}{2}x^{n-2}h+\binom{n}{3}x^{n-3}h^2+\ldots+nxh^{n-2}+h^{n-1}.$$

Finally,

$$\begin{array}{rcl}f'(x)&=&\lim\limits_{h\to0}\left(nx^{n-1}+\binom{n}{2}x^{n-2}h+\binom{n}{3}x^{n-3}h^2+\ldots+nxh^{n-2}+h^{n-1}\right)\\[10pt] &=&nx^{n-1}.\end{array}$$

□

### Example: Applying the Power Rule

Find the derivative of the function $f(x)=x^{10}$ by applying the power rule.

**Solution**

Using the power rule with $n=10,$ we obtain

$$f'(x)=10x^{10-1}=10x^9.$$

{{< fillin
  question="Find the derivative of $f(x)=x^7.$"
  answer="7x^6"
  answerDisplay="$f'(x)=7x^6$"
  hint="Use the power rule with $n=7.$"
>}}

## The Sum, Difference, and Constant Multiple Rules

We find our next differentiation rules by looking at derivatives of sums, differences, and constant multiples of functions. Just as when we work with functions, there are rules that make it easier to find derivatives of functions that we add, subtract, or multiply by a constant. These rules are summarized in the following theorem.

{{< callout type="info" >}}
**Sum, Difference, and Constant Multiple Rules.** Let $f(x)$ and $g(x)$ be differentiable functions and $k$ be a constant. Then each of the following equations holds.

**Sum Rule**. The derivative of the sum of a function $f$ and a function $g$ is the same as the sum of the derivative of $f$ and the derivative of $g.$

$$\tfrac{d}{dx}\left(f(x)+g(x)\right)=\tfrac{d}{dx}\left(f(x)\right)+\tfrac{d}{dx}\left(g(x)\right);$$

that is,

$$\text{for }j(x)=f(x)+g(x),\ j'(x)=f'(x)+g'(x).$$

**Difference Rule**. The derivative of the difference of a function $f$ and a function $g$ is the same as the difference of the derivative of $f$ and the derivative of $g$:

$$\tfrac{d}{dx}\left(f(x)-g(x)\right)=\tfrac{d}{dx}\left(f(x)\right)-\tfrac{d}{dx}\left(g(x)\right);$$

that is,

$$\text{for }j(x)=f(x)-g(x),\ j'(x)=f'(x)-g'(x).$$

**Constant Multiple Rule**. The derivative of a constant $k$ multiplied by a function $f$ is the same as the constant multiplied by the derivative:

$$\tfrac{d}{dx}\left(kf(x)\right)=k\tfrac{d}{dx}\left(f(x)\right);$$

that is,

$$\text{for }j(x)=kf(x),\ j'(x)=kf'(x).$$
{{< /callout >}}

**Proof**

We provide only the proof of the sum rule here. The rest follow in a similar manner.

For differentiable functions $f(x)$ and $g(x),$ we set $j(x)=f(x)+g(x).$ Using the limit definition of the derivative we have

$$j'(x)=\lim\limits_{h\to0}\tfrac{j(x+h)-j(x)}{h}.$$

By substituting $j(x+h)=f(x+h)+g(x+h)$ and $j(x)=f(x)+g(x),$ we obtain

$$j'(x)=\lim\limits_{h\to0}\tfrac{\left(f(x+h)+g(x+h)\right)-\left(f(x)+g(x)\right)}{h}.$$

Rearranging and regrouping the terms, we have

$$j'(x)=\lim\limits_{h\to0}\left(\tfrac{f(x+h)-f(x)}{h}+\tfrac{g(x+h)-g(x)}{h}\right).$$

We now apply the sum law for limits and the definition of the derivative to obtain

$$j'(x)=\lim\limits_{h\to0}\left(\tfrac{f(x+h)-f(x)}{h}\right)+\lim\limits_{h\to0}\left(\tfrac{g(x+h)-g(x)}{h}\right)=f'(x)+g'(x).$$

□

### Example: Applying the Constant Multiple Rule

Find the derivative of $g(x)=3x^2$ and compare it to the derivative of $f(x)=x^2.$

**Solution**

We use the power rule directly:

$$g'(x)=\tfrac{d}{dx}\left(3x^2\right)=3\tfrac{d}{dx}\left(x^2\right)=3(2x)=6x.$$

Since $f(x)=x^2$ has derivative $f'(x)=2x,$ we see that the derivative of $g(x)$ is 3 times the derivative of $f(x).$ This relationship is illustrated in the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph of the parabolas g(x) = 3x² and f(x) = x² for x from −0.5 to 2. Both have their lowest point at the origin; g rises three times as steeply, reaching 12 at x = 2, while f reaches 4.","xMin":-0.6,"xMax":2.2,"yMin":-2.5,"yMax":12.5,"xUnit":90,"yUnit":14,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":2,"quadratics":[{"a":3,"from":-0.5,"to":2,"arrows":false},{"a":1,"from":-0.5,"to":2,"arrows":false}],"texts":[{"at":[1.9,6.8],"text":"g(x) = 3x²","italic":true},{"at":[1.8,1.6],"text":"f(x) = x²","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph of the lines g′(x) = 6x and f′(x) = 2x for x up to 2. Both pass through the origin; g′ rises three times as steeply, reaching 12 at x = 2, while f′ reaches 4.","xMin":-0.6,"xMax":2.2,"yMin":-2.5,"yMax":12.5,"xUnit":90,"yUnit":14,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":2,"segments":[{"from":[-0.3333333333,-2],"to":[2,12]},{"from":[-0.27,-0.54],"to":[2,4]}],"texts":[{"at":[1.6,8.3],"text":"g′(x) = 6x","italic":true},{"at":[1.8,2.4],"text":"f′(x) = 2x","italic":true}]}
{{< /apfigure >}}

*The derivative of $g(x)$ is 3 times the derivative of $f(x).$*

### Example: Applying Basic Derivative Rules

Find the derivative of $f(x)=2x^5+7.$

**Solution**

We begin by applying the rule for differentiating the sum of two functions, followed by the rules for differentiating constant multiples of functions and the rule for differentiating powers. To better understand the sequence in which the differentiation rules are applied, we use Leibniz notation throughout the solution:

$$\begin{array}{rcll}f'(x)&=&\tfrac{d}{dx}\left(2x^5+7\right)&\\[4pt] &=&\tfrac{d}{dx}\left(2x^5\right)+\tfrac{d}{dx}(7)&\quad\text{Apply the sum rule.}\\[4pt] &=&2\tfrac{d}{dx}\left(x^5\right)+\tfrac{d}{dx}(7)&\quad\text{Apply the constant multiple rule.}\\[4pt] &=&2\left(5x^4\right)+0&\quad\text{Apply the power rule and the constant rule.}\\[4pt] &=&10x^4.&\quad\text{Simplify.}\end{array}$$

{{< fillin
  question="Find the derivative of $f(x)=2x^3-6x^2+3.$"
  answer="6x^2-12x"
  answerDisplay="$f'(x)=6x^2-12x$"
  hint="Use the preceding example as a guide."
>}}

### Example: Finding the Equation of a Tangent Line

Find an equation of the line tangent to the graph of $f(x)=x^2-4x+6$ at $x=1.$

**Solution**

To find an equation of the tangent line, we need a point and a slope. To find the point, compute

$$f(1)=1^2-4(1)+6=3.$$

This gives us the point $(1,3).$ Since the slope of the tangent line at 1 is $f'(1),$ we must first find $f'(x).$ Using the definition of a derivative, we have

$$f'(x)=2x-4$$

so the slope of the tangent line is $f'(1)=-2.$ Using the point-slope formula, we see that the equation of the tangent line is

$$y-3=-2(x-1).$$

Putting the equation of the line in slope-intercept form, we obtain

$$y=-2x+5.$$

{{< fillin
  question="Find an equation of the line tangent to the graph of $f(x)=3x^2-11$ at $x=2.$ Use the point-slope form. Then write the equation in the form $y=mx+b.$"
  answer="y=12x-23"
  answerForm="slope-intercept-form"
  answerDisplay="$y=12x-23$"
  hint="Use the preceding example as a guide."
>}}

## The Product Rule

Now that we have examined the basic rules, we can begin looking at some of the more advanced rules. The first one examines the derivative of the product of two functions. Although it might be tempting to assume that the derivative of the product is the product of the derivatives, similar to the sum and difference rules, the **product rule** does not follow this pattern. To see why we cannot use this pattern, consider the function $f(x)=x^2,$ whose derivative is $f'(x)=2x$ and not $\tfrac{d}{dx}(x)\cdot\tfrac{d}{dx}(x)=1\cdot1=1.$

{{< callout type="info" >}}
**Product Rule.** Let $f(x)$ and $g(x)$ be differentiable functions. Then

$$\tfrac{d}{dx}\left(f(x)g(x)\right)=\tfrac{d}{dx}\left(f(x)\right)\cdot g(x)+\tfrac{d}{dx}\left(g(x)\right)\cdot f(x).$$

That is,

$$\text{if }j(x)=f(x)g(x),\text{ then }j'(x)=f'(x)g(x)+g'(x)f(x).$$

This means that the derivative of a product of two functions is the derivative of the first function times the second function plus the derivative of the second function times the first function.
{{< /callout >}}

**Proof**

We begin by assuming that $f(x)$ and $g(x)$ are differentiable functions. At a key point in this proof we need to use the fact that, since $g(x)$ is differentiable, it is also continuous. In particular, we use the fact that since $g(x)$ is continuous, $\lim_{h\to0}g(x+h)=g(x).$

By applying the limit definition of the derivative to $j(x)=f(x)g(x),$ we obtain

$$j'(x)=\lim\limits_{h\to0}\tfrac{f(x+h)g(x+h)-f(x)g(x)}{h}.$$

By adding and subtracting $f(x)g(x+h)$ in the numerator, we have

$$j'(x)=\lim\limits_{h\to0}\tfrac{f(x+h)g(x+h)-f(x)g(x+h)+f(x)g(x+h)-f(x)g(x)}{h}.$$

After breaking apart this quotient and applying the sum law for limits, the derivative becomes

$$j'(x)=\lim\limits_{h\to0}\left(\tfrac{f(x+h)g(x+h)-f(x)g(x+h)}{h}\right)+\lim\limits_{h\to0}\left(\tfrac{f(x)g(x+h)-f(x)g(x)}{h}\right).$$

Rearranging, we obtain

$$j'(x)=\lim\limits_{h\to0}\left(\tfrac{f(x+h)-f(x)}{h}\cdot g(x+h)\right)+\lim\limits_{h\to0}\left(\tfrac{g(x+h)-g(x)}{h}\cdot f(x)\right).$$

By using the continuity of $g(x),$ the definition of the derivatives of $f(x)$ and $g(x),$ and applying the limit laws, we arrive at the product rule,

$$j'(x)=f'(x)g(x)+g'(x)f(x).$$

□

### Example: Applying the Product Rule to Functions at a Point

For $j(x)=f(x)g(x),$ use the product rule to find $j'(2)$ if $f(2)=3,$ $f'(2)=-4,$ $g(2)=1,$ and $g'(2)=6.$

**Solution**

Since $j(x)=f(x)g(x),$ $j'(x)=f'(x)g(x)+g'(x)f(x),$ and hence

$$j'(2)=f'(2)g(2)+g'(2)f(2)=(-4)(1)+(6)(3)=14.$$

### Example: Applying the Product Rule to Binomials

For $j(x)=\left(x^2+2\right)\left(3x^3-5x\right),$ find $j'(x)$ by applying the product rule. Check the result by first finding the product and then differentiating.

**Solution**

If we set $f(x)=x^2+2$ and $g(x)=3x^3-5x,$ then $f'(x)=2x$ and $g'(x)=9x^2-5.$ Thus,

$$j'(x)=f'(x)g(x)+g'(x)f(x)=(2x)\left(3x^3-5x\right)+\left(9x^2-5\right)\left(x^2+2\right).$$

Simplifying, we have

$$j'(x)=15x^4+3x^2-10.$$

To check, we see that $j(x)=3x^5+x^3-10x$ and, consequently, $j'(x)=15x^4+3x^2-10.$

{{< fillin
  question="Use the product rule to obtain the derivative of $j(x)=2x^5\left(4x^2+x\right).$"
  answer="56x^6+12x^5"
  answerDisplay="$j'(x)=10x^4\left(4x^2+x\right)+(8x+1)\left(2x^5\right)=56x^6+12x^5$"
  hint="Set $f(x)=2x^5$ and $g(x)=4x^2+x$ and use the preceding example as a guide."
>}}

## The Quotient Rule

Having developed and practiced the product rule, we now consider differentiating quotients of functions. As we see in the following theorem, the derivative of the quotient is not the quotient of the derivatives; rather, it is the derivative of the function in the numerator times the function in the denominator minus the derivative of the function in the denominator times the function in the numerator, all divided by the square of the function in the denominator. In order to better grasp why we cannot simply take the quotient of the derivatives, keep in mind that

$$\tfrac{d}{dx}\left(x^2\right)=2x,\ \text{not}\ \cfrac{\tfrac{d}{dx}\left(x^3\right)}{\tfrac{d}{dx}(x)}=\tfrac{3x^2}{1}=3x^2.$$

{{< callout type="info" >}}
**The Quotient Rule.** Let $f(x)$ and $g(x)$ be differentiable functions. Then

$$\tfrac{d}{dx}\left(\tfrac{f(x)}{g(x)}\right)=\cfrac{\tfrac{d}{dx}\left(f(x)\right)\cdot g(x)-\tfrac{d}{dx}\left(g(x)\right)\cdot f(x)}{\left(g(x)\right)^2}.$$

That is,

$$\text{if }j(x)=\tfrac{f(x)}{g(x)},\text{ then }j'(x)=\tfrac{f'(x)g(x)-g'(x)f(x)}{\left(g(x)\right)^2}.$$
{{< /callout >}}

The proof of the **quotient rule** is very similar to the proof of the product rule, so it is omitted here. Instead, we apply this new rule for finding derivatives in the next example.

### Example: Applying the Quotient Rule

Use the quotient rule to find the derivative of $k(x)=\tfrac{5x^2}{4x+3}.$

**Solution**

Let $f(x)=5x^2$ and $g(x)=4x+3.$ Thus, $f'(x)=10x$ and $g'(x)=4.$ Substituting into the quotient rule, we have

$$k'(x)=\tfrac{f'(x)g(x)-g'(x)f(x)}{\left(g(x)\right)^2}=\tfrac{10x(4x+3)-4\left(5x^2\right)}{(4x+3)^2}.$$

Simplifying, we obtain

$$k'(x)=\tfrac{20x^2+30x}{(4x+3)^2}.$$

{{< fillin
  question="Find the derivative of $h(x)=\tfrac{3x+1}{4x-3}.$"
  answer="-\frac{13}{(4x-3)^2}"
  answerDisplay="$h'(x)=-\tfrac{13}{(4x-3)^2}$"
  hint="Apply the quotient rule with $f(x)=3x+1$ and $g(x)=4x-3.$"
>}}

It is now possible to use the quotient rule to extend the power rule to find derivatives of functions of the form $x^k$ where $k$ is a negative integer.

{{< callout type="info" >}}
**Extended Power Rule.** If $k$ is a negative integer, then

$$\tfrac{d}{dx}\left(x^k\right)=kx^{k-1}.$$
{{< /callout >}}

**Proof**

If $k$ is a negative integer, we may set $n=-k,$ so that $n$ is a positive integer with $k=-n.$ Since for each positive integer $n,$ $x^{-n}=\tfrac{1}{x^n},$ we may now apply the quotient rule by setting $f(x)=1$ and $g(x)=x^n.$ In this case, $f'(x)=0$ and $g'(x)=nx^{n-1}.$ Thus,

$$\tfrac{d}{dx}\left(x^{-n}\right)=\tfrac{0\left(x^n\right)-1\left(nx^{n-1}\right)}{\left(x^n\right)^2}.$$

Simplifying, we see that

$$\tfrac{d}{dx}\left(x^{-n}\right)=\tfrac{-nx^{n-1}}{x^{2n}}=-nx^{(n-1)-2n}=-nx^{-n-1}.$$

Finally, observe that since $k=-n,$ by substituting we have

$$\tfrac{d}{dx}\left(x^k\right)=kx^{k-1}.$$

□

### Example: Using the Extended Power Rule

Find $\tfrac{d}{dx}\left(x^{-4}\right).$

**Solution**

By applying the extended power rule with $k=-4,$ we obtain

$$\tfrac{d}{dx}\left(x^{-4}\right)=-4x^{-4-1}=-4x^{-5}.$$

### Example: Using the Extended Power Rule and the Constant Multiple Rule

Use the extended power rule and the constant multiple rule to find the derivative of $f(x)=\tfrac{6}{x^2}.$

**Solution**

It may seem tempting to use the quotient rule to find this derivative, and it would certainly not be incorrect to do so. However, it is far easier to differentiate this function by first rewriting it as $f(x)=6x^{-2}.$

$$\begin{array}{rcll}f'(x)&=&\tfrac{d}{dx}\left(\tfrac{6}{x^2}\right)=\tfrac{d}{dx}\left(6x^{-2}\right)&\quad\text{Rewrite }\tfrac{6}{x^2}\text{ as }6x^{-2}.\\[4pt] &=&6\tfrac{d}{dx}\left(x^{-2}\right)&\quad\text{Apply the constant multiple rule.}\\[4pt] &=&6\left(-2x^{-3}\right)&\quad\kern-5pt\begin{array}{l}\text{Use the extended power rule}\\[2pt] \text{to differentiate }x^{-2}.\\[7pt]\end{array}\\[4pt] &=&-12x^{-3}&\quad\text{Simplify.}\end{array}$$

{{< fillin
  question="Find the derivative of $g(x)=\tfrac{1}{x^7}$ using the extended power rule."
  answer="-7x^{-8}"
  answerDisplay="$g'(x)=-7x^{-8}$"
  hint="Rewrite $g(x)=\tfrac{1}{x^7}=x^{-7}.$ Use the extended power rule with $k=-7.$"
>}}

## Combining Differentiation Rules

As we have seen throughout the examples in this section, it seldom happens that we are called on to apply just one differentiation rule to find the derivative of a given function. At this point, by combining the differentiation rules, we may find the derivatives of any polynomial or rational function. Later on we will encounter more complex combinations of differentiation rules. A good rule of thumb to use when applying several rules is to apply the rules in reverse of the order in which we would evaluate the function.

### Example: Combining Differentiation Rules

For $k(x)=3h(x)+x^2g(x),$ find $k'(x).$

**Solution**

Finding this derivative requires the sum rule, the constant multiple rule, and the product rule.

$$\begin{array}{rcll}k'(x)&=&\tfrac{d}{dx}\left(3h(x)+x^2g(x)\right)&\\[4pt] &=&\tfrac{d}{dx}\left(3h(x)\right)+\tfrac{d}{dx}\left(x^2g(x)\right)&\quad\text{Apply the sum rule.}\\[4pt] &=&3\tfrac{d}{dx}\left(h(x)\right)+\left(\tfrac{d}{dx}\left(x^2\right)g(x)+\tfrac{d}{dx}\left(g(x)\right)x^2\right)&\quad\kern-5pt\begin{array}{l}\text{Apply the constant}\\[2pt] \text{multiple rule to}\\[2pt] \text{differentiate }3h(x)\text{ and}\\[2pt] \text{the product rule to}\\[2pt] \text{differentiate }x^2g(x).\\[7pt]\end{array}\\[4pt] &=&3h'(x)+2xg(x)+x^2g'(x)&\end{array}$$

### Example: Extending the Product Rule

For $k(x)=f(x)g(x)h(x),$ express $k'(x)$ in terms of $f(x),$ $g(x),$ $h(x),$ and their derivatives.

**Solution**

We can think of the function $k(x)$ as the product of the function $f(x)g(x)$ and the function $h(x).$ That is, $k(x)=\left(f(x)g(x)\right)\cdot h(x).$ Thus,

$$\begin{array}{rcll}k'(x)&=&\tfrac{d}{dx}\left(f(x)g(x)\right)\cdot h(x)+\tfrac{d}{dx}\left(h(x)\right)\cdot\left(f(x)g(x)\right)&\enspace\kern-5pt\begin{array}{l}\text{Apply the product}\\[2pt] \text{rule to the product}\\[2pt] \text{of }f(x)g(x)\\[2pt] \text{and }h(x).\\[7pt]\end{array}\\[4pt] &=&\left(f'(x)g(x)+g'(x)f(x)\right)h(x)+h'(x)f(x)g(x)&\enspace\kern-5pt\begin{array}{l}\text{Apply the product}\\[2pt] \text{rule to }f(x)g(x).\\[7pt]\end{array}\\[4pt] &=&f'(x)g(x)h(x)+f(x)g'(x)h(x)+f(x)g(x)h'(x).&\enspace\text{Simplify.}\end{array}$$

### Example: Combining the Quotient Rule and the Product Rule

For $h(x)=\tfrac{2x^3k(x)}{3x+2},$ find $h'(x).$

**Solution**

This procedure is typical for finding the derivative of a rational function.

$$\begin{array}{rcl}h'(x)&=&\cfrac{\tfrac{d}{dx}\left(2x^3k(x)\right)\cdot(3x+2)-\tfrac{d}{dx}(3x+2)\cdot\left(2x^3k(x)\right)}{(3x+2)^2}\\[4pt] &&\text{Apply the quotient rule.}\\[12pt] &=&\cfrac{\left(6x^2k(x)+k'(x)\cdot2x^3\right)(3x+2)-3\left(2x^3k(x)\right)}{(3x+2)^2}\\[4pt] &&\text{Apply the product rule to find }\tfrac{d}{dx}\bigl(2x^3k(x)\bigr).\text{ Use }\tfrac{d}{dx}(3x+2)=3.\\[12pt] &=&\cfrac{-6x^3k(x)+18x^3k(x)+12x^2k(x)+6x^4k'(x)+4x^3k'(x)}{(3x+2)^2}\\[4pt] &&\text{Simplify.}\\[12pt] &=&\cfrac{12k(x)\left(x^3+x^2\right)+2k'(x)\left(3x^4+2x^3\right)}{(3x+2)^2}\end{array}$$

{{< fillin
  question="Find $\tfrac{d}{dx}\left(3f(x)-2g(x)\right).$"
  answer="3f'(x)-2g'(x)"
  answerDisplay="$3f'(x)-2g'(x)$"
  hint="Apply the difference rule and the constant multiple rule."
>}}

### Example: Determining Where a Function Has a Horizontal Tangent

Determine the values of $x$ for which $f(x)=x^3-7x^2+8x+1$ has a horizontal tangent line.

**Solution**

To find the values of $x$ for which $f(x)$ has a horizontal tangent line, we must solve $f'(x)=0.$ Since

$$f'(x)=3x^2-14x+8=(3x-2)(x-4),$$

we must solve $(3x-2)(x-4)=0.$ Thus we see that the function has horizontal tangent lines at $x=\tfrac{2}{3}$ and $x=4$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − 7x² + 8x + 1 for x from about −1.75 to 6.45. The curve rises to a local maximum of about 3.5 at x = 2/3, falls to a local minimum of −15 at x = 4, and then rises steeply. A horizontal line segment touches the curve at each of these two turning points.","xMin":-2.5,"xMax":7.2,"yMin":-42,"yMax":33,"xUnit":34,"yUnit":3.4,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":10,"xTickOffset":12,"cubics":[{"a":1,"b":-7,"c":8,"d":1,"from":-1.75,"to":6.45,"arrows":false}],"segments":[{"from":[-0.9,3.5185185],"to":[3.5,3.5185185]},{"from":[2.2,-15],"to":[6.8,-15]}],"texts":[{"at":[4.3,-22],"text":"f(x) = x³ − 7x² + 8x + 1","italic":true}]}
{{< /apfigure >}}

*This function has horizontal tangent lines at $x=2/3$ and $x=4.$*

### Example: Finding a Velocity

The position of an object on a coordinate axis at time $t$ is given by $s(t)=\tfrac{t}{t^2+1}.$ What is the initial velocity of the object?

**Solution**

Since the initial velocity is $v(0)=s'(0),$ begin by finding $s'(t)$ by applying the quotient rule:

$$s'(t)=\tfrac{1\left(t^2+1\right)-2t(t)}{\left(t^2+1\right)^2}=\tfrac{1-t^2}{\left(t^2+1\right)^2}.$$

After evaluating, we see that $v(0)=1.$

{{< fillin
  question="Find the values of $x$ for which the graph of $f(x)=4x^2-3x+2$ has a tangent line parallel to the line $y=2x+3.$"
  answer="\frac{5}{8}"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=\tfrac{5}{8}$"
  hint="Solve $f'(x)=2.$"
>}}

### Student Project: Formula One Grandstands

Formula One car races can be very exciting to watch and attract a lot of spectators. Formula One track designers have to ensure sufficient grandstand space is available around the track to accommodate these viewers. However, car racing can be dangerous, and safety considerations are paramount. The grandstands must be placed where spectators will not be in danger should a driver lose control of a car.

Safety is especially a concern on turns. If a driver does not slow down enough before entering the turn, the car may slide off the racetrack. Normally, this just results in a wider turn, which slows the driver down. But if the driver loses control completely, the car may fly off the track entirely, on a path tangent to the curve of the racetrack.

Suppose you are designing a new Formula One track. One section of the track can be modeled by the function $f(x)=x^3+3x^2+x$ (see the figure below). The current plan calls for grandstands to be built along the first straightaway and around a portion of the first curve. The plans call for the front corner of the grandstand to be located at the point $(-1.9,2.8).$ We want to determine whether this location puts the spectators in danger if a driver loses control of the car.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of f(x) = x³ + 3x² + x for x from about −3.2 to 1. The curve rises steeply from the bottom of the window, crosses the x-axis near −2.6, reaches a local maximum of about 2.1 near x = −1.8, dips to a shallow minimum just below the origin, and rises steeply again.","caption":"(a)","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":24,"grid":false,"tickLabels":true,"cubics":[{"a":1,"b":3,"c":1,"from":-3.1874,"to":1,"arrows":false}],"texts":[{"at":[-5.3,3.5],"text":"f(x) = x³ + 3x² + x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same curve, with two long narrow rectangles standing for grandstands drawn to its left. The lower rectangle runs from below the x-axis up to a height of about 1.6, roughly parallel to the steep left part of the curve; the upper, shorter rectangle sits above the left side of the hump, tilted at 45 degrees, and its front corner, at the right, is labeled (−1.9, 2.8).","caption":"(b)","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":24,"grid":false,"tickLabels":false,"cubics":[{"a":1,"b":3,"c":1,"from":-3.1874,"to":1,"arrows":false}],"polylines":[{"through":[[-1.9,2.8],[-2.19,3.09],[-2.96,2.32],[-2.67,2.03],[-1.9,2.8]]},{"through":[[-2.91,1.52],[-3.31,1.61],[-3.89,-0.93],[-3.49,-1.02],[-2.91,1.52]]}],"segments":[{"from":[-2.05,3.95],"to":[-1.9,2.92],"arrows":"end"}],"texts":[{"at":[-2.8,4.3],"text":"(−1.9, 2.8)"}]}
{{< /apfigure >}}

*(a) One section of the racetrack can be modeled by the function $f(x)=x^3+3x^2+x.$ (b) The front corner of the grandstand is located at $(-1.9,2.8).$*

1. Physicists have determined that drivers are most likely to lose control of their cars as they are coming into a turn, at the point where the slope of the tangent line is 1. Find the $(x,y)$ coordinates of this point near the turn.
2. Find an equation of the tangent line to the curve at this point.
3. To determine whether the spectators are in danger in this scenario, find the $x$-coordinate of the point where the tangent line crosses the line $y=2.8.$ Is this point safely to the right of the grandstand? Or are the spectators in danger?
4. What if a driver loses control earlier than the physicists project? Suppose a driver loses control at the point $(-2.5,0.625).$ What is the slope of the tangent line at this point?
5. If a driver loses control as described in part 4, are the spectators safe?
6. Should you proceed with the current design for the grandstand, or should the grandstands be moved?

## Key concepts

- The derivative of a constant function is zero.
- The derivative of a power function is a function in which the power on $x$ becomes the coefficient of the term and the power on $x$ in the derivative decreases by 1.
- The derivative of a constant $c$ multiplied by a function $f$ is the same as the constant multiplied by the derivative.
- The derivative of the sum of a function $f$ and a function $g$ is the same as the sum of the derivative of $f$ and the derivative of $g.$
- The derivative of the difference of a function $f$ and a function $g$ is the same as the difference of the derivative of $f$ and the derivative of $g.$
- The derivative of a product of two functions is the derivative of the first function times the second function plus the derivative of the second function times the first function.
- The derivative of the quotient of two functions is the derivative of the first function times the second function minus the derivative of the second function times the first function, all divided by the square of the second function.
- We used the limit definition of the derivative to develop formulas that allow us to find derivatives without resorting to the definition of the derivative. These formulas can be used singly or in combination with each other.

## Key terms

- **constant multiple rule** — the derivative of a constant $c$ multiplied by a function $f$ is the same as the constant multiplied by the derivative: $\tfrac{d}{dx}\left(cf(x)\right)=cf'(x)$
- **constant rule** — the derivative of a constant function is zero: $\tfrac{d}{dx}(c)=0,$ where $c$ is a constant
- **difference rule** — the derivative of the difference of a function $f$ and a function $g$ is the same as the difference of the derivative of $f$ and the derivative of $g$: $\tfrac{d}{dx}\left(f(x)-g(x)\right)=f'(x)-g'(x)$
- **power rule** — the derivative of a power function is a function in which the power on $x$ becomes the coefficient of the term and the power on $x$ in the derivative decreases by 1: If $n$ is an integer, then $\tfrac{d}{dx}x^n=nx^{n-1}$
- **product rule** — the derivative of a product of two functions is the derivative of the first function times the second function plus the derivative of the second function times the first function: $\tfrac{d}{dx}\left(f(x)g(x)\right)=f'(x)g(x)+g'(x)f(x)$
- **quotient rule** — the derivative of the quotient of two functions is the derivative of the first function times the second function minus the derivative of the second function times the first function, all divided by the square of the second function: $\tfrac{d}{dx}\left(\tfrac{f(x)}{g(x)}\right)=\tfrac{f'(x)g(x)-g'(x)f(x)}{\left(g(x)\right)^2}$
- **sum rule** — the derivative of the sum of a function $f$ and a function $g$ is the same as the sum of the derivative of $f$ and the derivative of $g$: $\tfrac{d}{dx}\left(f(x)+g(x)\right)=f'(x)+g'(x)$

## Practice

### State the constant, constant multiple, and power rules

{{< fillin
  question="Find $f'(x)$ for $f(x)=5x^3-x+1.$"
  answer="15x^2-1"
  answerDisplay="$f'(x)=15x^2-1$"
  hint="Differentiate term by term: the power rule and the constant multiple rule for each power of $x,$ and the constant rule for the constant term."
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=8x^4+9x^2-1.$"
  answer="32x^3+18x"
  answerDisplay="$f'(x)=32x^3+18x$"
  hint="Differentiate term by term: the power rule and the constant multiple rule for each power of $x,$ and the constant rule for the constant term."
>}}

{{< fillin
  question="Evaluate $f'(a)$ for $f(x)=x^2-x^{12}+3x+2,$ $a=0.$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$f'(0)=3$"
  hint="Find $f'(x)$ with the power rule term by term, then substitute $x=a.$"
>}}

### Apply the sum and difference rules to combine derivatives

{{< fillin
  question="Evaluate $f'(a)$ for $f(x)=2x^3+3x-x^2,$ $a=2.$"
  answer="23"
  answerForm="decimal"
  answerDisplay="$f'(2)=23$"
  hint="Differentiate each term separately and combine them with the sum and difference rules, then substitute $x=a.$"
>}}

{{< fillin
  question="Find an equation of the tangent line to the graph of $f(x)=2x^3+4x^2-5x-3$ at $x=-1.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-7x-3"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-7x-3$"
  hint="The point is $(-1,f(-1))$ and the slope is $f'(-1);$ write the point-slope equation and solve it for $y.$"
>}}

{{< fillin
  question="Find a quadratic polynomial such that $f(1)=5,$ $f'(1)=3$ and $f''(1)=-6.$"
  answer="-3x^2+9x-1"
  answerDisplay="$y=-3x^2+9x-1$"
  hint="Write $f(x)=ax^2+bx+c,$ find $f'(x)$ and $f''(x)$ with the sum rule, and use the three conditions, starting from the second derivative."
>}}

### Use the product rule for finding the derivative of a product of functions

{{< fillin
  question="Find $f'(x)$ for $f(x)=3x\left(18x^4+\tfrac{13}{x+1}\right).$"
  answer="270x^4+\frac{39}{(x+1)^2}"
  answerDisplay="$f'(x)=270x^4+\tfrac{39}{(x+1)^2}$"
  hint="Apply the product rule with $3x$ as one factor and the parenthesized sum as the other, or distribute first; then simplify."
>}}

{{< fillin
  question="Assume that $f(x)$ and $g(x)$ are both differentiable functions for all $x.$ Find the derivative of $h(x)=x^3f(x).$"
  answer="3x^2f(x)+x^3f'(x)"
  answerDisplay="$h'(x)=3x^2f(x)+x^3f'(x)$"
  hint="Apply the product rule with the factors $x^3$ and $f(x).$"
>}}

{{< fillin
  question="Find an equation of the tangent line to the graph of $f(x)=\left(3x-x^2\right)\left(3-x-x^2\right)$ at $x=1.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-5x+7"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-5x+7$"
  hint="Find $f(1)$ for the point, and use the product rule to find the slope $f'(1).$"
>}}

Use the following figure to find the indicated derivatives, if they exist.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of two functions on a grid. The solid graph of f(x) is made of two line segments: one falling from (−1, 5) through (0, 4) to (3, 1), and one rising from (3, 1) to (5, 3). The dashed graph of g(x) is made of two line segments: one rising from the origin to (2.5, 2.5), and one horizontal at height 2.5 from (2.5, 2.5) to (5, 2.5).","xMin":-1.3,"xMax":5.5,"yMin":-1.3,"yMax":5.5,"unit":30,"grid":true,"tickLabels":true,"segments":[{"from":[-1,5],"to":[3,1]},{"from":[3,1],"to":[5,3]},{"from":[0,0],"to":[2.5,2.5],"dashed":true},{"from":[2.5,2.5],"to":[5,2.5],"dashed":true}],"texts":[{"at":[1.25,3.55],"text":"f(x)","italic":true},{"at":[3.0,2.95],"text":"g(x)","italic":true}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Let $h(x)=f(x)g(x).$ Use the graph above to find $h'(1),$ if it exists."
  answer="$2$"
  hint="Check whether both graphs have a slope at $x=1;$ if they do, read $f(1),$ $g(1),$ and the two slopes from the figure and apply the product rule."
>}}
$-1$
$2$
$3$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $h(x)=f(x)g(x).$ Use the graph above to find $h'(3),$ if it exists."
  answer="does not exist"
  hint="Check whether both graphs have a slope at $x=3;$ if they do, read $f(3),$ $g(3),$ and the two slopes from the figure and apply the product rule."
>}}
$-2.5$
$0$
$2.5$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $h(x)=f(x)g(x).$ Use the graph above to find $h'(4),$ if it exists."
  answer="$2.5$"
  hint="Check whether both graphs have a slope at $x=4;$ if they do, read $f(4),$ $g(4),$ and the two slopes from the figure and apply the product rule."
>}}
$0$
$2.5$
$5$
does not exist
{{< /multiplechoice >}}

### Use the quotient rule for finding the derivative of a quotient of functions

{{< fillin
  question="Find $f'(x)$ for $f(x)=\tfrac{x+9}{x^2-7x+1}.$"
  answer="\frac{-x^2-18x+64}{(x^2-7x+1)^2}"
  answerDisplay="$f'(x)=\tfrac{-x^2-18x+64}{\left(x^2-7x+1\right)^2}$"
  hint="Apply the quotient rule with the numerator $x+9$ and the denominator $x^2-7x+1,$ then simplify the numerator."
>}}

{{< fillin
  question="Assume that $f(x)$ and $g(x)$ are both differentiable functions for all $x.$ Find the derivative of $h(x)=\tfrac{3f(x)}{g(x)+2}.$"
  answer="\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+2)^2}"
  answerDisplay="$h'(x)=\tfrac{3f'(x)\left(g(x)+2\right)-3f(x)g'(x)}{\left(g(x)+2\right)^2}$"
  hint="Apply the quotient rule with the numerator $3f(x)$ and the denominator $g(x)+2.$"
>}}

{{< fillin
  question="Find an equation of the line passing through the point $P(3,3)$ and tangent to the graph of $f(x)=\tfrac{6}{x-1}.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-\frac{3}{2}x+\frac{15}{2}"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-\tfrac{3}{2}x+\tfrac{15}{2}$"
  hint="Check whether $P$ lies on the graph; if it does, the slope is $f'(3),$ found with the quotient rule."
>}}

{{< fillin
  question="A herring swimming along a straight line has traveled $s(t)=\tfrac{t^2}{t^2+2}$ feet in $t$ seconds. Determine the velocity of the herring when it has traveled 3 seconds. Enter the exact value, in feet per second."
  answer="\frac{12}{121}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{12}{121}\approx0.0992$ ft/s"
  hint="The velocity is $s'(t);$ find it with the quotient rule and evaluate it at $t=3.$"
>}}

Assume that $f(x)$ and $g(x)$ are both differentiable functions with values as given in the following table. Use the following table to calculate the following derivatives.

| $x$ | $1$ | $2$ | $3$ | $4$ |
| :--- | :--- | :--- | :--- | :--- |
| $f(x)$ | $3$ | $5$ | $-2$ | $0$ |
| $g(x)$ | $2$ | $3$ | $-4$ | $6$ |
| $f'(x)$ | $-1$ | $7$ | $8$ | $-3$ |
| $g'(x)$ | $4$ | $1$ | $2$ | $9$ |

{{< multiplechoice
  question="Find $h'(2)$ if $h(x)=\tfrac{f(x)}{g(x)}.$"
  answer="$\tfrac{16}{9}$"
  hint="Apply the quotient rule with the values at $x=2$ from the table, and check the denominator before you divide."
>}}
$-\tfrac{16}{9}$
$\tfrac{16}{9}$
$\tfrac{16}{3}$
undefined
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find $h'(4)$ if $h(x)=\tfrac{1}{x}+\tfrac{g(x)}{f(x)}.$"
  answer="undefined"
  hint="Apply the quotient rule to $\tfrac{g(x)}{f(x)}$ with the values at $x=4$ from the table, and check the denominator before you divide."
>}}
$-\tfrac{289}{16}$
$-\tfrac{1}{16}$
$\tfrac{287}{16}$
undefined
{{< /multiplechoice >}}

### Extend the power rule to functions with negative exponents

{{< fillin
  question="Find $f'(x)$ for $f(x)=x^2\left(\tfrac{2}{x^2}+\tfrac{5}{x^3}\right).$"
  answer="-\frac{5}{x^2}"
  answerDisplay="$f'(x)=\tfrac{-5}{x^2}$"
  hint="Distribute $x^2$ and write each term as a power of $x,$ then apply the extended power rule."
>}}

{{< fillin
  question="Find $f'(x)$ for $f(x)=\tfrac{4x^3-2x+1}{x^2}.$"
  answer="\frac{4x^4+2x^2-2x}{x^4}"
  answerDisplay="$f'(x)=\tfrac{4x^4+2x^2-2x}{x^4}$"
  hint="Divide each term of the numerator by $x^2$ to write $f$ as a sum of powers of $x,$ then apply the extended power rule; or use the quotient rule."
>}}

{{< fillin
  question="Find an equation of the tangent line $T(x)$ to the graph of $y=\tfrac{2}{x^2}+1$ at the point $(1,3).$ Enter the equation in the form $y=mx+b.$"
  answer="y=-4x+7"
  answerForm="slope-intercept-form"
  answerDisplay="$T(x)=-4x+7$"
  hint="Write $\tfrac{2}{x^2}$ as $2x^{-2}$ and use the extended power rule to find the slope at $x=1.$"
>}}

{{< fillin
  question="Find an equation of the tangent line $T(x)$ to the graph of $y=\tfrac{2}{x}-\tfrac{3}{x^2}$ at the point $(1,-1).$ Enter the equation in the form $y=mx+b.$"
  answer="y=4x-5"
  answerForm="slope-intercept-form"
  answerDisplay="$T(x)=4x-5$"
  hint="Write each term as a constant times a negative power of $x$ and use the extended power rule to find the slope at $x=1.$"
>}}

### Combine the differentiation rules to find the derivative of a polynomial or rational function

{{< fillin
  question="The concentration of antibiotic in the bloodstream $t$ hours after being injected is given by the function $C(t)=\tfrac{2t^2+t}{t^3+50},$ where $C$ is measured in milligrams per liter of blood. Find the rate of change of $C(t).$"
  answer="\frac{-2t^4-2t^3+200t+50}{(t^3+50)^2}"
  answerDisplay="$C'(t)=\tfrac{-2t^4-2t^3+200t+50}{\left(t^3+50\right)^2}$"
  hint="The rate of change is $C'(t);$ apply the quotient rule and simplify the numerator."
>}}

{{< fillin
  question="The concentration of antibiotic in the bloodstream $t$ hours after being injected is given by the function $C(t)=\tfrac{2t^2+t}{t^3+50},$ where $C$ is measured in milligrams per liter of blood. Determine the rate of change for $t=8,$ in milligrams per liter per hour. Round to four significant figures."
  answer="-0.02395"
  answerForm="decimal"
  answerDisplay="$-0.02395$ mg/L per hour"
  hint="Find $C'(t)$ with the quotient rule and evaluate it at $t=8.$"
>}}

{{< fillin
  question="The concentration of antibiotic in the bloodstream $t$ hours after being injected is given by the function $C(t)=\tfrac{2t^2+t}{t^3+50},$ where $C$ is measured in milligrams per liter of blood. Determine the rate of change for $t=36,$ in milligrams per liter per hour. Round to four significant figures."
  answer="-0.001579"
  answerForm="decimal"
  answerDisplay="$-0.001579$ mg/L per hour"
  hint="Find $C'(t)$ with the quotient rule and evaluate it at $t=36.$"
>}}

{{< multiplechoice
  question="The concentration of antibiotic in the bloodstream $t$ hours after being injected is given by the function $C(t)=\tfrac{2t^2+t}{t^3+50},$ where $C$ is measured in milligrams per liter of blood. Briefly describe what seems to be occurring as the number of hours increases."
  answer="The rate at which the concentration of drug in the bloodstream decreases is slowing to 0 as time increases."
  hint="Compare the signs and the sizes of $C'(t)$ at $t=8,$ $12,$ $24,$ and $36.$"
>}}
The rate at which the concentration of drug in the bloodstream increases is slowing to 0 as time increases.
The rate at which the concentration of drug in the bloodstream decreases is slowing to 0 as time increases.
The rate at which the concentration of drug in the bloodstream decreases is growing as time increases.
The concentration of drug in the bloodstream is decreasing at a constant rate as time increases.
{{< /multiplechoice >}}

{{< fillin
  question="According to Newton’s law of universal gravitation, the force $F$ between two bodies of constant mass $m_1$ and $m_2$ is given by the formula $F=\tfrac{Gm_1m_2}{d^2},$ where $G$ is the gravitational constant and $d$ is the distance between the bodies. Suppose that $G,$ $m_1,$ and $m_2$ are constants. Find the rate of change of force $F$ with respect to distance $d.$"
  answer="\frac{-2Gm_1m_2}{d^3}"
  answerDisplay="$F'(d)=\tfrac{-2Gm_1m_2}{d^3}$"
  hint="Write $F$ as the constant $Gm_1m_2$ times $d^{-2}$ and use the constant multiple rule and the extended power rule."
>}}

{{< fillin
  question="According to Newton’s law of universal gravitation, the force $F$ between two bodies of constant mass $m_1$ and $m_2$ is given by the formula $F=\tfrac{Gm_1m_2}{d^2},$ where $G$ is the gravitational constant and $d$ is the distance between the bodies. Find the rate of change of force $F$ with gravitational constant $G=6.67\times10^{-11}$ $\text{Nm}^2/\text{kg}^2,$ on two bodies 10 meters apart, each with a mass of 1000 kilograms. Enter the answer in scientific notation, in newtons per meter. Round to three significant figures."
  answer="-1.33\times10^{-7}"
  answerForm="scientific-notation"
  answerDisplay="$-1.33\times10^{-7}$ N/m"
  hint="Find $F'(d)$ with $G,$ $m_1,$ and $m_2$ held constant, then substitute the given values with $d=10.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 3.3: Differentiation Rules](https://openstax.org/books/calculus-volume-1/pages/3-3-differentiation-rules) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window, in one color: the two graphs comparing $f(x)=x^2$ and $g(x)=3x^2$ with their derivatives are set as two figures under one caption, the horizontal tangent lines of the horizontal-tangent example are drawn as plain segments, the grandstands of the Student Project are drawn as rectangle outlines from the source art, and the exercise figure of $f$ and $g$ draws $f$ solid and $g$ dashed as the source does. The photograph of a grandstand that opens the Student Project is omitted, a stray line of asterisks after it is dropped, and cross-references to numbered figures are reworded to point to them in place. Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. The tangent-line checkpoint keeps the source’s instruction to use the point-slope form and adds a final step asking for the equation in the form $y=mx+b.$ Practice asks for each tangent line in the form $y=mx+b$; it asks only for $f'(a)$ in the exercises that also ask for a graph of the function and its tangent line, and does not ask for that graph or for the calculator graph of a tangent line. The exercises that read the table of values or the figure of $f$ and $g$ are asked as one multiple choice each, among the values a real mistake reaches and “undefined” or “does not exist,” as their instructions allow; the antibiotic exercise asks two of its four rates and gives the description as one multiple choice among complete descriptions; and the rounding of the antibiotic and gravitation values is stated in each stem. The quotient-rule checkpoint’s answer, which the source labels $k'(x)$ for the function $h,$ is labeled $h'(x).$</small>
