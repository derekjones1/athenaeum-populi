---
title: Chapter 4 Review
description: >-
  The key equations of Chapter 4, Motion in Two and Three Dimensions, and its
  Additional Problems and Challenge Problems — adapted from OpenStax
  University Physics Volume 1, Chapter 4.
source_review: "4"
weight: 6
---

This page holds the key equations of Chapter 4 and the problems the book sets on the chapter as a whole. The summary, key terms, and practice of each section are on that section’s page.

## Key equations

| Name | Equation |
|---|---|
| Position vector | $\vec{\mathbf{r}}(t) = x(t)\hat{\mathbf{i}} + y(t)\hat{\mathbf{j}} + z(t)\hat{\mathbf{k}}$ |
| Displacement vector | $\Delta\vec{\mathbf{r}} = \vec{\mathbf{r}}(t_2) - \vec{\mathbf{r}}(t_1)$ |
| Velocity vector | $\displaystyle\vec{\mathbf{v}}(t) = \lim_{\Delta t\to0}\frac{\vec{\mathbf{r}}(t+\Delta t)-\vec{\mathbf{r}}(t)}{\Delta t} = \frac{d\vec{\mathbf{r}}}{dt}$ |
| Velocity in terms of components | $\vec{\mathbf{v}}(t) = v_x(t)\hat{\mathbf{i}} + v_y(t)\hat{\mathbf{j}} + v_z(t)\hat{\mathbf{k}}$ |
| Velocity components | $v_x(t) = \frac{dx(t)}{dt}\quad v_y(t) = \frac{dy(t)}{dt}\quad v_z(t) = \frac{dz(t)}{dt}$ |
| Average velocity | $\displaystyle\vec{\mathbf{v}}_\text{avg} = \frac{\vec{\mathbf{r}}(t_2)-\vec{\mathbf{r}}(t_1)}{t_2-t_1}$ |
| Instantaneous acceleration | $\displaystyle\vec{\mathbf{a}}(t) = \lim_{\Delta t\to0}\frac{\vec{\mathbf{v}}(t+\Delta t)-\vec{\mathbf{v}}(t)}{\Delta t} = \frac{d\vec{\mathbf{v}}(t)}{dt}$ |
| Instantaneous acceleration, component form | $\vec{\mathbf{a}}(t) = \frac{dv_x(t)}{dt}\hat{\mathbf{i}} + \frac{dv_y(t)}{dt}\hat{\mathbf{j}} + \frac{dv_z(t)}{dt}\hat{\mathbf{k}}$ |
| Instantaneous acceleration as second derivatives of position | $\vec{\mathbf{a}}(t) = \frac{d^2x(t)}{dt^2}\hat{\mathbf{i}} + \frac{d^2y(t)}{dt^2}\hat{\mathbf{j}} + \frac{d^2z(t)}{dt^2}\hat{\mathbf{k}}$ |
| Time of flight | $T_\text{tof} = \frac{2(v_0\sin\theta_0)}{g}$ |
| Trajectory | $y = (\tan\theta_0)x - \left[\frac{g}{2(v_0\cos\theta_0)^2}\right]x^2$ |
| Range | $R = \frac{v_0^2\sin2\theta_0}{g}$ |
| Centripetal acceleration | $a_\text{C} = \frac{v^2}{r}$ |
| Position vector, uniform circular motion | $\vec{\mathbf{r}}(t) = A\cos\omega t\hat{\mathbf{i}} + A\sin\omega t\hat{\mathbf{j}}$ |
| Velocity vector, uniform circular motion | $\displaystyle\vec{\mathbf{v}}(t) = \frac{d\vec{\mathbf{r}}(t)}{dt} = -A\omega\sin\omega t\hat{\mathbf{i}} + A\omega\cos\omega t\hat{\mathbf{j}}$ |
| Acceleration vector, uniform circular motion | $\displaystyle\vec{\mathbf{a}}(t) = \frac{d\vec{\mathbf{v}}(t)}{dt} = -A\omega^2\cos\omega t\hat{\mathbf{i}} - A\omega^2\sin\omega t\hat{\mathbf{j}}$ |
| Tangential acceleration | $\displaystyle a_\text{T} = \frac{d\vert\vec{\mathbf{v}}\vert}{dt}$ |
| Total acceleration | $\vec{\mathbf{a}} = \vec{\mathbf{a}}_\text{C} + \vec{\mathbf{a}}_\text{T}$ |
| Position vector in frame $S$ is the position vector in frame $S'$ plus the vector from the origin of $S$ to the origin of $S'$ | $\vec{\mathbf{r}}_{PS} = \vec{\mathbf{r}}_{PS'} + \vec{\mathbf{r}}_{S'S}$ |
| Relative velocity equation connecting two reference frames | $\vec{\mathbf{v}}_{PS} = \vec{\mathbf{v}}_{PS'} + \vec{\mathbf{v}}_{S'S}$ |
| Relative velocity equation connecting more than two reference frames | $\vec{\mathbf{v}}_{PC} = \vec{\mathbf{v}}_{PA} + \vec{\mathbf{v}}_{AB} + \vec{\mathbf{v}}_{BC}$ |
| Relative acceleration equation | $\vec{\mathbf{a}}_{PS} = \vec{\mathbf{a}}_{PS'} + \vec{\mathbf{a}}_{S'S}$ |

