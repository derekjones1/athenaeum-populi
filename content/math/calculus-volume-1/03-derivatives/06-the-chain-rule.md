---
title: The Chain Rule
description: >-
  Differentiating a composition of functions with the chain rule, alone and
  together with the power, product, and quotient rules, for compositions of
  three or more functions, and in Leibniz’s notation, with an informal proof —
  adapted from OpenStax Calculus Volume 1, Section 3.6.
source_section: "3.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- State the chain rule for the composition of two functions.
- Apply the chain rule together with the power rule.
- Apply the chain rule and the product/quotient rules correctly in combination when both are necessary.
- Recognize the chain rule for a composition of three or more functions.
- Describe the proof of the chain rule.
{{< /callout >}}

We have seen the techniques for differentiating basic functions $(x^n,\sin x,\cos x,\text{etc.})$ as well as sums, differences, products, quotients, and constant multiples of these functions. However, these techniques do not allow us to differentiate compositions of functions, such as $h(x)=\sin(x^3)$ or $k(x)=\sqrt{3x^2+1}.$ In this section, we study the rule for finding the derivative of the composition of two or more functions.

## Deriving the Chain Rule

When we have a function that is a composition of two or more functions, we could use all of the techniques we have already learned to differentiate it. However, using all of those techniques to break down a function into simpler parts that we are able to differentiate can get cumbersome. Instead, we use the **chain rule**, which states that the derivative of a composite function is the derivative of the outer function evaluated at the inner function times the derivative of the inner function.

To put this rule into context, let’s take a look at an example: $h(x)=\sin(x^3).$ We can think of the derivative of this function with respect to $x$ as the rate of change of $\sin(x^3)$ relative to the change in $x.$ Consequently, we want to know how $\sin(x^3)$ changes as $x$ changes. We can think of this event as a chain reaction: As $x$ changes, $x^3$ changes, which leads to a change in $\sin(x^3).$ This chain reaction gives us hints as to what is involved in computing the derivative of $\sin(x^3).$ First of all, a change in $x$ forcing a change in $x^3$ suggests that somehow the derivative of $x^3$ is involved. In addition, the change in $x^3$ forcing a change in $\sin(x^3)$ suggests that the derivative of $\sin(u)$ with respect to $u,$ where $u=x^3,$ is also part of the final derivative.

We can take a more formal look at the derivative of $h(x)=\sin(x^3)$ by setting up the limit that would give us the derivative at a specific value $a$ in the domain of $h(x)=\sin(x^3).$

$$h'(a)=\lim\limits_{x\to a}\tfrac{\sin(x^3)-\sin(a^3)}{x-a}.$$

This expression does not seem particularly helpful; however, we can modify it by multiplying and dividing by the expression $x^3-a^3$ to obtain

$$h'(a)=\lim\limits_{x\to a}\tfrac{\sin(x^3)-\sin(a^3)}{x^3-a^3}\cdot\tfrac{x^3-a^3}{x-a}.$$

From the definition of the derivative, we can see that the second factor is the derivative of $x^3$ at $x=a.$ That is,

$$\lim\limits_{x\to a}\tfrac{x^3-a^3}{x-a}=\tfrac{d}{dx}(x^3)_{x=a}=3a^2.$$

However, it might be a little more challenging to recognize that the first term is also a derivative. We can see this by letting $u=x^3$ and observing that as $x\to a,$ $u\to a^3{:}$

$$\begin{array}{rcl}\lim\limits_{x\to a}\tfrac{\sin(x^3)-\sin(a^3)}{x^3-a^3}&=&\lim\limits_{u\to a^3}\tfrac{\sin u-\sin(a^3)}{u-a^3}\\[8pt] &=&\tfrac{d}{du}(\sin u)_{u=a^3}\\[10pt] &=&\cos(a^3).\end{array}$$

Thus, $h'(a)=\cos(a^3)\cdot3a^2.$

In other words, if $h(x)=\sin(x^3),$ then $h'(x)=\cos(x^3)\cdot3x^2.$ Thus, if we think of $h(x)=\sin(x^3)$ as the composition $(f\circ g)(x)=f(g(x))$ where $f(x)=\sin x$ and $g(x)=x^3,$ then the derivative of $h(x)=\sin(x^3)$ is the product of the derivative of $g(x)=x^3$ and the derivative of the function $f(x)=\sin x$ evaluated at the function $g(x)=x^3.$ At this point, we anticipate that for $h(x)=\sin(g(x)),$ it is quite likely that $h'(x)=\cos(g(x))g'(x).$ As we determined above, this is the case for $h(x)=\sin(x^3).$

Now that we have derived a special case of the chain rule, we state the general case and then apply it in a general form to other composite functions. An informal proof is provided at the end of the section.

{{< callout type="info" >}}
**Rule: The Chain Rule.** Let $f$ and $g$ be functions. For all $x$ in the domain of $g$ for which $g$ is differentiable at $x$ and $f$ is differentiable at $g(x),$ the derivative of the composite function

$$h(x)=(f\circ g)(x)=f(g(x))$$

is given by

$$h'(x)=f'(g(x))g'(x).$$

Alternatively, if $y$ is a function of $u,$ and $u$ is a function of $x,$ then

