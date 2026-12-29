---
title: Solving Problems with Newton’s Laws
description: >-
  A step-by-step strategy for problems with Newton’s laws of motion, particle
  equilibrium and particle acceleration, connected blocks and the Atwood
  machine, kinematics, and forces that vary — adapted from OpenStax
  University Physics Volume 1, Section 6.1.
source_section: "6.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Apply problem-solving techniques to solve for quantities in more complex systems of forces
- Use concepts from kinematics to solve problems using Newton’s laws of motion
- Solve more complex equilibrium problems
- Solve more complex acceleration problems
- Apply calculus to more advanced dynamics problems
{{< /callout >}}

Success in problem solving is necessary to understand and apply physical principles. We developed a pattern of analyzing and setting up the solutions to problems involving Newton’s laws in the chapter on Newton’s laws of motion ([Section 5.1 Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/01-forces/) and [Section 5.7 Drawing Free-Body Diagrams](/physical-sciences/physics-1/05-newtons-laws-of-motion/07-drawing-free-body-diagrams/)); in this chapter, we continue to discuss these strategies and apply a step-by-step process.

## Problem-Solving Strategies

We follow here the basics of problem solving presented earlier in this text, but we emphasize specific strategies that are useful in applying Newton’s laws of motion. Once you identify the physical principles involved in the problem and determine that they include Newton’s laws of motion, you can apply these steps to find a solution. These techniques also reinforce concepts that are useful in many other areas of physics. Many problem-solving strategies are stated outright in the worked examples, so the following techniques should reinforce skills you have already begun to develop.

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Applying Newton’s Laws of Motion.*

1. Identify the physical principles involved by listing the givens and the quantities to be calculated.
2. Sketch the situation, using arrows to represent all forces.
3. Determine the system of interest. The result is a free-body diagram that is essential to solving the problem.
4. Apply Newton’s second law to solve the problem. If necessary, apply appropriate kinematic equations from the chapter on motion along a straight line ([Section 3.4 Motion with Constant Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration/)).
5. Check the solution to see whether it is reasonable.
{{< /callout >}}

Let’s apply this problem-solving strategy to the challenge of lifting a grand piano into a second-story apartment. Once we have determined that Newton’s laws of motion are involved (if the problem involves forces), it is particularly important to draw a careful sketch of the situation. Such a sketch is shown in part (a) of the figure below. Then, as in part (b), we can represent all forces with arrows. Whenever sufficient information exists, it is best to label these arrows carefully and make the length and direction of each correspond to the represented force.

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_PianoHoist" kind="diagram" eager="true" alt="Four panels, titled Sketch, Identify forces, Define system of interest, and Add forces. (a) A wrapped piano on a wooden platform hangs in straps from the end of a crane’s arm, partly through a window. (b) The same sketch with three red arrows: vector T up from the top of the straps, and vector F sub T and vector w down. (c) A gray outline around the piano marks the system of interest. Its free-body diagram is a dot with vector T up and vector w down; vector F sub T is drawn apart. (d) Vector T points up and vector w points down, with vector T = −vector w printed below." longdesc="(a) Sketch: a piano wrapped in a gray cloth stands on a wooden platform that hangs by straps from the hook at the end of a crane’s arm. The right part of the piano is inside a window of a pink building. (b) Identify forces: the same sketch has three red arrows on one vertical line. Vector T points up and ends at the hook. Vector F sub T points down and lies over the cloth. Vector w points down from the platform. (c) Define system of interest: the sketch has vectors T and w only, and a gray outline, labeled System of interest, surrounds the piano and cuts across vector T. To the right, vector F sub T points down beside the words: This force is not a force on the system of interest but rather a force exerted by the system on the outside world. It must be omitted from the free-body diagram. Below it, the free-body diagram is a black dot with vector T pointing up and vector w pointing down, equal in length. (d) Add forces: vector T points up, and below it vector w points down, equal in length, with the words: These forces must be equal and opposite since the net external force is zero. Thus vector T = −vector w." >}}
(a) A grand piano is being lifted to a second-story apartment. (b) Arrows are used to represent all forces: $\vec{\mathbf{T}}$ is the tension in the rope above the piano, $\vec{\mathbf{F}}_\text{T}$ is the force that the piano exerts on the rope, and $\vec{\mathbf{w}}$ is the weight of the piano. All other forces, such as the nudge of a breeze, are assumed to be negligible. (c) Suppose we are given the piano’s mass and asked to find the tension in the rope. We then define the system of interest as shown and draw a free-body diagram. Now $\vec{\mathbf{F}}_\text{T}$ is no longer shown, because it is not a force acting on the system of interest; rather, $\vec{\mathbf{F}}_\text{T}$ acts on the outside world. (d) Showing only the arrows, the head-to-tail method of addition is used. It is apparent that if the piano is stationary, $\vec{\mathbf{T}} = -\vec{\mathbf{w}}$.
{{< /mediafigure >}}

As with most problems, we next need to identify what needs to be determined and what is known or can be inferred from the problem as stated, that is, make a list of knowns and unknowns. It is particularly crucial to identify the system of interest, since Newton’s second law involves only external forces. We can then determine which forces are external and which are internal, a necessary step to employ Newton’s second law. (See part (c) of the figure above.) Newton’s third law may be used to identify whether forces are exerted between components of a system (internal) or between the system and something outside (external). As illustrated in the chapter on Newton’s laws of motion ([Section 5.5 Newton’s Third Law](/physical-sciences/physics-1/05-newtons-laws-of-motion/05-newtons-third-law/)), the system of interest depends on the question we need to answer. Only forces are shown in free-body diagrams, not acceleration or velocity. We have drawn several free-body diagrams in previous worked examples. Part (c) of the figure above shows a free-body diagram for the system of interest. Note that no internal forces are shown in a free-body diagram.

Once a free-body diagram is drawn, we apply Newton’s second law. This is done in part (d) of the figure above for a particular situation. In general, once external forces are clearly identified in free-body diagrams, it should be a straightforward task to put them into equation form and solve for the unknown, as done in all previous examples. If the problem is one-dimensional—that is, if all forces are parallel—then the forces can be handled algebraically. If the problem is two-dimensional, then it must be broken down into a pair of one-dimensional problems. We do this by projecting the force vectors onto a set of axes chosen for convenience. As seen in previous examples, the choice of axes can simplify the problem. For example, when an incline is involved, a set of axes with one axis parallel to the incline and one perpendicular to it is most convenient. It is almost always convenient to make one axis parallel to the direction of motion, if this is known. Generally, just write Newton’s second law in components along the different directions. Then, you have the following equations:

$$\sum F_x = ma_x, \quad \sum F_y = ma_y$$

(If, for example, the system is accelerating horizontally, then you can set $a_y = 0$.) We need this information to determine unknown forces acting on a system.

As always, we must check the solution. In some cases, it is easy to tell whether the solution is reasonable. For example, it is reasonable to find that friction causes an object to slide down an incline more slowly than when no friction exists. In practice, intuition develops gradually through problem solving; with experience, it becomes progressively easier to judge whether an answer is reasonable. Another way to check a solution is to check the units. If we are solving for force and end up with units of millimeters per second, then we have made a mistake.

There are many interesting applications of Newton’s laws of motion, a few more of which are presented in this section. These serve also to illustrate some further subtleties of physics and to help build problem-solving skills. We look first at problems involving particle equilibrium, which make use of Newton’s first law, and then consider particle acceleration, which involves Newton’s second law.

## Particle Equilibrium

Recall that a particle in equilibrium is one for which the external forces are balanced. Static equilibrium involves objects at rest, and dynamic equilibrium involves objects in motion without acceleration, but it is important to remember that these conditions are relative. For example, an object may be at rest when viewed from our frame of reference, but the same object would appear to be in motion when viewed by someone moving at a constant velocity. We now make use of the knowledge attained in the chapter on Newton’s laws of motion ([Section 5.6 Common Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces/) and [Section 5.7 Drawing Free-Body Diagrams](/physical-sciences/physics-1/05-newtons-laws-of-motion/07-drawing-free-body-diagrams/)), regarding the different types of forces and the use of free-body diagrams, to solve additional problems in particle equilibrium.

