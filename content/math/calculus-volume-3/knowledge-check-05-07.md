---
title: 'Knowledge Check: Chapters 5–7'
description: >-
  A cumulative self-test covering multiple integration, vector calculus,
  and second-order differential equations — adapted from the Chapter
  Review Exercises of OpenStax Calculus Volume 3 and graded against the
  book's official Answer Key, corrected where the printed answer is wrong.
source_chapters: "5-7"
weight: 9
---

{{< callout type="info" >}}
  **Test yourself on Chapters 5–7.** The questions come from the source
  textbook's Chapter Review Exercises and are graded against the book's
  official Answer Key, corrected where the printed answer is wrong; the
  correction, and two exceptions to the source of the questions, in
  Sections 5.1 and 7.4, are described at the foot of the page. There are no hints — treat it like a
  test. Questions are grouped by the section they cover, so a miss tells
  you exactly which section to review.
{{< /callout >}}

*Typing an answer: type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line.*

## Chapter 5: Multiple Integration

### 5.1 Double Integrals over Rectangular Regions

{{< fillin
  question="Find the volume of the solid under the surface $z=x^3+y^3+xy$ and above the region $R=[0,1]\times[0,1].$"
  answer="\frac{3}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac34$"
>}}

### 5.2 Double Integrals over General Regions

{{< fillin
  question="Evaluate the integral $\displaystyle\iint_D\tfrac{y}{3x^2+1}\,dA,$ where $D=\{(x,y)\mid0\le x\le1,-x\le y\le x\}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
>}}

{{< fillin
  question="Evaluate the integral $\displaystyle\int_0^1\int_y^1xye^{x^2}\,dx\,dy.$"
  answer="\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac14$"
>}}

### 5.3 Double Integrals in Polar Coordinates

{{< fillin
  question="Find the area of the region enclosed by one petal of $r=\cos(4\theta).$ Enter the exact value."
  answer="\frac{\pi}{16}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{16}$"
>}}

### 5.4 Triple Integrals

{{< multiplechoice
  question="True or false? Fubini’s theorem can be extended to three dimensions, as long as $f$ is continuous in all variables."
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the integral $\displaystyle\iiint_R3y\,dV,$ where $R=\{(x,y,z)\mid0\le x\le1,0\le y\le x,0\le z\le\sqrt{9-y^2}\}.$ Round your answer to three decimal places."
  answer="1.475"
  answerForm="decimal"
  answerDisplay="$1.475$"
>}}

### 5.5 Triple Integrals in Cylindrical and Spherical Coordinates

{{< fillin
  question="Evaluate the integral $\displaystyle\int_0^{2\pi}\int_0^{\pi/2}\int_1^3\rho^2\sin(\varphi)\,d\rho\,d\varphi\,d\theta.$ Enter the exact value."
  answer="\frac{52\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{52}{3}\pi$"
>}}

### 5.6 Calculating Centers of Mass and Moments of Inertia

{{< fillin
  question="Find the center of mass of the region inside the circle with radius $1$ centered at the origin, in the first quadrant only, with the density function $\rho(x,y)=xy.$ Enter the exact coordinates of the center of mass as an ordered pair."
  answer="(\frac{8}{15},\frac{8}{15})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{8}{15},\tfrac{8}{15}\right)$"
>}}

*Source note:* The source does not say where the circle is centered.

{{< fillin
  question="Find the center of mass of the solid cone with radius $2$ and height $2$ whose base lies in the $xy$-plane, centered at the origin, and whose vertex is $(0,0,2),$ with the density function $\rho(x,y,z)=z.$ Enter the exact coordinates of the center of mass as an ordered triple."
  answer="(0,0,\frac{4}{5})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(0,0,\tfrac45\right)$"
>}}

*Source note:* The source calls the cone “inverted” and does not say where it lies. Its printed answer belongs to the cone described here.

