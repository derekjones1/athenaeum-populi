---
title: Work
description: >-
  The work done by a force along a path, work done by constant forces, by
  friction, and by gravity, and work done by forces that vary, including the
  force of a spring — adapted from OpenStax University Physics Volume 1,
  Section 7.1.
source_section: "7.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Represent the work done by any force
- Evaluate the work done for various forces
{{< /callout >}}

In physics, **work** is done on an object when energy is transferred to the object. In other words, work is done when a force acts on something that undergoes a displacement from one position to another. Forces can vary as a function of position, and displacements can be along various paths between two points. We first define the increment of work $dW$ done by a force $\vec{\mathbf{F}}$ acting through an infinitesimal displacement $d\vec{\mathbf{r}}$ as the dot product of these two vectors:

{{< equationbox >}}
$$dW = \vec{\mathbf{F}} \cdot d\vec{\mathbf{r}} = |\vec{\mathbf{F}}||d\vec{\mathbf{r}}|\cos\theta$$
{{< /equationbox >}}

Then, we can add up the contributions for infinitesimal displacements, along a path between two positions, to get the total work.

{{< titledbox title="Work Done by a Force" >}}
The work done by a force is the integral of the force with respect to displacement along the path of the displacement:

$$W_{AB} = \int\limits_{\text{path}\ AB} \vec{\mathbf{F}} \cdot d\vec{\mathbf{r}}$$
{{< /titledbox >}}

The vectors involved in the definition of the work done by a force acting on a particle are illustrated in the figure below. While in general, the equation in the box above requires mathematics beyond the scope of this text, in many simple situations this integral becomes a familiar integral in one variable. We will examine several such examples and restrict our discussion to these cases.

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_Work" kind="diagram" eager="true" alt="A curved path runs from point A at the lower left to point B at the upper right. Two arrows start at a dot on the path between them. A blue arrow labeled d vector r points to the right and slightly up, along the path. A red arrow labeled vector F points steeply up and to the right. The angle between the two arrows is marked θ." >}}
Vectors used to define work. The force acting on a particle and its infinitesimal displacement are shown at one point along the path between $A$ and $B$. The infinitesimal work is the dot product of these two vectors; the total work is the integral of the dot product along the path.
{{< /mediafigure >}}

We choose to express the dot product in terms of the magnitudes of the vectors and the cosine of the angle between them, because the meaning of the dot product for work can be put into words more directly in terms of magnitudes and angles. We could equally well have expressed the dot product in terms of the various components introduced in the chapter on vectors ([Section 2.2 Coordinate Systems and Components of a Vector](/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector/)). In two dimensions, these were the $x$- and $y$-components in Cartesian coordinates, or the $r$- and $\varphi$-components in polar coordinates; in three dimensions, it was just $x$-, $y$-, and $z$-components. Which choice is more convenient depends on the situation. In words, you can express the first equation of this section for the work done by a force acting over a displacement as a product of one component acting parallel to the other component. From the properties of vectors, it doesn’t matter if you take the component of the force parallel to the displacement or the component of the displacement parallel to the force—you get the same result either way.

Recall that the magnitude of a force times the cosine of the angle the force makes with a given direction is the component of the force in the given direction. The components of a vector can be positive, negative, or zero, depending on whether the angle between the vector and the component-direction is between 0° and 90° or 90° and 180°, or is equal to 90°. As a result, the work done by a force can be positive, negative, or zero, depending on whether the force is generally in the direction of the displacement, generally opposite to the displacement, or perpendicular to the displacement. The work done by a given force has its greatest magnitude when the force is along the line of the displacement ($\cos\theta = \pm 1$), and zero work is done when the force is perpendicular to the displacement ($\cos\theta = 0$).

*Source note:* the source prints that “the maximum work” is done when $\cos\theta = \pm 1$. That is so only for $+1$; at $\cos\theta = -1$ the work has the same magnitude but is negative, the least that the force can do over that displacement.

The units of work are units of force multiplied by units of length, which in the SI system is newtons times meters, N·m. This combination is called a joule, for historical reasons that we will mention later, and is abbreviated as J. In the English system, still used in the United States, the unit of force is the pound (lb) and the unit of distance is the foot (ft), so the unit of work is the foot-pound (ft·lb).

*Source note:* no later section of this volume returns to the historical reasons for the name of the joule.

## Work Done by Constant Forces and Contact Forces

The simplest work to evaluate is that done by a force that is constant in magnitude and direction. In this case, we can factor out the force; the remaining integral is just the total displacement, which only depends on the end points $A$ and $B$, but not on the path between them:

$$\begin{aligned} W_{AB} &= \vec{\mathbf{F}} \cdot \int_A^B d\vec{\mathbf{r}} = \vec{\mathbf{F}} \cdot (\vec{\mathbf{r}}_B - \vec{\mathbf{r}}_A) \\ &= |\vec{\mathbf{F}}||\vec{\mathbf{r}}_B - \vec{\mathbf{r}}_A|\cos\theta \\ &\qquad \text{(constant force)} \end{aligned}$$

Part (a) of the figure below shows a person exerting a constant force $\vec{\mathbf{F}}$ along the handle of a lawn mower, which makes an angle $\theta$ with the horizontal. The horizontal displacement of the lawn mower, over which the force acts, is $\vec{\mathbf{d}}$. The work done on the lawn mower is $W = \vec{\mathbf{F}} \cdot \vec{\mathbf{d}} = Fd\cos\theta$, which the figure also illustrates as the horizontal component of the force times the magnitude of the displacement.

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_Mower" kind="diagram" alt="Three drawings. (a) A man pushes a lawn mower to the right. From the top of the handle, vector F points down and to the right, along the handle, and a longer vector d points right; the angle between them is marked θ. A short arrow labeled F cos θ points right. The equation W = Fd cos θ is printed above. (b) A woman stands still and holds a briefcase. Vector F points up from the hand, and vector d = 0 is printed beside the woman. (c) The woman walks to the right with the briefcase. Vector F points up from the hand and vector d points right, at a right angle; θ = 90° and cos θ = 0 are printed." longdesc="Three drawings. (a) A man on grass leans forward and pushes a lawn mower to the right. Two arrows start at the top of the mower’s handle, at the man’s hands: a long blue arrow labeled vector d points horizontally to the right, and a red arrow labeled vector F points down and to the right, along the handle. An arc between them is marked θ. Just above vector d, a thin red arrow labeled F cos θ points to the right; a dashed vertical line joins its tip to the tip of vector F, so its length is the horizontal component of vector F. The equation W = Fd cos θ is printed at the upper right. (b) A woman stands facing forward with a briefcase hanging from one hand. A red arrow labeled vector F points straight up from that hand, and vector d = 0 is printed on the woman’s other side. (c) The same woman, seen from the side, walks to the right with the briefcase in one hand. From that hand, a red arrow labeled vector F points straight up and a blue arrow labeled vector d points horizontally to the right, with a right-angle mark between them. Beside the woman are printed θ = 90° and cos θ = 0." >}}
Work done by a constant force. (a) A person pushes a lawn mower with a constant force. The component of the force parallel to the displacement, times the magnitude of the displacement, is the work done, as shown in the equation in the figure. (b) A person holds a briefcase. No work is done because the displacement is zero. (c) The person in (b) walks horizontally while holding the briefcase. No work is done because $\cos\theta$ is zero.
{{< /mediafigure >}}