*Source note:* in the row for the instantaneous acceleration, the source prints the limit as $t \to 0$. It is taken as $\Delta t \to 0$ here, as in [Section 4.2 Acceleration Vector](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/02-acceleration-vector/).

## Additional problems

{{< fillin
  question="A Formula One race car traveling at 89.0 m/s along a straight track enters a turn on the race track with radius of curvature of 200.0 m. What centripetal acceleration must the car have to stay on the track? Enter the centripetal acceleration in m/s²."
  answer="39.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$39.6\ \text{m/s}^2$"
  hint="Use the key equation for centripetal acceleration."
>}}

*Source note:* the stem of the item above leaves out one word that the source prints by mistake.

{{< fillin
  question="The driver of a car moving at 90.0 km/h presses down on the brake as the car enters a circular curve of radius 150.0 m. If the speed of the car is decreasing at a rate of 9.0 km/h each second, what is the magnitude of the acceleration of the car at the instant its speed is 60.0 km/h? Enter the magnitude in m/s²."
  answer="3.1"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.1\ \text{m/s}^2$"
  hint="Use the key equations for tangential, centripetal, and total acceleration, and ask which way each of the two parts points. Watch the units."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_04_04_ex13_img" kind="diagram" alt="A globe with a vertical axis through its poles. Above the north pole a curved arrow circles the axis, its near side pointing right. A circle labeled Equator runs around the middle of the globe, and a second, smaller circle runs parallel to it in the northern half. A line from the center of the globe slants up to a dot at the right-hand end of the smaller circle. The angle between that line and a dashed line from the center to the right along the plane of the equator is labeled λ." eager="true" >}}
{{< /mediafigure >}}

{{< fillin
  question="An elephant is located on Earth’s surface at a latitude $\lambda$, shown in the figure above. Calculate the centripetal acceleration of the elephant resulting from the rotation of Earth around its polar axis. Express your answer in terms of $\lambda$, the radius $R_E$ of Earth, and time $T$ for one rotation of Earth. Enter the centripetal acceleration in terms of $\lambda$, $R_E$, and $T$."
  answer="\frac{4\pi^{2}R_{E}\cos(\lambda)}{T^{2}}"
  answerDisplay="$\frac{4\pi^2R_E\cos\lambda}{T^2}$"
  hint="Find the radius of the circle the elephant travels at that latitude, ask how far it goes in one rotation of Earth, and use the key equation for centripetal acceleration."
>}}

{{< fillin
  question="An elephant is located on Earth’s surface at a latitude $\lambda$, shown in the figure above. Calculate the centripetal acceleration of the elephant resulting from the rotation of Earth around its polar axis. Express your answer in terms of $\lambda$, the radius $R_E$ of Earth, and time $T$ for one rotation of Earth. Compare your answer with $g$ for $\lambda$ = $40^\circ$. (Take the radius of Earth as $6.37 \times 10^6$ m and the time for one rotation as 24 h.) Use $g$ = 9.80 m/s². Enter the centripetal acceleration as a percent of $g$, as a number, without the percent sign."
  answer="0.26"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.26\%$ of $g$"
  hint="Find the radius of the circle the elephant travels at that latitude, ask how far it goes in one rotation of Earth, and use the key equation for centripetal acceleration."
>}}

{{< fillin
  question="A propeller blade at rest starts to rotate from $t$ = 0 s to $t$ = 5.0 s with a tangential acceleration of the tip of the blade at 3.00 m/s². The tip of the blade is 1.5 m from the axis of rotation. At $t$ = 5.0 s, what is the total acceleration of the tip of the blade? Enter the magnitude of the total acceleration in m/s²."
  answer="150"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$150\ \text{m/s}^2$"
  hint="Find the speed of the tip at the instant the question names with the equation for velocity from Section 3.4 Motion with Constant Acceleration, then use the key equations for centripetal and total acceleration, and ask which way each of the two parts points."
>}}

{{< fillin
  question="A propeller blade at rest starts to rotate from $t$ = 0 s to $t$ = 5.0 s with a tangential acceleration of the tip of the blade at 3.00 m/s². The tip of the blade is 1.5 m from the axis of rotation. At $t$ = 5.0 s, what is the total acceleration of the tip of the blade? Enter the direction of the total acceleration as an angle in degrees, measured inward from the tangent to the circle."
  answer="89"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$89^\circ$ inward from the tangent"
  hint="Find the speed of the tip at the instant the question names with the equation for velocity from Section 3.4 Motion with Constant Acceleration, then use the key equations for centripetal and total acceleration, and ask which way each of the two parts points."
>}}

{{< fillin
  question="A particle’s centripetal acceleration is $a_\text{C}$ = 4.0 m/s² at $t$ = 0 s where it is on the $x$-axis (on its positive side, with the center of the circle at the origin) and moving counterclockwise in the $xy$-plane. It is executing uniform circular motion about an axis at a distance of 5.0 m. What is its velocity at $t$ = 10 s? Enter the $x$-component of the velocity in m/s."
  answer="-2.1"
  answerForm="sig-figs:2 last-digit:0"
  accept="-2.2"
  answerDisplay="$-2.1\ \text{m/s}$"
  hint="Find the angular frequency from the magnitude of the acceleration vector in uniform circular motion, and carry it unrounded into the key equation for the velocity vector in uniform circular motion, with the angle in radians."
>}}

{{< fillin
  question="A particle’s centripetal acceleration is $a_\text{C}$ = 4.0 m/s² at $t$ = 0 s where it is on the $x$-axis (on its positive side, with the center of the circle at the origin) and moving counterclockwise in the $xy$-plane. It is executing uniform circular motion about an axis at a distance of 5.0 m. What is its velocity at $t$ = 10 s? Enter the $y$-component of the velocity in m/s."
  answer="-4.0"
  answerForm="sig-figs:2 last-digit:0"
  accept="-3.9"
  answerDisplay="$-4.0\ \text{m/s}$"
  hint="Find the angular frequency from the magnitude of the acceleration vector in uniform circular motion, and carry it unrounded into the key equation for the velocity vector in uniform circular motion, with the angle in radians."
>}}

*Source note:* the answer graded here is not the one the source prints for the velocity; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A particle located initially at $(1.5\hat{\mathbf{j}} + 4.0\hat{\mathbf{k}})$ m undergoes a displacement of $(2.5\hat{\mathbf{i}} + 3.2\hat{\mathbf{j}} - 1.2\hat{\mathbf{k}})$ m. What is the final position of the particle? Enter the final position as a vector, in meters."
  answer="\langle 2.5,4.7,2.8\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(2.5\hat{\mathbf{i}} + 4.7\hat{\mathbf{j}} + 2.8\hat{\mathbf{k}})\ \text{m}$"
  hint="Use the key equation for the displacement vector, and ask which of its three vectors is the unknown one."
>}}

