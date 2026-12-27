---
title: Relative Motion in One and Two Dimensions
description: >-
  Reference frames, the position, velocity, and acceleration equations that
  link two or more frames, and relative velocity problems in one and two
  dimensions — adapted from OpenStax University Physics Volume 1,
  Section 4.5.
source_section: "4.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the concept of reference frames.
- Write the position and velocity vector equations for relative motion.
- Draw the position and velocity vectors for relative motion.
- Analyze one-dimensional and two-dimensional relative motion problems using the position and velocity vector equations.
{{< /callout >}}

Motion does not happen in isolation. If you’re riding in a train moving at 10 m/s east, this velocity is measured relative to the ground on which you’re traveling. However, if another train passes you at 15 m/s east, your velocity relative to this other train is different from your velocity relative to the ground. Your velocity relative to the other train is 5 m/s west. To explore this idea further, we first need to establish some terminology.

## Reference Frames

To discuss relative motion in one or more dimensions, we first introduce the concept of **reference frames**. When we say an object has a certain velocity, we must state it has a velocity with respect to a given reference frame. In most examples we have examined so far, this reference frame has been Earth. If you say a person is sitting in a train moving at 10 m/s east, then you imply the person on the train is moving relative to the surface of Earth at this velocity, and Earth is the reference frame. We can expand our view of the motion of the person on the train and say Earth is spinning in its orbit around the Sun, in which case the motion becomes more complicated. In this case, the solar system is the reference frame. In summary, all discussion of relative motion must define the reference frames involved. We now develop a method to refer to reference frames in relative motion. This method makes an approximation that breaks down near the speed of light, where the more accurate methods of special relativity are needed, but is extremely accurate for everyday speeds (see “Relativity” in *University Physics Volume 3*).

*Source note:* “spinning in its orbit” puts two motions in one phrase: Earth spins on its axis, and it moves in its orbit around the Sun.

## Relative Motion in One Dimension

We introduce relative motion in one dimension first, because the velocity vectors simplify to having only two possible directions. Take the example of the person sitting in a train moving east. If we choose east as the positive direction and Earth as the reference frame, then we can write the velocity of the train with respect to the Earth as $\vec{\mathbf{v}}_\text{TE}$ = 10 m/s $\hat{\mathbf{i}}$ east, where the subscripts TE refer to train and Earth. Let’s now say the person gets up out of her seat and walks toward the back of the train at 2 m/s. This tells us she has a velocity relative to the reference frame of the train. Since the person is walking west, in the negative direction, we write her velocity with respect to the train as $\vec{\mathbf{v}}_\text{PT}$ = −2 m/s $\hat{\mathbf{i}}$. We can add the two velocity vectors to find the velocity of the person with respect to Earth. This **relative velocity** is written as

$$\vec{\mathbf{v}}_\text{PE} = \vec{\mathbf{v}}_\text{PT} + \vec{\mathbf{v}}_\text{TE}$$

Note the ordering of the subscripts for the various reference frames in this equation. The subscripts for the coupling reference frame, which is the train, appear consecutively in the right-hand side of the equation. The figure below shows the correct order of subscripts when forming the vector equation.

{{< mediafigure src="physics-1/CNX_UPhysics_04_05_Veladd" kind="diagram" alt="The equation vector v sub PE equals vector v sub PT plus vector v sub TE, with two brackets drawn under its right-hand side. The inner bracket joins the T of the subscript PT to the T of the subscript TE. The outer bracket joins the P of PT to the E of TE." eager="true" >}}
When constructing the vector equation, the subscripts for the coupling reference frame appear consecutively on the inside. The subscripts on the left-hand side of the equation are the same as the two outside subscripts on the right-hand side of the equation.
{{< /mediafigure >}}

