---
title: Motion with Constant Acceleration
description: >-
  The kinematic equations for constant acceleration, choosing the equation
  that solves for an unknown, and two-body pursuit problems — adapted from
  OpenStax University Physics Volume 1, Section 3.4.
source_section: "3.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify which equations of motion are to be used to solve for unknowns.
- Use appropriate equations of motion to solve a two-body pursuit problem.
{{< /callout >}}

You might guess that the greater the acceleration of a car moving away from a stop sign, the greater the car’s displacement in a given time. But, we have not developed a specific equation that relates acceleration and displacement. In this section, we look at some convenient equations for kinematic relationships, starting from the definitions of displacement, velocity, and acceleration. We first investigate a single object in motion, called single-body motion. Then we investigate the motion of two objects, called **two-body pursuit problems**.

## Notation

First, let us make some simplifications in notation. Taking the initial time to be zero, as if time is measured with a stopwatch, is a great simplification. Since elapsed time is $\Delta t = t_\text{f} - t_0$, taking $t_0 = 0$ means that $\Delta t = t_\text{f}$, the final time on the stopwatch. When initial time is taken to be zero, we use the subscript 0 to denote initial values of position and velocity. That is, $x_0$ *is the initial position* and $v_0$ *is the initial velocity*. We put no subscripts on the final values. That is, $t$ *is the final time*, $x$ *is the final position*, and $v$ *is the final velocity*. This gives a simpler expression for elapsed time, $\Delta t = t$. It also simplifies the expression for $x$ displacement, which is now $\Delta x = x - x_0$. Also, it simplifies the expression for change in velocity, which is now $\Delta v = v - v_0$. To summarize, using the simplified notation, with the initial time taken to be zero,

$$\begin{aligned} \Delta t &= t \\ \Delta x &= x - x_0 \\ \Delta v &= v - v_0 \end{aligned}$$

where the subscript 0 denotes an initial value and the absence of a subscript denotes a final value in whatever motion is under consideration.

We now make the important assumption that *acceleration is constant*. This assumption allows us to avoid using calculus to find instantaneous acceleration. Since acceleration is constant, the average and instantaneous accelerations are equal—that is,

$$\overline{a} = a = \text{constant}$$

Thus, we can use the symbol $a$ for acceleration at all times. Assuming acceleration to be constant does not seriously limit the situations we can study nor does it degrade the accuracy of our treatment. For one thing, acceleration *is* constant in a great number of situations. Furthermore, in many other situations we can describe motion accurately by assuming a constant acceleration equal to the average acceleration for that motion. Lastly, for motion during which acceleration changes drastically, such as a car accelerating to top speed and then braking to a stop, motion can be considered in separate parts, each of which has its own constant acceleration.

## Displacement and Position from Velocity

To get our first two equations, we start with the definition of average velocity:

$$\overline{v} = \frac{\Delta x}{\Delta t}$$

Substituting the simplified notation for $\Delta x$ and $\Delta t$ yields

$$\overline{v} = \frac{x - x_0}{t}$$

Solving for $x$ gives us

{{< equationbox >}}
$$x = x_0 + \overline{v}t$$
{{< /equationbox >}}

where the average velocity is

{{< equationbox >}}
$$\overline{v} = \frac{v_0 + v}{2}$$
{{< /equationbox >}}

The equation $\overline{v} = \frac{v_0 + v}{2}$ reflects the fact that when acceleration is constant, $\overline{v}$ is just the simple average of the initial and final velocities. The pair of velocity-versus-time graphs below illustrates this concept graphically. In part (a) of the figure, acceleration is constant, with velocity increasing at a constant rate. The average velocity during the 1-h interval from 40 km/h to 80 km/h is 60 km/h:

$$\overline{v} = \frac{v_0 + v}{2} = \frac{40\ \text{km/h} + 80\ \text{km/h}}{2} = 60\ \text{km/h}$$

In part (b), acceleration is not constant. During the 1-h interval, velocity is closer to 80 km/h than 40 km/h. Thus, the average velocity is greater than in part (a).

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_AvgVel" kind="diagram" eager="true" alt="Two graphs of velocity in kilometers per hour, from 0 to 100, against time in hours, from 0 to 3. Both run from a dot labeled v₀ at 1 hour and 40 km/h to a dot labeled v at 2 hours and 80 km/h. (a) A straight line joins the two dots, with a third dot halfway along it, at 1.5 hours and about 60 km/h. (b) The line climbs steeply at first, reaching about 76 km/h by about 1.25 hours, then bends over and is level at 80 km/h from about 1.5 hours to 2 hours." >}}
(a) Velocity-versus-time graph with constant acceleration showing the initial and final velocities $v_0$ and $v$. The average velocity is $\frac{1}{2}(v_0 + v) = 60\ \text{km/h}$. (b) Velocity-versus-time graph with an acceleration that changes with time. The average velocity is not given by $\frac{1}{2}(v_0 + v)$, but is greater than 60 km/h.
{{< /mediafigure >}}

## Solving for Final Velocity from Acceleration and Time

We can derive another useful equation by manipulating the definition of acceleration:

$$a = \frac{\Delta v}{\Delta t}$$

Substituting the simplified notation for $\Delta v$ and $\Delta t$ gives us

$$a = \frac{v - v_0}{t}\quad(\text{constant}\ a)$$

Solving for $v$ yields

{{< equationbox >}}
$$v = v_0 + at\quad(\text{constant}\ a)$$
{{< /equationbox >}}

**Example.** *Calculating Final Velocity.* An airplane lands with an initial velocity of 70.0 m/s and then accelerates opposite to the motion at 1.50 m/s² for 40.0 s. What is its final velocity?

**Strategy.** First, we identify the knowns: $v_0$ = 70 m/s, $a$ = −1.50 m/s², $t$ = 40 s.

Second, we identify the unknown; in this case, it is final velocity $v_\text{f}$.

Last, we determine which equation to use. To do this we figure out which kinematic equation gives the unknown in terms of the knowns. We calculate the final velocity using the equation boxed above, $v = v_0 + at$.

**Solution.** Substitute the known values and solve:

$$\begin{aligned} v &= v_0 + at \\ &= 70.0\ \text{m/s} + (-1.50\ \text{m/s}^2)(40.0\ \text{s}) \\ &= 10.0\ \text{m/s} \end{aligned}$$

The figure below is a sketch that shows the acceleration and velocity vectors.

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Ex1plane" kind="diagram" alt="The same red-and-white propeller airplane drawn twice, facing right, with arrows beside it. Left: marked t₀ = 0, with a long green arrow to the right labeled vector v₀ = 70.0 m/s above a short purple arrow to the left labeled vector a = −1.50 m/s². Right: marked t = 40.0 s, with a short green arrow to the right labeled vector v = 10.0 m/s above a purple arrow to the left, as long as the first, labeled vector a = −1.50 m/s²." >}}
The airplane lands with an initial velocity of 70.0 m/s and slows to a final velocity of 10.0 m/s before heading for the terminal. Note the acceleration is negative because its direction is opposite to its velocity, which is positive.
{{< /mediafigure >}}

