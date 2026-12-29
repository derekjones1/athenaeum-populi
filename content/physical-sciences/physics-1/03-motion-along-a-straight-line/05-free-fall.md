---
title: Free Fall
description: >-
  The acceleration due to gravity, the kinematic equations for an object in
  free fall, and how position, velocity, and acceleration change as an object
  rises and falls — adapted from OpenStax University Physics Volume 1,
  Section 3.5.
source_section: "3.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the kinematic equations with the variables $y$ and $g$ to analyze free-fall motion.
- Describe how the values of the position, velocity, and acceleration change during a free fall.
- Solve for the position, velocity, and acceleration as functions of time when an object is in a free fall.
{{< /callout >}}

An interesting application of the equations of motion, from the one that defines instantaneous velocity in [Section 3.2 Instantaneous Velocity and Speed](/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed/) through the one that relates the square of the velocity to the displacement in [Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/), is called *free fall*, which describes the motion of an object falling in a gravitational field, such as near the surface of Earth or other celestial objects of planetary size. Let’s assume the body is falling in a straight line perpendicular to the surface, so its motion is one-dimensional. For example, we can estimate the depth of a vertical mine shaft by dropping a rock into it and listening for the rock to hit the bottom. But “falling,” in the context of free fall, does not necessarily imply the body is moving from a greater height to a lesser height. If a ball is thrown upward, the equations of free fall apply equally to its ascent as well as its descent.

## Gravity