Adding the vectors, we find $\vec{\mathbf{v}}_\text{PE}$ = 8 m/s $\hat{\mathbf{i}}$, so the person is moving 8 m/s east with respect to Earth. Graphically, this is shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_04_05_Train_replaced" kind="diagram" alt="Three horizontal green arrows, one under another, their right-hand ends in line, each with a value at its left and a symbol and a phrase at its right. The top arrow, the longest, points right: 10 m/s, vector v sub TE, “Velocity of train with respect to Earth.” The middle arrow, the shortest, points left: −2 m/s, vector v sub PT, “Velocity of person with respect to train.” The bottom arrow, a little shorter than the top one, points right: 8 m/s, vector v sub PE, “Velocity of person with respect to Earth.”" >}}
Velocity vectors of the train with respect to Earth, person with respect to the train, and person with respect to Earth.
{{< /mediafigure >}}

## Relative Velocity in Two Dimensions

We can now apply these concepts to describing motion in two dimensions. Consider a particle $P$ and reference frames $S$ and $S'$, as shown in the figure below. The position of the origin of $S'$ as measured in $S$ is $\vec{\mathbf{r}}_{S'S}$, the position of $P$ as measured in $S'$ is $\vec{\mathbf{r}}_{PS'}$, and the position of $P$ as measured in $S$ is $\vec{\mathbf{r}}_{PS}$.

{{< mediafigure src="physics-1/CNX_UPhysics_04_05_Posvect" kind="diagram" alt="Two sets of three axes. The axes x, y, and z meet at an origin labeled S. The axes x′, y′, and z′, turned the same way, meet at an origin labeled S′, above and to the right of S. A purple arrow, vector r sub S′S, runs from S to S′. A black arrow, vector r sub PS′, runs from S′ to a red point labeled P, farther up and to the right. A longer black arrow, vector r sub PS, runs from S to P and closes the triangle." >}}
The positions of particle $P$ relative to frames $S$ and $S'$ are $\vec{\mathbf{r}}_{PS}$ and $\vec{\mathbf{r}}_{PS'}$, respectively.
{{< /mediafigure >}}

From the figure above we see that

{{< equationbox >}}
$$\vec{\mathbf{r}}_{PS} = \vec{\mathbf{r}}_{PS'} + \vec{\mathbf{r}}_{S'S}$$
{{< /equationbox >}}

The relative velocities are the time derivatives of the position vectors. Therefore,

{{< equationbox >}}
$$\vec{\mathbf{v}}_{PS} = \vec{\mathbf{v}}_{PS'} + \vec{\mathbf{v}}_{S'S}$$
{{< /equationbox >}}

*The velocity of a particle relative to* $S$ *is equal to its velocity relative to* $S'$ *plus the velocity of* $S'$ *relative to* $S$.

We can extend this relative velocity equation to any number of reference frames. For particle $P$ with velocities $\vec{\mathbf{v}}_{PA}$, $\vec{\mathbf{v}}_{PB}$, and $\vec{\mathbf{v}}_{PC}$ in frames $A$, $B$, and $C$,

{{< equationbox >}}
$$\vec{\mathbf{v}}_{PC} = \vec{\mathbf{v}}_{PA} + \vec{\mathbf{v}}_{AB} + \vec{\mathbf{v}}_{BC}$$
{{< /equationbox >}}

We can also see how the accelerations are related as observed in two reference frames by differentiating the relative velocity equation for two frames:

{{< equationbox >}}
$$\vec{\mathbf{a}}_{PS} = \vec{\mathbf{a}}_{PS'} + \vec{\mathbf{a}}_{S'S}$$
{{< /equationbox >}}

We see that if the velocity of $S'$ relative to $S$ is a constant, then $\vec{\mathbf{a}}_{S'S} = 0$ and