*Source note:* in part (a) of the caption, the source leaves out “times the magnitude of the displacement.” A component of a force is not itself work.

Part (b) of the figure shows a person holding a briefcase. The person must exert an upward force, equal in magnitude to the weight of the briefcase, but this force does no work, because the displacement over which it acts is zero.

In part (c) of the figure, where the person in (b) is walking horizontally with constant speed, the work done by the person on the briefcase is still zero, but now because the angle between the force exerted and the displacement is 90° ($\vec{\mathbf{F}}$ perpendicular to $\vec{\mathbf{d}}$) and $\cos 90^\circ = 0$.

**Example.** *Calculating the Work You Do to Push a Lawn Mower.* How much work is done on the lawn mower by the person in part (a) of the figure above if he exerts a constant force of 75.0 N at an angle 35° below the horizontal and pushes the mower 25.0 m on level ground?

**Strategy.** We can solve this problem by substituting the given values into the definition of work done on an object by a constant force, stated in the equation $W = Fd\cos\theta$. The force, angle, and displacement are given, so that only the work $W$ is unknown.

**Solution.** The equation for the work is

$$W = Fd\cos\theta$$

Substituting the known values gives

$$\begin{aligned} W &= (75.0\ \text{N})(25.0\ \text{m})\cos(35.0^\circ) \\ &= 1.54 \times 10^{3}\ \text{J} \end{aligned}$$

**Significance.** Even though one and a half kilojoules may seem like a lot of work, we will see in the chapter on potential energy and conservation of energy, in [Section 8.1 Potential Energy of a System](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system/), that it’s only about as much work as you could do by burning one sixth of a gram of fat.

*Source note:* [Section 8.1 Potential Energy of a System](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system/) has a table of energies to compare with, but the source works out the comparison with fat in no section of this volume.

When you mow the grass, other forces act on the lawn mower besides the force you exert—namely, the contact force of the ground and the gravitational force of Earth. Let’s consider the work done by these forces in general. For an object moving on a surface, the displacement $d\vec{\mathbf{r}}$ is tangent to the surface. The part of the contact force on the object that is perpendicular to the surface is the normal force $\vec{\mathbf{N}}$. Since the cosine of the angle between the normal and the tangent to a surface is zero, we have

$$dW_\text{N} = \vec{\mathbf{N}} \cdot d\vec{\mathbf{r}} = 0$$

The normal force never does work under these circumstances. (Note that if the displacement $d\vec{\mathbf{r}}$ did have a relative component perpendicular to the surface, the object would either leave the surface or break through it, and there would no longer be any normal contact force. However, if the object is more than a particle, and has an internal structure, the normal contact force can do work on it, for example, by displacing it or deforming its shape. This will be mentioned in the next chapter, in [Section 8.3 Conservation of Energy](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/03-conservation-of-energy/).)

*Source note:* [Section 8.3 Conservation of Energy](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/03-conservation-of-energy/) speaks of the work done by the normal force only for motion parallel to the surface, where it is zero. It does not take up an object that is deformed.

The part of the contact force on the object that is parallel to the surface is friction, $\vec{\mathbf{f}}$. For this object sliding along the surface, kinetic friction $\vec{\mathbf{f}}_\text{k}$ is opposite to $d\vec{\mathbf{r}}$, relative to the surface, so the work done by kinetic friction is negative. If the magnitude of $\vec{\mathbf{f}}_\text{k}$ is constant (as it would be if all the other forces on the object were constant), then the work done by friction is

{{< equationbox >}}
$$\begin{aligned} W_\text{fr} &= \int_A^B \vec{\mathbf{f}}_\text{k} \cdot d\vec{\mathbf{r}} = -f_\text{k} \int_A^B |dr| \\ &= -f_\text{k}|l_{AB}| \end{aligned}$$
{{< /equationbox >}}

where $|l_{AB}|$ is the path length on the surface. The force of static friction does no work in the reference frame between two surfaces because there is never displacement between the surfaces. As an external force, static friction can do work. Static friction can keep someone from sliding off a sled when the sled is moving and perform positive work on the person. If you’re driving your car at the speed limit on a straight, level stretch of highway, the negative work done by air resistance is balanced by the positive work done by the static friction of the road on the drive wheels. You can pull the rug out from under an object in such a way that it slides backward relative to the rug, but forward relative to the floor. In this case, kinetic friction exerted by the rug on the object could be in the same direction as the displacement of the object, relative to the floor, and do positive work. The bottom line is that you need to analyze each particular case to determine the work done by the forces, whether positive, negative or zero.

*Source note:* what the paragraph above the boxed equation says in parentheses holds on a flat surface with the same coefficient of friction everywhere. The sentence on driving at the speed limit treats the car as a particle. Section 11.1 Rolling Motion finds that static friction does no work on a wheel that rolls without slipping; the energy comes from the engine.

**Example.** *Moving a Couch.* You decide to move your couch to a new position on your horizontal living room floor. The normal force on the couch is 1 kN and the coefficient of friction is 0.6. (a) You first push the couch 3 m parallel to a wall and then 1 m perpendicular to the wall ($A$ to $B$ in the figure below). How much work is done by the frictional force? (b) You don’t like the new position, so you move the couch straight back to its original position ($B$ to $A$ in the figure below). What was the total work done against friction moving the couch away from its original position and back again?

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_Couch" kind="diagram" alt="Two paths between points A and B form a right triangle. Path (a), in blue, runs from A straight to the right, along a side marked 3 m, and then straight up to B, along a side marked 1 m. Path (b), in orange, runs from B straight back to A along the hypotenuse. An arrowhead on each of the three sides shows the direction of motion." >}}
Top view of paths for moving a couch.
{{< /mediafigure >}}