{{< fillin
  question="Mount Holly, in the state of Michigan, is a landfill that was converted into a ski resort. The shape of Mount Holly can be approximated by a right circular cone of height $1{,}100$ ft and radius $6{,}000$ ft. If the compacted trash used to build Mount Holly on average has a weight density of $400$ lb/ft³ and is lifted from the level of the base, find the amount of work required to build the mountain. Enter the exact work in foot-pounds, as a number in scientific notation times $\pi.$"
  answer="1.452\pi\times10^{15}"
  answerDisplay="$1.452\pi\times10^{15}$ ft-lb"
>}}

*Source note:* The source says “density” for the weight density, and does not say from what level the trash is lifted.

{{< fillin
  question="The theorem of Pappus is a method for calculating volume using centroids. When a region $R$ is revolved around the $x$-axis, the volume is given by $V_x=2\pi A|\overline{y}|,$ where $A$ is the area of $R$ and $\overline{y}$ is the $y$-coordinate of its centroid. Consider the region bounded by $x^2+y^2=1$ and above $y=x+1.$ Find the volume when you revolve the region around the $x$-axis. Enter the exact value."
  answer="\frac{\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{3}$"
>}}

### 5.7 Change of Variables in Multiple Integrals

{{< multiplechoice
  question="True or false? The Jacobian of the transformation $x=u^2-2v,$ $y=3v-2uv$ is given by $-4u^2+6u+4v.$"
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

## Chapter 6: Vector Calculus

### 6.1 Vector Fields

{{< multiplechoice
  question="True or false? Vector field $\mathbf{F}(x,y)=x^2y\,\mathbf{i}+y^2x\,\mathbf{j}$ is conservative."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Draw the vector field $\mathbf{F}(x,y)=\tfrac{1}{2}\,\mathbf{i}+2x\,\mathbf{j}.$ Which graph shows this field?"
  mode="graph"
  answerIndex="2"
>}}
{"ariaLabel":"Arrows on a coordinate plane with x and y from −2 to 2, longer farther from the y-axis. To the right of the y-axis the arrows point right and up, and to the left of it they point left and up. They are shortest nearest the y-axis, and none starts on it.","xMin":-2.7,"xMax":2.7,"yMin":-2.7,"yMax":2.7,"unit":66,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"2x","Q":"1/2","xStep":0.8,"yStep":0.8,"scale":0.17,"xFrom":-2,"xTo":2,"yFrom":-2,"yTo":2},"xBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5]}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x and y from −2 to 2, longer farther from the y-axis. To the right of the y-axis the arrows point down and to the right, and to the left of it they point up and to the right. They are shortest nearest the y-axis, and none starts on it.","xMin":-2.7,"xMax":2.7,"yMin":-2.7,"yMax":2.7,"unit":66,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"1/2","Q":"-2x","xStep":0.8,"yStep":0.8,"scale":0.17,"xFrom":-2,"xTo":2,"yFrom":-2,"yTo":2},"xBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5]}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x and y from −2 to 2, longer farther from the y-axis. To the right of the y-axis the arrows point up and to the right, and to the left of it they point down and to the right. They are shortest nearest the y-axis, and none starts on it.","xMin":-2.7,"xMax":2.7,"yMin":-2.7,"yMax":2.7,"unit":66,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"1/2","Q":"2x","xStep":0.8,"yStep":0.8,"scale":0.17,"xFrom":-2,"xTo":2,"yFrom":-2,"yTo":2},"xBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5]}
===OPT===
{"ariaLabel":"Arrows on a coordinate plane with x and y from −2 to 2, longer farther from the y-axis. To the right of the y-axis the arrows point left and up, and to the left of it they point right and up. They are shortest nearest the y-axis, and none starts on it.","xMin":-2.7,"xMax":2.7,"yMin":-2.7,"yMax":2.7,"unit":66,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"-2x","Q":"1/2","xStep":0.8,"yStep":0.8,"scale":0.17,"xFrom":-2,"xTo":2,"yFrom":-2,"yTo":2},"xBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5]}
{{< /multiplechoice >}}

