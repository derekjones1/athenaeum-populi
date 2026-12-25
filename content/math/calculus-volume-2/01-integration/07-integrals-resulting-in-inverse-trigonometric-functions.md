---
title: Integrals Resulting in Inverse Trigonometric Functions
description: >-
  The integration formulas that yield the inverse sine, inverse tangent, and
  inverse secant functions, with the substitutions that put an integrand into
  their form — adapted from OpenStax Calculus Volume 2, Section 1.7.
source_section: "1.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Integrate functions resulting in inverse trigonometric functions.
{{< /callout >}}

In this section we focus on integrals that result in inverse trigonometric functions. We have worked with these functions before. Recall from [Functions and Graphs](/math/calculus-volume-1/01-functions-and-graphs/) that trigonometric functions are not one-to-one unless the domains are restricted. When working with inverses of trigonometric functions, we always need to be careful to take these restrictions into account. Also in [Derivatives](/math/calculus-volume-1/03-derivatives/), we developed formulas for derivatives of inverse trigonometric functions. The formulas developed there give rise directly to integration formulas involving inverse trigonometric functions.

## Integrals that Result in Inverse Sine Functions

Let us begin this last section of the chapter with the three formulas. Along with these formulas, we use substitution to evaluate the integrals. We prove the formula for the inverse sine integral.

{{< callout type="info" >}}
**Rule: Integration Formulas Resulting in Inverse Trigonometric Functions**

The following integration formulas yield inverse trigonometric functions. Assume $a>0$:

1. $$\int\frac{du}{\sqrt{a^2-u^2}}=\sin^{-1}\left(\frac{u}{a}\right)+C$$
2. $$\int\frac{du}{a^2+u^2}=\frac{1}{a}\tan^{-1}\frac{u}{a}+C$$
3. $$\int\frac{du}{u\sqrt{u^2-a^2}}=\frac{1}{a}\sec^{-1}\frac{|u|}{a}+C$$
{{< /callout >}}

**Proof**

Let $y=\sin^{-1}\tfrac{x}{a}.$ Then $a\sin y=x.$ Now let’s use implicit differentiation. We obtain

$$
\begin{aligned}\tfrac{d}{dx}(a\sin y)&=\tfrac{d}{dx}(x)\\[4pt]a\cos y\,\tfrac{dy}{dx}&=1\\[4pt]\tfrac{dy}{dx}&=\tfrac{1}{a\cos y}.\end{aligned}
$$

For $-\tfrac{\pi}{2}\le y\le\tfrac{\pi}{2},$ $\cos y\ge0.$ Thus, applying the Pythagorean identity $\sin^2y+\cos^2y=1,$ we have $\cos y=\sqrt{1-\sin^2y}.$ This gives

$$
\begin{aligned}\tfrac{1}{a\cos y}&=\tfrac{1}{a\sqrt{1-\sin^2y}}\\[4pt]&=\tfrac{1}{\sqrt{a^2-a^2\sin^2y}}\\[4pt]&=\tfrac{1}{\sqrt{a^2-x^2}}.\end{aligned}
$$

Then for $-a<x<a,$ and generalizing to $u,$ we have

$$\int\frac{1}{\sqrt{a^2-u^2}}\,du=\sin^{-1}\left(\frac{u}{a}\right)+C.$$

*Source note:* the source writes $-a\le x\le a;$ at $x=\pm a$ the fraction $\tfrac{1}{\sqrt{a^2-x^2}}$ is not defined, so the endpoints are left out here.

□

### Example: Evaluating a Definite Integral Using Inverse Trigonometric Functions

Evaluate the definite integral $\int_0^{\frac{1}{2}}\tfrac{dx}{\sqrt{1-x^2}}.$

**Solution**

We can go directly to the formula for the antiderivative in the rule on integration formulas resulting in inverse trigonometric functions, and then evaluate the definite integral. We have