$$\tfrac{dy}{dx}=\tfrac{dy}{du}\cdot\tfrac{du}{dx}.$$
{{< /callout >}}

Watch an [animation](http://www.openstax.org/l/20_chainrule2) of the chain rule.

{{< callout type="info" >}}
**Problem-Solving Strategy: Applying the Chain Rule**

1. To differentiate $h(x)=f(g(x)),$ begin by identifying $f(x)$ and $g(x).$
2. Find $f'(x)$ and evaluate it at $g(x)$ to obtain $f'(g(x)).$
3. Find $g'(x).$
4. Write $h'(x)=f'(g(x))\cdot g'(x).$

*Note*: When applying the chain rule to the composition of two or more functions, keep in mind that we work our way from the outside function in. It is also useful to remember that the derivative of the composition of two functions can be thought of as having two parts; the derivative of the composition of three functions has three parts; and so on. Also, remember that we never evaluate a derivative at a derivative.
{{< /callout >}}

## The Chain and Power Rules Combined

We can now apply the chain rule to composite functions, but note that we often need to use it with other rules. For example, to find derivatives of functions of the form $h(x)=(g(x))^n,$ we need to use the chain rule combined with the power rule. To do so, we can think of $h(x)=(g(x))^n$ as $f(g(x))$ where $f(x)=x^n.$ Then $f'(x)=nx^{n-1}.$ Thus, $f'(g(x))=n(g(x))^{n-1}.$ This leads us to the derivative of a power function using the chain rule,

$$h'(x)=n(g(x))^{n-1}g'(x)$$

{{< callout type="info" >}}
**Rule: Power Rule for Composition of Functions.** For all values of $x$ for which the derivative is defined, if

$$h(x)=(g(x))^n,$$

then

$$h'(x)=n(g(x))^{n-1}g'(x).$$
{{< /callout >}}

### Example: Using the Chain and Power Rules

Find the derivative of $h(x)=\tfrac{1}{(3x^2+1)^2}.$

**Solution**

First, rewrite $h(x)=\tfrac{1}{(3x^2+1)^2}=(3x^2+1)^{-2}.$

Applying the power rule with $g(x)=3x^2+1,$ we have

$$h'(x)=-2(3x^2+1)^{-3}(6x).$$

Rewriting back to the original form gives us

$$h'(x)=\tfrac{-12x}{(3x^2+1)^3}.$$

{{< fillin
  question="Find the derivative of $h(x)=(2x^3+2x-1)^4.$"
  answer="8(3x^2+1)(2x^3+2x-1)^3"
  answerDisplay="$h'(x)=4(2x^3+2x-1)^3(6x^2+2)=8(3x^2+1)(2x^3+2x-1)^3$"
  hint="Use the power rule for composition of functions with $g(x)=2x^3+2x-1.$"
>}}

### Example: Using the Chain and Power Rules with a Trigonometric Function

Find the derivative of $h(x)=\sin^3x.$

**Solution**

First recall that $\sin^3x=(\sin x)^3,$ so we can rewrite $h(x)=\sin^3x$ as $h(x)=(\sin x)^3.$

Applying the power rule with $g(x)=\sin x,$ we obtain

$$h'(x)=3(\sin x)^2\cos x=3\sin^2x\cos x.$$

### Example: Finding the Equation of a Tangent Line

Find the equation of a line tangent to the graph of $h(x)=\tfrac{1}{(3x-5)^2}$ at $x=2.$

**Solution**

Because we are finding an equation of a line, we need a point. The $x$-coordinate of the point is 2. To find the $y$-coordinate, substitute 2 into $h(x).$ Since $h(2)=\tfrac{1}{(3(2)-5)^2}=1,$ the point is $(2,1).$

For the slope, we need $h'(2).$ To find $h'(x),$ first we rewrite $h(x)=(3x-5)^{-2}$ and apply the power rule to obtain

$$h'(x)=-2(3x-5)^{-3}(3)=-6(3x-5)^{-3}.$$

By substituting, we have $h'(2)=-6(3(2)-5)^{-3}=-6.$ Therefore, the line has equation $y-1=-6(x-2).$ Rewriting, the equation of the line is $y=-6x+13.$

{{< fillin
  question="Find an equation of the line tangent to the graph of $f(x)=(x^2-2)^3$ at $x=-2.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-48x-88"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-48x-88$"
  hint="Use the preceding example as a guide."
>}}

## Combining the Chain Rule with Other Rules

Now that we can combine the chain rule and the power rule, we examine how to combine the chain rule with the other rules we have learned. In particular, we can use it with the formulas for the derivatives of trigonometric functions or with the product rule.

### Example: Using the Chain Rule on a General Cosine Function

Find the derivative of $h(x)=\cos(g(x)).$

**Solution**

Think of $h(x)=\cos(g(x))$ as $f(g(x))$ where $f(x)=\cos x.$ Since $f'(x)=-\sin x,$ we have $f'(g(x))=-\sin(g(x)).$ Then we do the following calculation.

$$\begin{array}{rcll}h'(x)&=&f'(g(x))g'(x)&\quad\text{Apply the chain rule.}\\[4pt] &=&-\sin(g(x))g'(x)&\quad\text{Substitute }f'(g(x))=-\sin(g(x)).\end{array}$$

Thus, the derivative of $h(x)=\cos(g(x))$ is given by $h'(x)=-\sin(g(x))g'(x).$

In the following example we apply the rule that we have just derived.

### Example: Using the Chain Rule on a Cosine Function

Find the derivative of $h(x)=\cos(5x^2).$

**Solution**

Let $g(x)=5x^2.$ Then $g'(x)=10x.$ Using the result from the previous example,

$$\begin{array}{rcl}h'(x)&=&-\sin(5x^2)\cdot10x\\[4pt] &=&-10x\sin(5x^2).\end{array}$$

### Example: Using the Chain Rule on Another Trigonometric Function

Find the derivative of $h(x)=\sec(4x^5+2x).$

**Solution**

Apply the chain rule to $h(x)=\sec(g(x))$ to obtain

$$h'(x)=\sec(g(x))\tan(g(x))g'(x).$$

In this problem, $g(x)=4x^5+2x,$ so we have $g'(x)=20x^4+2.$ Therefore, we obtain

$$\begin{array}{rcl}h'(x)&=&\sec(4x^5+2x)\tan(4x^5+2x)(20x^4+2)\\[4pt] &=&(20x^4+2)\sec(4x^5+2x)\tan(4x^5+2x).\end{array}$$

{{< fillin
  question="Find the derivative of $h(x)=\sin(7x+2).$"
  answer="7\cos(7x+2)"
  answerDisplay="$h'(x)=7\cos(7x+2)$"
  hint="Apply the chain rule to $h(x)=\sin g(x)$ first and then use $g(x)=7x+2.$"
>}}

At this point we provide a list of derivative formulas that may be obtained by applying the chain rule in conjunction with the formulas for derivatives of trigonometric functions. Their derivations are similar to those used in the examples Using the Chain Rule on a General Cosine Function and Using the Chain Rule on Another Trigonometric Function. For convenience, formulas are also given in Leibniz’s notation, which some students find easier to remember. (We discuss the chain rule using Leibniz’s notation at the end of this section.) It is not absolutely necessary to memorize these as separate formulas as they are all applications of the chain rule to previously learned formulas.

{{< callout type="info" >}}
**Using the Chain Rule with Trigonometric Functions.** For all values of $x$ for which the derivative is defined,

$$\begin{aligned}\tfrac{d}{dx}(\sin(g(x)))&=\cos(g(x))g'(x)&\quad \tfrac{d}{dx}\sin u&=\cos u\tfrac{du}{dx}\\[6pt] \tfrac{d}{dx}(\cos(g(x)))&=-\sin(g(x))g'(x)&\quad \tfrac{d}{dx}\cos u&=-\sin u\tfrac{du}{dx}\\[6pt] \tfrac{d}{dx}(\tan(g(x)))&=\sec^2(g(x))g'(x)&\quad \tfrac{d}{dx}\tan u&=\sec^2u\tfrac{du}{dx}\\[6pt] \tfrac{d}{dx}(\cot(g(x)))&=-\csc^2(g(x))g'(x)&\quad \tfrac{d}{dx}\cot u&=-\csc^2u\tfrac{du}{dx}\\[6pt] \tfrac{d}{dx}(\sec(g(x)))&=\sec(g(x))\tan(g(x))g'(x)&\quad \tfrac{d}{dx}\sec u&=\sec u\tan u\tfrac{du}{dx}\\[6pt] \tfrac{d}{dx}(\csc(g(x)))&=-\csc(g(x))\cot(g(x))g'(x)&\quad \tfrac{d}{dx}\csc u&=-\csc u\cot u\tfrac{du}{dx}.\end{aligned}$$
{{< /callout >}}

### Example: Combining the Chain Rule with the Product Rule

Find the derivative of $h(x)=(2x+1)^5(3x-2)^7.$

**Solution**

First apply the product rule, then apply the chain rule to each term of the product.

$$\begin{array}{rcll}h'(x)&=&\tfrac{d}{dx}((2x+1)^5)\cdot(3x-2)^7+\tfrac{d}{dx}((3x-2)^7)\cdot(2x+1)^5&\quad\kern-5pt\begin{array}{l}\text{Apply the}\\[2pt] \text{product rule.}\\[7pt]\end{array}\\[8pt] &=&5(2x+1)^4\cdot2\cdot(3x-2)^7+7(3x-2)^6\cdot3\cdot(2x+1)^5&\quad\kern-5pt\begin{array}{l}\text{Apply the}\\[2pt] \text{chain rule.}\\[7pt]\end{array}\\[8pt] &=&10(2x+1)^4(3x-2)^7+21(3x-2)^6(2x+1)^5&\quad\text{Simplify.}\\[8pt] &=&(2x+1)^4(3x-2)^6(10(3x-2)+21(2x+1))&\quad\kern-5pt\begin{array}{l}\text{Factor out}\\[2pt] (2x+1)^4\text{ and}\\[2pt] (3x-2)^6.\\[7pt]\end{array}\\[8pt] &=&(2x+1)^4(3x-2)^6(72x+1)&\quad\text{Simplify.}\end{array}$$

{{< fillin
  question="Find the derivative of $h(x)=\tfrac{x}{(2x+3)^3}.$"
  answer="\frac{3-4x}{(2x+3)^4}"
  answerDisplay="$h'(x)=\tfrac{3-4x}{(2x+3)^4}$"
  hint="Start out by applying the quotient rule. Remember to use the chain rule to differentiate the denominator."
>}}

## Composites of Three or More Functions

We can now combine the chain rule with other rules for differentiating functions, but when we are differentiating the composition of three or more functions, we need to apply the chain rule more than once. If we look at this situation in general terms, we can generate a formula, but we do not need to remember it, as we can simply apply the chain rule multiple times.

In general terms, first we let

$$k(x)=h(f(g(x))).$$

Then, applying the chain rule once we obtain

$$k'(x)=\tfrac{d}{dx}(h(f(g(x))))=h'(f(g(x)))\cdot\tfrac{d}{dx}f(g(x)).$$

Applying the chain rule again, we obtain

$$k'(x)=h'(f(g(x)))f'(g(x))g'(x).$$

{{< callout type="info" >}}
**Rule: Chain Rule for a Composition of Three Functions.** For all values of $x$ for which the function is differentiable, if

$$k(x)=h(f(g(x))),$$

then

$$k'(x)=h'(f(g(x)))f'(g(x))g'(x).$$

In other words, we are applying the chain rule twice.
{{< /callout >}}

Notice that the derivative of the composition of three functions has three parts. (Similarly, the derivative of the composition of four functions has four parts, and so on.) Also, *remember, we can always work from the outside in, taking one derivative at a time.*

### Example: Differentiating a Composite of Three Functions

Find the derivative of $k(x)=\cos^4(7x^2+1).$

**Solution**

First, rewrite $k(x)$ as

$$k(x)=(\cos(7x^2+1))^4.$$

Then apply the power rule several times.

$$\begin{array}{rcll}k'(x)&=&4(\cos(7x^2+1))^3\left(\tfrac{d}{dx}\cos(7x^2+1)\right)&\enspace\text{Apply the chain rule.}\\[4pt] &=&4(\cos(7x^2+1))^3(-\sin(7x^2+1))\left(\tfrac{d}{dx}(7x^2+1)\right)&\enspace\text{Apply the chain rule.}\\[4pt] &=&4(\cos(7x^2+1))^3(-\sin(7x^2+1))(14x)&\enspace\text{Apply the chain rule.}\\[4pt] &=&-56x\sin(7x^2+1)\cos^3(7x^2+1)&\enspace\text{Simplify.}\end{array}$$

{{< fillin
  question="Find the derivative of $h(x)=\sin^6(x^3).$"
  answer="18x^2\sin^5(x^3)\cos(x^3)"
  answerDisplay="$h'(x)=18x^2\sin^5(x^3)\cos(x^3)$"
  hint="Rewrite $h(x)=\sin^6(x^3)=(\sin(x^3))^6$ and use the example above, Differentiating a Composite of Three Functions, as a guide."
>}}

### Example: Using the Chain Rule in a Velocity Problem

A particle moves along a coordinate axis. Its position at time $t$ is given by $s(t)=\sin(2t)+\cos(3t).$ What is the velocity of the particle at time $t=\tfrac{\pi}{6}?$

**Solution**

To find $v(t),$ the velocity of the particle at time $t,$ we must differentiate $s(t).$ Thus,

$$v(t)=s'(t)=2\cos(2t)-3\sin(3t).$$

Substituting $t=\tfrac{\pi}{6}$ into $v(t),$ we obtain $v\left(\tfrac{\pi}{6}\right)=-2.$

{{< fillin
  question="A particle moves along a coordinate axis. Its position at time $t$ is given by $s(t)=\sin(4t).$ Find its acceleration at time $t.$"
  answer="-16\sin(4t)"
  answerDisplay="$a(t)=-16\sin(4t)$"
  hint="Acceleration is the second derivative of position."
>}}

**Proof**

At this point, we present a very informal proof of the chain rule. For simplicity’s sake we ignore certain issues: For example, we assume that $g(x)\ne g(a)$ for $x\ne a$ in some open interval containing $a.$ We begin by applying the limit definition of the derivative to the function $h(x)$ to obtain $h'(a){:}$

$$h'(a)=\lim\limits_{x\to a}\tfrac{f(g(x))-f(g(a))}{x-a}.$$

Rewriting, we obtain

$$h'(a)=\lim\limits_{x\to a}\tfrac{f(g(x))-f(g(a))}{g(x)-g(a)}\cdot\tfrac{g(x)-g(a)}{x-a}.$$

Although it is clear that

$$\lim\limits_{x\to a}\tfrac{g(x)-g(a)}{x-a}=g'(a),$$

it is not obvious that

$$\lim\limits_{x\to a}\tfrac{f(g(x))-f(g(a))}{g(x)-g(a)}=f'(g(a)).$$

To see that this is true, first recall that since $g$ is differentiable at $a,$ $g$ is also continuous at $a.$ Thus,

$$\lim\limits_{x\to a}g(x)=g(a).$$

Next, make the substitution $y=g(x)$ and $b=g(a)$ and use change of variables in the limit to obtain

$$\lim\limits_{x\to a}\tfrac{f(g(x))-f(g(a))}{g(x)-g(a)}=\lim\limits_{y\to b}\tfrac{f(y)-f(b)}{y-b}=f'(b)=f'(g(a)).$$

Finally,

$$h'(a)=\lim\limits_{x\to a}\tfrac{f(g(x))-f(g(a))}{g(x)-g(a)}\cdot\tfrac{g(x)-g(a)}{x-a}=f'(g(a))g'(a).$$

□

### Example: Using the Chain Rule with Functional Values

Let $h(x)=f(g(x)).$ If $g(1)=4,$ $g'(1)=3,$ and $f'(4)=7,$ find $h'(1).$

**Solution**

Use the chain rule, then substitute.

$$\begin{array}{rcll}h'(1)&=&f'(g(1))g'(1)&\quad\text{Apply the chain rule.}\\[4pt] &=&f'(4)\cdot3&\quad\text{Substitute }g(1)=4\text{ and }g'(1)=3.\\[4pt] &=&7\cdot3&\quad\text{Substitute }f'(4)=7.\\[4pt] &=&21&\quad\text{Simplify.}\end{array}$$

{{< fillin
  question="Given $h(x)=f(g(x)).$ If $g(2)=-3,$ $g'(2)=4,$ and $f'(-3)=7,$ find $h'(2).$"
  answer="28"
  answerForm="decimal"
  answerDisplay="$h'(2)=28$"
  hint="Follow the example above, Using the Chain Rule with Functional Values."
>}}

## The Chain Rule Using Leibniz’s Notation

As with other derivatives that we have seen, we can express the chain rule using Leibniz’s notation. This notation for the chain rule is used heavily in physics applications.

For $h(x)=f(g(x)),$ let $u=g(x)$ and $y=h(x)=f(u).$ Thus,

$$h'(x)=\tfrac{dy}{dx},\quad f'(g(x))=f'(u)=\tfrac{dy}{du}\quad\text{and}\quad g'(x)=\tfrac{du}{dx}.$$

Consequently,

$$\tfrac{dy}{dx}=h'(x)=f'(g(x))g'(x)=\tfrac{dy}{du}\cdot\tfrac{du}{dx}.$$

{{< callout type="info" >}}
**Rule: Chain Rule Using Leibniz’s Notation.** If $y$ is a function of $u,$ and $u$ is a function of $x,$ then

$$\tfrac{dy}{dx}=\tfrac{dy}{du}\cdot\tfrac{du}{dx}.$$
{{< /callout >}}

### Example: Taking a Derivative Using Leibniz’s Notation, Example 1

Find the derivative of $y=\left(\tfrac{x}{3x+2}\right)^5.$

**Solution**

First, let $u=\tfrac{x}{3x+2}.$ Thus, $y=u^5.$ Next, find $\tfrac{du}{dx}$ and $\tfrac{dy}{du}.$ Using the quotient rule,

$$\tfrac{du}{dx}=\tfrac{2}{(3x+2)^2}$$

and

$$\tfrac{dy}{du}=5u^4.$$

Finally, we put it all together.

$$\begin{array}{rcll}\tfrac{dy}{dx}&=&\tfrac{dy}{du}\cdot\tfrac{du}{dx}&\quad\text{Apply the chain rule.}\\[8pt] &=&5u^4\cdot\tfrac{2}{(3x+2)^2}&\quad\text{Substitute }\tfrac{dy}{du}=5u^4\text{ and }\tfrac{du}{dx}=\tfrac{2}{(3x+2)^2}.\\[8pt] &=&5\left(\tfrac{x}{3x+2}\right)^4\cdot\tfrac{2}{(3x+2)^2}&\quad\text{Substitute }u=\tfrac{x}{3x+2}.\\[8pt] &=&\tfrac{10x^4}{(3x+2)^6}&\quad\text{Simplify.}\end{array}$$

It is important to remember that, when using the Leibniz form of the chain rule, the final answer must be expressed entirely in terms of the original variable given in the problem.

### Example: Taking a Derivative Using Leibniz’s Notation, Example 2

Find the derivative of $y=\tan(4x^2-3x+1).$

**Solution**

First, let $u=4x^2-3x+1.$ Then $y=\tan u.$ Next, find $\tfrac{du}{dx}$ and $\tfrac{dy}{du}{:}$

$$\tfrac{du}{dx}=8x-3\quad\text{and}\quad\tfrac{dy}{du}=\sec^2u.$$

Finally, we put it all together.

$$\begin{array}{rcll}\tfrac{dy}{dx}&=&\tfrac{dy}{du}\cdot\tfrac{du}{dx}&\quad\text{Apply the chain rule.}\\[8pt] &=&\sec^2u\cdot(8x-3)&\quad\text{Use }\tfrac{du}{dx}=8x-3\text{ and }\tfrac{dy}{du}=\sec^2u.\\[4pt] &=&\sec^2(4x^2-3x+1)\cdot(8x-3)&\quad\text{Substitute }u=4x^2-3x+1.\end{array}$$

{{< fillin
  question="Use Leibniz’s notation to find the derivative of $y=\cos(x^3).$ Make sure that the final answer is expressed entirely in terms of the variable $x.$"
  answer="-3x^2\sin(x^3)"
  answerDisplay="$\tfrac{dy}{dx}=-3x^2\sin(x^3)$"
  hint="Let $u=x^3.$"
>}}

## Key concepts

- The chain rule allows us to differentiate compositions of two or more functions. It states that for $h(x)=f(g(x)),$

  $$h'(x)=f'(g(x))g'(x).$$

  In Leibniz’s notation this rule takes the form

  $$\tfrac{dy}{dx}=\tfrac{dy}{du}\cdot\tfrac{du}{dx}.$$

- We can use the chain rule with other rules that we have learned, and we can derive formulas for some of them.
- The chain rule combines with the power rule to form a new rule:

  $$\text{If }h(x)=(g(x))^n,\text{ then }h'(x)=n(g(x))^{n-1}g'(x).$$

- When applied to the composition of three functions, the chain rule can be expressed as follows: If $h(x)=f(g(k(x))),$ then $h'(x)=f'(g(k(x)))g'(k(x))k'(x).$

## Key equations

| | |
| :--- | :--- |
| **The chain rule** | $h'(x)=f'(g(x))g'(x)$ |
| **The power rule for functions** | $h'(x)=n(g(x))^{n-1}g'(x)$ |

## Key terms

- **chain rule** — the chain rule defines the derivative of a composite function as the derivative of the outer function evaluated at the inner function times the derivative of the inner function

## Practice

### State the chain rule for the composition of two functions

{{< fillin
  question="Given $y=\sqrt{4u+3}$ and $u=x^2-6x,$ find $\tfrac{dy}{dx}$ by using Leibniz’s notation for the chain rule: $\tfrac{dy}{dx}=\tfrac{dy}{du}\tfrac{du}{dx}.$ Enter the answer in terms of $x.$"
  answer="\frac{4x-12}{\sqrt{4x^2-24x+3}}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{8x-24}{2\sqrt{4u+3}}=\tfrac{4x-12}{\sqrt{4x^2-24x+3}}$"
  hint="Find $\tfrac{dy}{du}$ and $\tfrac{du}{dx},$ multiply them, and substitute $u=x^2-6x.$"
>}}

{{< multiplechoice
  question="Decompose $y=\csc(\pi x+1)$ in the form $y=f(u)$ and $u=g(x).$"
  answer="$y=\csc u$ and $u=\pi x+1$"
  hint="Substitute $u$ into $f(u)$ in each option and compare the result with $y.$"
>}}
$y=\pi u+1$ and $u=\csc x$
$y=\csc u+1$ and $u=\pi x$
$y=\csc u$ and $u=\pi x+1$
{{< /multiplechoice >}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ as a function of $x$ for $y=\csc(\pi x+1).$"
  answer="-\pi\csc(\pi x+1)\cdot\cot(\pi x+1)"
  answerDisplay="$\tfrac{dy}{dx}=-\pi\csc(\pi x+1)\cdot\cot(\pi x+1)$"
  hint="Differentiate the outer function at the inner one, then multiply by the inner function’s derivative."
>}}