**Example.** *Different Tensions at Different Angles.* Consider the traffic light (mass of 15.0 kg) suspended from two wires as shown in the figure below. Find the tension in each wire, neglecting the masses of the wires.

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_StopLight" kind="diagram" alt="Five panels. (a) A traffic light hangs from two wires tied to the tops of two poles. (b) The wires are marked 30° (left) and 45° (right) above a dashed horizontal line. Two arrows labeled vector T₁ lie along the left wire and two labeled vector T₂ along the right wire, one from the pole and one from the light on each; vector w points down from the light. (c) The light is circled as the system of interest, with vectors T₁, T₂, and w only, beside a free-body diagram of the same three. (d) T₁ and T₂ with their x- and y-components. (e) A free-body diagram of the four components and w." longdesc="(a) Sketch: the left wire is the longer and slopes less than the right one. (b) Just some of the forces are shown here: on the left wire, one arrow labeled vector T₁ points down and to the right from the top of the pole, and another points up and to the left from the light. On the right wire, one arrow labeled vector T₂ points down and to the left from the top of the pole, and another points up and to the right from the light. Vector w points straight down from the light, and an arrow with no label points down from the foot of each pole. (c) Only forces on the system are shown: a gray circle labeled System of interest surrounds the light. Vector T₁ points up and to the left at 30° and vector T₂ up and to the right at 45°, and vector w points straight down. A pair of axes has x to the right and y up. The free-body diagram is a black dot with the same three arrows. (d) Vector T₁ points up and to the left, marked 30° above its component vector T sub 1x, which points left; vector T sub 1y points up. Vector T₂ points up and to the right, marked 45° above its component vector T sub 2x, which points right; vector T sub 2y points up. Vector w points down. (e) Free-body diagram: a black dot has vector T sub 1x to the left, vector T sub 2x to the right and equally long, vector T sub 1y up, vector T sub 2y up above it, and vector w down. Beside it is printed: The net vertical force is zero, so vector T sub 1y + vector T sub 2y = −vector w. The net horizontal force is zero, so vector T sub 1x = −vector T sub 2x." >}}
(a) A traffic light is suspended from two wires. (b) Some of the forces involved. (c) Only forces acting on the system are shown here. The free-body diagram for the traffic light is also shown. (d) The forces projected onto vertical ($y$) and horizontal ($x$) axes. The horizontal components of the tensions must cancel, and the sum of the vertical components of the tensions must equal the weight of the traffic light. (e) The free-body diagram shows the vertical and horizontal forces acting on the traffic light.
{{< /mediafigure >}}

**Strategy.** The system of interest is the traffic light, and its free-body diagram is shown in part (c) of the figure above. The three forces involved are not parallel, and so they must be projected onto a coordinate system. The most convenient coordinate system has one axis vertical and one horizontal, and the vector projections on it are shown in part (d) of the figure. There are two unknowns in this problem ($T_1$ and $T_2$), so two equations are needed to find them. These two equations come from applying Newton’s second law along the vertical and horizontal axes, noting that the net external force is zero along each axis because acceleration is zero.

**Solution.** First consider the horizontal or $x$-axis:

$$F_{\text{net}\,x} = T_{2x} - T_{1x} = 0$$

where $T_{1x}$ and $T_{2x}$ are the magnitudes of the $x$ components of the tension forces.

Thus, as you might expect,

$$|T_{1x}| = |T_{2x}|$$

This gives us the following relationship:

$$T_1\cos 30^\circ = T_2\cos 45^\circ$$

Thus,

$$T_2 = 1.225T_1$$

Note that $T_1$ and $T_2$ are not equal in this case because the angles on either side are not equal. It is reasonable that $T_2$ ends up being greater than $T_1$ because it is exerted more vertically than $T_1$.

Now consider the force components along the vertical or $y$-axis:

$$F_{\text{net}\,y} = T_{1y} + T_{2y} - w = 0$$

This implies

$$T_{1y} + T_{2y} = w$$

Substituting the expressions for the vertical components gives

$$T_1\sin 30^\circ + T_2\sin 45^\circ = w$$

There are two unknowns in this equation, but substituting the expression for $T_2$ in terms of $T_1$ reduces this to one equation with one unknown:

$$\begin{aligned} T_1(0.500) + (1.225T_1)(0.707) &= w \\ &= mg \end{aligned}$$

which yields

$$1.366T_1 = (15.0\ \text{kg})(9.80\ \text{m/s}^2)$$

Solving this last equation gives the magnitude of $T_1$ to be

$$T_1 = 108\ \text{N}$$

Finally, we find the magnitude of $T_2$ by using the relationship between them, $T_2 = 1.225T_1$, found above. Thus we obtain

$$T_2 = 132\ \text{N}$$

**Significance.** Both tensions would be larger if both wires were more horizontal, and they will be equal if and only if the angles on either side are the same (as they were in the earlier example of a tightrope walker in the chapter on Newton’s laws of motion, [Section 5.6 Common Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces/)).

## Particle Acceleration

We have given a variety of examples of particles in equilibrium. We now turn our attention to particle acceleration problems, which are the result of a nonzero net force. Refer again to the steps given at the beginning of this section, and notice how they are applied to the following examples.

**Example.** *Drag Force on a Barge.* Two tugboats push on a barge at different angles (shown in the figure below). The first tugboat exerts a force of $2.7 \times 10^{5}$ N in the $x$-direction, and the second tugboat exerts a force of $3.6 \times 10^{5}$ N in the $y$-direction. The mass of the barge is $5.0 \times 10^{6}$ kg and its acceleration is observed to be $7.5 \times 10^{-2}$ m/s² in the direction shown. What is the drag force of the water on the barge resisting the motion? (*Note:* Drag force is a frictional force exerted by fluids, such as air or water. The drag force opposes the motion of the object. Since the barge is flat bottomed, we can assume that the drag force is in the direction opposite of motion of the barge.) Assume that the motion and acceleration of the barge are in the same direction.

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_Tugboats" kind="diagram" alt="(a) A barge seen from above, with x to the right and y up. One tugboat pushes on its left end, along an arrow to the right labeled F₁ = 2.7 × 10⁵ N. Another pushes on its long side from below, along an arrow up labeled F₂ = 3.6 × 10⁵ N. (b) A dot with vector F₁ to the right, vector F₂ up, and a shorter vector F sub D down and to the left. Beside it, vectors F₁ and F₂, each with a squiggly line, are the legs of a right triangle, and vector F sub app is its long side, at 53.1° to F₁. Along it, vector F sub net points up and to the right, and vector F sub D points back." longdesc="(a) The barge is a long tan hull with a dark load, seen from above on blue water, its rounded end at the right with white foam around it. The tugboat at its left end points right, and the arrow through it, labeled F₁ = 2.7 × 10⁵ N, points right. The tugboat under the middle of the barge points up the page, and the arrow through it, labeled F₂ = 3.6 × 10⁵ N, points up. A pair of axes has x to the right and y up. No arrow shows the acceleration. (b) On the left, a black dot has three red arrows: vector F₁ to the right, vector F₂ straight up and longer, and vector F sub D, the shortest, down and to the left. On the right is a triangle of arrows. Vector F₁ points right along the bottom, vector F₂ points up from its head, and a blue squiggly line runs across each of the two. Vector F sub app runs from the tail of F₁ to the head of F₂, and the angle between it and F₁ is marked 53.1°. Beside vector F sub app and parallel to it are two arrows whose heads meet: vector F sub net points up and to the right, and the shorter vector F sub D points down and to the left. A pair of axes has x to the right and y up." >}}
(a) A view from above of two tugboats pushing on a barge. (b) The free-body diagram for the ship contains only forces acting in the plane of the water. It omits the two vertical forces—the weight of the barge and the buoyant force of the water supporting it cancel and are not shown. Note that $\vec{\mathbf{F}}_\text{app}$ is the total applied force of the tugboats.
{{< /mediafigure >}}

*Source note:* the problem above and the strategy below say that this figure gives the acceleration of the barge. Part (a) shows the two applied forces only; the acceleration is in the direction of their sum, $\vec{\mathbf{F}}_\text{app}$ in part (b).

**Strategy.** The directions and magnitudes of acceleration and the applied forces are given in part (a) of the figure above. We define the total force of the tugboats on the barge as $\vec{\mathbf{F}}_\text{app}$ so that

$$\vec{\mathbf{F}}_\text{app} = \vec{\mathbf{F}}_1 + \vec{\mathbf{F}}_2$$

The drag of the water $\vec{\mathbf{F}}_\text{D}$ is in the direction opposite to the direction of motion of the boat; this force thus works against $\vec{\mathbf{F}}_\text{app}$, as shown in the free-body diagram in part (b) of the figure. The system of interest here is the barge, since the forces on it are given as well as its acceleration. Because the applied forces are perpendicular, the $x$- and $y$-axes are in the same direction as $\vec{\mathbf{F}}_1$ and $\vec{\mathbf{F}}_2$. The problem quickly becomes a one-dimensional problem along the direction of $\vec{\mathbf{F}}_\text{app}$, since friction is in the direction opposite to $\vec{\mathbf{F}}_\text{app}$. Our strategy is to find the magnitude and direction of the net applied force $\vec{\mathbf{F}}_\text{app}$ and then apply Newton’s second law to solve for the drag force $\vec{\mathbf{F}}_\text{D}$.

**Solution.** Since $F_x$ and $F_y$ are perpendicular, we can find the magnitude and direction of $\vec{\mathbf{F}}_\text{app}$ directly. First, the resultant magnitude is given by the Pythagorean theorem:

$$\begin{aligned} F_\text{app} &= \sqrt{F_1^2 + F_2^2} \\ &= \sqrt{\begin{aligned} &(2.7 \times 10^{5}\ \text{N})^2 \\ &\quad + (3.6 \times 10^{5}\ \text{N})^2 \end{aligned}} \\ &= 4.5 \times 10^{5}\ \text{N} \end{aligned}$$

The angle is given by