$$
\begin{aligned}\int_0^{\frac{1}{2}}\frac{dx}{\sqrt{1-x^2}}&=\sin^{-1}x\,\Big|_0^{\frac{1}{2}}\\[4pt]&=\sin^{-1}\tfrac{1}{2}-\sin^{-1}0\\[4pt]&=\tfrac{\pi}{6}-0\\[4pt]&=\tfrac{\pi}{6}.\end{aligned}
$$

{{< fillin
  question="Evaluate the integral $\int\tfrac{dx}{\sqrt{1-16x^2}}.$"
  answer="\frac{1}{4}\sin^{-1}(4x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{4}\sin^{-1}(4x)+C$"
  hint="Substitute $u=4x.$"
>}}

### Example: Finding an Antiderivative Involving an Inverse Trigonometric Function

Evaluate the integral $\int\tfrac{dx}{\sqrt{4-9x^2}}.$

**Solution**

Substitute $u=3x.$ Then $du=3\,dx$ and we have

$$\int\frac{dx}{\sqrt{4-9x^2}}=\frac{1}{3}\int\frac{du}{\sqrt{4-u^2}}.$$

Applying the formula with $a=2,$ we obtain

$$
\begin{aligned}\int\frac{dx}{\sqrt{4-9x^2}}&=\frac{1}{3}\int\frac{du}{\sqrt{4-u^2}}\\[4pt]&=\tfrac{1}{3}\sin^{-1}\left(\tfrac{u}{2}\right)+C\\[4pt]&=\tfrac{1}{3}\sin^{-1}\left(\tfrac{3x}{2}\right)+C.\end{aligned}
$$

{{< fillin
  question="Find the indefinite integral using an inverse trigonometric function and substitution for $\int\tfrac{dx}{\sqrt{9-x^2}}.$"
  answer="\sin^{-1}\left(\frac{x}{3}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\sin^{-1}\left(\tfrac{x}{3}\right)+C$"
  hint="Use the formula in the rule on integration formulas resulting in inverse trigonometric functions."
>}}

### Example: Evaluating a Definite Integral

Evaluate the definite integral $\int_0^{\sqrt{3}/2}\tfrac{du}{\sqrt{1-u^2}}.$

**Solution**

The format of the problem matches the inverse sine formula. Thus,

$$
\begin{aligned}\int_0^{\sqrt{3}/2}\frac{du}{\sqrt{1-u^2}}&=\sin^{-1}u\,\Big|_0^{\sqrt{3}/2}\\[4pt]&=\left[\sin^{-1}\left(\tfrac{\sqrt{3}}{2}\right)\right]-\left[\sin^{-1}(0)\right]\\[4pt]&=\tfrac{\pi}{3}.\end{aligned}
$$

## Integrals Resulting in Other Inverse Trigonometric Functions

There are six inverse trigonometric functions. However, only three integration formulas are noted in the rule on integration formulas resulting in inverse trigonometric functions because the remaining three are negative versions of the ones we use. The only difference is whether the integrand is positive or negative. Rather than memorizing three more formulas, if the integrand is negative, simply factor out $-1$ and evaluate the integral using one of the formulas already provided. To close this section, we examine one more formula: the integral resulting in the inverse tangent function.

### Example: Finding an Antiderivative Involving the Inverse Tangent Function

Evaluate the integral $\int\tfrac{1}{1+4x^2}\,dx.$

**Solution**

Comparing this problem with the formulas stated in the rule on integration formulas resulting in inverse trigonometric functions, the integrand looks similar to the formula for $\tan^{-1}u+C.$ So we use substitution, letting $u=2x,$ then $du=2\,dx$ and $1/2\,du=dx.$ Then, we have

$$\frac{1}{2}\int\frac{1}{1+u^2}\,du=\frac{1}{2}\tan^{-1}u+C=\frac{1}{2}\tan^{-1}(2x)+C.$$