{{< fillin
  question="Find an equation of the tangent line to $y=-\sin\left(\tfrac{x}{2}\right)$ at the origin. Enter the equation in the form $y=mx+b.$"
  answer="y=\frac{-1}{2}x"
  answerForm="slope-intercept-form evaluated-trig"
  answerDisplay="$y=\tfrac{-1}{2}x$"
  hint="The line passes through the origin; its slope is $\tfrac{dy}{dx}$ at $x=0,$ found with the chain rule."
>}}

Use the information in the following table to find $h'(a)$ at the given value for $a.$

| $x$ | $f(x)$ | $f'(x)$ | $g(x)$ | $g'(x)$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $2$ | $5$ | $0$ | $2$ |
| $1$ | $1$ | $-2$ | $3$ | $0$ |
| $2$ | $4$ | $4$ | $1$ | $-1$ |
| $3$ | $3$ | $-3$ | $2$ | $3$ |

{{< fillin
  question="$h(x)=f(g(x));$ $a=0.$ Find $h'(a).$"
  answer="10"
  answerForm="decimal"
  answerDisplay="$h'(0)=10$"
  hint="Apply the chain rule, $h'(a)=f'(g(a))g'(a),$ reading each value from the table."
>}}

{{< fillin
  question="$h(x)=f(x+f(x));$ $a=1.$ Find $h'(a).$"
  answer="-4"
  answerForm="decimal"
  answerDisplay="$h'(1)=-4$"
  hint="Apply the chain rule with the inner function $x+f(x),$ and read the values you need from the table."
>}}