$$\begin{aligned} \theta &= \tan^{-1}\left(\frac{F_2}{F_1}\right) \\[6pt] &= \tan^{-1}\left(\frac{3.6 \times 10^{5}\ \text{N}}{2.7 \times 10^{5}\ \text{N}}\right) \\[6pt] &= 53.1^\circ \end{aligned}$$

From Newton’s second law, we know this is the same direction as the acceleration. We also know that $\vec{\mathbf{F}}_\text{D}$ is in the opposite direction of $\vec{\mathbf{F}}_\text{app}$, since it acts to slow down the acceleration. Therefore, the net external force is in the same direction as $\vec{\mathbf{F}}_\text{app}$, but its magnitude is slightly less than $\vec{\mathbf{F}}_\text{app}$. The problem is now one-dimensional. From the free-body diagram, we can see that

$$F_\text{net} = F_\text{app} - F_\text{D}$$

However, Newton’s second law states that

$$F_\text{net} = ma$$

Thus,

$$F_\text{app} - F_\text{D} = ma$$

This can be solved for the magnitude of the drag force of the water $F_\text{D}$ in terms of known quantities:

$$F_\text{D} = F_\text{app} - ma$$

Substituting known values gives

$$\begin{aligned} F_\text{D} &= (4.5 \times 10^{5}\ \text{N}) \\ &\quad - (5.0 \times 10^{6}\ \text{kg})(7.5 \times 10^{-2}\ \text{m/s}^2) \\ &= 7.5 \times 10^{4}\ \text{N} \end{aligned}$$

The direction of $\vec{\mathbf{F}}_\text{D}$ has already been determined to be in the direction opposite to $\vec{\mathbf{F}}_\text{app}$, or at an angle of 53° south of west.

**Significance.** The numbers used in this example are reasonable for a moderately large barge. It is certainly difficult to obtain larger accelerations with tugboats, and small speeds are desirable to avoid running the barge into the docks. Drag is relatively small for a well-designed hull at low speeds, consistent with the answer to this example, where $F_\text{D}$ is less than 1/600th of the weight of the ship.

*Source note:* where the solution above gives the direction of the total applied force, the source names Newton’s first law. The barge accelerates, so the law that applies is the second.

In the chapter on Newton’s laws of motion ([Section 5.6 Common Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces/)), we discussed the normal force, which is a contact force that acts normal to the surface so that an object does not have an acceleration perpendicular to the surface. The bathroom scale is an excellent example of a normal force acting on a body. It provides a quantitative reading of how much it must push upward to support the weight of an object. But can you predict what you would see on the dial of a bathroom scale if you stood on it during an elevator ride? Will you see a value greater than your weight when the elevator starts up? What about when the elevator moves upward at a constant speed? Take a guess before reading the next example.

**Example.** *What Does the Bathroom Scale Read in an Elevator?* The figure below shows a 75.0-kg man (weight of about 165 lb.) standing on a bathroom scale in an elevator. Calculate the scale reading: (a) if the elevator accelerates upward at a rate of 1.20 m/s², and (b) if the elevator moves upward at a constant speed of 1 m/s.

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_Scale" kind="diagram" alt="Two drawings of a man standing on a bathroom scale in an elevator that hangs from a cable. (a) Eight red arrows: vector T up along the cable, vector w down from the man’s chest, vector F sub s up from the feet, vector N up from the elevator floor, and, below the floor, vectors F sub p, w sub s, F sub t, and w sub e, all pointing down; a break is drawn in w sub e. (b) An oval labeled System of Interest surrounds the man, with vector w down and vector F sub s up. The free-body diagram is a dot with vector F sub s up and vector w down, F sub s the longer." longdesc="(a) The elevator is a blue frame that hangs from a blue cable. A man in a white shirt, blue trousers, and a cap stands on a flat gray scale on its floor. Vector T points up along the cable. Vector w starts at the man’s chest and points down. Vector F sub s starts at the man’s feet and points up, and the heads of the two arrows meet a little below the belt. Vector N, to the right of the man, starts at the floor of the elevator and points up. Four arrows start at the floor and point down: vector F sub p, under the man; vector w sub s, the shortest; vector F sub t, the longest; and vector w sub e, with a break drawn across it. (b) The same man, scale, and elevator, with a gray oval around the man labeled System of Interest. Only vector w, down from the chest, and vector F sub s, up from the feet, are drawn. At the right, under the title Free-body diagram, a black dot has vector F sub s pointing up and a shorter vector w pointing down. A pair of axes has x to the right and y up." >}}
(a) The various forces acting when a person stands on a bathroom scale in an elevator. The arrows are approximately correct for when the elevator is accelerating upward—broken arrows represent forces too large to be drawn to scale. $\vec{\mathbf{T}}$ is the tension in the supporting cable, $\vec{\mathbf{w}}$ is the weight of the person, $\vec{\mathbf{w}}_\text{s}$ is the weight of the scale, $\vec{\mathbf{w}}_\text{e}$ is the weight of the elevator, $\vec{\mathbf{F}}_\text{s}$ is the force of the scale on the person, $\vec{\mathbf{F}}_\text{p}$ is the force of the person on the scale, $\vec{\mathbf{F}}_\text{t}$ is the force of the scale on the floor of the elevator, and $\vec{\mathbf{N}}$ is the force of the floor upward on the scale. (b) The free-body diagram shows only the external forces acting *on* the designated system of interest—the person—and is the diagram we use for the solution of the problem.
{{< /mediafigure >}}

**Strategy.** If the scale at rest is accurate, its reading equals $\vec{\mathbf{F}}_\text{p}$, the magnitude of the force the person exerts downward on it. Part (a) of the figure above shows the numerous forces acting on the elevator, scale, and person. It makes this one-dimensional problem look much more formidable than if the person is chosen to be the system of interest and a free-body diagram is drawn, as in part (b) of the figure. Analysis of the free-body diagram using Newton’s laws can produce answers to both (a) and (b) of this example, as well as some other questions that might arise. The only forces acting on the person are his weight $\vec{\mathbf{w}}$ and the upward force of the scale $\vec{\mathbf{F}}_\text{s}$. According to Newton’s third law, $\vec{\mathbf{F}}_\text{p}$ and $\vec{\mathbf{F}}_\text{s}$ are equal in magnitude and opposite in direction, so that we need to find $F_\text{s}$ in order to find what the scale reads. We can do this, as usual, by applying Newton’s second law,

$$\vec{\mathbf{F}}_\text{net} = m\vec{\mathbf{a}}$$

From the free-body diagram, we see that $\vec{\mathbf{F}}_\text{net} = \vec{\mathbf{F}}_\text{s} + \vec{\mathbf{w}}$, so we have

$$F_\text{s} - w = ma$$

Solving for $F_\text{s}$ gives us an equation with only one unknown:

$$F_\text{s} = ma + w$$

or, because $w = mg$, simply

$$F_\text{s} = ma + mg$$

No assumptions were made about the acceleration, so this solution should be valid for a variety of accelerations in addition to those in this situation. (*Note:* We are considering the case when the elevator is accelerating upward. If the elevator is accelerating downward, Newton’s second law becomes $F_\text{s} - w = -ma$.)

**Solution.** (a) We have $a$ = 1.20 m/s², so that

$$\begin{aligned} F_\text{s} &= (75.0\ \text{kg})(9.80\ \text{m/s}^2) \\ &\quad + (75.0\ \text{kg})(1.20\ \text{m/s}^2) \end{aligned}$$

yielding

$$F_\text{s} = 825\ \text{N}$$

(b) Now, what happens when the elevator reaches a constant upward velocity? Will the scale still read more than his weight? For any constant velocity—up, down, or stationary—acceleration is zero because $a = \frac{\Delta v}{\Delta t}$ and $\Delta v = 0$. Thus,

$$F_\text{s} = ma + mg = 0 + mg$$

or

$$F_\text{s} = (75.0\ \text{kg})(9.80\ \text{m/s}^2)$$

which gives

$$F_\text{s} = 735\ \text{N}$$

**Significance.** The scale reading in (a) is about 185 lb. What would the scale have read if he were stationary? Since his acceleration would be zero, the force of the scale would be equal to his weight:

$$\begin{aligned} F_\text{net} &= ma = 0 = F_\text{s} - w \\ F_\text{s} &= w = mg \\ F_\text{s} &= (75.0\ \text{kg})(9.80\ \text{m/s}^2) = 735\ \text{N} \end{aligned}$$

Thus, the scale reading in the elevator is greater than his 735-N (165-lb.) weight. This means that the scale is pushing up on the person with a force greater than his weight, as it must in order to accelerate him upward. Clearly, the greater the acceleration of the elevator, the greater the scale reading, consistent with what you feel in rapidly accelerating versus slowly accelerating elevators. In (b), the scale reading is 735 N, which equals the person’s weight. This is the case whenever the elevator has a constant velocity—moving up, moving down, or stationary.

{{< fillin
  question="Now calculate the scale reading when the elevator accelerates downward at a rate of 1.20 m/s². (The man’s mass in the example above is 75.0 kg.) Use $g$ = 9.80 m/s². Enter the scale reading in newtons."
  answer="645"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$645\ \text{N}$"
  hint="Draw the free-body diagram of the man, and apply Newton’s second law to him with upward as the positive direction."
>}}

