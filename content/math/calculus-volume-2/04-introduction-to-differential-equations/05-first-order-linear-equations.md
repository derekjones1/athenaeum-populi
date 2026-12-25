---
title: First-Order Linear Equations
description: >-
  The standard form of a first-order linear differential equation, integrating
  factors, a five-step solution strategy, and applications to free fall with
  air resistance and to electrical circuits — adapted from OpenStax Calculus
  Volume 2, Section 4.5.
source_section: "4.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write a first-order linear differential equation in standard form.
- Find an integrating factor and use it to solve a first-order linear differential equation.
- Solve applied problems involving first-order linear differential equations.
{{< /callout >}}

Earlier, we studied an application of a first-order differential equation that involved solving for the velocity of an object. In particular, if a ball is thrown upward with an initial velocity of $v_0$ ft/s, then an initial-value problem that describes the velocity of the ball after $t$ seconds is given by

$$\tfrac{dv}{dt}=-32,\quad v(0)=v_0.$$

This model assumes that the only force acting on the ball is gravity. Now we add to the problem by allowing for the possibility of air resistance acting on the ball.

Air resistance always acts in the direction opposite to motion. Therefore if an object is rising, air resistance acts in a downward direction. If the object is falling, air resistance acts in an upward direction (see the figure below). There is no exact relationship between the velocity of an object and the air resistance acting on it. For very small objects, air resistance is proportional to velocity; that is, the force due to air resistance is numerically equal to some constant $k$ times $v.$ For larger (e.g., baseball-sized) objects, depending on the shape, air resistance can be approximately proportional to the square of the velocity. In fact, air resistance may be proportional to $v^{1.5},$ or $v^{0.9},$ or some other power of $v.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A baseball with two vertical arrows. An arrow pointing up from above the ball is labeled Air resistance, −kv. An arrow pointing down from below the ball is labeled g = 9.8 m/sec².","unit":24,"circles":[{"at":[0,0],"r":1},{"at":[1.28,0.62],"r":1.02,"from":161.17,"to":250.52},{"at":[-1.28,-0.62],"r":1.02,"from":-18.83,"to":70.52}],"segments":[{"from":[0,1.4],"to":[0,5.3],"arrow":true},{"from":[0,-1.3],"to":[0,-5.25],"arrow":true}],"texts":[{"at":[0.4,2.85],"text":"Air resistance"},{"at":[0.4,2.1],"text":"-kv"},{"at":[0.4,-3.2],"text":"\\mathit{g} = 9.8 m/sec²"}]}
{{< /apfigure >}}

*Forces acting on a moving baseball: gravity acts in a downward direction and air resistance acts in a direction opposite to the direction of motion.*

*Source note:* the source’s figure labels the downward arrow $g=-9.8\text{ m/sec}^2.$ In the text $g$ is the positive number $9.8,$ and the arrow shows the direction.

We will work with the linear approximation for air resistance. If we assume $k>0,$ then the expression for the force $F_A$ due to air resistance is given by $F_A=-kv.$ Therefore the sum of the forces acting on the object is equal to the sum of the gravitational force and the force due to air resistance. This, in turn, is equal to the mass of the object multiplied by its acceleration at time $t$ (Newton’s second law). This gives us the differential equation

$$m\tfrac{dv}{dt}=-kv-mg.$$

Finally, we impose an initial condition $v(0)=v_0,$ where $v_0$ is the initial velocity measured in meters per second. This makes $g=9.8\text{ m/s}^2.$ The initial-value problem becomes

$$m\tfrac{dv}{dt}=-kv-mg,\quad v(0)=v_0.$$

The differential equation in this initial-value problem is an example of a first-order linear differential equation. (Recall that a differential equation is first-order if the highest-order derivative that appears in the equation is $1.$) In this section, we study first-order linear equations and examine a method for finding a general solution to these types of equations, as well as solving initial-value problems involving them.

{{< callout type="info" >}}
**Definition.** A first-order differential equation is **linear** if it can be written in the form

$$a(x)y'+b(x)y=c(x),$$

where $a(x),b(x),$ and $c(x)$ are arbitrary functions of $x.$
{{< /callout >}}

Remember that the unknown function $y$ depends on the variable $x;$ that is, $x$ is the independent variable and $y$ is the dependent variable. Some examples of first-order linear differential equations are

$$
\begin{aligned}
(3x^2-4)y'+(x-3)y &= \sin x \\[4pt]
(\sin x)y'-(\cos x)y &= \cot x \\[4pt]
4xy'+(3\ln x)y &= x^3-4x.
\end{aligned}
$$

Examples of first-order nonlinear differential equations include

