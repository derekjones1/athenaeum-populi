---
title: Newton’s Second Law
description: >-
  External and internal forces, Newton’s second law of motion as a vector
  equation and in component form, how acceleration depends on net force and
  mass, and the second law stated with momentum — adapted from OpenStax
  University Physics Volume 1, Section 5.3.
source_section: "5.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Distinguish between external and internal forces
- Describe Newton’s second law of motion
- Explain the dependence of acceleration on net force and mass
{{< /callout >}}

Newton’s second law is closely related to his first law. It mathematically gives the cause-and-effect relationship between force and changes in motion. Newton’s second law is quantitative and is used extensively to calculate what happens in situations involving a force. Before we can write down Newton’s second law as a simple equation that gives the exact relationship of force, mass, and acceleration, we need to sharpen some ideas we mentioned earlier.

## Force and Acceleration

First, what do we mean by a change in motion? The answer is that a change in motion is equivalent to a change in velocity. A change in velocity means, by definition, that there is acceleration. Newton’s first law says that a net external force causes a change in motion; thus, we see that a *net external force causes nonzero acceleration*.

We defined external force in [Section 5.1 Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/01-forces/) as force acting on an object or system that originates outside of the object or system. Let’s consider this concept further. An intuitive notion of *external* is correct—it is outside the system of interest. For example, in part (a) of the figure below, the system of interest is the car plus the person within it. The two forces exerted by the two students are external forces. In contrast, an internal force acts between elements of the system. Thus, the force the person in the car exerts to hang on to the steering wheel is an internal force between elements of the system of interest. Only external forces affect the motion of a system, according to Newton’s first law. (The internal forces cancel each other out, as explained in [Section 5.5 Newton’s Third Law](/physical-sciences/physics-1/05-newtons-laws-of-motion/05-newtons-third-law/).) Therefore, we must define the boundaries of the system before we can determine which forces are external. Sometimes, the system is obvious, whereas at other times, identifying the boundaries of a system is more subtle. The concept of a system is fundamental to many areas of physics, as is the correct application of Newton’s laws. This concept is revisited many times in the study of physics.

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_ExtForce" kind="diagram" eager="true" alt="Three lettered parts. (a) Two people push a car from behind. Vectors F₁ and F₂ point right, vector f points left, vector N points up, vector w points down, and vector a, above the car, points right. (b) The same five force vectors, with F₁ and F₂ joined tip to tail, and a black vector F sub net that points right. (c) A tow truck pulls the same car to the right with one long vector F sub tow truck, and vector a prime, above the car, is longer than vector a. A free-body diagram stands to the right of part (a) and another to the right of part (c)." longdesc="Part (a): a blue car faces right on a level road with a driver inside, and two people push on its back end. Vector F₂ starts at their hands and points right; vector F₁, a little shorter, is just below it and also points right. Vector f, near the front wheel, points left. Under the back wheel, vector N points up to the road and vector w points down from it, equal in length. A short vector a above the roof points right. A curved gray arrow leads from the people down to part (b). Part (b): vector F₁ and then vector F₂ are drawn tip to tail, pointing right. Under them a black vector F sub net points right, and its tip meets the tip of vector f, which points left. Vector N points up to that place and vector w points down from it. Beside them are the words: Each force acting on the system adds to produce a net force, F sub net. A second curved gray arrow leads from these words up to a free-body diagram: a dot with vector N up, vector w down, vector f to the left, and vector F₂ followed by vector F₁ to the right. Part (c): a tow truck lifts the front of the same car. Vector F sub tow truck starts at the car’s front wheel and points right; it is a little longer than vectors F₁ and F₂ together. Vector f, near the back wheel, points left, and vectors N and w stand under the back wheel, all three the same lengths as in part (a). Vector a prime above the roof points right and is much longer than vector a. The free-body diagram beside it is a dot with vector N up, vector w down, vector f to the left, and vector F sub tow truck to the right." >}}
Different forces exerted on the same mass produce different accelerations. (a) Two students push a stalled car. All external forces acting on the car are shown. (b) The forces acting on the car are transferred to a coordinate plane (free-body diagram) for simpler analysis. (c) The tow truck can produce greater external force on the same mass, and thus greater acceleration.
{{< /mediafigure >}}

*Source note:* the paragraph above the figure of the car names [Section 5.5 Newton’s Third Law](/physical-sciences/physics-1/05-newtons-laws-of-motion/05-newtons-third-law/) for the canceling of internal forces. The source sends the reader to “the next section,” [Section 5.4 Mass and Weight](/physical-sciences/physics-1/05-newtons-laws-of-motion/04-mass-and-weight/), which does not treat it.