The solution to the previous example also applies to an elevator accelerating downward, as mentioned. When an elevator accelerates downward, $a$ is negative, and the scale reading is *less* than the weight of the person. If a constant downward velocity is reached, the scale reading again becomes equal to the person’s weight. If the elevator is in free fall and accelerating downward at $g$, then the scale reading is zero and the person appears to be weightless.

*Source note:* the paragraph above gives $a$ its sign, with upward positive, as in the equation $F_\text{s} = ma + mg$. In the equation that the strategy of the example gives for an elevator accelerating downward, $F_\text{s} - w = -ma$, the minus sign already states the direction, and $a$ is the magnitude of the acceleration.

**Example.** *Two Attached Blocks.* The figure below shows a block of mass $m_1$ on a frictionless, horizontal surface. It is pulled by a light string that passes over a frictionless and massless pulley. The other end of the string is connected to a block of mass $m_2$. Find the acceleration of the blocks and the tension in the string in terms of $m_1$, $m_2$, and $g$.

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_Table" kind="diagram" alt="(a) Block m₁ stands on a table. A string tied to its right side runs level to a pulley fixed at the right edge of the table, passes over the pulley, and runs straight down to block m₂, which hangs beside the table. Above the string, vector a₁ points to the right. To the right of block m₂, vector a₂ points straight down. (b) Free-body diagrams, with x to the right and y up. Block m₁ has three arrows: vector w₁ down, vector N up, and vector T to the right. Block m₂ has two arrows: vector T up and vector w₂ down." >}}
(a) Block 1 is connected by a light string to block 2. (b) The free-body diagrams of the blocks.
{{< /mediafigure >}}

**Strategy.** We draw a free-body diagram for each mass separately, as shown in the figure above. Then we analyze each one to find the required unknowns. The forces on block 1 are the gravitational force, the contact force of the surface, and the tension in the string. Block 2 is subjected to the gravitational force and the string tension. Newton’s second law applies to each, so we write two vector equations:

For block 1: $\vec{\mathbf{T}} + \vec{\mathbf{w}}_1 + \vec{\mathbf{N}} = m_1\vec{\mathbf{a}}_1$

For block 2: $\vec{\mathbf{T}} + \vec{\mathbf{w}}_2 = m_2\vec{\mathbf{a}}_2$

Notice that the magnitude of $\vec{\mathbf{T}}$ is the same for both blocks. Since the string and the pulley have negligible mass, and since there is no friction in the pulley, the tension is the same throughout the string. We can now write component equations for each block. All forces are either horizontal or vertical, so we can use the same horizontal/vertical coordinate system for both objects.

*Source note:* the paragraph above begins in the source without the words “the magnitude of.” In the figure, the tension points to the right on block 1 and up on block 2, so the two forces are equal in magnitude only.

**Solution.** The component equations follow from the vector equations above. We see that block 1 has the vertical forces balanced, so we ignore them and write an equation relating the $x$-components. There are no horizontal forces on block 2, so only the $y$-equation is written. We obtain these results:

$$\begin{array}{ll} \textbf{Block 1} & \textbf{Block 2} \\[4pt] \displaystyle\sum F_x = ma_x & \displaystyle\sum F_y = ma_y \\[4pt] T_x = m_1a_{1x} & T_y - m_2g = m_2a_{2y} \end{array}$$

When block 1 moves to the right, block 2 travels an equal distance downward; thus, $a_{1x} = -a_{2y}$. Writing the common acceleration of the blocks as $a = a_{1x} = -a_{2y}$, we now have

$$T = m_1a$$

and

$$T - m_2g = -m_2a$$

From these two equations, we can express $a$ and $T$ in terms of the masses $m_1$ and $m_2$, and $g$:

$$a = \frac{m_2}{m_1 + m_2}g$$

and

$$T = \frac{m_1m_2}{m_1 + m_2}g$$

**Significance.** Notice that the tension in the string is *less* than the weight of the block hanging from the end of it. A common error in problems like this is to set $T = m_2g$. You can see from the free-body diagram of block 2 that cannot be correct if the block is accelerating.

{{< fillin
  question="Calculate the acceleration of the system, and the tension in the string, when the masses are $m_1$ = 5.00 kg and $m_2$ = 3.00 kg. (The system is that of the example above, with block 1 on the frictionless surface and block 2 hanging from the string.) Use $g$ = 9.80 m/s². Enter the magnitude of the acceleration in m/s²."
  answer="3.68"
  accept="3.67"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.68\ \text{m/s}^2$"
  hint="Use the two equations that the solution of the example above ends with."
>}}

{{< fillin
  question="Calculate the acceleration of the system, and the tension in the string, when the masses are $m_1$ = 5.00 kg and $m_2$ = 3.00 kg. (The system is that of the example above, with block 1 on the frictionless surface and block 2 hanging from the string.) Use $g$ = 9.80 m/s². Enter the tension in newtons."
  answer="18.4"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$18.4\ \text{N}$"
  hint="Use the two equations that the solution of the example above ends with."
>}}

**Example.** *Atwood Machine.* A classic problem in physics, similar to the one we just solved, is that of the Atwood machine, which consists of a rope running over a pulley, with two objects of different mass attached. It is particularly useful in understanding the connection between force and motion. In the figure below, $m_1$ = 2.00 kg and $m_2$ = 4.00 kg. Consider the pulley to be frictionless. (a) If $m_2$ is released, what will its acceleration be? (b) What is the tension in the string?

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_Atwood" kind="diagram" alt="A pulley hangs from a ceiling, and a rope passes over it. Block m₁ hangs from the left end of the rope, and block m₂ hangs lower, from the right end. Beside the drawing are two free-body diagrams. Block 1 has vector T pointing up and a shorter vector w₁ pointing down. Block 2 has vector T pointing up and a longer vector w₂ pointing down." >}}
An Atwood machine and free-body diagrams for each of the two blocks.
{{< /mediafigure >}}

**Strategy.** We draw a free-body diagram for each mass separately, as shown in the figure. Then we analyze each diagram to find the required unknowns. This may involve the solution of simultaneous equations. It is also important to note the similarity with the previous example. As block 2 accelerates with acceleration $a_2$ in the downward direction, block 1 accelerates upward with acceleration $a_1$. Thus, $a = a_1 = -a_2$.

**Solution.** (a) We have

$$\begin{aligned} &\text{For } m_1,\ \sum F_y = T - m_1g = m_1a \\ &\text{For } m_2,\ \sum F_y = T - m_2g = -m_2a \end{aligned}$$

(The negative sign in front of $m_2a$ indicates that $m_2$ accelerates downward; both blocks accelerate at the same rate, but in opposite directions.) Solve the two equations simultaneously (subtract them) and the result is

$$(m_2 - m_1)g = (m_1 + m_2)a$$

Solving for $a$:

$$\begin{aligned} a &= \frac{m_2 - m_1}{m_1 + m_2}g \\[6pt] &= \frac{4\ \text{kg} - 2\ \text{kg}}{4\ \text{kg} + 2\ \text{kg}}(9.8\ \text{m/s}^2) \\[6pt] &= 3.27\ \text{m/s}^2 \end{aligned}$$

(b) Observing the first block, we see that

$$\begin{aligned} T - m_1g &= m_1a \\ T &= m_1(g + a) \\ &= (2\ \text{kg}) \\ &\quad \times (9.8\ \text{m/s}^2 + 3.27\ \text{m/s}^2) \\ &= 26.1\ \text{N} \end{aligned}$$

**Significance.** The result for the acceleration given in the solution can be interpreted as the ratio of the unbalanced force on the system, $(m_2 - m_1)g$, to the total mass of the system, $m_1 + m_2$. We can also use the Atwood machine to measure local gravitational field strength.

{{< fillin
  question="Determine a general formula in terms of $m_1$, $m_2$, and $g$ for calculating the tension in the string for the Atwood machine shown above. Enter the tension in terms of $m_1$, $m_2$, and $g$."
  answer="\frac{2m_1m_2}{m_1+m_2}g"
  answerDisplay="$\frac{2m_1m_2}{m_1 + m_2}g$"
  hint="Combine the equation for the acceleration in the example above with Newton’s second law for one of the two blocks."
>}}

## Newton’s Laws of Motion and Kinematics

Physics is most interesting and most powerful when applied to general situations that involve more than a narrow set of physical principles. Newton’s laws of motion can also be integrated with other concepts that have been discussed previously in this text to solve problems of motion. For example, forces produce accelerations, a topic of kinematics, and hence the relevance of earlier chapters.

When approaching problems that involve various types of forces, acceleration, velocity, and/or position, listing the givens and the quantities to be calculated will allow you to identify the principles involved. Then, you can refer to the chapters that deal with a particular topic and solve the problem using strategies outlined in the text. The following worked example illustrates how the problem-solving strategy given earlier in this chapter (earlier in this section), as well as strategies presented in other chapters, is applied to an integrated concept problem.