**Significance.** The final velocity is much less than the initial velocity, as desired when slowing down, but is still positive (see the figure above). With jet engines, reverse thrust can be maintained long enough to stop the plane and start moving it backward, which is indicated by a negative final velocity, but is not the case here.

In addition to being useful in problem solving, the equation $v = v_0 + at$ gives us insight into the relationships among velocity, acceleration, and time. We can see, for example, that

- Final velocity depends on how large the acceleration is and how long it lasts
- If the acceleration is zero, then the final velocity equals the initial velocity ($v = v_0$), as expected (in other words, velocity is constant)
- If $a$ is negative, then the final velocity is less than the initial velocity

All these observations fit our intuition. Note that it is always useful to examine basic equations in light of our intuition and experience to check that they do indeed describe nature accurately.

## Solving for Final Position with Constant Acceleration

We can combine the previous equations to find a third equation that allows us to calculate the final position of an object experiencing constant acceleration. We start with

$$v = v_0 + at$$

Adding $v_0$ to each side of this equation and dividing by 2 gives

$$\frac{v_0 + v}{2} = v_0 + \frac{1}{2}at$$

Since $\frac{v_0 + v}{2} = \overline{v}$ for constant acceleration, we have

$$\overline{v} = v_0 + \frac{1}{2}at$$

Now we substitute this expression for $\overline{v}$ into the equation for displacement, $x = x_0 + \overline{v}t$, yielding

{{< equationbox >}}
$$x = x_0 + v_0t + \frac{1}{2}at^2\quad(\text{constant}\ a)$$
{{< /equationbox >}}

**Example.** *Calculating Displacement of an Accelerating Object.* Dragsters can achieve an average acceleration of 26.0 m/s². Suppose a dragster accelerates from rest at this rate for 5.56 s (a dragster is shown in the photograph below). How far does it travel in this time?

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_DragRace" kind="photo" alt="A long, low dragster with “U.S. ARMY” in large letters on its side, seen from its left on a race track. Thick white smoke pours from its large rear tire and hides most of its back end. A tall wing above the rear reads “GOARMY.COM.” A crowded grandstand fills the background." >}}
U.S. Army Top Fuel pilot Tony “The Sarge” Schumacher begins a race with a controlled burnout. (credit: Lt. Col. William Thurmond. Photo Courtesy of U.S. Army.)
{{< /mediafigure >}}

**Strategy.** First, let’s draw a sketch (shown in the figure below). We are asked to find displacement, which is $x$ if we take $x_0$ to be zero. (Think about $x_0$ as the starting line of a race. It can be anywhere, but we call it zero and measure all other positions relative to it.) We can use the equation $x = x_0 + v_0t + \frac{1}{2}at^2$ when we identify $v_0$, $a$, and $t$ from the statement of the problem.

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Ex2Sketch" kind="diagram" alt="A black silhouette of a dragster, facing right, on a horizontal line between two vertical marks. Under the left mark are x₀ and v₀. Under the right mark are x = ? and v = ?. Below the dragster a purple arrow to the right is labeled vector a = 26.0 m/s². At the far right a small pair of axes shows x to the right and y up." >}}
Sketch of an accelerating dragster.
{{< /mediafigure >}}

**Solution.** First, we need to identify the knowns. Starting from rest means that $v_0 = 0$, $a$ is given as 26.0 m/s² and $t$ is given as 5.56 s.

Second, we substitute the known values into the equation to solve for the unknown:

$$x = x_0 + v_0t + \frac{1}{2}at^2$$

Since the initial position and velocity are both zero, this equation simplifies to

$$x = \frac{1}{2}at^2$$

Substituting the identified values of $a$ and $t$ gives

$$x = \frac{1}{2}(26.0\ \text{m/s}^2)(5.56\ \text{s})^2 = 402\ \text{m}$$

**Significance.** If we convert 402 m to miles, we find that the distance covered is very close to one-quarter of a mile, the standard distance for drag racing. So, our answer is reasonable. This is an impressive displacement to cover in only 5.56 s, but top-notch dragsters can do a quarter mile in even less time than this. If the dragster were given an initial velocity, this would add another term to the distance equation. If the same acceleration and time are used in the equation, the distance covered would be much greater.

What else can we learn by examining the equation $x = x_0 + v_0t + \frac{1}{2}at^2$? We can see the following relationships:

- Displacement depends on the square of the elapsed time when acceleration is not zero. In the example above, the dragster covers only one-fourth of the total distance in the first half of the elapsed time.
- If acceleration is zero, then initial velocity equals average velocity ($v_0 = \overline{v}$), and $x = x_0 + v_0t + \frac{1}{2}at^2$ becomes $x = x_0 + v_0t$.

## Solving for Final Velocity from Distance and Acceleration

A fourth useful equation can be obtained from another algebraic manipulation of previous equations. If we solve $v = v_0 + at$ for $t$, we get

$$t = \frac{v - v_0}{a}$$

Substituting this and $\overline{v} = \frac{v_0 + v}{2}$ into $x = x_0 + \overline{v}t$, we get

{{< equationbox >}}
$$v^2 = v_0^2 + 2a(x - x_0)\quad(\text{constant}\ a)$$
{{< /equationbox >}}

**Example.** *Calculating Final Velocity.* Calculate the final velocity of the dragster in the example on the displacement of an accelerating object without using information about time.

**Strategy.** The equation $v^2 = v_0^2 + 2a(x - x_0)$ is ideally suited to this task because it relates velocities, acceleration, and displacement, and no time information is required.

**Solution.** First, we identify the known values. We know that $v_0 = 0$, since the dragster starts from rest. We also know that $x - x_0$ = 402 m (this was the answer in the example on the displacement of an accelerating object). The average acceleration was given by $a$ = 26.0 m/s².

Second, we substitute the knowns into the equation $v^2 = v_0^2 + 2a(x - x_0)$ and solve for $v$:

$$v^2 = 0 + 2(26.0\ \text{m/s}^2)(402\ \text{m})$$

Thus,

$$\begin{aligned} v^2 &= 2.09 \times 10^{4}\ \text{m}^2/\text{s}^2 \\ v &= \sqrt{2.09 \times 10^{4}\ \text{m}^2/\text{s}^2} = 145\ \text{m/s} \end{aligned}$$

**Significance.** A velocity of 145 m/s is about 522 km/h, or about 324 mi/h, but even this breakneck speed is short of the record for the quarter mile. Also, note that a square root has two values; we took the positive value to indicate a velocity in the same direction as the acceleration.

An examination of the equation $v^2 = v_0^2 + 2a(x - x_0)$ can produce additional insights into the general relationships among physical quantities:

- The final velocity depends on how large the acceleration is and the distance over which it acts.
- For a fixed acceleration, a car that is going twice as fast doesn’t simply stop in twice the distance. It takes much farther to stop. (This is why we have reduced speed zones near schools.)

## Putting Equations Together

