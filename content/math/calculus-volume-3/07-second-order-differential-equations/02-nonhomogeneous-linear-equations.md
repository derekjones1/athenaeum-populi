---
title: Nonhomogeneous Linear Equations
description: >-
  General solutions of nonhomogeneous linear equations, the method of undetermined coefficients, and variation of parameters — adapted from OpenStax Calculus Volume 3, Section 7.2.
source_section: "7.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write the general solution to a nonhomogeneous differential equation.
- Solve a nonhomogeneous differential equation by the method of undetermined coefficients.
- Solve a nonhomogeneous differential equation by the method of variation of parameters.
{{< /callout >}}

In this section, we examine how to solve nonhomogeneous differential equations. The terminology and methods are different from those we used for homogeneous equations, so let’s start by defining some new terms.

## General Solution to a Nonhomogeneous Linear Equation

Consider the nonhomogeneous linear differential equation

$$a_2(x)y''+a_1(x)y'+a_0(x)y=r(x).$$

The associated homogeneous equation

$$a_2(x)y''+a_1(x)y'+a_0(x)y=0$$

is called the **complementary equation**. We will see that solving the complementary equation is an important step in solving a nonhomogeneous differential equation.

{{< callout type="info" >}}
**Definition.** A solution $y_p(x)$ of a differential equation that contains no arbitrary constants is called a **particular solution** to the equation.
{{< /callout >}}

{{< callout type="info" >}}
**General Solution to a Nonhomogeneous Equation**

Let $y_p(x)$ be any particular solution to the nonhomogeneous linear differential equation

$$a_2(x)y''+a_1(x)y'+a_0(x)y=r(x).$$

Also, let $c_1y_1(x)+c_2y_2(x)$ denote the general solution to the complementary equation. Then, the general solution to the nonhomogeneous equation is given by

$$y(x)=c_1y_1(x)+c_2y_2(x)+y_p(x).$$
{{< /callout >}}

**Proof**

To prove $y(x)$ is the general solution, we must first show that it solves the differential equation and, second, that any solution to the differential equation can be written in that form. Substituting $y(x)$ into the differential equation, we have

