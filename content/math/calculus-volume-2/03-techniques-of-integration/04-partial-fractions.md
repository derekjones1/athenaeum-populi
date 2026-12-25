---
title: Partial Fractions
description: >-
  Integrating a rational function by writing it as a sum of simpler fractions:
  long division, linear, repeated linear, and quadratic factors, and the
  general method — adapted from OpenStax Calculus Volume 2, Section 3.4.
source_section: "3.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Integrate a rational function using the method of partial fractions.
- Recognize simple linear factors in a rational function.
- Recognize repeated linear factors in a rational function.
- Recognize quadratic factors in a rational function.
{{< /callout >}}

We have seen some techniques that allow us to integrate specific rational functions. For example, we know that

$$\int\tfrac{du}{u}=\ln|u|+C\quad\text{and}\quad\int\tfrac{du}{u^2+a^2}=\tfrac{1}{a}\tan^{-1}\left(\tfrac{u}{a}\right)+C.$$

However, we do not yet have a technique that allows us to tackle arbitrary quotients of this type. Thus, it is not immediately obvious how to go about evaluating $\int\tfrac{3x}{x^2-x-2}\,dx.$ However, we know from material previously developed that

$$\int\left(\tfrac{1}{x+1}+\tfrac{2}{x-2}\right)dx=\ln|x+1|+2\ln|x-2|+C.$$

In fact, by getting a common denominator, we see that

$$\tfrac{1}{x+1}+\tfrac{2}{x-2}=\tfrac{3x}{x^2-x-2}.$$

Consequently,

$$\int\tfrac{3x}{x^2-x-2}\,dx=\int\left(\tfrac{1}{x+1}+\tfrac{2}{x-2}\right)dx.$$

In this section, we examine the method of **partial fraction decomposition**, which allows us to decompose rational functions into sums of simpler, more easily integrated rational functions. Using this method, we can rewrite an expression such as $\tfrac{3x}{x^2-x-2}$ as an expression such as $\tfrac{1}{x+1}+\tfrac{2}{x-2}.$

The key to the method of partial fraction decomposition is being able to anticipate the form that the decomposition of a rational function will take. As we shall see, this form is both predictable and highly dependent on the factorization of the denominator of the rational function. It is also extremely important to keep in mind that partial fraction decomposition can be applied to a rational function $\tfrac{P(x)}{Q(x)}$ only if $\deg(P(x))<\deg(Q(x)).$ In the case when $\deg(P(x))\ge\deg(Q(x)),$ we must first perform long division to rewrite the quotient $\tfrac{P(x)}{Q(x)}$ in the form $A(x)+\tfrac{R(x)}{Q(x)},$ where $\deg(R(x))<\deg(Q(x)).$ We then do a partial fraction decomposition on $\tfrac{R(x)}{Q(x)}.$ The following example, although not requiring partial fraction decomposition, illustrates our approach to integrals of rational functions of the form $\int\tfrac{P(x)}{Q(x)}\,dx,$ where $\deg(P(x))\ge\deg(Q(x)).$

## Dividing First

### Example: Integrating $\int\tfrac{P(x)}{Q(x)}\,dx,$ where $\deg(P(x))\ge\deg(Q(x))$

Evaluate $\int\tfrac{x^2+3x+5}{x+1}\,dx.$

**Solution**

Since $\deg\left(x^2+3x+5\right)\ge\deg(x+1),$ we perform long division to obtain

$$\tfrac{x^2+3x+5}{x+1}=x+2+\tfrac{3}{x+1}.$$

Thus,

$$
\begin{aligned}\int\tfrac{x^2+3x+5}{x+1}\,dx&=\int\left(x+2+\tfrac{3}{x+1}\right)dx\\[4pt]&=\tfrac{1}{2}x^2+2x+3\ln|x+1|+C.\end{aligned}
$$