In the following examples, we continue to explore one-dimensional motion, but in situations requiring slightly more algebraic manipulation. The examples also give insight into problem-solving techniques. The note that follows is provided for easy reference to the equations needed. Be aware that these equations are not independent. In many situations we have two unknowns and need two equations from the set to solve for the unknowns. We need as many equations as there are unknowns to solve a given situation.

{{< titledbox title="Summary of Kinematic Equations (constant $a$)" >}}
$$x = x_0 + \overline{v}t$$

$$\overline{v} = \frac{v_0 + v}{2}$$

$$v = v_0 + at$$

$$x = x_0 + v_0t + \frac{1}{2}at^2$$

$$v^2 = v_0^2 + 2a(x - x_0)$$
{{< /titledbox >}}

Before we get into the examples, let’s look at some of the equations more closely to see the behavior of acceleration at extreme values. Rearranging $v = v_0 + at$, we have

$$a = \frac{v - v_0}{t}$$

From this we see that, for a finite time, if the difference between the initial and final velocities is small, the acceleration is small, approaching zero in the limit that the initial and final velocities are equal. On the contrary, in the limit $t \to 0$ for a finite difference between the initial and final velocities, acceleration becomes infinite.

Similarly, rearranging $v^2 = v_0^2 + 2a(x - x_0)$, we can express acceleration in terms of velocities and displacement:

$$a = \frac{v^2 - v_0^2}{2(x - x_0)}$$

Thus, for a finite difference between the initial and final velocities acceleration becomes infinite in the limit the displacement approaches zero. Acceleration approaches zero in the limit the difference in initial and final velocities approaches zero for a finite displacement.

*Source note:* the equation above holds the squares of the velocities, so the difference meant in the first sentence of the paragraph above is that of the initial and final speeds.

**Example.** *How Far Does a Car Go?* On dry concrete, a car can accelerate opposite to the motion at a rate of 7.00 m/s², whereas on wet concrete it can accelerate opposite to the motion at only 5.00 m/s². Find the distances necessary to stop a car moving at 30.0 m/s (about 110 km/h) on (a) dry concrete and (b) wet concrete. (c) Repeat both calculations and find the displacement from the point where the driver sees a traffic light turn red, taking into account their reaction time of 0.500 s to get their foot on the brake.

**Strategy.** First, we need to draw a sketch (shown in the figure below). To determine which equations are best to use, we need to list all the known values and identify exactly what we need to solve for.

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Ex4Sketch" kind="diagram" alt="A red car, facing right, at the left end of a horizontal line, and a traffic light with its red lamp lit at the right end. Above the line is Δx = ?. Below the left end is v₀ = 30.0 m/s, over a long green arrow to the right. Below the right end is v sub f = 0 m/s, over a green dot. Below the middle are a sub dry = −7.00 m/s² and a sub wet = −5.00 m/s²." >}}
Sample sketch to visualize acceleration opposite to the motion and stopping distance of a car.
{{< /mediafigure >}}

**Solution.** (a) First, we need to identify the knowns and what we want to solve for. We know that $v_0$ = 30.0 m/s, $v = 0$, and $a$ = −7.00 m/s² ($a$ is negative because it is in a direction opposite to velocity). We take $x_0$ to be zero. We are looking for displacement $\Delta x$, or $x - x_0$.

Second, we identify the equation that will help us solve the problem. The best equation to use is

$$v^2 = v_0^2 + 2a(x - x_0)$$

This equation is best because it includes only one unknown, $x$. We know the values of all the other variables in this equation. (Other equations would allow us to solve for $x$, but they require us to know the stopping time, $t$, which we do not know. We could use them, but it would entail additional calculations.)

Third, we rearrange the equation to solve for $x$:

$$x - x_0 = \frac{v^2 - v_0^2}{2a}$$

and substitute the known values:

$$x - 0 = \frac{0^2 - (30.0\ \text{m/s})^2}{2(-7.00\ \text{m/s}^2)}$$

Thus,

$$x = 64.3\ \text{m on dry concrete}$$

(b) This part can be solved in exactly the same manner as (a). The only difference is that the acceleration is −5.00 m/s². The result is

$$x_\text{wet} = 90.0\ \text{m on wet concrete}$$

(c) When the driver reacts, the stopping distance is the same as it is in (a) and (b) for dry and wet concrete. So, to answer this question, we need to calculate how far the car travels during the reaction time, and then add that to the stopping distance. It is reasonable to assume the velocity remains constant during the driver’s reaction time.

*Source note:* where the paragraph above says “add that to the stopping distance,” the source prints “stopping time.”

To do this, we, again, identify the knowns and what we want to solve for. We know that $\overline{v}$ = 30.0 m/s, $t_\text{reaction}$ = 0.500 s, and $a_\text{reaction} = 0$. We take $x_\text{0-reaction}$ to be zero. We are looking for $x_\text{reaction}$.

Second, as before, we identify the best equation to use. In this case, $x = x_0 + \overline{v}t$ works well because the only unknown value is $x$, which is what we want to solve for.

Third, we substitute the knowns to solve the equation:

$$x = 0 + (30.0\ \text{m/s})(0.500\ \text{s}) = 15.0\ \text{m}$$

This means the car travels 15.0 m while the driver reacts, making the total displacements in the two cases of dry and wet concrete 15.0 m greater than if he reacted instantly.

Last, we then add the displacement during the reaction time to the displacement when braking (shown in the figure below),

$$x_\text{braking} + x_\text{reaction} = x_\text{total}$$

and find (a) to be 64.3 m + 15.0 m = 79.3 m when dry and (b) to be 90.0 m + 15.0 m = 105 m when wet.

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_CarHalt" kind="diagram" alt="Two rows of horizontal lines above one axis, position x in meters, labeled at 0, 15, 50, and 100. Top row: from a red car at 0, an orange line runs to a car labeled dry at 64.3 m, and a teal line to a car labeled wet at 90.0 m. Bottom row: a yellow band labeled Reaction covers 0 to 15 m, where both lines are dashed; past it they run solid, the orange line to a car labeled dry at 79.3 m and the teal line to a car labeled wet at 105 m. A red car with two fading copies behind it is drawn at the band." >}}
The distance necessary to stop a car varies greatly, depending on road conditions and driver reaction time. Shown here are the braking distances for dry and wet pavement, as calculated in this example, for a car traveling initially at 30.0 m/s. Also shown are the total distances traveled from the point when the driver first sees a light turn red, assuming a 0.500-s reaction time.
{{< /mediafigure >}}

**Significance.** The displacements found in this example seem reasonable for stopping a fast-moving car. It should take longer to stop a car on wet pavement than dry. It is interesting that reaction time adds significantly to the displacements, but more important is the general approach to solving problems. We identify the knowns and the quantities to be determined, then find an appropriate equation. If there is more than one unknown, we need as many independent equations as there are unknowns to solve. There is often more than one way to solve a problem. The various parts of this example can, in fact, be solved by other methods, but the solutions presented here are the shortest.

**Example.** *Calculating Time.* Suppose a car merges into freeway traffic on a 200-m-long ramp. If its initial velocity is 10.0 m/s and it accelerates at 2.00 m/s², how long does it take the car to travel the 200 m up the ramp? (Such information might be useful to a traffic engineer.)