From this example, you can see that different forces exerted on the same mass produce different accelerations. In part (a) of the figure above, the two students push a car with a driver in it. Arrows representing all external forces are shown. The system of interest is the car and its driver. The weight $\vec{\mathbf{w}}$ of the system and the support of the ground $\vec{\mathbf{N}}$ are also shown for completeness and are assumed to cancel (because there was no vertical motion and no imbalance of forces in the vertical direction to create a change in motion). The vector $\vec{\mathbf{f}}$ represents the friction acting on the car, and it acts to the left, opposing the motion of the car. (We discuss friction in more detail in the next chapter, in [Section 6.2 Friction](/physical-sciences/physics-1/06-applications-of-newtons-laws/02-friction/).) In part (b), all external forces acting on the system add together to produce the net force $\vec{\mathbf{F}}_\text{net}$. The free-body diagram shows all of the forces acting on the system of interest. The dot represents the center of mass of the system. Each force vector extends from this dot. Because there are two forces acting to the right, the vectors are shown collinearly. Finally, in part (c), a larger net external force produces a larger acceleration ($\vec{\mathbf{a}}' > \vec{\mathbf{a}}$) when the tow truck pulls the car.

It seems reasonable that acceleration would be directly proportional to and in the same direction as the net external force acting on a system. This assumption has been verified experimentally and is illustrated in the figure above. To obtain an equation for Newton’s second law, we first write the relationship of acceleration $\vec{\mathbf{a}}$ and net external force $\vec{\mathbf{F}}_\text{net}$ as the proportionality

$$\vec{\mathbf{a}} \propto \vec{\mathbf{F}}_\text{net}$$

where the symbol $\propto$ means “proportional to.” (Recall from [Section 5.1 Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/01-forces/) that the net external force is the vector sum of all external forces and is sometimes indicated as $\sum \vec{\mathbf{F}}$.) This proportionality shows what we have said in words—acceleration is directly proportional to net external force. Once the system of interest is chosen, identify the external forces and ignore the internal ones. It is a tremendous simplification to disregard the numerous internal forces acting between objects within the system, such as muscular forces within the students’ bodies, let alone the myriad forces between the atoms in the objects. Still, this simplification helps us solve some complex problems.

*Source note:* the system named above is the car and its driver, and the students are not part of it. Muscular forces within the driver’s body are internal forces of that system; those within the students’ bodies are not.

It also seems reasonable that acceleration should be inversely proportional to the mass of the system. In other words, the larger the mass (the inertia), the smaller the acceleration produced by a given force. As illustrated in the figure below, the same net external force applied to a basketball produces a much smaller acceleration when it is applied to an SUV. The proportionality is written as

$$a \propto \frac{1}{m}$$

where $m$ is the mass of the system and $a$ is the magnitude of the acceleration. Experiments have shown that acceleration is exactly inversely proportional to mass, just as it is directly proportional to net external force.

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_Basketball" kind="diagram" alt="Three lettered parts. (a) A player pushes a basketball, labeled m₁, to the right: an arrow labeled F starts at the player’s hands and points right, and a longer arrow above it, labeled a₁, points right. (b) The same player pushes on the back of an SUV, labeled m₂: an arrow labeled F, the same length as in part (a), points right, and a much shorter arrow labeled a₂ points right. (c) Two identical diagrams, each a dot with one arrow labeled F pointing right, under the words “The free-body diagrams for both objects are the same.”" >}}
The same force exerted on systems of different masses produces different accelerations. (a) A basketball player pushes on a basketball to make a pass. (Ignore the effect of gravity on the ball.) (b) The same player exerts an identical force on a stalled SUV and produces far less acceleration. (c) The free-body diagrams are identical, permitting direct comparison of the two situations. A series of patterns for free-body diagrams will emerge as you do more problems and learn how to draw them in [Section 5.7 Drawing Free-Body Diagrams](/physical-sciences/physics-1/05-newtons-laws-of-motion/07-drawing-free-body-diagrams/).
{{< /mediafigure >}}

It has been found that the acceleration of an object depends only on the net external force and the mass of the object. Combining the two proportionalities just given yields **Newton’s second law**.

{{< titledbox title="Newton’s Second Law of Motion" >}}
The acceleration of a system is directly proportional to and in the same direction as the net external force acting on the system and is inversely proportional to its mass. In equation form, Newton’s second law is

$$\vec{\mathbf{a}} = \frac{\vec{\mathbf{F}}_\text{net}}{m}$$

where $\vec{\mathbf{a}}$ is the acceleration, $\vec{\mathbf{F}}_\text{net}$ is the net force, and $m$ is the mass. This is often written in the more familiar form

$$\vec{\mathbf{F}}_\text{net} = \sum \vec{\mathbf{F}} = m\vec{\mathbf{a}}$$

but the first equation gives more insight into what Newton’s second law means. When only the magnitude of force and acceleration are considered, this equation can be written in the simpler scalar form:

$$F_\text{net} = ma$$
{{< /titledbox >}}

The law is a cause-and-effect relationship among three quantities that is not simply based on their definitions. The validity of the second law is based on experimental verification. The free-body diagram, which you will learn to draw in [Section 5.7 Drawing Free-Body Diagrams](/physical-sciences/physics-1/05-newtons-laws-of-motion/07-drawing-free-body-diagrams/), is the basis for writing Newton’s second law.

**Example.** *What Acceleration Can a Person Produce When Pushing a Lawn Mower?* Suppose that the net external force (push minus friction) exerted on a lawn mower is 51 N (about 11 lb.) parallel to the ground (shown in the figure below). The mass of the mower is 24 kg. What is its acceleration?

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_Mower" kind="diagram" alt="Two lettered parts. (a) A person pushes a lawn mower to the right across a lawn, and vector F sub net starts at the person’s hands and points right. (b) A pair of axes, x to the right and y up, with vector F sub net starting at the origin and lying along the positive x-axis." >}}
(a) The net force on a lawn mower is 51 N to the right. At what rate does the lawn mower accelerate to the right? (b) The free-body diagram for this problem is shown.
{{< /mediafigure >}}

**Strategy.** This problem involves only motion in the horizontal direction; we are also given the net force, indicated by the single vector, but we can suppress the vector nature and concentrate on applying Newton’s second law. Since $F_\text{net}$ and $m$ are given, the acceleration can be calculated directly from Newton’s second law as $F_\text{net} = ma$.

**Solution.** The magnitude of the acceleration $a$ is $a = F_\text{net}/m$. Entering known values gives

$$a = \frac{51\ \text{N}}{24\ \text{kg}}$$

Substituting the unit of kilograms times meters per square second for newtons yields

$$a = \frac{51\ \text{kg} \cdot \text{m/s}^2}{24\ \text{kg}} = 2.1\ \text{m/s}^2$$

**Significance.** The direction of the acceleration is the same direction as that of the net force, which is parallel to the ground. This is a result of the vector relationship expressed in Newton’s second law, that is, the vector representing net force is the scalar multiple of the acceleration vector. There is no information given in this example about the individual external forces acting on the system, but we can say something about their relative magnitudes. For example, the force exerted by the person pushing the mower must be greater than the friction opposing the motion (since we know the mower moved forward), and the vertical forces must cancel because no acceleration occurs in the vertical direction (the mower is moving only horizontally). The acceleration found is small enough to be reasonable for a person pushing a mower. Such an effort would not last too long, because the person’s top speed would soon be reached.

*Source note:* that the mower moved forward does not show that the push is greater than the friction; with the two equal, it could move forward at constant velocity. That the mower accelerates forward shows it.

{{< fillin
  question="At the time of its launch, the HMS *Titanic* was the most massive mobile object ever built, with a mass of $6.0 \times 10^{7}$ kg. If a force of 6 MN ($6 \times 10^{6}$ N) was applied to the ship, what acceleration would it experience? Enter the acceleration in m/s²."
  answer="0.10"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.10\ \text{m/s}^2$"
  hint="Use the scalar form of Newton’s second law, with the force in newtons."
>}}

*Source note:* the ship was the RMS *Titanic*, a Royal Mail Ship, and its displacement was about $5.3 \times 10^{7}$ kg ([Woods Hole Oceanographic Institution](https://www.whoi.edu/ocean-learning-hub/ocean-topics/ocean-human-lives/underwater-archaeology/rms-titanic/history-of-rms-titanic)). The answer graded here follows the stem as printed.

In the preceding example, we dealt with net force only for simplicity. However, several forces act on the lawn mower. The weight $\vec{\mathbf{w}}$ (discussed in detail in [Section 5.4 Mass and Weight](/physical-sciences/physics-1/05-newtons-laws-of-motion/04-mass-and-weight/)) pulls down on the mower, toward the center of Earth; this produces a contact force on the ground. The ground must exert an upward force on the lawn mower, known as the normal force $\vec{\mathbf{N}}$, which we define in [Section 5.6 Common Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces/). These forces are balanced and therefore do not produce vertical acceleration. In the example of the rocket sled below, we show both of these forces. As you continue to solve problems using Newton’s second law, be sure to show multiple forces.

*Source note:* the source says “in the next example.” The example that follows shows neither of these two forces; the one on the rocket sled, after it, shows both.

**Example.** *Which Force Is Bigger?* (a) The car shown in the figure below is moving at a constant speed. Which force is bigger, $\vec{\mathbf{F}}_\text{friction}$ or $\vec{\mathbf{F}}_\text{drag}$? Explain.

(b) The same car is now accelerating to the right. Which force is bigger, $\vec{\mathbf{F}}_\text{friction}$ or $\vec{\mathbf{F}}_\text{drag}$? Explain.

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_RedCar_new" kind="diagram" alt="Two lettered parts, each a red car facing right on a level road. In both, vector F sub drag starts at the back of the car and points left, and vector F sub friction starts at the front end of the road line and points right; the four force vectors are drawn the same length. (a) An arrow above the car points right and is labeled v = 10 m/s. (b) An arrow above the car points right and is labeled a = 10 m/s²." >}}
A car is shown (a) moving at constant speed and (b) accelerating. How do the forces acting on the car compare in each case? (a) What does the knowledge that the car is moving at constant velocity tell us about the net horizontal force on the car compared to the friction force? (b) What does the knowledge that the car is accelerating tell us about the horizontal force on the car compared to the friction force?
{{< /mediafigure >}}

**Strategy.** We must consider Newton’s first and second laws to analyze the situation. We need to decide which law applies; this, in turn, will tell us about the relationship between the forces.

**Solution.** (a) The forces are equal. According to Newton’s first law, if the net force is zero, the velocity is constant.

(b) In this case, $\vec{\mathbf{F}}_\text{friction}$ must be larger than $\vec{\mathbf{F}}_\text{drag}$. According to Newton’s second law, a net force is required to cause acceleration.

*Source note:* part (b) of the figure above draws the two force arrows the same length; for the car to accelerate to the right, the friction force must be the larger.

**Significance.** These questions may seem trivial, but they are commonly answered incorrectly. For a car or any other object to move, it must be accelerated from rest to the desired speed; this requires that the friction force be greater than the drag force. Once the car is moving at constant velocity, the net force must be zero; otherwise, the car will accelerate (gain speed). To solve problems involving Newton’s laws, we must understand whether to apply Newton’s first law (where $\sum \vec{\mathbf{F}} = \vec{\mathbf{0}}$) or Newton’s second law (where $\sum \vec{\mathbf{F}}$ is not zero). This will be apparent as you see more examples and attempt to solve problems on your own.

**Example.** *What Rocket Thrust Accelerates This Sled?* Before space flights carrying astronauts, rocket sleds were used to test aircraft, missile equipment, and physiological effects on human subjects at high speeds. They consisted of a platform that was mounted on one or two rails and propelled by several rockets.

Calculate the magnitude of force exerted by each rocket, called its thrust $T$, for the four-rocket propulsion system shown in the figure below. The sled’s initial acceleration is 49 m/s², the mass of the system is 2100 kg, and the force of friction opposing the motion is 650 N.

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_RocketSled" kind="diagram" alt="A rocket sled on a track, facing right, with four rockets burning at its back end. Four vectors labeled T, one behind each rocket and all the same length, point right. Vector f, in front of the nose, points left. Under the sled, vector N points up and vector w points down, equal in length. Vector a, above the sled, points right. Below, a free-body diagram: a dot with vector N up, vector w down, vector f to the left, and the four vectors T joined tip to tail to the right." >}}
A sled experiences a rocket thrust that accelerates it to the right. Each rocket creates an identical thrust $T$. The system here is the sled, its rockets, and its rider, so none of the forces between these objects are considered. The arrow representing friction ($\vec{\mathbf{f}}$) is drawn larger than scale.
{{< /mediafigure >}}

**Strategy.** Although forces are acting both vertically and horizontally, we assume the vertical forces cancel because there is no vertical acceleration. This leaves us with only horizontal forces and a simpler one-dimensional problem. Directions are indicated with plus or minus signs, with right taken as the positive direction. See the free-body diagram in the figure above.

**Solution.** Since acceleration, mass, and the force of friction are given, we start with Newton’s second law and look for ways to find the thrust of the engines. We have defined the direction of the force and acceleration as acting “to the right,” so we need to consider only the magnitudes of these quantities in the calculations. Hence we begin with

$$F_\text{net} = ma$$

where $F_\text{net}$ is the net force along the horizontal direction. We can see from the figure that the engine thrusts add, whereas friction opposes the thrust. In equation form, the net external force is

$$F_\text{net} = 4T - f$$

Substituting this into Newton’s second law gives us

$$F_\text{net} = ma = 4T - f$$

Using a little algebra, we solve for the total thrust $4T$:

$$4T = ma + f$$

Substituting known values yields

$$\begin{aligned} 4T &= ma + f \\ &= (2{,}100\ \text{kg})(49\ \text{m/s}^2) + 650\ \text{N} \end{aligned}$$

Therefore, the total thrust is

$$4T = 1.0 \times 10^{5}\ \text{N}$$

and the individual thrusts are

$$T = \frac{1.0355 \times 10^{5}\ \text{N}}{4} = 2.6 \times 10^{4}\ \text{N}$$

*Source note:* the source works the individual thrusts from the total rounded to $1.0 \times 10^{5}$ N and prints $2.5 \times 10^{4}$ N; with the digits carried each is $2.6 \times 10^{4}$ N.

**Significance.** The numbers are quite large, so the result might surprise you. Experiments such as this were performed in the early 1960s to test the limits of human endurance, and the setup was designed to protect human subjects in jet fighter emergency ejections. Speeds of 1000 km/h were obtained, with accelerations of 45 $g$’s. (Recall that $g$, acceleration due to gravity, is 9.80 m/s². When we say that acceleration is 45 $g$’s, it is $45 \times 9.8\ \text{m/s}^2$, which is approximately 440 m/s².) Although living subjects are not used anymore, land speeds of 10,000 km/h have been obtained with a rocket sled.

*Source note:* the run that reached 1000 km/h was made before the 1960s: on December 10, 1954, John Stapp rode a rocket sled to 632 miles per hour, about 1017 km/h ([Smithsonian National Air and Space Museum](https://airandspace.si.edu/stories/editorial/man-behind-high-speed-safety-standards)).

In this example, as in the preceding one, the system of interest is obvious. We see in later examples that choosing the system of interest is crucial—and the choice is not always obvious.

Newton’s second law is more than a definition; it is a relationship among acceleration, force, and mass. It can help us make predictions. Each of those physical quantities can be defined independently, so the second law tells us something basic and universal about nature.

{{< fillin
  question="A 550-kg sports car collides with a 2200-kg truck, and during the collision, the net force on each vehicle is the force exerted by the other. If the magnitude of the truck’s acceleration is 10 m/s², what is the magnitude of the sports car’s acceleration? Enter the magnitude in m/s²."
  answer="40"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$40\ \text{m/s}^2$"
  hint="Use the scalar form of Newton’s second law for each vehicle. How the forces that two objects exert on each other compare is in Section 5.5 Newton’s Third Law."
>}}

## Component Form of Newton’s Second Law

We have developed Newton’s second law and presented it as a vector equation in the box on Newton’s second law of motion above. This vector equation can be written as three component equations:

{{< equationbox >}}
$$\begin{aligned} \sum F_x &= ma_x, \\ \sum F_y &= ma_y, \text{ and} \\ \sum F_z &= ma_z \end{aligned}$$
{{< /equationbox >}}

The second law is a description of how a body responds mechanically to its environment. The influence of the environment is the net force $\vec{\mathbf{F}}_\text{net}$, the body’s response is the acceleration $\vec{\mathbf{a}}$, and the strength of the response is inversely proportional to the mass $m$. The larger the mass of an object, the smaller its response (its acceleration) to the influence of the environment (a given net force). Therefore, a body’s mass is a measure of its inertia, as we explained in [Section 5.2 Newton’s First Law](/physical-sciences/physics-1/05-newtons-laws-of-motion/02-newtons-first-law/).

**Example.** *Force on a Soccer Ball.* A 0.400-kg soccer ball is kicked across the field by a player; it undergoes acceleration given by $\vec{\mathbf{a}} = (3.00\hat{\mathbf{i}} + 7.00\hat{\mathbf{j}})\ \text{m/s}^2$. Find (a) the resultant force acting on the ball and (b) the magnitude and direction of the resultant force.

**Strategy.** The vectors in $\hat{\mathbf{i}}$ and $\hat{\mathbf{j}}$ format, which indicate force direction along the $x$-axis and the $y$-axis, respectively, are involved, so we apply Newton’s second law in vector form.

**Solution.** (a) We apply Newton’s second law:

$$\begin{aligned} \vec{\mathbf{F}}_\text{net} &= m\vec{\mathbf{a}} \\ &= (0.400\ \text{kg})(3.00\hat{\mathbf{i}} + 7.00\hat{\mathbf{j}})\ \text{m/s}^2 \\ &= (1.20\hat{\mathbf{i}} + 2.80\hat{\mathbf{j}})\ \text{N} \end{aligned}$$

(b) Magnitude and direction are found using the components of $\vec{\mathbf{F}}_\text{net}$:

$$\begin{aligned} F_\text{net} &= \sqrt{(1.20\ \text{N})^2 + (2.80\ \text{N})^2} \\ &= 3.05\ \text{N} \end{aligned}$$

and

$$\theta = \tan^{-1}\left(\frac{2.80}{1.20}\right) = 66.8^\circ$$

**Significance.** We must remember that Newton’s second law is a vector equation. In (a), we are multiplying a vector by a scalar to determine the net force in vector form. While the vector form gives a compact representation of the force vector, it does not tell us how “big” it is, or where it goes, in intuitive terms. In (b), we are determining the actual size (magnitude) of this force and the direction in which it travels.

**Example.** *Mass of a Car.* Find the mass of a car if a net force of $-600.0\hat{\mathbf{j}}\ \text{N}$ produces an acceleration of $-0.2\hat{\mathbf{j}}\ \text{m/s}^2$.

**Strategy.** Vector division is not defined, so $m = \vec{\mathbf{F}}_\text{net}/\vec{\mathbf{a}}$ cannot be performed. However, mass $m$ is a scalar, so we can use the scalar form of Newton’s second law, $m = F_\text{net}/a$.

**Solution.** We use $m = F_\text{net}/a$ and substitute the magnitudes of the two vectors: $F_\text{net}$ = 600.0 N and $a$ = 0.2 m/s². Therefore,

$$m = \frac{F_\text{net}}{a} = \frac{600.0\ \text{N}}{0.2\ \text{m/s}^2} = 3{,}000\ \text{kg}$$

**Significance.** Force and acceleration were given in the $\hat{\mathbf{i}}$ and $\hat{\mathbf{j}}$ format, but the answer, mass $m$, is a scalar and thus is not given in $\hat{\mathbf{i}}$ and $\hat{\mathbf{j}}$ form.

**Example.** *Several Forces on a Particle.* A particle of mass $m$ = 4.0 kg is acted upon by four forces of magnitudes $F_1$ = 10.0 N, $F_2$ = 40.0 N, $F_3$ = 5.0 N, and $F_4$ = 2.0 N, with the directions as shown in the free-body diagram in the figure below. What is the acceleration of the particle?

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_FourForces" kind="diagram" alt="A particle in the xy-plane, drawn as a ball, with four vectors starting at it. Vector F₁ points up and to the right, labeled 30° from a dashed horizontal line that runs to the right. Vector F₂, by far the longest, points straight down. Vector F₃ points left. Vector F₄, the shortest, points straight up." >}}
Four forces in the $xy$-plane are applied to a 4.0-kg particle.
{{< /mediafigure >}}

**Strategy.** Because this is a two-dimensional problem, we must use a free-body diagram. First, $\vec{\mathbf{F}}_1$ must be resolved into $x$- and $y$-components. We can then apply the second law in each direction.

**Solution.** We draw a free-body diagram as shown in the figure above. Now we apply Newton’s second law. We consider all vectors resolved into $x$- and $y$-components:

$$\begin{aligned} \sum F_x &= ma_x \\ F_{1x} - F_{3x} &= ma_x \\ F_1\cos 30^\circ - F_{3x} &= ma_x \\ (10.0\ \text{N})(\cos 30^\circ) - 5.0\ \text{N} &= (4.0\ \text{kg})a_x \\ a_x &= 0.92\ \text{m/s}^2 \end{aligned}$$

$$\begin{aligned} &\sum F_y = ma_y \\ &F_{1y} + F_{4y} - F_{2y} = ma_y \\ &F_1\sin 30^\circ + F_{4y} - F_{2y} = ma_y \\ &(10.0\ \text{N})(\sin 30^\circ) + 2.0\ \text{N} - 40.0\ \text{N} \\ &\quad = (4.0\ \text{kg})a_y \\ &a_y = -8.3\ \text{m/s}^2 \end{aligned}$$

Thus, the net acceleration is

$$\vec{\mathbf{a}} = (0.92\hat{\mathbf{i}} - 8.3\hat{\mathbf{j}})\ \text{m/s}^2$$

which is a vector of magnitude 8.3 m/s² directed at 276° to the positive $x$-axis.

*Source note:* the source works the magnitude of the acceleration from the components rounded to 0.92 and 8.3 and prints 8.4 m/s²; with the digits carried it is 8.3 m/s².

**Significance.** Numerous examples in everyday life can be found that involve three or more forces acting on a single object, such as cables running from the Golden Gate Bridge or a football player being tackled by three defenders. We can see that the solution of this example is just an extension of what we have already done.

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_RedCar3_img" kind="diagram" alt="A car seen from above, facing the top of the picture, with a dashed line running straight ahead from it. Two force arrows start at the front of the car. One, labeled 450.0 N, points ahead and to the right, and its angle from the dashed line is marked 30°. The other, labeled 380.0 N, points ahead and to the left, and its angle from the dashed line is marked 10°." >}}
{{< /mediafigure >}}

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A car has forces acting on it, as shown in the figure above. The mass of the car is 1000.0 kg. The road is slick, so friction can be ignored. What is the net force on the car? Take the positive $x$-axis to the right and the positive $y$-axis in the direction the car faces. Enter the net force as a vector, in newtons."
  answer="\langle 1.6\times10^{2},7.6\times10^{2}\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(1.6 \times 10^{2}\,\hat{\mathbf{i}} + 7.6 \times 10^{2}\,\hat{\mathbf{j}})\ \text{N}$"
  hint="Resolve each force into components, with a right triangle that has one leg along the dashed line."
>}}

{{< fillin
  question="A car has forces acting on it, as shown in the figure above. The mass of the car is 1000.0 kg. The road is slick, so friction can be ignored. What is the acceleration of the car? Take the positive $x$-axis to the right and the positive $y$-axis in the direction the car faces. Enter the acceleration as a vector, in m/s²."
  answer="\langle 0.16,0.76\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(0.16\hat{\mathbf{i}} + 0.76\hat{\mathbf{j}})\ \text{m/s}^2$"
  hint="Find the net force on the car, then use the vector form of Newton’s second law."
>}}

## Newton’s Second Law and Momentum

Newton actually stated his second law in terms of momentum: “The instantaneous rate at which a body’s momentum changes is equal to the net force acting on the body.” (“Instantaneous rate” implies that the derivative is involved.) This can be given by the vector equation

{{< equationbox >}}
$$\vec{\mathbf{F}}_\text{net} = \frac{d\vec{\mathbf{p}}}{dt}$$
{{< /equationbox >}}

*Source note:* the sentence in quotation marks above the boxed equation is a modern paraphrase, not a translation of Newton’s words. Law II in Andrew Motte’s translation, in the edition of 1846, reads: “The alteration of motion is ever proportional to the motive force impressed; and is made in the direction of the right line in which that force is impressed” ([Wikisource](https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_%281846%29/Axioms,_or_Laws_of_Motion)).

This means that Newton’s second law addresses the central question of motion: What causes a change in motion of an object? Momentum was described by Newton as “quantity of motion,” a way of combining both the velocity of an object and its mass. We devote Chapter 9, Linear Momentum and Collisions, to the study of momentum.

For now, it is sufficient to define *momentum* $\vec{\mathbf{p}}$ as the product of the mass of the object $m$ and its velocity $\vec{\mathbf{v}}$:

$$\vec{\mathbf{p}} = m\vec{\mathbf{v}}$$

Since velocity is a vector, so is momentum.

It is easy to visualize momentum. A train moving at 10 m/s has more momentum than one that moves at 2 m/s. In everyday life, we speak of one sports team as “having momentum” when they score points against the opposing team.

*Source note:* the comparison of the two trains holds for trains of equal mass. Momentum depends on mass as well as on velocity, so a slow train can have more momentum than a fast one of much smaller mass.

If we substitute this definition of momentum into the boxed equation above, we obtain

$$\vec{\mathbf{F}}_\text{net} = \frac{d\vec{\mathbf{p}}}{dt} = \frac{d(m\vec{\mathbf{v}})}{dt}$$

When $m$ is constant, we have

$$\vec{\mathbf{F}}_\text{net} = m\frac{d(\vec{\mathbf{v}})}{dt} = m\vec{\mathbf{a}}$$

Thus, we see that the momentum form of Newton’s second law reduces to the form given earlier in this section.

{{< callout type="info" >}}
**Interactive**

Explore the [forces at work](https://openstax.org/l/21forcesatwork) when [pulling a cart](https://openstax.org/l/21pullacart) or pushing a refrigerator, crate, or person. Put [an object on a ramp](https://openstax.org/l/21ramp) and see how it affects its motion. Engage the [simulation of forces and motion](https://openstax.org/l/21forcemotion) and see how applied forces make objects move.
{{< /callout >}}

## Summary

- An external force acts on a system from outside the system, as opposed to internal forces, which act between components within the system.
- Newton’s second law of motion says that the net external force on an object with a certain mass is directly proportional to and in the same direction as the acceleration of the object.
- Newton’s second law can also describe net force as the instantaneous rate of change of momentum. Thus, a net external force causes nonzero acceleration.

## Key terms

- **Newton’s second law of motion** — acceleration of a system is directly proportional to and in the same direction as the net external force acting on the system and is inversely proportional to its mass.

## Practice

### Distinguish between external and internal forces

{{< multiplechoice
  question="Two students push a stalled car with a driver in it. The system of interest is the car and its driver. Are the forces that the two students exert on the car external forces or internal forces?"
  answer="external forces"
  hint="Ask whether what exerts the force is part of the system of interest."
>}}
external forces
internal forces
{{< /multiplechoice >}}

{{< multiplechoice
  question="The person in a car exerts a force to hang on to the steering wheel. The system of interest is the car plus the person within it. Is this force an external force or an internal force?"
  answer="internal force"
  hint="Ask whether what exerts the force is part of the system of interest."
>}}
external force
internal force
{{< /multiplechoice >}}

### Describe Newton’s second law of motion

{{< multiplechoice
  question="A rock is thrown straight up. At the top of the trajectory, the velocity is momentarily zero. Does this imply that the force acting on the object is zero?"
  answer="no"
  hint="Recall which quantity Newton’s second law ties to the net force, and ask what that quantity is at the top of the path."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="A rock is thrown straight up. At the top of the trajectory, the velocity is momentarily zero. Does this imply that the force acting on the object is zero? Explain your answer." hint="Recall which quantity Newton’s second law ties to the net force, and ask what that quantity is at the top of the path." >}}
No. If the force were zero at this point, then there would be nothing to change the object’s momentary zero velocity. Since we do not observe the object hanging motionless in the air, the force could not be zero.
===CHECKS===
if the force were zero at this point, then there would be nothing to change the object’s momentary zero velocity
we do not observe the object hanging motionless in the air
the force could not be zero
{{< /selfcheck >}}

{{< textin
  question="Complete the sentence from the Summary, on a second way to state Newton’s second law: “Newton’s second law can also describe net force as the instantaneous rate of change of ________.”"
  answer="momentum"
  accept="quantity of motion|linear momentum"
  hint="Reread the last subsection of the body."
>}}

### Explain the dependence of acceleration on net force and mass

{{< fillin
  question="Andrea, a 63.0-kg sprinter, starts a race with an acceleration of 4.200 m/s². If the sprinter accelerates at that rate for 20.00 m and then maintains that velocity for the remainder of a 100.00-m dash, what will her time be for the race? Enter the time in seconds."
  answer="9.258"
  accept="9.259"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$9.258\ \text{s}$"
  hint="Treat the race as two stages, one at constant acceleration from rest and one at constant velocity, with the equations of Section 3.4 Motion with Constant Acceleration."
>}}

*Source note:* the answer graded here is not the one the source prints for the time of the race; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="Astronauts in orbit are apparently weightless. This means that a clever method of measuring the mass of astronauts is needed to monitor their mass gains or losses, and adjust their diet. One way to do this is to exert a known force on an astronaut and measure the acceleration produced. Suppose a net external force of 50.0 N is exerted, and an astronaut’s acceleration is measured to be 0.893 m/s². Calculate her mass. Enter the mass in kilograms."
  answer="56.0"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$56.0\ \text{kg}$"
  hint="Use the scalar form of Newton’s second law."
>}}

{{< selfcheck question="Astronauts in orbit are apparently weightless. This means that a clever method of measuring the mass of astronauts is needed to monitor their mass gains or losses, and adjust their diet. One way to do this is to exert a known force on an astronaut and measure the acceleration produced. Suppose a net external force of 50.0 N is exerted, and an astronaut’s acceleration is measured to be 0.893 m/s². By exerting a force on the astronaut, the vehicle in which she orbits experiences an equal and opposite force. Use this knowledge to find equations for the acceleration of the spaceship and for the apparent acceleration that would be measured by an observer at rest relative to the spaceship." hint="Write Newton’s second law for the spaceship as well as for the astronaut, and ask what an observer who moves with the spaceship sees." >}}
$a_\text{meas} = a_\text{astro} + a_\text{ship}$, where

$$a_\text{ship} = \frac{m_\text{astro}a_\text{astro}}{m_\text{ship}}$$
===CHECKS===
a(meas) = a(astro) + a(ship)
a(ship) = m(astro)a(astro)/m(ship)
{{< /selfcheck >}}

*Source note:* the stem of the item above leaves out eight words that the source prints by mistake.

{{< selfcheck question="Astronauts in orbit are apparently weightless. This means that a clever method of measuring the mass of astronauts is needed to monitor their mass gains or losses, and adjust their diet. One way to do this is to exert a known force on an astronaut and measure the acceleration produced. Suppose a net external force of 50.0 N is exerted, and an astronaut’s acceleration is measured to be 0.893 m/s². By exerting a force on the astronaut, the vehicle in which she orbits experiences an equal and opposite force. Discuss how this would affect the measurement of the astronaut’s acceleration. Propose a method by which recoil of the vehicle is avoided." hint="Ask which way the spaceship accelerates, and what an observer who moves with the spaceship sees. For the method, ask what makes the spaceship recoil." >}}
If the force could be exerted on the astronaut by another source (other than the spaceship), then the spaceship would not experience a recoil. When the spaceship does recoil, it accelerates in the direction opposite to the astronaut’s, so the acceleration measured from the spaceship is the sum of the magnitudes of the two accelerations. The measured acceleration is larger than the astronaut’s own acceleration, and the mass worked out from it is too small.

*Source note:* the last two sentences of the answer are added here; the source’s answer does not say how the recoil affects the measurement.
===CHECKS===
if the force could be exerted on the astronaut by another source (other than the spaceship), then the spaceship would not experience a recoil
when the spaceship does recoil, it accelerates in the direction opposite to the astronaut’s
the acceleration measured from the spaceship is the sum of the magnitudes of the two accelerations
the measured acceleration is larger than the astronaut’s own acceleration
the mass worked out from it is too small
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_RocketSld1" kind="diagram" alt="A rocket sled on a track, facing right, drawn with flames behind the four rockets at its back end. Vector f, in front of the nose, points left. Under the sled, vector N points up and vector w points down, equal in length." >}}
{{< /mediafigure >}}

*Source note:* the drawing above shows flames behind the four rockets; in the exercise below it the rockets are off.

{{< fillin
  question="The rocket sled shown in the figure above accelerates opposite to the motion at a rate of 196 m/s². What force is necessary to produce this acceleration opposite to the motion? Assume that the rockets are off. The mass of the system is $2.10 \times 10^{3}$ kg. Enter the magnitude of the force in newtons."
  answer="4.12\times10^{5}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.12 \times 10^{5}\ \text{N}$"
  hint="Use the scalar form of Newton’s second law."
>}}

{{< fillin
  question="What is the acceleration opposite to the motion of the rocket sled if it comes to rest in 1.10 s from a speed of 1000.0 km/h? (Such acceleration opposite to the motion caused one test subject to black out and have temporary blindness.) Enter the magnitude of the acceleration in m/s²."
  answer="253"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$253\ \text{m/s}^2$"
  hint="Convert kilometers per hour to meters per second, then use the definition of average acceleration in Section 3.3 Average and Instantaneous Acceleration."
>}}

{{< fillin
  question="A powerful motorcycle can produce an acceleration of 3.50 m/s² while traveling at 90.0 km/h. At that speed, the forces resisting motion, including friction and air resistance, total 400.0 N. (Air resistance is analogous to air friction. It always opposes the motion of an object.) What is the magnitude of the force that motorcycle exerts backward on the ground to produce its acceleration if the mass of the motorcycle with rider is 245 kg? Enter the magnitude in newtons."
  answer="1258"
  accept="1257"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$1{,}258\ \text{N}$"
  hint="Draw the free-body diagram of the motorcycle with its rider, then write Newton’s second law for the net force. How the force the motorcycle exerts on the ground compares with the force the ground exerts on the motorcycle is in Section 5.5 Newton’s Third Law."
>}}

{{< fillin
  question="A car with a mass of 1000.0 kg accelerates from 0 to 90.0 km/h in 10.0 s. The driver applies the brakes when the car is moving at 90.0 km/h, and the car comes to rest after traveling 40.0 m. What is the net force on the car during its acceleration opposite to the motion? Enter the net force in newtons, with the direction of the car’s motion as the positive direction."
  answer="-7810"
  accept="-7800"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$-7{,}810\ \text{N}$"
  hint="Convert kilometers per hour to meters per second, then use the equation of Section 3.4 Motion with Constant Acceleration that holds no time, and Newton’s second law."
>}}

*Source note:* the answer graded here is not the one the source prints for the net force; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.

{{< fillin
  question="A particle of mass 2.0 kg is acted on by a single force $\vec{\mathbf{F}}_1 = 18\hat{\mathbf{i}}$ N. What is the particle’s acceleration? Enter the acceleration as a vector, in m/s²."
  answer="\langle 9.0,0\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$9.0\hat{\mathbf{i}}\ \text{m/s}^2$"
  hint="Use the vector form of Newton’s second law."
>}}

{{< fillin
  question="A particle of mass 2.0 kg is acted on by a single force $\vec{\mathbf{F}}_1 = 18\hat{\mathbf{i}}$ N. If the particle starts at rest, how far does it travel in the first 5.0 s? Enter the distance in meters."
  answer="110"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$110\ \text{m}$"
  hint="Find the acceleration from Newton’s second law, then use the equation for position in Section 3.4 Motion with Constant Acceleration."
>}}

{{< mediafigure src="physics-1/CNX_UPhysics_05_03_BodyMass1_img" kind="diagram" alt="A ball labeled m above and to the right of the origin of a pair of axes, x to the right and y up. Three force arrows start at the ball: one points right and is labeled 10.0 i hat N, one points left and is labeled −2.0 i hat N, and one points down and is labeled −4.0 j hat N." >}}
{{< /mediafigure >}}

{{< fillin
  question="Find the acceleration of the body of mass 5.0 kg shown in the figure above. Enter the acceleration as a vector, in m/s²."
  answer="\langle 1.6,-0.80\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$(1.6\hat{\mathbf{i}} - 0.80\hat{\mathbf{j}})\ \text{m/s}^2$"
  hint="Find the net force along each axis, then use the component form of Newton’s second law."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 5.3: Newton’s Second Law](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, its axis letters and quantity symbols set as math in running text, and digit-grouping commas added to the four-digit numbers inside math; its two boxed equations kept in boxes, the three component equations of the first set on rows of their own, with the letters of the components, which the source prints bold, set as ordinary symbols; parentheses added around each sum of components that a unit follows; its titled box kept as a box with its title; long displays broken into aligned rows, the magnitude and the direction in the soccer-ball example and the *x*- and *y*-equations in the example on several forces each set as two displays; numbered references to equations and figures replaced by descriptions, and each reference to another section of this chapter linked to that section’s page, with Section 6.2 named for “the next chapter” and linked to its page, and Chapter 9 named by its number; the section meant for the canceling of internal forces corrected, with a Source note; the example meant for the weight and the normal force named, where the source says “the next example,” with a Source note; the thrust of each rocket in the rocket-sled example and the magnitude of the acceleration in the example on several forces corrected, each with a Source note; the thrust worked from the total with its digits carried; Source notes added on the muscular forces within the students’ bodies, the forces on the lawn mower, the date of the rocket-sled run, Newton’s own wording of his second law, the comparison of the two trains, and the name and the mass of the *Titanic*; the six worked examples set as prose, each with its Strategy, Solution, and Significance; a stray period dropped from the question of the example on several forces; the simulation given as a link; the six figures of the body, the one of the last Check Your Understanding exercise, and the two of the end-of-section exercises re-encoded as WebP, with alt text written from the artwork and one extended description; the three Check Your Understanding exercises carried as four fill-ins at their source positions, without their label, their printed answers serving as the keys rather than appearing as text, with a line on how to type a vector above the first vector item; the nine end-of-section exercises the source keys (one Conceptual Question and eight Problems) carried in the interactive Practice block as 13 items (nine fill-ins, one multiple-choice item, and three self-checks), and the 10 exercises without a printed answer omitted; the Conceptual Question asked as a choice, without its “Explain your answer,” and then as a self-check that keeps it; an exercise with several parts divided into one item for each, every stem keeping the givens it needs; “shown below” in three stems replaced by “shown in the figure above”; the references to the preceding problem in the sprinter exercise and in the exercise on the braking car replaced by that problem’s first sentence; a sentence added after each fill-in stem naming what to enter, with the positive direction for the net force on the braking car; a sentence naming the axes added to both questions about the car on a slick road; the magnitude alone asked for the force and the acceleration of the rocket sled, where the source’s answers print no direction; eight words the source prints by mistake left out of the stem of the self-check on the equations for the spaceship’s acceleration and the measured acceleration, with a Source note; two sentences on the measurement added to the model answer of the self-check after it, with a note in it; Source notes added on two drawings, one after the solution of the example on the car at constant speed and accelerating, whose figure draws the two force arrows of part (b) the same length, and one under the drawing of the rocket sled with its rockets off, which shows flames; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s keys for the sprinter’s time and for the net force on the braking car corrected, each with a Source note; and three items added, two multiple-choice items on sentences of the Force and Acceleration subsection, for the objective the source keys no end-of-section exercise for, and one text-recall item, a cloze on a sentence of the Summary’s last point, for the body’s last subsection, which no keyed exercise reaches.</small>