$$\vec{\mathbf{a}}_{PS} = \vec{\mathbf{a}}_{PS'}$$

This says the acceleration of a particle is the same as measured by two observers moving at a constant velocity relative to each other.

**Example.** *Motion of a Car Relative to a Truck.* A truck is traveling south at a speed of 70 km/h toward an intersection. A car is traveling east toward the intersection at a speed of 80 km/h (shown in the figure below). What is the velocity of the car relative to the truck?

{{< mediafigure src="physics-1/CNX_UPhysics_04_05_Cartruck" kind="diagram" alt="A gray truck and a red car seen from above, with a compass rose at the upper left on which north is up and east is to the right. The truck is at the upper right with its cab toward the bottom of the picture; a green arrow, vector v sub TE, labeled 70 km/h, points down from it. The car is at the lower left; a green arrow, vector v sub CE, labeled 80 km/h, points right from it. The lines of the two arrows would cross at the lower right." >}}
A car travels east toward an intersection while a truck travels south toward the same intersection.
{{< /mediafigure >}}

**Strategy.** First, we must establish the reference frame common to both vehicles, which is Earth. Then, we write the velocities of each with respect to the reference frame of Earth, which enables us to form a vector equation that links the car, the truck, and Earth to solve for the velocity of the car with respect to the truck.

**Solution.** The velocity of the car with respect to Earth is $\vec{\mathbf{v}}_\text{CE}$ = 80 km/h $\hat{\mathbf{i}}$. The velocity of the truck with respect to Earth is $\vec{\mathbf{v}}_\text{TE}$ = −70 km/h $\hat{\mathbf{j}}$. Using the velocity addition rule, the relative motion equation we are seeking is

$$\vec{\mathbf{v}}_\text{CT} = \vec{\mathbf{v}}_\text{CE} + \vec{\mathbf{v}}_\text{ET}$$

Here, $\vec{\mathbf{v}}_\text{CT}$ is the velocity of the car with respect to the truck, and Earth is the connecting reference frame. Since we have the velocity of the truck with respect to Earth, the negative of this vector is the velocity of Earth with respect to the truck: $\vec{\mathbf{v}}_\text{ET} = -\vec{\mathbf{v}}_\text{TE}$. The vector diagram of this equation is shown in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_04_05_Cartrrel_replace" kind="diagram" alt="A right triangle of three arrows under the equation vector v sub CT equals vector v sub CE plus vector v sub ET, with a compass rose at the upper left on which north is up and east is to the right. A light blue arrow, vector v sub CE, points right along the base. A second light blue arrow, vector v sub ET, points up from the head of the first. A dark blue arrow, vector v sub CT, runs from the tail of the first to the head of the second. An arc between the dark arrow and the base is labeled θ." >}}
Vector diagram of the vector equation $\vec{\mathbf{v}}_\text{CT} = \vec{\mathbf{v}}_\text{CE} + \vec{\mathbf{v}}_\text{ET}$.
{{< /mediafigure >}}

We can now solve for the velocity of the car with respect to the truck:

$$\begin{aligned} \left|\vec{\mathbf{v}}_\text{CT}\right| &= \sqrt{(80.0\ \text{km/h})^2 + (70.0\ \text{km/h})^2} \\ &= 106\ \text{km/h} \end{aligned}$$

and

$$\theta = \tan^{-1}\left(\frac{70.0}{80.0}\right) = 41.2^\circ\ \text{north of east}$$

**Significance.** Drawing a vector diagram showing the velocity vectors can help in understanding the relative velocity of the two objects.

{{< fillin
  question="A boat heads due north, moving at 4.5 m/s relative to the water of a river that is running east at 3.0 m/s. What is the velocity of the boat with respect to Earth? Enter the magnitude of the velocity in m/s."
  answer="5.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5.4\ \text{m/s}$"
  hint="Write the relative velocity equation that links the boat, the water, and Earth, then draw its vector diagram: the velocity asked for is one side of a right triangle."
>}}

{{< fillin
  question="A boat heads due north, moving at 4.5 m/s relative to the water of a river that is running east at 3.0 m/s. What is the velocity of the boat with respect to Earth? Enter the direction of the velocity as an angle in degrees, measured east of north."
  answer="34"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$34^\circ$ east of north"
  hint="Write the relative velocity equation that links the boat, the water, and Earth, then draw its vector diagram: the velocity asked for is one side of a right triangle."
>}}

**Example.** *Flying a Plane in a Wind.* A pilot must fly a plane due north to reach their destination. The plane can fly at 300 km/h in still air. A wind is blowing out of the northeast at 90 km/h. (a) In what direction must the pilot head the plane to fly due north? (b) What is the speed of the plane relative to the ground?

**Strategy.** The pilot must point the plane somewhat east of north to compensate for the wind velocity. We need to construct a vector equation that contains the velocity of the plane with respect to the ground, the velocity of the plane with respect to the air, and the velocity of the air with respect to the ground. Since these last two quantities are known, we can solve for the velocity of the plane with respect to the ground. We can graph the vectors and use this diagram to evaluate the magnitude of the plane’s velocity with respect to the ground. The diagram will also tell us the angle the plane’s velocity makes with north with respect to the air, which is the direction the pilot must head the plane.

*Source note:* the strategy counts the velocity of the plane with respect to the air among the known quantities. Only its magnitude is known; its direction is what the first question asks. The whole of the wind’s velocity is known, and so is the direction of the plane’s velocity with respect to the ground.

**Solution.** The vector equation is $\vec{\mathbf{v}}_\text{PG} = \vec{\mathbf{v}}_\text{PA} + \vec{\mathbf{v}}_\text{AG}$, where P = plane, A = air, and G = ground. From the geometry in the figure below, we can solve easily for the magnitude of the velocity of the plane with respect to the ground and the angle of the plane’s heading, $\theta$.

{{< mediafigure src="physics-1/CNX_UPhysics_04_05_Planhead" kind="diagram" alt="A narrow triangle of three blue arrows, with a compass rose at the upper left on which north is up and east is to the right. Vector v sub PG points straight up, with an airplane drawn on it, nose up. Vector v sub PA starts at the same point and runs up and to the right, past the height of the first arrow’s head. Vector v sub AG runs from the head of vector v sub PA down and to the left to the head of vector v sub PG. The angle between the two arrows from the bottom is labeled θ, and the angle between vector v sub AG and a dashed horizontal line at its tail is labeled 45°." >}}
Vector diagram for the relative velocity equation showing the vectors $\vec{\mathbf{v}}_\text{PA}$, $\vec{\mathbf{v}}_\text{AG}$, and $\vec{\mathbf{v}}_\text{PG}$.
{{< /mediafigure >}}

*Source note:* the source’s caption refers to the equation that relates positions in two frames; the vectors of the diagram are velocities, so the caption here names the relative velocity equation.

Known quantities:

$$\begin{aligned} \left|\vec{\mathbf{v}}_\text{PA}\right| &= 300\ \text{km/h} \\ \left|\vec{\mathbf{v}}_\text{AG}\right| &= 90\ \text{km/h} \end{aligned}$$

(a) In the $x$ direction we have the following:

$$\begin{aligned} \left|\vec{\mathbf{v}}_\text{PA}\right|\sin\theta - \left|\vec{\mathbf{v}}_\text{AG}\right|\sin 45^\circ &= 0 \\[6pt] \theta &= \sin^{-1}\left[(90\ \text{km/h})\left(\frac{\sin 45^\circ}{300\ \text{km/h}}\right)\right] \\[6pt] \theta &= 12^\circ\ \text{east of north} \end{aligned}$$

(b) In the $y$ direction we have the following:

$$\begin{aligned} \left|\vec{\mathbf{v}}_\text{PG}\right| &= \left|\vec{\mathbf{v}}_\text{PA}\right|\cos\theta - \left|\vec{\mathbf{v}}_\text{AG}\right|\cos 45^\circ \\ &= (300\ \text{km/h})(\cos 12.25^\circ) - (90\ \text{km/h})(\cos 45^\circ) \\ &= 230\ \text{km/h} \end{aligned}$$

*Source note:* the source takes the cosine of the angle it has already rounded, 12°. Here that angle is printed in part (b) with the digits that are carried, and only the result is rounded; the result is the same. The brackets that show what the inverse sine in part (a) is taken of are also added here.

## Summary

- When analyzing motion of an object, the reference frame in terms of position, velocity, and acceleration needs to be specified.
- Relative velocity is the velocity of an object as observed from a particular reference frame, and it varies with the choice of reference frame.
- If $S$ and $S'$ are two reference frames moving relative to each other at a constant velocity, then the velocity of an object relative to $S$ is equal to its velocity relative to $S'$ plus the velocity of $S'$ relative to $S$.
- If two reference frames are moving relative to each other at a constant velocity, then the accelerations of an object as observed in both reference frames are equal.

## Key terms

- **reference frame** — coordinate system in which the position, velocity, and acceleration of an object at rest or moving is measured.
- **relative velocity** — velocity of an object as observed from a particular reference frame, or the velocity of one reference frame with respect to another reference frame.

## Practice

### Explain the concept of reference frames

{{< selfcheck question="A basketball player dribbling down the court usually keeps his eyes fixed on the players around him. He is moving fast. Why doesn’t he need to keep his eyes on the ball?" hint="Ask in which reference frame the player follows the ball, and in which he follows the other players." >}}
If he is going to pass the ball to another player, he needs to keep his eyes on the reference frame in which the other players on the team are located.

*Source note:* the source’s answer stops here and does not say why the ball needs no watching; the sentence below was added for this page.

The ball moves down the court along with him, so relative to his own reference frame it does not move away: it only bounces up and down beside him.
===CHECKS===
he needs to keep his eyes on the reference frame in which the other players on the team are located
the ball moves down the court along with him
relative to his own reference frame it does not move away
{{< /selfcheck >}}

{{< selfcheck question="The hat of a jogger running at constant velocity falls off the back of his head. Draw a sketch showing the path of the hat in the jogger’s frame of reference. Draw its path as viewed by a stationary observer. Neglect air resistance." hint="In each frame, ask what velocity the hat has at the moment it comes off, then let it fall." >}}
{{< mediafigure src="physics-1/CNX_UPhysics_04_05_Ex4_img" kind="diagram" alt="Two drawings of the path of an orange cap, each a gray arrow that ends at the cap, whose bill points down and to the left. (a) The path is a straight vertical line, and its arrowhead points down. (b) The path starts level at the upper right, runs to the left, and bends downward more and more steeply until it reaches the cap at the lower left." >}}
{{< /mediafigure >}}

In the jogger’s frame of reference the hat falls straight down, as in drawing (a). To a stationary observer the path is a parabola, as in drawing (b): it starts out horizontal and curves downward in the direction the jogger runs, which is to the left in that drawing.
===CHECKS===
in the jogger’s frame of reference the hat falls straight down
to a stationary observer the path is a parabola
it starts out horizontal and curves downward in the direction the jogger runs
{{< /selfcheck >}}

{{< multiplechoice
  question="You say that a person is sitting in a train moving at 10 m/s east. Which of the following do you imply is the reference frame for this velocity?"
  answer="Earth"
  hint="Reread the Reference Frames subsection, and ask what the velocity is measured relative to."
>}}
the person
the train
Earth
{{< /multiplechoice >}}

### Write the position and velocity vector equations for relative motion

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="The coordinate axes of the reference frame $S'$ remain parallel to those of $S$, as $S'$ moves away from $S$ at a constant velocity $\vec{\mathbf{v}}_{S'}^{S} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})$ m/s (the velocity of $S'$ relative to $S$). If at time $t = 0$ the origins coincide, what is the position of the origin $O'$ in the $S$ frame as a function of time? Enter the position of $O'$ as a vector, in meters, with its components as expressions in $t$."
  answer="\langle 4.0t,3.0t,5.0t\rangle"
  answerDisplay="$(4.0t\hat{\mathbf{i}} + 3.0t\hat{\mathbf{j}} + 5.0t\hat{\mathbf{k}})\ \text{m}$"
  hint="Start from the equation that relates the position vectors in the two frames, and recall how position, velocity, and acceleration are related."
>}}