The total cost to produce $x$ boxes of Thin Mint Girl Scout cookies is $C$ dollars, where $C=0.0001x^3-0.02x^2+3x+300.$ In $t$ weeks production is estimated to be $x=1{,}600+100t$ boxes.

{{< fillin
  question="Find the marginal cost $C'(x).$"
  answer="0.0003x^2-0.04x+3"
  answerDisplay="$C'(x)=0.0003x^2-0.04x+3$"
  hint="Differentiate $C$ term by term with the power rule."
>}}

{{< fillin
  question="Use Leibniz’s notation for the chain rule, $\tfrac{dC}{dt}=\tfrac{dC}{dx}\cdot\tfrac{dx}{dt},$ to find the rate with respect to time $t$ that the cost is changing. Enter the answer in terms of $x.$"
  answer="100(0.0003x^2-0.04x+3)"
  answerDisplay="$\tfrac{dC}{dt}=100\cdot(0.0003x^2-0.04x+3)$"
  hint="Multiply the marginal cost $\tfrac{dC}{dx}$ by $\tfrac{dx}{dt}.$"
>}}

{{< fillin
  question="Use the rate with respect to time to determine how fast costs are increasing when $t=2$ weeks. Enter the rate in dollars per week."
  answer="90300"
  answerForm="decimal"
  answerDisplay="\$90,300 per week"
  hint="Find the production $x$ at $t=2,$ then evaluate $\tfrac{dC}{dt}$ there."
>}}