**Strategy.** First, we draw a sketch (shown in the figure below). We are asked to solve for time $t$. As before, we identify the known quantities to choose a convenient physical relationship (that is, an equation with one unknown, $t$.)

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Ex5Sketch" kind="diagram" alt="A blue car, facing right, on a horizontal line between two vertical marks, with t = ? above it. Under the left mark are x₀ = 0 and v₀ = 10.0 m/s, over a green arrow to the right. Under the right mark are x = 200 m and v = ?, over a longer green arrow to the right. Between them a purple arrow to the right is labeled a = 2.00 m/s²." >}}
Sketch of a car accelerating on a freeway ramp.
{{< /mediafigure >}}

**Solution.** Again, we identify the knowns and what we want to solve for. We know that $x_0 = 0$, $v_0$ = 10 m/s, $a$ = 2.00 m/s², and $x$ = 200 m.

We need to solve for $t$. The equation $x = x_0 + v_0t + \frac{1}{2}at^2$ works best because the only unknown in the equation is the variable $t$, for which we need to solve. From this insight we see that when we input the knowns into the equation, we end up with a quadratic equation.

We need to rearrange the equation to solve for $t$, then substitute the knowns into the equation:

$$200\ \text{m} = 0\ \text{m} + (10.0\ \text{m/s})t + \frac{1}{2}(2.00\ \text{m/s}^2)t^2$$

We then simplify the equation. The units of meters cancel because they are in each term. We can get the units of seconds to cancel by taking $t = t\ \text{s}$, where $t$ is the magnitude of time and s is the unit. Doing so leaves

$$200 = 10t + t^2$$

We then use the quadratic formula to solve for $t$,

$$\begin{aligned} &t^2 + 10t - 200 = 0 \\[6pt] &t = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \end{aligned}$$

which yields two solutions: $t$ = 10.0 and $t$ = −20.0. A negative value for time is unreasonable, since it would mean the event happened 20 s before the motion began. We can discard that solution. Thus,

$$t = 10.0\ \text{s}$$

**Significance.** Whenever an equation contains an unknown squared, there are two solutions. In some problems both solutions are meaningful; in others, only one solution is reasonable. The 10.0-s answer seems reasonable for a typical freeway on-ramp.

*Source note:* an equation that contains an unknown squared can have two solutions, one, or none that is a real number.

{{< fillin
  question="A rocket accelerates at a rate of 20 m/s² during launch. How long does it take the rocket to reach a velocity of 400 m/s? (The rocket starts from rest.) Enter the time in seconds."
  answer="20"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$20\ \text{s}$"
  hint="Choose the kinematic equation in which the time is the only unknown."
>}}

**Example.** *Acceleration of a Spaceship.* A spaceship has left Earth’s orbit and is on its way to the Moon. It accelerates at 20 m/s² for 2 min and covers a distance of 1000 km. What are the initial and final velocities of the spaceship?

**Strategy.** We are asked to find the initial and final velocities of the spaceship. Looking at the kinematic equations, we see that one equation will not give the answer. We must use one kinematic equation to solve for one of the velocities and substitute it into another kinematic equation to get the second velocity. Thus, we solve two of the kinematic equations simultaneously.

**Solution.** First we solve for $v_0$ using $x = x_0 + v_0t + \frac{1}{2}at^2$:

$$\begin{aligned} x - x_0 &= v_0t + \frac{1}{2}at^2 \\[6pt] 1.0 \times 10^{6}\ \text{m} &= v_0(120.0\ \text{s}) \\ &\quad + \frac{1}{2}(20.0\ \text{m/s}^2)(120.0\ \text{s})^2 \\[6pt] v_0 &= 7{,}133.3\ \text{m/s} \end{aligned}$$

Then we substitute $v_0$ into $v = v_0 + at$ to solve for the final velocity:

$$\begin{aligned} v &= v_0 + at \\ &= 7{,}133.3\ \text{m/s} + (20.0\ \text{m/s}^2)(120.0\ \text{s}) \\ &= 9{,}533.3\ \text{m/s} \end{aligned}$$

**Significance.** There are six variables in displacement, time, velocity, and acceleration that describe motion in one dimension. The initial conditions of a given problem can be many combinations of these variables. Because of this diversity, solutions may not be as easy as simple substitutions into one of the equations. This example illustrates that solutions to kinematics may require solving two simultaneous kinematic equations.

With the basics of kinematics established, we can go on to many other interesting examples and applications. In the process of developing kinematics, we have also glimpsed a general approach to problem solving that produces both correct answers and insights into physical relationships. The next level of complexity in our kinematics problems involves the motion of two interrelated bodies, called *two-body pursuit problems*.

## Two-Body Pursuit Problems

Up until this point we have looked at examples of motion involving a single body. Even for the problem with two cars and the stopping distances on wet and dry roads, we divided this problem into two separate problems to find the answers. In a **two-body pursuit problem**, the motions of the objects are coupled—meaning, the unknown we seek depends on the motion of both objects. To solve these problems we write the equations of motion for each object and then solve them simultaneously to find the unknown. This is illustrated in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_TwoBody" kind="diagram" alt="Two scenes side by side, each with a red car behind a blue car on a road, both facing right, and a purple arrow to the right under the red car. Left: a gap separates the cars; the red car is labeled v₁ ≠ constant and the blue car v₂ = constant, over the words “Car 1 accelerates toward Car 2.” Right: the front of the red car is just behind the blue car, over the words “At a later time Car 1 catches Car 2.”" >}}
A two-body pursuit scenario where car 2 has a constant velocity and car 1 is behind with a constant acceleration. Car 1 catches up with car 2 at a later time.
{{< /mediafigure >}}

*Source note:* the paragraph above the figure speaks of a problem with two cars on wet and dry roads; that example has one car, which stops on two surfaces.

The time and distance required for car 1 to catch car 2 depend on the initial distance car 1 is from car 2 as well as the velocities of both cars and the acceleration of car 1. The kinematic equations describing the motion of both cars must be solved to find these unknowns.

Consider the following example.

**Example.** *Cheetah Catching a Gazelle.* A cheetah waits in hiding behind a bush. The cheetah spots a gazelle running past at 10 m/s. At the instant the gazelle passes the cheetah, the cheetah accelerates from rest at 4 m/s² to catch the gazelle. (a) How long does it take the cheetah to catch the gazelle? (b) What is the displacement of the gazelle and cheetah?

**Strategy.** We use the set of equations for constant acceleration to solve this problem. Since there are two objects in motion, we have separate equations of motion describing each animal. But what links the equations is a common parameter that has the same value for each animal. If we look at the problem closely, it is clear the common parameter to each animal is their position $x$ at a later time $t$. Since they both start at $x_0 = 0$, their displacements are the same at a later time $t$, when the cheetah catches up with the gazelle. If we pick the equation of motion that solves for the displacement for each animal, we can then set the equations equal to each other and solve for the unknown, which is time.