{{< selfcheck question="The coordinate axes of the reference frame $S'$ remain parallel to those of $S$, as $S'$ moves away from $S$ at a constant velocity $\vec{\mathbf{v}}_{S'}^{S} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})$ m/s (the velocity of $S'$ relative to $S$). At time $t = 0$ the origins coincide. How is particle position for $\vec{\mathbf{r}}(t)$ and $\vec{\mathbf{r}}'(t)$, as measured in $S$ and $S'$, respectively, related?" hint="Start from the equation that relates the position vectors in the two frames, and recall how position, velocity, and acceleration are related." >}}
$$\begin{aligned} \vec{\mathbf{r}}_{PS} &= \vec{\mathbf{r}}_{PS'} + \vec{\mathbf{r}}_{S'S} \\ \vec{\mathbf{r}}(t) &= \vec{\mathbf{r}}'(t) + (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})t\ \text{m} \end{aligned}$$

In words, the position measured in $S$ is the position measured in $S'$ plus the position of the origin of $S'$ in the $S$ frame. That last part grows in proportion to the time.
===CHECKS===
the position measured in S is the position measured in S′ plus the position of the origin of S′ in the S frame
That last part grows in proportion to the time
{{< /selfcheck >}}

{{< selfcheck question="The coordinate axes of the reference frame $S'$ remain parallel to those of $S$, as $S'$ moves away from $S$ at a constant velocity $\vec{\mathbf{v}}_{S'}^{S} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})$ m/s (the velocity of $S'$ relative to $S$). What is the relationship between particle velocities $\vec{\mathbf{v}}(t)$ and $\vec{\mathbf{v}}'(t)$?" hint="Start from the equation that relates the position vectors in the two frames, and recall how position, velocity, and acceleration are related." >}}
The velocity measured in $S$ is the velocity measured in $S'$ plus the constant velocity of $S'$ relative to $S$: $\vec{\mathbf{v}}(t) = \vec{\mathbf{v}}'(t) + (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})\ \text{m/s}$.
===CHECKS===
the velocity measured in S is the velocity measured in S′ plus the constant velocity of S′ relative to S
{{< /selfcheck >}}