$$
\begin{aligned}
a_2(x)y''+a_1(x)y'+a_0(x)y&=a_2(x)(c_1y_1+c_2y_2+y_p)''+a_1(x)(c_1y_1+c_2y_2+y_p)'\\[4pt]
&\quad+a_0(x)(c_1y_1+c_2y_2+y_p)\\[4pt]
&=[a_2(x)(c_1y_1+c_2y_2)''+a_1(x)(c_1y_1+c_2y_2)'+a_0(x)(c_1y_1+c_2y_2)]\\[4pt]
&\quad+a_2(x)y_p''+a_1(x)y_p'+a_0(x)y_p\\[4pt]
&=0+r(x)\\[4pt]
&=r(x).
\end{aligned}
$$

So $y(x)$ is a solution.

Now, let $z(x)$ be any solution to $a_2(x)y''+a_1(x)y'+a_0(x)y=r(x).$ Then

$$
\begin{aligned}
a_2(x)(z-y_p)''+a_1(x)(z-y_p)'+a_0(x)(z-y_p)&=(a_2(x)z''+a_1(x)z'+a_0(x)z)\\[4pt]
&\quad-(a_2(x)y_p''+a_1(x)y_p'+a_0(x)y_p)\\[4pt]
&=r(x)-r(x)\\[4pt]
&=0,
\end{aligned}
$$

so $z(x)-y_p(x)$ is a solution to the complementary equation. But, $c_1y_1(x)+c_2y_2(x)$ is the general solution to the complementary equation, so there are constants $c_1$ and $c_2$ such that

$$z(x)-y_p(x)=c_1y_1(x)+c_2y_2(x).$$

Hence, we see that $z(x)=c_1y_1(x)+c_2y_2(x)+y_p(x).$

□

### Example: Verifying the General Solution

Given that $y_p(x)=x$ is a particular solution to the differential equation $y''+y=x,$ write the general solution and check by verifying that the solution satisfies the equation.

**Solution**

The complementary equation is $y''+y=0,$ which has the general solution $c_1\cos x+c_2\sin x.$ So, the general solution to the nonhomogeneous equation is

$$y(x)=c_1\cos x+c_2\sin x+x.$$

To verify that this is a solution, substitute it into the differential equation. We have

$$y'(x)=-c_1\sin x+c_2\cos x+1\quad\text{and}\quad y''(x)=-c_1\cos x-c_2\sin x.$$

Then

$$
\begin{aligned}
y''(x)+y(x)&=-c_1\cos x-c_2\sin x+c_1\cos x+c_2\sin x+x\\[4pt]
&=x.
\end{aligned}
$$

So, $y(x)$ is a solution to $y''+y=x.$

{{< fillin
  question="Given that $y_p(x)=-2$ is a particular solution to $y''-3y'-4y=8,$ write the general solution and verify that the general solution satisfies the equation. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-x}+c_{2}e^{4x}-2"
  answerForm="general-solution"
  answerDisplay="$y(x)=c_1e^{-x}+c_2e^{4x}-2$"
  hint="Find the general solution to the complementary equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

In the preceding section, we learned how to solve homogeneous equations with constant coefficients. Therefore, for nonhomogeneous equations of the form $ay''+by'+cy=r(x),$ we already know how to solve the complementary equation, and the problem boils down to finding a particular solution for the nonhomogeneous equation. We now examine two techniques for this: the method of undetermined coefficients and the method of variation of parameters.

## Undetermined Coefficients

The **method of undetermined coefficients** involves making educated guesses about the form of the particular solution based on the form of $r(x).$ When we take derivatives of polynomials, exponential functions, sines, and cosines, we get polynomials, exponential functions, sines, and cosines. So when $r(x)$ has one of these forms, it is possible that the solution to the nonhomogeneous differential equation might take that same form. Let’s look at some examples to see how this works.

### Example: Undetermined Coefficients When $r(x)$ Is a Polynomial

Find the general solution to $y''+4y'+3y=3x.$

**Solution**

The complementary equation is $y''+4y'+3y=0,$ with general solution $c_1e^{-x}+c_2e^{-3x}.$ Since $r(x)=3x,$ the particular solution might have the form $y_p(x)=Ax+B.$ If this is the case, then we have $y_p'(x)=A$ and $y_p''(x)=0.$ For $y_p$ to be a solution to the differential equation, we must find values for $A$ and $B$ such that

$$
\begin{array}{rcl}
y''+4y'+3y &=& 3x \\[4pt]
0+4(A)+3(Ax+B) &=& 3x \\[4pt]
3Ax+(4A+3B) &=& 3x.
\end{array}
$$

Setting coefficients of like terms equal, we have

$$
\begin{array}{rcl}
3A &=& 3 \\[4pt]
4A+3B &=& 0.
\end{array}
$$

Then, $A=1$ and $B=-\tfrac{4}{3},$ so $y_p(x)=x-\tfrac{4}{3}$ and the general solution is

$$y(x)=c_1e^{-x}+c_2e^{-3x}+x-\tfrac{4}{3}.$$

In the preceding example, notice that even though $r(x)$ did not include a constant term, it was necessary for us to include the constant term in our guess. If we had assumed a solution of the form $y_p=Ax$ (with no constant term), we would not have been able to find a solution. (Verify this!) If the function $r(x)$ is a polynomial, our guess for the particular solution should be a polynomial of the same degree, and it must include all lower-order terms, regardless of whether they are present in $r(x).$

### Example: Undetermined Coefficients When $r(x)$ Is an Exponential

Find the general solution to $y''-y'-2y=2e^{3x}.$

**Solution**

The complementary equation is $y''-y'-2y=0,$ with the general solution $c_1e^{-x}+c_2e^{2x}.$ Since $r(x)=2e^{3x},$ the particular solution might have the form $y_p(x)=Ae^{3x}.$ Then, we have $y_p'(x)=3Ae^{3x}$ and $y_p''(x)=9Ae^{3x}.$ For $y_p$ to be a solution to the differential equation, we must find a value for $A$ such that

$$
\begin{array}{rcl}
y''-y'-2y &=& 2e^{3x} \\[4pt]
9Ae^{3x}-3Ae^{3x}-2Ae^{3x} &=& 2e^{3x} \\[4pt]
4Ae^{3x} &=& 2e^{3x}.
\end{array}
$$

So, $4A=2$ and $A=1/2.$ Then, $y_p(x)=\left(\tfrac{1}{2}\right)e^{3x},$ and the general solution is

$$y(x)=c_1e^{-x}+c_2e^{2x}+\tfrac{1}{2}e^{3x}.$$

{{< fillin
  question="Find the general solution to $y''-4y'+4y=7\sin t-\cos t.$ Enter the general solution as an expression in $t$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{2t}+c_{2}te^{2t}+\sin t+\cos t"
  answerForm="general-solution"
  answerDisplay="$y(t)=c_1e^{2t}+c_2te^{2t}+\sin t+\cos t$"
  hint="Use $y_p(t)=A\sin t+B\cos t$ as a guess for the particular solution. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

In the previous checkpoint, $r(x)$ included both sine and cosine terms. However, even if $r(x)$ included a sine term only or a cosine term only, both terms must be present in the guess. The method of undetermined coefficients also works with products of polynomials, exponentials, sines, and cosines. Some of the key forms of $r(x)$ and the associated guesses for $y_p(x)$ are summarized in the following table.

**Key Forms for the Method of Undetermined Coefficients**

| $r(x)$ | Initial guess for $y_p(x)$ |
| :--- | :--- |
| $k$ (a constant) | $A$ (a constant) |
| $ax+b$ | $Ax+B$ (*Note*: The guess must include both terms even if $b=0.$) |
| $ax^2+bx+c$ | $Ax^2+Bx+C$ (*Note*: The guess must include all three terms even if $b$ or $c$ are zero.) |
| Higher-order polynomials | Polynomial of the same order as $r(x)$ |
| $ae^{\lambda x}$ | $Ae^{\lambda x}$ |
| $a\cos\beta x+b\sin\beta x$ | $A\cos\beta x+B\sin\beta x$ (*Note*: The guess must include both terms even if either $a=0$ or $b=0.$) |
| $ae^{\alpha x}\cos\beta x+be^{\alpha x}\sin\beta x$ | $Ae^{\alpha x}\cos\beta x+Be^{\alpha x}\sin\beta x$ |
| $(ax^2+bx+c)e^{\lambda x}$ | $(Ax^2+Bx+C)e^{\lambda x}$ |
| $(a_2x^2+a_1x+a_0)\cos\beta x$ $+(b_2x^2+b_1x+b_0)\sin\beta x$ | $(A_2x^2+A_1x+A_0)\cos\beta x$ $+(B_2x^2+B_1x+B_0)\sin\beta x$ |
| $(a_2x^2+a_1x+a_0)e^{\alpha x}\cos\beta x$ $+(b_2x^2+b_1x+b_0)e^{\alpha x}\sin\beta x$ | $(A_2x^2+A_1x+A_0)e^{\alpha x}\cos\beta x$ $+(B_2x^2+B_1x+B_0)e^{\alpha x}\sin\beta x$ |

Keep in mind that there is a key pitfall to this method. Consider the differential equation $y''+5y'+6y=3e^{-2x}.$ Based on the form of $r(x),$ we guess a particular solution of the form $y_p(x)=Ae^{-2x}.$ But when we substitute this expression into the differential equation to find a value for $A,$ we run into a problem. We have

$$y_p'(x)=-2Ae^{-2x}$$

and

$$y_p''=4Ae^{-2x},$$

so we want

$$
\begin{array}{rcl}
y''+5y'+6y &=& 3e^{-2x} \\[4pt]
4Ae^{-2x}+5(-2Ae^{-2x})+6Ae^{-2x} &=& 3e^{-2x} \\[4pt]
4Ae^{-2x}-10Ae^{-2x}+6Ae^{-2x} &=& 3e^{-2x} \\[4pt]
0 &=& 3e^{-2x},
\end{array}
$$

which is not possible.

Looking closely, we see that, in this case, the general solution to the complementary equation is $c_1e^{-2x}+c_2e^{-3x}.$ The exponential function in $r(x)$ is actually a solution to the complementary equation, so, as we just saw, all the terms on the left side of the equation cancel out. We can still use the method of undetermined coefficients in this case, but we have to alter our guess by multiplying it by $x.$ Using the new guess, $y_p(x)=Axe^{-2x},$ we have

$$y_p'(x)=A(e^{-2x}-2xe^{-2x})$$

and

$$y_p''(x)=-4Ae^{-2x}+4Axe^{-2x}.$$

Substitution gives

$$
\begin{array}{rcl}
y''+5y'+6y &=& 3e^{-2x} \\[4pt]
(-4Ae^{-2x}+4Axe^{-2x})+5(Ae^{-2x}-2Axe^{-2x})+6Axe^{-2x} &=& 3e^{-2x} \\[4pt]
-4Ae^{-2x}+4Axe^{-2x}+5Ae^{-2x}-10Axe^{-2x}+6Axe^{-2x} &=& 3e^{-2x} \\[4pt]
Ae^{-2x} &=& 3e^{-2x}.
\end{array}
$$

So, $A=3$ and $y_p(x)=3xe^{-2x}.$ This gives us the following general solution

$$y(x)=c_1e^{-2x}+c_2e^{-3x}+3xe^{-2x}.$$

Note that if $xe^{-2x}$ were also a solution to the complementary equation, we would have to multiply by $x$ again, and we would try $y_p(x)=Ax^2e^{-2x}.$

{{< callout type="info" >}}
**Problem-Solving Strategy: Method of Undetermined Coefficients**

1. Solve the complementary equation and write down the general solution.
2. Based on the form of $r(x),$ make an initial guess for $y_p(x).$
3. Check whether any term in the guess for $y_p(x)$ is a solution to the complementary equation. If so, multiply the guess by $x.$ Repeat this step until there are no terms in $y_p(x)$ that solve the complementary equation.
4. Substitute $y_p(x)$ into the differential equation and equate like terms to find values for the unknown coefficients in $y_p(x).$
5. Add the general solution to the complementary equation and the particular solution you just found to obtain the general solution to the nonhomogeneous equation.
{{< /callout >}}

### Example: Solving Nonhomogeneous Equations

Find the general solutions to the following differential equations.

a. $y''-9y=-6\cos3x$

b. $x''+2x'+x=4e^{-t}$

c. $y''-2y'+5y=10x^2-3x-3$

d. $y''-3y'=-12t$

**Solution**

a. The complementary equation is $y''-9y=0,$ which has the general solution $c_1e^{3x}+c_2e^{-3x}$ (step 1). Based on the form of $r(x)=-6\cos3x,$ our initial guess for the particular solution is $y_p(x)=A\cos3x+B\sin3x$ (step 2). None of the terms in $y_p(x)$ solve the complementary equation, so this is a valid guess (step 3).

Now we want to find values for $A$ and $B,$ so substitute $y_p$ into the differential equation. We have

$$y_p'(x)=-3A\sin3x+3B\cos3x\quad\text{and}\quad y_p''(x)=-9A\cos3x-9B\sin3x,$$

so we want to find values of $A$ and $B$ such that

$$
\begin{array}{rcl}
y''-9y &=& -6\cos3x \\[4pt]
-9A\cos3x-9B\sin3x-9(A\cos3x+B\sin3x) &=& -6\cos3x \\[4pt]
-18A\cos3x-18B\sin3x &=& -6\cos3x.
\end{array}
$$

Therefore,

$$
\begin{array}{rcl}
-18A &=& -6 \\[4pt]
-18B &=& 0.
\end{array}
$$

This gives $A=\tfrac{1}{3}$ and $B=0,$ so $y_p(x)=\left(\tfrac{1}{3}\right)\cos3x$ (step 4).

Putting everything together, we have the general solution

$$y(x)=c_1e^{3x}+c_2e^{-3x}+\tfrac{1}{3}\cos3x.$$

b. The complementary equation is $x''+2x'+x=0,$ which has the general solution $c_1e^{-t}+c_2te^{-t}$ (step 1). Based on the form $r(t)=4e^{-t},$ our initial guess for the particular solution is $x_p(t)=Ae^{-t}$ (step 2). However, we see that this guess solves the complementary equation, so we must multiply by $t,$ which gives a new guess: $x_p(t)=Ate^{-t}$ (step 3). Checking this new guess, we see that it, too, solves the complementary equation, so we must multiply by $t$ again, which gives $x_p(t)=At^2e^{-t}$ (step 3 again). Now, checking this guess, we see that $x_p(t)$ does not solve the complementary equation, so this is a valid guess (step 3 yet again).

We now want to find a value for $A,$ so we substitute $x_p$ into the differential equation. We have

$$
\begin{array}{rcl}
x_p(t) &=& At^2e^{-t},\ \text{so} \\[4pt]
x_p'(t) &=& 2Ate^{-t}-At^2e^{-t}
\end{array}
$$

and $x_p''(t)=2Ae^{-t}-2Ate^{-t}-(2Ate^{-t}-At^2e^{-t})=2Ae^{-t}-4Ate^{-t}+At^2e^{-t}.$

Substituting into the differential equation, we want to find a value of $A$ so that

$$
\begin{array}{rcl}
x''+2x'+x &=& 4e^{-t} \\[4pt]
2Ae^{-t}-4Ate^{-t}+At^2e^{-t}+2(2Ate^{-t}-At^2e^{-t})+At^2e^{-t} &=& 4e^{-t} \\[4pt]
2Ae^{-t} &=& 4e^{-t}.
\end{array}
$$

This gives $A=2,$ so $x_p(t)=2t^2e^{-t}$ (step 4). Putting everything together, we have the general solution

$$x(t)=c_1e^{-t}+c_2te^{-t}+2t^2e^{-t}.$$

c. The complementary equation is $y''-2y'+5y=0,$ which has the general solution $c_1e^x\cos2x+c_2e^x\sin2x$ (step 1). Based on the form $r(x)=10x^2-3x-3,$ our initial guess for the particular solution is $y_p(x)=Ax^2+Bx+C$ (step 2). None of the terms in $y_p(x)$ solve the complementary equation, so this is a valid guess (step 3). We now want to find values for $A,$ $B,$ and $C,$ so we substitute $y_p$ into the differential equation. We have $y_p'(x)=2Ax+B$ and $y_p''(x)=2A,$ so we want to find values of $A,$ $B,$ and $C$ such that

$$
\begin{array}{rcl}
y''-2y'+5y &=& 10x^2-3x-3 \\[4pt]
2A-2(2Ax+B)+5(Ax^2+Bx+C) &=& 10x^2-3x-3 \\[4pt]
5Ax^2+(5B-4A)x+(5C-2B+2A) &=& 10x^2-3x-3.
\end{array}
$$

Therefore,

$$
\begin{array}{rcl}
5A &=& 10 \\[4pt]
5B-4A &=& -3 \\[4pt]
5C-2B+2A &=& -3.
\end{array}
$$

This gives $A=2,$ $B=1,$ and $C=-1,$ so $y_p(x)=2x^2+x-1$ (step 4). Putting everything together, we have the general solution

$$y(x)=c_1e^x\cos2x+c_2e^x\sin2x+2x^2+x-1.$$

d. The complementary equation is $y''-3y'=0,$ which has the general solution $c_1e^{3t}+c_2$ (step 1). Based on the form $r(t)=-12t,$ our initial guess for the particular solution is $y_p(t)=At+B$ (step 2). However, we see that the constant term in this guess solves the complementary equation, so we must multiply by $t,$ which gives a new guess: $y_p(t)=At^2+Bt$ (step 3). Checking this new guess, we see that none of the terms in $y_p(t)$ solve the complementary equation, so this is a valid guess (step 3 again). We now want to find values for $A$ and $B,$ so we substitute $y_p$ into the differential equation. We have $y_p'(t)=2At+B$ and $y_p''(t)=2A,$ so we want to find values of $A$ and $B$ such that

$$
\begin{array}{rcl}
y''-3y' &=& -12t \\[4pt]
2A-3(2At+B) &=& -12t \\[4pt]
-6At+(2A-3B) &=& -12t.
\end{array}
$$

Therefore,

$$
\begin{array}{rcl}
-6A &=& -12 \\[4pt]
2A-3B &=& 0.
\end{array}
$$

This gives $A=2$ and $B=4/3,$ so $y_p(t)=2t^2+(4/3)t$ (step 4). Putting everything together, we have the general solution

$$y(t)=c_1e^{3t}+c_2+2t^2+\tfrac{4}{3}t.$$

{{< fillin
  question="Find the general solution to the differential equation $y''-5y'+4y=3e^x.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{4x}+c_{2}e^{x}-xe^{x}"
  answerForm="general-solution"
  answerDisplay="$y(x)=c_1e^{4x}+c_2e^x-xe^x$"
  hint="Use the problem-solving strategy. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the differential equation $y''+y'-6y=52\cos2t.$ Enter the general solution as an expression in $t$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-3t}+c_{2}e^{2t}-5\cos2t+\sin2t"
  answerForm="general-solution"
  answerDisplay="$y(t)=c_1e^{-3t}+c_2e^{2t}-5\cos2t+\sin2t$"
  hint="Use the problem-solving strategy. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Variation of Parameters

Sometimes, $r(x)$ is not a combination of polynomials, exponentials, or sines and cosines. When this is the case, the method of undetermined coefficients does not work, and we have to use another approach to find a particular solution to the differential equation. We use an approach called the **method of variation of parameters**.

To simplify our calculations a little, we are going to divide the differential equation through by $a,$ so we have a leading coefficient of $1.$ Then the differential equation has the form

$$y''+py'+qy=r(x),$$

where $p$ and $q$ are constants.

If the general solution to the complementary equation is given by $c_1y_1(x)+c_2y_2(x),$ we are going to look for a particular solution of the form $y_p(x)=u(x)y_1(x)+v(x)y_2(x).$ In this case, we use the two linearly independent solutions to the complementary equation to form our particular solution. However, we are assuming the coefficients are functions of $x,$ rather than constants. We want to find functions $u(x)$ and $v(x)$ such that $y_p(x)$ satisfies the differential equation. We have

$$
\begin{array}{rcl}
y_p &=& uy_1+vy_2 \\[4pt]
y_p' &=& u'y_1+uy_1'+v'y_2+vy_2' \\[4pt]
y_p'' &=& (u'y_1+v'y_2)'+u'y_1'+uy_1''+v'y_2'+vy_2''.
\end{array}
$$

Substituting into the differential equation, we obtain

$$
\begin{aligned}
y_p''+py_p'+qy_p&=[(u'y_1+v'y_2)'+u'y_1'+uy_1''+v'y_2'+vy_2'']\\[4pt]
&\quad+p[u'y_1+uy_1'+v'y_2+vy_2']+q[uy_1+vy_2]\\[4pt]
&=u[y_1''+py_1'+qy_1]+v[y_2''+py_2'+qy_2]\\[4pt]
&\quad+(u'y_1+v'y_2)'+p(u'y_1+v'y_2)+(u'y_1'+v'y_2').
\end{aligned}
$$

Note that $y_1$ and $y_2$ are solutions to the complementary equation, so the first two terms are zero. Thus, we have

$$(u'y_1+v'y_2)'+p(u'y_1+v'y_2)+(u'y_1'+v'y_2')=r(x).$$

If we simplify this equation by imposing the additional condition $u'y_1+v'y_2=0,$ the first two terms are zero, and this reduces to $u'y_1'+v'y_2'=r(x).$ So, with this additional condition, we have a system of two equations in two unknowns:

$$
\begin{array}{rcl}
u'y_1+v'y_2 &=& 0 \\[4pt]
u'y_1'+v'y_2' &=& r(x).
\end{array}
$$

Solving this system gives us $u'$ and $v',$ which we can integrate to find $u$ and $v.$

Then, $y_p(x)=u(x)y_1(x)+v(x)y_2(x)$ is a particular solution to the differential equation. Solving this system of equations is sometimes challenging, so let’s take this opportunity to review Cramer’s rule, which allows us to solve the system of equations using determinants.

{{< callout type="info" >}}
**Rule: Cramer’s Rule**

The system of equations

$$
\begin{array}{rcl}
a_1z_1+b_1z_2 &=& r_1 \\[4pt]
a_2z_1+b_2z_2 &=& r_2
\end{array}
$$

has a unique solution if and only if the determinant of the coefficients is not zero. In this case, the solution is given by

$$z_1=\tfrac{\begin{vmatrix}r_1&b_1\\r_2&b_2\end{vmatrix}}{\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}}\quad\text{and}\quad z_2=\tfrac{\begin{vmatrix}a_1&r_1\\a_2&r_2\end{vmatrix}}{\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}}.$$
{{< /callout >}}

### Example: Using Cramer’s Rule

Use Cramer’s rule to solve the following system of equations.

$$
\begin{array}{rcl}
x^2z_1+2xz_2 &=& 0 \\[4pt]
z_1-3x^2z_2 &=& 2x
\end{array}
$$

**Solution**

We have

$$
\begin{array}{rcl}
a_1(x) &=& x^2 \\[4pt]
a_2(x) &=& 1 \\[4pt]
b_1(x) &=& 2x \\[4pt]
b_2(x) &=& -3x^2 \\[4pt]
r_1(x) &=& 0 \\[4pt]
r_2(x) &=& 2x.
\end{array}
$$

Then,

$$\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}=\begin{vmatrix}x^2&2x\\1&-3x^2\end{vmatrix}=-3x^4-2x$$

and

$$\begin{vmatrix}r_1&b_1\\r_2&b_2\end{vmatrix}=\begin{vmatrix}0&2x\\2x&-3x^2\end{vmatrix}=0-4x^2=-4x^2.$$

Thus,

$$z_1=\tfrac{\begin{vmatrix}r_1&b_1\\r_2&b_2\end{vmatrix}}{\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}}=\tfrac{-4x^2}{-3x^4-2x}=\tfrac{4x}{3x^3+2}.$$

In addition,

$$\begin{vmatrix}a_1&r_1\\a_2&r_2\end{vmatrix}=\begin{vmatrix}x^2&0\\1&2x\end{vmatrix}=2x^3-0=2x^3.$$

Thus,

$$z_2=\tfrac{\begin{vmatrix}a_1&r_1\\a_2&r_2\end{vmatrix}}{\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}}=\tfrac{2x^3}{-3x^4-2x}=\tfrac{-2x^2}{3x^3+2}.$$

{{< fillin
  question="Use Cramer’s rule to solve the following system of equations. $\begin{array}{rcl}2xz_1-3z_2&=&0\\[4pt]x^2z_1+4xz_2&=&x+1\end{array}$ Enter $z_1$ as an expression in $x.$"
  answer="\frac{3x+3}{11x^{2}}"
  answerDisplay="$z_1=\tfrac{3x+3}{11x^2}$"
  hint="Use the process from the previous example. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Use Cramer’s rule to solve the following system of equations. $\begin{array}{rcl}2xz_1-3z_2&=&0\\[4pt]x^2z_1+4xz_2&=&x+1\end{array}$ Enter $z_2$ as an expression in $x.$"
  answer="\frac{2x+2}{11x}"
  answerDisplay="$z_2=\tfrac{2x+2}{11x}$"
  hint="Use the process from the previous example. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< callout type="info" >}}
**Problem-Solving Strategy: Method of Variation of Parameters**

1. Solve the complementary equation and write down the general solution

   $$c_1y_1(x)+c_2y_2(x).$$

2. Use Cramer’s rule or another suitable technique to find functions $u'(x)$ and $v'(x)$ satisfying

   $$\begin{array}{rcl}u'y_1+v'y_2&=&0\\[4pt]u'y_1'+v'y_2'&=&r(x).\end{array}$$

3. Integrate $u'$ and $v'$ to find $u(x)$ and $v(x).$ Then, $y_p(x)=u(x)y_1(x)+v(x)y_2(x)$ is a particular solution to the equation.

4. Add the general solution to the complementary equation and the particular solution found in step 3 to obtain the general solution to the nonhomogeneous equation.
{{< /callout >}}

### Example: Using the Method of Variation of Parameters

Find the general solution to the following differential equations.

a. $y''-2y'+y=\tfrac{e^t}{t^2}$

b. $y''+y=3\sin^2x$

**Solution**

a. The complementary equation is $y''-2y'+y=0$ with associated general solution $c_1e^t+c_2te^t.$ Therefore, $y_1(t)=e^t$ and $y_2(t)=te^t.$ Calculating the derivatives, we get $y_1'(t)=e^t$ and $y_2'(t)=e^t+te^t$ (step 1). Then, we want to find functions $u'(t)$ and $v'(t)$ so that

$$
\begin{array}{rcl}
u'e^t+v'te^t &=& 0 \\[4pt]
u'e^t+v'(e^t+te^t) &=& \tfrac{e^t}{t^2}.
\end{array}
$$

Applying Cramer’s rule, we have

$$u'=\cfrac{\begin{vmatrix}0&te^t\\\tfrac{e^t}{t^2}&e^t+te^t\end{vmatrix}}{\begin{vmatrix}e^t&te^t\\e^t&e^t+te^t\end{vmatrix}}=\cfrac{0-te^t\left(\tfrac{e^t}{t^2}\right)}{e^t(e^t+te^t)-e^tte^t}=\cfrac{-\tfrac{e^{2t}}{t}}{e^{2t}}=-\tfrac{1}{t}$$

and

$$v'=\cfrac{\begin{vmatrix}e^t&0\\e^t&\tfrac{e^t}{t^2}\end{vmatrix}}{\begin{vmatrix}e^t&te^t\\e^t&e^t+te^t\end{vmatrix}}=\cfrac{e^t\left(\tfrac{e^t}{t^2}\right)}{e^{2t}}=\tfrac{1}{t^2}\quad\text{(step 2).}$$

Integrating, we get

$$
\begin{array}{l}
u=-\int\tfrac{1}{t}\,dt=-\ln|t| \\[4pt]
v=\int\tfrac{1}{t^2}\,dt=-\tfrac{1}{t}\quad\text{(step 3).}
\end{array}
$$

Then we have

$$
\begin{aligned}
y_p&=-e^t\ln|t|-\tfrac{1}{t}te^t\\[4pt]
&=-e^t\ln|t|-e^t\quad\text{(step 3).}
\end{aligned}
$$

The $e^t$ term is a solution to the complementary equation, so we don’t need to carry that term into our general solution explicitly. The general solution is

$$y(t)=c_1e^t+c_2te^t-e^t\ln|t|\quad\text{(step 4).}$$

*Source note:* The source labels the particular solution of part a “step 4” and its general solution “step 5”; the strategy above has four steps, and the labels here follow it.

b. The complementary equation is $y''+y=0$ with associated general solution $c_1\cos x+c_2\sin x.$ So, $y_1(x)=\cos x$ and $y_2(x)=\sin x$ (step 1). Then, we want to find functions $u'(x)$ and $v'(x)$ such that

$$
\begin{array}{rcl}
u'\cos x+v'\sin x &=& 0 \\[4pt]
-u'\sin x+v'\cos x &=& 3\sin^2x.
\end{array}
$$

Applying Cramer’s rule, we have

$$u'=\tfrac{\begin{vmatrix}0&\sin x\\3\sin^2x&\cos x\end{vmatrix}}{\begin{vmatrix}\cos x&\sin x\\-\sin x&\cos x\end{vmatrix}}=\tfrac{0-3\sin^3x}{\cos^2x+\sin^2x}=-3\sin^3x$$

and

$$v'=\tfrac{\begin{vmatrix}\cos x&0\\-\sin x&3\sin^2x\end{vmatrix}}{\begin{vmatrix}\cos x&\sin x\\-\sin x&\cos x\end{vmatrix}}=\tfrac{3\sin^2x\cos x}{1}=3\sin^2x\cos x\quad\text{(step 2).}$$

Integrating first to find $u,$ we get

$$u=\int-3\sin^3x\,dx=-3\left[-\tfrac{1}{3}\sin^2x\cos x+\tfrac{2}{3}\int\sin x\,dx\right]=\sin^2x\cos x+2\cos x.$$

Now, we integrate to find $v.$ Using substitution (with $w=\sin x$), we get

$$v=\int3\sin^2x\cos x\,dx=\int3w^2\,dw=w^3=\sin^3x.$$

Then,

$$
\begin{aligned}
y_p&=(\sin^2x\cos x+2\cos x)\cos x+(\sin^3x)\sin x\\[4pt]
&=\sin^2x\cos^2x+2\cos^2x+\sin^4x\\[4pt]
&=2\cos^2x+\sin^2x(\cos^2x+\sin^2x)\quad\text{(step 3).}\\[4pt]
&=2\cos^2x+\sin^2x\\[4pt]
&=\cos^2x+1
\end{aligned}
$$

The general solution is

$$y(x)=c_1\cos x+c_2\sin x+1+\cos^2x\quad\text{(step 4).}$$

{{< fillin
  question="Find the general solution to the differential equation $y''+y=\sec x.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}\cos x+c_{2}\sin x+\cos x\ln|\cos x|+x\sin x"
  accept="c_{1}\cos x+c_{2}\sin x+\cos x\ln(\cos x)+x\sin x"
  answerForm="general-solution"
  answerDisplay="$y(x)=c_1\cos x+c_2\sin x+\cos x\ln|\cos x|+x\sin x$"
  hint="Follow the problem-solving strategy. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the general solution to the differential equation $x''-2x'+x=\tfrac{e^t}{t}.$ Enter the general solution as an expression in $t$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{t}+c_{2}te^{t}+te^{t}\ln|t|"
  accept="c_{1}e^{t}+c_{2}te^{t}+te^{t}\ln t"
  answerForm="general-solution"
  answerDisplay="$x(t)=c_1e^t+c_2te^t+te^t\ln|t|$"
  hint="Follow the problem-solving strategy. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Key concepts

- To solve a nonhomogeneous linear second-order differential equation, first find the general solution to the complementary equation, then find a particular solution to the nonhomogeneous equation.
- Let $y_p(x)$ be any particular solution to the nonhomogeneous linear differential equation

  $$a_2(x)y''+a_1(x)y'+a_0(x)y=r(x),$$

  and let $c_1y_1(x)+c_2y_2(x)$ denote the general solution to the complementary equation. Then, the general solution to the nonhomogeneous equation is given by

  $$y(x)=c_1y_1(x)+c_2y_2(x)+y_p(x).$$

- When $r(x)$ is a combination of polynomials, exponential functions, sines, and cosines, use the method of undetermined coefficients to find the particular solution. To use this method, assume a solution in the same form as $r(x),$ multiplying by $x$ as necessary until the assumed solution is linearly independent of the general solution to the complementary equation. Then, substitute the assumed solution into the differential equation to find values for the coefficients.
- When $r(x)$ is *not* a combination of polynomials, exponential functions, or sines and cosines, use the method of variation of parameters to find the particular solution. This method involves using Cramer’s rule or another suitable technique to find functions $u'(x)$ and $v'(x)$ satisfying

  $$\begin{array}{rcl}u'y_1+v'y_2&=&0\\[4pt]u'y_1'+v'y_2'&=&r(x).\end{array}$$

  Then, $y_p(x)=u(x)y_1(x)+v(x)y_2(x)$ is a particular solution to the differential equation.

## Key equations

| Name | Equation |
|---|---|
| Complementary equation | $a_2(x)y''+a_1(x)y'+a_0(x)y=0$ |
| General solution to a nonhomogeneous linear differential equation | $y(x)=c_1y_1(x)+c_2y_2(x)+y_p(x)$ |

## Key terms

- **complementary equation** — for the nonhomogeneous linear differential equation $a_2(x)y''+a_1(x)y'+a_0(x)y=r(x),$ the associated homogeneous equation, called the *complementary equation*, is $a_2(x)y''+a_1(x)y'+a_0(x)y=0$
- **method of undetermined coefficients** — a method that involves making a guess about the form of the particular solution, then solving for the coefficients in the guess
- **method of variation of parameters** — a method that involves looking for particular solutions in the form $y_p(x)=u(x)y_1(x)+v(x)y_2(x),$ where $y_1$ and $y_2$ are linearly independent solutions to the complementary equations, and then solving a system of equations to find $u(x)$ and $v(x)$
- **particular solution** — a solution $y_p(x)$ of a differential equation that contains no arbitrary constants

## Practice

### Write the general solution to a nonhomogeneous differential equation

{{< fillin
  question="Find the unique solution satisfying the differential equation $y''-7y'=4xe^{7x}$ and the initial conditions $y(0)=-1,$ $y'(0)=0,$ where $y_p(x)=\tfrac{2}{7}x^2e^{7x}-\tfrac{4}{49}xe^{7x}$ is the particular solution. Enter the solution as an expression in $x.$"
  answer="-\frac{347}{343}+\frac{4}{343}e^{7x}+\frac{2}{7}x^{2}e^{7x}-\frac{4}{49}xe^{7x}"
  answerDisplay="$y=-\tfrac{347}{343}+\tfrac{4}{343}e^{7x}+\tfrac{2}{7}x^2e^{7x}-\tfrac{4}{49}xe^{7x}$"
  hint="Add the particular solution to the general solution of the complementary equation, then use the two initial conditions to find the constants. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find the unique solution satisfying the differential equation $y''-5y'=e^{5x}+8e^{-5x}$ and the initial conditions $y(0)=-2,$ $y'(0)=0,$ where $y_p(x)=\tfrac{1}{5}xe^{5x}+\tfrac{4}{25}e^{-5x}$ is the particular solution. Enter the solution as an expression in $x.$"
  answer="-\frac{57}{25}+\frac{3}{25}e^{5x}+\frac{1}{5}xe^{5x}+\frac{4}{25}e^{-5x}"
  answerDisplay="$y=-\tfrac{57}{25}+\tfrac{3}{25}e^{5x}+\tfrac{1}{5}xe^{5x}+\tfrac{4}{25}e^{-5x}$"
  hint="Write the general solution first. Then set $x=0$ in it and in its derivative to get two equations for the constants. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Solve a nonhomogeneous differential equation by the method of undetermined coefficients

{{< fillin
  question="Solve the equation $3y''+y'-4y=8$ using the method of undetermined coefficients. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-\frac{4x}{3}}+c_{2}e^{x}-2"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{-4x/3}+c_2e^x-2$"
  hint="Solve the complementary equation first. Then decide what kind of function $y_p$ is when $r(x)$ is a constant. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the equation $y''+16y=e^{-2x}$ using the method of undetermined coefficients. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}\cos4x+c_{2}\sin4x+\frac{1}{20}e^{-2x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1\cos4x+c_2\sin4x+\tfrac{1}{20}e^{-2x}$"
  hint="Guess a constant multiple of the exponential in $r(x),$ and substitute it to find the constant. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the equation $y''-4y'+4y=8x^2+4x$ using the method of undetermined coefficients. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{2x}+c_{2}xe^{2x}+2x^{2}+5x+4"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{2x}+c_2xe^{2x}+2x^2+5x+4$"
  hint="Guess a polynomial of the same degree as $r(x)$ with every lower-order term, and equate the coefficients of like terms. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the equation $y''+2y'+y=\sin x+\cos x$ using the method of undetermined coefficients. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-x}+c_{2}xe^{-x}+\frac{1}{2}\sin x-\frac{1}{2}\cos x"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{-x}+c_2xe^{-x}+\tfrac{1}{2}\sin x-\tfrac{1}{2}\cos x$"
  hint="Give the sine and the cosine in your guess separate coefficients, substitute, and equate the coefficients of each. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the equation $y''+y=3\sin2x+x\cos2x$ using the method of undetermined coefficients. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}\cos x+c_{2}\sin x-\frac{1}{3}x\cos2x-\frac{5}{9}\sin2x"
  answerForm="general-solution"
  answerDisplay="$y=c_1\cos x+c_2\sin x-\tfrac{1}{3}x\cos2x-\tfrac{5}{9}\sin2x$"
  hint="In your guess, multiply the cosine and the sine each by its own first-degree polynomial, then equate the coefficients of like terms. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the equation $y''+10y'+25y=xe^{-5x}+4$ using the method of undetermined coefficients. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-5x}+c_{2}xe^{-5x}+\frac{1}{6}x^{3}e^{-5x}+\frac{4}{25}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{-5x}+c_2xe^{-5x}+\tfrac{1}{6}x^3e^{-5x}+\tfrac{4}{25}$"
  hint="Make a separate guess for each term of $r(x),$ and check every term of each guess against the solutions to the complementary equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< multiplechoice
  question="Write the form for the particular solution $y_p(x)$ for the method of undetermined coefficients, for the equation $y''-3y=x^2-4x+11.$ Which form is it?"
  answer="$Ax^2+Bx+C$"
  hint="List the kinds of terms that $r(x)$ and its derivatives hold. Then check whether any of those terms solves the complementary equation."
>}}
$Ax^2$
$Ax^2+Bx$
$Ax^2+Bx+C$
$x(Ax^2+Bx+C)$
{{< /multiplechoice >}}

{{< fillin
  question="The method of undetermined coefficients gives a form for the particular solution $y_p(x)$ of the equation $y''-3y=x^2-4x+11.$ Find a particular solution to the given equation. Enter the particular solution of that form as an expression in $x.$"
  answer="-\frac{1}{3}x^{2}+\frac{4}{3}x-\frac{35}{9}"
  answerDisplay="$y_p(x)=-\tfrac{1}{3}x^2+\tfrac{4}{3}x-\tfrac{35}{9}$"
  hint="Substitute the form into the equation, and equate the coefficients of like terms, starting with the highest power of $x.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< multiplechoice
  question="Write the form for the particular solution $y_p(x)$ for the method of undetermined coefficients, for the equation $2y''-y'+y=(x^2-5x)e^{-x}.$ Which form is it?"
  answer="$(Ax^2+Bx+C)e^{-x}$"
  hint="List the kinds of terms that $r(x)$ and its derivatives hold. Then check whether any of those terms solves the complementary equation."
>}}
$(Ax^2+Bx+C)e^{-x}$
$x(Ax^2+Bx+C)e^{-x}$
$(Ax^2+Bx)e^{-x}$
$Ax^2e^{-x}$
{{< /multiplechoice >}}

{{< fillin
  question="The method of undetermined coefficients gives a form for the particular solution $y_p(x)$ of the equation $2y''-y'+y=(x^2-5x)e^{-x}.$ Find a particular solution to the given equation. Enter the particular solution of that form as an expression in $x.$"
  answer="(\frac{1}{4}x^{2}-\frac{5}{8}x-\frac{33}{32})e^{-x}"
  answerDisplay="$y_p(x)=\left(\tfrac{1}{4}x^2-\tfrac{5}{8}x-\tfrac{33}{32}\right)e^{-x}$"
  hint="Substitute the form into the equation, divide out the exponential, and equate the coefficients of like powers of $x.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< multiplechoice
  question="Write the form for the particular solution $y_p(x)$ for the method of undetermined coefficients, for the equation $y''-y'-2y=x^2e^x\sin x.$ Which form is it?"
  answer="$(Ax^2+Bx+C)e^x\cos x+(Dx^2+Ex+F)e^x\sin x$"
  hint="List the kinds of terms that $r(x)$ and its derivatives hold. Then check whether any of those terms solves the complementary equation."
>}}
$(Ax^2+Bx+C)e^x\sin x$
$(Ax^2+Bx+C)e^x\cos x+(Dx^2+Ex+F)e^x\sin x$
$Ax^2e^x\cos x+Bx^2e^x\sin x$
$(Ax^2+Bx+C)e^x(\cos x+\sin x)$
{{< /multiplechoice >}}

{{< fillin
  question="The method of undetermined coefficients gives a form for the particular solution $y_p(x)$ of the equation $y''-y'-2y=x^2e^x\sin x.$ Find a particular solution to the given equation. Enter the particular solution of that form as an expression in $x.$"
  answer="(-\frac{1}{10}x^{2}-\frac{11}{25}x-\frac{27}{250})e^{x}\cos x+(-\frac{3}{10}x^{2}+\frac{2}{25}x+\frac{39}{250})e^{x}\sin x"
  answerDisplay="$y_p(x)=\left(-\tfrac{1}{10}x^2-\tfrac{11}{25}x-\tfrac{27}{250}\right)e^x\cos x+\left(-\tfrac{3}{10}x^2+\tfrac{2}{25}x+\tfrac{39}{250}\right)e^x\sin x$"
  hint="Substitute the form into the equation and divide out the exponential. Then equate the coefficients of each kind of term, starting with the highest power of $x.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the differential equation $y''+2y'=e^{3x}$ using either the method of undetermined coefficients or the variation of parameters. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}+c_{2}e^{-2x}+\frac{1}{15}e^{3x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1+c_2e^{-2x}+\tfrac{1}{15}e^{3x}$"
  hint="Solve the complementary equation from its characteristic equation, then compare its solutions with $r(x)$ before you choose a guess. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the differential equation $y''+2y'-8y=6e^{2x}$ using either the method of undetermined coefficients or the variation of parameters. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{2x}+c_{2}e^{-4x}+xe^{2x}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{2x}+c_2e^{-4x}+xe^{2x}$"
  hint="Solve the complementary equation from its characteristic equation, then compare its solutions with $r(x)$ before you choose a guess. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Solve a nonhomogeneous differential equation by the method of variation of parameters

{{< fillin
  question="Solve the differential equation $y''-9y=8x$ using the method of variation of parameters. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{3x}+c_{2}e^{-3x}-\frac{8x}{9}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{3x}+c_2e^{-3x}-\tfrac{8x}{9}$"
  hint="Find $u'$ and $v'$ with Cramer’s rule, then integrate each by parts. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Solve the differential equation $y''+4y=3\csc2x,$ $0<x<\pi/2,$ using the method of variation of parameters. Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}\cos2x+c_{2}\sin2x-\frac{3}{2}x\cos2x+\frac{3}{4}\sin2x\ln(\sin2x)"
  answerForm="general-solution"
  answerDisplay="$y=c_1\cos2x+c_2\sin2x-\tfrac{3}{2}x\cos2x+\tfrac{3}{4}\sin2x\ln(\sin2x)$"
  hint="Find $u'$ and $v'$ with Cramer’s rule, and write the cosecant as a reciprocal to simplify them before you integrate. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Two linearly independent solutions, $y_1(x)=x^2$ and $y_2(x)=x^{-1},$ are given that satisfy the homogeneous equation corresponding to $x^2y''-2y=10x^2-1.$ Use the method of variation of parameters to find a particular solution to the given nonhomogeneous equation. Assume $x>0.$ Enter the particular solution that holds no constant multiple of $y_1$ or $y_2,$ as an expression in $x.$"
  answer="\frac{1}{2}+\frac{10}{3}x^{2}\ln x"
  accept="\frac{1}{2}+\frac{10}{3}x^{2}\ln|x|"
  answerDisplay="$y_p=\tfrac{1}{2}+\tfrac{10}{3}x^2\ln x$"
  hint="Divide the equation by $x^2$ first, so that the coefficient of $y''$ is $1.$ After you form $y_p,$ drop any term that is a constant multiple of $y_1$ or $y_2.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 7.2: Nonhomogeneous Linear Equations](https://openstax.org/books/calculus-volume-3/pages/7-2-nonhomogeneous-linear-equations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: Cross-references to a numbered example and a numbered table are reworded to name them by their place. In the first part of the example on variation of parameters, two step labels are corrected to match the strategy, with a note in place. Each checkpoint is an interactive component, its parts and its unknowns asked one at a time; in the checkpoint with a given particular solution, only the general solution is entered, and the verification is left to the reader. The checkpoints whose answers hold a logarithm in absolute value bars also accept it without the bars. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question, and those with initial conditions stand in the first group. The form of a particular solution is asked as a choice among four forms, and the $[\mathrm{T}]$ marker and the computer algebra system are dropped. The method used is not checked. The exercise that gives two solutions of the homogeneous equation says which particular solution to enter, and its logarithm is also accepted with absolute value bars. Instructions on the form of an answer, hints for the practice exercises, and, in the hints, two sentences on typing an answer are added.</small>