{{< fillin
  question="The depth (in feet) of water at a dock changes with the rise and fall of tides. The depth is modeled by the function $D(t)=5\sin\left(\tfrac{\pi}{6}t-\tfrac{7\pi}{6}\right)+8,$ where $t$ is the number of hours after midnight. Find the rate at which the depth is changing at 6 a.m. Round to the nearest tenth, in feet per hour."
  answer="2.3"
  answerForm="decimal"
  answerDisplay="about $2.3$ ft/hr"
  hint="Differentiate $D(t)$ with the chain rule, then evaluate at the number of hours from midnight to 6 a.m."
>}}

### Apply the chain rule together with the power rule

{{< multiplechoice
  question="Decompose $y=(3x^2+1)^3$ in the form $y=f(u)$ and $u=g(x).$"
  answer="$y=u^3$ and $u=3x^2+1$"
  hint="Substitute $u$ into $f(u)$ in each option and compare the result with $y.$"
>}}
$y=u^3$ and $u=3x^2+1$
$y=3u^2+1$ and $u=x^3$
$y=u^3+1$ and $u=3x^2$
{{< /multiplechoice >}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ as a function of $x$ for $y=(3x^2+1)^3.$"
  answer="18x(3x^2+1)^2"
  answerDisplay="$\tfrac{dy}{dx}=18x(3x^2+1)^2$"
  hint="Differentiate the outer function at the inner one, then multiply by the inner function’s derivative."
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=(5-2x)^{-2}.$"
  answer="\frac{4}{(5-2x)^3}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{4}{(5-2x)^3}$"
  hint="Apply the power rule for composition of functions with $g(x)=5-2x,$ watching the sign of $g'(x).$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=(2x^3-x^2+6x+1)^3.$"
  answer="6(2x^3-x^2+6x+1)^2(3x^2-x+3)"
  answerDisplay="$\tfrac{dy}{dx}=6(2x^3-x^2+6x+1)^2(3x^2-x+3)$"
  hint="Apply the power rule for composition of functions with $g(x)=2x^3-x^2+6x+1.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=(\tan x+\sin x)^{-3}.$"
  answer="-3(\tan x+\sin x)^{-4}\cdot(\sec^2x+\cos x)"
  answerDisplay="$\tfrac{dy}{dx}=-3(\tan x+\sin x)^{-4}\cdot(\sec^2x+\cos x)$"
  hint="Apply the power rule for composition of functions with $g(x)=\tan x+\sin x.$"
>}}