{{< fillin
  question="A spaceship is traveling at a constant velocity of $\vec{\mathbf{v}}(t) = 250.0\hat{\mathbf{i}}$ m/s when its rockets fire, giving it an acceleration of $\vec{\mathbf{a}}(t) = (3.0\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}})$ m/s². What is its velocity 5 s after the rockets fire? Enter the $x$-component of the velocity in m/s."
  answer="265"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$265\ \text{m/s}$"
  hint="The acceleration is constant, so use the equation for velocity from the Constant Acceleration subsection of Section 4.2 Acceleration Vector, written for the component the question names."
>}}

{{< fillin
  question="A spaceship is traveling at a constant velocity of $\vec{\mathbf{v}}(t) = 250.0\hat{\mathbf{i}}$ m/s when its rockets fire, giving it an acceleration of $\vec{\mathbf{a}}(t) = (3.0\hat{\mathbf{i}} + 4.0\hat{\mathbf{j}})$ m/s². What is its velocity 5 s after the rockets fire? Enter the $y$-component of the velocity in m/s."
  answer="20"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$20\ \text{m/s}$"
  hint="The acceleration is constant, so use the equation for velocity from the Constant Acceleration subsection of Section 4.2 Acceleration Vector, written for the component the question names."
>}}

{{< fillin
  question="A long jumper can jump a distance of 8.0 m when he takes off at an angle of $45^\circ$ with respect to the horizontal. Assuming he can jump with the same initial speed at all angles, how much distance does he lose by taking off at $30^\circ$? Enter the distance lost in meters."
  answer="1.1"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.1\ \text{m}$"
  hint="Write the key equation for the range for each of the two jumps, and ask which quantities are the same in both."
>}}

{{< fillin
  question="A mountain biker encounters a jump on a race course that sends him into the air at $60^\circ$ to the horizontal. If he lands at a horizontal distance of 45.0 m and 20 m below his launch point, what is his initial speed? Use $g$ = 9.80 m/s². Enter the initial speed in m/s."
  answer="20"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$20\ \text{m/s}$"
  hint="Use the key equation for the trajectory, with the origin at the launch point, and ask what the coordinates of the landing point are."
>}}

