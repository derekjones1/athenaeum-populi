---
title: Centripetal Force
description: >-
  Centripetal acceleration and the force that causes it, ideally banked
  curves, and the inertial forces of rotating frames of reference, the
  Coriolis force among them — adapted from OpenStax University Physics
  Volume 1, Section 6.3.
source_section: "6.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the equation for centripetal acceleration
- Apply Newton’s second law to develop the equation for centripetal force
- Use circular motion concepts in solving problems involving Newton’s laws of motion
{{< /callout >}}

In the chapter on motion in two and three dimensions ([Section 4.4 Uniform and Nonuniform Circular Motion](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/04-uniform-and-nonuniform-circular-motion/)), we examined the basic concepts of circular motion. An object undergoing circular motion, like one of the race cars shown at the beginning of this chapter in its [opening picture](/physical-sciences/physics-1/06-applications-of-newtons-laws/), must be accelerating because it is changing the direction of its velocity. We proved that this centrally directed acceleration, called centripetal acceleration, is given by the formula

$$a_\text{c} = \frac{v^2}{r}$$

where $v$ is the velocity of the object, directed along a tangent line to the curve at any instant. If we know the angular velocity $\omega$, then we can use

$$a_\text{c} = r\omega^2$$

Angular velocity gives the rate at which the object is turning through the curve, in units of rad/s. This acceleration acts along the radius of the curved path and is thus also referred to as a radial acceleration.

*Source note:* the angular velocity $\omega$ of this section is the quantity that [Section 4.4 Uniform and Nonuniform Circular Motion](/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/04-uniform-and-nonuniform-circular-motion/) calls the angular frequency.

An acceleration must be produced by a force. Any force or combination of forces can cause a centripetal or radial acceleration. Just a few examples are the tension in the rope on a tether ball, the force of Earth’s gravity on the Moon, friction between roller skates and a rink floor, a banked roadway’s force on a car, and forces on the tube of a spinning centrifuge. Any net force causing uniform circular motion is called a **centripetal force**. The direction of a centripetal force is toward the center of curvature, the same as the direction of centripetal acceleration. According to Newton’s second law of motion, net force is mass times acceleration: $F_\text{net} = ma$. For uniform circular motion, the acceleration is the centripetal acceleration: $a = a_\text{c}$. Thus, the magnitude of centripetal force $F_\text{c}$ is

$$F_\text{c} = ma_\text{c}$$

By substituting the expressions for centripetal acceleration $a_\text{c}$ ($a_\text{c} = \frac{v^2}{r}$; $a_\text{c} = r\omega^2$), we get two expressions for the centripetal force $F_\text{c}$ in terms of mass, velocity, angular velocity, and radius of curvature:

{{< equationbox >}}
$$F_\text{c} = m\frac{v^2}{r}; \quad F_\text{c} = mr\omega^2$$
{{< /equationbox >}}

You may use whichever expression for centripetal force is more convenient. Centripetal force $\vec{\mathbf{F}}_\text{c}$ is always perpendicular to the path and points to the center of curvature, because $\vec{\mathbf{a}}_\text{c}$ is perpendicular to the velocity and points to the center of curvature. Note that if you solve the first expression for $r$, you get

$$r = \frac{mv^2}{F_\text{c}}$$

This implies that for a given mass and velocity, a large centripetal force causes a small radius of curvature—that is, a tight curve, as in the figure below.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_CentForce" kind="diagram" eager="true" alt="Two arcs of circles, each with an arrowhead showing counterclockwise motion. In each, a thin black arrow runs from the center to a point on the arc. A green arrow labeled vector v starts at that point and points up and to the left, along the tangent. A red arrow labeled vector F sub c points toward the center, with its head at the point. The left arc is labeled large r. The right arc is smaller and labeled small r′, same vector v; its red arrow is longer and labeled large vector F sub c. Printed above it: vector F sub c is parallel to vector a sub c since vector F sub c = m vector a sub c." >}}
The frictional force supplies the centripetal force and is numerically equal to it. Centripetal force is perpendicular to velocity and causes uniform circular motion. The larger the $F_\text{c}$, the smaller the radius of curvature $r$ and the sharper the curve. The second curve has the same $v$, but a larger $F_\text{c}$ produces a smaller $r'$.
{{< /mediafigure >}}

**Example.** *What Coefficient of Friction Do Cars Need on a Flat Curve?* (a) Calculate the centripetal force exerted on a 900.0-kg car that negotiates a 500.0-m radius curve at 25.00 m/s. (b) Assuming an unbanked curve, find the minimum static coefficient of friction between the tires and the road, static friction being the reason that keeps the car from slipping (shown in the figure below).

{{< mediafigure src="physics-1/unnamed" kind="diagram" alt="A red car seen from behind on level ground, its front wheels turned to the left. From a dot on the rear bumper, a red arrow labeled vector N points straight up and one labeled vector w points straight down, about equal in length. At road level a red arrow labeled vector f = vector F sub c points left, with its head at the right rear tire. At the upper right, a free-body diagram has three red arrows from a dot: vector N up, vector w down, and vector f to the left." >}}
This car on level ground is moving away and turning to the left. The centripetal force causing the car to turn in a circular path is due to friction between the tires and the road. A minimum coefficient of friction is needed, or the car will move in a larger-radius curve and leave the roadway.
{{< /mediafigure >}}

**Strategy.** (a) We know that $F_\text{c} = \frac{mv^2}{r}$. Thus,

$$\begin{aligned} F_\text{c} &= \frac{mv^2}{r} \\[6pt] &= \frac{(900.0\ \text{kg})(25.00\ \text{m/s})^2}{(500.0\ \text{m})} \\[6pt] &= 1{,}125\ \text{N} \end{aligned}$$

(b) The figure above shows the forces acting on the car on an unbanked (level ground) curve. Friction is to the left, keeping the car from slipping, and because it is the only horizontal force acting on the car, the friction is the centripetal force in this case. We know that the maximum static friction (at which the tires roll but do not slip) is $\mu_\text{s}N$, where $\mu_\text{s}$ is the static coefficient of friction and $N$ is the normal force. The normal force equals the car’s weight on level ground, so $N = mg$. Thus the centripetal force in this situation is