**Strategy.** The magnitude of the force of kinetic friction on the couch is constant, equal to the coefficient of friction times the normal force, $f_\text{k} = \mu_\text{k} N$. Therefore, the work done by it is $W_\text{fr} = -f_\text{k} d$, where $d$ is the path length traversed. The segments of the paths are the sides of a right triangle, so the path lengths are easily calculated. In part (b), you can use the fact that the work done against a force is the negative of the work done by the force.

**Solution.** (a) The work done by friction is

$$\begin{aligned} W &= -(0.6)(1\ \text{kN})(3\ \text{m} + 1\ \text{m}) \\ &= -2.4\ \text{kJ} \end{aligned}$$

(b) The length of the path along the hypotenuse is $\sqrt{10}\ \text{m}$, so the total work done against friction is

$$\begin{aligned} W &= (0.6)(1\ \text{kN})(3\ \text{m} + 1\ \text{m} + \sqrt{10}\ \text{m}) \\ &= 4.3\ \text{kJ} \end{aligned}$$

**Significance.** The total path over which the work of friction was evaluated began and ended at the same point (it was a closed path), so that the total displacement of the couch was zero. However, the total work was not zero. The reason is that forces like friction are classified as nonconservative forces, or dissipative forces, as we discuss in the next chapter, in [Section 8.2 Conservative and Non-Conservative Forces](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/02-conservative-and-non-conservative-forces/).

