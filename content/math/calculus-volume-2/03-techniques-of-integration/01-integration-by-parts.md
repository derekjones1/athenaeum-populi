---
title: Integration by Parts
description: >-
  The integration-by-parts formula, how to choose u and dv with the LIATE
  mnemonic, repeated integration by parts, and the formula for definite
  integrals — adapted from OpenStax Calculus Volume 2, Section 3.1.
source_section: "3.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize when to use integration by parts.
- Use the integration-by-parts formula to solve integration problems.
- Use the integration-by-parts formula for definite integrals.
{{< /callout >}}

By now we have a fairly thorough procedure for how to evaluate many basic integrals. However, although we can integrate $\int x\sin(x^2)\,dx$ by using the substitution, $u=x^2,$ something as simple looking as $\int x\sin x\,dx$ defies us. Many students want to know whether there is a product rule for integration. There isn’t, but there is a technique based on the product rule for differentiation that allows us to exchange one integral for another. We call this technique **integration by parts**.

## The Integration-by-Parts Formula

If $h(x)=f(x)g(x),$ then by using the product rule, we obtain $h'(x)=f'(x)g(x)+g'(x)f(x).$ Although at first it may seem counterproductive, let’s now integrate both sides of this equation: $\int h'(x)\,dx=\int\left(g(x)f'(x)+f(x)g'(x)\right)dx.$

This gives us

$$h(x)=f(x)g(x)=\int g(x)f'(x)\,dx+\int f(x)g'(x)\,dx.$$

Now we solve for $\int f(x)g'(x)\,dx$:

$$\int f(x)g'(x)\,dx=f(x)g(x)-\int g(x)f'(x)\,dx.$$

By making the substitutions $u=f(x)$ and $v=g(x),$ which in turn make $du=f'(x)\,dx$ and $dv=g'(x)\,dx,$ we have the more compact form

$$\int u\,dv=uv-\int v\,du.$$

{{< callout type="info" >}}
**Integration by Parts**

Let $u=f(x)$ and $v=g(x)$ be functions with continuous derivatives. Then, the integration-by-parts formula for the integral involving these two functions is:

$$\int u\,dv=uv-\int v\,du.$$
{{< /callout >}}

The advantage of using the integration-by-parts formula is that we can use it to exchange one integral for another, possibly easier, integral. The following example illustrates its use.

### Example: Using Integration by Parts 1

Use integration by parts with $u=x$ and $dv=\sin x\,dx$ to evaluate $\int x\sin x\,dx.$

**Solution**

By choosing $u=x,$ we have $du=1\,dx.$ Since $dv=\sin x\,dx,$ we get $v=\int\sin x\,dx=-\cos x.$ It is handy to keep track of these values as follows:

$$
\begin{aligned}u&=x&\qquad dv&=\sin x\,dx\\[4pt]du&=1\,dx&\qquad v&=\int\sin x\,dx=-\cos x.\end{aligned}
$$

Applying the integration-by-parts formula results in

$$
\begin{aligned}\int x\sin x\,dx&=(x)(-\cos x)-\int(-\cos x)(1\,dx)&&\text{Substitute.}\\[4pt]&=-x\cos x+\int\cos x\,dx&&\text{Simplify.}\\[4pt]&=-x\cos x+\sin x+C.&&\text{Use }\int\cos x\,dx=\sin x+C.\end{aligned}
$$

**Analysis**

At this point, there are probably a few items that need clarification. First of all, you may be curious about what would have happened if we had chosen $u=\sin x$ and $dv=x\,dx.$ If we had done so, then we would have $du=\cos x\,dx$ and $v=\tfrac{1}{2}x^2.$ Thus, after applying integration by parts, we have $\int x\sin x\,dx=\tfrac{1}{2}x^2\sin x-\int\tfrac{1}{2}x^2\cos x\,dx.$ Unfortunately, with the new integral, we are in no better position than before. It is important to keep in mind that when we apply integration by parts, we may need to try several choices for $u$ and $dv$ before finding a choice that works.

*Source note:* the source prints the alternative choice of $dv$ in this paragraph without its $dx$; it is added here.

Second, you may wonder why, when we find $v=\int\sin x\,dx=-\cos x,$ we do not use $v=-\cos x+K.$ To see that it makes no difference, we can rework the problem using $v=-\cos x+K$:

$$
\begin{aligned}\int x\sin x\,dx&=(x)(-\cos x+K)-\int(-\cos x+K)(1\,dx)\\[4pt]&=-x\cos x+Kx+\int\cos x\,dx-\int K\,dx\\[4pt]&=-x\cos x+Kx+\sin x-Kx+C\\[4pt]&=-x\cos x+\sin x+C.\end{aligned}
$$

As you can see, it makes no difference in the final solution.

Last, we can check to make sure that our antiderivative is correct by differentiating $-x\cos x+\sin x+C$:

