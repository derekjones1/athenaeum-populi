---
title: Trigonometric Substitution
description: >-
  Integrals that contain the square root of a sum or difference of two
  squares, rewritten as trigonometric integrals by a sine, tangent, or secant
  substitution and turned back with a reference triangle — adapted from
  OpenStax Calculus Volume 2, Section 3.3.
source_section: "3.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Solve integration problems involving the square root of a sum or difference of two squares.
{{< /callout >}}

In this section, we explore integrals containing expressions of the form $\sqrt{a^2-x^2},$ $\sqrt{a^2+x^2},$ and $\sqrt{x^2-a^2},$ where the values of $a$ are positive. We have already encountered and evaluated integrals containing some expressions of this type, but many still remain inaccessible. The technique of **trigonometric substitution** comes in very handy when evaluating these integrals. This technique uses substitution to rewrite these integrals as trigonometric integrals.

## Integrals Involving $\sqrt{a^2-x^2}$

Before developing a general strategy for integrals containing $\sqrt{a^2-x^2},$ consider the integral $\int\sqrt{9-x^2}\,dx.$ This integral cannot be evaluated using any of the techniques we have discussed so far. However, if we make the substitution $x=3\sin\theta,$ we have $dx=3\cos\theta\,d\theta.$ After substituting into the integral, we have

$$\int\sqrt{9-x^2}\,dx=\int\sqrt{9-(3\sin\theta)^2}\,3\cos\theta\,d\theta.$$

After simplifying, we have

$$\int\sqrt{9-x^2}\,dx=\int9\sqrt{1-\sin^2\theta}\cos\theta\,d\theta.$$

Letting $1-\sin^2\theta=\cos^2\theta,$ we now have

$$\int\sqrt{9-x^2}\,dx=\int9\sqrt{\cos^2\theta}\cos\theta\,d\theta.$$

Assuming that $\cos\theta\ge0,$ we have

$$\int\sqrt{9-x^2}\,dx=\int9\cos^2\theta\,d\theta.$$

At this point, we can evaluate the integral using the techniques developed for integrating powers and products of trigonometric functions. Before completing this example, let’s take a look at the general theory behind this idea.

To evaluate integrals involving $\sqrt{a^2-x^2},$ we make the substitution $x=a\sin\theta$ and $dx=a\cos\theta\,d\theta.$ To see that this actually makes sense, consider the following argument: The domain of $\sqrt{a^2-x^2}$ is $[-a,a].$ Thus, $-a\le x\le a.$ Consequently, $-1\le\tfrac{x}{a}\le1.$ Since the range of $\sin x$ over $[-(\pi/2),\pi/2]$ is $[-1,1],$ there is a unique angle $\theta$ satisfying $-(\pi/2)\le\theta\le\pi/2$ so that $\sin\theta=x/a,$ or equivalently, so that $x=a\sin\theta.$ If we substitute $x=a\sin\theta$ into $\sqrt{a^2-x^2},$ we get

$$
\begin{aligned}\sqrt{a^2-x^2}&=\sqrt{a^2-(a\sin\theta)^2}&&\text{Let }x=a\sin\theta\text{ where }-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}.\text{ Simplify.}\\[4pt]&=\sqrt{a^2-a^2\sin^2\theta}&&\text{Factor out }a^2.\\[4pt]&=\sqrt{a^2\left(1-\sin^2\theta\right)}&&\text{Substitute }1-\sin^2\theta=\cos^2\theta.\\[4pt]&=\sqrt{a^2\cos^2\theta}&&\text{Take the square root.}\\[4pt]&=\lvert a\cos\theta\rvert\\[4pt]&=a\cos\theta.\end{aligned}
$$

*Source note:* in the sentence that introduces this substitution, the source writes $dx$ without its $d\theta;$ it is supplied here. Beside the third line, the source writes the identity in $x;$ the angle there is $\theta.$

Since $\cos\theta\ge0$ on $-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}$ and $a>0,$ $\lvert a\cos\theta\rvert=a\cos\theta.$ We can see, from this discussion, that by making the substitution $x=a\sin\theta,$ we are able to convert an integral involving a radical into an integral involving trigonometric functions. After we evaluate the integral, we can convert the solution back to an expression involving $x.$ To see how to do this, let’s begin by assuming that $0<x<a.$ In this case, $0<\theta<\tfrac{\pi}{2}.$ Since $\sin\theta=\tfrac{x}{a},$ we can draw the reference triangle in the following figure to assist in expressing the values of $\cos\theta,$ $\tan\theta,$ and the remaining trigonometric functions in terms of $x.$ It can be shown that this triangle actually produces the correct values of the trigonometric functions evaluated at $\theta$ for all $\theta$ satisfying $-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}.$ It is useful to observe that the expression $\sqrt{a^2-x^2}$ actually appears as the length of one side of the triangle. Last, should $\theta$ appear by itself, we use $\theta=\sin^{-1}\left(\tfrac{x}{a}\right).$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle with the angle θ at its lower left corner and the right angle, marked with a square, at its lower right corner. The hypotenuse is labeled a, the vertical side opposite θ is labeled x, and the horizontal side adjacent to θ is labeled √(a² − x²). To the left of the triangle stands the equation sin θ = x/a.","unit":28,"polygons":[{"points":[[0,0],[5,0],[5,3.52]],"rightAngles":[1],"edgeLabels":["√(\\mathit{a}² − \\mathit{x}²)","\\mathit{x}","\\mathit{a}"]}],"circles":[{"at":[0,0],"r":0.64,"from":0,"to":35.1455}],"texts":[{"at":[0.88,0.16],"text":"θ","italic":true},{"at":[-3.9,1.65],"text":"sin θ = x/a","italic":true}]}
{{< /apfigure >}}

*A reference triangle can help express the trigonometric functions evaluated at $\theta$ in terms of $x.$*

The essential part of this discussion is summarized in the following problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Integrating Expressions Involving $\sqrt{a^2-x^2}$**

1. It is a good idea to make sure the integral cannot be evaluated easily in another way. For example, although this method can be applied to integrals of the form $\int\tfrac{1}{\sqrt{a^2-x^2}}\,dx,$ $\int\tfrac{x}{\sqrt{a^2-x^2}}\,dx,$ and $\int x\sqrt{a^2-x^2}\,dx,$ they can each be integrated directly either by formula or by a simple *u*-substitution.
2. Make the substitution $x=a\sin\theta$ and $dx=a\cos\theta\,d\theta.$ *Note*: This substitution yields $\sqrt{a^2-x^2}=a\cos\theta.$
3. Simplify the expression.
4. Evaluate the integral using techniques from the section on trigonometric integrals.
5. Use the reference triangle above to rewrite the result in terms of $x.$ You may also need to use some trigonometric identities and the relationship $\theta=\sin^{-1}\left(\tfrac{x}{a}\right).$
{{< /callout >}}

The following example demonstrates the application of this problem-solving strategy.

### Example: Integrating an Expression Involving $\sqrt{a^2-x^2}$ 1

Evaluate $\int\sqrt{9-x^2}\,dx.$