**Solution.** (a) Equation for the gazelle: The gazelle has a constant velocity, which is its average velocity, since it is not accelerating. Therefore, we use the equation for position from average velocity with $x_0 = 0$:

$$x = x_0 + \overline{v}t = \overline{v}t$$

Equation for the cheetah: The cheetah is accelerating from rest, so we use the equation for position with constant acceleration with $x_0 = 0$ and $v_0 = 0$:

$$x = x_0 + v_0t + \frac{1}{2}at^2 = \frac{1}{2}at^2$$

Now we have an equation of motion for each animal with a common parameter, which can be eliminated to find the solution. In this case, we solve for $t$:

$$\begin{aligned} x &= \overline{v}t = \frac{1}{2}at^2 \\[6pt] t &= \frac{2\overline{v}}{a} \end{aligned}$$

The gazelle has a constant velocity of 10 m/s, which is its average velocity. The acceleration of the cheetah is 4 m/s². Evaluating $t$, the time for the cheetah to reach the gazelle, we have

$$t = \frac{2\overline{v}}{a} = \frac{2(10\ \text{m/s})}{4\ \text{m/s}^2} = 5\ \text{s}$$

(b) To get the displacement, we use either the equation of motion for the cheetah or the gazelle, since they should both give the same answer.

Displacement of the cheetah:

$$x = \frac{1}{2}at^2 = \frac{1}{2}(4\ \text{m/s}^2)(5\ \text{s})^2 = 50\ \text{m}$$

Displacement of the gazelle:

$$x = \overline{v}t = 10\ \text{m/s}(5\ \text{s}) = 50\ \text{m}$$

We see that both displacements are equal, as expected.

**Significance.** It is important to analyze the motion of each object and to use the appropriate kinematic equations to describe the individual motion. It is also important to have a good visual perspective of the two-body pursuit problem to see the common parameter that links the motion of both objects.

*Source note:* in the two displacements of part (b), the source prints the time without its unit.

{{< fillin
  question="A bicycle has a constant velocity of 10 m/s. A person starts from rest and begins to run to catch up to the bicycle in 30 s when the bicycle is at the same position as the person. What is the acceleration of the person? Enter the acceleration in m/s²."
  answer="0.67"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.67\ \text{m/s}^2$"
  hint="Write an equation of motion for the position of each, and ask what the two positions have in common at the moment the person catches up."
>}}

## Summary

- When analyzing one-dimensional motion with constant acceleration, identify the known quantities and choose the appropriate equations to solve for the unknowns. Either one or two of the kinematic equations are needed to solve for the unknowns, depending on the known and unknown quantities.
- Two-body pursuit problems always require two equations to be solved simultaneously for the unknowns.

## Key terms

- **two-body pursuit problem** — a kinematics problem in which the unknowns are calculated by solving the kinematic equations simultaneously for two moving objects.

## Practice

### Identify which equations of motion are to be used to solve for unknowns

{{< selfcheck question="State two scenarios of the kinematics of a single object where three known quantities require two kinematic equations to solve for the unknowns." hint="Go through the summary of kinematic equations and note which quantities each equation leaves out." >}}
A good answer names three known quantities and names two unknown ones in each scenario. Sample answer: If the acceleration, time, and displacement are the knowns, and the initial and final velocities are the unknowns, then two kinematic equations must be solved simultaneously. Also if the final velocity, time, and displacement are the knowns then two kinematic equations must be solved for the initial velocity and acceleration.
===CHECKS===
names three known quantities
names two unknown ones in each scenario
{{< /selfcheck >}}

#### Particles moving in a straight line

{{< fillin
  question="A particle moves in a straight line at a constant velocity of 30 m/s. What is its displacement between $t = 0$ and $t$ = 5.0 s? Enter the displacement in meters."
  answer="150"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$150\ \text{m}$"
  hint="Reread the Displacement and Position from Velocity subsection, and ask what the average velocity is when the velocity does not change."
>}}

{{< fillin
  question="A particle moves in a straight line with an initial velocity of 30 m/s and constant acceleration 30 m/s². What is its displacement at $t$ = 5 s? Enter the displacement in meters."
  answer="530"
  accept="520"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$530\ \text{m}$"
  hint="Choose the kinematic equation in which the quantity asked for is the only unknown."
>}}