{{< fillin
  question="Let $y=(f(x)+5x^2)^4$ and suppose that $f(-1)=-4$ and $\tfrac{dy}{dx}=3$ when $x=-1.$ Find $f'(-1).$"
  answer="\frac{43}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$f'(-1)=10\tfrac{3}{4}$"
  hint="Differentiate with the power rule for composition of functions, substitute $x=-1$ and the given values, and solve for $f'(-1).$"
>}}

{{< fillin
  question="Find the $x$-coordinates at which the tangent line to $y=\left(x-\tfrac{6}{x}\right)^8$ is horizontal. Enter the $x$-coordinates, separated by commas."
  answer="-\sqrt{6},\sqrt{6}"
  answerForm="simplified-radical"
  answerMode="unordered"
  answerDisplay="$x=\pm\sqrt{6}$"
  hint="Find $\tfrac{dy}{dx},$ set it equal to zero, and check which of its factors can be zero."
>}}

The position function of a freight train is given by $s(t)=100(t+1)^{-2},$ with $s$ in meters and $t$ in seconds.

{{< fillin
  question="At time $t=6$ s, find the train’s velocity. Enter the exact value, in meters per second."
  answer="-\frac{200}{343}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{200}{343}$ m/s"
  hint="Differentiate $s(t)$ with the power rule for composition of functions, then substitute $t=6.$"
>}}

