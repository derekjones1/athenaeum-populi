---
title: "Other Strategies for Integration"
description: >-
  Using a table of integrals and a computer algebra system to evaluate
  integrals, and reconciling answers that look different but are equivalent —
  adapted from OpenStax Calculus Volume 2, Section 3.5.
source_section: "3.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use a table of integrals to solve integration problems.
- Use a computer algebra system (CAS) to solve integration problems.
{{< /callout >}}

In addition to the techniques of integration we have already seen, several other tools are widely available to assist with the process of integration. Among these tools are **integration tables**, which are readily available in many books, including the appendices to the book this page is adapted from. Also widely available are **computer algebra systems (CAS)**, which are found on calculators and in many campus computer labs, and are free online.

## Tables of Integrals

Integration tables, if used in the right manner, can be a handy way either to evaluate or check an integral quickly. Keep in mind that when using a table to check an answer, it is possible for two completely correct solutions to look very different. For example, in [Trigonometric Substitution](/math/calculus-volume-2/03-techniques-of-integration/03-trigonometric-substitution/), we found that, by using the substitution $x=\tan\theta,$ we can arrive at

$$\int\tfrac{dx}{\sqrt{1+x^2}}=\ln\left(x+\sqrt{x^2+1}\right)+C.$$

However, using $x=\sinh\theta,$ we obtained a different solution—namely,

$$\int\tfrac{dx}{\sqrt{1+x^2}}=\sinh^{-1}x+C.$$

We later showed algebraically that the two solutions are equivalent. That is, we showed that $\sinh^{-1}x=\ln\left(x+\sqrt{x^2+1}\right).$ In this case, the two antiderivatives that we found were actually equal. This need not be the case. However, as long as the difference in the two antiderivatives is a constant, they are equivalent.

### Example: Using a Formula from a Table to Evaluate an Integral

Use the table formula

$$\int\tfrac{\sqrt{a^2-u^2}}{u^2}\,du=-\tfrac{\sqrt{a^2-u^2}}{u}-\sin^{-1}\tfrac{u}{a}+C$$

to evaluate $\int\tfrac{\sqrt{16-e^{2x}}}{e^x}\,dx.$

**Solution**

If we look at integration tables, we see that several formulas contain expressions of the form $\sqrt{a^2-u^2}.$ This expression is actually similar to $\sqrt{16-e^{2x}},$ where $a=4$ and $u=e^x.$ Keep in mind that we must also have $du=e^x\,dx.$ Multiplying the numerator and the denominator of the given integral by $e^x$ should help to put this integral in a useful form. Thus, we now have

$$\int\tfrac{\sqrt{16-e^{2x}}}{e^x}\,dx=\int\tfrac{\sqrt{16-e^{2x}}}{e^{2x}}e^x\,dx.$$

Substituting $u=e^x$ and $du=e^x\,dx$ produces $\int\tfrac{\sqrt{a^2-u^2}}{u^2}\,du.$ From the integration table,

$$\int\tfrac{\sqrt{a^2-u^2}}{u^2}\,du=-\tfrac{\sqrt{a^2-u^2}}{u}-\sin^{-1}\tfrac{u}{a}+C.$$

Thus,

$$
\begin{aligned}\int\tfrac{\sqrt{16-e^{2x}}}{e^x}\,dx&=\int\tfrac{\sqrt{16-e^{2x}}}{e^{2x}}e^x\,dx&&\text{Substitute }u=e^x\text{ and }du=e^x\,dx.\\[4pt]&=\int\tfrac{\sqrt{4^2-u^2}}{u^2}\,du&&\text{Apply the formula using }a=4.\\[4pt]&=-\tfrac{\sqrt{4^2-u^2}}{u}-\sin^{-1}\tfrac{u}{4}+C&&\text{Substitute }u=e^x.\\[4pt]&=-\tfrac{\sqrt{16-e^{2x}}}{e^x}-\sin^{-1}\left(\tfrac{e^x}{4}\right)+C.\end{aligned}
$$

## Computer Algebra Systems

If available, a CAS is a faster alternative to a table for solving an integration problem. Many such systems are widely available and are, in general, quite easy to use.

### Example: Using a Computer Algebra System to Evaluate an Integral