**Solution**

Begin by making the substitutions $x=3\sin\theta$ and $dx=3\cos\theta\,d\theta.$ Since $\sin\theta=\tfrac{x}{3},$ we can construct the reference triangle shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle with the angle θ at its lower left corner and the right angle, marked with a square, at its lower right corner. The hypotenuse is labeled 3, the vertical side opposite θ is labeled x, and the horizontal side adjacent to θ is labeled √(9 − x²). To the left of the triangle stands the equation sin θ = x/3.","unit":28,"polygons":[{"points":[[0,0],[5,0],[5,3.52]],"rightAngles":[1],"edgeLabels":["√(9 − \\mathit{x}²)","\\mathit{x}","3"]}],"circles":[{"at":[0,0],"r":0.64,"from":0,"to":35.1455}],"texts":[{"at":[0.88,0.16],"text":"θ","italic":true},{"at":[-3.9,1.65],"text":"sin θ = x/3","italic":true}]}
{{< /apfigure >}}

*A reference triangle can be constructed for this example.*

Thus,

$$
\begin{aligned}\int\sqrt{9-x^2}\,dx&=\int\sqrt{9-(3\sin\theta)^2}\,3\cos\theta\,d\theta&&\begin{matrix*}[l]\text{Substitute }x=3\sin\theta\\\text{and }dx=3\cos\theta\,d\theta.\end{matrix*}\\[4pt]&=\int\sqrt{9\left(1-\sin^2\theta\right)}\,3\cos\theta\,d\theta&&\text{Simplify.}\\[4pt]&=\int\sqrt{9\cos^2\theta}\,3\cos\theta\,d\theta&&\text{Substitute }1-\sin^2\theta=\cos^2\theta.\\[4pt]&=\int3\lvert \cos\theta\rvert\,3\cos\theta\,d\theta&&\text{Take the square root.}\\[4pt]&=\int9\cos^2\theta\,d\theta&&\begin{matrix*}[l]\text{Simplify. Since }-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2},\\\cos\theta\ge0\text{ and }\lvert \cos\theta\rvert=\cos\theta.\end{matrix*}\\[4pt]&=\int9\left(\tfrac{1}{2}+\tfrac{1}{2}\cos(2\theta)\right)d\theta&&\begin{matrix*}[l]\text{Use the strategy for integrating}\\\text{an even power of }\cos\theta.\end{matrix*}\\[4pt]&=\tfrac{9}{2}\theta+\tfrac{9}{4}\sin(2\theta)+C&&\text{Evaluate the integral.}\\[4pt]&=\tfrac{9}{2}\theta+\tfrac{9}{4}(2\sin\theta\cos\theta)+C&&\begin{matrix*}[l]\text{Substitute}\\\sin(2\theta)=2\sin\theta\cos\theta.\end{matrix*}\\[4pt]&=\tfrac{9}{2}\sin^{-1}\left(\tfrac{x}{3}\right)+\tfrac{9}{2}\cdot\tfrac{x}{3}\cdot\tfrac{\sqrt{9-x^2}}{3}+C&&\begin{matrix*}[l]\text{Substitute }\sin^{-1}\left(\tfrac{x}{3}\right)=\theta\\[4pt]\text{and }\sin\theta=\tfrac{x}{3}.\text{ Use the}\\[4pt]\text{reference triangle to see that}\\[4pt]\cos\theta=\tfrac{\sqrt{9-x^2}}{3}\text{ and make}\\[4pt]\text{this substitution.}\end{matrix*}\\[4pt]&=\tfrac{9}{2}\sin^{-1}\left(\tfrac{x}{3}\right)+\tfrac{x\sqrt{9-x^2}}{2}+C.&&\text{Simplify.}\end{aligned}
$$

### Example: Integrating an Expression Involving $\sqrt{a^2-x^2}$ 2

Evaluate $\int\tfrac{\sqrt{4-x^2}}{x}\,dx.$

**Solution**

First make the substitutions $x=2\sin\theta$ and $dx=2\cos\theta\,d\theta.$ Since $\sin\theta=\tfrac{x}{2},$ we can construct the reference triangle shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle with the angle θ at its lower left corner and the right angle, marked with a square, at its lower right corner. The hypotenuse is labeled 2, the vertical side opposite θ is labeled x, and the horizontal side adjacent to θ is labeled √(4 − x²). To the left of the triangle stands the equation sin θ = x/2.","unit":28,"polygons":[{"points":[[0,0],[5,0],[5,3.52]],"rightAngles":[1],"edgeLabels":["√(4 − \\mathit{x}²)","\\mathit{x}","2"]}],"circles":[{"at":[0,0],"r":0.64,"from":0,"to":35.1455}],"texts":[{"at":[0.88,0.16],"text":"θ","italic":true},{"at":[-3.9,1.65],"text":"sin θ = x/2","italic":true}]}
{{< /apfigure >}}

*A reference triangle can be constructed for this example.*

Thus,

$$
\begin{aligned}\int\tfrac{\sqrt{4-x^2}}{x}\,dx&=\int\tfrac{\sqrt{4-(2\sin\theta)^2}}{2\sin\theta}\,2\cos\theta\,d\theta&&\begin{matrix*}[l]\text{Substitute }x=2\sin\theta\\\text{and }dx=2\cos\theta\,d\theta.\end{matrix*}\\[4pt]&=\int\tfrac{2\cos^2\theta}{\sin\theta}\,d\theta&&\begin{matrix*}[l]\text{Substitute }1-\sin^2\theta=\cos^2\theta\\\text{and simplify.}\end{matrix*}\\[4pt]&=\int\tfrac{2\left(1-\sin^2\theta\right)}{\sin\theta}\,d\theta&&\text{Substitute }\cos^2\theta=1-\sin^2\theta.\\[4pt]&=\int(2\csc\theta-2\sin\theta)\,d\theta&&\begin{matrix*}[l]\text{Separate the numerator,}\\\text{simplify, and use }\csc\theta=\tfrac{1}{\sin\theta}.\end{matrix*}\\[4pt]&=2\ln\lvert \csc\theta-\cot\theta\rvert+2\cos\theta+C&&\text{Evaluate the integral.}\\[4pt]&=2\ln\left|\tfrac{2}{x}-\tfrac{\sqrt{4-x^2}}{x}\right|+\sqrt{4-x^2}+C.&&\begin{matrix*}[l]\text{Use the reference triangle to}\\\text{rewrite the expression in}\\\text{terms of }x\text{ and simplify.}\end{matrix*}\end{aligned}
$$

*Source note:* beside the third line, the source writes the identity solved for $\sin^2\theta;$ what that step replaces is $\cos^2\theta.$

In the next example, we see that we sometimes have a choice of methods.

### Example: Integrating an Expression Involving $\sqrt{a^2-x^2}$ Two Ways

Evaluate $\int x^3\sqrt{1-x^2}\,dx$ two ways: first by using the substitution $u=1-x^2$ and then by using a trigonometric substitution.

**Solution**

**Method 1**