$$F_\text{c} \equiv f = \mu_\text{s}N = \mu_\text{s}mg$$

Now we have a relationship between centripetal force and the coefficient of friction. Using the equation

$$F_\text{c} = m\frac{v^2}{r}$$

we obtain

$$m\frac{v^2}{r} = \mu_\text{s}mg$$

We solve this for $\mu_\text{s}$, noting that mass cancels, and obtain

$$\mu_\text{s} = \frac{v^2}{rg}$$

Substituting the knowns,

$$\begin{aligned} \mu_\text{s} &= \frac{(25.00\ \text{m/s})^2}{(500.0\ \text{m})(9.80\ \text{m/s}^2)} \\[6pt] &= 0.13 \end{aligned}$$

(Because coefficients of friction are approximate, the answer is given to only two digits.)

**Significance.** The coefficient of friction found in part (b) is much smaller than is typically found between tires and roads. The car still negotiates the curve if the coefficient is greater than 0.13, because static friction is a responsive force, able to assume a value less than but no more than $\mu_\text{s}N$. A higher coefficient would also allow the car to negotiate the curve at a higher speed, but if the coefficient of friction is less, the safe speed would be less than 25 m/s. Note that mass cancels, implying that, in this example, it does not matter how heavily loaded the car is to negotiate the turn. Mass cancels because friction is assumed proportional to the normal force, which in turn is proportional to mass. If the surface of the road were banked, the normal force would be greater, as discussed next.

{{< fillin
  question="A car moving at 96.8 km/h travels around a circular curve of radius 182.9 m on a flat country road. What must be the minimum coefficient of static friction to keep the car from slipping? Use $g$ = 9.80 m/s². Enter the minimum coefficient of static friction."
  answer="0.403"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.403$"
  hint="Use the relation between the coefficient of friction, the speed, and the radius from the example above, with the speed in meters per second."
>}}

## Banked Curves

Let us now consider **banked curves**, where the slope of the road helps you negotiate the curve (shown in the figure below). The greater the angle $\theta$, the faster you can take the curve. Race tracks for bikes as well as cars, for example, often have steeply banked curves. In an “ideally banked curve,” the angle $\theta$ is such that you can negotiate the curve at a certain speed without the aid of friction between the tires and the road. We will derive an expression for $\theta$ for an ideally banked curve and consider an example related to it.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_BlueCar" kind="diagram" alt="A white car seen from behind on a road that slopes down to the left, at an angle labeled θ above the horizontal. From a dot on the rear bumper, a red arrow labeled vector w points straight down, and a red arrow labeled vector N points up and to the left, perpendicular to the road. Two thin black arrows start at the same dot: one points straight up, with the angle between it and vector N labeled θ, and one points horizontally to the left. Printed beside the car: N cos θ = w, and N sin θ = F sub c = F sub net." >}}
The car on this banked curve is moving away and turning to the left.
{{< /mediafigure >}}

For **ideal banking**, the net external force equals the horizontal centripetal force in the absence of friction. The components of the normal force $N$ in the horizontal and vertical directions must equal the centripetal force and the weight of the car, respectively. In cases in which forces are not parallel, it is most convenient to consider components along perpendicular axes—in this case, the vertical and horizontal directions.

The figure above shows a free-body diagram for a car on a frictionless banked curve. If the angle $\theta$ is ideal for the speed and radius, then the net external force equals the necessary centripetal force. The only two external forces acting on the car are its weight $\vec{\mathbf{w}}$ and the normal force of the road $\vec{\mathbf{N}}$. (A frictionless surface can only exert a force perpendicular to the surface—that is, a normal force.) These two forces must add to give a net external force that is horizontal toward the center of curvature and has magnitude $mv^2/r$. Because this is the crucial force and it is horizontal, we use a coordinate system with vertical and horizontal axes. Only the normal force has a horizontal component, so this must equal the centripetal force, that is,

$$N\sin\theta = \frac{mv^2}{r}$$

Because the car does not leave the surface of the road, the net vertical force must be zero, meaning that the vertical components of the two external forces must be equal in magnitude and opposite in direction. From the figure above, we see that the vertical component of the normal force is $N\cos\theta$, and the only other vertical force is the car’s weight. These must be equal in magnitude; thus,

$$N\cos\theta = mg$$

Now we can combine these two equations to eliminate $N$ and get an expression for $\theta$, as desired. Solving the second equation for $N = mg/(\cos\theta)$ and substituting this into the first yields

$$\begin{aligned} mg\frac{\sin\theta}{\cos\theta} &= \frac{mv^2}{r} \\[6pt] mg\tan\theta &= \frac{mv^2}{r} \\[6pt] \tan\theta &= \frac{v^2}{rg} \end{aligned}$$

Taking the inverse tangent gives

{{< equationbox >}}
$$\theta = \tan^{-1}\left(\frac{v^2}{rg}\right)$$
{{< /equationbox >}}

This expression can be understood by considering how $\theta$ depends on $v$ and $r$. A large $\theta$ is obtained for a large $v$ and a small $r$. That is, roads must be steeply banked for high speeds and sharp curves. Friction helps, because it allows you to take the curve at greater or lower speed than if the curve were frictionless. Note that $\theta$ does not depend on the mass of the vehicle.

**Example.** *What Is the Ideal Speed to Take a Steeply Banked Tight Curve?* Curves on some test tracks and race courses, such as Daytona International Speedway in Florida, are very steeply banked. This banking, with the aid of tire friction and very stable car configurations, allows the curves to be taken at very high speed. To illustrate, calculate the speed at which a 100.0-m radius curve banked at 31.0° should be driven if the road were frictionless.

**Strategy.** We first note that all terms in the expression for the ideal angle of a banked curve except for speed are known; thus, we need only rearrange it so that speed appears on the left-hand side and then substitute known quantities.

**Solution.** Starting with

$$\tan\theta = \frac{v^2}{rg}$$

we get

$$v = \sqrt{rg\tan\theta}$$

Noting that $\tan 31.0^\circ = 0.6009$, we obtain

$$\begin{aligned} v &= \sqrt{(100.0\ \text{m})(9.80\ \text{m/s}^2)(0.6009)} \\ &= 24.3\ \text{m/s} \end{aligned}$$