**Example.** *What Force Must a Soccer Player Exert to Reach Top Speed?* A soccer player starts at rest and accelerates forward, reaching a velocity of 8.00 m/s in 2.50 s. (a) What is her average acceleration? (b) What average force does the ground exert forward on the runner so that she achieves this acceleration? The player’s mass is 70.0 kg, and air resistance is negligible.

**Strategy.** To find the answers to this problem, we use the problem-solving strategy given earlier in this chapter (earlier in this section). The solutions to each part of the example illustrate how to apply specific problem-solving steps. In this case, we do not need to use all of the steps. We simply identify the physical principles, and thus the knowns and unknowns; apply Newton’s second law; and check to see whether the answer is reasonable.

**Solution.** (a) We are given the initial and final velocities (zero and 8.00 m/s forward); thus, the change in velocity is $\Delta v$ = 8.00 m/s. We are given the elapsed time, so $\Delta t$ = 2.50 s. The unknown is acceleration, which can be found from its definition:

$$a = \frac{\Delta v}{\Delta t}$$

Substituting the known values yields

$$a = \frac{8.00\ \text{m/s}}{2.50\ \text{s}} = 3.20\ \text{m/s}^2$$

(b) Here we are asked to find the average force the ground exerts on the runner to produce this acceleration. (Remember that we are dealing with the force or forces acting on the object of interest.) This is the reaction force to that exerted by the player backward against the ground, by Newton’s third law. Neglecting air resistance, this would be equal in magnitude to the net external force on the player, since this force causes her acceleration. Since we now know the player’s acceleration and are given her mass, we can use Newton’s second law to find the force exerted. That is,

$$F_\text{net} = ma$$

Substituting the known values of $m$ and $a$ gives

$$F_\text{net} = (70.0\ \text{kg})(3.20\ \text{m/s}^2) = 224\ \text{N}$$

This is a reasonable result: The acceleration is attainable for an athlete in good condition. The force is about 50 pounds, a reasonable average force.

**Significance.** This example illustrates how to apply problem-solving strategies to situations that include topics from different chapters. The first step is to identify the physical principles, the knowns, and the unknowns involved in the problem. The second step is to solve for the unknown, in this case using Newton’s second law. Finally, we check our answer to ensure it is reasonable. These techniques for integrated concept problems will be useful in applications of physics outside of a physics course, such as in your profession, in other science disciplines, and in everyday life.

{{< fillin
  question="The soccer player stops after completing the play described above, but now notices that the ball is in position to be stolen. If she now experiences a force of 126 N to attempt to steal the ball, which is 2.00 m away from her, how long will it take her to get to the ball? (The player’s mass in the example above is 70.0 kg.) Enter the time in seconds."
  answer="1.49"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.49\ \text{s}$"
  hint="Find the acceleration from Newton’s second law, then use the equation for position in Section 3.4 Motion with Constant Acceleration."
>}}

**Example.** *What Force Acts on a Model Helicopter?* A 1.50-kg model helicopter has a velocity of $5.00\hat{\mathbf{j}}\ \text{m/s}$ at $t = 0$. It is accelerated at a constant rate for two seconds (2.00 s) after which it has a velocity of $(6.00\hat{\mathbf{i}} + 12.00\hat{\mathbf{j}})\ \text{m/s}$. What is the magnitude of the resultant force acting on the helicopter during this time interval?

**Strategy.** We can easily set up a coordinate system in which the $x$-axis ($\hat{\mathbf{i}}$ direction) is horizontal, and the $y$-axis ($\hat{\mathbf{j}}$ direction) is vertical. We know that $\Delta t$ = 2.00 s and $\Delta\vec{\mathbf{v}} = (6.00\hat{\mathbf{i}} + 12.00\hat{\mathbf{j}})\ \text{m/s} - (5.00\hat{\mathbf{j}})\ \text{m/s}$. From this, we can calculate the acceleration by the definition; we can then apply Newton’s second law.

**Solution.** We have

$$\begin{aligned} \vec{\mathbf{a}} &= \frac{\Delta\vec{\mathbf{v}}}{\Delta t} \\[6pt] &= \frac{(6.00\hat{\mathbf{i}} + 12.00\hat{\mathbf{j}})\ \text{m/s} - (5.00\hat{\mathbf{j}})\ \text{m/s}}{2.00\ \text{s}} \\[6pt] &= (3.00\hat{\mathbf{i}} + 3.50\hat{\mathbf{j}})\ \text{m/s}^2 \end{aligned}$$

$$\begin{aligned} \sum\vec{\mathbf{F}} &= m\vec{\mathbf{a}} \\ &= (1.50\ \text{kg})(3.00\hat{\mathbf{i}} + 3.50\hat{\mathbf{j}})\ \text{m/s}^2 \\ &= (4.50\hat{\mathbf{i}} + 5.25\hat{\mathbf{j}})\ \text{N} \end{aligned}$$

The magnitude of the force is now easily found:

$$\begin{aligned} F &= \sqrt{(4.50\ \text{N})^2 + (5.25\ \text{N})^2} \\ &= 6.91\ \text{N} \end{aligned}$$

**Significance.** The original problem was stated in terms of $\hat{\mathbf{i}} - \hat{\mathbf{j}}$ vector components, so we used vector methods. Compare this example with the previous example.

{{< fillin
  question="Find the direction of the resultant for the 1.50-kg model helicopter. (In the example above, the helicopter’s velocity changes from $5.00\hat{\mathbf{j}}$ m/s to $(6.00\hat{\mathbf{i}} + 12.00\hat{\mathbf{j}})$ m/s in 2.00 s.) Enter the direction angle in degrees, measured counterclockwise from the positive $x$-axis."
  answer="49.4"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$49.4^\circ$"
  hint="Find the components of the resultant force as in the example above, then draw the right triangle they make."
>}}

**Example.** *Baggage Tractor.* Part (a) of the figure below shows a baggage tractor pulling luggage carts from an airplane. The tractor has mass 650.0 kg, while cart A has mass 250.0 kg and cart B has mass 150.0 kg. The driving force acting for a brief period of time accelerates the system from rest and acts for 3.00 s. (a) If this driving force is given by $F = (820.0t)\ \text{N}$, find the speed after 3.00 seconds. (b) What is the horizontal force acting on the connecting cable between the tractor and cart A at this instant?

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_Baggage" kind="diagram" alt="(a) A baggage tractor faces left and pulls two closed carts, cart A and then cart B, in a line to its right. The tractor has vector F sub tractor to the left, vector N sub tractor up, and vector w sub tractor down. Cart A has vector N sub A up and vector w sub A down, and cart B has vector N sub B up and vector w sub B down. (b) The tractor alone, with vector F sub tractor to the left, vector N sub tractor up, vector w sub tractor down, and a shorter arrow, vector T, to the right." >}}
(a) A free-body diagram is shown, which indicates all the external forces on the system consisting of the tractor and baggage carts for carrying airline luggage. (b) A free-body diagram of the tractor only is shown isolated in order to calculate the tension in the cable to the carts.
{{< /mediafigure >}}

**Strategy.** A free-body diagram shows the driving force of the tractor, which gives the system its acceleration. We only need to consider motion in the horizontal direction. The vertical forces balance each other and it is not necessary to consider them. For part b, we make use of a free-body diagram of the tractor alone to determine the force between it and cart A. This exposes the coupling force $\vec{\mathbf{T}}$, which is our objective.

**Solution.** (a) $\sum F_x = m_\text{system}a_x$ and $\sum F_x = 820.0t$, so

$$\begin{aligned} 820.0t &= (650.0 + 250.0 + 150.0)a \\ a &= 0.7810t \end{aligned}$$

Since acceleration is a function of time, we can determine the velocity of the tractor by using $a = \frac{dv}{dt}$ with the initial condition that $v_0 = 0$ at $t = 0$. We integrate from $t$ = 0 to $t$ = 3:

$$\begin{aligned} dv &= a\,dt \\ \int_0^v dv &= \int_0^{3.00} a\,dt = \int_0^{3.00} 0.7810t\,dt \\ v &= 0.3905t^2\Big]_0^{3.00} = 3.51\ \text{m/s} \end{aligned}$$

(b) Refer to the free-body diagram in part (b) of the figure above.

$$\begin{aligned} \sum F_x &= m_\text{tractor}a_x \\ 820.0t - T &= m_\text{tractor}(0.7810)t \\ (820.0)(3.00) - T &= (650.0)(0.7810) \\ &\quad \times (3.00) \\ T &= 937\ \text{N} \end{aligned}$$

**Significance.** Since the force varies with time, we must use calculus to solve this problem. Notice how the total mass of the system was important in solving (a), whereas only the mass of the truck (since it supplied the force) was of use in (b).

*Source note:* the source prints the coefficient of $t$ in the acceleration as 0.7809 in (a) and as 0.7805 in (b), and the tension as 938 N. The data give 820.0/1050.0 = 0.7810 to four significant figures, and a tension of 937 N. The source also prints 3, a time, as the upper limit for $dv$, where the velocity $v$ belongs. In the paragraph above, the truck is the tractor; its mass is used in (b) because the free-body diagram there is the tractor’s, not because the tractor supplies the force.