Visit this [website](http://www.openstax.org/l/20_polylongdiv) for a review of long division of polynomials.

{{< fillin
  question="Evaluate $\int\tfrac{x-3}{x+2}\,dx.$"
  answer="x-5\ln|x+2|+C"
  answerForm="plus-constant"
  answerDisplay="$x-5\ln|x+2|+C$"
  hint="The numerator and the denominator have equal degrees, so divide first: use long division to write the integrand as a constant plus a remainder over $x+2.$"
>}}

To integrate $\int\tfrac{P(x)}{Q(x)}\,dx,$ where $\deg(P(x))<\deg(Q(x)),$ we must begin by factoring $Q(x).$

## Nonrepeated Linear Factors

If $Q(x)$ can be factored as $(a_1x+b_1)(a_2x+b_2)\ldots(a_nx+b_n),$ where each linear factor is distinct, then it is possible to find constants $A_1,A_2,\ldots,A_n$ satisfying

$$\tfrac{P(x)}{Q(x)}=\tfrac{A_1}{a_1x+b_1}+\tfrac{A_2}{a_2x+b_2}+\cdots+\tfrac{A_n}{a_nx+b_n}.$$

The proof that such constants exist is beyond the scope of this course.

In this next example, we see how to use partial fractions to integrate a rational function of this type.

### Example: Partial Fractions with Nonrepeated Linear Factors

Evaluate $\int\tfrac{3x+2}{x^3-x^2-2x}\,dx.$

**Solution**

Since $\deg(3x+2)<\deg\left(x^3-x^2-2x\right),$ we begin by factoring the denominator of $\tfrac{3x+2}{x^3-x^2-2x}.$ We can see that $x^3-x^2-2x=x(x-2)(x+1).$ Thus, there are constants $A,$ $B,$ and $C$ satisfying

$$\tfrac{3x+2}{x(x-2)(x+1)}=\tfrac{A}{x}+\tfrac{B}{x-2}+\tfrac{C}{x+1}.$$

We must now find these constants. To do so, we begin by getting a common denominator on the right. Thus,

$$\tfrac{3x+2}{x(x-2)(x+1)}=\tfrac{A(x-2)(x+1)+Bx(x+1)+Cx(x-2)}{x(x-2)(x+1)}.$$

Now, we set the numerators equal to each other, obtaining

$$3x+2=A(x-2)(x+1)+Bx(x+1)+Cx(x-2).$$

There are two different strategies for finding the coefficients $A,$ $B,$ and $C.$ We refer to these as the ***method of equating coefficients*** and the ***method of strategic substitution***.

{{< callout type="info" >}}
**Rule: Method of Equating Coefficients**

Rewrite the equation $3x+2=A(x-2)(x+1)+Bx(x+1)+Cx(x-2)$ in the form

$$3x+2=(A+B+C)x^2+(-A+B-2C)x+(-2A).$$

Equating coefficients produces the system of equations

$$
\begin{aligned}A+B+C&=0\\[4pt]-A+B-2C&=3\\[4pt]-2A&=2.\end{aligned}
$$

To solve this system, we first observe that $-2A=2\Rightarrow A=-1.$ Substituting this value into the first two equations gives us the system

$$
\begin{aligned}B+C&=1\\[4pt]B-2C&=2.\end{aligned}
$$

Multiplying the second equation by $-1$ and adding the resulting equation to the first produces

$$3C=-1,$$

which in turn implies that $C=-\tfrac{1}{3}.$ Substituting this value into the equation $B+C=1$ yields $B=\tfrac{4}{3}.$ Thus, solving these equations yields $A=-1,$ $B=\tfrac{4}{3},$ and $C=-\tfrac{1}{3}.$

It is important to note that the system produced by this method is consistent if and only if we have set up the decomposition correctly. If the system is inconsistent, there is an error in our decomposition.
{{< /callout >}}

*Source note:* the source prints the equation for $C$ alone with both of its signs reversed, which is not what the step described gives; the value of $C$ is the same.

{{< callout type="info" >}}
**Rule: Method of Strategic Substitution**

The method of strategic substitution is based on the assumption that we have set up the decomposition correctly. If the decomposition is set up correctly, then there must be values of $A,$ $B,$ and $C$ that satisfy the equation $3x+2=A(x-2)(x+1)+Bx(x+1)+Cx(x-2)$ for *all* values of $x.$ That is, this equation must be true for any value of $x$ we care to substitute into it. Therefore, by choosing values of $x$ carefully and substituting them into the equation, we may find $A,$ $B,$ and $C$ easily. For example, if we substitute $x=0,$ the equation reduces to $2=A(-2)(1).$ Solving for $A$ yields $A=-1.$ Next, by substituting $x=2,$ the equation reduces to $8=B(2)(3),$ or equivalently $B=4/3.$ Last, we substitute $x=-1$ into the equation and obtain $-1=C(-1)(-3).$ Solving, we have $C=-\tfrac{1}{3}.$

It is important to keep in mind that if we attempt to use this method with a decomposition that has not been set up correctly, we are still able to find values for the constants, but these constants are meaningless. If we do opt to use the method of strategic substitution, then it is a good idea to check the result by recombining the terms algebraically.
{{< /callout >}}

Now that we have the values of $A,$ $B,$ and $C,$ we rewrite the original integral:

$$\int\tfrac{3x+2}{x^3-x^2-2x}\,dx=\int\left(-\tfrac{1}{x}+\tfrac{4}{3}\cdot\tfrac{1}{(x-2)}-\tfrac{1}{3}\cdot\tfrac{1}{(x+1)}\right)dx.$$

Evaluating the integral gives us

$$\int\tfrac{3x+2}{x^3-x^2-2x}\,dx=-\ln|x|+\tfrac{4}{3}\ln|x-2|-\tfrac{1}{3}\ln|x+1|+C.$$

In the next example, we integrate a rational function in which the degree of the numerator is not less than the degree of the denominator.

### Example: Dividing before Applying Partial Fractions

Evaluate $\int\tfrac{x^2+3x+1}{x^2-4}\,dx.$

**Solution**

Since $\text{degree}\left(x^2+3x+1\right)\ge\text{degree}\left(x^2-4\right),$ we must perform long division of polynomials. This results in

$$\tfrac{x^2+3x+1}{x^2-4}=1+\tfrac{3x+5}{x^2-4}.$$

Next, we perform partial fraction decomposition on $\tfrac{3x+5}{x^2-4}=\tfrac{3x+5}{(x+2)(x-2)}.$ We have

$$\tfrac{3x+5}{(x-2)(x+2)}=\tfrac{A}{x-2}+\tfrac{B}{x+2}.$$

Thus,

$$3x+5=A(x+2)+B(x-2).$$

Solving for $A$ and $B$ using either method, we obtain $A=11/4$ and $B=1/4.$

Rewriting the original integral, we have

$$\int\tfrac{x^2+3x+1}{x^2-4}\,dx=\int\left(1+\tfrac{11}{4}\cdot\tfrac{1}{x-2}+\tfrac{1}{4}\cdot\tfrac{1}{x+2}\right)dx.$$

Evaluating the integral produces

$$\int\tfrac{x^2+3x+1}{x^2-4}\,dx=x+\tfrac{11}{4}\ln|x-2|+\tfrac{1}{4}\ln|x+2|+C.$$

As we see in the next example, it may be possible to apply the technique of partial fraction decomposition to a nonrational function. The trick is to convert the nonrational function to a rational function through a substitution.

### Example: Applying Partial Fractions after a Substitution

Evaluate $\int\tfrac{\cos x}{\sin^2x-\sin x}\,dx.$

**Solution**

Let’s begin by letting $u=\sin x.$ Consequently, $du=\cos x\,dx.$ After making these substitutions, we have

$$\int\tfrac{\cos x}{\sin^2x-\sin x}\,dx=\int\tfrac{du}{u^2-u}=\int\tfrac{du}{u(u-1)}.$$

Applying partial fraction decomposition to $\tfrac{1}{u(u-1)}$ gives $\tfrac{1}{u(u-1)}=-\tfrac{1}{u}+\tfrac{1}{u-1}.$

Thus,

$$
\begin{aligned}\int\tfrac{\cos x}{\sin^2x-\sin x}\,dx&=-\ln|u|+\ln|u-1|+C\\[4pt]&=-\ln|\sin x|+\ln|\sin x-1|+C.\end{aligned}
$$

{{< fillin
  question="Evaluate $\int\tfrac{x+1}{(x+3)(x-2)}\,dx.$"
  answer="\frac{2}{5}\ln|x+3|+\frac{3}{5}\ln|x-2|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{2}{5}\ln|x+3|+\tfrac{3}{5}\ln|x-2|+C$"
  hint="$\tfrac{x+1}{(x+3)(x-2)}=\tfrac{A}{x+3}+\tfrac{B}{x-2}$"
>}}

## Repeated Linear Factors

For some applications, we need to integrate rational expressions that have denominators with repeated linear factors—that is, rational functions with at least one factor of the form $(ax+b)^n,$ where $n$ is a positive integer greater than or equal to $2.$ If the denominator contains the repeated linear factor $(ax+b)^n,$ then the decomposition must contain

$$\tfrac{A_1}{ax+b}+\tfrac{A_2}{(ax+b)^2}+\cdots+\tfrac{A_n}{(ax+b)^n}.$$

As we see in our next example, the basic technique used for solving for the coefficients is the same, but it requires more algebra to determine the numerators of the partial fractions.

### Example: Partial Fractions with Repeated Linear Factors

Evaluate $\int\tfrac{x-2}{(2x-1)^2(x-1)}\,dx.$

**Solution**

We have $\text{degree}(x-2)<\text{degree}\left((2x-1)^2(x-1)\right),$ so we can proceed with the decomposition. Since $(2x-1)^2$ is a repeated linear factor, include $\tfrac{A}{2x-1}+\tfrac{B}{(2x-1)^2}$ in the decomposition. Thus,

$$\tfrac{x-2}{(2x-1)^2(x-1)}=\tfrac{A}{2x-1}+\tfrac{B}{(2x-1)^2}+\tfrac{C}{x-1}.$$

After getting a common denominator and equating the numerators, we have

$$x-2=A(2x-1)(x-1)+B(x-1)+C(2x-1)^2.$$

We then use the method of equating coefficients to find the values of $A,$ $B,$ and $C.$

$$x-2=(2A+4C)x^2+(-3A+B-4C)x+(A-B+C).$$

Equating coefficients yields $2A+4C=0,$ $-3A+B-4C=1,$ and $A-B+C=-2.$ Solving this system yields $A=2,$ $B=3,$ and $C=-1.$

Alternatively, we can use the method of strategic substitution. In this case, substituting $x=1$ and $x=1/2$ into the equation $x-2=A(2x-1)(x-1)+B(x-1)+C(2x-1)^2$ easily produces the values $B=3$ and $C=-1.$ At this point, it may seem that we have run out of good choices for $x;$ however, since we already have values for $B$ and $C,$ we can substitute in these values and choose any value for $x$ not previously used. The value $x=0$ is a good option. In this case, we obtain the equation $-2=A(-1)(-1)+3(-1)+(-1)(-1)^2$ or, equivalently, $A=2.$

Now that we have the values for $A,$ $B,$ and $C,$ we rewrite the original integral and evaluate it:

$$
\begin{aligned}\int\tfrac{x-2}{(2x-1)^2(x-1)}\,dx&=\int\left(\tfrac{2}{2x-1}+\tfrac{3}{(2x-1)^2}-\tfrac{1}{x-1}\right)dx\\[4pt]&=\ln|2x-1|-\tfrac{3}{2(2x-1)}-\ln|x-1|+C.\end{aligned}
$$

{{< multiplechoice
  question="Set up the partial fraction decomposition for $\int\tfrac{x+2}{(x+3)^3(x-4)^2}\,dx.$ (Do not solve for the coefficients or complete the integration.)"
  answer="$\tfrac{A}{x+3}+\tfrac{B}{(x+3)^2}+\tfrac{C}{(x+3)^3}+\tfrac{D}{x-4}+\tfrac{E}{(x-4)^2}$"
  hint="Use the problem-solving method of the example above for guidance."
>}}
$\tfrac{A}{(x+3)^3}+\tfrac{B}{(x-4)^2}$
$\tfrac{A}{x+3}+\tfrac{B}{(x+3)^2}+\tfrac{C}{(x+3)^3}+\tfrac{D}{(x-4)^2}$
$\tfrac{A}{x+3}+\tfrac{B}{(x+3)^2}+\tfrac{C}{(x+3)^3}+\tfrac{D}{x-4}+\tfrac{E}{(x-4)^2}$
$\tfrac{A}{(x+3)^3}+\tfrac{B}{x-4}+\tfrac{C}{(x-4)^2}$
{{< /multiplechoice >}}

## The General Method

Now that we are beginning to get the idea of how the technique of partial fraction decomposition works, let’s outline the basic method in the following problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Partial Fraction Decomposition**

To decompose the rational function $P(x)/Q(x),$ use the following steps:

1. Make sure that $\text{degree}(P(x))<\text{degree}(Q(x)).$ If not, perform long division of polynomials.
2. Factor $Q(x)$ into the product of linear and irreducible quadratic factors. An irreducible quadratic is a quadratic that has no real zeros.
3. Assuming that $\deg(P(x))<\deg(Q(x)),$ the factors of $Q(x)$ determine the form of the decomposition of $P(x)/Q(x).$
   1. If $Q(x)$ can be factored as $(a_1x+b_1)(a_2x+b_2)\ldots(a_nx+b_n),$ where each linear factor is distinct, then it is possible to find constants $A_1,A_2,\ldots,A_n$ satisfying

      $$\tfrac{P(x)}{Q(x)}=\tfrac{A_1}{a_1x+b_1}+\tfrac{A_2}{a_2x+b_2}+\cdots+\tfrac{A_n}{a_nx+b_n}.$$

   2. If $Q(x)$ contains the repeated linear factor $(ax+b)^n,$ then the decomposition must contain

      $$\tfrac{A_1}{ax+b}+\tfrac{A_2}{(ax+b)^2}+\cdots+\tfrac{A_n}{(ax+b)^n}.$$

   3. For each irreducible quadratic factor $ax^2+bx+c$ that $Q(x)$ contains, the decomposition must include

      $$\tfrac{Ax+B}{ax^2+bx+c}.$$

   4. For each repeated irreducible quadratic factor $\left(ax^2+bx+c\right)^n,$ the decomposition must include

      $$\tfrac{A_1x+B_1}{ax^2+bx+c}+\tfrac{A_2x+B_2}{\left(ax^2+bx+c\right)^2}+\cdots+\tfrac{A_nx+B_n}{\left(ax^2+bx+c\right)^n}.$$

4. After the appropriate decomposition is determined, solve for the constants.
5. Last, rewrite the integral in its decomposed form and evaluate it using previously developed techniques or integration formulas.
{{< /callout >}}

## Simple Quadratic Factors

Now let’s look at integrating a rational expression in which the denominator contains an irreducible quadratic factor. Recall that the quadratic $ax^2+bx+c$ is irreducible if $ax^2+bx+c=0$ has no real zeros—that is, if $b^2-4ac<0.$

### Example: Rational Expressions with an Irreducible Quadratic Factor

Evaluate $\int\tfrac{2x-3}{x^3+x}\,dx.$

**Solution**

Since $\deg(2x-3)<\deg\left(x^3+x\right),$ factor the denominator and proceed with partial fraction decomposition. Since $x^3+x=x\left(x^2+1\right)$ contains the irreducible quadratic factor $x^2+1,$ include $\tfrac{Ax+B}{x^2+1}$ as part of the decomposition, along with $\tfrac{C}{x}$ for the linear term $x.$ Thus, the decomposition has the form

$$\tfrac{2x-3}{x\left(x^2+1\right)}=\tfrac{Ax+B}{x^2+1}+\tfrac{C}{x}.$$

After getting a common denominator and equating the numerators, we obtain the equation

$$2x-3=(Ax+B)x+C\left(x^2+1\right).$$

Solving for $A,B,$ and $C,$ we get $A=3,$ $B=2,$ and $C=-3.$

Thus,

$$\tfrac{2x-3}{x^3+x}=\tfrac{3x+2}{x^2+1}-\tfrac{3}{x}.$$

Substituting back into the integral, we obtain

$$
\begin{aligned}\int\tfrac{2x-3}{x^3+x}\,dx&=\int\left(\tfrac{3x+2}{x^2+1}-\tfrac{3}{x}\right)dx\\[4pt]&=3\int\tfrac{x}{x^2+1}\,dx+2\int\tfrac{1}{x^2+1}\,dx-3\int\tfrac{1}{x}\,dx&&\text{Split up the integral.}\\[4pt]&=\tfrac{3}{2}\ln\left|x^2+1\right|+2\tan^{-1}x-3\ln|x|+C.&&\text{Evaluate each integral.}\end{aligned}
$$

*Note*: We may rewrite $\ln\left|x^2+1\right|=\ln\left(x^2+1\right),$ if we wish to do so, since $x^2+1>0.$

### Example: Partial Fractions with an Irreducible Quadratic Factor

Evaluate $\int\tfrac{dx}{x^3-8}.$

**Solution**

We can start by factoring $x^3-8=(x-2)\left(x^2+2x+4\right).$ We see that the quadratic factor $x^2+2x+4$ is irreducible since $2^2-4(1)(4)=-12<0.$ Using the decomposition described in the problem-solving strategy, we get

$$\tfrac{1}{(x-2)\left(x^2+2x+4\right)}=\tfrac{A}{x-2}+\tfrac{Bx+C}{x^2+2x+4}.$$

After obtaining a common denominator and equating the numerators, this becomes

$$1=A\left(x^2+2x+4\right)+(Bx+C)(x-2).$$

Applying either method, we get $A=\tfrac{1}{12},$ $B=-\tfrac{1}{12},$ and $C=-\tfrac{1}{3}.$

Rewriting $\int\tfrac{dx}{x^3-8},$ we have

$$\int\tfrac{dx}{x^3-8}=\tfrac{1}{12}\int\tfrac{1}{x-2}\,dx-\tfrac{1}{12}\int\tfrac{x+4}{x^2+2x+4}\,dx.$$

We can see that $\int\tfrac{1}{x-2}\,dx=\ln|x-2|+C,$ but $\int\tfrac{x+4}{x^2+2x+4}\,dx$ requires a bit more effort. Let’s begin by completing the square on $x^2+2x+4$ to obtain

$$x^2+2x+4=(x+1)^2+3.$$

By letting $u=x+1$ and consequently $du=dx,$ we see that

$$
\begin{aligned}&\int\tfrac{x+4}{x^2+2x+4}\,dx\\[4pt]&\quad=\int\tfrac{x+4}{(x+1)^2+3}\,dx&&\text{Complete the square on}\\&&&\text{the denominator.}\\[4pt]&\quad=\int\tfrac{u+3}{u^2+3}\,du&&\text{Substitute }u=x+1,\\&&&x=u-1,\text{ and }du=dx.\\[4pt]&\quad=\int\tfrac{u}{u^2+3}\,du+\int\tfrac{3}{u^2+3}\,du&&\text{Split the numerator apart.}\\[4pt]&\quad=\tfrac{1}{2}\ln\left|u^2+3\right|+\tfrac{3}{\sqrt{3}}\tan^{-1}\tfrac{u}{\sqrt{3}}+C&&\text{Evaluate each integral.}\\[4pt]&\quad=\tfrac{1}{2}\ln\left|x^2+2x+4\right|+\sqrt{3}\tan^{-1}\left(\tfrac{x+1}{\sqrt{3}}\right)+C.&&\text{Rewrite in terms of }x\\&&&\text{and simplify.}\end{aligned}
$$

Substituting back into the original integral and simplifying gives

$$\int\tfrac{dx}{x^3-8}=\tfrac{1}{12}\ln|x-2|-\tfrac{1}{24}\ln\left|x^2+2x+4\right|-\tfrac{\sqrt{3}}{12}\tan^{-1}\left(\tfrac{x+1}{\sqrt{3}}\right)+C.$$

Here again, we can drop the absolute value if we wish to do so, since $x^2+2x+4>0$ for all $x.$

### Example: Finding a Volume

Find the volume of the solid of revolution obtained by revolving the region enclosed by the graph of $f(x)=\tfrac{x^2}{\left(x^2+1\right)^2}$ and the *x*-axis over the interval $[0,1]$ about the *y*-axis.

**Solution**

Let’s begin by sketching the region to be revolved (see the following figure). From the sketch, we see that the shell method is a good choice for solving this problem.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x² over the square of x² + 1, for x from −1 to 2. The curve falls from a height of 0.25 at x = −1 to the origin, rises to a height of 0.25 at x = 1, and then falls slowly to a height of 0.16 at x = 2. The region under the curve and above the x-axis from x = 0 to x = 1 is shaded, and a vertical segment closes it at x = 1.","xMin":-1,"xMax":2,"yMin":-0.1,"yMax":0.5,"xUnit":120,"yUnit":400,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.25,"xGridStep":0.5,"yGridStep":0.25,"rationals":[{"num":[0,0,1],"den":[1,0,2,0,1],"from":-1,"to":2,"arrows":false}],"areas":[{"top":{"rational":{"num":[0,0,1],"den":[1,0,2,0,1]}},"from":0,"to":1}],"segments":[{"from":[1,0],"to":[1,0.25]}]}
{{< /apfigure >}}

*We can use the shell method to find the volume of revolution obtained by revolving the region shown about the $y$-axis.*

The volume is given by

$$V=2\pi\int_0^1x\cdot\tfrac{x^2}{\left(x^2+1\right)^2}\,dx=2\pi\int_0^1\tfrac{x^3}{\left(x^2+1\right)^2}\,dx.$$

Since $\deg\left(\left(x^2+1\right)^2\right)=4>3=\deg\left(x^3\right),$ we can proceed with partial fraction decomposition. Note that $\left(x^2+1\right)^2$ is a repeated irreducible quadratic. Using the decomposition described in the problem-solving strategy, we get

$$\tfrac{x^3}{\left(x^2+1\right)^2}=\tfrac{Ax+B}{x^2+1}+\tfrac{Cx+D}{\left(x^2+1\right)^2}.$$

Finding a common denominator and equating the numerators gives

$$x^3=(Ax+B)\left(x^2+1\right)+Cx+D.$$

Solving, we obtain $A=1,$ $B=0,$ $C=-1,$ and $D=0.$ Substituting back into the integral, we have

$$
\begin{aligned}V&=2\pi\int_0^1\tfrac{x^3}{\left(x^2+1\right)^2}\,dx\\[4pt]&=2\pi\int_0^1\left(\tfrac{x}{x^2+1}-\tfrac{x}{\left(x^2+1\right)^2}\right)dx\\[4pt]&=2\pi\left.\left(\tfrac{1}{2}\ln\left(x^2+1\right)+\tfrac{1}{2}\cdot\tfrac{1}{x^2+1}\right)\right|_0^1\\[4pt]&=\pi\left(\ln2-\tfrac{1}{2}\right).\end{aligned}
$$

{{< multiplechoice
  question="Set up the partial fraction decomposition for $\int\tfrac{x^2+3x+1}{(x+2)(x-3)^2\left(x^2+4\right)^2}\,dx.$"
  answer="$\tfrac{A}{x+2}+\tfrac{B}{x-3}+\tfrac{C}{(x-3)^2}+\tfrac{Dx+E}{x^2+4}+\tfrac{Fx+G}{\left(x^2+4\right)^2}$"
  hint="Use the problem-solving strategy."
>}}
$\tfrac{A}{x+2}+\tfrac{B}{x-3}+\tfrac{C}{(x-3)^2}+\tfrac{D}{x^2+4}+\tfrac{E}{\left(x^2+4\right)^2}$
$\tfrac{A}{x+2}+\tfrac{B}{x-3}+\tfrac{C}{(x-3)^2}+\tfrac{Dx+E}{x^2+4}+\tfrac{Fx+G}{\left(x^2+4\right)^2}$
$\tfrac{A}{x+2}+\tfrac{B}{(x-3)^2}+\tfrac{C}{\left(x^2+4\right)^2}$
$\tfrac{A}{x+2}+\tfrac{B}{(x-3)^2}+\tfrac{Cx+D}{\left(x^2+4\right)^2}$
{{< /multiplechoice >}}

## Key concepts

- Partial fraction decomposition is a technique used to break down a rational function into a sum of simple rational functions that can be integrated using previously learned techniques.
- When applying partial fraction decomposition, we must make sure that the degree of the numerator is less than the degree of the denominator. If not, we need to perform long division before attempting partial fraction decomposition.
- The form the decomposition takes depends on the type of factors in the denominator. The types of factors include nonrepeated linear factors, repeated linear factors, nonrepeated irreducible quadratic factors, and repeated irreducible quadratic factors.

## Key terms

- **partial fraction decomposition** — a technique used to break down a rational function into the sum of simple rational functions

## Practice

### Integrate a rational function using the method of partial fractions

{{< fillin
  question="Express the rational function as a sum or difference of simpler rational expressions. $\tfrac{2x^4}{x^2-2x}.$ Enter the partial fraction decomposition."
  answer="2x^{2}+4x+8+\frac{16}{x-2}"
  answerForm="expanded no-like-terms"
  answerDisplay="$2x^2+4x+8+\tfrac{16}{x-2}$"
  hint="Compare the degrees of the numerator and the denominator first, and cancel any factor they share."
>}}

{{< fillin
  question="Use substitution to convert the integral to an integral of a rational function. Then use partial fractions to evaluate the integral. $\int\tfrac{e^x}{e^{2x}-e^x}\,dx$"
  answer="-x+\ln|1-e^{x}|+C"
  answerForm="plus-constant"
  answerDisplay="$-x+\ln\left|1-e^x\right|+C$"
  hint="Let $u=e^x$ and factor the denominator that results."
>}}

{{< fillin
  question="Use substitution to convert the integral to an integral of a rational function. Then use partial fractions to evaluate the integral. $\int\tfrac{\sin x}{\cos^2x+\cos x-6}\,dx$"
  answer="\frac{1}{5}\ln\left|\frac{\cos x+3}{\cos x-2}\right|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{5}\ln\left|\tfrac{\cos x+3}{\cos x-2}\right|+C$"
  hint="Let $u=\cos x,$ keep track of the sign in $du,$ and factor the quadratic in $u.$"
>}}

{{< fillin
  question="Use substitution to convert the integral to an integral of a rational function. Then use partial fractions to evaluate the integral. $\int\tfrac{dt}{\left(e^t-e^{-t}\right)^2}$"
  answer="\frac{1}{2-2e^{2t}}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2-2e^{2t}}+C$"
  hint="Multiply the numerator and the denominator by $e^{2t}$ before choosing the substitution."
>}}

{{< fillin
  question="Use substitution to convert the integral to an integral of a rational function. Then use partial fractions to evaluate the integral. $\int\tfrac{dx}{1+\sqrt{x+1}}$"
  answer="2\sqrt{1+x}-2\ln|1+\sqrt{1+x}|+C"
  answerForm="plus-constant"
  answerDisplay="$2\sqrt{1+x}-2\ln\left|1+\sqrt{1+x}\right|+C$"
  hint="Let $u$ be the radical, solve for $x$ to find $dx$ in terms of $u,$ and divide."
>}}

{{< fillin
  question="Use substitution to convert the integral to an integral of a rational function. Then use partial fractions to evaluate the integral. $\int\tfrac{1}{1+e^x}\,dx$"
  answer="x-\ln(1+e^{x})+C"
  answerForm="plus-constant"
  answerDisplay="$x-\ln\left(1+e^x\right)+C$"
  hint="Let $u=e^x,$ so that $dx=\tfrac{du}{u}.$"
>}}

{{< fillin
  question="Use a trigonometric substitution to evaluate the integral. $\int_1^2\tfrac{1}{x^2\sqrt{4-x^2}}\,dx.$ Enter the exact value."
  answer="\frac{\sqrt{3}}{4}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{\sqrt{3}}{4}$"
  hint="Choose the trigonometric substitution that removes the radical, and account for the limits of integration."
>}}

*Source note:* the source sets this integral among those to convert to rational functions and evaluate by partial fractions; the substitution it needs gives a trigonometric integral, so its instruction here names that substitution.

{{< fillin
  question="Use the given substitution to convert the integral to an integral of a rational function, then evaluate. $\int\tfrac{1}{\sqrt{x}+\sqrt[3]{x}}\,dx;$ $x=u^6$"
  answer="6x^{\frac{1}{6}}-3x^{\frac{1}{3}}+2\sqrt{x}-6\ln(1+x^{\frac{1}{6}})+C"
  answerForm="plus-constant"
  answerDisplay="$6x^{1/6}-3x^{1/3}+2\sqrt{x}-6\ln\left(1+x^{1/6}\right)+C$"
  hint="Write each root as a power of $u,$ cancel the common factor, and use long division."
>}}

{{< fillin
  question="Use the substitutions $\tan\left(\tfrac{x}{2}\right)=t,$ $dx=\tfrac{2}{1+t^2}\,dt,$ $\sin x=\tfrac{2t}{1+t^2},$ and $\cos x=\tfrac{1-t^2}{1+t^2}.$ Find the area under the curve $y=\tfrac{1}{1+\sin x}$ between $x=0$ and $x=\pi.$ (Assume the dimensions are in inches.) Enter the area in square inches."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Simplify the integrand in $t$ and factor its denominator. Then write the antiderivative in terms of $\sin\left(\tfrac{x}{2}\right)$ and $\cos\left(\tfrac{x}{2}\right)$ before evaluating, because $\tan\left(\tfrac{x}{2}\right)$ is undefined at $x=\pi.$"
>}}

{{< fillin
  question="Evaluate $\int\tfrac{\sqrt[3]{x-8}}{x}\,dx.$"
  answer="3(-8+x)^{\frac{1}{3}}-2\sqrt{3}\arctan\left(\frac{-1+(-8+x)^{\frac{1}{3}}}{\sqrt{3}}\right)-2\ln|2+(-8+x)^{\frac{1}{3}}|+\ln(4-2(-8+x)^{\frac{1}{3}}+(-8+x)^{\frac{2}{3}})+C"
  accept="3(-8+x)^{\frac{1}{3}}-2\sqrt{3}\arctan\left(\frac{-1+(-8+x)^{\frac{1}{3}}}{\sqrt{3}}\right)-2\ln(2+(-8+x)^{\frac{1}{3}})+\ln(4-2(-8+x)^{\frac{1}{3}}+(-8+x)^{\frac{2}{3}})+C"
  answerForm="plus-constant"
  answerDisplay="$3(-8+x)^{1/3}-2\sqrt{3}\arctan\left(\tfrac{-1+(-8+x)^{1/3}}{\sqrt{3}}\right)-2\ln\left|2+(-8+x)^{1/3}\right|+\ln\left(4-2(-8+x)^{1/3}+(-8+x)^{2/3}\right)+C$"
  hint="Let $u=\sqrt[3]{x-8},$ so that $x=u^3+8.$ Divide first, then factor the sum of cubes."
>}}

*Source note:* the source prints both logarithms in this answer without absolute value bars, and one of them needs bars where $x<0;$ the key here has them, and the source’s form is also accepted.

### Recognize simple linear factors in a rational function

{{< fillin
  question="Express the rational function as a sum or difference of simpler rational expressions. $\tfrac{x^2+1}{x(x+1)(x+2)}.$ Enter the partial fraction decomposition."
  answer="-\frac{2}{x+1}+\frac{5}{2(x+2)}+\frac{1}{2x}"
  answerForm="expanded no-like-terms"
  answerDisplay="$-\tfrac{2}{x+1}+\tfrac{5}{2(x+2)}+\tfrac{1}{2x}$"
  hint="Write one fraction with a constant numerator for each factor of the denominator, then substitute the value of $x$ that makes each factor zero."
>}}

{{< fillin
  question="Express the rational function as a sum or difference of simpler rational expressions. $\tfrac{1}{x(x-1)(x-2)(x-3)}.$ Enter the partial fraction decomposition."
  answer="-\frac{1}{2(x-2)}+\frac{1}{2(x-1)}-\frac{1}{6x}+\frac{1}{6(x-3)}"
  answerForm="expanded no-like-terms"
  answerDisplay="$-\tfrac{1}{2(x-2)}+\tfrac{1}{2(x-1)}-\tfrac{1}{6x}+\tfrac{1}{6(x-3)}$"
  hint="Strategic substitution finds each constant on its own."
>}}

{{< fillin
  question="Use the method of partial fractions to evaluate the integral. $\int\tfrac{3x}{x^2+2x-8}\,dx$"
  answer="\ln|x-2|+2\ln|x+4|+C"
  answerForm="plus-constant"
  answerDisplay="$\ln|x-2|+2\ln|x+4|+C$"
  hint="Factor the denominator and set up one fraction for each factor."
>}}

{{< fillin
  question="Use the method of partial fractions to evaluate the integral. $\int\tfrac{x}{x^2-4}\,dx$"
  answer="\frac{1}{2}\ln|4-x^{2}|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\ln\left|4-x^2\right|+C$"
  hint="The denominator is a difference of squares."
>}}

{{< fillin
  question="Use the method of partial fractions to evaluate the integral. $\int\tfrac{2-x}{x^2+x}\,dx$"
  answer="2\ln|x|-3\ln|1+x|+C"
  answerForm="plus-constant"
  answerDisplay="$2\ln|x|-3\ln|1+x|+C$"
  hint="Take out the common factor in the denominator, and watch the signs when you solve for the constants."
>}}

{{< fillin
  question="Solve the initial-value problem for $x$ as a function of $t.$ $\left(t^2-7t+12\right)\tfrac{dx}{dt}=1,$ $t>4,$ $x(5)=0.$ Enter the answer in terms of $t.$"
  answer="-\ln|t-3|+\ln|t-4|+\ln2"
  accept="-\ln(t-3)+\ln(t-4)+\ln2"
  answerDisplay="$x=-\ln|t-3|+\ln|t-4|+\ln2$"
  hint="Solve for $\tfrac{dx}{dt},$ integrate with respect to $t,$ and use the initial condition to find the constant."
>}}

{{< fillin
  question="Find the volume of the solid generated when the region bounded by $y=1/\sqrt{x(3-x)},$ $y=0,$ $x=1,$ and $x=2$ is revolved about the $x$-axis. Enter the exact value."
  answer="\frac{1}{3}\pi\ln4"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{3}\pi\ln4$"
  hint="The disk method squares the function; decompose the result."
>}}

{{< fillin
  question="Find the volume generated by revolving the area bounded by $y=\tfrac{1}{x^3+7x^2+6x},$ $x=1,$ $x=7,$ and $y=0$ about the $y$-axis. Enter the exact value."
  answer="\frac{2}{5}\pi\ln\frac{28}{13}"
  answerForm="exact"
  answerDisplay="$\tfrac{2}{5}\pi\ln\tfrac{28}{13}$"
  hint="Set up the volume by shells and simplify the integrand before decomposing it."
>}}

### Recognize repeated linear factors in a rational function

{{< fillin
  question="Express the rational function as a sum or difference of simpler rational expressions. $\tfrac{3x+1}{x^2}.$ Enter the partial fraction decomposition."
  answer="\frac{1}{x^{2}}+\frac{3}{x}"
  answerForm="expanded no-like-terms"
  answerDisplay="$\tfrac{1}{x^2}+\tfrac{3}{x}$"
  hint="The denominator is a power of a single linear factor."
>}}

{{< fillin
  question="Express the rational function as a sum or difference of simpler rational expressions. $\tfrac{1}{x^2(x-1)}.$ Enter the partial fraction decomposition."
  answer="-\frac{1}{x^{2}}-\frac{1}{x}+\frac{1}{x-1}"
  answerForm="expanded no-like-terms"
  answerDisplay="$-\tfrac{1}{x^2}-\tfrac{1}{x}+\tfrac{1}{x-1}$"
  hint="Decide how many fractions the repeated factor needs. After substituting the zeros of the factors, use any other value of $x$ for the constant that is left."
>}}

{{< fillin
  question="Use the method of partial fractions to evaluate the integral. $\int\tfrac{dx}{x^3-2x^2-4x+8}$"
  answer="\frac{1}{16}\left(-\frac{4}{-2+x}-\ln|-2+x|+\ln|2+x|\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{16}\left(-\tfrac{4}{-2+x}-\ln\lvert -2+x\rvert+\ln|2+x|\right)+C$"
  hint="Factor the denominator by grouping, and look for a factor that repeats."
>}}

{{< fillin
  question="Evaluate the integral. $\int\tfrac{x^3+6x^2+3x+6}{x^3+2x^2}\,dx$"
  answer="-\frac{3}{x}+4\ln|x+2|+x+C"
  answerForm="plus-constant"
  answerDisplay="$-\tfrac{3}{x}+4\ln|x+2|+x+C$"
  hint="Compare the degrees before you decompose."
>}}

*Source note:* the source lists this integral among those with irreducible quadratic factors; its denominator has none.

### Recognize quadratic factors in a rational function

{{< fillin
  question="Express the rational function as a sum or difference of simpler rational expressions. $\tfrac{3x^2}{x^3-1}=\tfrac{3x^2}{(x-1)\left(x^2+x+1\right)}.$ Enter the partial fraction decomposition."
  answer="\frac{1}{x-1}+\frac{2x+1}{x^{2}+x+1}"
  answerForm="expanded no-like-terms"
  answerDisplay="$\tfrac{1}{x-1}+\tfrac{2x+1}{x^2+x+1}$"
  hint="The fraction over the irreducible quadratic needs a numerator with two unknown constants."
>}}

{{< fillin
  question="Express the rational function as a sum or difference of simpler rational expressions. $\tfrac{3x^4+x^3+20x^2+3x+31}{(x+1)\left(x^2+4\right)^2}.$ Enter the partial fraction decomposition."
  answer="\frac{2}{x+1}+\frac{x}{x^{2}+4}-\frac{1}{(x^{2}+4)^{2}}"
  answerForm="expanded no-like-terms"
  answerDisplay="$\tfrac{2}{x+1}+\tfrac{x}{x^2+4}-\tfrac{1}{\left(x^2+4\right)^2}$"
  hint="Include a fraction for each power of the repeated quadratic factor. Find the constant over the linear factor first, then equate coefficients."
>}}

{{< fillin
  question="Use the method of partial fractions to evaluate the integral. $\int\tfrac{2x^2+4x+22}{x^2+2x+10}\,dx$"
  answer="2\left(x+\frac{1}{3}\arctan\left(\frac{1+x}{3}\right)\right)+C"
  answerForm="plus-constant"
  answerDisplay="$2\left(x+\tfrac{1}{3}\arctan\left(\tfrac{1+x}{3}\right)\right)+C$"
  hint="Use long division first, then complete the square in the denominator of what is left."
>}}

{{< fillin
  question="Evaluate the following integral, which has an irreducible quadratic factor. $\int\tfrac{2}{(x-4)\left(x^2+2x+6\right)}\,dx$"
  answer="\frac{1}{30}\left(-2\sqrt{5}\arctan\left(\frac{1+x}{\sqrt{5}}\right)+2\ln|-4+x|-\ln|6+2x+x^{2}|\right)+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{30}\left(-2\sqrt{5}\arctan\left(\tfrac{1+x}{\sqrt{5}}\right)+2\ln\lvert -4+x\rvert-\ln\left|6+2x+x^2\right|\right)+C$"
  hint="After decomposing, complete the square in the quadratic and split its numerator into a multiple of the derivative of the denominator and a constant."
>}}

{{< fillin
  question="Use the method of partial fractions to evaluate the integral. $\int\tfrac{3x+4}{\left(x^2+4\right)(3-x)}\,dx$"
  answer="-\ln|3-x|+\frac{1}{2}\ln|x^{2}+4|+C"
  answerForm="plus-constant"
  answerDisplay="$-\ln|3-x|+\tfrac{1}{2}\ln\left|x^2+4\right|+C$"
  hint="Find the constant over the linear factor by substitution, and watch the sign when you integrate that fraction."
>}}

{{< fillin
  question="Use the method of partial fractions to evaluate the integral. $\int\tfrac{3x+4}{x^3-2x-4}\,dx$"
  answer="\ln|x-2|-\frac{1}{2}\ln|x^{2}+2x+2|+C"
  answerForm="plus-constant"
  answerDisplay="$\ln|x-2|-\tfrac{1}{2}\ln\left|x^2+2x+2\right|+C$"
  hint="Use the rational root theorem."
>}}

{{< fillin
  question="Evaluate the integral $\int\tfrac{dx}{x^3+1}.$"
  answer="\frac{\arctan\left(\frac{-1+2x}{\sqrt{3}}\right)}{\sqrt{3}}+\frac{1}{3}\ln|1+x|-\frac{1}{6}\ln|1-x+x^{2}|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{\sqrt{3}}\arctan\left(\tfrac{-1+2x}{\sqrt{3}}\right)+\tfrac{1}{3}\ln|1+x|-\tfrac{1}{6}\ln\left|1-x+x^2\right|+C$"
  hint="Factor the sum of cubes, decompose, and complete the square in the quadratic factor."
>}}

{{< fillin
  question="Solve the initial-value problem for $x$ as a function of $t.$ $\left(2t^3-2t^2+t-1\right)\tfrac{dx}{dt}=3,$ $x(2)=0.$ Enter the answer in terms of $t,$ with an exact constant."
  answer="\ln|t-1|-\sqrt{2}\arctan(\sqrt{2}t)-\frac{1}{2}\ln\left(t^{2}+\frac{1}{2}\right)+\sqrt{2}\arctan(2\sqrt{2})+\frac{1}{2}\ln4.5"
  accept="\ln(t-1)-\sqrt{2}\arctan(\sqrt{2}t)-\frac{1}{2}\ln\left(t^{2}+\frac{1}{2}\right)+\sqrt{2}\arctan(2\sqrt{2})+\frac{1}{2}\ln4.5"
  answerDisplay="$x=\ln|t-1|-\sqrt{2}\arctan\left(\sqrt{2}t\right)-\tfrac{1}{2}\ln\left(t^2+\tfrac{1}{2}\right)+\sqrt{2}\arctan\left(2\sqrt{2}\right)+\tfrac{1}{2}\ln4.5$"
  hint="Factor the cubic by grouping, decompose, and integrate; the initial condition gives the constant."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 3.4: Partial Fractions](https://openstax.org/books/calculus-volume-2/pages/3-4-partial-fractions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The two numbered equations lose their numbers and are written out where the text refers to them, the lettered parts of the problem-solving strategy are numbered, its last two steps standing beside the first three and not under the third, and a comma missing from two lists of constants is supplied. A heading is added above the first example. The equation for $C$ in the method of equating coefficients is corrected, the fraction $\tfrac{1}{u(u-1)}$ is written with its whole denominator under the bar, a stray colon after “such as” is dropped, and a semicolon replaces the comma before “however” in the example with a repeated factor. A long display is broken across lines. The figure is redrawn in a window cut to the height of its curve. Each checkpoint is an interactive component; the two that set up a decomposition are choices among complete right-hand sides, and the hint of the first names the example above instead of its number. The hint of the checkpoint on $\int\tfrac{x-3}{x+2}\,dx,$ which prints the finished division, is replaced by one that names the step. Selected end-of-section exercises are adapted into interactive practice, the instruction of each set carried in its items and hints added; the instruction to write a sum or difference of two simpler rational expressions drops the word “two,” since some of the answers have three or four fractions; the exercise on $\int\tfrac{\cos x}{\sin x(1-\sin x)}\,dx,$ whose integrand is a worked example’s with its sign changed, is not asked; the exercise on $\int\tfrac{x^3+6x^2+3x+6}{x^3+2x^2}\,dx$ is not described as having an irreducible quadratic factor; the exercise on $\int_1^2\tfrac{1}{x^2\sqrt{4-x^2}}\,dx$ asks for a trigonometric substitution instead of partial fractions; the exercise on $\int\tfrac{\sqrt[3]{x-8}}{x}\,dx$ is keyed with absolute value bars on the logarithm that needs them, and also accepts the source’s form; the two initial-value problems also accept logarithms without absolute value bars, which are right on the interval of the solution; and instructions to enter a partial fraction decomposition, an exact value or constant, a variable, or a unit are added.</small>