**Significance.** This is just about 87.4 km/h, consistent with a very steeply banked and rather sharp curve. Tire friction enables a vehicle to take the curve at significantly higher speeds.

*Source note:* under the root, the source prints 0.609, which would give 24.4 m/s; the line above it has 0.6009. The source also works the speed in kilometers per hour from the speed rounded to 24.3 m/s and prints 87.5 km/h; with the digits carried it is 87.4 km/h.

Airplanes also make turns by banking. The lift force, due to the force of the air on the wing, acts at right angles to the wing. When the airplane banks, the pilot is obtaining greater lift than necessary for level flight. The vertical component of lift balances the airplane’s weight, and the horizontal component accelerates the plane. The banking angle shown in the figure below is given by $\theta$. We analyze the forces in the same way we treat the case of the car rounding a banked curve.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_BankAngle" kind="diagram" alt="An airplane seen from the front, tilted so that the wing on the right of the picture is low and the wing on the left is high. Three red arrows start at one point on its nose: vector w points straight down, vector L points up and to the right, along the tail fin, and vector L sub horizontal points right. The angle between vector L and a dashed vertical line is labeled θ. One dashed line runs from the head of vector L straight down to the head of vector L sub horizontal, and another from there to the head of vector w." >}}
In a banked turn, the horizontal component of lift is unbalanced and accelerates the plane. The vertical component of lift balances the plane’s weight. The banking angle is given by $\theta$. Compare the vector diagram with that shown in the figure of the car on a banked curve above.
{{< /mediafigure >}}

*Source note:* the source’s caption has “the normal component of lift”; the component that balances the weight is the vertical one, as the paragraph above the figure says.

{{< callout type="info" >}}
**Interactive**