{{< fillin
  question="At time $t=6$ s, find the train’s acceleration. Enter the exact value, in meters per second squared."
  answer="\frac{600}{2401}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{600}{2{,}401}$ m/s²"
  hint="Differentiate $s(t)$ twice, then substitute $t=6.$"
>}}

{{< multiplechoice
  question="Using the velocity and the acceleration at $t=6$ s, is the train speeding up or slowing down?"
  answer="slowing down"
  hint="Compare the signs of the velocity and the acceleration at $t=6.$"
>}}
speeding up
slowing down
{{< /multiplechoice >}}

### Apply the chain rule and the product/quotient rules correctly in combination when both are necessary

{{< fillin
  question="Find the derivative of $h(x)=x^3(2x+5)^4.$"
  answer="x^2(2x+5)^3(14x+15)"
  answerDisplay="$h'(x)=x^2(2x+5)^3(14x+15)$"
  hint="Apply the product rule, and use the chain rule to differentiate $(2x+5)^4.$"
>}}

{{< fillin
  question="Find the derivative of $h(x)=\tfrac{x^2}{(4x-1)^2}.$"
  answer="-\frac{2x}{(4x-1)^3}"
  answerDisplay="$h'(x)=-\tfrac{2x}{(4x-1)^3}$"
  hint="Apply the quotient rule, and use the chain rule to differentiate the denominator."
>}}