Use a computer algebra system to evaluate $\int\tfrac{dx}{\sqrt{x^2-4}}.$ Compare this result with $\ln\left|\tfrac{\sqrt{x^2-4}}{2}+\tfrac{x}{2}\right|+C,$ a result we might have obtained if we had used trigonometric substitution.

**Solution**

Using Wolfram Alpha, we obtain

$$\int\tfrac{dx}{\sqrt{x^2-4}}=\ln\left|\sqrt{x^2-4}+x\right|+C.$$

Notice that

$$\ln\left|\tfrac{\sqrt{x^2-4}}{2}+\tfrac{x}{2}\right|+C=\ln\left|\tfrac{\sqrt{x^2-4}+x}{2}\right|+C=\ln\left|\sqrt{x^2-4}+x\right|-\ln2+C.$$

Since these two antiderivatives differ by only a constant, the solutions are equivalent. We could have also demonstrated that each of these antiderivatives is correct by differentiating them.

You can access an [integral calculator](http://www.openstax.org/l/20_intcalc) for more examples.

### Example: Using a CAS to Evaluate an Integral

Evaluate $\int\sin^3x\,dx$ using a CAS. Compare the result to $\tfrac{1}{3}\cos^3x-\cos x+C,$ the result we might have obtained using the technique for integrating odd powers of $\sin x$ discussed earlier in this chapter.

**Solution**

Using Wolfram Alpha, we obtain

$$\int\sin^3x\,dx=\tfrac{1}{12}(\cos(3x)-9\cos x)+C.$$

This looks quite different from $\tfrac{1}{3}\cos^3x-\cos x+C.$ To see that these antiderivatives are equivalent, we can make use of a few trigonometric identities:

$$
\begin{aligned}\tfrac{1}{12}(\cos(3x)-9\cos x)&=\tfrac{1}{12}(\cos(x+2x)-9\cos x)\\[4pt]&=\tfrac{1}{12}(\cos(x)\cos(2x)-\sin(x)\sin(2x)-9\cos x)\\[4pt]&=\tfrac{1}{12}\left(\cos x\left(2\cos^2x-1\right)-\sin x(2\sin x\cos x)-9\cos x\right)\\[4pt]&=\tfrac{1}{12}\left(2\cos^3x-\cos x-2\cos x\left(1-\cos^2x\right)-9\cos x\right)\\[4pt]&=\tfrac{1}{12}\left(4\cos^3x-12\cos x\right)\\[4pt]&=\tfrac{1}{3}\cos^3x-\cos x.\end{aligned}
$$

Thus, the two antiderivatives are identical.

We may also use a CAS to compare the graphs of the two functions, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"One wave drawn from x = −7 to x = 7, labeled with both formulas, y = (1/3)cos³x − cos x and y = (1/12)(cos(3x) − 9cos x). It rises and falls between about −0.67 and 0.67, with a low point at x = 0, and repeats about every 6.3 units.","xMin":-7.4,"xMax":7.4,"yMin":-0.9,"yMax":0.9,"xUnit":30,"yUnit":130,"maxWidth":500,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":0.4,"functions":[{"f":"(1/3)cos(x)^3-cos(x)","from":-7,"to":7,"arrows":false}],"texts":[{"at":[-7,0.79],"text":"y = ⅓cos³x − cos x","italic":true},{"at":[0.6,0.79],"text":"y = (1/12)(cos(3x) − 9cos x)","italic":true}]}
{{< /apfigure >}}

*The graphs of $y=\tfrac{1}{3}\cos^3x-\cos x$ and $y=\tfrac{1}{12}(\cos(3x)-9\cos x)$ are identical.*

{{< fillin
  question="Use a CAS to evaluate $\int\tfrac{dx}{\sqrt{x^2+4}}.$"
  answer="\sinh^{-1}(\frac{x}{2})+C"
  accept="\ln\left|\sqrt{x^{2}+4}+x\right|+C"
  answerForm="plus-constant"
  answerDisplay="$\sinh^{-1}\left(\tfrac{x}{2}\right)+C$ or $\ln\left|\sqrt{x^2+4}+x\right|+C$"
  hint="Look for a table formula with a sum of two squares under a radical, or substitute $x=2\tan\theta$ or $x=2\sinh\theta.$"
>}}

## Key concepts

- An integration table may be used to evaluate indefinite integrals.
- A CAS (or computer algebra system) may be used to evaluate indefinite integrals.
- It may require some effort to reconcile equivalent solutions obtained using different methods.

## Key terms

- **computer algebra system (CAS)** — technology used to perform many mathematical tasks, including integration
- **integration table** — a table that lists integration formulas

## Practice

### Use a table of integrals to solve integration problems

The exercises of this group use the following formulas from the table of integrals, written with the table’s own letters. Take $a>0$ in each formula that holds $a,$ except the last, where $a\ne0.$

$$
\begin{aligned}\int u^n\,du&=\tfrac{u^{n+1}}{n+1}+C,\ n\ne-1\\[6pt]\int\tfrac{du}{u}&=\ln|u|+C\\[6pt]\int a^u\,du&=\tfrac{a^u}{\ln a}+C,\ a\ne1\\[6pt]\int\csc^2u\,du&=-\cot u+C\\[6pt]\int\csc u\cot u\,du&=-\csc u+C\\[6pt]\int\tan u\,du&=\ln|\sec u|+C\\[6pt]\int\tfrac{du}{\sqrt{a^2-u^2}}&=\sin^{-1}\tfrac{u}{a}+C\\[6pt]\int\tfrac{du}{a^2+u^2}&=\tfrac{1}{a}\tan^{-1}\tfrac{u}{a}+C\\[6pt]\int\tan^2u\,du&=\tan u-u+C\\[6pt]\int\tan^nu\,du&=\tfrac{1}{n-1}\tan^{n-1}u-\int\tan^{n-2}u\,du,\ n\ne1\\[6pt]\int u^n\tan^{-1}u\,du&=\tfrac{1}{n+1}\left[u^{n+1}\tan^{-1}u-\int\tfrac{u^{n+1}\,du}{1+u^2}\right],\ n\ne-1\\[6pt]\int\sqrt{a^2+u^2}\,du&=\tfrac{u}{2}\sqrt{a^2+u^2}+\tfrac{a^2}{2}\ln\left(u+\sqrt{a^2+u^2}\right)+C\\[6pt]\int\tfrac{\sqrt{a^2+u^2}}{u}\,du&=\sqrt{a^2+u^2}-a\ln\left|\tfrac{a+\sqrt{a^2+u^2}}{u}\right|+C\\[6pt]\int\tfrac{du}{\sqrt{a^2+u^2}}&=\ln\left(u+\sqrt{a^2+u^2}\right)+C\\[6pt]\int\tfrac{du}{\sqrt{u^2-a^2}}&=\ln\left|u+\sqrt{u^2-a^2}\right|+C\\[6pt]\int\tfrac{du}{u(a+bu)}&=\tfrac{1}{a}\ln\left|\tfrac{u}{a+bu}\right|+C\end{aligned}
$$

*Source note:* the source’s table states neither $a\ne1$ in the formula for $\int a^u\,du$ nor $n\ne1$ in the formula for $\int\tan^nu\,du;$ each formula divides by zero there, so the conditions are added.

Use a table of integrals to evaluate the following integrals.

{{< fillin
  question="$\int\tfrac{x+3}{x^2+2x+2}\,dx$"
  answer="\frac{1}{2}\ln|x^{2}+2x+2|+2\arctan(x+1)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\ln\left|x^2+2x+2\right|+2\arctan(x+1)+C$"
  hint="Split the numerator into a multiple of the derivative of the denominator plus a constant, and complete the square in the denominator of the second piece."
>}}

{{< fillin
  question="$\int\tfrac{1}{\sqrt{x^2+6x}}\,dx$"
  answer="\ln\left|x+3+\sqrt{x^{2}+6x}\right|+C"
  accept="\cosh^{-1}(\frac{x+3}{3})+C"
  answerForm="plus-constant"
  answerDisplay="$\ln\left|x+3+\sqrt{x^2+6x}\right|+C$"
  hint="Complete the square under the radical, then decide what $u$ and $a$ are."
>}}

*Source note:* the source’s answer is an inverse hyperbolic function that is defined only on the part of the domain where $x>0.$ The key here holds for $x<-6$ too, and the source’s form is also accepted.

{{< fillin
  question="$\int x\cdot2^{x^2}\,dx$"
  answer="\frac{2^{x^{2}-1}}{\ln2}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{2^{x^2-1}}{\ln2}+C$"
  hint="Substitute for the exponent, then look for the formula with a constant base."
>}}

{{< fillin
  question="$\int\tfrac{dy}{\sqrt{4-y^2}}$"
  answer="\arcsin(\frac{y}{2})+C"
  answerForm="plus-constant"
  answerDisplay="$\arcsin\left(\tfrac{y}{2}\right)+C$"
  hint="Compare the signs under the radical with the signs in the formulas, then find $a.$"
>}}

{{< fillin
  question="$\int\csc(2w)\cot(2w)\,dw$"
  answer="-\frac{1}{2}\csc(2w)+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}\csc(2w)+C$"
  hint="Let $u=2w$ and account for the constant in $du.$"
>}}

{{< fillin
  question="$\int_0^1\tfrac{3x\,dx}{\sqrt{x^2+8}}.$ Enter the exact value."
  answer="9-6\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$9-6\sqrt{2}$"
  hint="Let $u$ be the expression under the radical, and change the limits of integration."
>}}

{{< fillin
  question="$\int_0^{\pi/2}\tan^2\left(\tfrac{x}{2}\right)dx.$ Enter the exact value."
  answer="2-\frac{\pi}{2}"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$2-\tfrac{\pi}{2}$"
  hint="Let $u=\tfrac{x}{2},$ change the limits of integration, and account for the constant in $du.$"
>}}

{{< fillin
  question="$\int\tan^5(3x)\,dx$"
  answer="\frac{1}{12}\tan^{4}(3x)-\frac{1}{6}\tan^{2}(3x)+\frac{1}{3}\ln|\sec(3x)|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{12}\tan^4(3x)-\tfrac{1}{6}\tan^2(3x)+\tfrac{1}{3}\ln|\sec(3x)|+C$"
  hint="Let $u=3x,$ then use the formula that lowers the power until the integral that remains is in the list."
>}}

Use tables to evaluate the integrals. You may need to complete the square or change variables to put the integral into a form given in the table.

{{< fillin
  question="$\int\tfrac{dx}{x^2+2x+10}$"
  answer="\frac{1}{3}\arctan(\frac{x+1}{3})+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{3}\arctan\left(\tfrac{x+1}{3}\right)+C$"
  hint="Complete the square in the denominator, then decide what $u$ and $a$ are."
>}}

{{< fillin
  question="$\int\tfrac{e^x}{\sqrt{e^{2x}-4}}\,dx$"
  answer="\ln(e^{x}+\sqrt{-4+e^{2x}})+C"
  answerForm="plus-constant"
  answerDisplay="$\ln\left(e^x+\sqrt{-4+e^{2x}}\right)+C$"
  hint="Write $e^{2x}$ as a square, and let $u$ be the function that is squared."
>}}

{{< fillin
  question="$\int\tfrac{\arctan(x^3)}{x^4}\,dx$"
  answer="\ln|x|-\frac{1}{6}\ln(x^{6}+1)-\frac{\arctan(x^{3})}{3x^{3}}+C"
  accept="\ln x-\frac{1}{6}\ln(x^{6}+1)-\frac{\arctan(x^{3})}{3x^{3}}+C"
  answerForm="plus-constant"
  answerDisplay="$\ln|x|-\tfrac{1}{6}\ln\left(x^6+1\right)-\tfrac{\arctan(x^3)}{3x^3}+C$"
  hint="Let $u=x^3$ and write the whole integrand in terms of $u;$ the power of $u$ that results is negative. The integral the formula leaves takes a second substitution."
>}}

*Source note:* the source prints the logarithm in this answer without absolute value bars, which leaves the answer undefined on part of the integrand’s domain; the key here has them, and the source’s form is also accepted.

Use tables to perform the integration.

{{< fillin
  question="$\int\tfrac{dx}{\sqrt{x^2+16}}$"
  answer="\ln\left|x+\sqrt{16+x^{2}}\right|+C"
  answerForm="plus-constant"
  answerDisplay="$\ln\left|x+\sqrt{16+x^2}\right|+C$"
  hint="Compare the signs under the radical with the signs in the formulas, then find $a.$"
>}}

{{< fillin
  question="$\int\tfrac{dx}{1-\cos(4x)}$"
  answer="-\frac{1}{4}\cot(2x)+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{4}\cot(2x)+C$"
  hint="Use a power-reducing identity to write the denominator as a multiple of a squared function."
>}}

{{< fillin
  question="Find the area bounded by $y=\tfrac{5}{4+25x^2},$ $x=0,$ $y=0,$ and $x=4.$ Use a table of integrals or a CAS. Enter the exact value."
  answer="\frac{1}{2}\arctan(10)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2}\arctan10$"
  hint="Write the area as a definite integral, and write $25x^2$ as the square of a new variable."
>}}

{{< fillin
  question="Use substitution and a table of integrals to find the area of the surface generated by revolving the curve $y=e^x,$ $0\le x\le3,$ about the $x$-axis. (Round the answer to two decimal places.)"
  answer="1273.37"
  answerForm="decimal"
  answerDisplay="$1{,}273.37$"
  hint="Set up the surface area integral, let $u=e^x,$ and evaluate every term of the antiderivative at both limits."
>}}

*Source note:* the source’s printed answer leaves out one term of the antiderivative at the lower limit. The key here includes it.

{{< fillin
  question="Use a CAS or tables to find the area of the surface generated by revolving the curve $y=\cos x,$ $0\le x\le\tfrac{\pi}{2},$ about the $x$-axis. (Round the answer to two decimal places.)"
  answer="7.21"
  answerForm="decimal"
  answerDisplay="$7.21$"
  hint="Set up the surface area integral, and let $u$ be the function that is squared under the radical."
>}}

{{< fillin
  question="Find the length of the curve $y=e^x$ over $[0,\ln(2)].$ Enter the exact value."
  answer="\sqrt{5}-\sqrt{2}+\ln\left|\frac{2+2\sqrt{2}}{1+\sqrt{5}}\right|"
  answerForm="exact"
  answerDisplay="$\sqrt{5}-\sqrt{2}+\ln\left|\tfrac{2+2\sqrt{2}}{1+\sqrt{5}}\right|$"
  hint="Set up the arc length integral, let $u=e^x,$ and write $dx$ in terms of $u$ and $du.$"
>}}

{{< fillin
  question="Find the average value of the function $f(x)=\tfrac{1}{x^2+1}$ over the interval $[-3,3].$ Enter the exact value."
  answer="\frac{1}{3}\arctan(3)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{3}\arctan(3)$"
  hint="Divide the integral over the interval by the interval’s length."
>}}

### Use a computer algebra system (CAS) to solve integration problems

{{< fillin
  question="Evaluate $\int\tfrac{dw}{1+\sec\left(\tfrac{w}{2}\right)}.$"
  answer="2\cot(\frac{w}{2})-2\csc(\frac{w}{2})+w+C"
  answerForm="plus-constant"
  answerDisplay="$2\cot\left(\tfrac{w}{2}\right)-2\csc\left(\tfrac{w}{2}\right)+w+C$"
  hint="Write the secant as a reciprocal and clear the compound fraction, then multiply the numerator and the denominator by the conjugate of the denominator."
>}}

{{< fillin
  question="Evaluate $\int_0^t\tfrac{ds}{4\cos s+3\sin s}.$ Enter the answer in terms of $t.$"
  answer="\frac{1}{5}\ln\left|\frac{2(5+4\sin t-3\cos t)}{4\cos t+3\sin t}\right|"
  accept="\frac{1}{5}\ln(\frac{2(5+4\sin t-3\cos t)}{4\cos t+3\sin t})"
  answerDisplay="$\tfrac{1}{5}\ln\left|\tfrac{2(5+4\sin t-3\cos t)}{4\cos t+3\sin t}\right|$"
  hint="The substitution $z=\tan\left(\tfrac{s}{2}\right)$ turns the integrand into a rational function. Evaluate the antiderivative at both limits."
>}}

*Source note:* the source uses $t$ both for the upper limit and for the variable of integration; the variable of integration is $s$ here.

{{< fillin
  question="Evaluate $\int\tfrac{dx}{x^{1/2}+x^{1/3}}.$"
  answer="6x^{\frac{1}{6}}-3x^{\frac{1}{3}}+2\sqrt{x}-6\ln(1+x^{\frac{1}{6}})+C"
  answerForm="plus-constant"
  answerDisplay="$6x^{1/6}-3x^{1/3}+2\sqrt{x}-6\ln\left[1+x^{1/6}\right]+C$"
  hint="Substitute the root of $x$ that makes both powers in the denominator whole-number powers of $u,$ then use long division."
>}}

{{< fillin
  question="Evaluate $\int x^3\sin x\,dx.$"
  answer="-x^{3}\cos x+3x^{2}\sin x+6x\cos x-6\sin x+C"
  answerForm="plus-constant"
  answerDisplay="$-x^3\cos x+3x^2\sin x+6x\cos x-6\sin x+C$"
  hint="Integrate by parts more than once, choosing $u$ so that its power goes down each time."
>}}

{{< fillin
  question="Evaluate $\int\tfrac{x}{1+e^{-x^2}}\,dx.$"
  answer="\frac{1}{2}(x^{2}+\ln|1+e^{-x^{2}}|)+C"
  accept="\frac{1}{2}\ln(1+e^{x^{2}})+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\left(x^2+\ln\left|1+e^{-x^2}\right|\right)+C$"
  hint="Multiply the numerator and the denominator by the exponential that clears the negative exponent, then substitute for the new denominator."
>}}

{{< fillin
  question="Evaluate $\int\tfrac{dx}{x\sqrt{x-1}}.$"
  answer="2\arctan(\sqrt{x-1})+C"
  answerForm="plus-constant"
  answerDisplay="$2\arctan\left(\sqrt{x-1}\right)+C$"
  hint="Let $u$ be the whole radical, and write both $x$ and $dx$ in terms of $u.$"
>}}

{{< fillin
  question="Evaluate $\int_0^{\pi/4}\cos(2x)\,dx.$ Enter the exact value."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Let $u=2x,$ change the limits of integration, and account for the constant in $du.$"
>}}

{{< fillin
  question="Evaluate $\int_0^8\tfrac{2x}{\sqrt{x^2+36}}\,dx.$"
  answer="8"
  answerForm="decimal"
  answerDisplay="$8$"
  hint="Let $u$ be the expression under the radical, and change the limits of integration."
>}}

{{< fillin
  question="Evaluate $\int\tfrac{dx}{x^2+4x+13}.$"
  answer="\frac{1}{3}\arctan(\frac{1}{3}(x+2))+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{3}\arctan\left(\tfrac{1}{3}(x+2)\right)+C$"
  hint="Complete the square in the denominator."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 3.5: Other Strategies for Integration](https://openstax.org/books/calculus-volume-2/pages/3-5-other-strategies-for-integration) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source’s appendix with its table of integrals is not reproduced: the introduction calls the appendices those of the book this page is adapted from, the first example’s reference to the formula by its number in Appendix A is dropped, the formula being written out there, and Practice opens with the formulas of the table that its exercises need, two of them with a condition the table does not state. The source graph is recreated as an apfigure spec on a narrower window than the source’s, so that its numbers stand clear of the curve, with the curve in one color and the fractions in its two labels written on one line. The checkpoint is an interactive component that accepts both forms the source prints, and its hint, which in the source says only that answers may vary, is replaced by one that names a method. Selected end-of-section exercises are adapted into interactive practice: the technology marker is dropped; the exercises the source sets for a CAS or a calculator say “Evaluate” and can also be worked by hand; instructions to enter an exact value, or an answer in terms of $t,$ are added, and the average-value exercise asks for the exact value only, not the decimal the source prints beside it; the exercise on $\sqrt{x^2+6x}$ is keyed in a form that holds on the whole domain, and also accepts the source’s form; the exercise on $\tfrac{\arctan(x^3)}{x^4}$ is keyed with absolute value bars, and also accepts the source’s form without them; the exercise on $\tfrac{x}{1+e^{-x^2}}$ also accepts the form its substitution gives directly; the exercise on $\tfrac{1}{4\cos s+3\sin s},$ whose variable of integration is $s$ because the source uses $t$ both for it and for the upper limit, also accepts its answer written without absolute value bars, which change nothing where the integral from $0$ to $t$ exists; and the answer to the exercise on the surface generated by $y=e^x$ is corrected.</small>