Let $u=1-x^2$ and hence $x^2=1-u.$ Thus, $du=-2x\,dx.$ In this case, the integral becomes

$$
\begin{aligned}\int x^3\sqrt{1-x^2}\,dx&=-\tfrac{1}{2}\int x^2\sqrt{1-x^2}(-2x\,dx)&&\text{Make the substitution.}\\[4pt]&=-\tfrac{1}{2}\int(1-u)\sqrt{u}\,du&&\text{Expand the expression.}\\[4pt]&=-\tfrac{1}{2}\int\left(u^{1/2}-u^{3/2}\right)du&&\text{Evaluate the integral.}\\[4pt]&=-\tfrac{1}{2}\left(\tfrac{2}{3}u^{3/2}-\tfrac{2}{5}u^{5/2}\right)+C&&\text{Rewrite in terms of }x.\\[4pt]&=-\tfrac{1}{3}\left(1-x^2\right)^{3/2}+\tfrac{1}{5}\left(1-x^2\right)^{5/2}+C.\end{aligned}
$$

**Method 2**

Let $x=\sin\theta.$ In this case, $dx=\cos\theta\,d\theta.$ Using this substitution, we have

$$
\begin{aligned}\int x^3\sqrt{1-x^2}\,dx&=\int\sin^3\theta\cos^2\theta\,d\theta\\[4pt]&=\int\left(1-\cos^2\theta\right)\cos^2\theta\sin\theta\,d\theta&&\begin{matrix*}[l]\text{Let }u=\cos\theta.\\\text{Thus, }du=-\sin\theta\,d\theta.\end{matrix*}\\[4pt]&=\int\left(u^4-u^2\right)du\\[4pt]&=\tfrac{1}{5}u^5-\tfrac{1}{3}u^3+C&&\text{Substitute }\cos\theta=u.\\[4pt]&=\tfrac{1}{5}\cos^5\theta-\tfrac{1}{3}\cos^3\theta+C&&\begin{matrix*}[l]\text{Use a reference triangle}\\\text{to see that}\\\cos\theta=\sqrt{1-x^2}.\end{matrix*}\\[4pt]&=\tfrac{1}{5}\left(1-x^2\right)^{5/2}-\tfrac{1}{3}\left(1-x^2\right)^{3/2}+C.\end{aligned}
$$

{{< multiplechoice
  question="Rewrite the integral $\int\tfrac{x^3}{\sqrt{25-x^2}}\,dx$ using the appropriate trigonometric substitution (do not evaluate the integral)."
  answer="$\int125\sin^3\theta\,d\theta$"
  hint="Substitute $x=5\sin\theta$ and $dx=5\cos\theta\,d\theta.$"
>}}
$\int25\sin^3\theta\,d\theta$
$\int125\sin^3\theta\cos\theta\,d\theta$
$\int25\sin^3\theta\cos\theta\,d\theta$
$\int125\sin^3\theta\,d\theta$
{{< /multiplechoice >}}

## Integrating Expressions Involving $\sqrt{a^2+x^2}$

For integrals containing $\sqrt{a^2+x^2},$ let’s first consider the domain of this expression. Since $\sqrt{a^2+x^2}$ is defined for all real values of $x,$ we restrict our choice to those trigonometric functions that have a range of all real numbers. Thus, our choice is restricted to selecting either $x=a\tan\theta$ or $x=a\cot\theta.$ Either of these substitutions would actually work, but the standard substitution is $x=a\tan\theta$ or, equivalently, $\tan\theta=x/a.$ With this substitution, we make the assumption that $-(\pi/2)<\theta<\pi/2,$ so that we also have $\theta=\tan^{-1}(x/a).$ The procedure for using this substitution is outlined in the following problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Integrating Expressions Involving $\sqrt{a^2+x^2}$**

1. Check to see whether the integral can be evaluated easily by using another method. In some cases, it is more convenient to use an alternative method.
2. Substitute $x=a\tan\theta$ and $dx=a\sec^2\theta\,d\theta.$ This substitution yields

   $$
   \begin{aligned}\sqrt{a^2+x^2}&=\sqrt{a^2+(a\tan\theta)^2}=\sqrt{a^2\left(1+\tan^2\theta\right)}\\[4pt]&=\sqrt{a^2\sec^2\theta}=\lvert a\sec\theta\rvert=a\sec\theta.\end{aligned}
   $$

   (Since $-\tfrac{\pi}{2}<\theta<\tfrac{\pi}{2}$ and $\sec\theta>0$ over this interval, $\lvert a\sec\theta\rvert=a\sec\theta.$)