{{< fillin
  question="Use substitution to find the antiderivative $\int\tfrac{dx}{25+4x^2}.$"
  answer="\frac{1}{10}\tan^{-1}\left(\frac{2x}{5}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{10}\tan^{-1}\left(\tfrac{2x}{5}\right)+C$"
  hint="Use the solving strategy from the preceding example and the rule on integration formulas resulting in inverse trigonometric functions."
>}}

### Example: Applying the Integration Formulas

Evaluate the integral $\int\tfrac{1}{9+x^2}\,dx.$

**Solution**

Apply the formula with $a=3.$ Then,

$$\int\frac{dx}{9+x^2}=\frac{1}{3}\tan^{-1}\left(\frac{x}{3}\right)+C.$$

{{< fillin
  question="Evaluate the integral $\int\tfrac{dx}{16+x^2}.$"
  answer="\frac{1}{4}\tan^{-1}\left(\frac{x}{4}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{4}\tan^{-1}\left(\tfrac{x}{4}\right)+C$"
  hint="Follow the steps in the preceding example."
>}}

### Example: Evaluating a Definite Integral

Evaluate the definite integral $\int_{\sqrt{3}/3}^{\sqrt{3}}\tfrac{dx}{1+x^2}.$

**Solution**

Use the formula for the inverse tangent. We have

$$
\begin{aligned}\int_{\sqrt{3}/3}^{\sqrt{3}}\frac{dx}{1+x^2}&=\tan^{-1}x\,\Big|_{\sqrt{3}/3}^{\sqrt{3}}\\[4pt]&=\left[\tan^{-1}\left(\sqrt{3}\right)\right]-\left[\tan^{-1}\left(\tfrac{\sqrt{3}}{3}\right)\right]\\[4pt]&=\tfrac{\pi}{6}.\end{aligned}
$$

{{< fillin
  question="Evaluate the definite integral $\int_0^2\tfrac{dx}{4+x^2}.$ Enter the exact value."
  answer="\frac{\pi}{8}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{8}$"
  hint="Follow the procedures from the preceding example to solve the problem."
>}}

## Key concepts

- Formulas for derivatives of inverse trigonometric functions developed in [Derivatives of Inverse Functions](/math/calculus-volume-1/03-derivatives/07-derivatives-of-inverse-functions/) lead directly to integration formulas involving inverse trigonometric functions.
- Use the formulas listed in the rule on integration formulas resulting in inverse trigonometric functions to match up the correct format and make alterations as necessary to solve the problem.
- Substitution is often required to put the integrand in the correct form.

*Source note:* the source names the section these derivative formulas come from as Derivatives of Exponential and Logarithmic Functions; its link, and the formulas, are in Derivatives of Inverse Functions.

## Key equations

| | |
| :--- | :--- |
| **Integrals That Produce Inverse Trigonometric Functions** | $\begin{aligned}&\int\tfrac{du}{\sqrt{a^2-u^2}}=\sin^{-1}\left(\tfrac{u}{a}\right)+C\\[4pt]&\int\tfrac{du}{a^2+u^2}=\tfrac{1}{a}\tan^{-1}\left(\tfrac{u}{a}\right)+C\\[4pt]&\int\tfrac{du}{u\sqrt{u^2-a^2}}=\tfrac{1}{a}\sec^{-1}\left(\tfrac{\lvert u\rvert}{a}\right)+C\end{aligned}$ |

*Source note:* the source’s table writes the inverse secant formula with $\tfrac{u}{a}$ where the rule above writes $\tfrac{\lvert u\rvert}{a};$ without the absolute value the formula fails for $u<-a,$ so the table follows the rule.

## Practice

### Integrate functions resulting in inverse trigonometric functions

{{< multiplechoice
  question="Is it true that $\int\tfrac{dx}{1+x^2}=-\cot^{-1}x+C?$"
  answer="yes"
  hint="Differentiate the right side and compare the result with the integrand."
>}}
yes
no
{{< /multiplechoice >}}

Evaluate each integral in terms of an inverse trigonometric function.