{{< selfcheck question="The coordinate axes of the reference frame $S'$ remain parallel to those of $S$, as $S'$ moves away from $S$ at a constant velocity $\vec{\mathbf{v}}_{S'}^{S} = (4.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}} + 5.0\hat{\mathbf{k}})$ m/s (the velocity of $S'$ relative to $S$). How are accelerations $\vec{\mathbf{a}}(t)$ and $\vec{\mathbf{a}}'(t)$ related?" hint="Start from the equation that relates the position vectors in the two frames, and recall how position, velocity, and acceleration are related." >}}
The accelerations are the same.
===CHECKS===
the accelerations are the same
{{< /selfcheck >}}

{{< fillin
  question="The velocity of a particle in reference frame $A$ is $(2.0\hat{\mathbf{i}} + 3.0\hat{\mathbf{j}})$ m/s. The velocity of reference frame $A$ with respect to reference frame $B$ is $4.0\hat{\mathbf{k}}$ m/s, and the velocity of reference frame $B$ with respect to $C$ is $2.0\hat{\mathbf{j}}$ m/s. What is the velocity of the particle in reference frame $C$? Enter the velocity as a vector, in m/s."
  answer="\langle 2.0,5.0,4.0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(2.0\hat{\mathbf{i}} + 5.0\hat{\mathbf{j}} + 4.0\hat{\mathbf{k}})\ \text{m/s}$"
  hint="Use the boxed equation that links a particle’s velocity to three reference frames, and match each given velocity to its pair of subscripts."
>}}