3. Simplify the expression.
4. Evaluate the integral using techniques from the section on trigonometric integrals.
5. Use the reference triangle below to rewrite the result in terms of $x.$ You may also need to use some trigonometric identities and the relationship $\theta=\tan^{-1}\left(\tfrac{x}{a}\right).$ (*Note*: The reference triangle is based on the assumption that $x>0;$ however, the trigonometric ratios produced from the reference triangle are the same as the ratios for which $x\le0.$)
{{< /callout >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle with the angle θ at its lower left corner and the right angle, marked with a square, at its lower right corner. The hypotenuse is labeled √(a² + x²), the vertical side opposite θ is labeled x, and the horizontal side adjacent to θ is labeled a. To the left of the triangle stands the equation tan θ = x/a.","unit":28,"polygons":[{"points":[[0,0],[5,0],[5,3.52]],"rightAngles":[1],"edgeLabels":["\\mathit{a}","\\mathit{x}","√(\\mathit{a}² + \\mathit{x}²)"]}],"circles":[{"at":[0,0],"r":0.64,"from":0,"to":35.1455}],"texts":[{"at":[0.88,0.16],"text":"θ","italic":true},{"at":[-3.9,1.65],"text":"tan θ = x/a","italic":true}]}
{{< /apfigure >}}

*A reference triangle can be constructed to express the trigonometric functions evaluated at $\theta$ in terms of $x.$*

### Example: Integrating an Expression Involving $\sqrt{a^2+x^2}$

Evaluate $\int\tfrac{dx}{\sqrt{1+x^2}}$ and check the solution by differentiating.

**Solution**

Begin with the substitution $x=\tan\theta$ and $dx=\sec^2\theta\,d\theta.$ Since $\tan\theta=x,$ draw the reference triangle in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle with the angle θ at its lower left corner and the right angle, marked with a square, at its lower right corner. The hypotenuse is labeled √(1 + x²), the vertical side opposite θ is labeled x, and the horizontal side adjacent to θ is labeled 1. To the left of the triangle stands the equation tan θ = x = x/1.","unit":28,"polygons":[{"points":[[0,0],[5,0],[5,3.52]],"rightAngles":[1],"edgeLabels":["1","\\mathit{x}","√(1 + \\mathit{x}²)"]}],"circles":[{"at":[0,0],"r":0.64,"from":0,"to":35.1455}],"texts":[{"at":[0.88,0.16],"text":"θ","italic":true},{"at":[-5,1.65],"text":"tan θ = x = x/1","italic":true}]}
{{< /apfigure >}}

*The reference triangle for this example.*

Thus,

$$
\begin{aligned}\int\tfrac{dx}{\sqrt{1+x^2}}&=\int\tfrac{\sec^2\theta}{\sec\theta}\,d\theta&&\begin{matrix*}[l]\text{Substitute }x=\tan\theta\text{ and }dx=\sec^2\theta\,d\theta.\text{ This}\\\text{substitution makes }\sqrt{1+x^2}=\sec\theta.\text{ Simplify.}\end{matrix*}\\[4pt]&=\int\sec\theta\,d\theta&&\text{Evaluate the integral.}\\[4pt]&=\ln\lvert \sec\theta+\tan\theta\rvert+C&&\begin{matrix*}[l]\text{Use the reference triangle to express the result}\\\text{in terms of }x.\end{matrix*}\\[4pt]&=\ln\left|\sqrt{1+x^2}+x\right|+C.\end{aligned}
$$

To check the solution, differentiate:

$$
\begin{aligned}\tfrac{d}{dx}\left(\ln\left|\sqrt{1+x^2}+x\right|\right)&=\tfrac{1}{\sqrt{1+x^2}+x}\cdot\left(\tfrac{x}{\sqrt{1+x^2}}+1\right)\\[4pt]&=\tfrac{1}{\sqrt{1+x^2}+x}\cdot\tfrac{x+\sqrt{1+x^2}}{\sqrt{1+x^2}}\\[4pt]&=\tfrac{1}{\sqrt{1+x^2}}.\end{aligned}
$$

Since $\sqrt{1+x^2}+x>0$ for all values of $x,$ we could rewrite $\ln\left|\sqrt{1+x^2}+x\right|+C=\ln\left(\sqrt{1+x^2}+x\right)+C,$ if desired.

### Example: Evaluating $\int\tfrac{dx}{\sqrt{1+x^2}}$ Using a Different Substitution

Use the substitution $x=\sinh\theta$ to evaluate $\int\tfrac{dx}{\sqrt{1+x^2}}.$

**Solution**

Because $\sinh\theta$ has a range of all real numbers, and $1+\sinh^2\theta=\cosh^2\theta,$ we may also use the substitution $x=\sinh\theta$ to evaluate this integral. In this case, $dx=\cosh\theta\,d\theta.$ Consequently,

$$
\begin{aligned}\int\tfrac{dx}{\sqrt{1+x^2}}&=\int\tfrac{\cosh\theta}{\sqrt{1+\sinh^2\theta}}\,d\theta&&\begin{matrix*}[l]\text{Substitute }x=\sinh\theta\text{ and }dx=\cosh\theta\,d\theta.\\\text{Substitute }1+\sinh^2\theta=\cosh^2\theta.\end{matrix*}\\[4pt]&=\int\tfrac{\cosh\theta}{\sqrt{\cosh^2\theta}}\,d\theta&&\sqrt{\cosh^2\theta}=\lvert \cosh\theta\rvert\\[4pt]&=\int\tfrac{\cosh\theta}{\lvert \cosh\theta\rvert}\,d\theta&&\lvert \cosh\theta\rvert=\cosh\theta\text{ since }\cosh\theta>0\text{ for all }\theta.\\[4pt]&=\int\tfrac{\cosh\theta}{\cosh\theta}\,d\theta&&\text{Simplify.}\\[4pt]&=\int1\,d\theta&&\text{Evaluate the integral.}\\[4pt]&=\theta+C&&\text{Since }x=\sinh\theta,\text{ we know }\theta=\sinh^{-1}x.\\[4pt]&=\sinh^{-1}x+C.\end{aligned}
$$

**Analysis**

This answer looks quite different from the answer obtained using the substitution $x=\tan\theta.$ To see that the solutions are the same, set $y=\sinh^{-1}x.$ Thus, $\sinh y=x.$ From this equation we obtain:

$$\tfrac{e^y-e^{-y}}{2}=x.$$

After multiplying both sides by $2e^y$ and rewriting, this equation becomes:

$$e^{2y}-2xe^y-1=0.$$

Use the quadratic formula to solve for $e^y$:

$$e^y=\tfrac{2x\pm\sqrt{4x^2+4}}{2}.$$

Simplifying, we have:

$$e^y=x\pm\sqrt{x^2+1}.$$

Since $x-\sqrt{x^2+1}<0,$ it must be the case that $e^y=x+\sqrt{x^2+1}.$ Thus,

$$y=\ln\left(x+\sqrt{x^2+1}\right).$$

Last, we obtain

$$\sinh^{-1}x=\ln\left(x+\sqrt{x^2+1}\right).$$

After we make the final observation that, since $x+\sqrt{x^2+1}>0,$

$$\ln\left(x+\sqrt{x^2+1}\right)=\ln\left|\sqrt{1+x^2}+x\right|,$$

we see that the two different methods produced equivalent solutions.

### Example: Finding an Arc Length

Find the length of the curve $y=x^2$ over the interval $\left[0,\tfrac{1}{2}\right].$

**Solution**

Because $\tfrac{dy}{dx}=2x,$ the arc length is given by

$$\int_0^{1/2}\sqrt{1+(2x)^2}\,dx=\int_0^{1/2}\sqrt{1+4x^2}\,dx.$$

To evaluate this integral, use the substitution $x=\tfrac{1}{2}\tan\theta$ and $dx=\tfrac{1}{2}\sec^2\theta\,d\theta.$ We also need to change the limits of integration. If $x=0,$ then $\theta=0$ and if $x=\tfrac{1}{2},$ then $\theta=\tfrac{\pi}{4}.$ Thus,

$$
\begin{aligned}\int_0^{1/2}\sqrt{1+4x^2}\,dx&=\int_0^{\pi/4}\sqrt{1+\tan^2\theta}\,\tfrac{1}{2}\sec^2\theta\,d\theta&&\begin{matrix*}[l]\text{After substitution,}\\\sqrt{1+4x^2}=\sqrt{1+\tan^2\theta}.\\\text{Substitute }1+\tan^2\theta=\sec^2\theta\\\text{and simplify.}\end{matrix*}\\[4pt]&=\tfrac{1}{2}\int_0^{\pi/4}\sec^3\theta\,d\theta&&\begin{matrix*}[l]\text{We derived this integral}\\\text{in the previous section.}\end{matrix*}\\[4pt]&=\tfrac{1}{2}\Big(\tfrac{1}{2}\sec\theta\tan\theta\\&\qquad+\tfrac{1}{2}\ln\lvert \sec\theta+\tan\theta\rvert\Big)\Big|_0^{\pi/4}&&\text{Evaluate and simplify.}\\[4pt]&=\tfrac{1}{4}\left(\sqrt{2}+\ln\left(\sqrt{2}+1\right)\right).\end{aligned}
$$

*Source note:* beside the first line, the source gives $\sqrt{1+4x^2}$ as $\tan\theta$ after the substitution; the radical it becomes is written here.

{{< multiplechoice
  question="Rewrite $\int x^3\sqrt{x^2+4}\,dx$ by using a substitution involving $\tan\theta.$"
  answer="$\int32\tan^3\theta\sec^3\theta\,d\theta$"
  hint="Use $x=2\tan\theta$ and $dx=2\sec^2\theta\,d\theta.$"
>}}
$\int16\tan^3\theta\sec^3\theta\,d\theta$
$\int32\tan^3\theta\sec^3\theta\,d\theta$
$\int16\tan^3\theta\sec^2\theta\,d\theta$
$\int32\tan^3\theta\sec^2\theta\,d\theta$
{{< /multiplechoice >}}

## Integrating Expressions Involving $\sqrt{x^2-a^2}$

The domain of the expression $\sqrt{x^2-a^2}$ is $(-\infty,-a]\cup[a,+\infty).$ Thus, either $x\le-a$ or $x\ge a.$ Hence, $\tfrac{x}{a}\le-1$ or $\tfrac{x}{a}\ge1.$ Since these intervals correspond to the range of $\sec\theta$ on the set $\left[0,\tfrac{\pi}{2}\right)\cup\left(\tfrac{\pi}{2},\pi\right],$ it makes sense to use the substitution $\sec\theta=\tfrac{x}{a}$ or, equivalently, $x=a\sec\theta,$ where $0\le\theta<\tfrac{\pi}{2}$ or $\tfrac{\pi}{2}<\theta\le\pi.$ The corresponding substitution for $dx$ is $dx=a\sec\theta\tan\theta\,d\theta.$ The procedure for using this substitution is outlined in the following problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Integrals Involving $\sqrt{x^2-a^2}$**

1. Check to see whether the integral can be evaluated using another method. If so, we may wish to consider applying an alternative technique.
2. Substitute $x=a\sec\theta$ and $dx=a\sec\theta\tan\theta\,d\theta.$ This substitution yields

   $$\sqrt{x^2-a^2}=\sqrt{(a\sec\theta)^2-a^2}=\sqrt{a^2\left(\sec^2\theta-1\right)}=\sqrt{a^2\tan^2\theta}=\lvert a\tan\theta\rvert.$$

   For $x\ge a,$ $\lvert a\tan\theta\rvert=a\tan\theta$ and for $x\le-a,$ $\lvert a\tan\theta\rvert=-a\tan\theta.$
3. Simplify the expression.
4. Evaluate the integral using techniques from the section on trigonometric integrals.
5. Use the reference triangles below to rewrite the result in terms of $x.$ You may also need to use some trigonometric identities and the relationship $\theta=\sec^{-1}\left(\tfrac{x}{a}\right).$ (*Note*: We need both reference triangles, since the values of some of the trigonometric ratios are different depending on whether $x\ge a$ or $x\le-a.$)
{{< /callout >}}

*Source note:* the first step of this strategy reads “cannot be evaluated” in the source, which reverses the advice that follows it; it reads “can be evaluated” here, as in the strategy for $\sqrt{a^2+x^2}.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"First panel: a right triangle in the first quadrant of a coordinate plane, with the angle θ at the origin and the right angle on the positive x-axis. The hypotenuse is labeled x, the horizontal leg along the x-axis is labeled a, and the vertical leg is labeled √(x² − a²). Beside it stand the equations sec θ = x/a, x > a; sin θ = √(x² − a²)/x; cos θ = a/x; and tan θ = √(x² − a²)/a.","unit":20,"polygons":[{"points":[[0,0],[5,0],[5,3]],"rightAngles":[1],"edgeLabels":["\\mathit{a}",null,"\\mathit{x}"]}],"circles":[{"at":[0,0],"r":0.87,"from":0,"to":30.9638}],"segments":[{"from":[-6.65,0],"to":[6.65,0],"arrow":true},{"from":[0,-2.7],"to":[0,5.65],"arrow":true}],"texts":[{"at":[1.15,0.18],"text":"θ","italic":true},{"at":[5.3,1.3],"text":"√(x² − a²)","italic":true},{"at":[-0.35,-0.75],"text":"0","anchor":"end"},{"at":[6.5,-0.85],"text":"x","italic":true,"anchor":"middle"},{"at":[-0.35,5.3],"text":"y","italic":true,"anchor":"end"},{"at":[-6.4,3.4],"text":"sec θ = x/a, x > a","italic":true},{"at":[-5.2,-3.9],"text":"sin θ = √(x² − a²)/x","italic":true},{"at":[-5.2,-5.1],"text":"cos θ = a/x","italic":true},{"at":[-5.2,-6.3],"text":"tan θ = √(x² − a²)/a","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Second panel: a right triangle in the second quadrant, with one corner at the origin and the right angle on the negative x-axis. A curved arrow labeled θ sweeps counterclockwise from the positive x-axis to the hypotenuse. The hypotenuse is labeled −x, the horizontal leg along the x-axis is labeled −a, and the vertical leg is labeled √(x² − a²); an arrow points to its top corner, labeled (−a, √(x² − a²)). Beside it stand the equations sec θ = x/a, x < −a; sin θ = −√(x² − a²)/x; cos θ = a/x; and tan θ = −√(x² − a²)/a.","unit":20,"polygons":[{"points":[[0,0],[-5,0],[-5,3]],"rightAngles":[1],"edgeLabels":["-\\mathit{a}",null,"-\\mathit{x}"]}],"circles":[{"at":[0,0],"r":1.48,"from":0,"to":139.0362}],"segments":[{"from":[-6.65,0],"to":[6.65,0],"arrow":true},{"from":[0,-2.7],"to":[0,5.65],"arrow":true},{"from":[-1.0653,1.0274],"to":[-1.2691,0.7615],"arrow":true},{"from":[-4.0,4.85],"to":[-4.93,3.12],"arrow":true}],"texts":[{"at":[1.3,1.15],"text":"θ","italic":true},{"at":[-5.3,1.3],"text":"√(x² − a²)","italic":true,"anchor":"end"},{"at":[-3.5,5.1],"text":"(−a, √(x² − a²))","italic":true,"anchor":"middle"},{"at":[-0.35,-0.75],"text":"0","anchor":"end"},{"at":[6.5,-0.85],"text":"x","italic":true,"anchor":"middle"},{"at":[0.35,5.3],"text":"y","italic":true},{"at":[1.1,3.4],"text":"sec θ = x/a, x < −a","italic":true},{"at":[1.1,-3.9],"text":"sin θ = −√(x² − a²)/x","italic":true},{"at":[1.1,-5.1],"text":"cos θ = a/x","italic":true},{"at":[1.1,-6.3],"text":"tan θ = −√(x² − a²)/a","italic":true}]}
{{< /apfigure >}}

*Use the appropriate reference triangle to express the trigonometric functions evaluated at $\theta$ in terms of $x.$*

### Example: Finding the Area of a Region

Find the area of the region between the graph of $f(x)=\sqrt{x^2-9}$ and the *x*-axis over the interval $[3,5].$

**Solution**

First, sketch a rough graph of the region described in the problem, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √(x² − 9) from (3, 0), where it leaves the x-axis, rising through (5, 4) to x = 6. The region under the curve and above the x-axis from x = 3 to x = 5 is shaded.","xMin":-1.5,"xMax":6.6,"yMin":-4.5,"yMax":13.5,"xUnit":30,"yUnit":10,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":3,"functions":[{"f":"sqrt(x^2-9)","from":3,"to":6,"arrows":false}],"areas":[{"top":{"function":{"f":"sqrt(x^2-9)"}},"from":3,"to":5}],"texts":[{"at":[2.4,7.6],"text":"f(x) = √(x² − 9)","italic":true}]}
{{< /apfigure >}}

*Calculating the area of the shaded region requires evaluating an integral with a trigonometric substitution.*

We can see that the area is $A=\int_3^5\sqrt{x^2-9}\,dx.$ To evaluate this definite integral, substitute $x=3\sec\theta$ and $dx=3\sec\theta\tan\theta\,d\theta.$ We must also change the limits of integration. If $x=3,$ then $3=3\sec\theta$ and hence $\theta=0.$ If $x=5,$ then $\theta=\sec^{-1}\left(\tfrac{5}{3}\right).$ After making these substitutions and simplifying, we have

$$
\begin{aligned}\text{Area}&=\int_3^5\sqrt{x^2-9}\,dx\\[4pt]&=\int_0^{\sec^{-1}(5/3)}9\tan^2\theta\sec\theta\,d\theta&&\text{Use }\tan^2\theta=\sec^2\theta-1.\\[4pt]&=\int_0^{\sec^{-1}(5/3)}9\left(\sec^2\theta-1\right)\sec\theta\,d\theta&&\text{Expand.}\\[4pt]&=\int_0^{\sec^{-1}(5/3)}9\left(\sec^3\theta-\sec\theta\right)d\theta&&\text{Evaluate the integral.}\\[4pt]&=\left(\tfrac{9}{2}\ln\lvert \sec\theta+\tan\theta\rvert+\tfrac{9}{2}\sec\theta\tan\theta\right)\\[4pt]&\quad-9\ln\lvert \sec\theta+\tan\theta\rvert\,\Big|_0^{\sec^{-1}(5/3)}&&\text{Simplify.}\\[4pt]&=\tfrac{9}{2}\sec\theta\tan\theta-\tfrac{9}{2}\ln\lvert \sec\theta+\tan\theta\rvert\,\Big|_0^{\sec^{-1}(5/3)}&&\begin{matrix*}[l]\text{Evaluate. Use}\\\sec\left(\sec^{-1}\tfrac{5}{3}\right)=\tfrac{5}{3}\\[4pt]\text{and }\tan\left(\sec^{-1}\tfrac{5}{3}\right)=\tfrac{4}{3}.\end{matrix*}\\[4pt]&=\tfrac{9}{2}\cdot\tfrac{5}{3}\cdot\tfrac{4}{3}-\tfrac{9}{2}\ln\left|\tfrac{5}{3}+\tfrac{4}{3}\right|-\left(\tfrac{9}{2}\cdot1\cdot0-\tfrac{9}{2}\ln|1+0|\right)\\[4pt]&=10-\tfrac{9}{2}\ln3.\end{aligned}
$$

*Source note:* beside the second line, the source writes the identity for $\tan^2\theta$ with its two terms in the wrong order; they are put right here.

{{< fillin
  question="Evaluate $\int\tfrac{dx}{\sqrt{x^2-4}}.$ Assume that $x>2.$"
  answer="\ln\left|\frac{x}{2}+\frac{\sqrt{x^{2}-4}}{2}\right|+C"
  accept="\ln\left(\frac{x}{2}+\frac{\sqrt{x^{2}-4}}{2}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\ln\left|\tfrac{x}{2}+\tfrac{\sqrt{x^2-4}}{2}\right|+C$"
  hint="Substitute $x=2\sec\theta$ and $dx=2\sec\theta\tan\theta\,d\theta.$"
>}}

## Key concepts

- For integrals involving $\sqrt{a^2-x^2},$ use the substitution $x=a\sin\theta$ and $dx=a\cos\theta\,d\theta.$
- For integrals involving $\sqrt{a^2+x^2},$ use the substitution $x=a\tan\theta$ and $dx=a\sec^2\theta\,d\theta.$
- For integrals involving $\sqrt{x^2-a^2},$ substitute $x=a\sec\theta$ and $dx=a\sec\theta\tan\theta\,d\theta.$

## Key terms

- **trigonometric substitution** — an integration technique that converts an algebraic integral containing expressions of the form $\sqrt{a^2-x^2},$ $\sqrt{a^2+x^2},$ or $\sqrt{x^2-a^2}$ into a trigonometric integral

## Practice

### Solve integration problems involving the square root of a sum or difference of two squares

{{< fillin
  question="Simplify the expression by writing it using a single trigonometric function. $9\sec^2\theta-9$"
  answer="9\tan^{2}\theta"
  answerForm="single-trig-function"
  answerDisplay="$9\tan^2\theta$"
  hint="Factor out the common constant, then use a Pythagorean identity."
>}}

{{< multiplechoice
  question="Simplify the expression by writing it using a single trigonometric function. $a^2+a^2\sinh^2\theta$"
  answer="$a^2\cosh^2\theta$"
  hint="Factor out the common constant, then use the identity that relates the squares of $\sinh\theta$ and $\cosh\theta.$"
>}}
$2a^2\sinh^2\theta$
$a^2\tanh^2\theta$
$a^2\cosh^2\theta$
$a^2\operatorname{sech}^2\theta$
{{< /multiplechoice >}}

{{< fillin
  question="Use the technique of completing the square to express the trinomial as the square of a binomial or the square of a binomial plus a constant. $4x^2-4x+1$"
  answer="4\left(x-\frac{1}{2}\right)^{2}"
  answerForm="vertex-form"
  answerDisplay="$4\left(x-\tfrac{1}{2}\right)^2$"
  hint="Factor the leading coefficient out of the two terms that contain $x,$ then complete the square inside the parentheses."
>}}

{{< fillin
  question="Use the technique of completing the square to express the trinomial as the square of a binomial or the square of a binomial plus a constant. $-x^2-2x+4$"
  answer="-(x+1)^{2}+5"
  answerForm="vertex-form"
  answerDisplay="$-(x+1)^2+5$"
  hint="Factor $-1$ out of the two terms that contain $x$ before you complete the square, and watch the sign of what you add."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\tfrac{dx}{\sqrt{x^2-a^2}}$"
  answer="\ln\left|x+\sqrt{x^{2}-a^{2}}\right|+C"
  accept="\ln\left|\frac{\sqrt{x^{2}-a^{2}}+x}{a}\right|+C;;\ln\left(x+\sqrt{x^{2}-a^{2}}\right)+C;;\cosh^{-1}\left(\frac{x}{a}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\ln\left|x+\sqrt{x^2-a^2}\right|+C$ or $\ln\left|\tfrac{\sqrt{x^2-a^2}+x}{a}\right|+C$"
  hint="Treat $a$ as a positive constant and use the substitution for a radical of this form."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\tfrac{dx}{\sqrt{1+9x^2}}$"
  answer="\frac{1}{3}\ln\left|\sqrt{9x^{2}+1}+3x\right|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{3}\ln\left|\sqrt{9x^2+1}+3x\right|+C$"
  hint="Write $9x^2$ as $(3x)^2$ and substitute for $3x,$ keeping track of the constant in $dx.$"
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\tfrac{dx}{x^2\sqrt{1-x^2}}$"
  answer="-\frac{\sqrt{1-x^{2}}}{x}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\sqrt{1-x^2}}{x}+C$"
  hint="After the substitution the radical cancels with part of $dx;$ write what is left as a power of one trigonometric function."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\sqrt{x^2+9}\,dx$"
  answer="9\left(\frac{x\sqrt{x^{2}+9}}{18}+\frac{1}{2}\ln\left|\frac{\sqrt{x^{2}+9}}{3}+\frac{x}{3}\right|\right)+C"
  answerForm="plus-constant"
  answerDisplay="$9\left[\tfrac{x\sqrt{x^2+9}}{18}+\tfrac{1}{2}\ln\left|\tfrac{\sqrt{x^2+9}}{3}+\tfrac{x}{3}\right|\right]+C$"
  hint="The substitution gives a power of $\sec\theta$ that the previous section integrates; draw a reference triangle to return to $x.$"
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\tfrac{\theta^3\,d\theta}{\sqrt{9-\theta^2}}$"
  answer="-\frac{1}{3}\sqrt{9-\theta^{2}}\left(18+\theta^{2}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{3}\sqrt{9-\theta^2}\left(18+\theta^2\right)+C$"
  hint="Here $\theta$ is the variable of the integral, so use another letter for the angle of the substitution."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\sqrt{x^6-x^8}\,dx$"
  answer="\frac{(-1+x^{2})(2+3x^{2})\sqrt{x^{6}-x^{8}}}{15x^{3}}+C"
  accept="-\frac{1}{15}(1-x^{2})^{\frac{3}{2}}(2+3x^{2})+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{\left(-1+x^2\right)\left(2+3x^2\right)\sqrt{x^6-x^8}}{15x^3}+C$"
  hint="Factor the largest even power of $x$ out of the expression under the radical first."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\tfrac{dx}{(x^2-9)^{3/2}}$"
  answer="-\frac{x}{9\sqrt{-9+x^{2}}}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{x}{9\sqrt{-9+x^2}}+C$"
  hint="Read the denominator as the cube of a radical, substitute, and rewrite the result in sines and cosines."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\tfrac{x^2\,dx}{\sqrt{x^2-1}}$"
  answer="\frac{1}{2}\left(\ln\left|x+\sqrt{x^{2}-1}\right|+x\sqrt{x^{2}-1}\right)+C"
  accept="\frac{1}{2}\left(\ln\left(x+\sqrt{x^{2}-1}\right)+x\sqrt{x^{2}-1}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\left(\ln\left|x+\sqrt{x^2-1}\right|+x\sqrt{x^2-1}\right)+C$"
  hint="Choose the substitution that turns the radical into a tangent; an odd power of a secant remains."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int\tfrac{dx}{x^2\sqrt{x^2+1}}$"
  answer="-\frac{\sqrt{1+x^{2}}}{x}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\sqrt{1+x^2}}{x}+C$"
  hint="After the substitution, write everything in sines and cosines and look for a $u$-substitution."
>}}

{{< fillin
  question="Integrate using the method of trigonometric substitution. Express the final answer in terms of the variable. $\int(1-x^2)^{3/2}\,dx$"
  answer="\frac{1}{8}\left(x\left(5-2x^{2}\right)\sqrt{1-x^{2}}+3\arcsin x\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{8}\left(x\left(5-2x^2\right)\sqrt{1-x^2}+3\arcsin x\right)+C$"
  hint="The substitution gives an even power of one trigonometric function; reduce it twice, then use double-angle identities to return to $x.$"
>}}

{{< fillin
  question="Use the substitution $x=\sinh\theta,$ $\cosh\theta,$ or $\tanh\theta.$ Express the final answer in terms of the variable $x.$ $\int\tfrac{dx}{x\sqrt{1-x^2}}$"
  answer="\ln|x|-\ln\left(1+\sqrt{1-x^{2}}\right)+C"
  accept="\ln x-\ln\left|1+\sqrt{1-x^{2}}\right|+C"
  answerForm="plus-constant"
  answerDisplay="$\ln|x|-\ln\left(1+\sqrt{1-x^2}\right)+C$"
  hint="Match the radical to the hyperbolic identity that has the same signs, then write the new integrand as a single hyperbolic function."
>}}

*Source note:* the source puts the absolute value bars of this answer on the logarithm that does not need them and leaves them off the one that does; the key here moves them, and the source’s form is also accepted.

{{< fillin
  question="Use the substitution $x=\sinh\theta,$ $\cosh\theta,$ or $\tanh\theta.$ Express the final answer in terms of the variable $x.$ $\int\tfrac{\sqrt{x^2-1}}{x^2}\,dx$"
  answer="-\frac{\sqrt{-1+x^{2}}}{x}+\ln\left|x+\sqrt{-1+x^{2}}\right|+C"
  accept="-\frac{\sqrt{-1+x^{2}}}{x}+\cosh^{-1}x+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\sqrt{-1+x^2}}{x}+\ln\left|x+\sqrt{-1+x^2}\right|+C$"
  hint="Choose the hyperbolic function whose square minus 1 is a perfect square; the new integrand is the square of a hyperbolic function."
>}}

{{< fillin
  question="Use the substitution $x=\sinh\theta,$ $\cosh\theta,$ or $\tanh\theta.$ Express the final answer in terms of the variable $x.$ $\int\tfrac{\sqrt{1+x^2}}{x^2}\,dx$"
  answer="-\frac{\sqrt{1+x^{2}}}{x}+\sinh^{-1}x+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{\sqrt{1+x^2}}{x}+\sinh^{-1}x+C$"
  hint="Choose the hyperbolic function whose square plus 1 is a perfect square, then use an identity on the quotient that remains."
>}}

{{< fillin
  question="Use the technique of completing the square to evaluate the integral. $\int\tfrac{1}{x^2+2x+1}\,dx$"
  answer="-\frac{1}{1+x}+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{1}{1+x}+C$"
  hint="Write the denominator as a power of a binomial and substitute for the binomial."
>}}

{{< fillin
  question="Use the technique of completing the square to evaluate the integral. $\int\tfrac{1}{\sqrt{-x^2+10x}}\,dx$"
  answer="\arcsin\left(\frac{x-5}{5}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\arcsin\left(\tfrac{x-5}{5}\right)+C$"
  hint="Factor $-1$ out of the expression under the radical, complete the square, and compare with one of the three forms in this section."
>}}

{{< fillin
  question="Evaluate the integral without using calculus: $\int_{-3}^3\sqrt{9-x^2}\,dx.$ Enter the exact value."
  answer="\frac{9\pi}{2}"
  answerForm="radians single-term"
  answerDisplay="$\tfrac{9\pi}{2}$"
  hint="Sketch the graph of the integrand over the interval and use a geometry formula for the region under it."
>}}

{{< followup >}}
{{< multiplechoice
  question="The value of $\int_{-3}^3\sqrt{9-x^2}\,dx$ is the area of a familiar region. Which region is it?"
  answer="a semicircle with radius 3"
  hint="Set $y$ equal to the integrand and square both sides to name the curve, then decide which values $y$ can take."
>}}
a semicircle with radius 9
a circle with radius 3
a semicircle with radius 3
a circle with radius 9
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Evaluate the integral $\int\tfrac{dx}{\sqrt{1-x^2}}$ using two different substitutions. First, let $x=\cos\theta$ and evaluate using trigonometric substitution. Second, let $x=\sin\theta$ and use trigonometric substitution. Are the answers the same? Enter the antiderivative both methods give."
  answer="\arcsin x+C"
  answerForm="plus-constant"
  answerDisplay="$\arcsin(x)+C$"
  hint="Solve each substitution for $\theta$ at the end, and remember that two antiderivatives of one function may differ by a constant."
>}}

