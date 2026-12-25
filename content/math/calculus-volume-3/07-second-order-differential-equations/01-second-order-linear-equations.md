---
title: Second-Order Linear Equations
description: >-
  Linear second-order differential equations, homogeneous and nonhomogeneous, the superposition principle and linear independence, the characteristic equation and its three kinds of roots, and initial-value and boundary-value problems — adapted from OpenStax Calculus Volume 3, Section 7.1.
source_section: "7.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize homogeneous and nonhomogeneous linear differential equations.
- Determine the characteristic equation of a homogeneous linear equation.
- Use the roots of the characteristic equation to find the solution to a homogeneous linear equation.
- Solve initial-value and boundary-value problems involving linear differential equations.
{{< /callout >}}

When working with differential equations, usually the goal is to find a solution. In other words, we want to find a function (or functions) that satisfies the differential equation. The technique we use to find these solutions varies, depending on the form of the differential equation with which we are working. Second-order differential equations have several important characteristics that can help us determine which solution method to use. In this section, we examine some of these characteristics and the associated terminology.

## Homogeneous Linear Equations

Consider the second-order differential equation

$$
xy''+2x^2y'+5x^3y=0.
$$

Notice that $y$ and its derivatives appear in a relatively simple form. They are multiplied by functions of $x,$ but are not raised to any powers themselves, nor are they multiplied together. As discussed in [Introduction to Differential Equations](/math/calculus-volume-2/04-introduction-to-differential-equations/), first-order equations with similar characteristics are said to be linear. The same is true of second-order equations. Also note that all the terms in this differential equation involve either $y$ or one of its derivatives. There are no terms involving only functions of $x.$ Equations like this, in which every term contains $y$ or one of its derivatives, are called homogeneous.

Not all differential equations are homogeneous. Consider the differential equation

$$
xy''+2x^2y'+5x^3y=x^2.
$$

The $x^2$ term on the right side of the equal sign does not contain $y$ or any of its derivatives. Therefore, this differential equation is nonhomogeneous.

{{< callout type="info" >}}
**Definition.** A second-order differential equation is linear if it can be written in the form

$$
a_2(x)y''+a_1(x)y'+a_0(x)y=r(x),
$$

where $a_2(x),$ $a_1(x),$ $a_0(x),$ and $r(x)$ are real-valued functions and $a_2(x)$ is not identically zero. If $r(x)\equiv0$—in other words, if $r(x)=0$ for every value of $x$—the equation is said to be a **homogeneous linear equation**. If $r(x)\ne0$ for some value of $x,$ the equation is said to be a **nonhomogeneous linear equation**.
{{< /callout >}}