### Draw the position and velocity vectors for relative motion

{{< fillin
  question="A cyclist traveling southeast along a road at 15 km/h feels a wind blowing from the southwest at 25 km/h. To a stationary observer, what are the speed and direction of the wind? Enter the speed in km/h."
  answer="29"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$29\ \text{km/h}$"
  hint="Ask in which reference frame each of the two velocities is measured, then draw them tail to head in the order the relative velocity equation gives."
>}}

{{< fillin
  question="A cyclist traveling southeast along a road at 15 km/h feels a wind blowing from the southwest at 25 km/h. To a stationary observer, what are the speed and direction of the wind? Enter the direction toward which the wind blows as an angle in degrees, measured north of east."
  answer="14"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$14^\circ$ north of east"
  hint="Ask in which reference frame each of the two velocities is measured, then draw them tail to head in the order the relative velocity equation gives."
>}}

### Analyze one-dimensional and two-dimensional relative motion problems using the position and velocity vector equations

{{< fillin
  question="A seagull can fly at a velocity of 9.00 m/s in still air. If it takes the bird 20.0 min to travel 6.00 km straight into an oncoming wind, what is the velocity of the wind? Enter the velocity of the wind in m/s, with the direction of the bird’s flight as the positive direction."
  answer="-4.00"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-4.00\ \text{m/s}$"
  hint="Write the relative velocity equation that links the seagull, the air, and the ground, and give each velocity a sign along the line of flight."
>}}

