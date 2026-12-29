---
title: Impulse and Collisions
description: >-
  Impulse as a force acting over a time interval, average force, the
  impulse-momentum theorem, forces in collisions, and Newton’s second law in
  terms of momentum — adapted from OpenStax University Physics Volume 1,
  Section 9.2.
source_section: "9.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain what an impulse is, physically
- Describe what an impulse does
- Relate impulses to collisions
- Apply the impulse-momentum theorem to solve problems
{{< /callout >}}

We have defined momentum to be the product of mass and velocity. Therefore, if an object’s velocity should change (due to the application of a force on the object), then necessarily, its momentum changes as well. This indicates a connection between momentum and force. The purpose of this section is to explore and describe that connection.

Suppose you apply a force on a free object for some amount of time. Clearly, the larger the force, the larger the object’s change of momentum will be. Alternatively, the more time you spend applying this force, again the larger the change of momentum will be, as depicted in the figure below. The amount by which the object’s motion changes is therefore proportional to the magnitude of the force, and also to the time interval over which the force is applied.

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Soccer" kind="diagram" eager="true" alt="Two soccer balls, one above the other. To the left of the upper ball, a red arrow points right, toward the ball, and is labeled vector F, t₀; to its right, a blue arrow points right, away from the ball, and is labeled Δ vector p. To the left of the lower ball, a red arrow of the same length points right and is labeled vector F, 2t₀; to its right, a blue arrow twice as long as the upper one points right and is labeled 2 Δ vector p." >}}
The change in momentum of an object is proportional to the length of time during which the force is applied. If a force is exerted on the lower ball for twice as long as on the upper ball, then the change in the momentum of the lower ball is twice that of the upper ball.
{{< /mediafigure >}}

Mathematically, if a quantity is proportional to two (or more) things, then it is proportional to the product of those things. The product of a force and a time interval (over which that force acts) is called **impulse**, and is given the symbol $\vec{\mathbf{J}}$.

{{< titledbox title="Impulse" >}}
Let $\vec{\mathbf{F}}(t)$ be the force applied to an object over some differential time interval $dt$ (shown in the figure below). The resulting impulse on the object is defined as

$$d\vec{\mathbf{J}} = \vec{\mathbf{F}}(t)\,dt$$
{{< /titledbox >}}

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Impulse" kind="diagram" alt="A hand holds a tennis racquet upright, with a tennis ball against the right side of its strings. A red arrow crosses the racquet from the left, points right, and ends at the ball; it is labeled vector F dt. A blue arrow starts at the right side of the ball and points right, away from the racquet; it is labeled d vector J." >}}
A force applied by a tennis racquet to a tennis ball over a time interval generates an impulse acting on the ball.
{{< /mediafigure >}}

The total impulse over the interval $t_\text{f} - t_\text{i}$ is

{{< equationbox >}}
$$\vec{\mathbf{J}} = \int_{t_\text{i}}^{t_\text{f}} d\vec{\mathbf{J}} \quad \text{or} \quad \vec{\mathbf{J}} \equiv \int_{t_\text{i}}^{t_\text{f}} \vec{\mathbf{F}}(t)\,dt$$
{{< /equationbox >}}

The definition of the impulse $d\vec{\mathbf{J}}$ and the equation for the total impulse together say that when a force is applied for an infinitesimal time interval $dt$, it causes an infinitesimal impulse $d\vec{\mathbf{J}}$, and the total impulse given to the object is defined to be the sum (integral) of all these infinitesimal impulses.

To calculate the impulse using the equation for the total impulse, we need to know the force function $F(t)$, which we often don’t. However, a result from calculus is useful here: Recall that the average value of a function over some interval is calculated by

$$f(x)_\text{ave} = \frac{1}{\Delta x}\int_{x_\text{i}}^{x_\text{f}} f(x)\,dx$$

where $\Delta x = x_\text{f} - x_\text{i}$. Applying this to the time-dependent force function, we obtain

$$\vec{\mathbf{F}}_\text{ave} = \frac{1}{\Delta t}\int_{t_\text{i}}^{t_\text{f}} \vec{\mathbf{F}}(t)\,dt$$

Therefore, from the equation for the total impulse,

{{< equationbox >}}
$$\vec{\mathbf{J}} = \vec{\mathbf{F}}_\text{ave}\,\Delta t$$
{{< /equationbox >}}

The idea here is that you can calculate the impulse on the object even if you don’t know the details of the force as a function of time; you only need the average force. In fact, though, the process is usually reversed: You determine the impulse (by measurement or calculation) and then calculate the average force that caused that impulse.

To calculate the impulse, a useful result follows from writing the force in the equation for the total impulse as $\vec{\mathbf{F}}(t) = m\vec{\mathbf{a}}(t)$:

$$\begin{aligned} \vec{\mathbf{J}} &= \int_{t_\text{i}}^{t_\text{f}} \vec{\mathbf{F}}(t)\,dt = m\int_{t_\text{i}}^{t_\text{f}} \vec{\mathbf{a}}(t)\,dt \\[6pt] &= m\left[\vec{\mathbf{v}}(t_\text{f}) - \vec{\mathbf{v}}_\text{i}\right] \end{aligned}$$

For a constant force $\vec{\mathbf{F}}_\text{ave} = \vec{\mathbf{F}} = m\vec{\mathbf{a}}$, this simplifies to

$$\begin{aligned} \vec{\mathbf{J}} &= m\vec{\mathbf{a}}\,\Delta t = m\vec{\mathbf{v}}_\text{f} - m\vec{\mathbf{v}}_\text{i} \\ &= m(\vec{\mathbf{v}}_\text{f} - \vec{\mathbf{v}}_\text{i}) \end{aligned}$$

That is,

$$\vec{\mathbf{J}} = m\,\Delta\vec{\mathbf{v}}$$

Note that the integral form, the equation for the total impulse, applies to constant forces as well; in that case, since the force is independent of time, it comes out of the integral, which can then be trivially evaluated.

**Example.** *The Arizona Meteor Crater.* Approximately 50,000 years ago, a large (radius of 25 m) iron-nickel meteorite collided with Earth at an estimated speed of $1.28 \times 10^{4}$ m/s in what is now the northern Arizona desert, in the United States. The impact produced a crater that is still visible today (shown in the figure below); it is approximately 1200 m (three-quarters of a mile) in diameter, 170 m deep, and has a rim that rises 45 m above the surrounding desert plain. Iron-nickel meteorites typically have a density of $\rho$ = 7970 kg/m³. Use impulse considerations to estimate the average force and the maximum force that the meteor applied to Earth during the impact.

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Barringer" kind="photo" alt="An aerial photograph of a wide, bowl-shaped crater in a dry, nearly level plain. The walls are steep and grooved, the far wall shows dark bands of rock, and the right side lies in shadow. A small group of buildings and a parking lot, reached by a paved road, stand on the near rim and look tiny beside the crater." >}}
The Arizona Meteor Crater in Flagstaff, Arizona (often referred to as the Barringer Crater after the person who first suggested its origin and whose family owns the land). (credit: modification of work by “Shane.torgerson”/Wikimedia Commons)
{{< /mediafigure >}}