### 6.2 Line Integrals

{{< fillin
  question="Evaluate the integral $\int_Cx^2\,dy+(2x-3xy)\,dx$ along $C\text{: }y=\tfrac{1}{2}x$ from $(0,0)$ to $(4,2).$ Enter the exact value."
  answer="-\frac{16}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{16}{3}$"
>}}

{{< fillin
  question="Find the total mass of a thin wire in the shape of an upper semicircle centered at the origin with radius $\sqrt{2}$ and a density function of $\rho(x,y)=y+x^2.$ Enter the exact value."
  answer="4+\pi\sqrt{2}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\sqrt{2}(2\sqrt{2}+\pi)=4+\pi\sqrt{2}$"
>}}

*Source note:* The source does not say where the semicircle is centered. The density depends on the position of the wire, so the question states the center that the source’s answer requires.

### 6.3 Conservative Vector Fields

{{< multiplechoice
  question="Is the vector field $\mathbf{F}(x,y)=y\,\mathbf{i}+(x-2e^y)\,\mathbf{j}$ conservative?"
  answer="conservative"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The vector field $\mathbf{F}(x,y)=y\,\mathbf{i}+(x-2e^y)\,\mathbf{j}$ is conservative. Find the potential function $f$ such that $\mathbf{F}=\nabla f.$ Enter the potential function with no constant term."
  answer="xy-2e^{y}"
  accept="xy-2e^{y}+C"
  answerDisplay="$f(x,y)=xy-2e^y$"
>}}
{{< /followup >}}

{{< multiplechoice
  question="Is the vector field $\mathbf{F}(x,y,z)=(2xy+z^2)\,\mathbf{i}+(x^2+2yz)\,\mathbf{j}+(2xz+y^2)\,\mathbf{k}$ conservative?"
  answer="conservative"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The vector field $\mathbf{F}(x,y,z)=(2xy+z^2)\,\mathbf{i}+(x^2+2yz)\,\mathbf{j}+(2xz+y^2)\,\mathbf{k}$ is conservative. Find the potential function $f$ such that $\mathbf{F}=\nabla f.$ Enter the potential function with no constant term."
  answer="x^{2}y+y^{2}z+z^{2}x"
  accept="x^{2}y+y^{2}z+z^{2}x+C"
  answerDisplay="$f(x,y,z)=x^2y+y^2z+z^2x$"
>}}
{{< /followup >}}

### 6.4 Green’s Theorem

{{< fillin
  question="Use Green’s theorem to evaluate the integral $\int_C3y\,dx+(x+e^y)\,dy,$ where $C$ is a circle centered at the origin with radius $3,$ oriented counterclockwise. Enter the exact value."
  answer="-18\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$-18\pi$"
>}}

*Source note:* The source does not give this circle an orientation. The sign of the integral depends on it, so the question states the orientation that the source’s answer requires.

### 6.5 Divergence and Curl

{{< multiplechoice
  question="True or false? The divergence of a vector field is a vector field."
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the divergence of the vector field $\mathbf{F}(x,y,z)=e^x\,\mathbf{i}+e^{xy}\,\mathbf{j}+e^{xyz}\,\mathbf{k}.$"
  answer="e^{x}+xe^{xy}+xye^{xyz}"
  answerDisplay="$e^x+xe^{xy}+xye^{xyz}$"
>}}

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find the curl of the vector field $\mathbf{F}(x,y,z)=e^x\,\mathbf{i}+e^{xy}\,\mathbf{j}+e^{xyz}\,\mathbf{k}.$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle xze^{xyz},-yze^{xyz},ye^{xy}\rangle"
  answerDisplay="$xze^{xyz}\,\mathbf{i}-yze^{xyz}\,\mathbf{j}+ye^{xy}\,\mathbf{k}$"