{{< fillin
  question="A seagull can fly at a velocity of 9.00 m/s in still air. It takes the bird 20.0 min to travel 6.00 km straight into an oncoming wind. If the bird turns around and flies with the wind, how long will it take the bird to return 6.00 km? Enter the time in seconds."
  answer="462"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$462\ \text{s}$"
  hint="Write the relative velocity equation that links the seagull, the air, and the ground, and give each velocity a sign along the line of flight."
>}}

{{< fillin
  question="A boat can be rowed at 8.0 km/h in still water. How much time is required to row 1.5 km downstream in a river moving 3.0 km/h relative to the shore? Enter the time in minutes."
  answer="8.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.2\ \text{min}$"
  hint="Draw the vector diagram of the relative velocity equation that links the boat, the water, and the shore, with the boat’s velocity relative to the water pointing the way the boat is aimed."
>}}

{{< fillin
  question="A boat can be rowed at 8.0 km/h in still water. It is rowed 1.5 km downstream in a river moving 3.0 km/h relative to the shore. How much time is required for the return trip? Enter the time in minutes."
  answer="18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$18\ \text{min}$"
  hint="Draw the vector diagram of the relative velocity equation that links the boat, the water, and the shore, with the boat’s velocity relative to the water pointing the way the boat is aimed."
>}}

{{< fillin
  question="A boat can be rowed at 8.0 km/h in still water. A river is moving 3.0 km/h relative to the shore. In what direction must the boat be aimed to row straight across the river? (Take the river to flow east and the boat to cross to the north.) Enter the direction in which the boat is aimed as an angle in degrees, measured west of north."
  answer="22"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$22^\circ$ west of north"
  hint="Draw the vector diagram of the relative velocity equation that links the boat, the water, and the shore, with the boat’s velocity relative to the water pointing the way the boat is aimed."
>}}

{{< fillin
  question="A boat can be rowed at 8.0 km/h in still water. It is aimed so that it is rowed straight across a river moving 3.0 km/h relative to the shore. Suppose the river is 0.8 km wide. What is the velocity of the boat with respect to Earth and how much time is required to get to the opposite shore? Enter the magnitude of the velocity in km/h."
  answer="7.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.4\ \text{km/h}$"
  hint="Draw the vector diagram of the relative velocity equation that links the boat, the water, and the shore, with the boat’s velocity relative to the water pointing the way the boat is aimed."
>}}