{{< multiplechoice
  question="Can kinetic friction ever be a constant force for all paths?"
  answer="no"
  hint="A force is constant only when its magnitude and its direction both stay the same. Test each of them for kinetic friction."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Can kinetic friction ever be a constant force for all paths? Give the reason for your answer." hint="A force is constant only when its magnitude and its direction both stay the same. Test each of them for kinetic friction." >}}
No, only its magnitude can be constant; its direction must change, to be always opposite the relative displacement along the surface.
===CHECKS===
only its magnitude can be constant
its direction must change, to be always opposite the relative displacement along the surface
{{< /selfcheck >}}

The other force on the lawn mower mentioned above was Earth’s gravitational force, or the weight of the mower. Near the surface of Earth, the gravitational force on an object of mass $m$ has a constant magnitude, $mg$, and constant direction, vertically down. Therefore, the work done by gravity on an object is the dot product of its weight and its displacement. In many cases, it is convenient to express the dot product for gravitational work in terms of the $x$-, $y$-, and $z$-components of the vectors. A typical coordinate system has the $x$-axis horizontal and the $y$-axis vertically up. Then the gravitational force is $-mg\hat{\mathbf{j}}$, so the work done by gravity, over any path from $A$ to $B$, is

{{< equationbox >}}
$$\begin{aligned} W_{\text{grav},AB} &= -mg\hat{\mathbf{j}} \cdot (\vec{\mathbf{r}}_B - \vec{\mathbf{r}}_A) \\ &= -mg(y_B - y_A) \end{aligned}$$
{{< /equationbox >}}

The work done by a constant force of gravity on an object depends only on the object’s weight and the difference in height through which the object is displaced. Gravity does negative work on an object that moves upward ($y_B > y_A$), or, in other words, you must do positive work against gravity to lift an object upward. Alternately, gravity does positive work on an object that moves downward ($y_B < y_A$), or you do negative work against gravity to “lift” an object downward, controlling its descent so it doesn’t drop to the ground. (“Lift” is used as opposed to “drop”.)

**Example.** *Shelving a Book.* You lift an oversized library book, weighing 20 N, 1 m vertically down from a shelf, and carry it 3 m horizontally to a table (shown in the figure below). (a) How much work does gravity do on the book? (b) When you’re finished, you move the book in a straight line back to its original place on the shelf. What was the total work done against gravity, moving the book away from its original position on the shelf and back again?

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_Shelf" kind="diagram" alt="A bookcase stands at the left, and a person sits reading at a table at the right. Point A is on a high shelf, and point B is at the book on the table. A purple line labeled path (a) runs from A straight down, beside a height marked 1 m. Two blue lines are labeled path (b): one runs horizontally to the right from the foot of the purple line to B, above a distance marked 3 m, and the other runs from B straight back, up and to the left, to A. An arrowhead on each line shows the direction of motion." >}}
Side view of the paths for moving a book to and from a shelf.
{{< /mediafigure >}}

*Source note:* the drawing labels the horizontal carry to the table “Path (b),” like the straight line back to the shelf. In the example, that carry belongs to part (a).

**Strategy.** We have just seen that the work done by a constant force of gravity depends only on the weight of the object moved and the difference in height for the path taken, $W_{AB} = -mg(y_B - y_A)$. We can evaluate the difference in height to answer (a) and (b).

**Solution.** (a) Since the book starts on the shelf and is lifted down $y_B - y_A$ = −1 m, we have

$$W = -(20\ \text{N})(-1\ \text{m}) = 20\ \text{J}$$

(b) There is zero difference in height for any path that begins and ends at the same place on the shelf, so $W = 0$.

**Significance.** Gravity does positive work (20 J) when the book moves down from the shelf. The gravitational force between two objects is an attractive force, which does positive work when the objects get closer together. Gravity does zero work (0 J) when the book moves horizontally from the shelf to the table and negative work (−20 J) when the book moves from the table back to the shelf. The total work done by gravity is zero ${[20\ \text{J} + 0\ \text{J} + (-20\ \text{J}) = 0]}$. Unlike friction or other dissipative forces, described in the example of the couch above, the total work done against gravity, over any closed path, is zero. Positive work is done against gravity on the upward parts of a closed path, but an equal amount of negative work is done against gravity on the downward parts. In other words, work done *against* gravity, lifting an object *up*, is “given back” when the object comes back down. Forces like gravity (those that do zero work over any closed path) are classified as conservative forces and play an important role in physics.

{{< multiplechoice
  question="Can Earth’s gravity ever be a constant force for all paths?"
  answer="no"
  hint="A force is constant only when its magnitude and its direction both stay the same. Test each of them for Earth’s gravity."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Can Earth’s gravity ever be a constant force for all paths? Give the reason for your answer." hint="A force is constant only when its magnitude and its direction both stay the same. Test each of them for Earth’s gravity." >}}
No, it’s only approximately constant near Earth’s surface.
===CHECKS===
it’s only approximately constant near Earth’s surface
{{< /selfcheck >}}

## Work Done by Forces that Vary

In general, forces may vary in magnitude and direction at points in space, and paths between two points may be curved. The infinitesimal work done by a variable force can be expressed in terms of the components of the force and the displacement along the path,

$$dW = F_x\,dx + F_y\,dy + F_z\,dz$$

Here, the components of the force are functions of position along the path, and the displacements depend on the equations of the path. (Although we chose to illustrate $dW$ in Cartesian coordinates, other coordinates are better suited to some situations.) The definition in the box titled “Work Done by a Force” defines the total work as a line integral, or the limit of a sum of infinitesimal amounts of work. The physical concept of work is straightforward: you calculate the work for tiny displacements and add them up. Sometimes the mathematics can seem complicated, but the following example demonstrates how cleanly they can operate.

**Example.** *Work Done by a Variable Force over a Curved Path.* An object moves along a parabolic path $y = (0.5\ \text{m}^{-1})x^2$ from the origin $A = (0, 0)$ to the point $B = (2\ \text{m}, 2\ \text{m})$ under the action of a force $\vec{\mathbf{F}} = (5\ \text{N/m})y\hat{\mathbf{i}} + (10\ \text{N/m})x\hat{\mathbf{j}}$ (shown in the figure below). Calculate the work done.

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_VarForce" kind="diagram" alt="A graph with x in meters on the horizontal axis and y in meters on the vertical axis. A curve labeled y(x) starts at the origin, labeled (0, 0), and rises to the right, getting steeper, through a dot labeled (2, 2). From another dot on the curve, between these two points, a red arrow labeled vector F(x, y) points to the right and up, less steeply than the curve." >}}
The parabolic path of a particle acted on by a given force.
{{< /mediafigure >}}

*Source note:* the arrow in the figure is not drawn to the force of this example. At every point of the path between $A$ and $B$, that force points up more steeply than the path does.

**Strategy.** The components of the force are given functions of $x$ and $y$. We can use the equation of the path to express $y$ and $dy$ in terms of $x$ and $dx$; namely,

$$\begin{aligned} y &= (0.5\ \text{m}^{-1})x^2 \quad \text{and} \\ dy &= 2(0.5\ \text{m}^{-1})x\,dx \end{aligned}$$

Then, the integral for the work is just a definite integral of a function of $x$.

**Solution.** The infinitesimal element of work is

$$\begin{aligned} dW &= F_x\,dx + F_y\,dy \\ &= (5\ \text{N/m})y\,dx + (10\ \text{N/m})x\,dy \\ &= (5\ \text{N/m})(0.5\ \text{m}^{-1})x^2\,dx \\ &\quad + (10\ \text{N/m})2(0.5\ \text{m}^{-1})x^2\,dx \\ &= (12.5\ \text{N/m}^2)x^2\,dx \end{aligned}$$

The integral of $x^2$ is $x^3/3$, so

$$\begin{aligned} W &= \int_0^{2\ \text{m}} (12.5\ \text{N/m}^2)x^2\,dx \\[6pt] &= (12.5\ \text{N/m}^2)\left.\frac{x^3}{3}\right|_0^{2\ \text{m}} \\[6pt] &= (12.5\ \text{N/m}^2)\left(\frac{8\ \text{m}^3}{3}\right) \\[6pt] &= 33.3\ \text{J} \end{aligned}$$

**Significance.** This integral was not hard to do. You can follow the same steps, as in this example, to calculate line integrals representing work for more complicated forces and paths. In this example, everything was given in terms of $x$- and $y$-components, which are easiest to use in evaluating the work in this case. In other situations, magnitudes and angles might be easier.

{{< fillin
  question="Find the work done by the same force in the example above over a cubic path, $y = (0.25\ \text{m}^{-2})x^3$, between the same points $A = (0, 0)$ and $B$ = (2 m, 2 m). (The force in the example above is $\vec{\mathbf{F}} = (5\ \text{N/m})y\hat{\mathbf{i}} + (10\ \text{N/m})x\hat{\mathbf{j}}$.) Enter the work in joules."
  answer="35"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$35\ \text{J}$"
  hint="Use the equation of the path to express $y$ and $dy$ in terms of $x$ and $dx$, as the example does for its own path."
>}}

One very important and widely applicable variable force is the force exerted by a perfectly elastic spring, which satisfies Hooke’s law $\vec{\mathbf{F}} = -k\Delta\vec{\mathbf{x}}$, where $k$ is the spring constant, and $\Delta\vec{\mathbf{x}} = \vec{\mathbf{x}} - \vec{\mathbf{x}}_\text{eq}$ is the displacement from the spring’s unstretched (equilibrium) position (as discussed in the chapter on Newton’s laws of motion, [Section 5.6 Common Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces/)). Note that the unstretched position is only the same as the equilibrium position if no other forces are acting (or, if they are, they cancel one another). Forces between molecules, or in any system undergoing small displacements from a stable equilibrium, behave approximately like a spring force.

To calculate the work done by a spring force, we can choose the $x$-axis along the length of the spring, in the direction of increasing length, as in the figure of the spring below, with the origin at the equilibrium position $x_\text{eq} = 0$. (Then positive $x$ corresponds to a stretch and negative $x$ to a compression.) With this choice of coordinates, the spring force has only an $x$-component, $F_x = -kx$, and the work done when $x$ changes from $x_A$ to $x_B$ is

{{< equationbox >}}
$$\begin{aligned} W_{\text{spring},AB} &= \int_A^B F_x\,dx \\[6pt] &= -k\int_A^B x\,dx \\[6pt] &= -k\left.\frac{x^2}{2}\right|_A^B \\[6pt] &= -\frac{1}{2}k(x_B^2 - x_A^2) \end{aligned}$$
{{< /equationbox >}}

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_Spring" kind="diagram" alt="Three drawings, one above the other, of a horizontal spring fixed to a wall at its left end. (a) The spring’s right end is at x = 0, and a dashed vertical line runs down from there through the other two drawings. (b) The spring is longer: an arrow labeled Δ vector x points right from the line, and an arrow labeled vector F = −kΔ vector x points left from the spring’s end. (c) The spring is shorter: the arrow labeled Δ vector x points left from the line, and the arrow labeled vector F = −kΔ vector x points right from the spring’s end." longdesc="Three drawings of the same horizontal spring stand one above the other. In each, the left end of the spring is fixed to a wall and a dot marks its right end. (a) The dot is at the start of an axis that points right and is labeled x; under the dot is printed x = 0. A dashed vertical line runs down from there through the other two drawings. (b) The spring is stretched, and its dot is to the right of the dashed line. Above the spring, a blue arrow labeled Δ vector x points right, from the dashed line to a place directly above the dot. A red arrow starts at the dot and points left, back past the dashed line. Its label is vector F = −kΔ vector x. (c) The spring is compressed, its coils close together, and its dot is to the left of the dashed line. Above the spring, a blue arrow labeled Δ vector x points left, from the dashed line to a place directly above the dot. A red arrow starts at the dot and points right, past the dashed line. Its label is again vector F = −kΔ vector x." >}}
(a) The spring exerts no force at its equilibrium position. The spring exerts a force in the opposite direction to (b) an extension or stretch, and (c) a compression.
{{< /mediafigure >}}

Notice that $W_{AB}$ depends only on the starting and ending points, $A$ and $B$, and is independent of the actual path between them, as long as it starts at $A$ and ends at $B$. That is, the actual path could involve going back and forth before ending.

Another interesting thing to notice about the equation for the work done by a spring force is that, for this one-dimensional case, you can readily see the correspondence between the work done by a force and the area under the curve of the force versus its displacement. Recall that, in general, a one-dimensional integral is the limit of the sum of infinitesimals, $f(x)\,dx$, representing the area of strips, as shown in the first figure below. In the equation for the work done by a spring force, since $F = -kx$ is a straight line with slope $-k$, when plotted versus $x$, the “area” under the line is just an algebraic combination of triangular “areas,” where “areas” above the $x$-axis are positive and those below are negative, as shown in the second figure below. The magnitude of one of these “areas” is just one-half the triangle’s base, along the $x$-axis, times the triangle’s height, along the force axis. (There are quotation marks around “area” because this base-height product has the units of work, rather than square meters.)

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_Sum-Area" kind="diagram" alt="A graph of a curve above a horizontal axis, on which x₁ and x₂ are marked. The region under the curve from x₁ to x₂ is shaded light red and labeled Sum of strip areas. Inside it, a narrow vertical strip, shaded darker, reaches from the axis up to the curve. The strip is labeled Strip area, two small arrows mark its width as dx, and a dashed horizontal line marks the height of its top as f(x) on the vertical axis." >}}
A curve of $f(x)$ versus $x$ showing the area of an infinitesimal strip, $f(x)\,dx$, and the sum of such areas, which is the integral of $f(x)$ from $x_1$ to $x_2$.
{{< /mediafigure >}}

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_FsprArea" kind="diagram" alt="A graph of a straight line labeled f(x) = −kx that slopes down to the right through the origin. To the left of the origin, a triangle between the line and the x-axis, from −x sub A to the origin, is shaded light red and labeled Positive area. To the right, below the x-axis, two regions are labeled Negative areas: a light blue triangle from the origin to x sub A, and a darker blue region with four sides from x sub A to x sub B." >}}
Curve of the spring force $f(x) = -kx$ versus $x$, showing areas under the line, between $x_A$ and $x_B$, for both positive and negative values of $x_A$. When $x_A$ is negative, the total area under the curve for the integral in the equation for the work done by a spring force is the sum of positive and negative triangular areas. When $x_A$ is positive, the total area under the curve is the difference between two negative triangles.
{{< /mediafigure >}}

**Example.** *Work Done by a Spring Force.* A perfectly elastic spring requires 0.54 J of work to stretch 6 cm from its equilibrium position, as in part (b) of the figure of the spring above. (a) What is its spring constant $k$? (b) How much work is required to stretch it an additional 6 cm?

**Strategy.** Work “required” means work done against the spring force, which is the negative of the work in the equation for the work done by a spring force, that is

$$W = \frac{1}{2}k(x_B^2 - x_A^2)$$

For part (a), $x_A = 0$ and $x_B$ = 6 cm; for part (b), $x_A$ = 6 cm and $x_B$ = 12 cm. In part (a), the work is given and you can solve for the spring constant; in part (b), you can use the value of $k$, from part (a), to solve for the work.

**Solution.** (a) $W = 0.54\ \text{J} = {\frac{1}{2}k[(6\ \text{cm})^2 - 0]}$, so $k$ = 3 N/cm.

(b)

$$\begin{aligned} W &= \frac{1}{2}(3\ \text{N/cm})[(12\ \text{cm})^2 - (6\ \text{cm})^2] \\[6pt] &= 1.62\ \text{J} \end{aligned}$$

**Significance.** Since the work done by a spring force is independent of the path, you only needed to calculate the difference in the quantity $\frac{1}{2}kx^2$ at the end points. Notice that the work required to stretch the spring from 0 to 12 cm is four times that required to stretch it from 0 to 6 cm, because that work depends on the square of the amount of stretch from equilibrium, $\frac{1}{2}kx^2$. In this circumstance, the work to stretch the spring from 0 to 12 cm is also equal to the work for a composite path from 0 to 6 cm followed by an additional stretch from 6 cm to 12 cm. Therefore,

$$\begin{aligned} &4W(0\ \text{cm to}\ 6\ \text{cm}) \\ &\quad = W(0\ \text{cm to}\ 6\ \text{cm}) \\ &\qquad + W(6\ \text{cm to}\ 12\ \text{cm}) \end{aligned}$$

or $W(6\ \text{cm to}\ 12\ \text{cm}) = 3W(0\ \text{cm to}\ 6\ \text{cm})$, as we found above.

{{< multiplechoice
  question="The spring in the example above is compressed 6 cm from its equilibrium length. Does the spring force do positive or negative work?"
  answer="negative"
  hint="Compare the direction of the spring force with the direction in which the end of the spring moves."
>}}
positive
negative
{{< /multiplechoice >}}

{{< selfcheck question="The spring in the example above is compressed 6 cm from its equilibrium length. Does the spring force do positive or negative work? Give the reason for your answer." hint="Compare the direction of the spring force with the direction in which the end of the spring moves." >}}
The spring force is the opposite direction to a compression (as it is for an extension), so the work it does is negative.
===CHECKS===
the spring force is the opposite direction to a compression
the work it does is negative
{{< /selfcheck >}}

{{< fillin
  question="The spring in the example above is compressed 6 cm from its equilibrium length. What is the magnitude of the work done by the spring force? (The spring constant found in the example above is 3 N/cm.) Enter the magnitude of the work in joules."
  answer="0.54"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.54\ \text{J}$"
  hint="Use the equation for the work done by a spring force, and check the unit of each factor."
>}}

{{< followup >}}
{{< selfcheck question="The spring in the example above is compressed 6 cm from its equilibrium length. What is the magnitude of the work done by the spring force? Give the reason for your answer." hint="Use the equation for the work done by a spring force, and check the unit of each factor." >}}
The work done depends on the square of the displacement, which is the same for $x$ = ±6 cm, so the magnitude is 0.54 J.
===CHECKS===
the work done depends on the square of the displacement, which is the same for x = ±6 cm
the magnitude is 0.54 J
{{< /selfcheck >}}
{{< /followup >}}

## Summary

- The infinitesimal increment of work done by a force, acting over an infinitesimal displacement, is the dot product of the force and the displacement.
- The work done by a force, acting over a finite path, is the integral of the infinitesimal increments of work done along the path.
- The work done *against* a force is the negative of the work done *by* the force.
- The work done by a normal or frictional contact force must be determined in each particular case.
- The work done by the force of gravity, on an object near the surface of Earth, depends only on the weight of the object and the difference in height through which it moved.
- The work done by a spring force, acting from an initial position to a final position, depends only on the spring constant and the squares of those positions.

*Source note:* in the last point, the positions are measured from the equilibrium position of the spring.

## Key terms

- **work** — done when a force acts on something that undergoes a displacement from one position to another.

## Practice

### Represent the work done by any force

{{< selfcheck question="Give an example of something we think of as work in everyday circumstances that is not work in the scientific sense. Is energy transferred or changed in form in your example? If so, explain how this is accomplished without doing work." hint="Recall what the definition of work needs besides a force, and think of a tiring activity that lacks it." >}}
A good answer names an activity that feels like work, says why no work is done in the scientific sense, says whether energy is transferred or changed in form, and explains how this is accomplished without doing work. Sample answer: When you push on the wall, this “feels” like work; however, there is no displacement so there is no physical work. Energy is consumed, but no energy is transferred. The energy consumed is chemical energy, which is changed to thermal energy inside your muscles, so no force has to do work on the wall.

*Source note:* the source’s answer ends at “no energy is transferred”; the sentence on how energy changes in form is added here, since the question asks for it.
===CHECKS===
names an activity that feels like work
says why no work is done in the scientific sense
says whether energy is transferred or changed in form
explains how this is accomplished without doing work
{{< /selfcheck >}}

{{< selfcheck question="Describe a situation in which a force is exerted for a long time but does no work. Explain." hint="Recall what the definition of work needs besides a force." >}}
A good answer describes a force that is exerted for a long time and explains why it does no work. Sample answer: If you continue to push on a wall without breaking through the wall, you continue to exert a force with no displacement, so no work is done.
===CHECKS===
describes a force that is exerted for a long time
explains why it does no work
{{< /selfcheck >}}

{{< fillin
  question="Suppose you throw a ball upward and catch it when it returns at the same height. How much work does the gravitational force do on the ball over its entire trip? Enter the work in joules."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J}$"
  hint="Use the equation for the work done by gravity over any path between two points."
>}}

{{< followup >}}
{{< selfcheck question="Suppose you throw a ball upward and catch it when it returns at the same height. How much work does the gravitational force do on the ball over its entire trip? Give the reason for your answer." hint="Use the equation for the work done by gravity over any path between two points." >}}
The total displacement of the ball is zero, so no work is done.
===CHECKS===
the total displacement of the ball is zero
no work is done
{{< /selfcheck >}}
{{< /followup >}}

{{< selfcheck question="As a young man, Tarzan climbed up a vine to reach his tree house. As he got older, he decided to build and use a staircase instead. Since the work of the gravitational force $mg$ is path independent, what did the King of the Apes gain in using stairs?" hint="Ask what differs between the two climbs, since the work of the gravitational force does not." >}}
Both require the same gravitational work, but the stairs allow Tarzan to take this work over a longer time interval and hence gradually exert his energy, rather than dramatically by climbing a vine.
===CHECKS===
both require the same gravitational work
the stairs allow Tarzan to take this work over a longer time interval and hence gradually exert his energy
{{< /selfcheck >}}

### Evaluate the work done for various forces

#### Constant forces

{{< fillin
  question="How much work does a supermarket checkout attendant do on a can of soup he pushes 0.600 m horizontally with a force of 5.00 N? Enter the work in joules."
  answer="3.00"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.00\ \text{J}$"
  hint="Use the equation for the work done by a constant force."
>}}

{{< fillin
  question="Calculate the work done on a 1500-kg elevator car by its cable to lift it 40.0 m at constant speed, assuming friction averages 100 N. Use $g$ = 9.80 m/s². Enter the work done by the cable in kilojoules."
  answer="592"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$592\ \text{kJ}$"
  hint="Draw the free-body diagram of the elevator car, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A 1500-kg elevator car is lifted 40.0 m by its cable at constant speed, assuming friction averages 100 N. What is the work done on the elevator car by the gravitational force in this process? Use $g$ = 9.80 m/s². Enter the work in kilojoules."
  answer="-588"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-588\ \text{kJ}$"
  hint="Draw the free-body diagram of the elevator car, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A 1500-kg elevator car is lifted 40.0 m by its cable at constant speed, assuming friction averages 100 N. What is the total work done on the elevator car? Enter the total work in joules."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J}$"
  hint="Draw the free-body diagram of the elevator car, and use the equation for the work done by a constant force."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_PushCrate_img" kind="diagram" alt="A man stands on level ground at the foot of a ramp that rises to the right. The man leans forward with arms stretched out and pushes a wooden crate that rests on the ramp. A red arrow labeled vector F starts at the man’s hands, at the upper left corner of the crate, and points up and to the right, parallel to the ramp." >}}
{{< /mediafigure >}}

{{< fillin
  question="An 85.0-kg man pushes a crate 4.00 m up along a ramp that makes an angle of $20.0^\circ$ with the horizontal (see the figure above). He exerts a force of 500 N on the crate parallel to the ramp and moves at a constant speed. Find the total work done on the crate and the man. (The work asked for is the work the man does, on the crate and in raising his own body.) Use $g$ = 9.80 m/s². Enter the work in kilojoules."
  answer="3.14"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.14\ \text{kJ}$"
  hint="Use the equation for the work done by a constant force for the crate, and what the section says about work done against gravity for the man’s own body."
>}}

*Source note:* the stem of the item above leaves out one word that the source prints by mistake. The sentence in parentheses is added. The source’s words, “the total work done on the crate and the man,” do not say which work its answer counts.

{{< fillin
  question="A shopper pushes a grocery cart 20.0 m at constant speed on level ground, against a 35.0 N frictional force. He pushes in a direction $25.0^\circ$ below the horizontal. What is the work done on the cart by friction? Enter the work in joules."
  answer="-700"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-700\ \text{J}$"
  hint="Draw the free-body diagram of the cart, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A shopper pushes a grocery cart 20.0 m at constant speed on level ground, against a 35.0 N frictional force. He pushes in a direction $25.0^\circ$ below the horizontal. What is the work done on the cart by the gravitational force? Enter the work in joules."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J}$"
  hint="Draw the free-body diagram of the cart, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A shopper pushes a grocery cart 20.0 m at constant speed on level ground, against a 35.0 N frictional force. He pushes in a direction $25.0^\circ$ below the horizontal. What is the work done on the cart by the shopper? Enter the work in joules."
  answer="700"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$700\ \text{J}$"
  hint="Draw the free-body diagram of the cart, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A shopper pushes a grocery cart 20.0 m at constant speed on level ground, against a 35.0 N frictional force. He pushes in a direction $25.0^\circ$ below the horizontal. Find the force the shopper exerts, using energy considerations. Enter the magnitude of the force in newtons."
  answer="38.6"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$38.6\ \text{N}$"
  hint="Draw the free-body diagram of the cart, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A shopper pushes a grocery cart 20.0 m at constant speed on level ground, against a 35.0 N frictional force. He pushes in a direction $25.0^\circ$ below the horizontal. What is the total work done on the cart? Enter the total work in joules."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J}$"
  hint="Draw the free-body diagram of the cart, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A constant 20-N force pushes a small ball in the direction of the force over a distance of 5.0 m. What is the work done by the force? Enter the work in joules."
  answer="100"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$100\ \text{J}$"
  hint="Use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A 5.0-kg box rests on a horizontal surface. The coefficient of kinetic friction between the box and surface is $\mu_\text{k}$ = 0.50. A horizontal force pulls the box at constant velocity for 10 cm. Find the work done by the applied horizontal force. Use $g$ = 9.80 m/s². Enter the work in joules."
  answer="2.5"
  accept="2.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.5\ \text{J}$"
  hint="Draw the free-body diagram of the box, and use the equations for the magnitude of kinetic friction and for the work done by a constant force."
>}}

{{< fillin
  question="A 5.0-kg box rests on a horizontal surface. The coefficient of kinetic friction between the box and surface is $\mu_\text{k}$ = 0.50. A horizontal force pulls the box at constant velocity for 10 cm. Find the work done by the frictional force. Use $g$ = 9.80 m/s². Enter the work in joules."
  answer="-2.5"
  accept="-2.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-2.5\ \text{J}$"
  hint="Draw the free-body diagram of the box, and use the equations for the magnitude of kinetic friction and for the work done by a constant force."
>}}

{{< fillin
  question="A 5.0-kg box rests on a horizontal surface. The coefficient of kinetic friction between the box and surface is $\mu_\text{k}$ = 0.50. A horizontal force pulls the box at constant velocity for 10 cm. Find the work done by the net force. Enter the work in joules."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J}$"
  hint="Draw the free-body diagram of the box, and use the equations for the magnitude of kinetic friction and for the work done by a constant force."
>}}

{{< fillin
  question="A sled plus passenger with total mass 50 kg is pushed 20 m across the snow ($\mu_\text{k}$ = 0.20) at constant velocity by a force directed $30^\circ$ below the horizontal. Calculate the work of the applied force. Use $g$ = 9.80 m/s². Enter the work in kilojoules."
  answer="2.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.2\ \text{kJ}$"
  hint="Draw the free-body diagram of the sled, apply Newton’s laws along each axis, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A sled plus passenger with total mass 50 kg is pushed 20 m across the snow ($\mu_\text{k}$ = 0.20) at constant velocity by a force directed $30^\circ$ below the horizontal. Calculate the work of friction. Use $g$ = 9.80 m/s². Enter the work in kilojoules."
  answer="-2.2"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-2.2\ \text{kJ}$"
  hint="Draw the free-body diagram of the sled, apply Newton’s laws along each axis, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="A sled plus passenger with total mass 50 kg is pushed 20 m across the snow ($\mu_\text{k}$ = 0.20) at constant velocity by a force directed $30^\circ$ below the horizontal. Calculate the total work. Enter the total work in joules."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{J}$"
  hint="Draw the free-body diagram of the sled, apply Newton’s laws along each axis, and use the equation for the work done by a constant force."
>}}

{{< fillin
  question="How much work is done against the gravitational force on a 5.0-kg briefcase when it is carried from the ground floor to the roof of the Empire State Building, a vertical climb of 380 m? Use $g$ = 9.80 m/s². Enter the work in kilojoules."
  answer="19"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$19\ \text{kJ}$"
  hint="Use the equation for the work done by gravity, and what the section says about work done against a force."
>}}

#### Forces that vary

{{< mediafigure src="physics-1/CNX_UPhysics_07_01_P17_img" kind="diagram" alt="At the left, a photograph: a person hangs upside down at the end of a long, thin cord just above a turquoise river, with a bridge at the top and a wooded bank behind. At the right, a drawing: a vertical line runs down from a dot on a bracket to the feet of a person who hangs upside down. Beside the whole length of the line, from the dot to the feet, runs a double-headed arrow labeled l − l₀." >}}
(credit: modification of work by Graeme Churchard)
{{< /mediafigure >}}

*Source note:* the arrow labeled $l - l_0$ in the drawing spans the whole cord. The whole length of the cord is $l$; the stretch $l - l_0$ is only the part of it beyond the unstretched length $l_0$.

{{< fillin
  question="A bungee cord is essentially a very long rubber band that can stretch up to four times its unstretched length. However, its spring constant varies over its stretch [see Menz, P.G. “The Physics of Bungee Jumping.” *The Physics Teacher* (November 1993) 31: 483–487]. Take the length of the cord to be along the $x$-direction and define the stretch $x$ as the length of the cord $l$ minus its un-stretched length $l_0$; that is, $x = l - l_0$ (see the figure above). Suppose a particular bungee cord has a spring constant, for $0 \le x \le 4.88$ m, of $k_1$ = 204 N/m and for $x$ $\ge$ 4.88 m, of $k_2$ = 111 N/m. (Recall that the spring constant is the slope of the force $F(x)$ versus its stretch $x$.) What is the tension in the cord when the stretch is 16.7 m (the maximum desired for a given jump)? Enter the tension in kilonewtons."
  answer="2.31"
  accept="2.32"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.31\ \text{kN}$"
  hint="Sketch the graph of the force versus the stretch. The spring constant is its slope in each range of the stretch, and the work is the area under it."
>}}

*Source note:* the answer graded here is not the one the source prints for the tension; the source’s value does not follow from the stem’s data.

{{< fillin
  question="A bungee cord is essentially a very long rubber band that can stretch up to four times its unstretched length. However, its spring constant varies over its stretch [see Menz, P.G. “The Physics of Bungee Jumping.” *The Physics Teacher* (November 1993) 31: 483–487]. Take the length of the cord to be along the $x$-direction and define the stretch $x$ as the length of the cord $l$ minus its un-stretched length $l_0$; that is, $x = l - l_0$ (see the figure above). Suppose a particular bungee cord has a spring constant, for $0 \le x \le 4.88$ m, of $k_1$ = 204 N/m and for $x$ $\ge$ 4.88 m, of $k_2$ = 111 N/m. (Recall that the spring constant is the slope of the force $F(x)$ versus its stretch $x$.) How much work must be done against the elastic force of the bungee cord to stretch it 16.7 m? Enter the work in kilojoules."
  answer="22.0"
  accept="21.9"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$22.0\ \text{kJ}$"
  hint="Sketch the graph of the force versus the stretch. The spring constant is its slope in each range of the stretch, and the work is the area under it."
>}}

{{< fillin
  question="Engineers desire to model the magnitude of the elastic force of a bungee cord using the equation $F(x) = a\left[\frac{x + 9\ \text{m}}{9\ \text{m}} - \left(\frac{9\ \text{m}}{x + 9\ \text{m}}\right)^2\right]$, where $x$ is the stretch of the cord along its length and $a$ is a constant. If it takes 22.0 kJ of work to stretch the cord by 16.7 m, determine the value of the constant $a$. Enter the constant $a$ in newtons."
  answer="835"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$835\ \text{N}$"
  hint="Write the work as the integral of the force over the stretch, with the constant in front."
>}}

{{< fillin
  question="A particle moves along a curved path $y(x) = {(10\ \text{m})\{1 + \cos[(0.1\ \text{m}^{-1})x]\}}$, from $x = 0$ to $x$ = $10\pi$ m, subject to a tangential force of variable magnitude $F(x) = {(10\ \text{N})\sin[(0.1\ \text{m}^{-1})x]}$. How much work does the force do? (*Hint:* Consult a [table of integrals](/physical-sciences/physics-1/appendices/e-mathematical-formulas/) or use a numerical integration program.) Enter the work in joules."
  answer="260"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$260\ \text{J}$"
  hint="The force is tangent to the path, so write the length of a small piece of the path in terms of $dx$, using the equation of the path, before you integrate."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 7.1: Work](https://openstax.org/books/university-physics-volume-1/pages/7-1-work) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols and axis letters set as math in running text; the subscripts of the kinetic friction and of its coefficient set upright, and in lower case where the source prints a capital; its four boxed equations kept in boxes, and its titled box kept as a box with its title; long displays broken into aligned rows, one equation of the last example’s Significance set as a display, and the fraction one-half set as a built-up fraction; numbered references to figures, equations, and examples replaced by descriptions; the references to the chapters on vectors and on Newton’s laws of motion followed by a link to the section meant, the section meant in Chapter 8 named and linked in three places, two of them with a Source note; the sentence on the greatest work that a force does and the caption of the lawn mower corrected, each with a Source note; a Source note added on the historical reasons for the name of the joule, one on the condition that the source gives in parentheses for the work done by friction and on the static friction of the road, and one on the last point of the Summary; the word “is” completed where the couch example’s solution prints “i”; a Source note added on the path labels in the drawing of the bookshelf, one on the arrow in the graph of the parabolic path, and one on the arrow in the drawing of the bungee cord; the five worked examples set as prose, each with its Strategy, Solution, and Significance, and the lettered answers of three of them set as paragraphs; the 10 figures re-encoded as WebP, with alt text written from the artwork and two extended descriptions; the four Check Your Understanding exercises carried as nine items (three multiple-choice items, two fill-ins, and four self-checks) at their source positions, without their label, their printed answers serving as the keys rather than appearing as text, and with the force and the spring constant that two of them take from the worked examples added in parentheses; the last of the four divided into its two questions, each asked by itself; the example of the spring prints the work that the last of these fill-ins asks for, as it does in the source; the 15 end-of-section exercises the source keys (four Conceptual Questions and 11 Problems) carried in the interactive Practice block as 27 items (23 fill-ins and four self-checks), and the 13 exercises without a printed answer omitted; an exercise with several parts divided into one item for each, every stem keeping the givens it needs; a sentence asking for the reason added to five self-checks, two of which appear only when the fill-in before them is answered correctly; an opening sentence and the label “Sample answer” added to the model answers of the first two Conceptual Questions, and a sentence on how energy changes in form added to the first of them, with a note in it; “see below” in the stems replaced by “see the figure above,” and the hyphen in the page range of the article cited in two of them set as an en dash; a stray word dropped from the stem of the exercise on the man and the crate, and a sentence added to it saying which work is asked for, with a Source note on both; the reference to the preceding problem in the exercise on the sled replaced by that problem’s data; the words “table of integrals” linked to Appendix E, the source linking nothing there; a sentence added after each fill-in stem naming what to enter; the magnitude alone asked for the force the shopper exerts, where the source’s answer prints no direction; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s key corrected for the tension in the bungee cord, with a Source note; the stem of the exercise on the model of a bungee cord prints the work that the item before it asks for, which remains as the source asks it; and two sub-headings added in the second group of exercises.</small>