>}}

### 6.6 Surface Integrals

{{< fillin
  question="Evaluate the integral $\iint_Sxy^2\,dS,$ where $S$ is surface $z=x^2-y,$ $0\le x\le1,$ $0\le y\le4.$ Enter the exact value."
  answer="\frac{32\sqrt{2}}{9}(3\sqrt{3}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac{32\sqrt{2}}{9}(3\sqrt{3}-1)$"
>}}

### 6.7 Stokes’ Theorem

{{< fillin
  question="Use Stokes’ theorem to evaluate $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=y\,\mathbf{i}+xyz\,\mathbf{j}-2zx\,\mathbf{k}$ and $S$ is the upward-facing paraboloid $z=x^2+y^2$ lying in cylinder $x^2+y^2=1,$ oriented upward. Enter the exact value."
  answer="-\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$-\pi$"
>}}

*Source note:* The source says only that the paraboloid is upward-facing, which may describe its shape or its normal vectors. The sign of the integral depends on the orientation, so the question states the one that the source’s answer requires.

### 6.8 The Divergence Theorem

{{< fillin
  question="Use the divergence theorem to evaluate $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=(2xy)\,\mathbf{i}+(-y^2)\,\mathbf{j}+(2z^3)\,\mathbf{k}$ and $S$ is the surface of the solid bounded by paraboloid $z=x^2+y^2$ and plane $z=2,$ oriented outward. Enter the exact value."
  answer="24\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$24\pi$"
>}}

{{< fillin
  question="Use the divergence theorem to compute the value of the flux integral over the unit sphere, oriented outward, with $\mathbf{F}(x,y,z)=3z\,\mathbf{i}+2y\,\mathbf{j}+2x\,\mathbf{k}.$ Enter the exact value."
  answer="\frac{8\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{8\pi}{3}$"
>}}

## Chapter 7: Second-Order Differential Equations

### 7.1 Second-Order Linear Equations

{{< multiplechoice
  question="True or false? If $y$ and $z$ are both solutions to $y''+2y'+y=0,$ then $y+z$ is also a solution."
  answer="true"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="True or false? $y=e^x\cos(3x)+e^x\sin(2x)$ is a solution to the second-order differential equation $y''+2y'+10=0.$"
  answer="false"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Classify the differential equation $y''-2y=0.$ What is its order?"
  answer="second order"
>}}
first order
second order
{{< /multiplechoice >}}

{{< multiplechoice
  question="Classify the differential equation $y''-2y=0.$ Determine whether it is linear and, if linear, whether it is homogeneous or nonhomogeneous."
  answer="linear and homogeneous"
>}}
linear and homogeneous
linear and nonhomogeneous
nonlinear
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find the characteristic equation of the differential equation $y''-2y=0.$ Enter an equation in $\lambda,$ which is typed as lambda."
  answer="\lambda^{2}-2=0"
  answerDisplay="$\lambda^2-2=0$"
>}}
{{< /followup >}}

{{< multiplechoice
  question="Classify the differential equation $\left(\tfrac{dy}{dt}\right)^2+yy'=1.$ What is its order?"
  answer="first order"
>}}
first order
second order
{{< /multiplechoice >}}

{{< multiplechoice
  question="Classify the differential equation $\left(\tfrac{dy}{dt}\right)^2+yy'=1.$ Determine whether it is linear and, if linear, whether it is homogeneous or nonhomogeneous."
  answer="nonlinear"
>}}
linear and homogeneous
linear and nonhomogeneous
nonlinear
{{< /multiplechoice >}}

{{< fillin
  question="Find the general solution to $y''+9y=0.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}\cos(3x)+c_{2}\sin(3x)"
  answerForm="general-solution"
  answerDisplay="$y=c_1\cos(3x)+c_2\sin(3x)$"
>}}