{{< fillin
  question="A boat can be rowed at 8.0 km/h in still water. It is aimed so that it is rowed straight across a river moving 3.0 km/h relative to the shore. Suppose the river is 0.8 km wide. What is the velocity of the boat with respect to Earth and how much time is required to get to the opposite shore? Enter the time in minutes."
  answer="6.5"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.5\ \text{min}$"
  hint="Draw the vector diagram of the relative velocity equation that links the boat, the water, and the shore, with the boat’s velocity relative to the water pointing the way the boat is aimed."
>}}

{{< fillin
  question="A boat can be rowed at 8.0 km/h in still water. A river 0.8 km wide is moving 3.0 km/h relative to the shore. Suppose, instead, the boat is aimed straight across the river. How much time is required to get across and how far downstream is the boat when it reaches the opposite shore? Enter the time in minutes."
  answer="6"
  answerForm="decimal"
  answerDisplay="$6\ \text{min}$"
  hint="Draw the vector diagram of the relative velocity equation that links the boat, the water, and the shore, with the boat’s velocity relative to the water pointing the way the boat is aimed."
>}}

{{< fillin
  question="A boat can be rowed at 8.0 km/h in still water. A river 0.8 km wide is moving 3.0 km/h relative to the shore. Suppose, instead, the boat is aimed straight across the river. How much time is required to get across and how far downstream is the boat when it reaches the opposite shore? Enter the distance downstream in kilometers."
  answer="0.30"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.30\ \text{km}$"
  hint="Draw the vector diagram of the relative velocity equation that links the boat, the water, and the shore, with the boat’s velocity relative to the water pointing the way the boat is aimed."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 4.5: Relative Motion in One and Two Dimensions](https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its four boxed equations kept in boxes; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the letters of particles, frames, and axes set as math in running text; the two worked examples set as prose, with the parts the source titles; numbered references to figures and equations replaced with descriptions, and the link to “Relativity” given in words, since that chapter is in another volume; one typo corrected, “methods or special relativity” to “methods of special relativity”; a stray decimal point dropped from the speed in the example on the car and the truck; in the example on the plane, the bulleted equations of the solution set as aligned displays, the angle printed with its carried digits in the last step and brackets added around the argument of the inverse sine, with a Source note, and the equation named in the caption of the vector diagram corrected, with a Source note; notes added on the words that describe Earth’s motion around the Sun and on the quantities that the strategy of the example on the plane calls known; the display of the speed in the example on the car and the truck broken onto separate rows; the one Check Your Understanding question adapted as two fill-ins at its source position, without its label, its printed answer serving as the keys rather than appearing as text; the seven end-of-section exercises the source keys (two Conceptual Questions and five Problems) adapted into the interactive Practice block as 13 fill-ins and five self-checks, one item per lettered part and per quantity asked, and the eight exercises without a printed answer omitted; a sentence added after each fill-in stem naming what to enter, with the reference of each angle and the positive direction of the wind’s velocity, and a line on how to type a vector above the first vector item; the lettered parts of the exercises on the two frames, the seagull, and the boat each restated with the exercise’s lead-in and the data they use from an earlier part; words saying which velocity the symbol stands for added to the exercise on the two frames; a sentence giving the direction of the river’s flow and of the crossing added to the question on aiming the boat; the seagull’s return time asked in seconds, where the source’s answer is in minutes and seconds; the magnitude alone asked for the velocity with respect to Earth in the exercise on the boat, where the source’s answer prints no direction; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; a sentence added to the model answer on the basketball player, with a note in it; sentences in words added to the model answers on the positions and on the velocities in two frames, and sentences describing the drawing added to the model answer on the jogger’s hat; the vector diagrams in the source’s answers to the Check Your Understanding question and to the exercises on the boat and on the cyclist are not shown; one multiple-choice item added to the first objective, whose keyed exercises are both self-checks, on a sentence of the Reference Frames subsection; and the seven figures re-encoded as WebP, with alt text written from the artwork.</small>