Recall that $v = \frac{ds}{dt}$ and $a = \frac{dv}{dt}$. If acceleration is a function of time, we can use the calculus forms developed in the chapter on motion along a straight line ([Section 3.6 Finding Velocity and Displacement from Acceleration](/physical-sciences/physics-1/03-motion-along-a-straight-line/06-finding-velocity-and-displacement-from-acceleration/)), as shown in this example. However, sometimes acceleration is a function of displacement. In this case, we can derive an important result from these calculus relations. Solving for $dt$ in each, we have $dt = \frac{ds}{v}$ and $dt = \frac{dv}{a}$. Now, equating these expressions, we have $\frac{ds}{v} = \frac{dv}{a}$. We can rearrange this to obtain $a\,ds = v\,dv$.

**Example.** *Motion of a Projectile Fired Vertically.* A 10.0-kg mortar shell is fired vertically upward from the ground, with an initial velocity of 50.0 m/s (see the figure below). Determine the maximum height it will travel if atmospheric resistance is measured as $F_\text{D} = (0.0100v^2)\ \text{N}$, where $v$ is the speed at any instant.

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_Mortar" kind="diagram" alt="(a) A photograph of a kneeling soldier in a helmet and camouflage uniform who steadies an upright mortar tube with both hands. A blurred blue shell is in the air straight above the tube. (b) A dot with two arrows side by side under it, both pointing straight down: vector w and a shorter vector F sub D." >}}
(a) The mortar fires a shell straight up; we consider the friction force provided by the air. (b) A free-body diagram is shown which indicates all the forces on the mortar shell. (credit a: modification of work by OS541/DoD; The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.)
{{< /mediafigure >}}

**Strategy.** The known force on the mortar shell can be related to its acceleration using the equations of motion. Kinematics can then be used to relate the mortar shell’s acceleration to its position.

**Solution.** Initially, $y_0 = 0$ and $v_0$ = 50.0 m/s. At the maximum height $y = h$, $v = 0$. The free-body diagram shows $F_\text{D}$ to act downward, because it slows the upward motion of the mortar shell. Thus, we can write

$$\begin{aligned} \sum F_y &= ma_y \\ -F_\text{D} - w &= ma_y \\ -0.0100v^2 - 98.0 &= 10.0a \\ a &= -0.00100v^2 - 9.80 \end{aligned}$$

The acceleration depends on $v$ and is therefore variable. Since $a = f(v)$, we can relate $a$ to $v$ using the rearrangement described above,

$$a\,ds = v\,dv$$

We replace $ds$ with $dy$ because we are dealing with the vertical direction,

$$\begin{aligned} a\,dy &= v\,dv \\ (-0.00100v^2 - 9.80)\,dy &= v\,dv \end{aligned}$$

We now separate the variables ($v$’s and $dv$’s on one side; $dy$ on the other):

$$\begin{aligned} \int_0^h dy &= \int_{50.0}^0 \frac{v\,dv}{(-0.00100v^2 - 9.80)} \\[6pt] \int_0^h dy &= -\int_{50.0}^0 \frac{v\,dv}{(0.00100v^2 + 9.80)} \\[6pt] &= (-5 \times 10^{2}) \\ &\quad \times \ln(0.00100v^2 + 9.80)\Big|_{50.0}^0 \end{aligned}$$

Thus, $h$ = 114 m.

**Significance.** Notice the need to apply calculus since the force is not constant, which also means that acceleration is not constant. To make matters worse, the force depends on $v$ (not $t$), and so we must use the trick explained prior to the example. The answer for the height indicates a lower elevation if there were air resistance. We will deal with the effects of air resistance and other drag forces in greater detail in [Section 6.4 Drag Force and Terminal Speed](/physical-sciences/physics-1/06-applications-of-newtons-laws/04-drag-force-and-terminal-speed/).

{{< fillin
  question="If atmospheric resistance is neglected, find the maximum height for the mortar shell. Is calculus required for this solution? (The shell’s initial velocity in the example above is 50.0 m/s.) Use $g$ = 9.80 m/s². Enter the maximum height in meters."
  answer="128"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$128\ \text{m}$"
  hint="Draw the free-body diagram of the shell with the air resistance left out, and find its acceleration."
>}}

{{< multiplechoice
  question="If atmospheric resistance is neglected, find the maximum height for the mortar shell. Is calculus required for this solution?"
  answer="no"
  hint="Ask what made calculus necessary in the example above."
>}}
yes
no
{{< /multiplechoice >}}

{{< callout type="info" >}}
**Interactive**

Explore the forces at work in this [simulation](https://openstax.org/l/21forcesatwork) when you try to push a filing cabinet. Create an applied force and see the resulting frictional force and total force acting on the cabinet. Charts show the forces, position, velocity, and acceleration vs. time. View a free-body diagram of all the forces (including gravitational and normal forces).
{{< /callout >}}

## Summary

- Newton’s laws of motion can be applied in numerous situations to solve motion problems.
- Some problems contain multiple force vectors acting in different directions on an object. Be sure to draw diagrams, resolve all force vectors into horizontal and vertical components, and draw a free-body diagram. Always analyze the direction in which an object accelerates so that you can determine whether $F_\text{net} = ma$ or $F_\text{net} = 0$.
- The normal force on an object is not always equal in magnitude to the weight of the object. If an object is accelerating vertically, the normal force is less than or greater than the weight of the object. Also, if the object is at rest or sliding on a stationary inclined plane, and no other force presses it against the plane or pulls it away, the normal force is less than the full weight of the object.
- Some problems contain several physical quantities, such as forces, acceleration, velocity, or position. You can apply concepts from kinematics and dynamics to solve these problems.

*Source note:* the third point, as the source prints it, says that the normal force on an object on an inclined plane is always less than the full weight of the object. It can be greater if the plane accelerates upward or if another force presses the object against the plane.

## Practice

### Apply problem-solving techniques to solve for quantities in more complex systems of forces

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_P6_img" kind="diagram" alt="The back of a lower leg and foot. The white Achilles’ tendon runs up from the heel and joins two muscles, labeled Lateral gastrocnemius on the left and Medial gastrocnemius on the right. A dashed vertical line runs up through the middle of the calf. Two red arrows start at one point on the tendon, on that line. The arrow labeled F₂ (200 N) points up and to the left along the lateral muscle, and the arrow labeled F₁ (200 N) points up and to the right along the medial muscle. Each is marked 20° from the dashed line." >}}
{{< /mediafigure >}}

{{< fillin
  question="Two muscles in the back of the leg pull upward on the Achilles tendon, as shown in the figure above. (These muscles are called the medial and lateral heads of the gastrocnemius muscle.) Find the magnitude and direction of the total force on the Achilles tendon. Enter the magnitude in newtons."
  answer="380"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$380\ \text{N}$"
  hint="Resolve each force into a component along the dashed line and a component across it."
>}}

{{< selfcheck question="Two muscles in the back of the leg pull upward on the Achilles tendon, as shown in the figure above. (These muscles are called the medial and lateral heads of the gastrocnemius muscle.) Find the magnitude and direction of the total force on the Achilles tendon. What type of movement could be caused by this force?" hint="Resolve each force into a component along the dashed line and a component across it. For the movement, ask what the lower end of the tendon is attached to." >}}
The total force on the Achilles tendon is 376 N pointing up (along the dashed line in the figure); the force is used to raise the heel of the foot. (The magnitude is 380 N to two significant figures.)

*Source note:* the source’s answer begins at “376 N”; the words before it, and the sentence in parentheses, are added here.
===CHECKS===
pointing up (along the dashed line in the figure)
the force is used to raise the heel of the foot
{{< /selfcheck >}}

{{< textin
  question="Complete the sentence from the Problem-Solving Strategies subsection, on finding out that a force has come out in millimeters per second: “Another way to check a solution is to check the ________.”"
  answer="units"
  hint="Reread the Problem-Solving Strategies subsection."
>}}

### Use concepts from kinematics to solve problems using Newton’s laws of motion

{{< fillin
  question="A 35.0-kg dolphin accelerates opposite to the motion from 12.0 to 7.50 m/s in 2.30 s to join another dolphin in play. What average force was exerted to slow the first dolphin if it was moving horizontally? (The gravitational force is balanced by the buoyant force of the water.) Enter the average force in newtons, with the direction of the dolphin’s motion as the positive direction."
  answer="-68"
  accept="-69"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-68\ \text{N}$"
  hint="Use the definition of average acceleration in Section 3.3 Average and Instantaneous Acceleration, then Newton’s second law."
>}}

{{< fillin
  question="A large rocket has a mass of $2.00 \times 10^{6}$ kg at takeoff, and its engines produce a thrust of $3.50 \times 10^{7}$ N. Find its initial acceleration if it takes off vertically. Use $g$ = 9.80 m/s². Enter the acceleration in m/s²."
  answer="7.70"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$7.70\ \text{m/s}^2$"
  hint="Draw the free-body diagram of the rocket, and apply Newton’s second law to it."
>}}

{{< fillin
  question="A large rocket has a mass of $2.00 \times 10^{6}$ kg at takeoff, and its engines produce a thrust of $3.50 \times 10^{7}$ N. How long does it take to reach a velocity of 120 km/h straight up, assuming constant mass and thrust? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="4.33"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.33\ \text{s}$"
  hint="Draw the free-body diagram of the rocket, and apply Newton’s second law to it. For a time, use the equation for velocity in Section 3.4 Motion with Constant Acceleration, with the velocity in meters per second."
>}}

{{< fillin
  question="A 2.50-kg fireworks shell is fired straight up from a mortar and reaches a height of 110.0 m. Neglecting air resistance (a poor assumption, but we will make it for this example), calculate the shell’s velocity when it leaves the mortar. Use $g$ = 9.80 m/s². Enter the velocity in m/s."
  answer="46.4"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$46.4\ \text{m/s}$"
  hint="Use the equation of Section 3.4 Motion with Constant Acceleration that holds no time."
>}}

{{< fillin
  question="A 2.50-kg fireworks shell is fired straight up from a mortar and reaches a height of 110.0 m. The mortar itself is a tube 0.450 m long. Calculate the average acceleration of the shell in the tube as it goes from zero to the velocity found in the previous item. Neglect air resistance. Use $g$ = 9.80 m/s². Enter the average acceleration in m/s²."
  answer="2400"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2{,}400\ \text{m/s}^2$"
  hint="Use the equation of Section 3.4 Motion with Constant Acceleration that holds no time."
>}}

{{< fillin
  question="A 2.50-kg fireworks shell is fired straight up from a mortar and reaches a height of 110.0 m. The mortar itself is a tube 0.450 m long. What is the average force on the shell in the mortar? Express your answer in newtons and as a ratio to the weight of the shell. Neglect air resistance. Use $g$ = 9.80 m/s². Enter the average net force on the shell in newtons."
  answer="5990"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$5{,}990\ \text{N}$"
  hint="Use Newton’s second law with the average acceleration of the shell in the tube."
>}}

{{< fillin
  question="A 2.50-kg fireworks shell is fired straight up from a mortar and reaches a height of 110.0 m. The mortar itself is a tube 0.450 m long. What is the average force on the shell in the mortar? Express your answer in newtons and as a ratio to the weight of the shell. Neglect air resistance. Enter the ratio of the average net force to the weight of the shell."
  answer="244"
  accept="245"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$244$"
  hint="Write the net force and the weight each in terms of the mass of the shell."
>}}

*Source note:* the answer graded here is not the one the source prints for the ratio of the average net force to the weight of the shell; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="A roller coaster car starts from rest at the top of a track 30.0 m long and inclined at $20.0^\circ$ to the horizontal. Assume that friction can be ignored. What is the acceleration of the car? Use $g$ = 9.80 m/s². Enter the magnitude of the acceleration in m/s²."
  answer="3.35"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.35\ \text{m/s}^2$"
  hint="Resolve the weight of the car into components parallel and perpendicular to the track."
>}}