{{< fillin
  question="$\int_{\sqrt{3}}^{1}\tfrac{dx}{1+x^2}.$ Enter the exact value."
  answer="-\frac{\pi}{12}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$-\tfrac{\pi}{12}$"
  hint="Use the inverse tangent formula, then subtract its value at the lower limit from its value at the upper limit."
>}}

{{< fillin
  question="$\int_{\tfrac{2}{\sqrt{3}}}^{\sqrt{2}}\tfrac{dx}{|x|\sqrt{x^2-1}}.$ Enter the exact value."
  answer="\frac{\pi}{12}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{12}$"
  hint="Use the inverse secant formula with $a=1,$ then find the angles in $[0,\tfrac{\pi}{2})$ whose secants are the two limits."
>}}

Find each indefinite integral, using appropriate substitutions.

{{< fillin
  question="$\int\tfrac{dx}{|x|\sqrt{x^2-9}}$"
  answer="\frac{1}{3}\sec^{-1}\left(\frac{x}{3}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{3}\sec^{-1}\left(\tfrac{x}{3}\right)+C$"
  hint="The integrand has $|x|$ where the inverse secant formula has $u.$ Read off $a,$ then differentiate to check whether the answer needs an absolute value."
>}}

{{< multiplechoice
  question="Explain the relationship $-\cos^{-1}t+C=\int\tfrac{dt}{\sqrt{1-t^2}}=\sin^{-1}t+C.$ Is it true, in general, that $\cos^{-1}t=-\sin^{-1}t?$"
  answer="no"
  hint="Use the cofunction identity $\cos(\tfrac{\pi}{2}-\theta)=\sin\theta$ to relate the two inverse functions."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Explain what is wrong with the following integral: $\int_1^2\tfrac{dt}{\sqrt{1-t^2}}.$" hint="Look at the values the expression under the radical takes on the interval of integration." >}}
$\sqrt{1-t^2}$ is not defined as a real number when $t>1.$
===CHECKS===
is not defined as a real number
{{< /selfcheck >}}

Find the general antiderivative over the given interval.

{{< fillin
  question="$\int\tfrac{\cos x}{4+\sin^2x}\,dx$ over $[-6,6].$ Enter the general antiderivative, ending in $+C.$"
  answer="\frac{1}{2}\tan^{-1}\left(\frac{\sin x}{2}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\tan^{-1}\left(\tfrac{\sin x}{2}\right)+C$"
  hint="Substitute $u=\sin x$ and match the inverse tangent formula."
>}}

Compute the antiderivative using appropriate substitutions.

{{< fillin
  question="$\int\tfrac{\sin^{-1}t\,dt}{\sqrt{1-t^2}}$"
  answer="\frac{1}{2}\left(\sin^{-1}t\right)^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\left(\sin^{-1}t\right)^2+C$"
  hint="Let $u=\sin^{-1}t$ and find $du.$"
>}}

{{< fillin
  question="$\int\tfrac{\tan^{-1}(2t)}{1+4t^2}\,dt$"
  answer="\frac{1}{4}\left(\tan^{-1}(2t)\right)^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{4}\left(\tan^{-1}(2t)\right)^2+C$"
  hint="Let $u=\tan^{-1}(2t)$ and use the chain rule to find $du.$"
>}}

{{< fillin
  question="$\int\tfrac{\sec^{-1}\left(\tfrac{t}{2}\right)}{|t|\sqrt{t^2-4}}\,dt$"
  answer="\frac{1}{4}\left(\sec^{-1}\left(\frac{t}{2}\right)\right)^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{4}\left(\sec^{-1}\left(\tfrac{t}{2}\right)\right)^2+C$"
  hint="Let $u=\sec^{-1}\left(\tfrac{t}{2}\right)$ and use the chain rule to find $du.$"
>}}

Find the general antiderivative over the given interval.

{{< fillin
  question="$\int\tfrac{1}{x\sqrt{x^2-4}}\,dx$ over $[2,6].$ Enter the general antiderivative, ending in $+C.$"
  answer="\frac{1}{2}\sec^{-1}\left(\frac{|x|}{2}\right)+C"
  accept="\frac{1}{2}\sec^{-1}\left(\frac{x}{2}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\sec^{-1}\left(\tfrac{|x|}{2}\right)+C$"
  hint="Match the integrand to the inverse secant formula and read off $a.$"
>}}

*Source note:* the source’s answer omits the absolute value that the rule’s inverse secant formula has, which is right only for $x>2;$ the key here follows the rule, and the source’s writing is accepted too.

{{< fillin
  question="$\int\tfrac{(\sin x+x\cos x)}{1+x^2\sin^2x}\,dx$ over $[-6,6].$ Enter the general antiderivative, ending in $+C.$"
  answer="\tan^{-1}(x\sin x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tan^{-1}(x\sin x)+C$"
  hint="Look for an inner function whose derivative is the numerator."
>}}

{{< fillin
  question="$\int\tfrac{1}{x+x\ln^2x}\,dx$ over $[0,2].$ Enter the general antiderivative, ending in $+C.$"
  answer="\tan^{-1}(\ln x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tan^{-1}(\ln x)+C$"
  hint="Factor $x$ out of the denominator, then substitute $u=\ln x.$"
>}}

Compute each integral using appropriate substitutions.

{{< fillin
  question="$\int\tfrac{e^t}{\sqrt{1-e^{2t}}}\,dt$"
  answer="\sin^{-1}\left(e^{t}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\sin^{-1}\left(e^t\right)+C$"
  hint="Substitute $u=e^t.$"
>}}

{{< fillin
  question="$\int\tfrac{dt}{t\sqrt{1-\ln^2t}}$"
  answer="\sin^{-1}(\ln t)+C"
  answerForm="plus-constant"
  answerDisplay="$\sin^{-1}(\ln t)+C$"
  hint="Substitute $u=\ln t.$"
>}}

{{< fillin
  question="$\int\tfrac{\cos^{-1}(2t)}{\sqrt{1-4t^2}}\,dt$"
  answer="-\frac{1}{4}\left(\cos^{-1}(2t)\right)^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{4}\left(\cos^{-1}(2t)\right)^2+C$"
  hint="Let $u=\cos^{-1}(2t),$ and watch the sign of $du.$"
>}}

Compute each definite integral.

{{< fillin
  question="$\int_0^{1/2}\tfrac{\tan\left(\sin^{-1}t\right)}{\sqrt{1-t^2}}\,dt.$ Enter the exact value."
  answer="\frac{1}{2}\ln\left(\frac{4}{3}\right)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2}\ln\left(\tfrac{4}{3}\right)$"
  hint="Substitute $u=\sin^{-1}t$ and change the limits of integration."
>}}

{{< fillin
  question="$\int_0^{1/2}\tfrac{\sin\left(\tan^{-1}t\right)}{1+t^2}\,dt.$ Enter the exact value."
  answer="1-\frac{2}{\sqrt{5}}"
  answerForm="exact"
  answerDisplay="$1-\tfrac{2}{\sqrt{5}}$"
  hint="Substitute $u=\tan^{-1}t;$ a right triangle gives the cosine of the new upper limit."
>}}

{{< fillin
  question="For $A>0,$ compute $I(A)=\int_{-A}^{A}\tfrac{dt}{1+t^2}$ and evaluate $\lim_{A\to\infty}I(A),$ the area under the graph of $\tfrac{1}{1+t^2}$ on $(-\infty,\infty).$ Enter $I(A)$ in terms of $A.$"
  answer="2\tan^{-1}(A)"
  answerDisplay="$I(A)=2\tan^{-1}(A)$"
  hint="Evaluate the inverse tangent at both limits; it is an odd function."
>}}

{{< fillin
  question="For $A>0,$ compute $I(A)=\int_{-A}^{A}\tfrac{dt}{1+t^2}$ and evaluate $\lim_{A\to\infty}I(A),$ the area under the graph of $\tfrac{1}{1+t^2}$ on $(-\infty,\infty).$ Enter the exact value of the limit."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\pi$"
  hint="Ask what value $\tan^{-1}A$ approaches as $A$ grows without bound."
>}}

{{< fillin
  question="Use the substitution $u=\sqrt{2}\cot x$ and the identity $1+\cot^2x=\csc^2x$ to evaluate $\int\tfrac{dx}{1+\cos^2x}.$ (Hint: Multiply the top and bottom of the integrand by $\csc^2x.$) Enter the antiderivative in terms of $\cot x.$"
  answer="-\frac{1}{\sqrt{2}}\tan^{-1}\left(\sqrt{2}\cot x\right)+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{\sqrt{2}}\tan^{-1}\left(\sqrt{2}\cot x\right)+C$"
  hint="After multiplying through, rewrite $\csc^2x$ in the denominator with the identity, then find $du$ and keep its sign."
>}}

*Source note:* the source’s solution drops a minus sign when it writes its antiderivative back in terms of $x;$ the key here keeps the sign the substitution gives.

{{< fillin
  question="Approximate the points at which the graphs of $f(x)=x^2-1$ and $g(x)=(x^2+1)^{\frac{1}{2}}$ intersect to four decimal places, and approximate the area between their graphs to three decimal places. Enter the $x$-value(s) of every intersection point."
  answer="-1.7321,1.7321"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$x\approx\pm1.7321$"
  hint="Set $f(x)=g(x),$ square both sides, and solve for $x^2;$ check each candidate in the original equation."
>}}

{{< fillin
  question="Approximate the points at which the graphs of $f(x)=x^2-1$ and $g(x)=(x^2+1)^{\frac{1}{2}}$ intersect to four decimal places, and approximate the area between their graphs to three decimal places. Enter the area between the graphs."
  answer="4.781"
  answerForm="decimal"
  answerDisplay="$4.781$"
  hint="Integrate $g(x)-f(x)$ over the interval on which $g(x)\ge f(x),$ with a calculator or a left endpoint estimate."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 1.7: Integrals Resulting in Inverse Trigonometric Functions](https://openstax.org/books/calculus-volume-2/pages/1-7-integrals-resulting-in-inverse-trigonometric-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The rule’s equation numbers are dropped, and the checkpoints’ hints name the preceding example instead of its number. Each checkpoint is an interactive component. The Key concepts’ pointer to the section where the inverse trigonometric derivatives were developed is corrected from Derivatives of Exponential and Logarithmic Functions to Derivatives of Inverse Functions, which the source’s own link names, and the Key equations table’s inverse secant formula takes the absolute value the rule writes. Selected end-of-section exercises are adapted into interactive practice, with the [T] technology marker dropped: the exercises that repeat a worked example or a checkpoint of the section are not asked; the exercise on $\cos^{-1}t$ and $\sin^{-1}t$ asks the yes-or-no question only, not the explanation; the antiderivative-and-graph exercises ask the general antiderivative only, not the graphs or the value of $C,$ and their instruction lines say so; the inverse secant antiderivative of $\tfrac{1}{x\sqrt{x^2-4}}$ is keyed with the absolute value the rule writes, where the source’s answer omits it, and the source’s writing is accepted too; the improper-area exercise asks $I(A)$ and its limit as two items and writes the interval $(-\infty,\infty)$ where the source writes $[-\infty,\infty];$ the substitution exercise on $\tfrac{1}{1+\cos^2x}$ asks the antiderivative in terms of $\cot x$ and keeps a minus sign its source solution drops; and the intersection exercise asks the intersection points and the area as two items. One yes-or-no item, on $\cot^{-1}x,$ is written from the section’s statement that the remaining inverse trigonometric integrals are negative versions of the three in the rule, so the page’s yes-or-no items are not all one verdict. The section has no key terms. The answer graphs of the antiderivative-and-graph exercises are not drawn. In the proof of the inverse sine formula the interval is the open one, $-a<x<a,$ with a source note, and the missing periods after the objective and one hint are supplied.</small>