{{< fillin
  question="A geosynchronous satellite orbits Earth at a distance of 42,250.0 km (from its center) and has a period of 1 day. What is the centripetal acceleration of the satellite? Enter the centripetal acceleration in m/s²."
  answer="0.22"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.22\ \text{m/s}^2$"
  hint="Ask how far the satellite travels in one period to find its speed, then use the key equation for centripetal acceleration. Watch the units."
>}}

## Challenge problems

{{< fillin
  question="World’s Longest Par 3. The tee of the world’s longest par 3 sits atop South Africa’s Hanglip Mountain at 400.0 m above the green and can only be reached by helicopter. The horizontal distance to the green is 359.0 m. Neglect air resistance. If a golfer launches a shot that is $40^\circ$ with respect to the horizontal, what initial velocity must she give the ball? (The shot is launched above the horizontal.) Use $g$ = 9.80 m/s². Enter the magnitude of the initial velocity in m/s."
  answer="39"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$39\ \text{m/s}$"
  hint="Use the key equation for the trajectory, with the origin at the tee, and ask what the coordinates of the green are."
>}}

{{< fillin
  question="World’s Longest Par 3. The tee of the world’s longest par 3 sits atop South Africa’s Hanglip Mountain at 400.0 m above the green and can only be reached by helicopter. The horizontal distance to the green is 359.0 m. Neglect air resistance. A golfer launches a shot that is $40^\circ$ with respect to the horizontal. (The shot is launched above the horizontal.) What is the time to reach the green? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="12"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$12\ \text{s}$"
  hint="Find the initial velocity from the key equation for the trajectory, carry it unrounded, and follow the horizontal motion."
>}}

{{< fillin
  question="A truck is traveling east at 80 km/h. At an intersection 32 km ahead, a car is traveling north at 50 km/h. (The car is at the intersection at this moment.) How long after this moment will the vehicles be closest to each other? Enter the time in hours."
  answer="0.29"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.29\ \text{h}$"
  hint="Write the position of one vehicle relative to the other as a function of time, and ask what the derivative of the distance between them is when that distance is smallest."
>}}

{{< fillin
  question="A truck is traveling east at 80 km/h. At an intersection 32 km ahead, a car is traveling north at 50 km/h. (The car is at the intersection at this moment.) How far apart will they be at that point, when the vehicles are closest to each other? Enter the distance in kilometers."
  answer="17"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$17\ \text{km}$"
  hint="Write the position of one vehicle relative to the other as a function of time, and ask what the derivative of the distance between them is when that distance is smallest."
>}}

---

<small>This chapter review is adapted from [University Physics Volume 1, Chapter 4: Motion in Two and Three Dimensions](https://openstax.org/books/university-physics-volume-1/pages/4-key-equations) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the 22 key equations set as a table and typeset as KaTeX math, and the letters that stand for quantities and axes in the exercises set as math; the limit in the equation for the instantaneous acceleration corrected, with a Source note under the table; the 12 exercises the source keys at the end of the chapter adapted as 18 fill-ins (the 10 Additional Problems as 14, the two Challenge Problems as four), one item per lettered part and per quantity asked, and one per component for two of the velocities, with a sentence added after each fill-in’s stem naming what to enter; the first of the two questions on the elephant stopped before the source’s “Compare your answer with $g$”, which the second asks; the figure of Earth named in both; each lettered part restated with the exercise’s lead-in, the angle of the golf shot given again, as a sentence of its own, in the question on its time, and the moment the question on the distance between the truck and the car means named in it; the magnitude alone asked for the initial velocity of the golf shot, whose angle the stem gives; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; the radius of Earth and the time for one rotation, which the exercise does not give, added in parentheses to the question that compares the elephant’s acceleration with $g$; words added in parentheses that say on which side of the origin the particle on the $x$-axis starts and that its circle is centered at the origin, that the satellite’s distance is measured from Earth’s center, that the golf shot is launched above the horizontal, and that the car is at the intersection at the moment the exercise begins; a line on how to type a vector added above the question on a particle’s final position; the unit added to the answer on the particle’s final position; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s keys for the two components of the velocity of the particle in uniform circular motion corrected, with a Source note after the second; “is” dropped from the first sentence of the exercise on the Formula One car, with a Source note; “xy plane” given its hyphen, and “and answer the following questions” left out of the golf exercise, each of whose items asks one question; the figure of Earth re-encoded as WebP, with alt text written from the artwork; and the 11 exercises of the two sets that the source prints no answer for omitted, with the figure that belongs to one of them.</small>