$$
\begin{aligned}
(y')^4-(y')^3 &= (3x-2)(y+4) \\[4pt]
4y'+3y^3 &= 4x-5 \\[4pt]
(y')^2 &= \sin y+\cos x.
\end{aligned}
$$

These equations are nonlinear because of terms like $(y')^4,y^3,$ etc. Due to these terms, it is impossible to put these equations into the same form as the equation in the definition above.

## Standard Form

Consider the differential equation

$$(3x^2-4)y'+(x-3)y=\sin x.$$

Our main goal in this section is to derive a solution method for equations of this form. It is useful to have the coefficient of $y'$ be equal to $1.$ To make this happen, we divide both sides by $3x^2-4.$

$$y'+\left(\tfrac{x-3}{3x^2-4}\right)y=\tfrac{\sin x}{3x^2-4}$$

This is called the **standard form** of the differential equation. We will use it later when finding the solution to a general first-order linear differential equation. Returning to the equation in the definition above, we can divide both sides of the equation by $a(x).$ This leads to the equation

$$y'+\tfrac{b(x)}{a(x)}y=\tfrac{c(x)}{a(x)}.$$

Now define $p(x)=\tfrac{b(x)}{a(x)}$ and $q(x)=\tfrac{c(x)}{a(x)}.$ Then the equation in the definition becomes

$$y'+p(x)y=q(x).$$

We can write any first-order linear differential equation in this form, and this is referred to as the standard form for a first-order linear differential equation.

### Example: Writing First-Order Linear Equations in Standard Form

Put each of the following first-order linear differential equations into standard form. Identify $p(x)$ and $q(x)$ for each equation.

a. $y'=3x-4y$

b. $\tfrac{3xy'}{4y-3}=2$ (here $x\ne0$)

c. $y=3y'-4x^2+5$

**Solution**

a. Add $4y$ to both sides:

$$y'+4y=3x.$$

In this equation, $p(x)=4$ and $q(x)=3x.$

b. Multiply both sides by $4y-3,$ then subtract $8y$ from each side:

$$
\begin{aligned}
\tfrac{3xy'}{4y-3} &= 2 \\[4pt]
3xy' &= 2(4y-3) \\[4pt]
3xy' &= 8y-6 \\[4pt]
3xy'-8y &= -6.
\end{aligned}
$$

Finally, divide both sides by $3x$ to make the coefficient of $y'$ equal to $1\text{:}$

$$y'-\tfrac{8}{3x}y=-\tfrac{2}{x}.$$

This is allowable because in the original statement of this problem we assumed that $x\ne0.$ (If $x=0$ then the original equation becomes $0=2,$ which is clearly a false statement.)

In this equation, $p(x)=-\tfrac{8}{3x}$ and $q(x)=-\tfrac{2}{x}.$

c. Subtract $y$ from each side and add $4x^2-5\text{:}$

$$3y'-y=4x^2-5.$$

Next divide both sides by $3\text{:}$

$$y'-\tfrac{1}{3}y=\tfrac{4}{3}x^2-\tfrac{5}{3}.$$

In this equation, $p(x)=-\tfrac{1}{3}$ and $q(x)=\tfrac{4}{3}x^2-\tfrac{5}{3}.$

{{< fillin
  question="Put the equation $\tfrac{(x+3)y'}{2x-3y-4}=5$ into the standard form $y'+p(x)y=q(x)$ and identify $p(x)$ and $q(x).$ Enter $p(x).$"
  answer="\frac{15}{x+3}"
  answerDisplay="$p(x)=\tfrac{15}{x+3}$"
  hint="Multiply both sides by the common denominator, then collect all terms involving $y$ on one side."
>}}

{{< fillin
  question="Put the equation $\tfrac{(x+3)y'}{2x-3y-4}=5$ into the standard form $y'+p(x)y=q(x)$ and identify $p(x)$ and $q(x).$ Enter $q(x).$"
  answer="\frac{10x-20}{x+3}"
  answerDisplay="$q(x)=\tfrac{10x-20}{x+3}$"
  hint="Multiply both sides by the common denominator, then collect all terms involving $y$ on one side."
>}}

## Integrating Factors

We now develop a solution technique for any first-order linear differential equation. We start with the standard form of a first-order linear differential equation:

$$y'+p(x)y=q(x).$$

The first term on the left-hand side of this equation is the derivative of the unknown function, and the second term is the product of a known function with the unknown function. This is somewhat reminiscent of the product rule from the [Differentiation Rules](/math/calculus-volume-1/03-derivatives/03-differentiation-rules/) section. If we multiply the standard form by a yet-to-be-determined function $\mu(x),$ then the equation becomes

$$\mu(x)y'+\mu(x)p(x)y=\mu(x)q(x).$$

The left-hand side of this equation can be matched perfectly to the product rule:

$$\tfrac{d}{dx}[f(x)g(x)]=f'(x)g(x)+f(x)g'(x).$$

Matching term by term gives $y=f(x),g(x)=\mu(x),$ and $g'(x)=\mu(x)p(x).$ Taking the derivative of $g(x)=\mu(x)$ and setting it equal to the right-hand side of $g'(x)=\mu(x)p(x)$ leads to

$$\mu'(x)=\mu(x)p(x).$$

This is a first-order, separable differential equation for $\mu(x).$ We know $p(x)$ because it appears in the differential equation we are solving. Separating variables and integrating yields

$$
\begin{aligned}
\tfrac{\mu'(x)}{\mu(x)} &= p(x) \\[4pt]
\int\tfrac{\mu'(x)}{\mu(x)}\,dx &= \int p(x)\,dx \\[4pt]
\ln|\mu(x)| &= \int p(x)\,dx+C \\[4pt]
e^{\ln|\mu(x)|} &= e^{\int p(x)\,dx+C} \\[4pt]
|\mu(x)| &= C_1e^{\int p(x)\,dx} \\[4pt]
\mu(x) &= C_2e^{\int p(x)\,dx}.
\end{aligned}
$$

Here $C_2$ can be an arbitrary (positive or negative) constant. This leads to a general method for solving a first-order linear differential equation. We first multiply both sides of the standard form by the **integrating factor** $\mu(x).$ This gives

$$\mu(x)y'+\mu(x)p(x)y=\mu(x)q(x).$$

The left-hand side of this equation can be rewritten as $\tfrac{d}{dx}(\mu(x)y).$

$$\tfrac{d}{dx}(\mu(x)y)=\mu(x)q(x).$$

Next integrate both sides of this equation with respect to $x.$

$$
\begin{aligned}
\int\tfrac{d}{dx}(\mu(x)y)\,dx &= \int\mu(x)q(x)\,dx \\[4pt]
\mu(x)y &= \int\mu(x)q(x)\,dx.
\end{aligned}
$$

Divide both sides of the last equation by $\mu(x)\text{:}$

$$y=\tfrac{1}{\mu(x)}\left[\int\mu(x)q(x)\,dx+C\right].$$

Since $\mu(x)$ was previously calculated, we are now finished. An important note about the integrating constant $C\text{:}$ It may seem that we are inconsistent in the usage of the integrating constant. However, the integral involving $p(x)$ is necessary in order to find an integrating factor for the standard form. Only one integrating factor is needed in order to solve the equation; therefore, it is safe to assign a value for $C$ for this integral. We chose $C=0.$ When calculating the integral inside the brackets in the formula for $y$ above, it is necessary to keep our options open for the value of the integrating constant, because our goal is to find a general family of solutions to the standard form. This integrating factor guarantees just that.

{{< callout type="info" >}}
**Problem-Solving Strategy: Solving a First-order Linear Differential Equation**

1. Put the equation into standard form and identify $p(x)$ and $q(x).$
2. Calculate the integrating factor $\mu(x)=e^{\int p(x)\,dx}.$
3. Multiply both sides of the differential equation by $\mu(x).$
4. Integrate both sides of the equation obtained in step $3,$ and divide both sides by $\mu(x).$
5. If there is an initial condition, determine the value of $C.$
{{< /callout >}}

### Example: Solving a First-order Linear Equation

Find a general solution for the differential equation $xy'+3y=4x^2-3x.$ Assume $x>0.$

**Solution**

1. To put this differential equation into standard form, divide both sides by $x\text{:}$

   $$y'+\tfrac{3}{x}y=4x-3.$$

   Therefore $p(x)=\tfrac{3}{x}$ and $q(x)=4x-3.$

2. The integrating factor is $\mu(x)=e^{\int(3/x)\,dx}=e^{3\ln x}=x^3.$

3. Multiplying both sides of the differential equation by $\mu(x)$ gives us

   $$
   \begin{aligned}
   x^3y'+x^3\left(\tfrac{3}{x}\right)y &= x^3(4x-3) \\[4pt]
   x^3y'+3x^2y &= 4x^4-3x^3 \\[4pt]
   \tfrac{d}{dx}(x^3y) &= 4x^4-3x^3.
   \end{aligned}
   $$

4. Integrate both sides of the equation.

   $$
   \begin{aligned}
   \int\tfrac{d}{dx}(x^3y)\,dx &= \int4x^4-3x^3\,dx \\[4pt]
   x^3y &= \tfrac{4x^5}{5}-\tfrac{3x^4}{4}+C \\[4pt]
   y &= \tfrac{4x^2}{5}-\tfrac{3x}{4}+Cx^{-3}.
   \end{aligned}
   $$

5. There is no initial value, so the problem is complete.

**Analysis**

You may have noticed the condition that was imposed on the differential equation; namely, $x>0.$ For any nonzero value of $C,$ the general solution is not defined at $x=0.$ Furthermore, when $x<0,$ the integrating factor changes. The integrating factor is given by the formula in step 2 of the strategy above as $\mu(x)=e^{\int p(x)\,dx}.$ For this $p(x)$ we get

$$e^{\int p(x)\,dx}=e^{\int(3/x)\,dx}=e^{3\ln|x|}=|x|^3,$$

since $x<0.$ The behavior of the general solution changes at $x=0$ largely due to the fact that $p(x)$ is not defined there.

{{< fillin
  question="Find the general solution to the differential equation $(x-2)y'+y=3x^2+2x.$ Assume $x>2.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="\frac{x^{3}+x^{2}+C}{x-2}"
  answerForm="general-solution"
  answerDisplay="$y=\tfrac{x^3+x^2+C}{x-2}$"
  hint="Use the method outlined in the problem-solving strategy for first-order linear differential equations."
>}}

Now we use the same strategy to find the solution to an initial-value problem.

### Example: A First-order Linear Initial-Value Problem

Solve the initial-value problem

$$y'+3y=2x-1,\quad y(0)=3.$$

**Solution**

1. This differential equation is already in standard form with $p(x)=3$ and $q(x)=2x-1.$

2. The integrating factor is $\mu(x)=e^{\int3\,dx}=e^{3x}.$

3. Multiplying both sides of the differential equation by $\mu(x)$ gives

   $$
   \begin{aligned}
   e^{3x}y'+3e^{3x}y &= (2x-1)e^{3x} \\[4pt]
   \tfrac{d}{dx}[ye^{3x}] &= (2x-1)e^{3x}.
   \end{aligned}
   $$

   Integrate both sides of the equation:

   $$
   \begin{aligned}
   \int\tfrac{d}{dx}[ye^{3x}]\,dx &= \int(2x-1)e^{3x}\,dx \\[4pt]
   ye^{3x} &= \tfrac{e^{3x}}{3}(2x-1)-\int\tfrac{2}{3}e^{3x}\,dx \\[4pt]
   ye^{3x} &= \tfrac{e^{3x}(2x-1)}{3}-\tfrac{2e^{3x}}{9}+C \\[4pt]
   y &= \tfrac{2x-1}{3}-\tfrac{2}{9}+Ce^{-3x} \\[4pt]
   y &= \tfrac{2x}{3}-\tfrac{5}{9}+Ce^{-3x}.
   \end{aligned}
   $$

4. Now substitute $x=0$ and $y=3$ into the general solution and solve for $C\text{:}$

   $$
   \begin{aligned}
   y &= \tfrac{2}{3}x-\tfrac{5}{9}+Ce^{-3x} \\[4pt]
   3 &= \tfrac{2}{3}(0)-\tfrac{5}{9}+Ce^{-3(0)} \\[4pt]
   3 &= -\tfrac{5}{9}+C \\[4pt]
   C &= \tfrac{32}{9}.
   \end{aligned}
   $$

   Therefore the solution to the initial-value problem is

   $$y=\tfrac{2}{3}x-\tfrac{5}{9}+\tfrac{32}{9}e^{-3x}.$$

{{< fillin
  question="Solve the initial-value problem $y'-2y=4x+3,\quad y(0)=-2.$ Enter the solution as an expression in $x.$"
  answer="-2x-\frac{5}{2}+\frac{1}{2}e^{2x}"
  answerDisplay="$y=-2x-\tfrac{5}{2}+\tfrac{1}{2}e^{2x}$"
  hint="Follow the five steps of the problem-solving strategy, and watch the sign of $p(x).$ The integral in step 4 needs integration by parts."
>}}

## Applications of First-order Linear Differential Equations

We look at two different applications of first-order linear differential equations. The first involves air resistance as it relates to objects that are rising or falling; the second involves an electrical circuit. Other applications are numerous, but most are solved in a similar fashion.

### Free Fall with Air Resistance

We discussed air resistance at the beginning of this section. The next example shows how to apply this concept for a ball in vertical motion. Other factors can affect the force of air resistance, such as the size and shape of the object, but we ignore them here.

### Example: A Ball with Air Resistance

A racquetball is hit straight upward with an initial velocity of $2$ m/s. The mass of a racquetball is approximately $0.0427$ kg. Air resistance acts on the ball with a force numerically equal to $0.5v,$ where $v$ represents the velocity of the ball at time $t.$

a. Find the velocity of the ball as a function of time.

b. How long does it take for the ball to reach its maximum height?

c. If the ball is hit from an initial height of $1$ meter, how high will it reach?

**Solution**

a. The mass $m=0.0427\text{ kg},k=0.5,$ and $g=9.8\text{ m/s}^2.$ The initial velocity is $v_0=2$ m/s. Therefore the initial-value problem is

$$0.0427\tfrac{dv}{dt}=-0.5v-0.0427(9.8),\quad v_0=2.$$

Dividing the differential equation by $0.0427$ gives

$$\tfrac{dv}{dt}=-11.7096v-9.8,\quad v_0=2.$$

The differential equation is linear. Using the problem-solving strategy for linear differential equations:

Step 1. Rewrite the differential equation as $\tfrac{dv}{dt}+11.7096v=-9.8.$ This gives $p(t)=11.7096$ and $q(t)=-9.8.$

Step 2. The integrating factor is $\mu(t)=e^{\int11.7096\,dt}=e^{11.7096t}.$

Step 3. Multiply the differential equation by $\mu(t)\text{:}$

$$
\begin{aligned}
e^{11.7096t}\tfrac{dv}{dt}+11.7096ve^{11.7096t} &= -9.8e^{11.7096t} \\[4pt]
\tfrac{d}{dt}[ve^{11.7096t}] &= -9.8e^{11.7096t}.
\end{aligned}
$$

Step 4. Integrate both sides:

$$
\begin{aligned}
\int\tfrac{d}{dt}[ve^{11.7096t}]\,dt &= \int-9.8e^{11.7096t}\,dt \\[4pt]
ve^{11.7096t} &= \tfrac{-9.8}{11.7096}e^{11.7096t}+C \\[4pt]
v(t) &= -0.8369+Ce^{-11.7096t}.
\end{aligned}
$$

Step 5. Solve for $C$ using the initial condition $v_0=v(0)=2\text{:}$

$$
\begin{aligned}
v(t) &= -0.8369+Ce^{-11.7096t} \\[4pt]
v(0) &= -0.8369+Ce^{-11.7096(0)} \\[4pt]
2 &= -0.8369+C \\[4pt]
C &= 2.8369.
\end{aligned}
$$

Therefore the solution to the initial-value problem is $v(t)=2.8369e^{-11.7096t}-0.8369.$

b. The ball reaches its maximum height when the velocity is equal to zero. The reason is that when the velocity is positive, it is rising, and when it is negative, it is falling. Therefore when it is zero, it is neither rising nor falling, and is at its maximum height:

$$
\begin{aligned}
2.8369e^{-11.7096t}-0.8369 &= 0 \\[4pt]
2.8369e^{-11.7096t} &= 0.8369 \\[4pt]
e^{-11.7096t} &= \tfrac{0.8369}{2.8369}\approx0.295 \\[4pt]
\ln e^{-11.7096t} &= \ln0.295\approx-1.221 \\[4pt]
-11.7096t &= -1.221 \\[4pt]
t &\approx 0.104.
\end{aligned}
$$

Therefore it takes approximately $0.104$ second to reach maximum height.

c. To find the height of the ball as a function of time, use the fact that the derivative of position is velocity, i.e., if $h(t)$ represents the height at time $t,$ then $h'(t)=v(t).$ Because we know $v(t)$ and the initial height, we can form an initial-value problem:

$$h'(t)=2.8369e^{-11.7096t}-0.8369,\quad h(0)=1.$$

Integrating both sides of the differential equation with respect to $t$ gives

$$
\begin{aligned}
\int h'(t)\,dt &= \int2.8369e^{-11.7096t}-0.8369\,dt \\[4pt]
h(t) &= -\tfrac{2.8369}{11.7096}e^{-11.7096t}-0.8369t+C \\[4pt]
h(t) &= -0.2423e^{-11.7096t}-0.8369t+C.
\end{aligned}
$$

Solve for $C$ by using the initial condition:

$$
\begin{aligned}
h(t) &= -0.2423e^{-11.7096t}-0.8369t+C \\[4pt]
h(0) &= -0.2423e^{-11.7096(0)}-0.8369(0)+C \\[4pt]
1 &= -0.2423+C \\[4pt]
C &= 1.2423.
\end{aligned}
$$

Therefore

$$h(t)=-0.2423e^{-11.7096t}-0.8369t+1.2423.$$

After $0.104$ second, the height is given by

$$h(0.104)=-0.2423e^{-11.7096(0.104)}-0.8369(0.104)+1.2423\approx1.0836\text{ meter}.$$

*Source note:* the source leaves the variable $t$ on the right-hand side of this last line; the time $0.104$ is substituted for it here.

The weight of a penny is $2.5$ grams (United States Mint, “Coin Specifications,” accessed April 9, 2015, <http://www.usmint.gov/about_the_mint/?action=coin_specifications>), and the upper observation deck of the Empire State Building is $369$ meters above the street. Since the penny is a small and relatively smooth object, air resistance acting on the penny is actually quite small. We assume the air resistance is numerically equal to $0.0025v.$ Furthermore, the penny is dropped with no initial velocity imparted to it. As in the racquetball example, take the upward direction as positive and use the same value of $g.$

{{< fillin
  question="Set up an initial-value problem that represents the falling penny. The initial condition is $v(0)=0.$ Enter the expression that $\tfrac{dv}{dt}$ is equal to, in terms of $v.$"
  answer="-v-9.8"
  answerDisplay="$\tfrac{dv}{dt}=-v-9.8,\quad v(0)=0$"
  hint="Set up the differential equation the same way as in the example of the ball with air resistance. Remember to convert from grams to kilograms."
>}}

{{< fillin
  question="Solve the initial-value problem that represents the falling penny for $v(t).$ Enter the solution as an expression in $t.$"
  answer="9.8(e^{-t}-1)"
  answerDisplay="$v(t)=9.8(e^{-t}-1)$"
  hint="Write the differential equation in standard form, find the integrating factor, and use the fact that the penny is dropped to find $C.$"
>}}

{{< fillin
  question="What is the terminal velocity of the penny (i.e., calculate the limit of the velocity as $t$ approaches infinity)? Enter the value of the limit, in meters per second."
  answer="-9.8"
  answerForm="decimal-or-fraction"
  answerDisplay="$-9.8\text{ m/s}\approx-21.922\text{ mph}$"
  hint="Look at what the exponential term of $v(t)$ does as $t$ grows without bound."
>}}

### Electrical Circuits

A source of electromotive force (e.g., a battery or generator) produces a flow of current in a closed circuit, and this current produces a voltage drop across each resistor, inductor, and capacitor in the circuit. Kirchhoff’s Loop Rule states that the sum of the voltage drops across resistors, inductors, and capacitors is equal to the total electromotive force in a closed circuit. We have the following three results:

1. The voltage drop across a resistor is given by

   $$E_R=Ri,$$

   where $R$ is a constant of proportionality called the *resistance,* and $i$ is the current.

2. The voltage drop across an inductor is given by

   $$E_L=Li',$$

   where $L$ is a constant of proportionality called the *inductance*, and $i$ again denotes the current.

3. The voltage drop across a capacitor is given by

   $$E_C=\tfrac{1}{C}q,$$

   where $C$ is a constant of proportionality called the *capacitance*, and $q$ is the instantaneous charge on the capacitor. The relationship between $i$ and $q$ is $i=q'.$

We use units of volts $(\text{V})$ to measure voltage $E,$ amperes $(\text{A})$ to measure current $i,$ coulombs $(\text{C})$ to measure charge $q,$ ohms $(\Omega)$ to measure resistance $R,$ henrys $(\text{H})$ to measure inductance $L,$ and farads $(\text{F})$ to measure capacitance $C.$ Consider the circuit in the figure below.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A closed electric circuit drawn as a rectangle. A capacitor C, two parallel plates, is in the top side; an inductor L, a coil, is in the right side; a resistor R, a zigzag, is in the bottom side; and a voltage generator V_S, a circle with a plus sign and a wave inside, is in the left side.","unit":22,"circles":[{"at":[1.78,4.04],"r":1.35},{"at":[13.65,5.09],"r":0.36,"from":-90,"to":90},{"at":[13.65,4.37],"r":0.36,"from":-90,"to":90},{"at":[13.65,3.65],"r":0.36,"from":-90,"to":90},{"at":[13.65,2.93],"r":0.36,"from":-90,"to":90}],"segments":[{"from":[1.78,5.39],"to":[1.78,7.32]},{"from":[1.78,7.32],"to":[7.63,7.32]},{"from":[8.33,7.32],"to":[13.65,7.32]},{"from":[13.65,7.32],"to":[13.65,5.45]},{"from":[7.63,6.42],"to":[7.63,8.22]},{"from":[8.33,6.42],"to":[8.33,8.22]},{"from":[13.65,2.57],"to":[13.65,0.9]},{"from":[13.65,0.9],"to":[9.67,0.9]},{"from":[9.67,0.9],"to":[9.42,0.4]},{"from":[9.42,0.4],"to":[8.93,1.4]},{"from":[8.93,1.4],"to":[8.47,0.4]},{"from":[8.47,0.4],"to":[7.96,1.4]},{"from":[7.96,1.4],"to":[7.5,0.4]},{"from":[7.5,0.4],"to":[7.02,1.4]},{"from":[7.02,1.4],"to":[6.82,0.9]},{"from":[6.82,0.9],"to":[1.78,0.9]},{"from":[1.78,0.9],"to":[1.78,2.69]},{"from":[1.48,4.6],"to":[2.08,4.6]},{"from":[1.78,4.3],"to":[1.78,4.9]},{"from":[1.02,3.69],"to":[1.0833,3.778]},{"from":[1.0833,3.778],"to":[1.1467,3.86]},{"from":[1.1467,3.86],"to":[1.21,3.9304]},{"from":[1.21,3.9304],"to":[1.2733,3.9844]},{"from":[1.2733,3.9844],"to":[1.3367,4.0184]},{"from":[1.3367,4.0184],"to":[1.4,4.03]},{"from":[1.4,4.03],"to":[1.4633,4.0184]},{"from":[1.4633,4.0184],"to":[1.5267,3.9844]},{"from":[1.5267,3.9844],"to":[1.59,3.9304]},{"from":[1.59,3.9304],"to":[1.6533,3.86]},{"from":[1.6533,3.86],"to":[1.7167,3.778]},{"from":[1.7167,3.778],"to":[1.78,3.69]},{"from":[1.78,3.69],"to":[1.8433,3.602]},{"from":[1.8433,3.602],"to":[1.9067,3.52]},{"from":[1.9067,3.52],"to":[1.97,3.4496]},{"from":[1.97,3.4496],"to":[2.0333,3.3956]},{"from":[2.0333,3.3956],"to":[2.0967,3.3616]},{"from":[2.0967,3.3616],"to":[2.16,3.35]},{"from":[2.16,3.35],"to":[2.2233,3.3616]},{"from":[2.2233,3.3616],"to":[2.2867,3.3956]},{"from":[2.2867,3.3956],"to":[2.35,3.4496]},{"from":[2.35,3.4496],"to":[2.4133,3.52]},{"from":[2.4133,3.52],"to":[2.4767,3.602]},{"from":[2.4767,3.602],"to":[2.54,3.69]}],"texts":[{"at":[7.98,8.6],"text":"C","italic":true,"anchor":"middle"},{"at":[14.5,3.8],"text":"L","italic":true},{"at":[8.22,1.85],"text":"R","italic":true,"anchor":"middle"},{"at":[3.45,3.8],"text":"V_{S}","italic":true}]}
{{< /apfigure >}}

*A typical electric circuit, containing a voltage generator $(V_S),$ capacitor $(C),$ inductor $(L),$ and resistor $(R).$*

Applying Kirchhoff’s Loop Rule to this circuit, we let $E$ denote the electromotive force supplied by the voltage generator. Then

$$E_L+E_R+E_C=E.$$

Substituting the expressions for $E_L,E_R,$ and $E_C$ into this equation, we obtain

$$Li'+Ri+\tfrac{1}{C}q=E.$$

If there is no capacitor in the circuit, then the equation becomes

$$Li'+Ri=E.$$

This is a first-order differential equation in $i.$ The circuit is referred to as an $LR$ circuit.

Next, suppose there is no inductor in the circuit, but there is a capacitor and a resistor, so $L=0,R\ne0,$ and $C\ne0.$ Then the equation $Li'+Ri+\tfrac{1}{C}q=E$ can be rewritten as

$$Rq'+\tfrac{1}{C}q=E,$$

which is a first-order linear differential equation. This is referred to as an *RC* circuit. In either case, we can set up and solve an initial-value problem.

### Example: Finding Current in an *RL* Electric Circuit

A circuit has in series an electromotive force given by $E=50\sin20t\text{ V},$ a resistor of $5\ \Omega,$ and an inductor of $0.4\text{ H}.$ If the initial current is $0,$ find the current at time $t>0.$

**Solution**

We have a resistor and an inductor in the circuit, so we use the equation $Li'+Ri=E.$ The voltage drop across the resistor is given by $E_R=Ri=5i.$ The voltage drop across the inductor is given by $E_L=Li'=0.4i'.$ The electromotive force becomes the right-hand side of the equation $Li'+Ri=E.$ Therefore this equation becomes

$$0.4i'+5i=50\sin20t.$$

Dividing both sides by $0.4$ gives the equation

$$i'+12.5i=125\sin20t.$$

Since the initial current is $0,$ this result gives an initial condition of $i(0)=0.$ We can solve this initial-value problem using the five-step strategy for solving first-order differential equations.

Step 1. Rewrite the differential equation as $i'+12.5i=125\sin20t.$ This gives $p(t)=12.5$ and $q(t)=125\sin20t.$

Step 2. The integrating factor is $\mu(t)=e^{\int12.5\,dt}=e^{12.5t}.$

Step 3. Multiply the differential equation by $\mu(t)\text{:}$

$$
\begin{aligned}
e^{12.5t}i'+12.5e^{12.5t}i &= 125e^{12.5t}\sin20t \\[4pt]
\tfrac{d}{dt}[ie^{12.5t}] &= 125e^{12.5t}\sin20t.
\end{aligned}
$$

Step 4. Integrate both sides:

$$
\begin{aligned}
\int\tfrac{d}{dt}[ie^{12.5t}]\,dt &= \int125e^{12.5t}\sin20t\,dt \\[4pt]
ie^{12.5t} &= \left(\tfrac{250\sin20t-400\cos20t}{89}\right)e^{12.5t}+C \\[4pt]
i(t) &= \tfrac{250\sin20t-400\cos20t}{89}+Ce^{-12.5t}.
\end{aligned}
$$

Step 5. Solve for $C$ using the initial condition $i(0)=0\text{:}$

$$
\begin{aligned}
i(t) &= \tfrac{250\sin20t-400\cos20t}{89}+Ce^{-12.5t} \\[4pt]
i(0) &= \tfrac{250\sin20(0)-400\cos20(0)}{89}+Ce^{-12.5(0)} \\[4pt]
0 &= -\tfrac{400}{89}+C \\[4pt]
C &= \tfrac{400}{89}.
\end{aligned}
$$

*Source note:* the source names the initial condition in step 5 as $v(0)=2,$ which belongs to the racquetball example; the condition of this example, which the work below the label uses, is $i(0)=0.$

Therefore the solution to the initial-value problem is $i(t)=\tfrac{250\sin20t-400\cos20t+400e^{-12.5t}}{89}=\tfrac{250\sin20t-400\cos20t}{89}+\tfrac{400e^{-12.5t}}{89}.$

The first term can be rewritten as a single cosine function. First, multiply and divide by $\sqrt{250^2+400^2}=50\sqrt{89}\text{:}$

$$
\begin{aligned}
\tfrac{250\sin20t-400\cos20t}{89} &= \tfrac{50\sqrt{89}}{89}\left(\tfrac{250\sin20t-400\cos20t}{50\sqrt{89}}\right) \\[8pt]
 &= -\tfrac{50\sqrt{89}}{89}\left(\tfrac{8\cos20t}{\sqrt{89}}-\tfrac{5\sin20t}{\sqrt{89}}\right).
\end{aligned}
$$

Next, define $\varphi$ to be an acute angle such that $\cos\varphi=\tfrac{8}{\sqrt{89}}.$ Then $\sin\varphi=\tfrac{5}{\sqrt{89}}$ and

$$
\begin{aligned}
-\tfrac{50\sqrt{89}}{89}\left(\tfrac{8\cos20t}{\sqrt{89}}-\tfrac{5\sin20t}{\sqrt{89}}\right) &= -\tfrac{50\sqrt{89}}{89}(\cos\varphi\cos20t-\sin\varphi\sin20t) \\[8pt]
 &= -\tfrac{50\sqrt{89}}{89}\cos(20t+\varphi).
\end{aligned}
$$

Therefore the solution can be written as

$$i(t)=-\tfrac{50\sqrt{89}}{89}\cos(20t+\varphi)+\tfrac{400e^{-12.5t}}{89}.$$

The second term is called the *attenuation* term, because it disappears rapidly as *t* grows larger. The phase shift is given by $\varphi,$ and the amplitude of the steady-state current is given by $\tfrac{50\sqrt{89}}{89}.$ The graph of this solution appears in the figure below:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of the current i(t) for t from 0 to 5.5. The curve starts at the origin, rises to a first peak of about 6.2 near t = 0.12, and then oscillates between about −5.3 and 5.3, completing about three oscillations in each unit of time.","xMin":0,"xMax":5.7,"yMin":-6.4,"yMax":6.9,"xUnit":64,"yUnit":24,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"xBareTicks":[0.5,1.5,2.5,3.5,4.5,5.5],"functions":[{"f":"(250sin(20t)-400cos(20t)+400e^(-12.5t))/89","from":0,"to":5.5,"arrows":false,"var":"t"}],"texts":[{"at":[0.6,6.1],"text":"i(t) = -(50√89/89) cos(20t + φ) + (400/89)e^{-12.5t}","italic":true}],"xLabel":"t","yLabel":"i","xTickOffset":154}
{{< /apfigure >}}

{{< fillin
  question="A circuit has in series an electromotive force given by $E=20\sin5t$ V, a capacitor with capacitance $0.02\text{ F},$ and a resistor of $8\ \Omega.$ If the initial charge is $4\text{ C},$ find the charge at time $t>0.$ Enter $q(t)$ as an expression in $t$ with exact coefficients."
  answer="\frac{10\sin(5t)-8\cos(5t)+172e^{-6.25t}}{41}"
  answerDisplay="$q(t)=\tfrac{10\sin5t-8\cos5t+172e^{-6.25t}}{41}$"
  hint="Use the equation $Rq'+\tfrac{1}{C}q=E$ for an $RC$ circuit to set up an initial-value problem."
>}}

## Key concepts

- Any first-order linear differential equation can be written in the form $y'+p(x)y=q(x).$
- We can use a five-step problem-solving strategy for solving a first-order linear differential equation that may or may not include an initial value.
- Applications of first-order linear differential equations include determining motion of a rising or falling object with air resistance and finding current in an electrical circuit.

## Key equations

| | |
| :--- | :--- |
| **standard form** | $y'+p(x)y=q(x)$ |
| **integrating factor** | $\mu(x)=e^{\int p(x)\,dx}$ |

## Key terms

- **integrating factor** — any function $f(x)$ that is multiplied on both sides of a differential equation to make the side involving the unknown function equal to the derivative of a product of two functions
- **linear** — description of a first-order differential equation that can be written in the form $a(x)y'+b(x)y=c(x)$
- **standard form** — the form of a first-order linear differential equation obtained by writing the differential equation in the form $y'+p(x)y=q(x)$

## Practice

### Write a first-order linear differential equation in standard form

{{< multiplechoice
  question="Is the following differential equation linear? $\tfrac{dy}{dt}=ty$"
  answer="linear"
  hint="Ask whether the equation can be written in the form given in the definition of a linear equation, where the unknown function and its derivative are each multiplied only by functions of the independent variable."
>}}
linear
not linear
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following differential equation linear? $yy'=x^2+1$"
  answer="not linear"
  hint="Ask whether the equation can be written in the form given in the definition of a linear equation, where the unknown function and its derivative are each multiplied only by functions of the independent variable."
>}}
linear
not linear
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the following differential equation linear? $y'=x^3+e^x$"
  answer="linear"
  hint="Ask whether the equation can be written in the form given in the definition of a linear equation, where the unknown function and its derivative are each multiplied only by functions of the independent variable."
>}}
linear
not linear
{{< /multiplechoice >}}

{{< fillin
  question="Write the first-order differential equation $y'=x^3y+\sin x$ in the standard form $y'+p(x)y=q(x).$ Enter $p(x).$"
  answer="-x^{3}"
  answerDisplay="$p(x)=-x^3$"
  hint="Move the term that holds $y$ to the left-hand side, then read off everything that multiplies $y,$ with its sign."
>}}

{{< fillin
  question="Write the first-order differential equation $y'=x^3y+\sin x$ in the standard form $y'+p(x)y=q(x).$ Enter $q(x).$"
  answer="\sin x"
  answerDisplay="$q(x)=\sin x$"
  hint="Move the term that holds $y$ to the left-hand side, and see what is left on the right-hand side."
>}}

{{< fillin
  question="Write the first-order differential equation $-xy'=(3x+2)y+xe^x$ in the standard form $y'+p(x)y=q(x).$ Enter $p(x).$"
  answer="\frac{3x+2}{x}"
  answerDisplay="$p(x)=\tfrac{3x+2}{x}$"
  hint="Divide every term by the coefficient of $y'$ first, then move the term that holds $y$ to the left-hand side."
>}}

{{< fillin
  question="Write the first-order differential equation $-xy'=(3x+2)y+xe^x$ in the standard form $y'+p(x)y=q(x).$ Enter $q(x).$"
  answer="-e^{x}"
  answerDisplay="$q(x)=-e^x$"
  hint="Divide every term by the coefficient of $y'$ first, then move the term that holds $y$ to the left-hand side."
>}}

### Find an integrating factor and use it to solve a first-order linear differential equation

{{< fillin
  question="What is the integrating factor for the differential equation $y'+e^xy=\sin x$? Enter the integrating factor $\mu(x)$ with constant of integration $0.$"
  answer="e^{e^{x}}"
  answerDisplay="$\mu(x)=e^{\left(e^x\right)}$"
  hint="Identify $p(x),$ integrate it, and use the formula for $\mu(x)$ in step 2 of the problem-solving strategy."
>}}

{{< fillin
  question="What is the integrating factor for the differential equation $\tfrac{dy}{dx}=\tanh(x)y+1$? Enter the integrating factor $\mu(x)$ with constant of integration $0.$"
  answer="\operatorname{sech}x"
  answerDisplay="$\mu(x)=e^{-\ln(\cosh x)}=\operatorname{sech}x$"
  hint="Write the equation in standard form before you identify $p(x).$ To integrate, write the hyperbolic tangent as a quotient and substitute for its denominator."
>}}

*Source note:* the source’s printed answer to this exercise does not satisfy $\mu'(x)=\mu(x)p(x),$ so it is not an integrating factor of the equation; the key here is the integrating factor that the section’s formula gives.

{{< fillin
  question="Solve the differential equation $y'=3y+2$ by using integrating factors. Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{3x}-\frac{2}{3}"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{3x}-\tfrac{2}{3}$"
  hint="In standard form, $p(x)$ is a constant. Watch its sign when you find the integrating factor."
>}}

{{< fillin
  question="Solve the differential equation $xy'=3y-6x^2$ by using integrating factors. Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Cx^{3}+6x^{2}"
  answerForm="general-solution"
  answerDisplay="$y=Cx^3+6x^2$"
  hint="Divide by $x$ to reach standard form. The integrating factor simplifies to a power of $x.$"
>}}

{{< fillin
  question="Solve the differential equation $y'=3x+xy$ by using integrating factors. Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{\frac{x^{2}}{2}}-3"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{x^2/2}-3$"
  hint="After you multiply by the integrating factor, integrate the right-hand side by a substitution for the exponent."
>}}

{{< fillin
  question="Solve the differential equation $\sin(x)y'=y+2x$ by using integrating factors. Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln(\sin(\frac{x}{2}))"
  answerForm="general-solution"
  answerDisplay="$y=C\tan\left(\tfrac{x}{2}\right)-2x+4\tan\left(\tfrac{x}{2}\right)\ln\left(\sin\left(\tfrac{x}{2}\right)\right)$"
  hint="An antiderivative of $\csc x$ is $\ln\left(\tan\tfrac{x}{2}\right).$ Write $\sin x$ in terms of $\tfrac{x}{2}$ to simplify the product on the right-hand side, then integrate by parts."
>}}

{{< fillin
  question="Solve the differential equation $xy'=3y+x^2$ by using integrating factors. Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Cx^{3}-x^{2}"
  answerForm="general-solution"
  answerDisplay="$y=Cx^3-x^2$"
  hint="Divide by $x$ to reach standard form, and keep the sign of $p(x)$ when you integrate it."
>}}

{{< fillin
  question="Solve the differential equation $(x+2)y'=2y-1.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="C(x+2)^{2}+\frac{1}{2}"
  answerForm="general-solution"
  answerDisplay="$y=C(x+2)^2+\tfrac{1}{2}$"
  hint="Divide by $x+2$ to reach standard form. The integrating factor simplifies to a power of $x+2.$"
>}}

{{< fillin
  question="Solve the differential equation $(x+1)y'=3y+x^2+2x+1.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="C(x+1)^{3}-x^{2}-2x-1"
  answerForm="general-solution"
  answerDisplay="$y=C(x+1)^3-x^2-2x-1$"
  hint="Factor $x^2+2x+1$ before you divide by $x+1.$"
>}}

{{< fillin
  question="Solve the differential equation $\sqrt{x^2+1}\,y'=y+2.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{\sinh^{-1}x}-2"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{\sinh^{-1}x}-2$"
  hint="The integral of $p(x)$ is an inverse hyperbolic function, up to its sign."
>}}

{{< fillin
  question="Solve the initial-value problem $y'+y=x,\ y(0)=3$ by using integrating factors. Enter the solution as an expression in $x.$"
  answer="x+4e^{-x}-1"
  answerDisplay="$y=x+4e^{-x}-1$"
  hint="Integrate the right-hand side by parts after you multiply by the integrating factor, and find $C$ last."
>}}

{{< fillin
  question="Solve the initial-value problem $xy'=y-3x^3,\ y(1)=0$ by using integrating factors. Enter the solution as an expression in $x.$"
  answer="-\frac{3x}{2}(x^{2}-1)"
  answerDisplay="$y=-\tfrac{3x}{2}(x^2-1)$"
  hint="Divide by $x$ to reach standard form, find the general solution, and then substitute $x=1$ and $y=0.$"
>}}

{{< fillin
  question="Solve the initial-value problem $(1+x^2)y'=y-1,\ y(0)=0$ by using integrating factors. Enter the solution as an expression in $x.$"
  answer="1-e^{\tan^{-1}x}"
  answerDisplay="$y=1-e^{\tan^{-1}x}$"
  hint="Divide by $1+x^2$ to reach standard form. The integral of $p(x)$ is an inverse trigonometric function, up to its sign."
>}}

{{< fillin
  question="Solve the initial-value problem $(2+x)y'=y+2+x,\ y(0)=0$ by using integrating factors. Enter the solution as an expression in $x.$"
  answer="(x+2)\ln(\frac{x+2}{2})"
  accept="(x+2)\ln\left|\frac{x+2}{2}\right|"
  answerDisplay="$y=(x+2)\ln\left(\tfrac{x+2}{2}\right)$"
  hint="Divide by $2+x$ to reach standard form, and simplify the right-hand side before you multiply by the integrating factor."
>}}

{{< fillin
  question="Solve the initial-value problem $\sqrt{x}\,y'=y+2x,\ y(0)=1$ by using integrating factors. Enter the solution as an expression in $x.$"
  answer="2e^{2\sqrt{x}}-2x-2\sqrt{x}-1"
  answerDisplay="$y=2e^{2\sqrt{x}}-2x-2\sqrt{x}-1$"
  hint="Divide by $\sqrt{x}$ to reach standard form. After you multiply by the integrating factor, substitute $u=\sqrt{x}$ and integrate by parts."
>}}

{{< fillin
  question="Solve the generic equation $y'=ax+y.$ Enter the general solution as an expression in $x$ and $a$ with the arbitrary constant $C.$"
  answer="Ce^{x}-a(x+1)"
  answerForm="general-solution"
  answerDisplay="$y=Ce^x-a(x+1)$"
  hint="Treat $a$ as a constant throughout, and integrate by parts."
>}}

{{< fillin
  question="Solve the generic equation $y'=ax+xy.$ Enter the general solution as an expression in $x$ and $a$ with the arbitrary constant $C.$"
  answer="Ce^{\frac{x^{2}}{2}}-a"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{x^2/2}-a$"
  hint="Treat $a$ as a constant throughout. After you multiply by the integrating factor, a substitution integrates the right-hand side."
>}}

{{< fillin
  question="Solve $y'-y=e^{kt}$ with the initial condition $y(0)=0.$ Assume $k\ne1.$ Enter the solution as an expression in $t$ and $k.$"
  answer="\frac{e^{kt}-e^{t}}{k-1}"
  answerDisplay="$y=\tfrac{e^{kt}-e^t}{k-1}$"
  hint="Treat $k$ as a constant. Combine the two exponentials on the right-hand side into one before you integrate."
>}}

### Solve applied problems involving first-order linear differential equations

{{< fillin
  question="A falling object of mass $m$ can reach terminal velocity when the drag force is proportional to its velocity, with proportionality constant $k.$ Set up the differential equation and solve for the velocity given an initial velocity of $0.$ Take the downward direction as positive. Enter $v(t)$ in terms of $g,$ $m,$ $k,$ and $t.$"
  answer="\frac{gm}{k}\left(1-e^{-\frac{kt}{m}}\right)"
  answerDisplay="$v(t)=\tfrac{gm}{k}\left(1-e^{-kt/m}\right)$"
  hint="Set the mass times the acceleration equal to the sum of the gravitational force and the drag force. With downward positive, the drag force on a falling object is negative."
>}}

{{< fillin
  question="A falling object of mass $m$ can reach terminal velocity when the drag force is proportional to its velocity, with proportionality constant $k.$ The object starts with an initial velocity of $0.$ Using your equation for its velocity, solve for the distance fallen. How long does it take to fall $5{,}000$ meters if the mass is $100$ kilograms, the acceleration due to gravity is $9.8\text{ m/s}^2$ and the proportionality constant is $4$? Enter the time in seconds. Round to three decimal places."
  answer="40.451"
  answerForm="decimal"
  answerDisplay="$40.451$ seconds"
  hint="Integrate the velocity to get the distance fallen, choosing the constant so that the distance is $0$ at $t=0.$ The equation for the time cannot be solved by algebra, so use a calculator or a computer."
>}}

{{< fillin
  question="A more accurate way to describe terminal velocity is that the drag force is proportional to the square of velocity, with a proportionality constant $k.$ Set up the differential equation for the velocity of a falling object of mass $m.$ What is the terminal velocity? Take the downward direction as positive. Enter the terminal velocity in terms of $g,$ $m,$ and $k.$"
  answer="\sqrt{\frac{gm}{k}}"
  accept="\frac{\sqrt{gmk}}{k}"
  answerDisplay="$\sqrt{\tfrac{gm}{k}}$"
  hint="Examine the limiting behavior: Does the velocity approach a value?"
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 4.5: First-Order Linear Equations](https://openstax.org/books/calculus-volume-2/pages/4-5-first-order-linear-equations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The three source figures are recreated as apfigure specs, the baseball as a circle with two seams. The graph of the current is drawn from the solution the example finds: the source’s graph leaves out the exponential term, so it starts near $-4.7$ instead of at the origin and its first peak is no higher than the others; the axes are lettered $t$ and $i,$ where the source has $x$ and $y,$ and the numbers of the $t$-axis stand below the curve. Equation numbers are dropped, and cross-references to numbered equations, figures, and examples are reworded to name the thing or point to it in place; where a reference in the source leads to a neighboring equation instead of the one its sentence describes (in the derivation of the solution formula, in the analysis of the first solved equation, and in the circuits passage and its example), it is worded here for the equation meant. The hint of the penny checkpoint names the racquetball example, where the source’s link leads to the example on standard form, and the hint of the circuit checkpoint names the equation of an $RC$ circuit, where the source’s link leads to that of an $LR$ circuit. In the analysis of the first solved equation an equals sign the source sets inside an exponent is set on the line; in the racquetball example the time is substituted in the last line, where the source leaves the variable; and in the circuit example the initial condition named in step 5 is corrected. A comma is added between the equation and the initial condition of the initial-value checkpoint. Each checkpoint is an interactive component, its parts asked one at a time; the penny checkpoint states its initial condition, the positive direction, and the value of $g$ to use. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. The exercises on whether an equation is linear ask only for the verdict, not the explanation, and one item of that kind was written for this page. The standard-form exercises ask for $p(x)$ and $q(x)$ separately. The answer printed for the integrating factor of the equation with the hyperbolic tangent is not an integrating factor, and the key is corrected. The family of solutions to draw, and the questions on which initial conditions change a solution’s behavior, on how varying $a$ changes it, and on what happens as $k$ approaches $1,$ are not asked; the exercise with $k$ states the assumption $k\ne1.$ The exercise on the time to fall $5{,}000$ meters carries the setting of the exercise before it, and works from the equation for the object’s velocity where the source says the equation for terminal velocity; the exercise on drag proportional to the square of velocity carries the exercise it builds on; the positive direction and the rounding instruction are added. The two exercises whose equations mix the variables $x$ and $t$ are not used. In the figure of the moving baseball the value of $g$ is written as a positive number, as the text uses it, with a note, and a missing period is supplied after the values of $p(t)$ and $q(t)$ in the racquetball example.</small>