{{< fillin
  question="A particle moves in a straight line with an initial velocity of 30 m/s and constant acceleration 30 m/s². What is its velocity at this same time, $t$ = 5 s? Enter the velocity in m/s."
  answer="180"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$180\ \text{m/s}$"
  hint="Choose the kinematic equation in which the quantity asked for is the only unknown."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Prob5_img" kind="diagram" alt="Graph of velocity versus time, a smooth curve through 12 dots lettered a to l from left to right, with no scale on either axis. The curve starts on the time axis at a, climbs through b and c, less and less steeply, to d, levels off just past d, and dips a little to e. It then climbs gently through f and g to its highest point, at h, and falls through i, j, and k, more and more steeply, back to the time axis at l." >}}
{{< /mediafigure >}}

{{< multiplechoice
  question="The figure above gives a graph of velocity versus time. Identify the time or times ($t_\text{a}$, $t_\text{b}$, $t_\text{c}$, etc.) at which the acceleration has the greatest positive value."
  answer="$t_\text{a}$"
  hint="Ask what feature of a velocity-versus-time graph shows the acceleration at an instant."
>}}
$t_\text{a}$
$t_\text{b}$
$t_\text{c}$
$t_\text{d}$
$t_\text{e}$
$t_\text{f}$
$t_\text{g}$
$t_\text{h}$
$t_\text{i}$
$t_\text{j}$
$t_\text{k}$
$t_\text{l}$
{{< /multiplechoice >}}

{{< sortbins question="The figure above gives a graph of velocity versus time. At which times is the acceleration zero? At which times is it negative? Sort each lettered time by the sign of the acceleration there. The time labeled d is left out." hint="Ask what feature of a velocity-versus-time graph shows the acceleration at an instant." >}}
{"bins": ["positive", "zero", "negative"],
 "items": [
  {"label": "a", "bin": 0},
  {"label": "b", "bin": 0},
  {"label": "c", "bin": 0},
  {"label": "e", "bin": 1},
  {"label": "f", "bin": 0},
  {"label": "g", "bin": 0},
  {"label": "h", "bin": 1},
  {"label": "i", "bin": 2},
  {"label": "j", "bin": 2},
  {"label": "k", "bin": 2},
  {"label": "l", "bin": 2}
 ]}
{{< /sortbins >}}

{{< selfcheck question="The figure above gives a graph of velocity versus time. Sketch a graph of acceleration versus time corresponding to the graph of velocity versus time given in the figure." hint="Ask what feature of a velocity-versus-time graph shows the acceleration at an instant." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Prob5ans_img" kind="diagram" alt="Graph of acceleration versus time, a smooth curve through 12 dots lettered a to l from left to right, with no scale on either axis. The curve starts at its highest point, a, on the vertical axis, falls slowly through b and c, then steeply to d, still above the time axis. It dips a little below the axis between d and e, meets the axis at e, stays a little above it through f and g, meets it again at h, and then falls below it through i, j, and k to its lowest point, at l." >}}
{{< /mediafigure >}}

The acceleration is greatest at the start and falls to zero where the velocity curve levels off. It is slightly negative while the velocity falls a little, and it is small and positive while the velocity rises again. It is zero where the velocity is greatest, and it grows more and more negative from there to the end.
===CHECKS===
the acceleration is greatest at the start
falls to zero where the velocity curve levels off
it is slightly negative while the velocity falls a little
it is small and positive while the velocity rises again
it is zero where the velocity is greatest
it grows more and more negative from there to the end
{{< /selfcheck >}}

{{< fillin
  question="At $t$ = 10 s, a particle is moving from left to right with a speed of 5.0 m/s. At $t$ = 20 s, the particle is moving right to left with a speed of 8.0 m/s. Assuming the particle’s acceleration is constant, determine its acceleration. Enter the acceleration in m/s², with motion to the right as the positive direction."
  answer="-1.3"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-1.3\ \text{m/s}^2$"
  hint="Write each velocity with its sign, then use the equation for velocity from acceleration and time."
>}}

{{< fillin
  question="At $t$ = 10 s, a particle is moving from left to right with a speed of 5.0 m/s. At $t$ = 20 s, the particle is moving right to left with a speed of 8.0 m/s. Assuming the particle’s acceleration is constant, determine its initial velocity. Enter the velocity at $t = 0$ in m/s, with motion to the right as the positive direction."
  answer="18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$18\ \text{m/s}$"
  hint="Write each velocity with its sign, then use the equation for velocity from acceleration and time."
>}}

{{< fillin
  question="At $t$ = 10 s, a particle is moving from left to right with a speed of 5.0 m/s. At $t$ = 20 s, the particle is moving right to left with a speed of 8.0 m/s. Assuming the particle’s acceleration is constant, determine the instant when its velocity is zero. Enter the time $t$ of that instant in seconds."
  answer="14"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$14\ \text{s}$"
  hint="Write each velocity with its sign, then use the equation for velocity from acceleration and time."
>}}

#### Speeding up from rest

{{< fillin
  question="A bullet in a gun is accelerated from the firing chamber to the end of the barrel at an average rate of $6.20 \times 10^{5}$ m/s² for $8.10 \times 10^{-4}$ s. What is its muzzle velocity (that is, its final velocity)? (The bullet starts from rest.) Enter the muzzle velocity in m/s."
  answer="502"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$502\ \text{m/s}$"
  hint="Choose the kinematic equation in which the final velocity is the only unknown."
>}}

{{< selfcheck question="While entering a freeway, a car accelerates from rest at a rate of 2.40 m/s² for 12.0 s. Draw a sketch of the situation." hint="Follow the sketches in this section’s examples: mark where the motion starts and ends, and write what is known and unknown at each place." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Prob6_img" kind="diagram" alt="A horizontal line between two dots, with a list of values under each dot. Left: v₀ = 0 m/s, t₀ = 0 s, x₀ = 0 m, a = 2.40 m/s². Right: v₀ = ? m/s, t₀ = 12.0 s, x₀ = ? m, a = 2.40 m/s². In each list a green arrow to the right stands under the velocity and another under the acceleration." >}}
{{< /mediafigure >}}

The car starts from rest at one end of a straight line and reaches the other end after 12.0 s. The acceleration, 2.40 m/s², is the same at both ends and points along the motion. The final velocity and the final position are marked as unknown.

*Source note:* the values the sketch lists at its right-hand end are the final ones, $v$, $t$, and $x$, though the sketch writes them with the subscript 0.
===CHECKS===
the car starts from rest at one end of a straight line and reaches the other end after 12.0 s
the acceleration, 2.40 m/s², is the same at both ends and points along the motion
the final velocity and the final position are marked as unknown
{{< /selfcheck >}}

{{< selfcheck question="While entering a freeway, a car accelerates from rest at a rate of 2.40 m/s² for 12.0 s. List the knowns in this problem." hint="Give each known quantity its symbol from the Notation subsection, and read what the words of the problem say about the start of the motion." >}}
Knowns: $a$ = 2.40 m/s², $t$ = 12.0 s, $v_0$ = 0 m/s, and $x_0$ = 0 m.
===CHECKS===
a = 2.40 m/s²
t = 12.0 s
v₀ = 0 m/s
x₀ = 0 m
{{< /selfcheck >}}

{{< fillin
  question="While entering a freeway, a car accelerates from rest at a rate of 2.40 m/s² for 12.0 s. How far does the car travel in those 12.0 s? Enter the distance in meters."
  answer="173"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$173\ \text{m}$"
  hint="Choose the kinematic equation in which the quantity asked for is the only unknown."
>}}

{{< followup >}}
{{< selfcheck question="While entering a freeway, a car accelerates from rest at a rate of 2.40 m/s² for 12.0 s. How far does the car travel in those 12.0 s? To solve this part, first identify the unknown, then indicate how you chose the appropriate equation to solve for it. After choosing the equation, show your steps in solving for the unknown, check your units, and discuss whether the answer is reasonable." hint="Choose the kinematic equation in which the quantity asked for is the only unknown." >}}
The unknown is the distance. The equation for position with constant acceleration has it as its only unknown. $x = x_0 + v_0t + \frac{1}{2}at^2 = \frac{1}{2}at^2$ $= \frac{1}{2}(2.40\ \text{m/s}^2)(12.0\ \text{s})^2 = 172.80\ \text{m}$, the answer seems reasonable at about 172.8 m (173 m to three significant figures). The units agree: m/s² multiplied by s² is m.

*Source note:* the source leaves the factor $\frac{1}{2}$ out of the step with the numbers; its result includes it. The sentences on the unknown, on the choice of equation, and on the units were added here.
===CHECKS===
the equation for position with constant acceleration has it as its only unknown
the answer seems reasonable at about 172.8 m
the units agree
{{< /selfcheck >}}
{{< /followup >}}

{{< fillin
  question="While entering a freeway, a car accelerates from rest at a rate of 2.40 m/s² for 12.0 s. What is the car’s final velocity? Enter the final velocity in m/s."
  answer="28.8"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$28.8\ \text{m/s}$"
  hint="Choose the kinematic equation in which the quantity asked for is the only unknown."
>}}

{{< selfcheck question="Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the left ventricle of the heart. Make a sketch of the situation." hint="Follow the sketches in this section’s examples: mark where the motion starts and ends, and write what is known and unknown at each place." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_03_04_Prob7_img" kind="diagram" alt="A horizontal line between two dots, with a red brace over its whole length and a list of values under each dot. Left: t₀ = 0 s, x₀ = 0 m, v₀ = 0 m/s, a = ?. Right: t₀ = ?, x₀ = 1.80 cm, v₀ = 30.0 cm/s, a = ?." >}}
{{< /mediafigure >}}

The blood starts from rest at one end of a straight line and moves at 30.0 cm/s at the other end, 1.80 cm away. The time and the acceleration are marked as unknown.

*Source note:* the values the sketch lists at its right-hand end are the final ones, $t$, $x$, and $v$, though the sketch writes them with the subscript 0.
===CHECKS===
the blood starts from rest at one end of a straight line
moves at 30.0 cm/s at the other end, 1.80 cm away
the time and the acceleration are marked as unknown
{{< /selfcheck >}}

{{< selfcheck question="Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the left ventricle of the heart. List the knowns in this problem." hint="Give each known quantity its symbol from the Notation subsection, and read what the words of the problem say about the start of the motion." >}}
Knowns: $v$ = 30.0 cm/s, $x$ = 1.80 cm, $v_0$ = 0 cm/s, and $x_0$ = 0 cm.

*Source note:* the source’s list leaves out the two values at the start of the motion.
===CHECKS===
v = 30.0 cm/s
x = 1.80 cm
v₀ = 0 cm/s
x₀ = 0 cm
{{< /selfcheck >}}

{{< fillin
  question="Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the left ventricle of the heart. How long does the acceleration take? Enter the time in seconds."
  answer="0.120"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.120\ \text{s}$"
  hint="Find the acceleration first, with the kinematic equation that needs no information about time. Then use it to find the time."
>}}

{{< followup >}}
{{< selfcheck question="Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the left ventricle of the heart. How long does the acceleration take? To solve this part, first identify the unknown, then discuss how you chose the appropriate equation to solve for it. After choosing the equation, show your steps in solving for the unknown, checking your units." hint="Find the acceleration first, with the kinematic equation that needs no information about time. Then use it to find the time." >}}
The unknown is the time. The equation $v^2 = v_0^2 + 2a(x - x_0)$ has the acceleration as its only unknown, and the equation $v = v_0 + at$ then gives the time.

$$\begin{aligned} a &= \frac{v^2 - v_0^2}{2(x - x_0)} \\[6pt] &= \frac{(30.0\ \text{cm/s})^2 - (0\ \text{cm/s})^2}{2(1.80\ \text{cm})} \\[6pt] &= 250\ \text{cm/s}^2 \\[6pt] t &= \frac{v - v_0}{a} = \frac{30.0\ \text{cm/s}}{250\ \text{cm/s}^2} = 0.120\ \text{s} \end{aligned}$$

The acceleration is $a$ = 250 cm/s², and the time the acceleration takes is $t$ = 0.120 s. The units agree: cm²/s² divided by cm is cm/s², and cm/s divided by cm/s² is s.

*Source note:* the source’s answer gives the two results only; the choice of equations, the working, and the check of the units were added here.
===CHECKS===
the equation v² = v₀² + 2a(x − x₀) has the acceleration as its only unknown
the equation v = v₀ + at then gives the time
the acceleration is a = 250 cm/s²
the time the acceleration takes is t = 0.120 s
the units agree
{{< /selfcheck >}}
{{< /followup >}}

{{< multiplechoice
  question="Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the left ventricle of the heart. Is the time the acceleration takes reasonable when compared with the time for a heartbeat?"
  answer="yes"
  hint="Compare the time with the entry for a heartbeat in the table of orders of magnitude in Section 1.1 The Scope and Scale of Physics."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="A powerful motorcycle can accelerate from rest to 26.8 m/s (100 km/h) in only 3.90 s. What is its average acceleration? Enter the average acceleration in m/s²."
  answer="6.87"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.87\ \text{m/s}^2$"
  hint="Use the definition of average acceleration."
>}}

{{< fillin
  question="A powerful motorcycle can accelerate from rest to 26.8 m/s (100 km/h) in only 3.90 s. Assuming constant acceleration, how far does it travel in that time? Enter the distance in meters."
  answer="52.3"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$52.3\ \text{m}$"
  hint="Use the two equations of the Displacement and Position from Velocity subsection."
>}}

*Source note:* the two speeds this exercise prints are not the same speed; the answers graded for the two items above are worked from the speed in m/s.

{{< fillin
  question="A fireworks shell is accelerated from rest to a velocity of 65.0 m/s over a distance of 0.250 m. Calculate the acceleration. Enter the acceleration in m/s²."
  answer="8450"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$8{,}450\ \text{m/s}^2$"
  hint="Choose the kinematic equation that needs no information about time."
>}}

{{< fillin
  question="A fireworks shell is accelerated from rest to a velocity of 65.0 m/s over a distance of 0.250 m. How long did the acceleration last? Enter the time in seconds."
  answer="0.00769"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.00769\ \text{s}$"
  hint="Use the two equations of the Displacement and Position from Velocity subsection."
>}}

#### Coming to a stop

{{< fillin
  question="A woodpecker’s brain is specially protected from large accelerations by tendon-like attachments inside the skull. While pecking on a tree, the woodpecker’s head comes to a stop from an initial velocity of 0.600 m/s in a distance of only 2.00 mm. Find the acceleration in meters per second squared and in multiples of $g$, where $g$ = 9.80 m/s². Enter the magnitude of the acceleration in multiples of $g$."
  answer="9.18"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$9.18g$"
  hint="Choose the kinematic equation that needs no information about time, and watch the unit of the distance. Then compare the result with $g$."
>}}

{{< fillin
  question="A woodpecker’s brain is specially protected from large accelerations by tendon-like attachments inside the skull. While pecking on a tree, the woodpecker’s head comes to a stop from an initial velocity of 0.600 m/s in a distance of only 2.00 mm. Calculate the stopping time. Enter the stopping time in seconds."
  answer="6.67\times10^{-3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.67 \times 10^{-3}\ \text{s}$"
  hint="Use the two equations of the Displacement and Position from Velocity subsection, and watch the unit of the distance."
>}}

{{< fillin
  question="A woodpecker’s brain is specially protected from large accelerations by tendon-like attachments inside the skull. While pecking on a tree, the woodpecker’s head comes to a stop from an initial velocity of 0.600 m/s in a distance of only 2.00 mm. The tendons cradling the brain stretch, making its stopping distance 4.50 mm (greater than the head and, hence, less acceleration of the brain). What is the brain’s acceleration, expressed in multiples of $g$, where $g$ = 9.80 m/s²? Enter the magnitude of the acceleration in multiples of $g$."
  answer="4.08"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.08g$"
  hint="Choose the kinematic equation that needs no information about time, and watch the unit of the distance. Then compare the result with $g$."
>}}

*Source note:* measurements since have not borne out the protection this exercise describes ([Van Wassenbergh and others, *Current Biology* 32, 3189–3194 (2022)](https://doi.org/10.1016/j.cub.2022.05.052)), and real pecks are much faster ([Wang and others, *PLoS ONE* 6, e26490 (2011)](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0026490)).

{{< fillin
  question="A care package is dropped out of a cargo plane and lands in the forest. If we assume the care package speed on impact is 54 m/s (123 mph), then what is its acceleration? Assume the trees and snow stop it over a distance of 3.0 m. Enter the acceleration in m/s², with the direction of the fall as the positive direction."
  answer="-490"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-490\ \text{m/s}^2$"
  hint="Consider only the motion through the trees and snow, and choose the kinematic equation that needs no information about time."
>}}

*Source note:* the two speeds this exercise prints are not the same speed; the answer graded here is worked from the speed in m/s.

#### Unreasonable results

{{< fillin
  question="Dragsters can actually reach a top speed of 145.0 m/s in only 4.45 s. Calculate the average acceleration for such a dragster. (The dragster starts from rest.) Enter the average acceleration in m/s²."
  answer="32.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$32.6\ \text{m/s}^2$"
  hint="Use the definition of average acceleration."
>}}

{{< fillin
  question="Dragsters can actually reach a top speed of 145.0 m/s in only 4.45 s. Find the final velocity of this dragster starting from rest and accelerating at the rate found in the previous item for 402.0 m (a quarter mile) without using any information on time. Enter the final velocity in m/s."
  answer="162"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$162\ \text{m/s}$"
  hint="Choose the kinematic equation that needs no information about time, and carry the unrounded acceleration into it."
>}}

{{< followup >}}
{{< selfcheck question="Dragsters can actually reach a top speed of 145.0 m/s in only 4.45 s. Why is the final velocity found in the previous item greater than that used to find the average acceleration? (*Hint*: Consider whether the assumption of constant acceleration is valid for a dragster. If not, discuss whether the acceleration would be greater at the beginning or end of the run and what effect that would have on the final velocity.)" hint="Reread what the Notation subsection says about assuming a constant acceleration equal to the average acceleration." >}}
$v > v_\text{max}$, because the assumption of constant acceleration is not valid for a dragster. A dragster changes gears and would have a greater acceleration in first gear than second gear than third gear, and so on. The acceleration would be greatest at the beginning, so it would not be accelerating at 32.6 m/s² during the last few meters, but substantially less, and the final velocity would be less than 162 m/s.

*Source note:* the NHRA says that Top Fuel dragsters, which reach such speeds, “do not use a transmission” but send their power to the wheels through a multistage clutch ([Drag Racing Classes](https://www.nhra.com/nhra-101/drag-racing-classes)). The conclusion does not depend on the gears.
===CHECKS===
the assumption of constant acceleration is not valid for a dragster
the acceleration would be greatest at the beginning
it would not be accelerating at 32.6 m/s² during the last few meters, but substantially less
the final velocity would be less than 162 m/s
{{< /selfcheck >}}
{{< /followup >}}

### Use appropriate equations of motion to solve a two-body pursuit problem

{{< textin
  question="Complete the sentence from the Two-Body Pursuit Problems subsection, on the motions of the objects: “In a two-body pursuit problem, the motions of the objects are ________—meaning, the unknown we seek depends on the motion of both objects.”"
  answer="coupled"
  accept="linked|connected|interrelated"
  hint="Reread the first paragraph of the Two-Body Pursuit Problems subsection."
>}}

{{< multiplechoice
  question="A two-body pursuit problem needs an equation of motion for each object. One object starts from rest and moves with constant acceleration. Which kinematic equation gives its position at a later time from its initial position, its initial velocity, its acceleration, and the time?"
  answer="$x = x_0 + v_0t + \frac{1}{2}at^2$"
  hint="Compare the quantities the question names with the symbols in each equation of the summary of kinematic equations."
>}}
$x = x_0 + \overline{v}t$
$\overline{v} = \frac{v_0 + v}{2}$
$v = v_0 + at$
$x = x_0 + v_0t + \frac{1}{2}at^2$
$v^2 = v_0^2 + 2a(x - x_0)$
{{< /multiplechoice >}}

---

<small>This section is adapted from [University Physics Volume 1, Section 3.4: Motion with Constant Acceleration](https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its five boxed equations kept in boxes; its titled box kept as a box with its title; the seven worked examples set as prose, each with its Strategy, Solution, and Significance; the 13 end-of-section exercises the source keys (one Conceptual Question and 12 Problems) carried in the interactive Practice block as 32 items (20 fill-ins, nine self-checks, two multiple-choice items, and one sort-into-bins item), and the 12 exercises without a printed answer omitted; the two Check Your Understanding exercises carried as two fill-ins at their source positions, without their label, their printed answers serving as the keys rather than appearing as text; a sentence added after each fill-in stem naming the quantity to enter and its unit, and, where the answer depends on it, the positive direction; an exercise with lettered parts divided into one item per question, each stem keeping the givens it needs, a part named by its letter called “the previous item,” the time added after the words “at this same time” in one part, and the blood exercise’s “the answer” written as the time the acceleration takes; the instructions on choosing an equation, showing the steps, checking the units, and judging the answer left out of the fill-ins of the freeway exercise and the blood exercise, and kept, as each exercise gives them, in a self-check on the distance in the first and on the time in the second, and the instruction to solve for the car’s final velocity in the same manner left out; in the exercise on the lettered graph of velocity, a sentence pointing to the graph added to each item, the two questions on zero and on negative acceleration joined in one sorting item, with two sentences added, on how to sort and on the time not sorted, the times of positive acceleration read from the source’s answer graph, the time labeled d left out, and the sketch asked after the items its answer graph would answer; that a rocket, a bullet, and a dragster start from rest added in parentheses to three stems; the acceleration of the woodpecker’s head and of its brain asked as a magnitude and only in multiples of $g$, the source answering the first in that form alone, and the value of $g$ repeated in the second; a further item on the freeway exercise, one on the blood exercise, and one on the dragster exercise, whose question gains the words “found in the previous item,” each appearing once the item before it is answered correctly; the source’s label “Unreasonable results” set as a sub-heading, and three other sub-headings added to the first group; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; an opening sentence and the label “Sample answer:” added to the model answer on the two scenarios; one step of the working in the freeway exercise corrected and its distance also given to three figures, and sentences on the unknown, the choice of equation, and the units added, with a note in the model answer; the list of knowns in the blood exercise completed, with a note in the model answer; notes added to the motorcycle exercise and the care-package exercise, each of which prints one speed in two units that do not agree; the choice of equations, the working, and a check of the units added to the model answer on the time in the blood exercise, with a note in it; sentences describing the drawing added to the model answers that are drawings; notes added in two of those model answers on the subscripts of the sketch; capitals and periods added to model answers; two items added where an objective had no keyed end-of-section exercise (a text-recall item, a cloze on a sentence of the Two-Body Pursuit Problems subsection, and a multiple-choice item on the equations of the titled box); the 12 figures re-encoded as WebP and marked as diagrams or photographs, with their descriptions rewritten from the artwork; “stopping time” corrected to “stopping distance” in the example on how far a car goes, and the unit of the time supplied twice in the example on the cheetah, each with a note; notes added on the difference between two velocities, on the number of solutions of an equation, on the example with wet and dry roads, on the woodpecker exercise, and, inside its model answer, on the gears of a dragster; the graph that only an omitted exercise uses left out; numbered references to figures, equations, and examples replaced with descriptions; two displays broken onto separate rows, and three displays of the spaceship example set together as one, with one row of it broken; punctuation left off displays, and digit-grouping commas added to two numbers in them; and four one-word corrections of grammar (“substitute the knowns,” “time and distance … depend,” “a single object,” and “the trees and snow stop it”).</small>