{{< fillin
  question="A roller coaster car starts from rest at the top of a track 30.0 m long and inclined at $20.0^\circ$ to the horizontal. Assume that friction can be ignored. How much time elapses before it reaches the bottom of the track? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="4.23"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.23\ \text{s}$"
  hint="Resolve the weight of the car into components parallel and perpendicular to the track. For a time, use the equation for position in Section 3.4 Motion with Constant Acceleration."
>}}

### Solve more complex equilibrium problems

{{< fillin
  question="A 30.0-kg girl in a swing is pushed to one side and held at rest by a horizontal force $\vec{\mathbf{F}}$ so that the swing ropes are $30.0^\circ$ with respect to the vertical. Calculate the tension in each of the two ropes supporting the swing under these conditions. Use $g$ = 9.80 m/s². Enter the tension in newtons."
  answer="170"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$170\ \text{N}$"
  hint="Draw the forces on the girl, and take the horizontal and the vertical components separately."
>}}

{{< fillin
  question="A 30.0-kg girl in a swing is pushed to one side and held at rest by a horizontal force $\vec{\mathbf{F}}$ so that the swing ropes are $30.0^\circ$ with respect to the vertical. Calculate the magnitude of $\vec{\mathbf{F}}$. Use $g$ = 9.80 m/s². Enter the magnitude in newtons."
  answer="170"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$170\ \text{N}$"
  hint="Draw the forces on the girl, and take the horizontal and the vertical components separately."
>}}

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="Three forces act on an object, considered to be a particle, which moves with constant velocity $\vec{\mathbf{v}} = (3\hat{\mathbf{i}} - 2\hat{\mathbf{j}})$ m/s. Two of the forces are $\vec{\mathbf{F}}_1 = (3\hat{\mathbf{i}} + 5\hat{\mathbf{j}})$ N and $\vec{\mathbf{F}}_2 = (4\hat{\mathbf{i}} - 7\hat{\mathbf{j}})$ N. Find the third force. Enter the third force as a vector, in newtons."
  answer="\langle -7,2\rangle"
  answerForm="decimal"
  answerDisplay="$(-7\hat{\mathbf{i}} + 2\hat{\mathbf{j}})\ \text{N}$"
  hint="Ask what Newton’s laws say about the net force on a particle whose velocity is constant."
>}}

### Solve more complex acceleration problems

{{< fillin
  question="An elevator filled with passengers has a mass of $1.70 \times 10^{3}$ kg. The elevator accelerates upward from rest at a rate of 1.20 m/s² for 1.50 s. Calculate the tension in the cable supporting the elevator. Use $g$ = 9.80 m/s². Enter the tension in newtons."
  answer="1.87\times10^{4}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.87 \times 10^{4}\ \text{N}$"
  hint="Draw the free-body diagram of the elevator, and apply Newton’s second law to it with upward as the positive direction."
>}}

{{< fillin
  question="An elevator filled with passengers has a mass of $1.70 \times 10^{3}$ kg. The elevator continues upward at constant velocity for 8.50 s. What is the tension in the cable during this time? Use $g$ = 9.80 m/s². Enter the tension in newtons."
  answer="1.67\times10^{4}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.67 \times 10^{4}\ \text{N}$"
  hint="Draw the free-body diagram of the elevator, and apply Newton’s second law to it with upward as the positive direction."
>}}

{{< fillin
  question="An elevator filled with passengers has a mass of $1.70 \times 10^{3}$ kg. The elevator continues upward at constant velocity for 8.50 s. The elevator accelerates opposite to the motion at a rate of 0.600 m/s² for 3.00 s. What is the tension in the cable during acceleration opposite to the motion? Use $g$ = 9.80 m/s². Enter the tension in newtons."
  answer="1.56\times10^{4}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.56 \times 10^{4}\ \text{N}$"
  hint="Draw the free-body diagram of the elevator, and apply Newton’s second law to it with upward as the positive direction."
>}}

{{< fillin
  question="An elevator filled with passengers has a mass of $1.70 \times 10^{3}$ kg. The elevator accelerates upward from rest at a rate of 1.20 m/s² for 1.50 s. The elevator continues upward at constant velocity for 8.50 s. The elevator accelerates opposite to the motion at a rate of 0.600 m/s² for 3.00 s. How high has the elevator moved above its original starting point, and what is its final velocity? Enter the height in meters."
  answer="19.4"
  accept="19.3"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$19.4\ \text{m}$"
  hint="Treat the motion as three stages, each with the equations of Section 3.4 Motion with Constant Acceleration."
>}}

{{< fillin
  question="An elevator filled with passengers has a mass of $1.70 \times 10^{3}$ kg. The elevator accelerates upward from rest at a rate of 1.20 m/s² for 1.50 s. The elevator continues upward at constant velocity for 8.50 s. The elevator accelerates opposite to the motion at a rate of 0.600 m/s² for 3.00 s. How high has the elevator moved above its original starting point, and what is its final velocity? Enter the final velocity in m/s."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{m/s}$"
  hint="Treat the motion as three stages, each with the equations of Section 3.4 Motion with Constant Acceleration."
>}}

{{< fillin
  question="A student’s backpack, full of textbooks, is hung from a spring scale attached to the ceiling of an elevator. When the elevator is accelerating downward at 3.8 m/s², the scale reads 60 N. What is the mass of the backpack? Use $g$ = 9.80 m/s². Enter the mass in kilograms."
  answer="10"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$10\ \text{kg}$"
  hint="Draw the free-body diagram of the backpack, and apply Newton’s second law to it with upward as the positive direction."
>}}

{{< fillin
  question="A student’s backpack, full of textbooks, is hung from a spring scale attached to the ceiling of an elevator. When the elevator is accelerating downward at 3.8 m/s², the scale reads 60 N. What does the scale read if the elevator moves upward while speeding up at a rate 3.8 m/s²? Use $g$ = 9.80 m/s². Enter the scale reading in newtons."
  answer="140"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$140\ \text{N}$"
  hint="Draw the free-body diagram of the backpack, and apply Newton’s second law to it with upward as the positive direction."
>}}