*Source note:* the crater is about 37 miles east of Flagstaff ([Barringer Crater Company](https://barringercrater.com/faq)). D. M. Barringer was not the first to consider an impact: the geologist G. K. Gilbert had visited the crater in 1891 to test that hypothesis, among others ([The Crater](https://barringercrater.com/the-crater)).

**Strategy.** It is conceptually easier to reverse the question and calculate the force that Earth applied on the meteor in order to stop it. Therefore, we’ll calculate the force on the meteor and then use Newton’s third law to argue that the force from the meteor on Earth was equal in magnitude and opposite in direction.

Using the given data about the meteor, and making reasonable guesses about the shape of the meteor and impact time, we first calculate the impulse using the equation $\vec{\mathbf{J}} = m\,\Delta\vec{\mathbf{v}}$. We then use the relationship between force and impulse $\vec{\mathbf{J}} = \vec{\mathbf{F}}_\text{ave}\,\Delta t$ to estimate the average force during impact. Next, we choose a reasonable force function for the impact event, calculate the average value of that function with the integral for $\vec{\mathbf{F}}_\text{ave}$ above, and set the resulting expression equal to the calculated average force. This enables us to solve for the maximum force.

**Solution.** Define upward to be the $+y$-direction. For simplicity, assume the meteor is traveling vertically downward prior to impact. In that case, its initial velocity is $\vec{\mathbf{v}}_\text{i} = -v_\text{i}\hat{\mathbf{j}}$, and the force Earth exerts on the meteor points upward, $\vec{\mathbf{F}}(t) = +F(t)\hat{\mathbf{j}}$. The situation at $t = 0$ is depicted below.

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Meteor_img" kind="diagram" alt="An x-axis pointing right and a y-axis pointing up. A block of ground below the x-axis is shaded and labeled Earth. A round rock labeled Meteor rests on the x-axis at the origin. From the center of the rock, a red arrow points up along the y-axis and is labeled vector F of t, and a blue arrow points down into the ground and is labeled vector p₀ = m vector v₀." >}}
{{< /mediafigure >}}

*Source note:* the drawing’s $\vec{\mathbf{v}}_0$ is the velocity that the text calls $\vec{\mathbf{v}}_\text{i}$.

The average force during the impact is related to the impulse by

$$\vec{\mathbf{F}}_\text{ave} = \frac{\vec{\mathbf{J}}}{\Delta t}$$

From the equation that relates the impulse to the change of velocity, $\vec{\mathbf{J}} = m\,\Delta\vec{\mathbf{v}}$, so we have

$$\vec{\mathbf{F}}_\text{ave} = \frac{m\,\Delta\vec{\mathbf{v}}}{\Delta t}$$

The mass is equal to the product of the meteor’s density and its volume:

$$m = \rho V$$

If we assume (guess) that the meteor was roughly spherical, we have

$$V = \frac{4}{3}\pi R^{3}$$

Thus we obtain

$$\vec{\mathbf{F}}_\text{ave} = \frac{\rho V\,\Delta\vec{\mathbf{v}}}{\Delta t} = \frac{\rho\left(\frac{4}{3}\pi R^{3}\right)(\vec{\mathbf{v}}_\text{f} - \vec{\mathbf{v}}_\text{i})}{\Delta t}$$

The problem says the velocity at impact was $-1.28 \times 10^{4}\ \text{m/s}\ \hat{\mathbf{j}}$ (the final velocity is zero); also, we guess that the primary impact lasted about $t_\text{max}$ = 2 s. Substituting these values gives

$$\begin{aligned} \vec{\mathbf{F}}_\text{ave} &= \frac{\left(7{,}970\ \frac{\text{kg}}{\text{m}^{3}}\right)\left[\frac{4}{3}\pi(25\ \text{m})^{3}\right]}{2\ \text{s}} \\[6pt] &\quad \times \left[0\ \frac{\text{m}}{\text{s}} - \left(-1.28 \times 10^{4}\ \frac{\text{m}}{\text{s}}\ \hat{\mathbf{j}}\right)\right] \\[6pt] &= +(3.34 \times 10^{12}\ \text{N})\hat{\mathbf{j}} \end{aligned}$$

This is the average force applied during the collision. Notice that this force vector points in the same direction as the change of velocity vector $\Delta\vec{\mathbf{v}}$.

Next, we calculate the maximum force. The impulse is related to the force function by

$$\vec{\mathbf{J}} = \int_{t_\text{i}}^{t_\text{max}} \vec{\mathbf{F}}(t)\,dt$$

We need to make a reasonable choice for the force as a function of time. We define $t = 0$ to be the moment the meteor first touches the ground. Then we assume the force is a maximum at impact, and rapidly drops to zero. A function that does this is

$$F(t) = F_\text{max}\,e^{-t^{2}/(2\tau^{2})}$$

(The parameter $\tau$ represents how rapidly the force decreases to zero.) The average force is

$$F_\text{ave} = \frac{1}{\Delta t}\int_{0}^{t_\text{max}} F_\text{max}\,e^{-t^{2}/(2\tau^{2})}\,dt$$

where $\Delta t = t_\text{max} - 0\ \text{s}$. Since we already have a numeric value for $F_\text{ave}$, we can use the result of the integral to obtain $F_\text{max}$.

Choosing $\tau = \frac{1}{e}t_\text{max}$ (this is a common choice, as you will see in later chapters), and guessing that $t_\text{max}$ = 2 s, this integral evaluates to

$$F_\text{ave} = 0.458\,F_\text{max}$$

Thus, the maximum force has a magnitude of

$$\begin{aligned} 0.458\,F_\text{max} &= 3.338 \times 10^{12}\ \text{N} \\ F_\text{max} &= 7.29 \times 10^{12}\ \text{N} \end{aligned}$$

The complete force function, including the direction, is

$$\vec{\mathbf{F}}(t) = (7.29 \times 10^{12}\ \text{N})\,e^{-e^{2}t^{2}/(8\ \text{s}^{2})}\,\hat{\mathbf{j}}$$

This is the force Earth applied to the meteor; by Newton’s third law, the force the meteor applied to Earth is

$$\vec{\mathbf{F}}(t) = -(7.29 \times 10^{12}\ \text{N})\,e^{-e^{2}t^{2}/(8\ \text{s}^{2})}\,\hat{\mathbf{j}}$$

which is the answer to the original question.

*Source note:* the source prints $3.33 \times 10^{12}$ N for the average force and works the maximum force from it, $7.27 \times 10^{12}$ N; the data give $3.338 \times 10^{12}$ N, which rounds to $3.34 \times 10^{12}$ N, and a maximum of $7.29 \times 10^{12}$ N. The source also prints the exponent of the complete force function as $-t^{2}/(8\ \text{s}^{2})$; with $\tau = \frac{1}{e}t_\text{max}$ and $t_\text{max}$ = 2 s, $2\tau^{2} = (8\ \text{s}^{2})/e^{2}$, which gives the exponent printed here. The guess of 2 s is far too long: with this force function the meteor would travel about 7.4 km while it stopped, and the crater is 170 m deep. A shorter time makes both forces larger.

**Significance.** The graph of this function contains important information. Let’s graph (the magnitude of) both this function and the average force together (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_ImpGraph" kind="diagram" alt="A graph titled Meteor Impact Force, vector F of t and Average Force. The horizontal axis is Time in seconds, from 0 to 2; the vertical axis is Force in newtons, labeled from 0 to 7 × 10¹². A solid blue curve labeled vector F of t starts between 7 and 8 × 10¹² and falls to nearly zero at 2 seconds. A dashed red horizontal line labeled Average Force stands halfway between 3 and 4 × 10¹². The area under each is shaded, blue under the curve and red under the line, and a note with two arrows, one to each shaded area, says These areas are equal." >}}
A graph of the average force (in red) and the force as a function of time (blue) of the meteor impact. The areas under the curves are equal to each other, and are numerically equal to the applied impulse.
{{< /mediafigure >}}

*Source note:* the graph is drawn about 5 percent higher than the results of this example: its curve starts near $7.7 \times 10^{12}$ N and its average force stands at $3.5 \times 10^{12}$ N, where the example finds $7.29 \times 10^{12}$ N and $3.34 \times 10^{12}$ N.

Notice that the area under each plot has been filled in. For the plot of the (constant) force $F_\text{ave}$, the area is a rectangle, corresponding to $F_\text{ave}\,\Delta t = J$. As for the plot of $F(t)$, recall from calculus that the area under the plot of a function is numerically equal to the integral of that function, over the specified interval; so here, that is $\int_{0}^{t_\text{max}} F(t)\,dt = J$. Thus, the areas are equal, and both represent the impulse that the meteor applied to Earth during the two-second impact. The average force on Earth sounds like a huge force, and it is. Nevertheless, Earth barely noticed it. The acceleration Earth obtained was just

$$\begin{aligned} \vec{\mathbf{a}} &= \frac{-\vec{\mathbf{F}}_\text{ave}}{M_\text{Earth}} = \frac{-(3.338 \times 10^{12}\ \text{N})\hat{\mathbf{j}}}{5.97 \times 10^{24}\ \text{kg}} \\[6pt] &= -\left(5.6 \times 10^{-13}\ \frac{\text{m}}{\text{s}^{2}}\right)\hat{\mathbf{j}} \end{aligned}$$

which is completely immeasurable. That said, the impact created seismic waves that nowadays could be detected by modern monitoring equipment.

**Example.** *The Benefits of Impulse.* A car traveling at 27 m/s collides with a building. The collision with the building causes the car to come to a stop in approximately 1 second. The driver, who weighs 860 N, is protected by a combination of a variable-tension seatbelt and an airbag (shown in the figure below). (In effect, the driver collides with the seatbelt and airbag and *not* with the building.) The airbag and seatbelt slow his velocity, such that he comes to a stop in approximately 2.5 s. (a) What average force does the driver experience during the collision? (b) Without the seatbelt and airbag, his collision time (with the steering wheel) would have been approximately 0.20 s. What force would he experience in this case?

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Airbag" kind="diagram" alt="Two side views of a car and its belted driver, on either side of a gray wall labeled Collision. Left, labeled Before: the undamaged car touches the wall, the driver sits upright, and a green arrow pointing right, toward the wall, is labeled vector v sub i = (27 m/s) i hat. Right, labeled After: the front of the car is crumpled, the driver leans forward into an inflated airbag, a red arrow from the driver’s chest points left and is labeled minus vector F, and a label reads vector v sub f = 0." >}}
The motion of a car and its driver at the instant before and the instant after colliding with the wall. The restrained driver experiences a large backward force from the seatbelt and airbag, which causes his velocity to decrease to zero. (The forward force from the seatbelt is much smaller than the backward force, so we neglect it in the solution.)
{{< /mediafigure >}}

*Source note:* the arrow that the drawing labels $-\vec{\mathbf{F}}$ is the force that the solution calls $\vec{\mathbf{F}}$.

**Strategy.** We are given the driver’s weight, his initial and final velocities, and the time of collision; we are asked to calculate a force. Impulse seems the right way to tackle this; we can combine the equations $\vec{\mathbf{J}} = \vec{\mathbf{F}}_\text{ave}\,\Delta t$ and $\vec{\mathbf{J}} = m\,\Delta\vec{\mathbf{v}}$.

**Solution.** (a) Define the $+x$-direction to be the direction the car is initially moving. We know

$$\vec{\mathbf{J}} = \vec{\mathbf{F}}\,\Delta t$$

and

$$\vec{\mathbf{J}} = m\,\Delta\vec{\mathbf{v}}$$

Since $J$ is equal to both those things, they must be equal to each other:

$$\vec{\mathbf{F}}\,\Delta t = m\,\Delta\vec{\mathbf{v}}$$

We need to convert this weight to the equivalent mass, expressed in SI units:

$$\frac{860\ \text{N}}{9.8\ \text{m/s}^{2}} = 87.8\ \text{kg}$$

Remembering that $\Delta\vec{\mathbf{v}} = \vec{\mathbf{v}}_\text{f} - \vec{\mathbf{v}}_\text{i}$, and noting that the final velocity is zero, we solve for the force:

$$\begin{aligned} \vec{\mathbf{F}} &= m\,\frac{0 - v_\text{i}\hat{\mathbf{i}}}{\Delta t} \\[6pt] &= (87.755\ \text{kg})\left(\frac{-(27\ \text{m/s})\hat{\mathbf{i}}}{2.5\ \text{s}}\right) \\[6pt] &= -(948\ \text{N})\hat{\mathbf{i}} \end{aligned}$$

The negative sign implies that the force slows him down. For perspective, this is about 1.1 times his own weight.

(b) Same calculation, just the different time interval:

$$\begin{aligned} \vec{\mathbf{F}} &= (87.755\ \text{kg})\left(\frac{-(27\ \text{m/s})\hat{\mathbf{i}}}{0.20\ \text{s}}\right) \\[6pt] &= -(11{,}847\ \text{N})\hat{\mathbf{i}} \end{aligned}$$

which is about 14 times his own weight. Big difference!

*Source note:* the source works both forces from the mass rounded to 87.8 kg and prints 11,853 N for the second one. Here the mass is printed with the digits that are carried where the forces are computed, and the second force is 11,847 N; the first is the same.

**Significance.** You see that the value of an airbag is how greatly it reduces the force on the vehicle occupants. For this reason, they have been required on all passenger vehicles in the United States since 1991, and have been commonplace throughout Europe and Asia since the mid-1990s. The change of momentum in a crash is the same, with or without an airbag; the force, however, is vastly different.

*Source note:* the two stopping times of this example do not fit a driver held in the car: slowing steadily, the car goes 13.5 m while it stops in 1 s, and a driver who stops in 2.5 s goes 34 m. The forces found are those of the times given. The paragraph above gives 1991 for the airbag requirement in the United States; airbags for the front seats are required in passenger cars made on or after September 1, 1997, and in light trucks made on or after September 1, 1998 ([49 CFR 571.208](https://www.law.cornell.edu/cfr/text/49/571.208)).

## Effect of Impulse

Since an impulse is a force acting for some amount of time, it causes an object’s motion to change. Recall the equation that relates the impulse to the change of velocity:

$$\vec{\mathbf{J}} = m\,\Delta\vec{\mathbf{v}}$$

Because $m\vec{\mathbf{v}}$ is the momentum of a system, $m\,\Delta\vec{\mathbf{v}}$ is the *change* of momentum $\Delta\vec{\mathbf{p}}$. This gives us the following relation, called the **impulse-momentum theorem** (or relation).

{{< titledbox title="Impulse-Momentum Theorem" >}}
An impulse applied to a system changes the system’s momentum, and that change of momentum is exactly equal to the impulse that was applied:

$$\vec{\mathbf{J}} = \Delta\vec{\mathbf{p}}$$
{{< /titledbox >}}

*Source note:* the impulse in this theorem is that of the net external force. The impulse of one force alone equals the change of momentum only where the other forces are balanced or small enough to neglect, as the weight of the phone is in an example below.

The impulse-momentum theorem is depicted graphically in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Impmomth" kind="diagram" alt="Four rows of arrows, each with a line of text at its right. First row: a soccer ball moving right, with an arrow labeled vector J pointing down and to the right toward it. Second row: vector p sub i and vector J, placed tail to head, equal vector p sub f. Third row: vector J equals vector p sub f minus vector p sub i, which equals Δ vector p. Fourth row: the soccer ball with arrows labeled vector v sub f and vector p sub f, both pointing right and slightly down." longdesc="First row, with the text Ball receives impulse: at the left of a soccer ball, an orange arrow labeled vector J points down and to the right, toward the ball. At the right of the ball, a green arrow labeled vector v sub i and a shorter blue arrow labeled vector p sub i both point right. Second row, with the text Impulse is added to initial momentum: the blue arrow vector p sub i points right, and the orange arrow vector J starts at its head and points down and to the right. After an equals sign, a longer blue arrow labeled vector p sub f points right and down. Third row, with the text so change in momentum equals the impulse: the orange arrow vector J, an equals sign, then the blue arrow vector p sub f with a short blue arrow pointing left from its head, together labeled vector p sub f minus vector p sub i, another equals sign, and an orange arrow labeled Δ vector p that is identical to vector J. Fourth row, with the text After impulse ball has final momentum: the soccer ball, with a green arrow labeled vector v sub f and a shorter blue arrow labeled vector p sub f at its right, both pointing right and slightly down." >}}
Illustration of impulse-momentum theorem. (a) A ball with initial velocity $\vec{\mathbf{v}}_0$ and momentum $\vec{\mathbf{p}}_0$ receives an impulse $\vec{\mathbf{J}}$. (b) This impulse is added vectorially to the initial momentum. (c) Thus, the impulse equals the change in momentum, $\vec{\mathbf{J}} = \Delta\vec{\mathbf{p}}$. (d) After the impulse, the ball moves off with its new momentum $\vec{\mathbf{p}}_\text{f}$.
{{< /mediafigure >}}

*Source note:* the caption’s parts (a) to (d) are the four rows of the drawing, from top to bottom, and its $\vec{\mathbf{v}}_0$ and $\vec{\mathbf{p}}_0$ are the vectors that the drawing labels $\vec{\mathbf{v}}_\text{i}$ and $\vec{\mathbf{p}}_\text{i}$. The arrows are not drawn to one scale: placed tail to head, the arrows drawn for $\vec{\mathbf{p}}_\text{i}$ and $\vec{\mathbf{J}}$ reach farther to the right than the arrow drawn for $\vec{\mathbf{p}}_\text{f}$. The equations beside them are right.

There are two crucial concepts in the impulse-momentum theorem:

1. Impulse is a vector quantity; an impulse of, say, $-(10\ \text{N}\cdot\text{s})\hat{\mathbf{i}}$ is very different from an impulse of $+(10\ \text{N}\cdot\text{s})\hat{\mathbf{i}}$; they cause completely opposite changes of momentum.
2. An impulse does not cause momentum; rather, it causes a *change* in the momentum of an object. Thus, you must subtract the initial momentum from the final momentum, and—since momentum is also a vector quantity—you must take careful account of the signs of the momentum vectors.

The most common questions asked in relation to impulse are to calculate the applied force, or the change of velocity that occurs as a result of applying an impulse. The general approach is the same.

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Impulse-Momentum Theorem.*

1. Express the impulse as force times the relevant time interval.
2. Express the impulse as the change of momentum, usually $m\,\Delta v$.
3. Equate these and solve for the desired quantity.
{{< /callout >}}

**Example.** *Moving the Enterprise.* When Captain Picard commands, “Take us out,” the starship *Enterprise* (shown in the figure below) starts from rest to a final speed of $v_\text{f}$ = $7.5 \times 10^{7}$ m/s. Assuming this maneuver is completed in 60 s, what average force did the impulse engines apply to the ship?

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Enterprise" kind="diagram" alt="An illustration of a white starship against a black sky full of stars. The front of the ship, at the right, is a broad, flat disk. A narrower hull runs back from it, and two long, slender engine pods are attached to the hull, the nearer one on an upward-slanting strut." >}}
The fictional starship *Enterprise* from the Star Trek adventures operated on so-called “impulse engines” that combined matter with antimatter to produce energy.
{{< /mediafigure >}}

**Strategy.** We are asked for a force; we know the initial and final speeds (and hence the change in speed), and we know the time interval over which this all happened. In particular, we know the amount of time that the force acted. This suggests using the impulse-momentum relation. To use that, though, we need the mass of the *Enterprise*. An internet search gives a best estimate of the mass of the *Enterprise* (in the 2009 movie) as $2 \times 10^{9}$ kg.

**Solution.** Because this problem involves only one direction (i.e., the direction of the force applied by the engines), we only need the scalar form of the impulse-momentum theorem, which is

$$\Delta p = J$$

with

$$\Delta p = m\,\Delta v$$

and

$$J = F\,\Delta t$$

Equating these expressions gives

$$F\,\Delta t = m\,\Delta v$$

Solving for the magnitude of the force and inserting the given values leads to

$$\begin{aligned} F &= \frac{m\,\Delta v}{\Delta t} \\[6pt] &= \frac{(2 \times 10^{9}\ \text{kg})(7.5 \times 10^{7}\ \text{m/s})}{60\ \text{s}} \\[6pt] &= 2.5 \times 10^{15}\ \text{N} \end{aligned}$$

**Significance.** Using Newton’s Second Law, this force causes an acceleration of $1.25 \times 10^{6}$ m/s². This is 130,000 times gravity, which is unimaginably huge. It goes almost without saying that such a force would kill everyone on board instantly, as well as destroying every piece of equipment. Fortunately, the *Enterprise* has “inertial dampeners.” It is left as an exercise for the reader’s imagination to determine how these work.

{{< fillin
  question="The U.S. Air Force uses “$10g$s” (an acceleration equal to $10 \times 9.8$ m/s²) as the maximum acceleration a human can withstand (but only for several seconds) and survive. How much time must the *Enterprise* spend accelerating if the humans on board are to experience an average of at most $10g$s of acceleration? (Assume the inertial dampeners are offline.) (The final speed of the *Enterprise* in the example above is $7.5 \times 10^{7}$ m/s.) Enter the time in seconds."
  answer="7.7\times10^{5}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.7 \times 10^{5}\ \text{s}$"
  hint="Use the definition of average acceleration from Section 3.3 Average and Instantaneous Acceleration."
>}}

**Example.** *The iPhone Drop.* Apple released its iPhone 6 Plus in November 2014. According to many reports, it was originally supposed to have a screen made from sapphire, but that was changed at the last minute for a hardened glass screen. Reportedly, this was because the sapphire screen cracked when the phone was dropped. What force did the iPhone 6 Plus experience as a result of being dropped?

*Source note:* the iPhone 6 Plus went on sale on September 19, 2014 ([Apple](https://www.apple.com/newsroom/2014/09/22First-Weekend-iPhone-Sales-Top-10-Million-Set-New-Record/)).

**Strategy.** The force the phone experiences is due to the impulse applied to it by the floor when the phone collides with the floor. Our strategy then is to use the impulse-momentum relationship. We calculate the impulse, estimate the impact time, and use this to calculate the force.

We need to make a couple of reasonable estimates, as well as find technical data on the phone itself. First, let’s suppose that the phone is most often dropped from about chest height on an average-height person. Second, assume that it is dropped from rest, that is, with an initial vertical velocity of zero. Finally, we assume that the phone bounces very little—the height of its bounce is assumed to be negligible.

**Solution.** Define upward to be the $+y$-direction. A typical height is approximately $h$ = 1.5 m and, as stated, $\vec{\mathbf{v}}_\text{i} = (0\ \text{m/s})\hat{\mathbf{j}}$. The average force on the phone is related to the impulse the floor applies on it during the collision:

$$\vec{\mathbf{F}}_\text{ave} = \frac{\vec{\mathbf{J}}}{\Delta t}$$

The impulse $\vec{\mathbf{J}}$ equals the change in momentum,

$$\vec{\mathbf{J}} = \Delta\vec{\mathbf{p}}$$

so

$$\vec{\mathbf{F}}_\text{ave} = \frac{\Delta\vec{\mathbf{p}}}{\Delta t}$$

Next, the change of momentum is

$$\Delta\vec{\mathbf{p}} = m\,\Delta\vec{\mathbf{v}}$$

We need to be careful with the velocities here; this is the change of velocity due to the collision with the floor. But the phone also has an initial drop velocity [$\vec{\mathbf{v}}_\text{i} = (0\ \text{m/s})\hat{\mathbf{j}}$], so we label our velocities. Let:

- $\vec{\mathbf{v}}_\text{i}$ = the initial velocity with which the phone was dropped (zero, in this example)
- $\vec{\mathbf{v}}_1$ = the velocity the phone had the instant just before it hit the floor
- $\vec{\mathbf{v}}_2$ = the final velocity of the phone as a result of hitting the floor

The figure below shows the velocities at each of these points in the phone’s trajectory.

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_iphone" kind="diagram" alt="The same phone drawn three times, one below the other. Top, labeled Initial velocity: a hand holds the phone, and vector v sub i = (0 m/s) j hat. Middle, labeled Velocity just before hitting floor: the phone is just above a gray bar labeled Floor, with a long green arrow pointing down and vector v₁ = minus v₁ j hat. Bottom, labeled Velocity just after hitting floor: the phone is just above a second bar labeled Floor, with a shorter green arrow pointing up and vector v₂ = plus v₂ j hat." >}}
(a) The initial velocity of the phone is zero, just after the person drops it. (b) Just before the phone hits the floor, its velocity is $\vec{\mathbf{v}}_1$, which is unknown at the moment, except for its direction, which is downward $(-\hat{\mathbf{j}})$. (c) After bouncing off the floor, the phone has a velocity $\vec{\mathbf{v}}_2$, which is also unknown, except for its direction, which is upward $(+\hat{\mathbf{j}})$.
{{< /mediafigure >}}

*Source note:* the caption’s parts (a) to (c) are the three drawings, from top to bottom.

With these definitions, the change of momentum of the phone during the collision with the floor is

$$m\,\Delta\vec{\mathbf{v}} = m(\vec{\mathbf{v}}_2 - \vec{\mathbf{v}}_1)$$

Since we assume the phone doesn’t bounce at all when it hits the floor (or at least, the bounce height is negligible), then $\vec{\mathbf{v}}_2$ is zero, so

$$\begin{aligned} m\,\Delta\vec{\mathbf{v}} &= m\left[0 - (-v_1\hat{\mathbf{j}})\right] \\ m\,\Delta\vec{\mathbf{v}} &= +mv_1\hat{\mathbf{j}} \end{aligned}$$

We can get the speed of the phone just before it hits the floor using either kinematics or conservation of energy. We’ll use conservation of energy here; you should re-do this part of the problem using kinematics and prove that you get the same answer.

First, define the zero of potential energy to be located at the floor. Conservation of energy then gives us:

$$\begin{aligned} E_\text{i} &= E_1 \\ K_\text{i} + U_\text{i} &= K_1 + U_1 \\ \frac{1}{2}mv_\text{i}^{2} + mgh_\text{drop} &= \frac{1}{2}mv_1^{2} + mgh_\text{floor} \end{aligned}$$

Defining $h_\text{floor} = 0$ and using $\vec{\mathbf{v}}_\text{i} = (0\ \text{m/s})\hat{\mathbf{j}}$ gives

$$\begin{aligned} \frac{1}{2}mv_1^{2} &= mgh_\text{drop} \\[6pt] v_1 &= \pm\sqrt{2gh_\text{drop}} \end{aligned}$$

Because $v_1$ is a vector magnitude, it must be positive. Thus, $m\,\Delta v = mv_1 = m\sqrt{2gh_\text{drop}}$. Inserting this result into the expression for force gives

$$\begin{aligned} \vec{\mathbf{F}} &= \frac{\Delta\vec{\mathbf{p}}}{\Delta t} \\[6pt] &= \frac{m\,\Delta\vec{\mathbf{v}}}{\Delta t} \\[6pt] &= \frac{+mv_1\hat{\mathbf{j}}}{\Delta t} \\[6pt] &= \frac{m\sqrt{2gh}}{\Delta t}\hat{\mathbf{j}} \end{aligned}$$

Finally, we need to estimate the collision time. One common way to estimate a collision time is to calculate how long the object would take to travel its own length. The phone is moving at 5.4 m/s just before it hits the floor, and it is 0.14 m long, giving an estimated collision time of 0.026 s. Inserting the given numbers, we obtain

$$\begin{aligned} \vec{\mathbf{F}} &= \frac{(0.172\ \text{kg})\sqrt{2(9.8\ \text{m/s}^{2})(1.5\ \text{m})}}{0.0258\ \text{s}}\,\hat{\mathbf{j}} \\[6pt] &= (36\ \text{N})\hat{\mathbf{j}} \end{aligned}$$

*Source note:* the source rounds the collision time before it uses it again. Here the step that uses the time prints it with the digits that are carried, and only the result is rounded; the result is the same. The length of 0.14 m is that of the smaller iPhone 6, 138.1 mm ([Apple](https://support.apple.com/kb/SP705)); the iPhone 6 Plus, whose mass this example uses, is 158.1 mm long ([Apple](https://support.apple.com/kb/SP706)). With that length the collision time is 0.029 s and the force 32 N, about 19 times the weight of the phone.

**Significance.** The iPhone itself weighs just $(0.172\ \text{kg})(9.81\ \text{m/s}^{2}) = 1.69\ \text{N}$; the force the floor applies to it is therefore over 20 times its weight.

*Source note:* the source prints 1.68 N for the weight of the phone; the product is 1.687 N, which rounds to 1.69 N.

{{< multiplechoice
  question="What if we had assumed the phone *did* bounce on impact? Would this have increased the force on the iPhone, decreased it, or made no difference?"
  answer="increased it"
  hint="Compare the change of the phone’s momentum in the two cases, and use the impulse-momentum theorem."
>}}
increased it
decreased it
made no difference
{{< /multiplechoice >}}

{{< selfcheck question="What if we had assumed the phone *did* bounce on impact? Would this have increased the force on the iPhone, decreased it, or made no difference? Give the reason for your answer." hint="Compare the change of the phone’s momentum in the two cases, and use the impulse-momentum theorem." >}}
If the phone bounces up with approximately the same initial speed as its impact speed, the change in momentum of the phone will be $\Delta\vec{\mathbf{p}} = m\,\Delta\vec{\mathbf{v}} - (-m\,\Delta\vec{\mathbf{v}}) = 2m\,\Delta\vec{\mathbf{v}}$. This is twice the momentum change than when the phone does not bounce, so the impulse-momentum theorem tells us that more force must be applied to the phone.

*Source note:* the source’s answer takes the phone to be in contact with the floor for the same time in both cases, and its $\Delta\vec{\mathbf{v}}$ is the change of velocity without a bounce.
===CHECKS===
this is twice the momentum change than when the phone does not bounce
the impulse-momentum theorem tells us that more force must be applied to the phone
{{< /selfcheck >}}

## Momentum and Force

In the example on the iPhone drop, we obtained an important relationship:

{{< equationbox >}}
$$\vec{\mathbf{F}}_\text{ave} = \frac{\Delta\vec{\mathbf{p}}}{\Delta t}$$
{{< /equationbox >}}

In words, the average force applied to an object is equal to the change of the momentum that the force causes, divided by the time interval over which this change of momentum occurs. This relationship is very useful in situations where the collision time $\Delta t$ is small, but measurable; typical values would be 1/10th of a second, or even one thousandth of a second. Car crashes, punting a football, or collisions of subatomic particles would meet this criterion.

*Source note:* collisions of subatomic particles are far shorter than the times named here: a particle moving at nearly the speed of light crosses an atomic nucleus, about $10^{-14}$ m, in about $3 \times 10^{-23}$ s.

For a *continuously* changing momentum—due to a continuously changing force—this becomes a powerful conceptual tool. In the limit $\Delta t \to dt$, the equation for the average force becomes

{{< equationbox >}}
$$\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}}{dt}$$
{{< /equationbox >}}

This says that the rate of change of the system’s momentum (implying that momentum is a function of time) is exactly equal to the net applied force (also, in general, a function of time). This is, in fact, Newton’s second law, written in terms of momentum rather than acceleration. This is the relationship Newton himself presented in his *Principia Mathematica* (although he called it “quantity of motion” rather than “momentum”).

If the mass of the system remains constant, the equation $\vec{\mathbf{F}} = d\vec{\mathbf{p}}/dt$ reduces to the more familiar form of Newton’s second law. We can see this by substituting the definition of momentum:

$$\vec{\mathbf{F}} = \frac{d(m\vec{\mathbf{v}})}{dt} = m\frac{d\vec{\mathbf{v}}}{dt} = m\vec{\mathbf{a}}$$

The assumption of constant mass allowed us to pull $m$ out of the derivative. If the mass is not constant, we cannot use this form of the second law, but instead must start from $\vec{\mathbf{F}} = d\vec{\mathbf{p}}/dt$. Thus, one advantage to expressing force in terms of changing momentum is that it allows for the mass of the system to change, as well as the velocity; this is a concept we’ll explore when we study the motion of rockets.

{{< titledbox title="Newton’s Second Law of Motion in Terms of Momentum" >}}
The net external force on a system is equal to the rate of change of the momentum of that system caused by the force:

$$\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}}{dt}$$
{{< /titledbox >}}

Although the equation $\vec{\mathbf{F}} = d\vec{\mathbf{p}}/dt$ allows for changing mass, as we will see in [Section 9.7 Rocket Propulsion](/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion/), the relationship between momentum and force remains useful when the mass of the system is constant, as in the following example.

*Source note:* where mass enters or leaves the system, the momentum that it carries has to be counted as well, so $\vec{\mathbf{F}} = d\vec{\mathbf{p}}/dt$ does not hold with the external force alone. [Section 9.7 Rocket Propulsion](/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion/) takes the rocket and the gas it ejects together as the system, so that no mass crosses its boundary.

*Source note:* the source says at the start of this subsection that the relationship was obtained in the example on moving the *Enterprise*; it is the example on the iPhone drop that obtains it. In the rest of the subsection the source’s cross-references name the definition of $d\vec{\mathbf{J}}$ as the equation that becomes $\vec{\mathbf{F}} = d\vec{\mathbf{p}}/dt$ in the limit, and the equation for the total impulse in the three places that speak of $\vec{\mathbf{F}} = d\vec{\mathbf{p}}/dt$ itself; the equations named here are the ones that the sentences describe.

**Example.** *Calculating Force: Venus Williams’ Tennis Serve.* During the 2007 French Open, Venus Williams hit the fastest recorded serve in a premier women’s match, reaching a speed of 58 m/s (209 km/h). What is the average force exerted on the 0.057-kg tennis ball by Venus Williams’ racquet? Assume that the ball’s speed just after impact is 58 m/s, as shown in the figure below, that the initial horizontal component of the velocity before impact is negligible, and that the ball remained in contact with the racquet for 5.0 ms.

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Venus" kind="diagram" alt="A hand holds a tennis racquet upright, with a tennis ball against the right side of its strings. A green arrow starts at the right side of the ball, points right, away from the racquet, and is labeled vector v sub f = (58 m/s) i hat." >}}
The final velocity of the tennis ball is $\vec{\mathbf{v}}_\text{f} = (58\ \text{m/s})\hat{\mathbf{i}}$.
{{< /mediafigure >}}

*Source note:* the problem above the drawing places the serve at the 2007 French Open. Guinness World Records gives Venus Williams’s fastest serve as 207.6 km/h, at the US Open in August 2007 ([Guinness World Records](https://www.guinnessworldrecords.com/world-records/791200-fastest-tennis-serve-at-a-grand-slam-tournament-female)), and the fastest serve by any woman, the record since 2014, as Sabine Lisicki’s, 210.8 km/h ([Guinness World Records](https://www.guinnessworldrecords.com/world-records/fastest-serve-of-a-tennis-ball-female-)).

**Strategy.** This problem involves only one dimension because the ball starts from having no horizontal velocity component before impact. Newton’s second law stated in terms of momentum is then written as

$$\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}}{dt}$$

As noted above, when mass is constant, the change in momentum is given by

$$\Delta p = m\,\Delta v = m(v_\text{f} - v_\text{i})$$

where we have used scalars because this problem involves only one dimension. In this example, the velocity just after impact and the time interval are given; thus, once $\Delta p$ is calculated, we can use $F = \frac{\Delta p}{\Delta t}$ to find the force.

**Solution.** To determine the change in momentum, insert the values for the initial and final velocities into the equation above:

$$\begin{aligned} \Delta p &= m(v_\text{f} - v_\text{i}) \\ &= (0.057\ \text{kg})(58\ \text{m/s} - 0\ \text{m/s}) \\ &= 3.3\ \frac{\text{kg}\cdot\text{m}}{\text{s}} \end{aligned}$$

Now the magnitude of the net external force can be determined by using

$$\begin{aligned} F &= \frac{\Delta p}{\Delta t} = \frac{3.306\ \frac{\text{kg}\cdot\text{m}}{\text{s}}}{5.0 \times 10^{-3}\ \text{s}} \\[6pt] &= 6.6 \times 10^{2}\ \text{N} \end{aligned}$$

where we have retained only two significant figures in the final step.

*Source note:* the source rounds the change in momentum before it uses it again. Here the step that uses it prints it with the digits that are carried; the result is the same.

**Significance.** This quantity was the average force exerted by Venus Williams’ racquet on the tennis ball during its brief impact (note that the ball also experienced the 0.56-N force of gravity, but that force was not due to the racquet). This problem could also be solved by first finding the acceleration and then using $F = ma$, but one additional step would be required compared with the strategy used in this example.

*Source note:* the source prints 0.57 N for the force of gravity on the ball; 0.057 kg times 9.8 m/s² is 0.56 N.

## Summary

- When a force is applied on an object for some amount of time, the object experiences an impulse.
- This impulse is equal to the object’s change of momentum.
- Newton’s second law in terms of momentum states that the net force applied to a system equals the rate of change of the momentum that the force causes.

## Key terms

- **impulse** — effect of applying a force on a system for a time interval; this time interval is usually small, but does not have to be.
- **impulse-momentum theorem** — change of momentum of a system is equal to the impulse applied to the system.

## Practice

### Explain what an impulse is, physically

{{< multiplechoice
  question="Is it possible for a small force to produce a larger impulse on a given object than a large force?"
  answer="yes"
  hint="Use the equation that relates the impulse to the average force."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Is it possible for a small force to produce a larger impulse on a given object than a large force? Explain." hint="Use the equation that relates the impulse to the average force." >}}
Yes; impulse is the force applied multiplied by the time during which it is applied ($J = F\,\Delta t$), so if a small force acts for a long time, it may result in a larger impulse than a large force acting for a small time.
===CHECKS===
impulse is the force applied multiplied by the time during which it is applied
if a small force acts for a long time, it may result in a larger impulse than a large force acting for a small time
{{< /selfcheck >}}

### Describe what an impulse does

{{< selfcheck question="What external force is responsible for changing the momentum of a car moving along a horizontal road?" hint="List the external forces that act on the car, and ask what each one can do to its motion along the road." >}}
By friction, the road exerts a horizontal force on the tires of the car, which changes the momentum of the car.
===CHECKS===
by friction, the road exerts a horizontal force on the tires of the car
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Puck_img" kind="diagram" alt="A hockey puck seen from above. To its right, a green arrow points right and is labeled vector v sub i = (10 m/s) east. Below the puck, a red arrow points up, toward the puck, and is labeled vector F = (5.0 N) north." >}}
{{< /mediafigure >}}

{{< fillin
  question="A hockey puck of mass 150 g, shown in the figure above, is sliding due east on a frictionless table with a speed of 10 m/s. Suddenly, a constant force of magnitude 5 N and direction due north is applied to the puck for 1.5 s. Find the north and east components of the momentum at the end of the 1.5-s interval. Enter the north component of the momentum in kg·m/s."
  answer="7.5"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.5\ \text{kg}\cdot\text{m/s}$"
  hint="Find the impulse as a vector, and use the impulse-momentum theorem for each direction separately."
>}}

{{< fillin
  question="A hockey puck of mass 150 g, shown in the figure above, is sliding due east on a frictionless table with a speed of 10 m/s. Suddenly, a constant force of magnitude 5 N and direction due north is applied to the puck for 1.5 s. Find the north and east components of the momentum at the end of the 1.5-s interval. Enter the east component of the momentum in kg·m/s."
  answer="1.5"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.5\ \text{kg}\cdot\text{m/s}$"
  hint="Find the impulse as a vector, and use the impulse-momentum theorem for each direction separately."
>}}

### Relate impulses to collisions

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Bridg_img" kind="diagram" alt="A blue car drives on the low approach span at the left end of a red steel bridge. Just ahead of the car, at its right, stands a tall gray pillar where the main span begins. A green arrow above the car points right, toward the pillar, and is labeled vector v sub i = (20 m/s) i hat." >}}
{{< /mediafigure >}}

{{< fillin
  question="A 75.0-kg person is riding in a car moving at 20.0 m/s when the car runs into a bridge abutment (see the figure above). Calculate the average force on the person if he is stopped by a padded dashboard that compresses an average of 1.00 cm. Assume that the force is constant. Enter the magnitude of the average force in newtons."
  answer="1.50\times10^{6}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.50 \times 10^{6}\ \text{N}$"
  hint="Find the stopping time with the average velocity at constant acceleration, from Section 3.4 Motion with Constant Acceleration, and then use the impulse-momentum theorem."
>}}

{{< fillin
  question="A 75.0-kg person is riding in a car moving at 20.0 m/s when the car runs into a bridge abutment (see the figure above). Calculate the average force on the person if he is stopped by an air bag that compresses an average of 15.0 cm. Assume that the force is constant. Enter the magnitude of the average force in newtons."
  answer="1.00\times10^{5}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.00 \times 10^{5}\ \text{N}$"
  hint="Find the stopping time with the average velocity at constant acceleration, from Section 3.4 Motion with Constant Acceleration, and then use the impulse-momentum theorem."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_09_02_Cruise_img" kind="diagram" alt="A cruise ship on the water, seen from the side, with its bow at the right just over the end of a pier. A green arrow above the bow points right, toward the pier, and is labeled vector v sub i = (0.750 m/s) i hat." >}}
{{< /mediafigure >}}

{{< fillin
  question="A cruise ship with a mass of $1.00 \times 10^{7}$ kg, shown in the figure above, strikes a pier at a speed of 0.750 m/s. It comes to rest after traveling 6.00 m, damaging the ship, the pier, and the tugboat captain’s finances. Calculate the average force exerted on the pier using the concept of impulse. (*Hint*: First calculate the time it took to bring the ship to rest, assuming a constant force.) Enter the magnitude of the average force in newtons."
  answer="4.69\times10^{5}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.69 \times 10^{5}\ \text{N}$"
  hint="Find the time with the average velocity at constant acceleration, from Section 3.4 Motion with Constant Acceleration, and then use the impulse-momentum theorem."
>}}

### Apply the impulse-momentum theorem to solve problems

{{< fillin
  question="Water from a fire hose is directed horizontally against a wall at a rate of 50.0 kg/s and a speed of 42.0 m/s. Calculate the force exerted on the wall, assuming the water’s horizontal momentum is reduced to zero. Enter the magnitude of the force in newtons."
  answer="2100"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2{,}100\ \text{N}$"
  hint="Use the equation for the average force in the Momentum and Force subsection, and consider the water that arrives in a chosen time interval."
>}}

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="What is the momentum (as a function of time) of a 5.0-kg particle moving with a velocity $\vec{\mathbf{v}}(t) = (2.0\hat{\mathbf{i}} + 4.0t\hat{\mathbf{j}})$ m/s? Enter the momentum $\vec{\mathbf{p}}(t)$ as a vector, in kg·m/s, with its components as expressions in $t$, with $t$ in seconds."
  answer="\langle 10,20t\rangle"
  answerDisplay="$(10\hat{\mathbf{i}} + 20t\hat{\mathbf{j}})\ \text{kg}\cdot\text{m/s}$"
  hint="Use the definition of momentum from Section 9.1 Linear Momentum on each component of the velocity."
>}}

{{< fillin
  question="What is the momentum (as a function of time) of a 5.0-kg particle moving with a velocity $\vec{\mathbf{v}}(t) = (2.0\hat{\mathbf{i}} + 4.0t\hat{\mathbf{j}})$ m/s? What is the net force acting on this particle? Enter the net force as a vector, in newtons."
  answer="\langle 0,20\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(20\ \text{N})\hat{\mathbf{j}}$"
  hint="Use Newton’s second law in terms of momentum."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 9.2: Impulse and Collisions](https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its four boxed equations kept in boxes, its three titled boxes kept as boxes with their titles, the Problem-Solving Strategy rendered as a callout, and its axis letters and quantity symbols set as math in running text; long equations broken into aligned rows to fit the column; one typo corrected, “measurable” for the source’s “measureable”; in the examples, one subscript for the average force and one unit vector of a zero velocity written as the rest of the example writes them; cross-references to numbered equations, figures, and examples replaced by describing phrases, with four that name another equation than the one their sentences describe, and one that names another example, corrected, with a Source note, and the reference to another section of this book linked to that section’s page; the five worked examples set as prose, with the parts the source titles, and the picture of the starship placed after its example’s problem; in the example on the meteor crater, the average force, the maximum force, and the exponent of the force function corrected, with a Source note; in the example on the benefits of impulse, the driver’s mass printed with the digits carried and the second force corrected, with a Source note; in the example on the phone, the collision time printed with the digits carried and the weight of the phone corrected, and in the example on the tennis serve, the change in momentum printed with the digits carried and the force of gravity on the ball corrected, each with a Source note; Source notes added on the graph of the impact force, on the label of the force in the drawing of the car and its driver, on the labels and the scale of the arrows in the drawing of the impulse-momentum theorem, on the place and the first study of the crater, on a symbol in the drawing of the meteor, on the time that the impact is taken to last, on the two stopping times and the year of the airbag requirement, on the force that the impulse-momentum theorem is about, on the month and the length of the phone, on the parts of the caption under the phone’s drawing, on the time of a collision of subatomic particles, on a system whose mass changes, and on the tennis serve; the 13 figures re-encoded as WebP, with alt text written from the artwork and one extended description added; the two Check Your Understanding questions adapted as one fill-in, one multiple-choice item, and one self-check where the source prints them, without their label, their printed answers serving as the keys rather than appearing as text; the final speed of the example restated in parentheses in the question on the acceleration a human can withstand, which asks for the time in seconds alone, where the source’s answer also gives it in days; in the question on a phone that bounces, a sentence asking for the reason added to the self-check’s stem, and a Source note added inside its model answer; the seven end-of-section exercises the source keys (two Conceptual Questions and five Problems) adapted into the interactive Practice block as eight fill-ins, one multiple-choice item, and two self-checks, one item per lettered part and per quantity asked, each with the exercise’s lead-in; a sentence added after each fill-in’s stem naming what to enter, and a line on how to type a vector above the first item that asks for one; a sentence added to both parts of the problem on the car saying that the force is constant; the magnitude alone asked for in the problems on the car, the cruise ship, and the fire hose, where the source’s answers print no direction; the figures of the puck, the car, and the cruise ship named in the stems and placed above their questions; and the seven end-of-section exercises the source prints no answer for omitted.</small>