{{< fillin
  question="Find the solution to the initial-value problem $y''+4y'+6y=0,$ $y(0)=0,$ $y'(0)=\sqrt2.$ Enter the solution as an expression in $x.$"
  answer="e^{-2x}\sin(\sqrt{2}x)"
  answerDisplay="$y=e^{-2x}\sin(\sqrt2\,x)$"
>}}

{{< fillin
  question="Find the solution to the boundary-value problem $4y'=-6y+2y'',$ $y(0)=0,$ $y(1)=1.$ Enter the solution as an expression in $x,$ with exact coefficients."
  answer="\frac{e^{1-x}}{e^{4}-1}(e^{4x}-1)"
  answerDisplay="$y=\tfrac{e^{1-x}}{e^4-1}(e^{4x}-1)$"
>}}

### 7.2 Nonhomogeneous Linear Equations

{{< fillin
  question="Find the general solution to $y''-2y'+10y=4x.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{x}\cos(3x)+c_{2}e^{x}\sin(3x)+\frac{2}{5}x+\frac{2}{25}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^x\cos(3x)+c_2e^x\sin(3x)+\tfrac25x+\tfrac{2}{25}$"
>}}

{{< fillin
  question="Find the general solution to $y''+5y'+4y=x+e^{2x}.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{-x}+c_{2}e^{-4x}+\frac{x}{4}+\frac{e^{2x}}{18}-\frac{5}{16}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{-x}+c_2e^{-4x}+\tfrac{x}{4}+\tfrac{e^{2x}}{18}-\tfrac{5}{16}$"
>}}

{{< fillin
  question="Find the general solution to $y''-x^2=-3y'-\tfrac94y+3x.$ Enter the general solution as an expression in $x$ with the arbitrary constants $c_1$ and $c_2.$"
  answer="c_{1}e^{(-3/2)x}+c_{2}xe^{(-3/2)x}+\frac{4}{9}x^{2}+\frac{4}{27}x-\frac{16}{27}"
  answerForm="general-solution"
  answerDisplay="$y=c_1e^{(-3/2)x}+c_2xe^{(-3/2)x}+\tfrac49x^2+\tfrac{4}{27}x-\tfrac{16}{27}$"
>}}

### 7.3 Applications

*To enter $\theta_0,$ type theta_0.*

{{< fillin
  question="The motion of a swinging pendulum for small angles $\theta$ can be approximated by $\tfrac{d^2\theta}{dt^2}+\tfrac{g}{L}\theta=0,$ where $\theta$ is the angle the pendulum makes with respect to a vertical line, $g$ is the acceleration resulting from gravity, and $L$ is the length of the pendulum. Solve the differential equation to find the equation describing the angle of the pendulum at time $t,$ assuming an initial displacement of $\theta_0$ and an initial velocity of zero. Enter the angle $\theta(t)$ as an expression in $t,$ in terms of $\theta_0,$ $g,$ and $L.$"
  answer="\theta_{0}\cos(\sqrt{\frac{g}{L}}t)"
  answerDisplay="$\theta(t)=\theta_0\cos\left(\sqrt{\tfrac{g}{L}}\,t\right)$"
>}}

*Source note:* Two letters in the source’s printed answer are misprinted, so that as written it does not depend on $t;$ the answer graded here does.

{{< fillin
  question="An opera singer is attempting to shatter a glass by singing a particular note. The vibrations of the glass can be modeled by $y''+ay=0,$ where $a>0$ determines the natural frequency of the glass, and the singer is forcing the vibrations at $\cos(bt).$ For what positive value of $b$ would the singer be able to break that glass? (Note: in order for the glass to break, the oscillations would need to get higher and higher.) Enter $b$ in terms of $a.$"
  answer="\sqrt{a}"
  answerDisplay="$b=\sqrt a$"
>}}

### 7.4 Series Solutions of Differential Equations