The most remarkable and unexpected fact about falling objects is that if air resistance and friction are negligible, then in a given location all objects fall toward the center of Earth with the *same constant acceleration*, *independent of their mass*. This experimentally determined fact is unexpected because we are so accustomed to the effects of air resistance and friction that we expect light objects to fall slower than heavy ones. Until Galileo Galilei (1564–1642) proved otherwise, people believed that a heavier object has a greater acceleration in a free fall. We now know this is not the case. In the absence of air resistance, heavy objects arrive at the ground at the same time as lighter objects when dropped from the same height (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_03_05_Gravity" kind="diagram" eager="true" alt="Three drawings side by side. Left, labeled “In air”: a blue feather is near the top of the frame, well above a hammer near the bottom. Middle, labeled “In a vacuum”: the hammer and the feather are side by side near the bottom of the frame. Right, labeled “In a vacuum (the hard way)”: an astronaut in a white space suit stands on the gray surface of the Moon under a black sky, with a hammer on one side of the lower legs and a blue feather on the other, at about the same height." >}}
A hammer and a feather fall with the same constant acceleration if air resistance is negligible. This is a general characteristic of gravity not unique to Earth, as astronaut David R. Scott demonstrated in 1971 on the Moon, where the acceleration from gravity is only 1.67 m/s² and there is no atmosphere.
{{< /mediafigure >}}

*Source note:* the caption gives 1.67 m/s² for the Moon; NASA gives the Moon’s surface gravity as 1.62 m/s² ([Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html)).

*Source note:* the paragraph above the drawings names Galileo alone. Simon Stevin had already reported in 1586 that two lead balls, one ten times the weight of the other, fell a given distance in the same time (MacTutor, [Simon Stevin](https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/)).

In the real world, air resistance can cause a lighter object to fall slower than a heavier object of the same size. A tennis ball reaches the ground after a baseball dropped at the same time. (It might be difficult to observe the difference if the height is not large.) Air resistance opposes the motion of an object through the air, and friction between objects—such as between clothes and a laundry chute or between a stone and a pool into which it is dropped—also opposes motion between them.

For the ideal situations of these first few chapters, an object *falling without air resistance or friction* is defined to be in **free fall**. The force of gravity causes objects to fall toward the center of Earth. The acceleration of free-falling objects is therefore called **acceleration due to gravity**. Acceleration due to gravity is constant, which means we can apply the kinematic equations to any falling object where air resistance and friction are negligible. This opens to us a broad class of interesting situations.

Acceleration due to gravity is so important that its magnitude is given its own symbol, $g$. It is constant at any given location on Earth and has the average value

$$g = 9.81\ \text{m/s}^2\ (\text{or } 32.2\ \text{ft/s}^2)$$

Although $g$ varies from 9.78 m/s² to 9.83 m/s², depending on latitude, altitude, underlying geological formations, and local topography, let’s use an average value of 9.8 m/s² rounded to two significant figures in this text unless specified otherwise. Neglecting these effects on the value of $g$ as a result of position on Earth’s surface, as well as effects resulting from Earth’s rotation, we take the direction of acceleration due to gravity to be downward (toward the center of Earth). In fact, its direction *defines* what we call vertical. Note that whether acceleration $a$ in the kinematic equations has the value $+g$ or $-g$ depends on how we define our coordinate system. If we define the upward direction as positive, then $a = -g = -9.8\ \text{m/s}^2$, and if we define the downward direction as positive, then $a = g = 9.8\ \text{m/s}^2$.

## One-Dimensional Motion Involving Gravity

The best way to see the basic features of motion involving gravity is to start with the simplest situations and then progress toward more complex ones. So, we start by considering straight up-and-down motion with no air resistance or friction. These assumptions mean the velocity (if there is any) is vertical. If an object is dropped, we know the initial velocity is zero when in free fall. When the object has left contact with whatever held or threw it, the object is in free fall. When the object is thrown, it has the same initial speed in free fall as it did before it was released. When the object comes in contact with the ground or any other object, it is no longer in free fall and its acceleration of $g$ is no longer valid. Under these circumstances, the motion is one-dimensional and has constant acceleration of magnitude $g$. We represent vertical displacement with the symbol $y$.

{{< titledbox title="Kinematic Equations for Objects in Free Fall" >}}
We assume here that acceleration equals $-g$ (with the positive direction upward).

$$v = v_0 - gt$$

$$y = y_0 + v_0t - \frac{1}{2}gt^2$$

$$v^2 = v_0^2 - 2g(y - y_0)$$
{{< /titledbox >}}

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Free Fall.*

1. Decide on the sign of the acceleration of gravity. In the three free-fall equations above, the acceleration is $-g$, which says the positive direction is upward and the negative direction is downward. In some problems, it may be useful to have the acceleration be $+g$, indicating the positive direction is downward.
2. Draw a sketch of the problem. This helps visualize the physics involved.
3. Record the knowns and unknowns from the problem description. This helps devise a strategy for selecting the appropriate equations to solve the problem.
4. Decide which of the three free-fall equations are to be used to solve for the unknowns.
{{< /callout >}}

*Source note:* step 1 of the strategy above is corrected. The source says there that “acceleration $g$ is negative” and that it may be useful to have “acceleration $g$ as positive”; in this section $g$ is a magnitude and stays positive, and the sign written in front of it gives the direction.

**Example.** *Free Fall of a Ball.* The figure below shows the positions of a ball, at 1-s intervals, with an initial velocity of 4.9 m/s downward, that is thrown from the top of a 98-m-high building. (a) How much time elapses before the ball reaches the ground? (b) What is the velocity when it arrives at the ground?

{{< mediafigure src="physics-1/CNX_UPhysics_03_05_Building" kind="diagram" alt="A tall brick building with a ball beside its top edge and a green arrow pointing straight down from the ball. Five marks down the wall, farther apart toward the ground, are labeled with the time t: 0, 1, 2, 3, and 4 s. Beside them, columns headed x (m) and v (m/s) read 0 and −4.9 at 0 s, −9.8 and −14.7 at 1 s, −29.4 and −24.5 at 2 s, and −58.8 and −34.3 at 3 s. The row for 4 s, at the foot of the wall, gives no position or velocity." >}}
The positions and velocities at 1-s intervals of a ball thrown downward from a tall building at 4.9 m/s.
{{< /mediafigure >}}

*Source note:* the figure heads its column of positions $x$; it is the position that the example calls $y$.

**Strategy.** Choose the origin at the top of the building with the positive direction upward and the negative direction downward. To find the time when the position is −98 m, we use the free-fall equation for position, with $y_0 = 0$, $v_0$ = −4.9 m/s, and $g$ = 9.8 m/s².

**Solution.** (a) Substitute the given values into the equation:

$$\begin{aligned}
y &= y_0 + v_0t - \frac{1}{2}gt^2 \\[6pt]
-98.0\ \text{m} &= 0 - (4.9\ \text{m/s})t \\ &\quad - \frac{1}{2}(9.8\ \text{m/s}^2)t^2
\end{aligned}$$

This simplifies to

$$t^2 + t - 20 = 0$$

This is a quadratic equation with roots $t$ = −5.0 s and $t$ = 4.0 s. The positive root is the one we are interested in, since time $t = 0$ is the time when the ball is released at the top of the building. (The time $t$ = −5.0 s represents the fact that a ball thrown upward from the ground would have been in the air for 5.0 s when it passed by the top of the building moving downward at 4.9 m/s.)

(b) Using the free-fall equation for velocity, we have

$$\begin{aligned}
v &= v_0 - gt \\
&= -4.9\ \text{m/s} - (9.8\ \text{m/s}^2)(4.0\ \text{s}) \\
&= -44.1\ \text{m/s}
\end{aligned}$$

**Significance.** For situations when two roots are obtained from a quadratic equation in the time variable, we must look at the physical significance of both roots to determine which is correct. Since $t = 0$ corresponds to the time when the ball was released, the negative root would correspond to a time before the ball was released, which is not physically meaningful. When the ball hits the ground, its velocity is not immediately zero, but as soon as the ball interacts with the ground, its acceleration is not $g$ and it accelerates with a different value over a short time to zero velocity. This problem shows how important it is to establish the correct coordinate system and to keep the signs of $g$ in the kinematic equations consistent.

**Example.** *Vertical Motion of a Baseball.* A batter hits a baseball straight upward at home plate and the ball is caught 5.0 s after it is struck (shown in the figure below). (a) What is the initial velocity of the ball? (b) What is the maximum height the ball reaches? (c) How long does it take to reach the maximum height? (d) What is the acceleration at the top of its path? (e) What is the velocity of the ball when it is caught? Assume the ball is hit and caught at the same location.

{{< mediafigure src="physics-1/CNX_UPhysics_03_05_Batter" kind="diagram" alt="Two drawings of home plate on a baseball field. Left, labeled t = 0: a batter stands beside the plate with a bat, and a green arrow points straight up from a ball above the plate, marked y = 0. Right, labeled t = 5.0 s: a catcher stands at the plate with a mitt raised toward the ball, which is marked y = 0 at the same height as on the left, and a green arrow points straight down to the ball." >}}
A baseball hit straight up is caught by the catcher 5.0 s later.
{{< /mediafigure >}}

**Strategy.** Choose a coordinate system with a positive $y$-axis that is straight up and with an origin that is at the spot where the ball is hit and caught.

**Solution.** (a) The free-fall equation for position gives

$$y = y_0 + v_0t - \frac{1}{2}gt^2$$

$$0 = 0 + v_0(5.0\ \text{s}) - \frac{1}{2}(9.8\ \text{m/s}^2)(5.0\ \text{s})^2$$

which gives $v_0$ = 24.5 m/s.

(b) At the maximum height, $v = 0$. With $v_0$ = 24.5 m/s, the free-fall equation for the square of the velocity gives

$$v^2 = v_0^2 - 2g(y - y_0)$$

$$0 = (24.5\ \text{m/s})^2 - 2(9.8\ \text{m/s}^2)(y - 0)$$

or

$$y = 30.6\ \text{m}$$

(c) To find the time when $v = 0$, we use the free-fall equation for velocity:

$$v = v_0 - gt$$

$$0 = 24.5\ \text{m/s} - (9.8\ \text{m/s}^2)t$$

This gives $t$ = 2.5 s. Since the ball rises for 2.5 s, the time to fall is 2.5 s.

(d) The acceleration is 9.8 m/s² everywhere, even when the velocity is zero at the top of the path. Although the velocity is zero at the top, it is changing at the rate of 9.8 m/s² downward.

(e) The velocity at $t$ = 5.0 s can be determined with the free-fall equation for velocity:

$$\begin{aligned}
v &= v_0 - gt \\
&= 24.5\ \text{m/s} - 9.8\ \text{m/s}^2(5.0\ \text{s}) \\
&= -24.5\ \text{m/s}
\end{aligned}$$

**Significance.** The ball returns with the speed it had when it left. This is a general property of free fall for any initial velocity. We used a single equation to go from throw to catch, and did not have to break the motion into two segments, upward and downward. We are used to thinking that the effect of gravity is to create free fall downward toward Earth. It is important to understand, as illustrated in this example, that objects moving upward away from Earth are also in a state of free fall.

{{< fillin
  question="A chunk of ice breaks off a glacier and falls 30.0 m before it hits the water. Assuming it falls freely (there is no air resistance), how long does it take to hit the water? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="2.47"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.47\ \text{s}$"
  hint="Use the free-fall equation for position, and ask what the words “breaks off” say about the initial velocity."
>}}

{{< multiplechoice
  question="A chunk of ice breaks off a glacier and falls 30.0 m before it hits the water. Assume it falls freely (there is no air resistance). Which quantity increases faster, the speed of the ice chunk or its distance traveled?"
  answer="distance traveled"
  hint="Compare how the time enters the free-fall equation for velocity and the one for position."
>}}
speed
distance traveled
{{< /multiplechoice >}}

**Example.** *Rocket Booster.* A small rocket with a booster blasts off and heads straight upward. When at a height of 5.0 km and velocity of 200.0 m/s, it releases its booster. (a) What is the maximum height the booster attains? (b) What is the velocity of the booster at a height of 6.0 km? Neglect air resistance.

{{< mediafigure src="physics-1/CNX_UPhysics_03_05_Rocket" kind="diagram" alt="A slender gray rocket with a pointed nose and fins at its base stands upright in flight, with orange flame below it. Under the flame is the booster it has released, a short gray tube with larger fins. Beside the booster a green arrow, labeled vector v₀, points straight up." >}}
A rocket releases its booster at a given height and velocity. How high and how fast does the booster go?
{{< /mediafigure >}}

**Strategy.** We need to select the coordinate system for the acceleration of gravity, which we take as negative downward. We are given the initial velocity of the booster and its height. We consider the point of release as the origin. We know the velocity is zero at the maximum position within the acceleration interval; thus, the velocity of the booster is zero at its maximum height, so we can use this information as well. From these observations, we use the free-fall equation for the square of the velocity, which gives us the maximum height of the booster. We also use the same equation to give the velocity at 6.0 km. The initial velocity of the booster is 200.0 m/s.

**Solution.** (a) From the free-fall equation for the square of the velocity, $v^2 = v_0^2 - 2g(y - y_0)$. With $v = 0$ and $y_0 = 0$, we can solve for $y$:

$$y = \frac{v_0^2}{2g} = \frac{(2.0 \times 10^2\ \text{m/s})^2}{2(9.8\ \text{m/s}^2)} = 2{,}040.8\ \text{m}$$

This solution gives the maximum height of the booster in our coordinate system, which has its origin at the point of release, so the maximum height of the booster is roughly 7.0 km.

(b) An altitude of 6.0 km corresponds to $y$ = $1.0 \times 10^3$ m in the coordinate system we are using. The other initial conditions are $y_0 = 0$ and $v_0$ = 200.0 m/s.

We have, from the free-fall equation for the square of the velocity,

$$\begin{aligned}
v^2 &= (200.0\ \text{m/s})^2 - 2(9.8\ \text{m/s}^2)(1.0 \times 10^3\ \text{m}) \\
&\Rightarrow v = \pm 142.8\ \text{m/s}
\end{aligned}$$

**Significance.** We have both a positive and negative solution in (b). Since our coordinate system has the positive direction upward, the +142.8 m/s corresponds to a positive upward velocity at 6000 m during the upward leg of the trajectory of the booster. The value $v$ = −142.8 m/s corresponds to the velocity at 6000 m on the downward leg. This example is also important in that an object is given an initial velocity at the origin of our coordinate system, but the origin is at an altitude above the surface of Earth, which must be taken into account when forming the solution.

{{< callout type="info" >}}
**Interactive**

Engage the [PhET simulation](https://openstax.org/l/21equatgraph) to learn about graphing polynomials. The shape of the curve changes as the constants are adjusted. View the curves for the individual terms (for example, $y = bx$) to see how they add to generate the polynomial curve.
{{< /callout >}}

## Summary

- An object in free fall experiences constant acceleration if air resistance is negligible.
- On Earth, all free-falling objects have an acceleration $g$ due to gravity, which averages $g$ = 9.81 m/s².
- For objects in free fall, the upward direction is normally taken as positive for displacement, velocity, and acceleration.

## Key terms

- **acceleration due to gravity** — acceleration of an object as a result of gravity.
- **free fall** — the state of movement that results from gravitational force only.

## Practice

### Use the kinematic equations with the variables $y$ and $g$ to analyze free-fall motion

{{< fillin
  question="The severity of a fall depends on your speed when you strike the ground. All factors but the acceleration from gravity being the same, how many times higher could a safe fall occur on the Moon than on Earth (gravitational acceleration on the Moon is about one-sixth that of the Earth)? Enter how many times higher, as a whole number."
  answer="6"
  answerForm="whole-number"
  answerDisplay="$6$"
  hint="Write the free-fall equations for a fall from rest on Earth and for one on the Moon, and ask which quantity is the same for both when the falls are equally safe."
>}}

{{< followup >}}
{{< selfcheck question="The severity of a fall depends on your speed when you strike the ground. All factors but the acceleration from gravity being the same, how many times higher could a safe fall occur on the Moon than on Earth (gravitational acceleration on the Moon is about one-sixth that of the Earth)? Show how the answer follows from the equations of free fall." hint="Write the free-fall equations for a fall from rest on Earth and for one on the Moon, and ask which quantity is the same for both when the falls are equally safe." >}}
Earth $v = v_0 - gt = -gt$; Moon $v' = -\frac{g}{6}t'$; $v = v'$, $-gt = -\frac{g}{6}t'$, $t' = 6t$; Earth $y = -\frac{1}{2}gt^2$; Moon $y' = -\frac{1}{2}\frac{g}{6}(6t)^2 = -\frac{1}{2}g6t^2 = -6(\frac{1}{2}gt^2) = 6y$.

*Source note:* the last step of this answer is not the one the source prints; the source’s does not follow from its own expression for $y$.
===CHECKS===
v = v′
t′ = 6t
−6(½gt²) = 6y
{{< /selfcheck >}}
{{< /followup >}}

{{< selfcheck question="A rescue helicopter is hovering over a person whose boat has sunk. One of the rescuers throws a life preserver straight down to the victim with an initial velocity of 1.40 m/s and observes that it takes 1.8 s to reach the water. List the knowns in this problem. Note that the downdraft of the helicopter reduces the effects of air resistance on the falling life preserver, so that an acceleration equal to that of gravity is reasonable. (Take upward as positive.)" hint="Go through the symbols of the free-fall equations one by one, and ask whether the problem states or implies a value for each." >}}
Knowns: $a$ = −9.8 m/s², $v_0$ = −1.4 m/s, $t$ = 1.8 s, $y_0$ = 0 m.
===CHECKS===
a = −9.8 m/s²
v₀ = −1.4 m/s
t = 1.8 s
y₀ = 0 m
{{< /selfcheck >}}

{{< fillin
  question="A rescue helicopter is hovering over a person whose boat has sunk. One of the rescuers throws a life preserver straight down to the victim with an initial velocity of 1.40 m/s and observes that it takes 1.8 s to reach the water. How high above the water was the preserver released? Note that the downdraft of the helicopter reduces the effects of air resistance on the falling life preserver, so that an acceleration equal to that of gravity is reasonable. Use $g$ = 9.80 m/s². Enter the height in meters."
  answer="18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$18\ \text{m}$"
  hint="Put the origin at the point of release, and use the free-fall equation for position."
>}}

{{< fillin
  question="A diver bounces straight up from a diving board, avoiding the diving board on the way down, and falls feet first into a pool. She starts with a velocity of 4.00 m/s and her takeoff point is 1.80 m above the pool. What is her highest point above the board? Use $g$ = 9.80 m/s². Enter the height above the board in meters."
  answer="0.816"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.816\ \text{m}$"
  hint="Recall what the velocity is at the highest point, and use the free-fall equation for the square of the velocity."
>}}

{{< fillin
  question="A diver bounces straight up from a diving board, avoiding the diving board on the way down, and falls feet first into a pool. She starts with a velocity of 4.00 m/s and her takeoff point is 1.80 m above the pool. How long a time are her feet in the air? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="1.14"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.14\ \text{s}$"
  hint="Put the origin at the board, use the free-fall equation for position for the whole flight, and solve the quadratic equation in the time."
>}}

{{< fillin
  question="A diver bounces straight up from a diving board, avoiding the diving board on the way down, and falls feet first into a pool. She starts with a velocity of 4.00 m/s and her takeoff point is 1.80 m above the pool. What is her velocity when her feet hit the water? Use $g$ = 9.80 m/s². Enter the magnitude of the velocity in m/s."
  answer="7.16"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$7.16\ \text{m/s}$"
  hint="Put the origin at the board, and use the free-fall equation for the square of the velocity."
>}}

{{< fillin
  question="A very strong, but inept, shot putter puts the shot straight up vertically with an initial velocity of 11.0 m/s. How long a time does he have to get out of the way if the shot was released at a height of 2.20 m and he is 1.80 m tall? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="2.28"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.28\ \text{s}$"
  hint="Decide where the shot is, relative to its point of release, when it reaches the top of his head, and use the free-fall equation for position."
>}}

{{< fillin
  question="A kangaroo can jump over an object 2.50 m high. Considering just its vertical motion, calculate its vertical speed when it leaves the ground. Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="7.00"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$7.00\ \text{m/s}$"
  hint="Recall what the vertical velocity is at the top of the jump, and use the free-fall equation for the square of the velocity."
>}}

{{< fillin
  question="A kangaroo can jump over an object 2.50 m high. How long a time is it in the air? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="1.43"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.43\ \text{s}$"
  hint="Find the speed at takeoff first, then use the free-fall equation for velocity, and ask how the way up compares with the way down."
>}}

{{< fillin
  question="There is a 250-m-high cliff at Half Dome in Yosemite National Park in California. Suppose a boulder breaks loose from the top of this cliff. How fast will it be going when it strikes the ground? Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="70.0"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$70.0\ \text{m/s}$"
  hint="Use the free-fall equation for the square of the velocity, and ask what the words “breaks loose” say about the initial velocity."
>}}

{{< fillin
  question="There is a 250-m-high cliff at Half Dome in Yosemite National Park in California. Suppose a boulder breaks loose from the top of this cliff. Assuming a reaction time of 0.300 s, how long a time will a tourist at the bottom have to get out of the way after hearing the sound of the rock breaking loose (neglecting the height of the tourist, which would become negligible anyway if hit)? The speed of sound is 335.0 m/s on this day. Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="6.10"
  accept="6.09"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.10\ \text{s}$"
  hint="Draw a time line that starts when the boulder breaks loose, and mark on it when the sound arrives, when the tourist reacts, and when the boulder lands."
>}}

*Source note:* the answer graded here is not the one the source prints for the time the tourist has to get out of the way; the source’s value does not follow from the stem’s data.

### Describe how the values of the position, velocity, and acceleration change during a free fall

{{< multiplechoice
  question="An object that is thrown straight up falls back to Earth. This is one-dimensional motion. Does its velocity change direction?"
  answer="yes"
  hint="Take upward as positive, and follow the object through its whole flight with the free-fall equation for velocity."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="An object that is thrown straight up falls back to Earth. This is one-dimensional motion. Does the acceleration have the same sign on the way up as on the way down?"
  answer="yes"
  hint="Take upward as positive, and follow the object through its whole flight with the free-fall equation for velocity."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="An object that is thrown straight up falls back to Earth. This is one-dimensional motion. When is its velocity zero?" hint="Take upward as positive, and follow the object through its whole flight with the free-fall equation for velocity." >}}
At the top of its trajectory.
===CHECKS===
at the top of its trajectory
{{< /selfcheck >}}

### Solve for the position, velocity, and acceleration as functions of time when an object is in a free fall

{{< fillin
  question="Calculate the displacement and velocity at a time of 0.500 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the displacement in meters, with upward as the positive direction."
  answer="-8.23"
  accept="-8.22"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-8.23\ \text{m}$"
  hint="Put the origin at the point of release, and use the free-fall equation for position."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 0.500 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the velocity in m/s, with upward as the positive direction."
  answer="-18.9"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-18.9\ \text{m/s}$"
  hint="Give the initial velocity its sign for the direction the question calls positive, and use the free-fall equation for velocity."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 1.00 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the displacement in meters, with upward as the positive direction."
  answer="-18.9"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-18.9\ \text{m}$"
  hint="Put the origin at the point of release, and use the free-fall equation for position."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 1.00 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the velocity in m/s, with upward as the positive direction."
  answer="-23.8"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-23.8\ \text{m/s}$"
  hint="Give the initial velocity its sign for the direction the question calls positive, and use the free-fall equation for velocity."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 1.50 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the displacement in meters, with upward as the positive direction."
  answer="-32.0"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-32.0\ \text{m}$"
  hint="Put the origin at the point of release, and use the free-fall equation for position."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 1.50 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the velocity in m/s, with upward as the positive direction."
  answer="-28.7"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-28.7\ \text{m/s}$"
  hint="Give the initial velocity its sign for the direction the question calls positive, and use the free-fall equation for velocity."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 2.00 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the displacement in meters, with upward as the positive direction."
  answer="-47.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-47.6\ \text{m}$"
  hint="Put the origin at the point of release, and use the free-fall equation for position."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 2.00 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the velocity in m/s, with upward as the positive direction."
  answer="-33.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-33.6\ \text{m/s}$"
  hint="Give the initial velocity its sign for the direction the question calls positive, and use the free-fall equation for velocity."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 2.50 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the displacement in meters, with upward as the positive direction."
  answer="-65.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-65.6\ \text{m}$"
  hint="Put the origin at the point of release, and use the free-fall equation for position."
>}}

{{< fillin
  question="Calculate the displacement and velocity at a time of 2.50 s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the velocity in m/s, with upward as the positive direction."
  answer="-38.5"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-38.5\ \text{m/s}$"
  hint="Give the initial velocity its sign for the direction the question calls positive, and use the free-fall equation for velocity."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 3.5: Free Fall](https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its titled box kept as a box with its title, its quantity symbols set as math in running text, and a digit-grouping comma added to a four-digit number inside math; two long equations broken into aligned rows to fit the column; cross-references to numbered equations and figures replaced by describing phrases, and the opening paragraph’s two references to equations of other sections of this book linked to those sections’ pages; the sign of the acceleration corrected in the first step of the problem-solving strategy, with a Source note; Source notes added on the Moon’s gravity in the caption of the hammer and the feather, on who first showed that objects of different weights fall alike, and on the letter that heads the positions in the figure of the building; the three worked examples set as prose, with the parts the source titles; the four figures re-encoded as WebP, with alt text written from the artwork; the simulation the source embeds given as a link, its “below” dropped and the spelling “Phet” corrected to “PhET”; the Check Your Understanding question adapted as one fill-in and one multiple-choice item at its source position, without its label, one item per question, its condition on free fall restated as a sentence of its own on the second item, its printed answers serving as the keys rather than appearing as text, with a sentence added after the fill-in’s stem naming the quantity to enter; the eight end-of-section exercises the source keys (two Conceptual Questions and six Problems) adapted into the interactive Practice block as 20 fill-ins, two multiple-choice items, and three self-checks, one item per lettered part and per quantity asked, each part restated with the exercise’s lead-in and the parts on the rock thrown from the bridge in the singular, with a sentence added after each fill-in’s stem naming what to enter; the direction taken as positive named in the closing sentence of each item on that rock, and the magnitude alone asked for the diver’s velocity at the water, where the source’s answer prints no direction; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; the helicopter exercise’s note on the downdraft kept with both of its parts, and a parenthesis naming the positive direction, which the source’s answer assumes, added to the first of them; the source’s working for the question on a safe fall on the Moon set in a self-check of its own, with a sentence added to its stem asking for the working, which appears once the fill-in before it is answered correctly, and the last step of that working corrected, with a Source note; the question of when a thrown object’s velocity is zero moved after the two that follow it in the source; capitals, separating punctuation, and periods added to the self-checks’ model answers; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s key for the time the tourist has to get out of the way corrected, with a Source note; and the nine end-of-section exercises the source prints no answer for omitted.</small>