Visit this [website](http://www.openstax.org/l/20_Secondord) to study more about second-order linear differential equations.

In linear differential equations, $y$ and its derivatives can be raised only to the first power and they may not be multiplied by one another. Terms involving $y^2$ or $\sqrt{y'}$ make the equation nonlinear. Functions of $y$ and its derivatives, such as $\sin y$ or $e^{y'},$ are similarly prohibited in linear differential equations.

Note that equations may not always be given in standard form (the form shown in the definition). It can be helpful to rewrite them in that form to decide whether they are linear, or whether a linear equation is homogeneous.

### Example: Classifying Second-Order Equations

Classify each of the following equations as linear or nonlinear. If the equation is linear, determine further whether it is homogeneous or nonhomogeneous.

a. $y''+3x^4y'+x^2y^2=x^3$

b. $(\sin x)y''+(\cos x)y'+3y=0$

c. $4t^2x''+3txx'+4x=0$

d. $5y''+y=4x^5$

e. $(\cos x)y''-\sin y'+(\sin x)y-\cos x=0$

f. $8ty''-6t^2y'+4ty-3t^2=0$

g. $\sin(x^2)y''-(\cos x)y'+x^2y=y'-3$

h. $y''+5xy'-3y=\cos y$

**Solution**

a. This equation is nonlinear because of the $y^2$ term.

b. This equation is linear. There is no term involving a power or function of $y,$ and the coefficients are all functions of $x.$ The equation is already written in standard form, and $r(x)$ is identically zero, so the equation is homogeneous.

c. This equation is nonlinear. Note that, in this case, $x$ is the dependent variable and $t$ is the independent variable. The second term involves the product of $x$ and $x',$ so the equation is nonlinear.

d. This equation is linear. Since $r(x)=4x^5,$ the equation is nonhomogeneous.

e. This equation is nonlinear, because of the $\sin y'$ term.

f. This equation is linear. Rewriting it in standard form gives

$$
8ty''-6t^2y'+4ty=3t^2.
$$

With the equation in standard form, we can see that $r(t)=3t^2,$ so the equation is nonhomogeneous.

*Source note:* The source writes the first term of this standard form as $8t^2y''.$ It is $8ty'',$ as in the equation the example gives.

g. This equation looks like it’s linear, but we should rewrite it in standard form to be sure. We get

$$
\sin(x^2)y''-(\cos x+1)y'+x^2y=-3.
$$

This equation is, indeed, linear. With $r(x)=-3,$ it is nonhomogeneous.

h. This equation is nonlinear because of the $\cos y$ term.

Visit this [website](http://www.openstax.org/l/20_Secondord2) that discusses second-order differential equations.

{{< multiplechoice
  question="Classify the following equation as linear or nonlinear. If the equation is linear, determine further whether it is homogeneous or nonhomogeneous: $(y'')^2-y'+8x^3y=0$"
  answer="nonlinear"
  hint="Write the equation in standard form if necessary. Check for powers or functions of $y$ and its derivatives."
>}}
linear and homogeneous
linear and nonhomogeneous
nonlinear
{{< /multiplechoice >}}

{{< multiplechoice
  question="Classify the following equation as linear or nonlinear. If the equation is linear, determine further whether it is homogeneous or nonhomogeneous: $(\sin t)y''+\cos t-3ty'=0$"
  answer="linear and nonhomogeneous"
  hint="Write the equation in standard form if necessary. Check for powers or functions of $y$ and its derivatives."
>}}
linear and homogeneous
linear and nonhomogeneous
nonlinear
{{< /multiplechoice >}}

Later in this section, we will see some techniques for solving specific types of differential equations. Before we get to that, however, let’s get a feel for how solutions to linear differential equations behave. In many cases, solving differential equations depends on making educated guesses about what the solution might look like. Knowing how various types of solutions behave will be helpful.

### Example: Verifying a Solution

Consider the linear, homogeneous differential equation

$$
x^2y''-xy'-3y=0.
$$

Looking at this equation, notice that the coefficient functions are polynomials, with higher powers of $x$ associated with higher-order derivatives of $y.$ Show that $y=x^3$ is a solution to this differential equation.

**Solution**

Let $y=x^3.$ Then $y'=3x^2$ and $y''=6x.$ Substituting into the differential equation, we see that

$$
\begin{aligned}
x^2y''-xy'-3y&=x^2(6x)-x(3x^2)-3(x^3)\\[4pt]
&=6x^3-3x^3-3x^3\\[4pt]
&=0.
\end{aligned}
$$

{{< fillin
  question="Show that $y=2x^2$ is a solution to the differential equation $\tfrac12x^2y''-xy'+y=0.$ Enter the derivative $y'$ that you substitute into the left-hand side."
  answer="4x"
  answerDisplay="$y'=4x$"
  hint="Calculate the derivatives and substitute them into the differential equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

Although simply finding any solution to a differential equation is important, mathematicians and engineers often want to go beyond finding *one* solution to a differential equation to finding *all* solutions to a differential equation. In other words, we want to find a general solution. Just as with first-order differential equations, a general solution (or family of solutions) gives the entire set of solutions to a differential equation. An important difference between first-order and second-order equations is that, with second-order equations, we typically need to find two different solutions to the equation to find the general solution. If we find two solutions, then any linear combination of these solutions is also a solution. We state this fact as the following theorem.

{{< callout type="info" >}}
**Superposition Principle**

If $y_1(x)$ and $y_2(x)$ are solutions to a linear homogeneous differential equation, then the function

$$
y(x)=c_1y_1(x)+c_2y_2(x),
$$

where $c_1$ and $c_2$ are constants, is also a solution.
{{< /callout >}}

The proof of this superposition principle theorem is left as an exercise.

### Example: Verifying the Superposition Principle

Consider the differential equation

$$
y''-4y'-5y=0.
$$

Given that $e^{-x}$ and $e^{5x}$ are solutions to this differential equation, show that $4e^{-x}+e^{5x}$ is a solution.

**Solution**

We have

$$
y(x)=4e^{-x}+e^{5x},\ \text{so}\ y'(x)=-4e^{-x}+5e^{5x}\ \text{and}\ y''(x)=4e^{-x}+25e^{5x}.
$$

Then

$$
\begin{aligned}
y''-4y'-5y&=(4e^{-x}+25e^{5x})-4(-4e^{-x}+5e^{5x})-5(4e^{-x}+e^{5x})\\[4pt]
&=4e^{-x}+25e^{5x}+16e^{-x}-20e^{5x}-20e^{-x}-5e^{5x}\\[4pt]
&=0.
\end{aligned}
$$

Thus, $y(x)=4e^{-x}+e^{5x}$ is a solution.

{{< fillin
  question="Consider the differential equation $y''+5y'+6y=0.$ Given that $e^{-2x}$ and $e^{-3x}$ are solutions to this differential equation, show that $3e^{-2x}+6e^{-3x}$ is a solution. Enter the second derivative $y''$ that you substitute into the left-hand side."
  answer="12e^{-2x}+54e^{-3x}"
  answerDisplay="$y''=12e^{-2x}+54e^{-3x}$"
  hint="Differentiate the function and substitute into the differential equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

Unfortunately, to find the general solution to a second-order differential equation, it is not enough to find any two solutions and then combine them. Consider the differential equation

$$
x''+7x'+12x=0.
$$

Both $e^{-3t}$ and $2e^{-3t}$ are solutions (check this). However, $x(t)=c_1e^{-3t}+c_2(2e^{-3t})$ is *not* the general solution. This expression does not account for all solutions to the differential equation. In particular, it fails to account for the function $e^{-4t},$ which is also a solution to the differential equation.

It turns out that to find the general solution to a second-order differential equation, we must find two linearly independent solutions. We define that terminology here.

{{< callout type="info" >}}
**Definition.** A set of functions $f_1(x),f_2(x),\ldots,f_n(x)$ is said to be **linearly dependent** if there are constants $c_1,c_2,\ldots,c_n,$ not all zero, such that $c_1f_1(x)+c_2f_2(x)+\cdots+c_nf_n(x)=0$ for all $x$ over the interval of interest. A set of functions that is not linearly dependent is said to be **linearly independent**.
{{< /callout >}}

In this chapter, we usually test sets of only two functions for linear independence, which allows us to simplify this definition. From a practical perspective, we see that two functions are linearly dependent if either one of them is identically zero or if they are constant multiples of each other.

First we show that if the functions meet the conditions given previously, then they are linearly dependent. If one of the functions is identically zero—say, $f_2(x)\equiv0$—then choose $c_1=0$ and $c_2=1,$ and the condition for linear dependence is satisfied. If, on the other hand, neither $f_1(x)$ nor $f_2(x)$ is identically zero, but $f_1(x)=Cf_2(x)$ for some constant $C,$ then choose $c_1=\tfrac1C$ and $c_2=-1,$ and again, the condition is satisfied.

Next, we show that if two functions are linearly dependent, then either one is identically zero or they are constant multiples of one another. Assume $f_1(x)$ and $f_2(x)$ are linearly dependent. Then, there are constants, $c_1$ and $c_2,$ not both zero, such that

$$
c_1f_1(x)+c_2f_2(x)=0
$$

for all $x$ over the interval of interest. Then,

$$
c_1f_1(x)=-c_2f_2(x).
$$

*Source note:* The source begins this argument “Assume $f_1(x)$ and $f_2(x)$ are linearly independent.” The argument assumes that they are dependent, as its first sentence says and as the constants that follow require.

Now, since we stated that $c_1$ and $c_2$ can’t both be zero, assume $c_2\ne0.$ Then, there are two cases: either $c_1=0$ or $c_1\ne0.$ If $c_1=0,$ then

$$
\begin{aligned}
0&=-c_2f_2(x)\\[4pt]
0&=f_2(x),
\end{aligned}
$$

so one of the functions is identically zero. Now suppose $c_1\ne0.$ Then,

$$
f_1(x)=\left(-\tfrac{c_2}{c_1}\right)f_2(x)
$$

and we see that the functions are constant multiples of one another.

{{< callout type="info" >}}
**Linear Dependence of Two Functions**

Two functions, $f_1(x)$ and $f_2(x),$ are said to be linearly dependent if either one of them is identically zero or if $f_1(x)=Cf_2(x)$ for some constant $C$ and for all $x$ over the interval of interest. Functions that are not linearly dependent are said to be *linearly independent*.
{{< /callout >}}

### Example: Testing for Linear Dependence

Determine whether the following pairs of functions are linearly dependent or linearly independent.

a. $f_1(x)=x^2,$ $f_2(x)=5x^2$

b. $f_1(x)=\sin x,$ $f_2(x)=\cos x$

c. $f_1(x)=e^{3x},$ $f_2(x)=e^{-3x}$

d. $f_1(x)=3x,$ $f_2(x)=3x+1$

**Solution**

a. $f_2(x)=5f_1(x),$ so the functions are linearly dependent.

b. There is no constant $C$ such that $f_1(x)=Cf_2(x),$ so the functions are linearly independent.

c. There is no constant $C$ such that $f_1(x)=Cf_2(x),$ so the functions are linearly independent. Don’t get confused by the fact that the exponents are constant multiples of each other. With two exponential functions, unless the exponents are equal, the functions are linearly independent.

d. There is no constant $C$ such that $f_1(x)=Cf_2(x),$ so the functions are linearly independent.

{{< multiplechoice
  question="Determine whether the following pair of functions is linearly dependent or linearly independent: $f_1(x)=e^x,$ $f_2(x)=3e^{3x}.$"
  answer="linearly independent"
  hint="Are the functions constant multiples of one another?"
>}}
linearly independent
linearly dependent
{{< /multiplechoice >}}

If we are able to find two linearly independent solutions to a second-order differential equation, then we can combine them to find the general solution. This result is formally stated in the following theorem.

{{< callout type="info" >}}
**General Solution to a Homogeneous Equation**

If $y_1(x)$ and $y_2(x)$ are linearly independent solutions to a second-order, linear, homogeneous differential equation, then the general solution is given by

$$
y(x)=c_1y_1(x)+c_2y_2(x),
$$

where $c_1$ and $c_2$ are constants.
{{< /callout >}}

When we say a family of functions is the general solution to a differential equation, we mean that (1) every expression of that form is a solution and (2) every solution to the differential equation can be written in that form, which makes this theorem extremely powerful. If we can find two linearly independent solutions to a differential equation, we have, effectively, found *all* solutions to the differential equation—quite a remarkable statement. The proof of this theorem is beyond the scope of this text.

### Example: Writing the General Solution

If $y_1(t)=e^{3t}$ and $y_2(t)=e^{-3t}$ are solutions to $y''-9y=0,$ what is the general solution?

**Solution**

Note that $y_1$ and $y_2$ are not constant multiples of one another, so they are linearly independent. Then, the general solution to the differential equation is $y(t)=c_1e^{3t}+c_2e^{-3t}.$

{{< fillin
  question="If $y_1(x)=e^{3x}$ and $y_2(x)=xe^{3x}$ are solutions to $y''-6y'+9y=0,$ what is the general solution? Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{3x}+c_{2}xe^{3x}"
  answerForm="general-solution"
  answerDisplay="$y(x)=c_1e^{3x}+c_2xe^{3x}$"
  hint="Check for linear independence first. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Second-Order Equations with Constant Coefficients

Now that we have a better feel for linear differential equations, we are going to concentrate on solving second-order equations of the form

$$
ay''+by'+cy=0,
$$

where $a,$ $b,$ and $c$ are constants.

Since all the coefficients are constants, the solutions are probably going to be functions with derivatives that are constant multiples of themselves. We need all the terms to cancel out, and if taking a derivative introduces a term that is not a constant multiple of the original function, it is difficult to see how that term cancels out. Exponential functions have derivatives that are constant multiples of the original function, so let’s see what happens when we try a solution of the form $y(x)=e^{\lambda x},$ where $\lambda$ (the lowercase Greek letter lambda) is some constant.

If $y(x)=e^{\lambda x},$ then $y'(x)=\lambda e^{\lambda x}$ and $y''=\lambda^2e^{\lambda x}.$ Substituting these expressions into $ay''+by'+cy=0,$ we get

$$
\begin{aligned}
ay''+by'+cy&=a(\lambda^2e^{\lambda x})+b(\lambda e^{\lambda x})+ce^{\lambda x}\\[4pt]
&=e^{\lambda x}(a\lambda^2+b\lambda+c).
\end{aligned}
$$

Since $e^{\lambda x}$ is never zero, this expression can be equal to zero for all $x$ only if

$$
a\lambda^2+b\lambda+c=0.
$$

We call this the characteristic equation of the differential equation.

{{< callout type="info" >}}
**Definition.** The **characteristic equation** of the differential equation $ay''+by'+cy=0$ is $a\lambda^2+b\lambda+c=0.$
{{< /callout >}}

The characteristic equation is very important in finding solutions to differential equations of this form. We can solve the characteristic equation either by factoring or by using the quadratic formula

$$
\lambda=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.
$$

This gives three cases. The characteristic equation has (1) distinct real roots; (2) a single, repeated real root; or (3) complex conjugate roots. We consider each of these cases separately.

## Distinct Real Roots

If the characteristic equation has distinct real roots $\lambda_1$ and $\lambda_2,$ then $e^{\lambda_1x}$ and $e^{\lambda_2x}$ are linearly independent solutions to $ay''+by'+cy=0,$ and the general solution is given by

$$
y(x)=c_1e^{\lambda_1x}+c_2e^{\lambda_2x},
$$

where $c_1$ and $c_2$ are constants.

For example, the differential equation $y''+9y'+14y=0$ has the associated characteristic equation $\lambda^2+9\lambda+14=0.$ This factors into $(\lambda+2)(\lambda+7)=0,$ which has roots $\lambda_1=-2$ and $\lambda_2=-7.$ Therefore, the general solution to this differential equation is

$$
y(x)=c_1e^{-2x}+c_2e^{-7x}.
$$

## Single Repeated Real Root

Things are a little more complicated if the characteristic equation has a repeated real root, $\lambda.$ In this case, we know $e^{\lambda x}$ is a solution to $ay''+by'+cy=0,$ but it is only one solution and we need two linearly independent solutions to determine the general solution. We might be tempted to try a function of the form $ke^{\lambda x},$ where $k$ is some constant, but it would not be linearly independent of $e^{\lambda x}.$ Therefore, let’s try $xe^{\lambda x}$ as the second solution. First, note that by the quadratic formula,

$$
\lambda=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.
$$

But, $\lambda$ is a repeated root, so $b^2-4ac=0$ and $\lambda=\tfrac{-b}{2a}.$ Thus, if $y=xe^{\lambda x},$ we have

$$
y'=e^{\lambda x}+\lambda xe^{\lambda x}\ \text{and}\ y''=2\lambda e^{\lambda x}+\lambda^2xe^{\lambda x}.
$$

Substituting these expressions into $ay''+by'+cy=0,$ we see that

$$
\begin{aligned}
ay''+by'+cy&=a(2\lambda e^{\lambda x}+\lambda^2xe^{\lambda x})+b(e^{\lambda x}+\lambda xe^{\lambda x})+cxe^{\lambda x}\\[4pt]
&=xe^{\lambda x}(a\lambda^2+b\lambda+c)+e^{\lambda x}(2a\lambda+b)\\[4pt]
&=xe^{\lambda x}(0)+e^{\lambda x}\left(2a\left(\tfrac{-b}{2a}\right)+b\right)\\[4pt]
&=0+e^{\lambda x}(0)\\[4pt]
&=0.
\end{aligned}
$$

This shows that $xe^{\lambda x}$ is a solution to $ay''+by'+cy=0.$ Since $e^{\lambda x}$ and $xe^{\lambda x}$ are linearly independent, when the characteristic equation has a repeated root $\lambda,$ the general solution to $ay''+by'+cy=0$ is given by

$$
y(x)=c_1e^{\lambda x}+c_2xe^{\lambda x},
$$

where $c_1$ and $c_2$ are constants.

For example, the differential equation $y''+12y'+36y=0$ has the associated characteristic equation $\lambda^2+12\lambda+36=0.$ This factors into $(\lambda+6)^2=0,$ which has a repeated root $\lambda=-6.$ Therefore, the general solution to this differential equation is

$$
y(x)=c_1e^{-6x}+c_2xe^{-6x}.
$$

## Complex Conjugate Roots

The third case we must consider is when $b^2-4ac<0.$ In this case, when we apply the quadratic formula, we are taking the square root of a negative number. We must use the imaginary number $i=\sqrt{-1}$ to find the roots, which take the form $\lambda_1=\alpha+\beta i$ and $\lambda_2=\alpha-\beta i.$ The complex number $\alpha+\beta i$ is called the *conjugate* of $\alpha-\beta i.$ Thus, we see that when $b^2-4ac<0,$ the roots of our characteristic equation are always complex conjugates.

This creates a little bit of a problem for us. If we follow the same process we used for distinct real roots—using the roots of the characteristic equation as the coefficients in the exponents of exponential functions—we get the functions $e^{(\alpha+\beta i)x}$ and $e^{(\alpha-\beta i)x}$ as our solutions. However, there are problems with this approach. First, these functions take on complex (imaginary) values, and a complete discussion of such functions is beyond the scope of this text. Second, even if we were comfortable with complex-value functions, in this course we do not address the idea of a derivative for such functions. So, if possible, we’d like to find two linearly independent *real-value* solutions to the differential equation. For purposes of this development, we are going to manipulate and differentiate the functions $e^{(\alpha+\beta i)x}$ and $e^{(\alpha-\beta i)x}$ as if they were real-value functions. For these particular functions, this approach is valid mathematically, but be aware that there are other instances when complex-value functions do not follow the same rules as real-value functions. Those of you interested in a more in-depth discussion of complex-value functions should consult a complex analysis text.

Based on the roots $\alpha\pm\beta i$ of the characteristic equation, the functions $e^{(\alpha+\beta i)x}$ and $e^{(\alpha-\beta i)x}$ are linearly independent solutions to the differential equation, and the general solution is given by

$$
y(x)=c_1e^{(\alpha+\beta i)x}+c_2e^{(\alpha-\beta i)x}.
$$

Using some smart choices for $c_1$ and $c_2,$ and a little bit of algebraic manipulation, we can find two linearly independent, real-value solutions to $ay''+by'+cy=0$ and express our general solution in those terms.

We encountered exponential functions with complex exponents earlier. One of the key tools we used to express these exponential functions in terms of sines and cosines was Euler’s formula, which tells us that

$$
e^{i\theta}=\cos\theta+i\sin\theta
$$

for all real numbers $\theta.$

Going back to the general solution, we have

$$
\begin{aligned}
y(x)&=c_1e^{(\alpha+\beta i)x}+c_2e^{(\alpha-\beta i)x}\\[4pt]
&=c_1e^{\alpha x}e^{\beta ix}+c_2e^{\alpha x}e^{-\beta ix}\\[4pt]
&=e^{\alpha x}\left(c_1e^{\beta ix}+c_2e^{-\beta ix}\right).
\end{aligned}
$$

Applying Euler’s formula together with the identities $\cos(-x)=\cos x$ and $\sin(-x)=-\sin x,$ we get

$$
\begin{aligned}
y(x)&=e^{\alpha x}\left[c_1(\cos\beta x+i\sin\beta x)+c_2(\cos(-\beta x)+i\sin(-\beta x))\right]\\[4pt]
&=e^{\alpha x}\left[(c_1+c_2)\cos\beta x+(c_1-c_2)i\sin\beta x\right].
\end{aligned}
$$

Now, if we choose $c_1=c_2=\tfrac12,$ the second term is zero and we get

$$
y(x)=e^{\alpha x}\cos\beta x
$$

as a real-value solution to $ay''+by'+cy=0.$ Similarly, if we choose $c_1=-\tfrac{i}{2}$ and $c_2=\tfrac{i}{2},$ the first term is zero and we get

$$
y(x)=e^{\alpha x}\sin\beta x
$$

as a second, linearly independent, real-value solution to $ay''+by'+cy=0.$

Based on this, we see that if the characteristic equation has complex conjugate roots $\alpha\pm\beta i,$ then the general solution to $ay''+by'+cy=0$ is given by

$$
\begin{aligned}
y(x)&=c_1e^{\alpha x}\cos\beta x+c_2e^{\alpha x}\sin\beta x\\[4pt]
&=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x),
\end{aligned}
$$

where $c_1$ and $c_2$ are constants.

For example, the differential equation $y''-2y'+5y=0$ has the associated characteristic equation $\lambda^2-2\lambda+5=0.$ By the quadratic formula, the roots of the characteristic equation are $1\pm2i.$ Therefore, the general solution to this differential equation is

$$
y(x)=e^x(c_1\cos2x+c_2\sin2x).
$$

## Summary of Results

We can solve second-order, linear, homogeneous differential equations with constant coefficients by finding the roots of the associated characteristic equation. The form of the general solution varies, depending on whether the characteristic equation has distinct, real roots; a single, repeated real root; or complex conjugate roots. The three cases are summarized in the following table.

| Characteristic Equation Roots | General Solution to the Differential Equation |
| :--- | :--- |
| Distinct real roots, $\lambda_1$ and $\lambda_2$ | $y(x)=c_1e^{\lambda_1x}+c_2e^{\lambda_2x}$ |
| A repeated real root, $\lambda$ | $y(x)=c_1e^{\lambda x}+c_2xe^{\lambda x}$ |
| Complex conjugate roots $\alpha\pm\beta i$ | $y(x)=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)$ |

*Summary of Characteristic Equation Cases*

{{< callout type="info" >}}
**Problem-Solving Strategy: Using the Characteristic Equation to Solve Second-Order Differential Equations with Constant Coefficients**

1. Write the differential equation in the form $ay''+by'+cy=0.$
2. Find the corresponding characteristic equation $a\lambda^2+b\lambda+c=0.$
3. Either factor the characteristic equation or use the quadratic formula to find the roots.
4. Determine the form of the general solution based on whether the characteristic equation has distinct, real roots; a single, repeated real root; or complex conjugate roots.
{{< /callout >}}

### Example: Solving Second-Order Equations with Constant Coefficients

Find the general solution to the following differential equations. Give your answers as functions of $x.$

a. $y''+3y'-4y=0$

b. $y''+6y'+13y=0$

c. $y''+2y'+y=0$

d. $y''-5y'=0$

e. $y''-16y=0$

f. $y''+16y=0$

**Solution**

Note that all these equations are already given in standard form (step 1).

a. The characteristic equation is $\lambda^2+3\lambda-4=0$ (step 2). This factors into $(\lambda+4)(\lambda-1)=0,$ so the roots of the characteristic equation are $\lambda_1=-4$ and $\lambda_2=1$ (step 3). Then the general solution to the differential equation is

$$
y(x)=c_1e^{-4x}+c_2e^x\ \text{(step 4)}.
$$

b. The characteristic equation is $\lambda^2+6\lambda+13=0$ (step 2). Applying the quadratic formula, we see this equation has complex conjugate roots $-3\pm2i$ (step 3). Then the general solution to the differential equation is

$$
y(x)=e^{-3x}(c_1\cos2x+c_2\sin2x)\ \text{(step 4)}.
$$

c. The characteristic equation is $\lambda^2+2\lambda+1=0$ (step 2). This factors into $(\lambda+1)^2=0,$ so the characteristic equation has a repeated real root $\lambda=-1$ (step 3). Then the general solution to the differential equation is

$$
y(x)=c_1e^{-x}+c_2xe^{-x}\ \text{(step 4)}.
$$

d. The characteristic equation is $\lambda^2-5\lambda=0$ (step 2). This factors into $\lambda(\lambda-5)=0,$ so the roots of the characteristic equation are $\lambda_1=0$ and $\lambda_2=5$ (step 3). Note that $e^{0x}=e^0=1,$ so our first solution is just a constant. Then the general solution to the differential equation is

$$
y(x)=c_1+c_2e^{5x}\ \text{(step 4)}.
$$

*Source note:* The source leaves out the $=0$ of the characteristic equation in part d.

e. The characteristic equation is $\lambda^2-16=0$ (step 2). This factors into $(\lambda+4)(\lambda-4)=0,$ so the roots of the characteristic equation are $\lambda_1=4$ and $\lambda_2=-4$ (step 3). Then the general solution to the differential equation is

$$
y(x)=c_1e^{4x}+c_2e^{-4x}\ \text{(step 4)}.
$$

f. The characteristic equation is $\lambda^2+16=0$ (step 2). This has complex conjugate roots $\pm4i$ (step 3). Note that $e^{0x}=e^0=1,$ so the exponential term in our solution is just a constant. Then the general solution to the differential equation is

$$
y(x)=c_1\cos4x+c_2\sin4x\ \text{(step 4)}.
$$

*Source note:* The source writes the solutions in parts b, c, and f as functions of $t.$ They are written as functions of $x$ here, as the example asks.

{{< fillin
  question="Find the general solution to the differential equation $y''-2y'+10y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="e^{x}(c_{1}\cos3x+c_{2}\sin3x)"
  answerForm="general-solution"
  answerDisplay="$y(x)=e^x(c_1\cos3x+c_2\sin3x)$"
  hint="Find the roots of the characteristic equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the differential equation $y''+14y'+49y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-7x}+c_{2}xe^{-7x}"
  answerForm="general-solution"
  answerDisplay="$y(x)=c_1e^{-7x}+c_2xe^{-7x}$"
  hint="Find the roots of the characteristic equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Initial-Value Problems and Boundary-Value Problems

So far, we have been finding general solutions to differential equations. However, differential equations are often used to describe physical systems, and the person studying that physical system usually knows something about the state of that system at one or more points in time. For example, if a constant-coefficient differential equation is representing how far a motorcycle shock absorber is compressed, we might know that the rider is sitting still on his motorcycle at the start of a race, time $t=t_0.$ This means the system is at equilibrium, so $y(t_0)=0,$ and the compression of the shock absorber is not changing, so $y'(t_0)=0.$ With these two initial conditions and the general solution to the differential equation, we can find the *specific* solution to the differential equation that satisfies both initial conditions. This process is known as *solving an initial-value problem*. (Recall that we discussed initial-value problems in [Introduction to Differential Equations](/math/calculus-volume-2/04-introduction-to-differential-equations/).) Note that second-order equations have two arbitrary constants in the general solution, and therefore we require two initial conditions to find the solution to the initial-value problem.

Sometimes we know the condition of the system at two different times. For example, we might know $y(t_0)=y_0$ and $y(t_1)=y_1.$ These conditions are called **boundary conditions**, and finding the solution to the differential equation that satisfies the boundary conditions is called solving a **boundary-value problem**.

Mathematicians, scientists, and engineers are interested in understanding the conditions under which an initial-value problem or a boundary-value problem has a unique solution. Although a complete treatment of this topic is beyond the scope of this text, it is useful to know that, within the context of constant-coefficient, second-order equations, initial-value problems are guaranteed to have a unique solution as long as two initial conditions are provided. Boundary-value problems, however, are not as well behaved. Even when two boundary conditions are known, we may encounter boundary-value problems with unique solutions, many solutions, or no solution at all.

### Example: Solving an Initial-Value Problem

Solve the following initial-value problem: $y''+3y'-4y=0,$ $y(0)=1,$ $y'(0)=-9.$

**Solution**

We already solved this differential equation in part a of the example on solving second-order equations with constant coefficients and found the general solution to be

$$
y(x)=c_1e^{-4x}+c_2e^x.
$$

Then

$$
y'(x)=-4c_1e^{-4x}+c_2e^x.
$$

When $x=0,$ we have $y(0)=c_1+c_2$ and $y'(0)=-4c_1+c_2.$ Applying the initial conditions, we have

$$
\begin{aligned}
c_1+c_2&=1\\[4pt]
-4c_1+c_2&=-9.
\end{aligned}
$$

Then $c_1=1-c_2.$ Substituting this expression into the second equation, we see that

$$
\begin{aligned}
-4(1-c_2)+c_2&=-9\\[4pt]
-4+4c_2+c_2&=-9\\[4pt]
5c_2&=-5\\[4pt]
c_2&=-1.
\end{aligned}
$$

So, $c_1=2$ and the solution to the initial-value problem is

$$
y(x)=2e^{-4x}-e^x.
$$

{{< fillin
  question="Solve the initial-value problem $y''-3y'-10y=0,$ $y(0)=0,$ $y'(0)=7.$ Enter the solution as an expression in $x.$"
  answer="-e^{-2x}+e^{5x}"
  answerDisplay="$y(x)=-e^{-2x}+e^{5x}$"
  hint="Use the initial conditions to determine values for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Example: Solving an Initial-Value Problem and Graphing the Solution

Solve the following initial-value problem and graph the solution:

$$
y''+6y'+13y=0,\ y(0)=0,\ y'(0)=2
$$

**Solution**

We already solved this differential equation in part b of the example on solving second-order equations with constant coefficients and found the general solution to be

$$
y(x)=e^{-3x}(c_1\cos2x+c_2\sin2x).
$$

Then

$$
y'(x)=e^{-3x}(-2c_1\sin2x+2c_2\cos2x)-3e^{-3x}(c_1\cos2x+c_2\sin2x).
$$

When $x=0,$ we have $y(0)=c_1$ and $y'(0)=2c_2-3c_1.$ Applying the initial conditions, we obtain

$$
\begin{aligned}
c_1&=0\\[4pt]
-3c_1+2c_2&=2.
\end{aligned}
$$

Therefore, $c_1=0,$ $c_2=1,$ and the solution to the initial-value problem is shown in the following graph.

$$
y=e^{-3x}\sin2x.
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y(x) = e^(−3x) sin 2x for x from about −0.13 to 1.6. The curve climbs steeply from y = −0.4 through the origin, turns at a height of about 0.23 near x = 0.3, and then falls slowly to the x-axis, which it reaches near x = 1.6.","xMin":-0.25,"xMax":1.65,"yMin":-0.5,"yMax":0.9,"xUnit":360,"yUnit":250,"grid":false,"tickLabels":"x","xTickStep":0.2,"yMarks":[{"at":-0.4,"label":"-0.4","italic":false,"side":"right"},{"at":-0.2,"label":"-0.2","italic":false,"side":"right"},{"at":0.2,"label":"0.2","italic":false},{"at":0.4,"label":"0.4","italic":false},{"at":0.6,"label":"0.6","italic":false},{"at":0.8,"label":"0.8","italic":false}],"functions":[{"f":"e^(-3x)*sin(2x)","from":-0.135,"to":1.6,"arrows":false}],"texts":[{"at":[0.12,0.3],"text":"\\mathit{y}(\\mathit{x}) = \\mathit{e}^{−3\\mathit{x}} sin 2\\mathit{x}"}]}
{{< /apfigure >}}

{{< fillin
  question="Solve the following initial-value problem: $y''-2y'+10y=0,$ $y(0)=2,$ $y'(0)=-1.$ Enter the solution as an expression in $x.$"
  answer="e^{x}(2\cos3x-\sin3x)"
  answerDisplay="$y(x)=e^x(2\cos3x-\sin3x)$"
  hint="Use the initial conditions to determine values for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Example: Initial-Value Problem Representing a Spring-Mass System

The following initial-value problem models the position of an object with mass attached to a spring. Spring-mass systems are examined in detail in [Applications](/math/calculus-volume-3/07-second-order-differential-equations/03-applications/). The solution to the differential equation gives the position of the mass with respect to a neutral (equilibrium) position (in meters) at any given time. (Note that for spring-mass systems of this type, it is customary to define the downward direction as positive.)

$$
y''+2y'+y=0,\ y(0)=1,\ y'(0)=0
$$

Solve the initial-value problem and graph the solution. What is the position of the mass at time $t=2$ sec? How fast is the mass moving at time $t=1$ sec? In what direction?

**Solution**

In part c of the example on solving second-order equations with constant coefficients, we found the general solution to this differential equation to be

$$
y(t)=c_1e^{-t}+c_2te^{-t}.
$$

Then

$$
y'(t)=-c_1e^{-t}+c_2(-te^{-t}+e^{-t}).
$$

When $t=0,$ we have $y(0)=c_1$ and $y'(0)=-c_1+c_2.$ Applying the initial conditions, we obtain

$$
\begin{aligned}
c_1&=1\\[4pt]
-c_1+c_2&=0.
\end{aligned}
$$

Thus, $c_1=1,$ $c_2=1,$ and the solution to the initial-value problem is

$$
y(t)=e^{-t}+te^{-t}.
$$

This solution is represented in the following graph. At time $t=2,$ the mass is at position $y(2)=e^{-2}+2e^{-2}=3e^{-2}\approx0.406$ m below equilibrium.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y(t) = e^(−t) + te^(−t) for t from −0.2 to 4. The curve is nearly level at a height of 1 where it crosses the y-axis, then falls ever more gently toward the t-axis and stands at a height of about 0.09 at t = 4.","xMin":-0.3,"xMax":4.1,"yMin":-0.3,"yMax":1.3,"xUnit":156,"yUnit":130,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":0.5,"xBareTicks":[-0.2,0.2,0.6,1,1.4,1.8,2.2,2.6,3,3.4,3.8],"yTickSides":[{"at":1,"side":"ne"}],"xLabel":"t","functions":[{"f":"e^(-t)+t*e^(-t)","var":"t","from":-0.2,"to":4,"arrows":false}],"texts":[{"at":[1.5,0.95],"text":"\\mathit{y}(\\mathit{t}) = \\mathit{e}^{−\\mathit{t}} + \\mathit{te}^{−\\mathit{t}}"}]}
{{< /apfigure >}}

To calculate the velocity at time $t=1,$ we need to find the derivative. We have $y(t)=e^{-t}+te^{-t},$ so

$$
y'(t)=-e^{-t}+e^{-t}-te^{-t}=-te^{-t}.
$$

Then $y'(1)=-e^{-1}\approx-0.3679.$ At time $t=1,$ the mass is moving upward at 0.3679 m/sec.

{{< fillin
  question="Suppose the following initial-value problem models the position (in feet) of a mass in a spring-mass system at any given time: $y''+14y'+49y=0,$ $y(0)=0,$ $y'(0)=1.$ Solve the initial-value problem. Enter the solution as an expression in $t.$"
  answer="te^{-7t}"
  answerDisplay="$y(t)=te^{-7t}$"
  hint="Use the initial conditions to determine values for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Suppose the following initial-value problem models the position (in feet) of a mass in a spring-mass system at any given time: $y''+14y'+49y=0,$ $y(0)=0,$ $y'(0)=1.$ What is the position of the mass at time $t=0.3$ sec? Enter the position in feet. Round to four decimal places."
  answer="0.0367"
  answerForm="decimal"
  hint="Evaluate the solution of the initial-value problem at the given time."
>}}

{{< fillin
  question="Suppose the following initial-value problem models the position (in feet) of a mass in a spring-mass system at any given time: $y''+14y'+49y=0,$ $y(0)=0,$ $y'(0)=1.$ How fast is it moving at time $t=0.1$ sec? Enter the speed in feet per second. Round to four decimal places."
  answer="0.1490"
  answerForm="decimal"
  hint="Differentiate the solution of the initial-value problem with the product rule, and evaluate the derivative at the given time."
>}}

{{< multiplechoice
  question="Suppose the following initial-value problem models the position (in feet) of a mass in a spring-mass system at any given time: $y''+14y'+49y=0,$ $y(0)=0,$ $y'(0)=1.$ In what direction is it moving at time $t=0.1$ sec? Take a positive position to be below the equilibrium position."
  answer="downward"
  hint="Look at the sign of the velocity at the given time."
>}}
downward
upward
{{< /multiplechoice >}}

*Source note:* The sentence in this question on which side of equilibrium a positive position lies is added here. The source states the convention only in the example above.

### Example: Solving a Boundary-Value Problem

In part f of the example on solving second-order equations with constant coefficients, we solved the differential equation $y''+16y=0$ and found the general solution to be $y(t)=c_1\cos4t+c_2\sin4t.$ If possible, solve the boundary-value problem if the boundary conditions are the following:

a. $y(0)=0,$ $y\left(\tfrac{\pi}{4}\right)=0$

b. $y(0)=1,$ $y\left(\tfrac{\pi}{8}\right)=0$

c. $y\left(\tfrac{\pi}{8}\right)=0,$ $y\left(\tfrac{3\pi}{8}\right)=2$

**Solution**

We have

$$
y(t)=c_1\cos4t+c_2\sin4t.
$$

a. Applying the first boundary condition given here, we get $y(0)=c_1=0.$ So the solution is of the form $y(t)=c_2\sin4t.$ When we apply the second boundary condition, though, we get $y\left(\tfrac{\pi}{4}\right)=c_2\sin\left(4\left(\tfrac{\pi}{4}\right)\right)=c_2\sin\pi=0$ for all values of $c_2.$ The boundary conditions are not sufficient to determine a value for $c_2,$ so this boundary-value problem has infinitely many solutions. Thus, $y(t)=c_2\sin4t$ is a solution for any value of $c_2.$

b. Applying the first boundary condition given here, we get $y(0)=c_1=1.$ Applying the second boundary condition gives $y\left(\tfrac{\pi}{8}\right)=c_2=0,$ so $c_2=0.$ In this case, we have a unique solution: $y(t)=\cos4t.$

c. Applying the first boundary condition given here, we get $y\left(\tfrac{\pi}{8}\right)=c_2=0.$ However, applying the second boundary condition gives $y\left(\tfrac{3\pi}{8}\right)=-c_2=2,$ so $c_2=-2.$ We cannot have $c_2=0=-2,$ so this boundary value problem has no solution.

## Key concepts

- Second-order differential equations can be classified as linear or nonlinear, homogeneous or nonhomogeneous.
- To find a general solution for a homogeneous second-order differential equation, we must find two linearly independent solutions. If $y_1(x)$ and $y_2(x)$ are linearly independent solutions to a second-order, linear, homogeneous differential equation, then the general solution is given by $y(x)=c_1y_1(x)+c_2y_2(x).$
- To solve homogeneous second-order differential equations with constant coefficients, find the roots of the characteristic equation. The form of the general solution varies depending on whether the characteristic equation has distinct, real roots; a single, repeated real root; or complex conjugate roots.
- Initial conditions or boundary conditions can then be used to find the specific solution to a differential equation that satisfies those conditions, except when there is no solution or infinitely many solutions.

## Key equations

| | |
| :--- | :--- |
| **Linear second-order differential equation** | $a_2(x)y''+a_1(x)y'+a_0(x)y=r(x)$ |
| **Second-order equation with constant coefficients** | $ay''+by'+cy=0$ |

## Key terms

- **boundary conditions** — the conditions that give the state of a system at different times, such as the position of a spring-mass system at two different times
- **boundary-value problem** — a differential equation with associated boundary conditions
- **characteristic equation** — the equation $a\lambda^2+b\lambda+c=0$ for the differential equation $ay''+by'+cy=0$
- **homogeneous linear equation** — a second-order differential equation that can be written in the form $a_2(x)y''+a_1(x)y'+a_0(x)y=r(x),$ but $r(x)=0$ for every value of $x$
- **nonhomogeneous linear equation** — a second-order differential equation that can be written in the form $a_2(x)y''+a_1(x)y'+a_0(x)y=r(x),$ but $r(x)\ne0$ for some value of $x$
- **linearly dependent** — a set of functions $f_1(x),f_2(x),\ldots,f_n(x)$ for which there are constants $c_1,c_2,\ldots,c_n,$ not all zero, such that $c_1f_1(x)+c_2f_2(x)+\cdots+c_nf_n(x)=0$ for all $x$ in the interval of interest
- **linearly independent** — a set of functions $f_1(x),f_2(x),\ldots,f_n(x)$ for which there are no constants $c_1,c_2,\ldots,c_n,$ not all zero, such that $c_1f_1(x)+c_2f_2(x)+\cdots+c_nf_n(x)=0$ for all $x$ in the interval of interest

  *Source note:* The source leaves the words “not all zero” out of this last entry. Without them no set of functions would qualify, since the constants could all be zero.

## Practice

### Recognize homogeneous and nonhomogeneous linear differential equations

{{< multiplechoice
  question="Classify the following equation as linear or nonlinear. If the equation is linear, determine whether it is homogeneous or nonhomogeneous: $x^3y''+(x-1)y'-8y=0$"
  answer="linear and homogeneous"
  hint="Check for powers or functions of $y$ and its derivatives, and for products of them. If there are none, write the equation in standard form and look at $r(x).$"
>}}
linear and homogeneous
linear and nonhomogeneous
nonlinear
{{< /multiplechoice >}}

{{< multiplechoice
  question="Classify the following equation as linear or nonlinear. If the equation is linear, determine whether it is homogeneous or nonhomogeneous: $xy''+e^yy'=x$"
  answer="nonlinear"
  hint="Check for powers or functions of $y$ and its derivatives, and for products of them. If there are none, write the equation in standard form and look at $r(x).$"
>}}
linear and homogeneous
linear and nonhomogeneous
nonlinear
{{< /multiplechoice >}}

{{< multiplechoice
  question="Classify the following equation as linear or nonlinear. If the equation is linear, determine whether it is homogeneous or nonhomogeneous: $y''+(\sin x)y'-xy=4y$"
  answer="linear and homogeneous"
  hint="Check for powers or functions of $y$ and its derivatives, and for products of them. If there are none, write the equation in standard form and look at $r(x).$"
>}}
linear and homogeneous
linear and nonhomogeneous
nonlinear
{{< /multiplechoice >}}

### Determine the characteristic equation of a homogeneous linear equation

{{< fillin
  question="Find the general solution to the linear differential equation $2y''-3y'-5y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{5x/2}+c_{2}e^{-x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{5x/2}+c_2e^{-x}$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the linear differential equation $36\tfrac{d^2y}{dx^2}+12\tfrac{dy}{dx}+y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-x/6}+c_{2}xe^{-x/6}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{-x/6}+c_2xe^{-x/6}$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the linear differential equation $\tfrac{d^2y}{dx^2}-9\tfrac{dy}{dx}=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}+c_{2}e^{9x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1+c_2e^{9x}$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find a differential equation with a general solution that is $y=c_1e^{x/5}+c_2e^{-4x}.$ Enter a differential equation of the form $ay''+by'+cy=0,$ typing each prime with the apostrophe key."
  answer="5y''+19y'-4y=0"
  answerDisplay="$5y''+19y'-4y=0$"
  hint="Read the roots of the characteristic equation off the exponents, and work back from the roots to the characteristic equation and then to the differential equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Use the roots of the characteristic equation to find the solution to a homogeneous linear equation

{{< multiplechoice
  question="Determine whether the following pair of functions is linearly dependent or linearly independent: $f_1(x)=\sin2x,$ $f_2(x)=\sin x\cos x.$"
  answer="linearly dependent"
  hint="Are the functions constant multiples of one another?"
>}}
linearly independent
linearly dependent
{{< /multiplechoice >}}

{{< fillin
  question="Find the general solution to the linear differential equation $y''+4y'+4y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-2x}+c_{2}xe^{-2x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{-2x}+c_2xe^{-2x}$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the linear differential equation $y''+y'+y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="e^{-x/2}(c_{1}\cos\frac{\sqrt{3}x}{2}+c_{2}\sin\frac{\sqrt{3}x}{2})"
  answerForm="general-solution"
  answerDisplay="$y=e^{-x/2}\left(c_1\cos\tfrac{\sqrt3x}{2}+c_2\sin\tfrac{\sqrt3x}{2}\right)$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the linear differential equation $y''-121y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-11x}+c_{2}e^{11x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{-11x}+c_2e^{11x}$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the linear differential equation $y''+81y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}\cos9x+c_{2}\sin9x"
  answerForm="general-solution"
  answerDisplay="$y=c_1\cos9x+c_2\sin9x$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the linear differential equation $2y''=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}+c_{2}x"
  answerForm="general-solution"
  answerDisplay="$y=c_1+c_2x$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the linear differential equation $3y''-2y'-7y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{((1+\sqrt{22})/3)x}+c_{2}e^{((1-\sqrt{22})/3)x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{((1+\sqrt{22})/3)x}+c_2e^{((1-\sqrt{22})/3)x}$"
  hint="Write the characteristic equation, find its roots, and use the form of the general solution for roots of that kind. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Solve initial-value and boundary-value problems involving linear differential equations

{{< fillin
  question="Solve the initial-value problem $y''+5y'+6y=0,$ $y(0)=0,$ $y'(0)=-2.$ Enter the solution as an expression in $x.$"
  answer="-2e^{-2x}+2e^{-3x}"
  answerDisplay="$y=-2e^{-2x}+2e^{-3x}$"
  hint="Find the general solution first. Then use the two initial conditions to solve for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the initial-value problem $y''+4y=0,$ $y(0)=3,$ $y'(0)=10.$ Enter the solution as an expression in $x.$"
  answer="3\cos(2x)+5\sin(2x)"
  answerDisplay="$y=3\cos(2x)+5\sin(2x)$"
  hint="Find the general solution first. Then use the two initial conditions to solve for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the initial-value problem $y''-y'-30y=0,$ $y(0)=1,$ $y'(0)=-16.$ Enter the solution as an expression in $x.$"
  answer="-e^{6x}+2e^{-5x}"
  answerDisplay="$y=-e^{6x}+2e^{-5x}$"
  hint="Find the general solution first. Then use the two initial conditions to solve for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the initial-value problem $25y''+10y'+y=0,$ $y(0)=2,$ $y'(0)=1.$ Enter the solution as an expression in $x.$"
  answer="2e^{-x/5}+\frac{7}{5}xe^{-x/5}"
  answerDisplay="$y=2e^{-x/5}+\tfrac75xe^{-x/5}$"
  hint="Find the general solution first. Then use the two initial conditions to solve for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the initial-value problem $y''+64y=0,$ $y(0)=3,$ $y'(0)=-24.$ Enter the solution as an expression in $x.$"
  answer="3\cos(8x)-3\sin(8x)"
  answerDisplay="$y=3\cos(8x)-3\sin(8x)$"
  hint="Find the general solution first. Then use the two initial conditions to solve for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

*Source note:* The source’s answer to this exercise does not satisfy the second initial condition. The answer here satisfies both.

{{< fillin
  question="Solve the initial-value problem $y''+5y'+15y=0,$ $y(0)=-2,$ $y'(0)=7.$ Enter the solution as an expression in $x.$"
  answer="e^{(-5/2)x}(-2\cos(\frac{\sqrt{35}}{2}x)+\frac{4\sqrt{35}}{35}\sin(\frac{\sqrt{35}}{2}x))"
  answerDisplay="$y=e^{(-5/2)x}\left(-2\cos\left(\tfrac{\sqrt{35}}{2}x\right)+\tfrac{4\sqrt{35}}{35}\sin\left(\tfrac{\sqrt{35}}{2}x\right)\right)$"
  hint="Find the general solution first. Then use the two initial conditions to solve for $c_1$ and $c_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< multiplechoice
  question="Consider the boundary-value problem $y''+y'-42y=0,$ $y(0)=0,$ $y(1)=2.$ How many solutions does it have?"
  answer="exactly one solution"
  hint="Find the general solution, apply both boundary conditions, and see which values of $c_1$ and $c_2$ satisfy the two together."
>}}
exactly one solution
infinitely many solutions
no solution
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Solve the boundary-value problem $y''+y'-42y=0,$ $y(0)=0,$ $y(1)=2.$ Enter the solution as an expression in $x,$ with exact coefficients."
  answer="\frac{2}{e^{6}-e^{-7}}e^{6x}-\frac{2}{e^{6}-e^{-7}}e^{-7x}"
  answerDisplay="$y=\left(\tfrac{2}{e^6-e^{-7}}\right)e^{6x}-\left(\tfrac{2}{e^6-e^{-7}}\right)e^{-7x}$"
  hint="Use the condition at $x=0$ to write one constant in terms of the other, then use the condition at $x=1.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider the boundary-value problem $y''+10y'+34y=0,$ $y(0)=6,$ $y(\pi)=2.$ How many solutions does it have?"
  answer="no solution"
  hint="Find the general solution, apply both boundary conditions, and see which values of $c_1$ and $c_2$ satisfy the two together."
>}}
exactly one solution
infinitely many solutions
no solution
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the boundary-value problem $y''-4y'+4y=0,$ $y(0)=2,$ $y(1)=-1.$ How many solutions does it have?"
  answer="exactly one solution"
  hint="Find the general solution, apply both boundary conditions, and see which values of $c_1$ and $c_2$ satisfy the two together."
>}}
exactly one solution
infinitely many solutions
no solution
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Solve the boundary-value problem $y''-4y'+4y=0,$ $y(0)=2,$ $y(1)=-1.$ Enter the solution as an expression in $x,$ with exact coefficients."
  answer="2e^{2x}-\frac{2e^{2}+1}{e^{2}}xe^{2x}"
  answerDisplay="$y=2e^{2x}-\tfrac{2e^2+1}{e^2}xe^{2x}$"
  hint="Use the condition at $x=0$ to find one constant, then use the condition at $x=1$ to find the other. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider the boundary-value problem $y''+9y=0,$ $y(0)=4,$ $y\left(\tfrac{\pi}{3}\right)=-4.$ How many solutions does it have?"
  answer="infinitely many solutions"
  hint="Find the general solution, apply both boundary conditions, and see which values of $c_1$ and $c_2$ satisfy the two together."
>}}
exactly one solution
infinitely many solutions
no solution
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Solve the boundary-value problem $y''+9y=0,$ $y(0)=4,$ $y\left(\tfrac{\pi}{3}\right)=-4.$ Enter the solutions as an expression in $x$ with the arbitrary constant $C.$"
  answer="4\cos(3x)+C\sin(3x)"
  answerForm="general-solution"
  answerDisplay="$y=4\cos(3x)+C\sin(3x)$"
  hint="Find the constant that the boundary conditions settle, and write $C$ for the one they leave free. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}
{{< /followup >}}

---

<small>This section is adapted from [Calculus Volume 3, Section 7.1: Second-Order Linear Equations](https://openstax.org/books/calculus-volume-3/pages/7-1-second-order-linear-equations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color; in the graph for the example on a spring-mass system, every other tick on the *t*-axis is numbered and the vertical axis ends a little below 0, and in the graph for the example on solving an initial-value problem and graphing the solution every other tick on the *x*-axis is numbered and two numbers, and in the graph for the spring-mass system one, are moved to the other side of their axis, clear of the curve. The table’s title is set beneath it. In the example on classifying second-order equations, the first term of the standard form in part f is corrected to $8ty'',$ in the proof about two linearly dependent functions, “Assume … are linearly independent” is “Assume … are linearly dependent,” in the example on solving second-order equations with constant coefficients, the missing $=0$ is supplied in part d and the solutions in parts b, c, and f are written as functions of $x,$ not $t,$ and the words “not all zero” are supplied in the key term *linearly independent,* each with a note in place. The source cites the general form of a linear equation where it means the equation with constant coefficients, and cites an example once in the same way; here each of those places names $ay''+by'+cy=0.$ Other cross-references to equations, examples, and the table are reworded to name what they point to. Small slips of punctuation are corrected: a period that broke a sentence is a comma, and missing commas are supplied in three lists of constants. Each checkpoint is an interactive component: those that ask to show that a function is a solution ask for a derivative used in showing it, the one on linear dependence speaks of its one pair of functions in the singular, the graphs that two of them ask for are not asked, and the one on a spring-mass system is asked in four parts, the last of which states which side of equilibrium is positive, with a note in place. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The questions that ask to classify an equation do not ask for the reason, and a misspelling of “homogeneous” in the source’s answers is corrected. Each boundary-value problem asks first how many solutions there are, and then for the solutions where there are any; the free constant in one of them is renamed $C.$ The graphs that two initial-value exercises ask for are not asked, and one answer is corrected, with a note in place. The hints on the practice questions and on three parts of the spring-mass checkpoint, the instructions on how to enter an answer, and the sentences in the hints on typing are added, as is one question written for this page.</small>