$$
\begin{aligned}\tfrac{d}{dx}(-x\cos x+\sin x+C)&=(-1)\cos x+(-x)(-\sin x)+\cos x\\[4pt]&=x\sin x.\end{aligned}
$$

Therefore, the antiderivative checks out.

Watch this [video](http://www.openstax.org/l/20_intbyparts1) and visit this [website](http://www.openstax.org/l/20_intbyparts2) for examples of integration by parts.

{{< fillin
  question="Evaluate $\int xe^{2x}\,dx$ using the integration-by-parts formula with $u=x$ and $dv=e^{2x}\,dx.$"
  answer="\frac{1}{2}xe^{2x}-\frac{1}{4}e^{2x}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}xe^{2x}-\tfrac{1}{4}e^{2x}+C$"
  hint="Find $du$ and $v,$ and use the previous example as a guide."
>}}

The natural question to ask at this point is: How do we know how to choose $u$ and $dv?$ Sometimes it is a matter of trial and error; however, the acronym LIATE can often help to take some of the guesswork out of our choices. This acronym stands for **L**ogarithmic Functions, **I**nverse Trigonometric Functions, **A**lgebraic Functions, **T**rigonometric Functions, and **E**xponential Functions. This mnemonic serves as an aid in determining an appropriate choice for $u.$

The type of function in the integral that appears first in the list should be our first choice of $u.$ For example, if an integral contains a **logarithmic function** and an **algebraic function**, we should choose $u$ to be the logarithmic function, because L comes before A in LIATE. The integral in the first example above has a trigonometric function $(\sin x)$ and an algebraic function $(x).$ Because A comes before T in LIATE, we chose $u$ to be the algebraic function. When we have chosen $u,$ $dv$ is selected to be the remaining part of the function to be integrated, together with $dx.$

Why does this mnemonic work? Remember that whatever we pick to be $dv$ must be something we can integrate. Since we do not have integration formulas that allow us to integrate simple logarithmic functions and inverse trigonometric functions, it makes sense that they should not be chosen as values for $dv.$ Consequently, they should be at the head of the list as choices for $u.$ Thus, we put LI at the beginning of the mnemonic. (We could just as easily have started with IL, since these two types of functions won’t appear together in an integration-by-parts problem.) The exponential and trigonometric functions are at the end of our list because they are fairly easy to integrate and make good choices for $dv.$ Thus, we have TE at the end of our mnemonic. (We could just as easily have used ET at the end, since when these types of functions appear together it usually doesn’t really matter which one is $u$ and which one is $dv.$) Algebraic functions are generally easy both to integrate and to differentiate, and they come in the middle of the mnemonic.

### Example: Using Integration by Parts 2

Evaluate $\int\tfrac{\ln x}{x^3}\,dx.$

**Solution**

Begin by rewriting the integral:

$$\int\frac{\ln x}{x^3}\,dx=\int x^{-3}\ln x\,dx.$$

Since this integral contains the algebraic function $x^{-3}$ and the logarithmic function $\ln x,$ choose $u=\ln x,$ since L comes before A in LIATE. After we have chosen $u=\ln x,$ we must choose $dv=x^{-3}\,dx.$

Next, since $u=\ln x,$ we have $du=\tfrac{1}{x}\,dx.$ Also, $v=\int x^{-3}\,dx=-\tfrac{1}{2}x^{-2}.$ Summarizing,

$$
\begin{aligned}u&=\ln x&\qquad dv&=x^{-3}\,dx\\[4pt]du&=\tfrac{1}{x}\,dx&\qquad v&=\int x^{-3}\,dx=-\tfrac{1}{2}x^{-2}.\end{aligned}
$$

Substituting into the integration-by-parts formula gives

$$
\begin{aligned}\int\tfrac{\ln x}{x^3}\,dx&=\int x^{-3}\ln x\,dx\\[4pt]&=(\ln x)\left(-\tfrac{1}{2}x^{-2}\right)-\int\left(-\tfrac{1}{2}x^{-2}\right)\left(\tfrac{1}{x}\,dx\right)\\[4pt]&=-\tfrac{1}{2}x^{-2}\ln x+\int\tfrac{1}{2}x^{-3}\,dx&&\text{Simplify.}\\[4pt]&=-\tfrac{1}{2}x^{-2}\ln x-\tfrac{1}{4}x^{-2}+C&&\text{Integrate.}\\[4pt]&=-\tfrac{1}{2x^2}\ln x-\tfrac{1}{4x^2}+C.&&\text{Rewrite with positive exponents.}\end{aligned}
$$

*Source note:* the source labels the last step “Rewrite with positive integers”; what the step makes positive is the exponents.

{{< fillin
  question="Evaluate $\int x\ln x\,dx.$"
  answer="\frac{1}{2}x^{2}\ln x-\frac{1}{4}x^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}x^2\ln x-\tfrac{1}{4}x^2+C$"
  hint="Use $u=\ln x$ and $dv=x\,dx.$"
>}}

In some cases, as in the next two examples, it may be necessary to apply integration by parts more than once.

### Example: Applying Integration by Parts More Than Once 1

Evaluate $\int x^2e^{3x}\,dx.$

**Solution**

Using LIATE, choose $u=x^2$ and $dv=e^{3x}\,dx.$ Thus, $du=2x\,dx$ and $v=\int e^{3x}\,dx=\left(\tfrac{1}{3}\right)e^{3x}.$ Therefore,

$$
\begin{aligned}u&=x^2&\qquad dv&=e^{3x}\,dx\\[4pt]du&=2x\,dx&\qquad v&=\int e^{3x}\,dx=\tfrac{1}{3}e^{3x}.\end{aligned}
$$

Substituting into the integration-by-parts formula produces

$$\int x^2e^{3x}\,dx=\frac{1}{3}x^2e^{3x}-\int\frac{2}{3}xe^{3x}\,dx.$$

We still cannot integrate $\int\tfrac{2}{3}xe^{3x}\,dx$ directly, but the integral now has a lower power on $x.$ We can evaluate this new integral by using integration by parts again. To do this, choose $u=x$ and $dv=\tfrac{2}{3}e^{3x}\,dx.$ Thus, $du=dx$ and $v=\int\left(\tfrac{2}{3}\right)e^{3x}\,dx=\left(\tfrac{2}{9}\right)e^{3x}.$ Now we have

$$
\begin{aligned}u&=x&\qquad dv&=\tfrac{2}{3}e^{3x}\,dx\\[4pt]du&=dx&\qquad v&=\int\tfrac{2}{3}e^{3x}\,dx=\tfrac{2}{9}e^{3x}.\end{aligned}
$$

Substituting back into the previous equation yields

$$\int x^2e^{3x}\,dx=\frac{1}{3}x^2e^{3x}-\left(\frac{2}{9}xe^{3x}-\int\frac{2}{9}e^{3x}\,dx\right).$$

After evaluating the last integral and simplifying, we obtain

$$\int x^2e^{3x}\,dx=\frac{1}{3}x^2e^{3x}-\frac{2}{9}xe^{3x}+\frac{2}{27}e^{3x}+C.$$

### Example: Applying Integration by Parts When LIATE Doesn’t Quite Work

Evaluate $\int t^3e^{t^2}\,dt.$

**Solution**

If we use a strict interpretation of the mnemonic LIATE to make our choice of $u,$ we end up with $u=t^3$ and $dv=e^{t^2}\,dt.$ Unfortunately, this choice won’t work because we are unable to evaluate $\int e^{t^2}\,dt.$ However, since we can evaluate $\int te^{t^2}\,dt,$ we can try choosing $u=t^2$ and $dv=te^{t^2}\,dt.$ With these choices we have

$$
\begin{aligned}u&=t^2&\qquad dv&=te^{t^2}\,dt\\[4pt]du&=2t\,dt&\qquad v&=\int te^{t^2}\,dt=\tfrac{1}{2}e^{t^2}.\end{aligned}
$$

Thus, we obtain

$$
\begin{aligned}\int t^3e^{t^2}\,dt&=\tfrac{1}{2}t^2e^{t^2}-\int\tfrac{1}{2}e^{t^2}2t\,dt\\[4pt]&=\tfrac{1}{2}t^2e^{t^2}-\tfrac{1}{2}e^{t^2}+C.\end{aligned}
$$

### Example: Applying Integration by Parts More Than Once 2

Evaluate $\int\sin(\ln x)\,dx.$

**Solution**

This integral appears to have only one function—namely, $\sin(\ln x)$—however, we can always use the constant function 1 as the other function. In this example, let’s choose $u=\sin(\ln x)$ and $dv=1\,dx.$ (The decision to use $u=\sin(\ln x)$ is easy. We can’t choose $dv=\sin(\ln x)\,dx$ because if we could integrate it, we wouldn’t be using integration by parts in the first place!) Consequently, $du=(1/x)\cos(\ln x)\,dx$ and $v=\int1\,dx=x.$ After applying integration by parts to the integral and simplifying, we have

$$\int\sin(\ln x)\,dx=x\sin(\ln x)-\int\cos(\ln x)\,dx.$$

Unfortunately, this process leaves us with a new integral that is very similar to the original. However, let’s see what happens when we apply integration by parts again. This time let’s choose $u=\cos(\ln x)$ and $dv=1\,dx,$ making $du=-(1/x)\sin(\ln x)\,dx$ and $v=\int1\,dx=x.$ Substituting, we have

$$\int\sin(\ln x)\,dx=x\sin(\ln x)-\left(x\cos(\ln x)-\int-\sin(\ln x)\,dx\right).$$

After simplifying, we obtain

$$\int\sin(\ln x)\,dx=x\sin(\ln x)-x\cos(\ln x)-\int\sin(\ln x)\,dx.$$

The last integral is now the same as the original. It may seem that we have simply gone in a circle, but now we can actually evaluate the integral. To see how to do this more clearly, substitute $I=\int\sin(\ln x)\,dx.$ Thus, the equation becomes

$$I=x\sin(\ln x)-x\cos(\ln x)-I.$$

First, add $I$ to both sides of the equation to obtain

$$2I=x\sin(\ln x)-x\cos(\ln x).$$

Next, divide by 2:

$$I=\frac{1}{2}x\sin(\ln x)-\frac{1}{2}x\cos(\ln x).$$

Substituting $I=\int\sin(\ln x)\,dx$ again, we have

$$\int\sin(\ln x)\,dx=\frac{1}{2}x\sin(\ln x)-\frac{1}{2}x\cos(\ln x).$$

From this we see that $(1/2)x\sin(\ln x)-(1/2)x\cos(\ln x)$ is an antiderivative of $\sin(\ln x).$ For the most general antiderivative, add $+C$:

$$\int\sin(\ln x)\,dx=\frac{1}{2}x\sin(\ln x)-\frac{1}{2}x\cos(\ln x)+C.$$

*Source note:* the source writes a $dx$ after the function whose antiderivative this is; an antiderivative belongs to the function alone, so it is dropped here.

**Analysis**

If this method feels a little strange at first, we can check the answer by differentiation:

$$
\begin{aligned}&\tfrac{d}{dx}\left(\tfrac{1}{2}x\sin(\ln x)-\tfrac{1}{2}x\cos(\ln x)\right)\\[4pt]&=\tfrac{1}{2}(\sin(\ln x))+\cos(\ln x)\cdot\tfrac{1}{x}\cdot\tfrac{1}{2}x-\left(\tfrac{1}{2}\cos(\ln x)-\sin(\ln x)\cdot\tfrac{1}{x}\cdot\tfrac{1}{2}x\right)\\[4pt]&=\sin(\ln x).\end{aligned}
$$

{{< fillin
  question="Evaluate $\int x^2\sin x\,dx.$"
  answer="-x^{2}\cos x+2x\sin x+2\cos x+C"
  answerForm="plus-constant"
  answerDisplay="$-x^2\cos x+2x\sin x+2\cos x+C$"
  hint="This is similar to the example that evaluates $\int x^2e^{3x}\,dx.$"
>}}

## Integration by Parts for Definite Integrals

Now that we have used integration by parts successfully to evaluate **indefinite integrals**, we turn our attention to definite integrals. The integration technique is really the same, only we add a step to evaluate the integral at the upper and lower limits of integration.

{{< callout type="info" >}}
**Integration by Parts for Definite Integrals**

Let $u=f(x)$ and $v=g(x)$ be functions with continuous derivatives on $[a,b].$ Then

$$\int_a^bu\,dv=uv\Big|_a^b-\int_a^bv\,du.$$
{{< /callout >}}

### Example: Finding the Area of a Region

Find the area of the region bounded above by the graph of $y=\tan^{-1}x$ and below by the $x$-axis over the interval $[0,1].$

**Solution**

This region is shown in the graph below. To find the area, we must evaluate $\int_0^1\tan^{-1}x\,dx.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = tan⁻¹(x) from x = −2 to 2, a curve that rises from left to right through the origin. The region under the curve and above the x-axis from x = 0 to x = 1 is shaded, closed on the right by a vertical segment at x = 1.","xMin":-2.25,"xMax":2.25,"yMin":-2.25,"yMax":2.25,"unit":56,"grid":false,"tickLabels":true,"tickStep":0.5,"xBareTicks":[-1.5,-0.5,0.5,1.5],"yBareTicks":[-1.5,-0.5,0.5,1.5],"curves":[{"kind":"arctangent","from":-2,"to":2,"arrows":false}],"areas":[{"top":{"curve":{"kind":"arctangent"}},"from":0,"to":1}],"segments":[{"from":[1,0],"to":[1,0.7854]}],"texts":[{"at":[0.65,1.27],"text":"y = tan⁻¹(x)","italic":true}]}
{{< /apfigure >}}

*To find the area of the shaded region, we have to use integration by parts.*

For this integral, let’s choose $u=\tan^{-1}x$ and $dv=dx,$ thereby making $du=\tfrac{1}{x^2+1}\,dx$ and $v=x.$ After applying the integration-by-parts formula for definite integrals we obtain

$$\text{Area}=x\tan^{-1}x\Big|_0^1-\int_0^1\frac{x}{x^2+1}\,dx.$$

Use *u*-substitution to obtain

$$\int_0^1\frac{x}{x^2+1}\,dx=\frac{1}{2}\ln|x^2+1|\,\Big|_0^1.$$

Thus,

$$\text{Area}=x\tan^{-1}x\Big|_0^1-\frac{1}{2}\ln|x^2+1|\,\Big|_0^1=\frac{\pi}{4}-\frac{1}{2}\ln2.$$

At this point it might not be a bad idea to do a “reality check” on the reasonableness of our solution. Since $\tfrac{\pi}{4}-\tfrac{1}{2}\ln2\approx0.4388,$ and from the graph above we expect our area to be slightly less than 0.5, this solution appears to be reasonable.

### Example: Finding a Volume of Revolution

Find the volume of the solid obtained by revolving the region bounded by the graph of $f(x)=e^{-x},$ the $x$-axis, the $y$-axis, and the line $x=1$ about the $y$-axis.

**Solution**

The best option for solving this problem is to use the shell method. Begin by sketching the region to be revolved, along with a typical rectangle (see the following graph).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = e⁻ˣ falling from a dot at (0, 1) to x = 2, with its mirror image in the y-axis drawn from x = −2 up to the same dot. The region under the curve from x = 0 to x = 1 is shaded, and a thin upright rectangle stands in it at about x = 0.5, its top meeting the curve. A cylinder of radius 1 centered on the y-axis is drawn under the two curves: its vertical sides at x = −1 and x = 1 reach up to the curves, its top rim is an ellipse with the back half dashed, and the front half of its base is drawn.","xMin":-2.25,"xMax":2.25,"yMin":-0.38,"yMax":1.35,"xUnit":62,"yUnit":124,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.25,"xBareTicks":[-2,-1.5,-1,-0.5,0.5,1.5,2],"yBareTicks":[-0.25,0.25,0.5,0.75,1.25],"curves":[{"kind":"exp","b":0.36787944117144233,"from":0,"to":2,"arrows":false},{"kind":"exp","b":2.718281828459045,"from":-2,"to":0,"arrows":false}],"areas":[{"top":{"curve":{"kind":"exp","b":0.36787944117144233}},"from":0,"to":1},{"top":0.6065,"from":0.38,"to":0.62}],"segments":[{"from":[-1,0],"to":[-1,0.3679]},{"from":[1,0],"to":[1,0.3679]},{"from":[0.38,0],"to":[0.38,0.6065]},{"from":[0.62,0],"to":[0.62,0.6065]},{"from":[0.38,0.6065],"to":[0.62,0.6065]}],"circles":[{"at":[0,0.3679],"rx":1,"ry":0.0465,"from":180,"to":360},{"at":[0,0.3679],"rx":1,"ry":0.0505,"from":0,"to":51.7,"dashed":true},{"at":[0,0.3679],"rx":1,"ry":0.0505,"from":67.7,"to":180,"dashed":true},{"at":[0,0],"rx":1,"ry":0.0465,"from":180,"to":360}],"points":[{"at":[0,1]}],"texts":[{"at":[1.35,0.42],"text":"y = e⁻ˣ","italic":true}]}
{{< /apfigure >}}

*We can use the shell method to find a volume of revolution.*

To find the volume using shells, we must evaluate $2\pi\int_0^1xe^{-x}\,dx.$ To do this, let $u=x$ and $dv=e^{-x}\,dx.$ These choices lead to $du=dx$ and $v=\int e^{-x}\,dx=-e^{-x}.$ Substituting into the integration-by-parts formula for definite integrals, we obtain

$$
\begin{aligned}\text{Volume}&=2\pi\int_0^1xe^{-x}\,dx=2\pi\left(-xe^{-x}\Big|_0^1+\int_0^1e^{-x}\,dx\right)&&\text{Use integration by parts.}\\[4pt]&=-2\pi xe^{-x}\Big|_0^1-2\pi e^{-x}\Big|_0^1&&\text{Evaluate the integral.}\\[4pt]&=2\pi-\tfrac{4\pi}{e}.&&\text{Evaluate and simplify.}\end{aligned}
$$

*Source note:* the source prints $dv$ and the integral for $v$ in this solution without $dx$; it is added here.

**Analysis**

Again, it is a good idea to check the reasonableness of our solution. We observe that the solid has a volume slightly less than that of a cylinder of radius $1$ and height of $1/e$ added to the volume of a cone of base radius $1$ and height of $1-\tfrac{1}{e}.$ Consequently, the solid should have a volume a bit less than

$$\pi(1)^2\frac{1}{e}+\left(\frac{\pi}{3}\right)(1)^2\left(1-\frac{1}{e}\right)=\frac{2\pi}{3e}+\frac{\pi}{3}\approx1.8177.$$

Since $2\pi-\tfrac{4\pi}{e}\approx1.6603,$ we see that our calculated volume is reasonable.

{{< fillin
  question="Evaluate $\int_0^{\pi/2}x\cos x\,dx.$ Enter the exact value."
  answer="\frac{\pi}{2}-1"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{\pi}{2}-1$"
  hint="Use the integration-by-parts formula for definite integrals with $u=x$ and $dv=\cos x\,dx.$"
>}}

## Key concepts

- The integration-by-parts formula allows the exchange of one integral for another, possibly easier, integral.
- Integration by parts applies to both definite and indefinite integrals.

## Key equations

| | |
| :--- | :--- |
| **Integration by parts formula** | $\int u\,dv=uv-\int v\,du$ |
| **Integration by parts for definite integrals** | $\int_a^bu\,dv=uv\big\rvert_a^b-\int_a^bv\,du$ |

## Key terms

- **integration by parts** — a technique of integration that allows the exchange of one integral for another using the formula $\int u\,dv=uv-\int v\,du$

## Practice

### Recognize when to use integration by parts

In using the technique of integration by parts, you must carefully choose which expression is $u.$ For each of the following problems, use the guidelines in this section to choose $u.$ Do **not** evaluate the integrals.

{{< fillin
  question="$\int x^3e^{2x}\,dx.$ Enter the expression you choose for $u.$"
  answer="x^{3}"
  answerDisplay="$u=x^3$"
  hint="Name the type of each factor, then see which type comes first in LIATE."
>}}

{{< fillin
  question="$\int y^3\cos y\,dy.$ Enter the expression you choose for $u.$"
  answer="y^{3}"
  answerDisplay="$u=y^3$"
  hint="Name the type of each factor, then see which type comes first in LIATE."
>}}

{{< fillin
  question="$\int e^{3x}\sin(2x)\,dx.$ Enter the expression you choose for $u.$"
  answer="\sin(2x)"
  accept="e^{3x}"
  answerDisplay="$u=\sin(2x)$"
  hint="Name the type of each factor, then see which type comes first in LIATE."
>}}

State whether you would use integration by parts to evaluate the integral. If so, identify $u$ and $dv.$ If not, describe the technique used to perform the integration without actually doing the problem.

{{< multiplechoice
  question="$\int\tfrac{\ln^2x}{x}\,dx.$ Choose the technique you would use."
  answer="substitution"
  hint="Check whether one factor of the integrand is, up to a constant multiple, the derivative of an inner function in the other."
>}}
integration by parts
substitution
{{< /multiplechoice >}}

{{< multiplechoice
  question="$\int x^4\ln x\,dx.$ Choose the technique you would use."
  answer="integration by parts"
  hint="Check whether one factor of the integrand is, up to a constant multiple, the derivative of an inner function in the other."
>}}
integration by parts
substitution
{{< /multiplechoice >}}

{{< multiplechoice
  question="$\int xe^{x^2-3}\,dx.$ Choose the technique you would use."
  answer="substitution"
  hint="Check whether one factor of the integrand is, up to a constant multiple, the derivative of an inner function in the other."
>}}
integration by parts
substitution
{{< /multiplechoice >}}

{{< multiplechoice
  question="$\int x^2\sin(3x^3+2)\,dx.$ Choose the technique you would use."
  answer="substitution"
  hint="Check whether one factor of the integrand is, up to a constant multiple, the derivative of an inner function in the other."
>}}
integration by parts
substitution
{{< /multiplechoice >}}

### Use the integration-by-parts formula to solve integration problems

{{< fillin
  question="Integrate $\int2x\sqrt{2x-3}\,dx$ using two methods: using parts, letting $dv=\sqrt{2x-3}\,dx;$ and substitution, letting $u=2x-3.$ Enter the antiderivative both methods give."
  answer="\frac{2}{5}(1+x)(-3+2x)^{3/2}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{2}{5}(1+x)(-3+2x)^{3/2}+C$"
  hint="For parts, let $u=2x$ and integrate the radical to find $v.$ For substitution, write $2x$ in terms of $u.$"
>}}

{{< fillin
  question="Evaluate $\int\cos x\ln(\sin x)\,dx.$"
  answer="-\sin(x)+\ln(\sin(x))\sin(x)+C"
  answerForm="plus-constant"
  answerDisplay="$-\sin(x)+\ln[\sin(x)]\sin x+C$"
  hint="Choose the logarithm as $u,$ and simplify $v\,du$ before you integrate it."
>}}

Find the integral by using the simplest method. Not all problems require integration by parts.

{{< fillin
  question="$\int\ln x\,dx$ (*Hint:* $\int\ln x\,dx$ is equivalent to $\int1\cdot\ln(x)\,dx.$)"
  answer="-x+x\ln x+C"
  answerForm="plus-constant"
  answerDisplay="$-x+x\ln x+C$"
  hint="Let $dv=1\,dx.$"
>}}

{{< fillin
  question="$\int x\sin(2x)\,dx$"
  answer="-\frac{1}{2}x\cos(2x)+\frac{1}{4}\sin(2x)+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}x\cos(2x)+\tfrac{1}{4}\sin(2x)+C$"
  hint="Let $u=x,$ and keep the factor that comes from the $2x$ when you find $v.$"
>}}

{{< fillin
  question="$\int x^2\cos x\,dx$"
  answer="2x\cos x+(-2+x^{2})\sin x+C"
  answerForm="plus-constant"
  answerDisplay="$2x\cos x+(-2+x^2)\sin x+C$"
  hint="Integrate by parts twice, letting $u$ be the power of $x$ each time."
>}}

{{< fillin
  question="$\int\ln(2x+1)\,dx$"
  answer="\frac{1}{2}(1+2x)(-1+\ln(1+2x))+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}(1+2x)(-1+\ln(1+2x))+C$"
  hint="Substitute for $2x+1$ first; what remains is the integral of a logarithm alone."
>}}

{{< fillin
  question="$\int e^x\sin x\,dx$"
  answer="\frac{1}{2}e^{x}(-\cos x+\sin x)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}e^x(-\cos x+\sin x)+C$"
  hint="Integrate by parts twice, then solve the resulting equation for the original integral."
>}}

{{< fillin
  question="$\int xe^{-x^2}\,dx$"
  answer="-\frac{e^{-x^{2}}}{2}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{e^{-x^2}}{2}+C$"
  hint="Compare the factor $x$ with the derivative of the exponent."
>}}

{{< fillin
  question="$\int\sin(\ln(2x))\,dx$"
  answer="-\frac{1}{2}x\cos(\ln(2x))+\frac{1}{2}x\sin(\ln(2x))+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}x\cos[\ln(2x)]+\tfrac{1}{2}x\sin[\ln(2x)]+C$"
  hint="Let $dv=1\,dx,$ integrate by parts twice, and solve for the original integral."
>}}

{{< fillin
  question="$\int(\ln x)^2\,dx$"
  answer="2x-2x\ln x+x(\ln x)^{2}+C"
  answerForm="plus-constant"
  answerDisplay="$2x-2x\ln x+x(\ln x)^2+C$"
  hint="Let $u=(\ln x)^2$ and $dv=dx;$ the integral that remains needs parts once more."
>}}

{{< fillin
  question="$\int x^2\ln x\,dx$"
  answer="-\frac{x^{3}}{9}+\frac{1}{3}x^{3}\ln x+C"
  answerForm="plus-constant"
  answerDisplay="$\left(-\tfrac{x^3}{9}+\tfrac{1}{3}x^3\ln x\right)+C$"
  hint="Use LIATE to choose $u,$ and simplify $v\,du$ before you integrate it."
>}}

{{< fillin
  question="$\int\cos^{-1}(2x)\,dx$"
  answer="-\frac{1}{2}\sqrt{1-4x^{2}}+x\cos^{-1}(2x)+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{2}\sqrt{1-4x^2}+x\cos^{-1}(2x)+C$"
  hint="Let $dv=dx.$ In the integral that remains, substitute for the expression under the radical."
>}}

{{< fillin
  question="$\int x^3\sin x\,dx$"
  answer="-x(-6+x^{2})\cos x+3(-2+x^{2})\sin x+C"
  answerForm="plus-constant"
  answerDisplay="$-x(-6+x^2)\cos x+3(-2+x^2)\sin x+C$"
  hint="Each integration by parts lowers the power of $x$ by one; repeat until no power is left."
>}}

{{< fillin
  question="$\int x\sec^{-1}x\,dx$"
  answer="\frac{1}{2}x\left(-\sqrt{1-\frac{1}{x^{2}}}+x\sec^{-1}x\right)+C"
  accept="\frac{x^{2}}{2}\sec^{-1}x-\frac{1}{2}\sqrt{x^{2}-1}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}x\left(-\sqrt{1-\tfrac{1}{x^2}}+x\cdot\sec^{-1}x\right)+C$"
  hint="Let $u=\sec^{-1}x$ and recall its derivative; the integral that remains is a substitution."
>}}

{{< fillin
  question="$\int x\cosh x\,dx$"
  answer="-\cosh x+x\sinh x+C"
  answerForm="plus-constant"
  answerDisplay="$-\cosh x+x\sinh x+C$"
  hint="Let $u=x,$ and recall the integrals of the hyperbolic sine and cosine."
>}}

### Use the integration-by-parts formula for definite integrals

{{< fillin
  question="Compute the definite integral $\int_0^1xe^{-2x}\,dx.$ Use a graphing utility to confirm your answer. (Express the answer in exact form.)"
  answer="\frac{1}{4}-\frac{3}{4e^{2}}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{4}-\tfrac{3}{4e^2}$"
  hint="Let $u=x,$ and evaluate both parts of the antiderivative at both limits."
>}}

{{< fillin
  question="Compute the definite integral $\int_1^e\ln(x^2)\,dx.$ Use a graphing utility to confirm your answer."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Use a property of logarithms to bring the exponent out in front first."
>}}

{{< fillin
  question="Compute the definite integral $\int_{-\pi}^{\pi}x\sin x\,dx.$ Use a graphing utility to confirm your answer. (Express the answer in exact form.)"
  answer="2\pi"
  answerForm="single-term"
  answerDisplay="$2\pi$"
  hint="Let $u=x,$ and take care with the signs at the lower limit."
>}}

{{< fillin
  question="Compute the definite integral $\int_0^{\pi/2}x^2\sin x\,dx.$ Use a graphing utility to confirm your answer. (Express the answer in exact form.)"
  answer="-2+\pi"
  answerForm="no-like-terms"
  answerDisplay="$-2+\pi$"
  hint="Integrate by parts twice, then evaluate each term at both limits."
>}}

{{< fillin
  question="Sketch the region bounded above by the curve, the $x$-axis, and $x=1,$ and find the area of the region: $y=e^{-x}\sin(\pi x).$ (Approximate answer to five decimal places.)"
  answer="0.39535"
  answerForm="decimal"
  answerDisplay="$0.39535$"
  hint="Find where the curve meets the $x$-axis to get the limits, then integrate by parts twice and solve for the integral."
>}}

{{< fillin
  question="Find the volume generated by rotating the region bounded by the given curves about the specified line: $y=e^{-x},$ $y=0,$ $x=-1,$ $x=0;$ about $x=1.$ (Express the answer in exact form.)"
  answer="2\pi e"
  answerForm="single-term"
  answerDisplay="$2\pi e$"
  hint="Use the shell method; the radius of a shell is its distance from the line $x=1.$"
>}}

{{< fillin
  question="Find the area under the graph of $y=\sec^3x$ from $x=0$ to $x=1.$ Round to two decimal places."
  answer="2.05"
  answerForm="decimal"
  answerDisplay="$2.05$"
  hint="Let $u=\sec x$ and $dv=\sec^2x\,dx,$ replace $\tan^2x$ by $\sec^2x-1,$ and solve for the integral."
>}}

*Source note:* the source asks for this answer to two significant digits, but the answer it prints is rounded to two decimal places; the instruction here follows the answer.

{{< fillin
  question="Find the area of the region enclosed by the curve $y=x\cos x$ and the $x$-axis for $\tfrac{11\pi}{2}\le x\le\tfrac{13\pi}{2}.$ (Express the answer in exact form.)"
  answer="12\pi"
  answerForm="single-term"
  answerDisplay="$12\pi$"
  hint="Check the sign of $\cos x$ on the interval, then integrate by parts with $u=x.$"
>}}

{{< fillin
  question="Find the volume of the solid generated by revolving the region bounded by the curve $y=4\cos x$ and the $x$-axis, $\tfrac{\pi}{2}\le x\le\tfrac{3\pi}{2},$ about the $x$-axis. (Express the answer in exact form.)"
  answer="8\pi^{2}"
  answerForm="single-term"
  answerDisplay="$8\pi^2$"
  hint="Use the disk method. To integrate $\cos^2x,$ use parts with $u=\cos x,$ or a power-reducing identity."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 3.1: Integration by Parts](https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Both source graphs are recreated as apfigure specs on the source window. The theorems’ equation numbers are dropped, cross-references to numbered examples, figures, and equations are reworded to name the thing or point to it in place, and the hints of two checkpoints name an example and a formula instead of their numbers. Examples that share a title are numbered 1 and 2. One long display is broken over an extra line, and a note beside the volume calculation is shortened. Each checkpoint is an interactive component. The $dx$ the source leaves off $dv$ in the first example’s analysis, and off $dv$ and the integral for $v$ in the volume example, is added; the last step of the example on $\tfrac{\ln x}{x^3}$ is labeled with exponents where the source says integers; a stray comma after the “If” that opens the derivation of the formula is dropped; the $dx$ printed after the function in “is an antiderivative of $\sin(\ln x)$” is dropped, and “option to solving” reads “option for solving”; a long dash that stands for a minus sign in the example on $\sin(\ln x)$ is set as one; and the evaluation bar after the absolute value in the area example, which the source runs together with it in one line, is printed separately. Selected end-of-section exercises are adapted into interactive practice: the exercises on choosing $u$ ask for the expression alone, and the one whose integrand is an exponential times a sine also accepts the other factor, since the section says that either choice works there; the indefinite integral of $x^2\sin x,$ which repeats a checkpoint, and the exercises on $\tan^{-1}x$ and $xe^{-x},$ whose integrals the area and volume examples work out, are not asked; the exercise on $\int2x\sqrt{2x-3}\,dx$ asks once for the antiderivative its two methods share; the derivation of a reduction formula, for which the source prints no model answer, is not asked; the exercises on whether to use integration by parts ask only for the technique, not for $u$ and $dv$ or the details of the substitution; one item on choosing a technique was written for this page; each question of the definite-integral set carries the set’s instruction, and the area exercise on $e^{-x}\sin(\pi x)$ and the exercise on rotating about $x=1$ carry the instruction of theirs without its general sentence on exact or rounded answers, each keeping its own note on the form of the answer; the sketch in the area exercise on $e^{-x}\sin(\pi x)$ is not asked and the source’s answer graph is not drawn; the commas missing from the list of curves in the exercise on rotating about $x=1$ are added; and the exercise on $\sec^3x$ asks for two decimal places where the source says two significant digits. The exercise on $x\sec^{-1}x$ is keyed as the source prints its answer, and also accepts the common form that holds only for $x>1.$</small>