### Recognize the chain rule for a composition of three or more functions

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\sin(\cos7x).$"
  answer="-7\cos(\cos7x)\cdot\sin7x"
  answerDisplay="$\tfrac{dy}{dx}=-7\cos(\cos7x)\cdot\sin7x$"
  hint="Work from the outside in: differentiate the sine, then the cosine, then $7x.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\cot^3(4x+1).$"
  answer="-12\cot^{2}(4x+1)\cdot\csc^{2}(4x+1)"
  answerDisplay="$\tfrac{dy}{dx}=-12\cot^2(4x+1)\cdot\csc^2(4x+1)$"
  hint="Rewrite $y$ as $(\cot(4x+1))^3$ and apply the chain rule once for each layer, from the outside in."
>}}

The formula for the volume of a sphere is $S=\tfrac{4}{3}\pi r^3,$ where $r$ (in feet) is the radius of the sphere. Suppose a spherical snowball is melting in the sun. Suppose $r=\tfrac{1}{(t+1)^2}-\tfrac{1}{12}$ where $t$ is time in minutes.

{{< fillin
  question="Use the chain rule $\tfrac{dS}{dt}=\tfrac{dS}{dr}\cdot\tfrac{dr}{dt}$ to find the rate at which the snowball is melting. Enter the answer in terms of $r$ and $t.$"
  answer="-\frac{8\pi r^2}{(t+1)^3}"
  answerDisplay="$\tfrac{dS}{dt}=-\tfrac{8\pi r^2}{(t+1)^3}$"
  hint="Find $\tfrac{dS}{dr},$ find $\tfrac{dr}{dt}$ with the chain rule, and multiply them."
>}}

{{< fillin
  question="Find the rate at which the volume is changing at $t=1$ min. Enter the exact value, in cubic feet per minute."
  answer="-\frac{\pi}{36}"
  answerForm="single-term"
  answerDisplay="$-\tfrac{\pi}{36}$ ft³/min"
  hint="Find $r$ at $t=1,$ then evaluate $\tfrac{dS}{dt}$ there."
>}}

### Describe the proof of the chain rule

{{< multiplechoice
  question="The informal proof of the chain rule above assumes that $g(x)\ne g(a)$ for $x\ne a$ in some open interval containing $a.$ For which inner function does that assumption fail at $a=0$?"
  answer="$g(x)=4$"
  hint="For each function, check whether $g(x)-g(0)$ can equal $0$ for some $x\ne0$ close to $0.$"
>}}
$g(x)=x^3$
$g(x)=4$
$g(x)=x^2$
$g(x)=\sin x$
{{< /multiplechoice >}}

{{< fillin
  question="Take $f(u)=u^3,$ $g(x)=x^2+1,$ and $a=2$ in the informal proof of the chain rule above. Find the limit of the first factor, $\tfrac{f(g(x))-f(g(a))}{g(x)-g(a)},$ as $x$ approaches $a.$"
  answer="75"
  answerForm="decimal"
  answerDisplay="$75$"
  hint="Make the proof’s change of variables $y=g(x),$ $b=g(a),$ and recognize the limit that results as a derivative of $f.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 3.6: The Chain Rule](https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Equation numbers are dropped, and cross-references to numbered examples and equations are reworded to name them in place; the hint of the checkpoint on $h'(2),$ which points to the velocity example, is pointed to the example on functional values. Misplaced and unbalanced parentheses are corrected, and the redundant pair in $f((g(x)))$ dropped, in three formulas for a composition of three functions: the two steps that derive the rule, $k'(x)=\tfrac{d}{dx}(h(f(g(x))))=h'(f(g(x)))\cdot\tfrac{d}{dx}f(g(x))$ and $k'(x)=h'(f(g(x)))f'(g(x))g'(x),$ and the last key concept. A period after $-\sin x$ in the solution of the general cosine example is corrected to a comma, and so is the period that breaks the sentence of the power rule for composition of functions in two. Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the tangent-line exercise asks for the equation and not the calculator graph; each decomposition exercise asks for the decomposition as a choice among decompositions and then for $\tfrac{dy}{dx}$; the Leibniz-notation exercise asks for $\tfrac{dy}{dx}$ in terms of $x;$ the horizontal-tangent exercise asks for both $x$-coordinates; the multipart exercises ask for each part separately, with their references to earlier parts reworded, the cost exercise asking for its rate in dollars per week in place of “Include units with the answer”, the snowball exercise asking for the rate in terms of $r$ and $t$ and then for the exact rate, and the train exercise asking for exact values and then whether the train is speeding up or slowing down; and the tide exercise asks for its rate rounded to the nearest tenth. The objectives on combining the chain rule with the product and quotient rules and on the proof of the chain rule, which no exercise with a printed answer serves, each take two items written from the section’s text.</small>