Join the [ladybug in an exploration of rotational motion](https://openstax.org/l/21ladybug_es). Rotate the merry-go-round to change its angle or choose a constant angular velocity or angular acceleration. Explore how circular motion relates to the bug’s $xy$-position, velocity, and acceleration using vectors or graphs.
{{< /callout >}}

{{< callout type="info" >}}
**Interactive**

A circular motion requires a force, the so-called centripetal force, which is directed to the axis of rotation. This simplified [model of a carousel](https://openstax.org/l/21carousel) demonstrates this force.
{{< /callout >}}

## Inertial Forces and Noninertial (Accelerated) Frames: The Coriolis Force

What do taking off in a jet airplane, turning a corner in a car, riding a merry-go-round, and the circular motion of a tropical cyclone have in common? Each exhibits inertial forces—fictitious forces that merely seem to arise from motion, because the observer’s frame of reference is accelerating or rotating. When taking off in a jet, most people would agree it feels as if you are being pushed back into the seat as the airplane accelerates down the runway. Yet a physicist would say that *you* tend to remain stationary while the *seat* pushes forward on you. An even more common experience occurs when you make a tight curve in your car—say, to the right (shown in the figure below). You feel as if you are thrown (that is, *forced*) toward the left relative to the car. Again, a physicist would say that *you* are going in a straight line (recall Newton’s first law) but the *car* moves to the right, not that you are experiencing a force from the left.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_RightTurn" kind="diagram" alt="Two views from above of the same open green car, its front end at the top of the picture and its front wheels turned to the right. The driver sits in the left front seat. (a) The driver sits upright, and a pale red arrow labeled vector F sub fict points left, toward the driver. (b) The driver leans to the left, and a darker red arrow labeled vector F sub actual points right, from outside the car to its left side, beside the driver." >}}
(a) The car driver feels herself forced to the left relative to the car when she makes a right turn. This is a fictitious inertial force arising from the use of the car as a frame of reference. (b) In Earth’s frame of reference, the driver moves in a straight line, obeying Newton’s first law, and the car moves to the right. There is no force to the left on the driver relative to Earth. Instead, there is a force to the right on the car to make it turn.
{{< /mediafigure >}}

*Source note:* the caption and the paragraph above the figure say that the driver goes in a straight line. That is what the driver tends to do; once the car pushes on her, she turns to the right with it.

We can reconcile these points of view by examining the frames of reference used. Let us concentrate on people in a car. Passengers instinctively use the car as a frame of reference, whereas a physicist might use Earth. The physicist might make this choice because Earth is nearly an inertial frame of reference, in which all forces have an identifiable physical origin. In such a frame of reference, Newton’s laws of motion take the form given in the chapter on Newton’s laws of motion ([Section 5.2 Newton’s First Law](/physical-sciences/physics-1/05-newtons-laws-of-motion/02-newtons-first-law/), [Section 5.3 Newton’s Second Law](/physical-sciences/physics-1/05-newtons-laws-of-motion/03-newtons-second-law/), and [Section 5.5 Newton’s Third Law](/physical-sciences/physics-1/05-newtons-laws-of-motion/05-newtons-third-law/)). The car is a **noninertial frame of reference** because it is accelerated to the side. The force to the left sensed by car passengers is an **inertial force** having no physical origin (it is due purely to the inertia of the passenger, not to some physical cause such as tension, friction, or gravitation). The car, as well as the driver, is actually accelerating to the right.

A physicist will choose whatever reference frame is most convenient for the situation being analyzed. There is no problem to a physicist in including inertial forces and Newton’s second law, as usual, if that is more convenient, for example, on a merry-go-round or on a rotating planet. Noninertial (accelerated) frames of reference are used when it is useful to do so. Different frames of reference must be considered in discussing the motion of an astronaut in a spacecraft traveling at speeds near the speed of light, as you will appreciate in the study of the special theory of relativity.

Let us now take a mental ride on a merry-go-round—specifically, a rapidly rotating playground merry-go-round (shown in the figure below). You take the merry-go-round to be your frame of reference because you rotate together. When rotating in that noninertial frame of reference, you feel an inertial force that tends to throw you off; this is often referred to as a *centrifugal force* (not to be confused with centripetal force). Centrifugal force is a commonly used term, but it does not actually exist. You must hang on tightly to counteract your inertia (which people often refer to as centrifugal force). In Earth’s frame of reference, there is no force trying to throw you off; we emphasize that centrifugal force is a fiction. You must hang on to make yourself go in a circle because otherwise you would go in a straight line, right off the merry-go-round, in keeping with Newton’s first law. But the force exerted on you acts toward the center of the circle.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_Inertia" kind="diagram" alt="Two drawings of a merry-go-round that turns counterclockwise, as an arrow labeled ω shows. (a) Merry-go-round’s rotating frame of reference: a child rides a horse, and a pale red arrow labeled vector F sub fict = vector F sub centrifugal points outward from the foot of the horse’s pole. (b) Inertial frame of reference: the same child and horse, labeled vector F sub net = vector F sub centripetal, with a red arrow toward the center. Two pale copies of the child and horse stand to the right, one at an earlier place and one straight ahead of it, labeled vector F sub net = 0." longdesc="Panel (a), titled Merry-go-round’s rotating frame of reference. A flat disk with a paler inner circle is drawn as an oval, with a star pattern at its center. A gray curved arrow on the far rim, labeled ω, points to the left, so the disk turns counterclockwise as seen from above. A child in a red shirt rides a horse that faces left, on a pole that stands on the edge of the inner circle, at the upper right. A dashed line joins the center to the foot of the pole. A pale red arrow starts at the foot of the pole and points up and to the right, away from the center; it is labeled vector F sub fict = vector F sub centrifugal. Panel (b), titled Inertial frame of reference. The same disk, arrow, child, and horse, in the same place. A black pointer joins the label vector F sub net = vector F sub centripetal to this child and horse, and a red arrow beside the dashed line points from the foot of the pole toward the center. A second dashed line runs from the center to the right, to a pale copy of the child and horse seen from behind, at the place they held earlier. A second pale copy, also seen from behind, stands directly beyond the first, straight ahead of it and farther from the center than the inner circle’s edge; a black pointer joins it to the label vector F sub net = 0." >}}
(a) A rider on a merry-go-round feels as if he is being thrown off. This inertial force is sometimes mistakenly called the centrifugal force in an effort to explain the rider’s motion in the rotating frame of reference. (b) In an inertial frame of reference and according to Newton’s laws, it is his inertia that carries him off (the unshaded rider has $F_\text{net} = 0$ and heads in a straight line). A force, $F_\text{centripetal}$, is needed to cause a circular path.
{{< /mediafigure >}}

*Source note:* the last sentence of the paragraph above the figure has “the force you exert” in the source; the force that keeps you in the circle is exerted on you.

This inertial effect, carrying you away from the center of rotation if there is no centripetal force to cause circular motion, is put to good use in centrifuges (shown in the figure below). A centrifuge spins a sample very rapidly, as mentioned earlier in this chapter (earlier in this section). Viewed from the rotating frame of reference, the inertial force throws particles outward, hastening their sedimentation. The greater the angular velocity, the greater the centrifugal force. But what really happens is that the inertia of the particles carries them along a line tangent to the circle while the test tube is forced in a circular path by a centripetal force.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_Centrifuge" kind="diagram" alt="A test tube in a holder at two places on its path, joined by a curved arrow labeled ω from the right-hand tube up and to the left. The right-hand tube is upright, its closed end lowest; the other is tilted, its closed end down and to the left. A purple arrow labeled vector a sub c points at the closed end of each, along the tube. At an orange particle in the right-hand tube, a red arrow labeled vector v and Inertial force points left. At the particle in the other, a red arrow labeled Inertial force points left and a paler one labeled Centrifugal force points toward the closed end." longdesc="Two positions of one test tube are drawn, each tube held at its open end by a gray clamp on a shaft. On the right, the tube hangs straight down below its shaft, partly filled with blue liquid. An orange particle sits in the liquid. A red arrow at the particle points left; the letters vector v stand above it and the words Inertial force beside it. Below the tube, a purple arrow labeled vector a sub c points straight up. A gray curved arrow labeled ω starts at the right-hand tube and ends at the left-hand one, up and to the left. On the left, the tube is tilted, with its open end and shaft at the upper right and its closed end at the lower left. A purple arrow labeled vector a sub c, outside the closed end, points up and to the right, along the tube. Two arrows point at the orange particle: a red one from the right, labeled Inertial force, and a paler red one from the upper right, along the tube toward its closed end, labeled Centrifugal force. A note with a pointer to the right-hand particle reads: Particle continues to left as test tube moves up. Therefore particle moves down in tube by virtue of its inertia." >}}
Centrifuges use inertia to perform their task. Particles in the fluid sediment settle out because their inertia carries them away from the center of rotation. The large angular velocity of the centrifuge quickens the sedimentation. Ultimately, the particles come into contact with the test tube walls, which then supply the centripetal force needed to make them move in a circle of constant radius.
{{< /mediafigure >}}

*Source note:* in the drawing, both arrows labeled Inertial force point the way the particle moves when its tube is at the right, the direction in which its inertia would carry it on; they are not forces on the particle.

Let us now consider what happens if something moves in a rotating frame of reference. For example, what if you slide a ball directly away from the center of the merry-go-round, as shown in the figure below? The ball follows a straight path relative to Earth (assuming negligible friction) and a path curved to the right on the merry-go-round’s surface. A person standing next to the merry-go-round sees the ball moving straight and the merry-go-round rotating underneath it. In the merry-go-round’s frame of reference, we explain the apparent curve to the right by using an inertial force, called the **Coriolis force**, which causes the ball to curve to the right. The Coriolis force can be used by anyone in that frame of reference to explain why objects follow curved paths and allows us to apply Newton’s laws in noninertial frames of reference.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_Coriolis" kind="diagram" alt="Two drawings of a merry-go-round that turns counterclockwise, as an arrow labeled ω shows, with two children on horses at the far edge. (a) Red balls mark point A, near the center, and point B, farther out on the same radius. A straight blue arrow from A, labeled Path relative to the Earth, runs outward and ends short of the edge. (b) Pale balls mark A and B, and bright red balls mark A′ and B′ on a radius turned counterclockwise from the first. A blue arrow from A′, labeled Path relative to the merry-go-round, curves to the right as it runs outward." >}}
Looking down on the counterclockwise rotation of a merry-go-round, we see that a ball slid straight toward the edge follows a path curved to the right. The person slides the ball toward point $B$, starting at point $A$. Both points rotate to the shaded positions ($A'$ and $B'$) shown in the time that the ball follows the curved path in the rotating frame and a straight path in Earth’s frame.
{{< /mediafigure >}}

Up until now, we have considered Earth to be an inertial frame of reference with little or no worry about effects due to its rotation. Yet such effects *do* exist—in the rotation of weather systems, for example. Most consequences of Earth’s rotation can be qualitatively understood by analogy with the merry-go-round. Viewed from above the North Pole, Earth rotates counterclockwise, as does the merry-go-round in the figure above. As on the merry-go-round, any motion in Earth’s Northern Hemisphere experiences a Coriolis force to the right. Just the opposite occurs in the Southern Hemisphere; there, the force is to the left. Because Earth’s angular velocity is small, the Coriolis force is usually negligible, but for large-scale motions, such as wind patterns, it has substantial effects.

The Coriolis force causes hurricanes in the Northern Hemisphere to rotate in the counterclockwise direction, whereas tropical cyclones in the Southern Hemisphere rotate in the clockwise direction. (The terms hurricane, typhoon, and tropical storm are regionally specific names for cyclones, which are storm systems characterized by low pressure centers, strong winds, and heavy rains.) The figure below helps show how these rotations take place. Air flows toward any region of low pressure, and tropical cyclones contain particularly low pressures. Thus winds flow toward the center of a tropical cyclone or a low-pressure weather system at the surface. In the Northern Hemisphere, these inward winds are deflected to the right, as shown in the figure, producing a counterclockwise circulation at the surface for low-pressure zones of any type. Low pressure at the surface is associated with rising air, which also produces cooling and cloud formation, making low-pressure patterns quite visible from space. Conversely, wind circulation around high-pressure zones is clockwise in the Northern Hemisphere but is less visible because high pressure is associated with sinking air, producing clear skies.

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_Hurricane" kind="diagram" alt="(a) A satellite photograph of a tight spiral of white cloud over dark sea, with land at the upper right. (b) The word Low, with a straight dark blue arrow pointing at it from each of four sides; beside each, a light blue arrow bends to its own right. (c) Low in a dark blue circle with counterclockwise arrowheads, and four light blue arrows that bend in to the circle. (d) High in a larger dark blue circle with clockwise arrowheads, and four light blue arrows that run outward from the word and bend to their own right. (e) A photograph from space of a broad white storm with a small dark eye." >}}
(a) The counterclockwise rotation of this Northern Hemisphere hurricane is a major consequence of the Coriolis force. (b) Without the Coriolis force, air would flow straight into a low-pressure zone, such as that found in tropical cyclones. (c) The Coriolis force deflects the winds to the right, producing a counterclockwise rotation. (d) Wind flowing away from a high-pressure zone is also deflected to the right, producing a clockwise rotation. (e) The opposite direction of rotation is produced by the Coriolis force in the Southern Hemisphere, leading to tropical cyclones. (credit a and credit e: modifications of work by NASA)
{{< /mediafigure >}}

*Source note:* the last sentence of the paragraph above the figure has “clockwise in the Southern Hemisphere” in the source; the circulation around a high-pressure zone is clockwise in the Northern Hemisphere and counterclockwise in the Southern ([Australian Bureau of Meteorology](https://www.bom.gov.au/climate/change/about/hps_trendmaps.shtml)). The same paragraph calls “tropical storm” a regional name; it is the name of a tropical cyclone of a certain strength, below that of a hurricane or typhoon ([NOAA](https://oceanservice.noaa.gov/facts/cyclone.html)).

*Source note:* the photograph in part (a) shows a low-pressure system off the coast of Iceland on September 4, 2003, and not a hurricane ([Wikimedia Commons, from NASA](https://commons.wikimedia.org/wiki/File:Low_pressure_system_over_Iceland.jpg)); the caption’s reason for its rotation holds.

The rotation of tropical cyclones and the path of a ball on a merry-go-round can just as well be explained by inertia and the rotation of the system underneath. When noninertial frames are used, inertial forces, such as the Coriolis force, must be invented to explain the curved path. There is no identifiable physical source for these inertial forces. In an inertial frame, inertia explains the path, and no force is found to be without an identifiable source. Either view allows us to describe nature, but a view in an inertial frame is the simplest in the sense that all forces have origins and explanations.

## Summary

- Centripetal force $\vec{\mathbf{F}}_\text{c}$ is a “center-seeking” force that always points toward the center of rotation. It is perpendicular to linear velocity and has the magnitude $F_\text{c} = ma_\text{c}$.
- Rotating and accelerated frames of reference are noninertial. Inertial forces, such as the Coriolis force, are needed to explain motion in such frames.

## Key terms

- **banked curve** — curve in a road that is sloping in a manner that helps a vehicle negotiate the curve.
- **centripetal force** — any net force causing uniform circular motion.
- **Coriolis force** — inertial force causing the apparent deflection of moving objects when viewed in a rotating frame of reference.
- **ideal banking** — sloping of a curve in a road, where the angle of the slope allows the vehicle to negotiate the curve at a certain speed without the aid of friction between the tires and the road; the net external force on the vehicle equals the horizontal centripetal force in the absence of friction.
- **inertial force** — force that has no physical origin.
- **noninertial frame of reference** — accelerated frame of reference.

## Practice

### Explain the equation for centripetal acceleration

{{< fillin
  question="What is the radius of a bobsled turn banked at $75.0^\circ$ and taken at 30.0 m/s, assuming it is ideally banked? Use $g$ = 9.80 m/s². Enter the radius in meters."
  answer="24.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$24.6\ \text{m}$"
  hint="Use the boxed equation for the ideal banking angle, solved for the radius."
>}}

{{< fillin
  question="A bobsled turn is banked at $75.0^\circ$ and taken at 30.0 m/s, assuming it is ideally banked. Calculate the centripetal acceleration. Use $g$ = 9.80 m/s². Enter the magnitude of the centripetal acceleration in m/s²."
  answer="36.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$36.6\ \text{m/s}^2$"
  hint="Find the radius of the turn from the equation for the ideal banking angle, keep its digits, and use the equation for centripetal acceleration."
>}}

{{< fillin
  question="Consider the centripetal acceleration in a bobsled turn banked at $75.0^\circ$ and taken at 30.0 m/s, assuming it is ideally banked. Does this acceleration seem large to you? Enter the centripetal acceleration in multiples of $g$."
  answer="3.73"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.73g$"
  hint="Compare the centripetal acceleration of the turn with the acceleration due to gravity."
>}}

### Apply Newton’s second law to develop the equation for centripetal force

{{< selfcheck question="Define centripetal force. Can any type of force (for example, tension, gravitational force, friction, and so on) be a centripetal force? Can any combination of forces be a centripetal force?" hint="Look near the start of the section, in the paragraph on the forces that can cause a centripetal acceleration." >}}
Centripetal force is defined as any net force causing uniform circular motion. The centripetal force is not a new kind of force. The label “centripetal” refers to *any* force that keeps something turning in a circle. That force could be tension, gravity, friction, electrical attraction, the normal force, or any other force. Any combination of these could be the source of centripetal force, for example, the centripetal force at the top of the path of a tetherball swung through a vertical circle is the result of both tension and gravity.
===CHECKS===
centripetal force is defined as any net force causing uniform circular motion
that force could be tension, gravity, friction, electrical attraction, the normal force, or any other force
any combination of these could be the source of centripetal force
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_P4_img" kind="diagram" alt="A road seen from above that runs up the picture and bends to the left. Two black lines with arrowheads show two cars’ paths. Path 1, the blue car’s, starts near the inner edge of the road and runs straight up before it bends, and it ends at the left pointing straight left. Path 2, the red car’s, starts near the outer edge and slants in, crosses Path 1 at the front of the red car, runs between Path 1 and the inner edge through the bend, crosses Path 1 again beyond the bend, and ends farther from the inner edge than Path 1, pointing up and to the left. The red car is ahead of the blue one." >}}
{{< /mediafigure >}}

{{< selfcheck question="Race car drivers routinely cut corners, as shown in the figure above (Path 2). Explain how this allows the curve to be taken at the greatest speed." hint="Compare the shapes of the two paths, and read the equation for centripetal force in terms of speed and radius for each." >}}
The driver who cuts the corner (on Path 2) has a more gradual curve, with a larger radius. That one will be the better racing line. If the driver goes too fast around a corner using a racing line, he will still slide off the track; the key is to stay at the maximum value of static friction. So, the driver wants maximum possible speed and maximum friction. Consider the equation for centripetal force: $F_\text{c} = m\frac{v^2}{r}$ where $v$ is speed and $r$ is the radius of curvature. So by decreasing the curvature ($1/r$) of the path that the car takes, we reduce the amount of force the tires have to exert on the road, meaning we can now increase the speed, $v$. Looking at this from the point of view of the driver on Path 1, we can reason this way: the sharper the turn, the smaller the turning circle; the smaller the turning circle, the larger is the required centripetal force. If this centripetal force is not exerted, the result is a skid.
===CHECKS===
the driver who cuts the corner (on Path 2) has a more gradual curve, with a larger radius
we reduce the amount of force the tires have to exert on the road
we can now increase the speed
{{< /selfcheck >}}

{{< fillin
  question="A 22.0-kg child is riding a playground merry-go-round that is rotating at 40.0 rev/min. What centripetal force is exerted if he is 1.25 m from its center? Enter the magnitude of the centripetal force in newtons."
  answer="483"
  accept="482"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$483\ \text{N}$"
  hint="Convert the rate of rotation to radians per second, then use the equation for centripetal force in terms of angular velocity."
>}}

{{< fillin
  question="A 22.0-kg child is riding a playground merry-go-round. What centripetal force is exerted if the merry-go-round rotates at 3.00 rev/min and he is 8.00 m from its center? Enter the magnitude of the centripetal force in newtons."
  answer="17.4"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$17.4\ \text{N}$"
  hint="Convert the rate of rotation to radians per second, then use the equation for centripetal force in terms of angular velocity."
>}}

{{< fillin
  question="A 22.0-kg child is riding a playground merry-go-round. One centripetal force is exerted if it is rotating at 40.0 rev/min and he is 1.25 m from its center, and a second is exerted if it rotates at 3.00 rev/min and he is 8.00 m from its center. Compare each force with his weight. Use $g$ = 9.80 m/s². Enter the ratio of the first force to his weight."
  answer="2.24"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.24$"
  hint="Find the centripetal force with its digits carried, and find the child’s weight from his mass."
>}}

{{< fillin
  question="A 22.0-kg child is riding a playground merry-go-round. One centripetal force is exerted if it is rotating at 40.0 rev/min and he is 1.25 m from its center, and a second is exerted if it rotates at 3.00 rev/min and he is 8.00 m from its center. Compare each force with his weight. Use $g$ = 9.80 m/s². Enter the ratio of the second force to his weight."
  answer="0.0806"
  accept="0.0807"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.0806$"
  hint="Find the centripetal force with its digits carried, and find the child’s weight from his mass."
>}}

*Source note:* the answer graded here is not the one the source prints for the ratio of the second force to the child’s weight; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

### Use circular motion concepts in solving problems involving Newton’s laws of motion

{{< selfcheck question="What causes water to be removed from clothes in a spin-dryer?" hint="Ask what forces act on the clothes as they go around, and what forces act on a droplet that reaches a hole in the barrel." >}}
The barrel of the dryer provides a centripetal force on the clothes (including the water droplets) to keep them moving in a circular path. As a water droplet comes to one of the holes in the barrel, it will move in a path tangent to the circle.
===CHECKS===
the barrel of the dryer provides a centripetal force on the clothes (including the water droplets) to keep them moving in a circular path
as a water droplet comes to one of the holes in the barrel, it will move in a path tangent to the circle
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_P8_img" kind="diagram" alt="A merry-go-round seen from above and to one side, under a curved arrow labeled ω that shows clockwise rotation. A child rides a horse at the right, partway out from the center. Beside the horse a red ball marks point P, at the right-hand side of a circle about the center. Three blue arrows start at P and run toward the bottom of the picture. Arrow A bends to the left, along the circle; arrow B is straight; arrow C bends to the right, toward the outer edge. Printed below: Merry-go-round’s rotating frame of reference." >}}
{{< /mediafigure >}}

*Source note:* the label under the drawing names the merry-go-round’s rotating frame; the question asks for the path as viewed from the ground.

{{< multiplechoice
  question="Suppose a child is riding on a merry-go-round at a distance about halfway between its center and edge. She has a lunch box resting on wax paper, so that there is very little friction between it and the merry-go-round. Which path shown in the figure above, as viewed from the ground, will the lunch box take when she lets go?"
  answer="path $B$"
  hint="Ask what horizontal force acts on the lunch box once she lets go, then picture its motion from the ground and from the merry-go-round."
>}}
path $A$
path $B$
path $C$
{{< /multiplechoice >}}

{{< selfcheck question="Suppose a child is riding on a merry-go-round at a distance about halfway between its center and edge. She has a lunch box resting on wax paper, so that there is very little friction between it and the merry-go-round. Which path shown in the figure above, as viewed from the ground, will the lunch box take when she lets go? The lunch box leaves a trail in the dust on the merry-go-round. What is the shape of the dust trail? Explain your answers." hint="Ask what horizontal force acts on the lunch box once she lets go, then picture its motion from the ground and from the merry-go-round." >}}
If there is no friction, then there is no centripetal force. This means that in the inertial frame of the ground, the lunch box will move along a straight path tangent to the circle, and thus follows path $B$. This is a result of Newton’s first law of motion. The dust trail traces the motion of the box relative to the merry-go-round and will be radially out.

*Source note:* the trail is radially outward only at first; seen in the rotating frame it then curves backward, against the rotation.
===CHECKS===
if there is no friction, then there is no centripetal force
in the inertial frame of the ground, the lunch box will move along a straight path tangent to the circle
the dust trail traces the motion of the box relative to the merry-go-round
the trail is radially outward
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_P10_img" kind="diagram" alt="A wooden table. At the middle of its top is a nail, and a straight line labeled String joins the nail to a small blue block at the right. A gray circle on the tabletop, centered on the nail, passes through the block, and an arrowhead on the circle shows the block moving counterclockwise as seen from above." >}}
{{< /mediafigure >}}

{{< selfcheck question="Suppose a mass is moving in a circular path on a frictionless table as shown in the figure above. In Earth’s frame of reference, there is no centrifugal force pulling the mass away from the center of rotation, yet there is a force stretching the string attaching the mass to the nail. Using concepts related to centripetal force and Newton’s third law, explain what force stretches the string, identifying its physical origin." hint="Name the force that keeps the mass in its circle, then apply Newton’s third law to it." >}}
There must be a centripetal force to maintain the circular motion; this is provided by the nail at the center. Newton’s third law explains the phenomenon. The action force is the force of the string on the mass; the reaction force is the force of the mass on the string. This reaction force causes the string to stretch.

*Source note:* the force on the mass is the pull of the string; the nail holds the string’s other end.
===CHECKS===
there must be a centripetal force to maintain the circular motion
the action force is the force of the string on the mass
the reaction force is the force of the mass on the string
this reaction force causes the string to stretch
{{< /selfcheck >}}

{{< selfcheck question="A car rounds a curve and encounters a patch of ice with a very low coefficient of kinetic friction. The car slides off the road. Describe the path of the car as it leaves the road." hint="Ask what supplies the centripetal force on the road, and what the ice does to it." >}}
Since the radial friction with the tires supplies the centripetal force, and friction is nearly 0 when the car encounters the ice, the car will obey Newton’s first law and go off the road in a straight line path, tangent to the curve. A common misconception is that the car will follow a curved path off the road.
===CHECKS===
friction is nearly 0 when the car encounters the ice
the car will obey Newton’s first law and go off the road in a straight line path, tangent to the curve
{{< /selfcheck >}}

*Source note:* the stem of the item above corrects one word that the source misprints.

{{< multiplechoice
  question="Two friends are having a conversation. Anna says a satellite in orbit is in free fall because the satellite keeps falling toward Earth. Tom says a satellite in orbit is not in free fall because the acceleration due to gravity is not 9.80 m/s². Who do you agree with?"
  answer="Anna"
  hint="Recall how Section 5.4 Mass and Weight defines free fall, and test the satellite against that definition."
>}}
Anna
Tom
{{< /multiplechoice >}}

{{< selfcheck question="Two friends are having a conversation. Anna says a satellite in orbit is in free fall because the satellite keeps falling toward Earth. Tom says a satellite in orbit is not in free fall because the acceleration due to gravity is not 9.80 m/s². Who do you agree with and why?" hint="Recall how Section 5.4 Mass and Weight defines free fall, and test the satellite against that definition." >}}
Anna is correct. The satellite is freely falling toward Earth due to gravity, even though gravity is weaker at the altitude of the satellite, and $g$ is not 9.80 m/s². Free fall does not depend on the value of $g$; that is, you could experience free fall on Mars if you jumped off Olympus Mons (the tallest volcano in the solar system).
===CHECKS===
Anna is correct
the satellite is freely falling toward Earth due to gravity
free fall does not depend on the value of g
{{< /selfcheck >}}

{{< fillin
  question="What is the ideal banking angle for a gentle turn of 1.20-km radius on a highway with a 105 km/h speed limit (about 65 mi/h), assuming everyone travels at the limit? Use $g$ = 9.80 m/s². Enter the ideal banking angle in degrees, measured from the horizontal."
  answer="4.14"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.14^\circ$"
  hint="Use the boxed equation for the ideal banking angle, with the speed in meters per second and the radius in meters."
>}}

{{< fillin
  question="If a car takes a banked curve at less than the ideal speed, friction is needed to keep it from sliding toward the inside of the curve (a problem on icy mountain roads). Calculate the ideal speed to take a 100.0 m radius curve banked at $15.0^\circ$. Use $g$ = 9.80 m/s². Enter the ideal speed in m/s."
  answer="16.2"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$16.2\ \text{m/s}$"
  hint="Use the boxed equation for the ideal banking angle, solved for the speed."
>}}

{{< fillin
  question="If a car takes a banked curve at less than the ideal speed, friction is needed to keep it from sliding toward the inside of the curve (a problem on icy mountain roads). What is the minimum coefficient of friction needed for a frightened driver to take the same curve, of 100.0 m radius and banked at $15.0^\circ$, at 20.0 km/h? Use $g$ = 9.80 m/s². Enter the minimum coefficient of friction."
  answer="0.234"
  accept="0.235"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.234$"
  hint="Draw the weight, the normal force, and the friction on the car, and write Newton’s second law for the horizontal and the vertical direction. The normal force here is not the one the car has at the ideal speed."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_06_03_P26_img" kind="diagram" alt="A roller coaster track that makes one vertical loop, with a child in a blue car on the level track at the lower left. The black rail that the car’s wheels stand on is on the inside of the loop, and its orange support runs around the outside. Point A is at the top of the loop, and point B is on the loop to the left of A and a little lower. Dashed lines run from the center of the loop to A, straight up, and to B, and the angle between them is labeled 30°." >}}
{{< /mediafigure >}}

{{< fillin
  question="A child of mass 40.0 kg is in a roller coaster car that travels in a loop of radius 7.00 m, shown in the figure above. At point A the speed of the car is 10.0 m/s, and at point B, the speed is 10.5 m/s. Assume the child is not holding on and does not wear a seat belt. What is the force of the car seat on the child at point A? Use $g$ = 9.80 m/s². Enter the magnitude of the force in newtons."
  answer="179"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$179\ \text{N}$"
  hint="Draw the forces on the child at that point, and apply Newton’s second law along the radius of the loop."
>}}

{{< fillin
  question="A child of mass 40.0 kg is in a roller coaster car that travels in a loop of radius 7.00 m, shown in the figure above. At point A the speed of the car is 10.0 m/s, and at point B, the speed is 10.5 m/s. Assume the child is not holding on and does not wear a seat belt. What is the force of the car seat on the child at point B? Use $g$ = 9.80 m/s². Enter the magnitude of the force in newtons."
  answer="290"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$290\ \text{N}$"
  hint="Draw the forces on the child at that point, and apply Newton’s second law along the radius of the loop."
>}}

{{< fillin
  question="A child of mass 40.0 kg is in a roller coaster car that travels in a loop of radius 7.00 m, shown in the figure above. Assume the child is not holding on and does not wear a seat belt. What minimum speed is required to keep the child in his seat at point A? Use $g$ = 9.80 m/s². Enter the minimum speed in m/s."
  answer="8.28"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$8.28\ \text{m/s}$"
  hint="Draw the forces on the child at that point, and ask what the seat exerts on him when he is just about to leave it."
>}}

{{< fillin
  question="Railroad tracks follow a circular curve of radius 500.0 m and are banked at an angle of $5.0^\circ$. For trains of what speed are these tracks designed? Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="21"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$21\ \text{m/s}$"
  hint="Use the boxed equation for the ideal banking angle, solved for the speed."
>}}

{{< fillin
  question="A car rounds an unbanked curve of radius 65 m. If the coefficient of static friction between the road and car is 0.70, what is the maximum speed at which the car can traverse the curve without slipping? Use $g$ = 9.80 m/s². Enter the maximum speed in m/s."
  answer="21"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$21\ \text{m/s}$"
  hint="Use the relation between the coefficient of friction, the speed, and the radius from the example on a flat curve."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 6.3: Centripetal Force](https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its quantity symbols set as math in running text, and a digit-grouping comma added to a four-digit number inside math; its two boxed equations kept in boxes; three displays of the worked examples broken into rows to fit a phone’s screen; a stray period dropped after “the centripetal acceleration”; numbered references to figures replaced by descriptions, and the one that names a part of the figure of the red car given as part (b) of the example, whose answer it speaks of; the references to the chapters on motion in two and three dimensions and on Newton’s laws of motion followed by the sections meant, each linked to its page, the opening picture of this chapter named and linked, and the source’s “earlier in this chapter” followed by the place meant; the two worked examples set as prose, with the parts the source titles; the link to the ladybug simulation placed on the words that describe it; the two Interactive boxes rendered as callouts; the 13 figures re-encoded as WebP, with alt text written from the artwork and two extended descriptions; the Check Your Understanding exercise carried as one fill-in at its source position, without its label, its printed answer serving as the key rather than appearing as text; the 14 end-of-section exercises the source keys (seven Conceptual Questions and seven Problems) carried in the interactive Practice block as 24 items (15 fill-ins, two multiple-choice items, and seven self-checks), and the 15 exercises without a printed answer omitted; an exercise with several parts or quantities divided into one item for each, every stem keeping the givens it needs, and the speeds of the car at points A and B left out of the question on the minimum speed, which does not use them; the questions about the lunch box and about the satellite asked as multiple-choice items and again as self-checks, which ask for the reasons; three statements corrected, each with a Source note: the speed of the steeply banked curve worked from the tangent the example gives and its value in kilometers per hour from the digits carried, the force that acts toward the center of a merry-go-round exerted on the rider, and the hemisphere in which winds circulate clockwise around high pressure; one word corrected in the caption of the banking airplane, with a Source note; Source notes added on the name of the angular velocity, on the straight line of the driver in the turning car, on the arrows of the centrifuge drawing, on the term “tropical storm,” on the first photograph of the storms, and on the label of the drawing for the lunch box; “shown below” in the exercises on the race car drivers, the lunch box, and the mass on the table changed to name the figure above, and “shown in the figure above” added to the three stems on the roller coaster; one misprinted word corrected in the question about the patch of ice, with a Source note; the source’s question of whether the bobsled’s acceleration seems large kept in the stem of the item that asks for it in multiples of $g$, the number with which the source answers that question; a sentence added after each fill-in stem naming what to enter; the magnitude alone asked for the centripetal force on the child on the merry-go-round, the centripetal acceleration of the bobsled, and the force of the car seat, where the source’s answers print no direction; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s key corrected for the ratio of the second force on the child to his weight, with a Source note; and a Source note added inside each of two model answers, on the shape of the lunch box’s trail and on what pulls the mass on the table.</small>