{{< fillin
  question="Evaluate the integral $\int\tfrac{x}{x^2+1}\,dx$ using the form $\int\tfrac{1}{u}\,du.$ Next, evaluate the same integral using $x=\tan\theta.$ Are the results the same? Enter the antiderivative both methods give."
  answer="\frac{1}{2}\ln\left(1+x^{2}\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\ln\left(1+x^2\right)+C$"
  hint="For the first method let $u$ be the denominator; for the second, use a reference triangle to return to $x.$"
>}}

{{< multiplechoice
  question="State the method of integration you would use to evaluate the integral $\int\tfrac{x}{\sqrt{x^2-25}}\,dx.$ Why did you choose this method?"
  answer="$u$-substitution"
  hint="Begin with the first step of the problem-solving strategies in this section, and look at how the factors of the integrand are related."
>}}
$u$-substitution
integration by parts
trigonometric substitution
{{< /multiplechoice >}}

{{< multiplechoice
  question="State the method of integration you would use to evaluate the integral $\int x^2\sqrt{x^2-1}\,dx.$ Why did you choose this method?"
  answer="trigonometric substitution"
  hint="Begin with the first step of the problem-solving strategies in this section, and look at how the factors of the integrand are related."
>}}
$u$-substitution
integration by parts
trigonometric substitution
{{< /multiplechoice >}}