{{< fillin
  question="A student’s backpack, full of textbooks, is hung from a spring scale attached to the ceiling of an elevator. When the elevator is accelerating downward at 3.8 m/s², the scale reads 60 N. What does the scale read if the elevator moves upward at constant velocity? Use $g$ = 9.80 m/s². Enter the scale reading in newtons."
  answer="98"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$98\ \text{N}$"
  hint="Draw the free-body diagram of the backpack, and apply Newton’s second law to it with upward as the positive direction."
>}}

{{< fillin
  question="A student’s backpack, full of textbooks, is hung from a spring scale attached to the ceiling of an elevator. When the elevator is accelerating downward at 3.8 m/s², the scale reads 60 N. If the elevator had no brakes and the cable supporting it were to break loose so that the elevator could fall freely, what would the spring scale read? Enter the scale reading in newtons."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{N}$"
  hint="Draw the free-body diagram of the backpack, and apply Newton’s second law to it with upward as the positive direction."
>}}

{{< selfcheck question="To simulate the apparent weightlessness of space orbit, astronauts are trained in the hold of a cargo aircraft that is accelerating downward at $g$. Why do they appear to be weightless, as measured by standing on a bathroom scale, in this accelerated frame of reference? Is there any difference between their apparent weightlessness in orbit and in the aircraft?" hint="Compare how the scale and the astronauts move, in the aircraft and then in orbit." >}}
The scale is in free fall along with the astronauts, so the reading on the scale would be 0. There is no difference in the apparent weightlessness; in the aircraft and in orbit, free fall is occurring.
===CHECKS===
the scale is in free fall along with the astronauts
the reading on the scale would be 0
there is no difference in the apparent weightlessness
in the aircraft and in orbit, free fall is occurring
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_P22_img" kind="diagram" alt="Block m₁ stands on a table. A string tied to its right side runs level to a pulley fixed at the right edge of the table, passes over the pulley, and runs straight down to block m₂, which hangs beside the table. Above the string, vector a₁ points to the right. To the right of block m₂, vector a₂ points straight down." >}}
{{< /mediafigure >}}

{{< fillin
  question="Two blocks are connected by a massless rope as shown in the figure above. The mass of the block on the table is 4.0 kg and the hanging mass is 1.0 kg. The table and the pulley are frictionless. Find the acceleration of the system. Use $g$ = 9.80 m/s². Enter the magnitude of the acceleration in m/s²."
  answer="2.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.0\ \text{m/s}^2$"
  hint="Draw the free-body diagram of each block, and apply Newton’s second law to each."
>}}

{{< fillin
  question="Two blocks are connected by a massless rope as shown in the figure above. The mass of the block on the table is 4.0 kg and the hanging mass is 1.0 kg. The table and the pulley are frictionless. Find the tension in the rope. Use $g$ = 9.80 m/s². Enter the tension in newtons."
  answer="7.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.8\ \text{N}$"
  hint="Draw the free-body diagram of each block, and apply Newton’s second law to each."
>}}

{{< fillin
  question="Two blocks are connected by a massless rope as shown in the figure above. The mass of the block on the table is 4.0 kg and the hanging mass is 1.0 kg. The table and the pulley are frictionless. Find the speed with which the hanging mass hits the floor if it starts from rest and is initially located 1.0 m from the floor. Use $g$ = 9.80 m/s². Enter the speed in m/s."
  answer="2.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.0\ \text{m/s}$"
  hint="Find the acceleration from Newton’s second law, then use the equation of Section 3.4 Motion with Constant Acceleration that holds no time."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_06_01_P24_img" kind="diagram" alt="A ramp rises to the right at an angle labeled 40° to the horizontal and ends at a vertical side. Block 1 rests on the ramp. A string tied to its uphill side runs parallel to the ramp to a pulley fixed at the top, passes over the pulley, and runs straight down to block 2, which hangs beside the vertical side of the ramp." >}}
{{< /mediafigure >}}

{{< fillin
  question="A 2.00 kg block (mass 1) and a 4.00 kg block (mass 2) are connected by a light string as shown in the figure above; the inclination of the ramp is $40.0^\circ$. Friction is negligible. What is the acceleration of each block? Use $g$ = 9.80 m/s². Enter the magnitude of the acceleration in m/s²."
  answer="4.43"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.43\ \text{m/s}^2$"
  hint="Draw the free-body diagram of each block, with one axis along the line in which that block can move, and apply Newton’s second law to each."
>}}

{{< fillin
  question="A 2.00 kg block (mass 1) and a 4.00 kg block (mass 2) are connected by a light string as shown in the figure above; the inclination of the ramp is $40.0^\circ$. Friction is negligible. What is the tension in the string? Use $g$ = 9.80 m/s². Enter the tension in newtons."
  answer="21.5"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$21.5\ \text{N}$"
  hint="Draw the free-body diagram of each block, with one axis along the line in which that block can move, and apply Newton’s second law to each."
>}}

### Apply calculus to more advanced dynamics problems

{{< textin
  question="Complete the sentence from the Newton’s Laws of Motion and Kinematics subsection, on how the velocity of the baggage tractor is found from an acceleration that is a function of time: “We ________ from *t* = 0 to *t* = 3.”"
  answer="integrate"
  accept="take the integral|evaluate the integral|integrate the acceleration|integrate acceleration|integrate both sides|find the integral"
  hint="Reread the solution of the baggage tractor example."
>}}

{{< multiplechoice
  question="In the example of the mortar shell, the acceleration depends on the velocity. Which of these equations does the example use to relate the acceleration to the velocity?"
  answer="$a\,ds = v\,dv$"
  hint="Reread the text between the baggage tractor example and the mortar shell example, and ask which variables each equation holds."
>}}
$v = \frac{ds}{dt}$
$a = \frac{dv}{dt}$
$a\,ds = v\,dv$
{{< /multiplechoice >}}

---

<small>This section is adapted from [University Physics Volume 1, Section 6.1: Solving Problems with Newton’s Laws](https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its quantity symbols and axis letters set as math in running text; parentheses added around each sum of vector components; long displays broken into aligned rows; numbered references to figures replaced by descriptions or, where an example’s own part is meant, by the part’s letter; the references to the chapters on Newton’s laws of motion and on motion along a straight line followed by the sections meant, linked to their pages, the reference to the section on drag force given with its number and linked to its page, and “given earlier in this chapter” followed twice by “earlier in this section,” since the strategy meant is on this page; a repeated “then” dropped from the sentence on a system that accelerates horizontally, the closing parenthesis supplied in the last paragraph of the traffic light example, the period supplied at the end of the strategy for the two attached blocks, and the “(a)” supplied at the start of the caption of the traffic light; arrows supplied over the symbols for the change in velocity and the acceleration in the example of the model helicopter and over the symbol for the velocity in the exercise on three forces; in the example of the baggage tractor, the coefficient of the acceleration, the tension worked from it, and the upper limit for the velocity corrected, with a Source note that also comments on the example’s last paragraph; in the example of the barge, the number of the law that gives the direction of the total applied force corrected, with a Source note, and a Source note added on what its figure shows; the sentence on the tension in the two attached blocks and the Summary’s point on inclined planes corrected, each with a Source note; a Source note added on the sign of the acceleration of an elevator; the nine worked examples set as prose, with the parts the source titles; the problem-solving strategy and the Interactive box rendered as callouts; the 11 figures re-encoded as WebP, with alt text written from the artwork and four extended descriptions; the six Check Your Understanding exercises carried as seven fill-ins and one multiple-choice item at their source positions, without their label, their printed answers serving as the keys rather than appearing as text, with the data each one takes from its worked example added in parentheses, and the remark in the source’s answer on how the general formula for the tension is found left out; the 12 end-of-section exercises the source keys (one Conceptual Question and 11 Problems) carried in the interactive Practice block as 29 items (27 fill-ins and two self-checks), and the 10 exercises without a printed answer omitted; an exercise with several parts or quantities divided into one item for each, every stem keeping the givens it needs from the earlier parts; “the velocity found in (a)” in the exercise on the fireworks shell changed to “the velocity found in the previous item,” and a sentence on air resistance repeated from its first part; “as shown below” and “as shown” in the exercises on the Achilles tendon and on the two pairs of blocks changed to name the figure above; the question about the movement left out of the fill-in on the Achilles tendon and asked in the self-check after it; the self-check on the astronauts placed after the exercise on the backpack, whose last question its answer would give away; a sentence added after each fill-in stem naming what to enter; the magnitude alone asked for the acceleration of the two attached blocks, of the roller coaster car, and of the blocks in the last two exercises on connected blocks, the direction that the source’s answer adds for the blocks on the ramp left out; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s key corrected for the ratio of the average net force to the weight of the shell, with a Source note; the opening words and a closing sentence on significant figures added to the model answer on the Achilles tendon, with a note in it, and its check on the total force asking the direction only; a line on how to type a vector added above the vector item; and three items added: a text-recall item on the Problem-Solving Strategies subsection, which no keyed exercise asks about, and, for the objective on calculus, which no keyed exercise tests, a text-recall item on the solution of the baggage tractor example and a multiple-choice item on the equations that come before the mortar shell example.</small>