{{< fillin
  question="Let $y=\sum_{n=0}^{\infty}a_nx^n$ be the power series solution of the differential equation $y'-2xy=0$ with $a_0=1.$ What is the coefficient $a_8?$ Enter the exact value."
  answer="\frac{1}{24}"
  answerForm="decimal-or-fraction"
  answerDisplay="$a_8=\tfrac{1}{24}$"
>}}

{{< fillin
  question="Let $y=\sum_{n=0}^{\infty}a_nx^n$ be the power series solution of the differential equation $y''-xy'-y=0$ with $a_0=0$ and $a_1=1.$ What is the coefficient $a_7?$ Enter the exact value."
  answer="\frac{1}{105}"
  answerForm="decimal-or-fraction"
  answerDisplay="$a_7=\tfrac{1}{105}$"
>}}

---

<small>This knowledge check is adapted from the Chapter 5–7 [Chapter Review Exercises](https://openstax.org/books/calculus-volume-3/pages/5-review-exercises) of Calculus Volume 3 by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: the review exercises for which the source prints an answer are converted to interactive exercises with instant feedback and grouped under the section each one tests, where the source prints one mixed set per chapter. True-or-false statements are multiple choices, and the proof or counterexample the source asks for is not asked. Exercises with several answers are split into one question per answer: the divergence and the curl of one field; and the exercises that classify a differential equation, into its order, its class (linear and homogeneous, linear and nonhomogeneous, or nonlinear), and, where the source’s instruction calls for one, its characteristic equation, asked once the class is right. Whether an equation that is not linear is homogeneous is not asked. The exercises that ask whether a field is conservative and, if so, for a potential function are asked in two steps, and a potential function is entered with no constant term. The drawing of the vector field $\tfrac12\,\mathbf i+2x\,\mathbf j$ is a choice among four graphs: one recreates the source’s answer, with its vertical axis numbered correctly and its arrows drawn longer, on a wider grid that has no arrow on the axes, with a few left out where they would cross a number, and the other three are drawn for this page. Added because the source leaves them unstated: the center of the quarter circle and of the semicircular wire, the orientation of the circle in the Green’s theorem question and of the paraboloid in the Stokes’ theorem question, the outward orientation of the two closed surfaces of Section 6.8, and, in the Mount Holly question, that the density is a weight density and that the trash is lifted from the level of the base. The cone of Section 5.6, which the source calls inverted without placing it, is described as the cone its printed answer belongs to. The surface in the first question of Section 6.8 is described as the surface of the solid that the paraboloid and the plane bound. The theorem of Pappus is stated for the $x$-axis only, with $\bar y$ named as the centroid’s coordinate. “If possible” is dropped from the initial-value and boundary-value problems. The question on the singer asks for the positive value of $b$ and says that $a$ determines the natural frequency, where the source says that $a$ represents it. Instructions on the form of an answer (exact values, rounding, the variable and the constants of a solution, the letter of a characteristic equation) and lines on how to type a vector, a subscript, and a Greek letter are added. Corrections: two misprinted letters in the source’s answer for the pendulum are corrected, with a note in place; a comma misplaced under the radical in the wire’s radius and a stray word in the instruction on conservative fields are set right. The two exceptions to the source of the questions are Sections 5.1 and 7.4, which no review exercise with a printed answer tests, and whose pages already ask every end-of-section exercise that has one. The question of Section 5.1 takes an exercise of that section on the functions $x^n+y^n+xy,$ for which the source prints a formula in $n,$ and asks it for one value of $n$; the two questions of Section 7.4 each take an exercise of that section and ask for one coefficient of the series the source prints as its answer, with the starting values stated. Not included: the solid bounded by $x^2+y^2=16,$ $z=1,$ and $z+x=2,$ whose planes cross inside the cylinder, so that the printed answer is not the volume of a solid; and the cubic fit to the temperatures of Earth’s layers, which needs a regression on data points the exercise does not fix.</small>