{{< fillin
  question="Find the length of the arc of the curve over the specified interval: $y=\ln x,$ $[1,5].$ Round the answer to three decimal places."
  answer="4.367"
  answerForm="decimal"
  answerDisplay="$4.367$"
  hint="Set up the arc length integral, combine the terms under the radical into one fraction, and use a trigonometric substitution."
>}}

{{< fillin
  question="The region bounded by the graph of $f(x)=\tfrac{1}{1+x^2}$ and the $x$-axis between $x=0$ and $x=1$ is revolved about the $x$-axis. Find the volume of the solid that is generated. Enter the exact value."
  answer="\frac{\pi^{2}}{8}+\frac{\pi}{4}"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$\tfrac{\pi^2}{8}+\tfrac{\pi}{4}$"
  hint="Use the disk method, then substitute a tangent and change the limits of integration."
>}}

{{< fillin
  question="Solve the initial-value problem for $y$ as a function of $x.$ $(64-x^2)\tfrac{dy}{dx}=1,$ $y(0)=3.$ Enter the expression that $y$ equals."
  answer="\frac{1}{16}\ln\left|\frac{x+8}{x-8}\right|+3"
  accept="\frac{1}{16}\ln\left(\frac{8+x}{8-x}\right)+3"
  answerDisplay="$y=\tfrac{1}{16}\ln\left|\tfrac{x+8}{x-8}\right|+3$"
  hint="Solve for $\tfrac{dy}{dx},$ integrate both sides, and use the initial condition to find the constant."
>}}

{{< fillin
  question="An oil storage tank can be described as the volume generated by revolving the area bounded by $y=\tfrac{16}{\sqrt{64+x^2}},$ $x=0,$ $y=0,$ $x=2$ about the $x$-axis. Find the volume of the tank (in cubic meters). Round to one decimal place."
  answer="24.6"
  answerForm="decimal"
  answerDisplay="$24.6$"
  hint="Use the disk method; squaring the function removes the radical and leaves an integral you know."
>}}

{{< fillin
  question="Find the length of the curve $y=\sqrt{16-x^2}$ between $x=0$ and $x=2.$ Enter the exact value."
  answer="\frac{2\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{2\pi}{3}$"
  hint="Set up the arc length integral, combine the terms under the radical into one fraction, and use a sine substitution."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 3.3: Trigonometric Substitution](https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: References to numbered figures and examples name them by where they stand, and examples that share a title are numbered. The $d\theta$ missing from $dx$ where the sine substitution is introduced is supplied; a comma printed inside the radical in the first sentence on $\sqrt{a^2+x^2}$ is moved outside it; the label beside the first line of the arc length example and the identity beside the second line of the area example are corrected; so is the identity beside a step of the general argument for $\sqrt{a^2-x^2},$ printed in $x$ where the angle is $\theta,$ and the one beside the step of the example on $\tfrac{\sqrt{4-x^2}}{x}$ that rewrites $\cos^2\theta;$ two other notes state the identity in the direction in which the step uses it; “quadratic equation” reads “quadratic formula” where $e^y$ is found; the first step of the strategy for $\sqrt{x^2-a^2}$ says “can” where the source says “cannot”; and a dash in that strategy is written as a minus sign. Long lines in the displayed work of the examples, and the notes beside them, are broken across lines. The figures are redrawn, the equations beside the triangles with a slash for the fraction bar, and the figure with two reference triangles is drawn as two panels, the second with the letter $\theta$ at its angle and without an unlabeled arc; the graph in the area example has numbers on its axes. Each checkpoint is an interactive component; the first two are choices among complete integrals, and the third also accepts a form that is right for $x>2,$ as it assumes. Selected end-of-section exercises are adapted into interactive practice, each carrying its set’s instruction: the exercise on $a^2+a^2\sinh^2\theta$ is a choice among single functions; the exercise with the letter $a$ in its radical is keyed to a form that differs from the source’s by a constant, and the source’s form is also accepted; that exercise, the exercises on $\int\sqrt{x^6-x^8}\,dx,$ $\int\tfrac{x^2\,dx}{\sqrt{x^2-1}},$ and $\int\tfrac{\sqrt{x^2-1}}{x^2}\,dx,$ and the initial-value problem also accept a form that is right on the part of the domain where the substitution is ordinarily made; the exercise on $\int\tfrac{dx}{x\sqrt{1-x^2}}$ is keyed with its absolute value bars on the logarithm that needs them, and also accepts the source’s form; the exercise that is done without calculus asks for the value and then for the region; the exercises that compare two substitutions ask for the common antiderivative, not whether the answers are the same; the exercise that asks for a method does not ask for the reason; and instructions to enter an exact value, an expression, or a rounded value are added. One item that asks for a method is written for this page.</small>
