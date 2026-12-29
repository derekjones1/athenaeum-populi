---
title: Newton’s Third Law
description: >-
  Newton’s third law of motion, action and reaction forces, thrust, and
  choosing a system to solve problems of motion — adapted from OpenStax
  University Physics Volume 1, Section 5.5.
source_section: "5.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- State Newton’s third law of motion
- Identify the action and reaction forces in different situations
- Apply Newton’s third law to define systems and solve problems of motion
{{< /callout >}}

We have thus far considered force as a push or a pull; however, if you think about it, you realize that no push or pull ever occurs by itself. When you push on a wall, the wall pushes back on you. This brings us to **Newton’s third law**.

{{< titledbox title="Newton’s Third Law of Motion" >}}
Whenever one body exerts a force on a second body, the first body experiences a force that is equal in magnitude and opposite in direction to the force that it exerts. Mathematically, if a body *A* exerts a force $\vec{\mathbf{F}}$ on body *B*, then *B* simultaneously exerts a force $-\vec{\mathbf{F}}$ on *A*, or in vector equation form,

$$\vec{\mathbf{F}}_{\text{AB}} = -\vec{\mathbf{F}}_{\text{BA}}$$
{{< /titledbox >}}

Newton’s third law represents a certain symmetry in nature: Forces always occur in pairs, and one body cannot exert a force on another without experiencing a force itself. We sometimes refer to this law loosely as “action-reaction,” where the force exerted is the action and the force experienced as a consequence is the reaction. Newton’s third law has practical uses in analyzing the origin of forces and understanding which forces are external to a system.

We can readily see Newton’s third law at work by taking a look at how people move about. Consider a swimmer pushing off the side of a pool (shown in the figure below). She pushes against the wall of the pool with her feet and accelerates in the direction opposite that of her push. The wall has exerted an equal and opposite force on the swimmer. You might think that two equal and opposite forces would cancel, but they do not *because they act on different systems*. In this case, there are two systems that we could investigate: the swimmer and the wall. If we select the swimmer to be the system of interest, as in the figure, then $F_{\text{wall on feet}}$ is an external force on this system and affects its motion. The swimmer moves in the direction of this force. In contrast, the force $F_{\text{feet on wall}}$ acts on the wall, not on our system of interest. Thus, $F_{\text{feet on wall}}$ does not directly affect the motion of the system and does not cancel $F_{\text{wall on feet}}$. The swimmer pushes in the direction opposite that in which she wishes to move. The reaction to her push is thus in the desired direction. In a free-body diagram, such as the one shown in the figure below, we never include both forces of an action-reaction pair; in this case, we only use $F_{\text{wall on feet}}$, not $F_{\text{feet on wall}}$.

{{< mediafigure src="physics-1/CNX_UPhysics_05_05_Swimmer" kind="diagram" eager="true" alt="A swimmer under water, arms stretched to the left, pushes with the feet against a tiled pool wall on the right. A line labeled “System of interest” runs around the swimmer and ends at the wall. From where the feet meet the wall, a red arrow labeled vector F sub wall on feet points left, inside the line, and one labeled vector F sub feet on wall points right, into the wall and outside the line. A purple arrow labeled “Direction of acceleration” points left. At the right, a free-body diagram has three red arrows from a dot: vector F sub wall on feet to the left, vector BF up, and vector W down." >}}
When the swimmer exerts a force on the wall, she accelerates in the opposite direction; in other words, the net external force on her is in the direction opposite of $F_{\text{feet on wall}}$. This opposition occurs because, in accordance with Newton’s third law, the wall exerts a force $F_{\text{wall on feet}}$ on the swimmer that is equal in magnitude but in the direction opposite to the one she exerts on it. The line around the swimmer indicates the system of interest. Thus, the free-body diagram shows only $F_{\text{wall on feet}}$, $w$ (the gravitational force), and $BF$, which is the buoyant force of the water supporting the swimmer’s weight. The vertical forces $w$ and $BF$ cancel because there is no vertical acceleration.
{{< /mediafigure >}}

Other examples of Newton’s third law are easy to find:

- As a professor paces in front of a whiteboard, he exerts a force backward on the floor. The floor exerts a reaction force forward on the professor that causes him to accelerate forward.
- A car accelerates forward because the ground pushes forward on the drive wheels, in reaction to the drive wheels pushing backward on the ground. You can see evidence of the wheels pushing backward when tires spin on a gravel road and throw the rocks backward.
- Rockets move forward by expelling gas backward at high velocity. This means the rocket exerts a large backward force on the gas in the rocket combustion chamber; therefore, the gas exerts a large reaction force forward on the rocket. This reaction force, which pushes a body forward in response to a backward force, is called **thrust**. It is a common misconception that rockets propel themselves by pushing on the ground or on the air behind them. They actually work better in a vacuum, where they can more readily expel the exhaust gases.
- Helicopters create lift by pushing air down, thereby experiencing an upward reaction force.
- Birds and airplanes also fly by exerting force on the air in a direction opposite that of whatever force they need. For example, the wings of a bird force air downward and backward to get lift and move forward.
- An octopus propels itself in the water by ejecting water through a funnel from its body, similar to a jet ski.
- When a person pulls down on a vertical rope, the rope pulls up on the person (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_05_05_Climber" kind="diagram" alt="Two panels. Left, a photograph of a shirtless climber in a harness on a steep rock face, leaning back with both feet against the rock; a pink rope runs from above down past the climber’s hand. Right, a black silhouette of a climber in a like pose holding a vertical rope with one hand above and one hand below. Beside the rope above the hands are two red arrows: the one on the left points down and is labeled “Climber pulls down on rope,” and the one on the right points up and is labeled “Rope pulls up on climber.”" >}}
When the mountain climber pulls down on the rope, the rope pulls up on the mountain climber. (credit left: modification of work by Cristian Bortes)
{{< /mediafigure >}}

There are two important features of Newton’s third law. First, the forces exerted (the action and reaction) are always equal in magnitude but opposite in direction. Second, these forces are acting on different bodies or systems: *A*’s force acts on *B* and *B*’s force acts on *A*. In other words, the two forces are distinct forces that do not act on the same body. Thus, they do not cancel each other.

For the situation shown in the figure of the student sitting at a table, in [Section 5.1 Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/01-forces/), the third law indicates that because the chair is pushing upward on the boy with force $\vec{\mathbf{C}}$, he is pushing downward on the chair with force $-\vec{\mathbf{C}}$. Similarly, he is pushing downward with forces $-\vec{\mathbf{F}}$ and $-\vec{\mathbf{T}}$ on the floor and table, respectively. Finally, since Earth pulls downward on the boy with force $\vec{\mathbf{w}}$, he pulls upward on Earth with force $-\vec{\mathbf{w}}$. If that student were to angrily pound the table in frustration, he would quickly learn the painful lesson (avoidable by studying Newton’s laws) that the table hits back just as hard.

A person who is walking or running applies Newton’s third law instinctively. For example, the runner in the figure below pushes backward on the ground so that it pushes him forward.

{{< mediafigure src="physics-1/CNX_UPhysics_05_05_Runner" kind="diagram" alt="The same photograph of a runner facing right, the rear foot on the ground, is shown twice above a drawn strip of ground. In (a), labeled “Runner pushes back and down on ground,” a red arrow labeled vector F starts at that foot and points down and to the left. In (b), labeled “Ground pushes forward and up on runner,” a red arrow of about the same length labeled minus vector F points up and to the right, its head at the same foot." >}}
The runner experiences Newton’s third law. (a) A force is exerted by the runner on the ground. (b) The reaction force of the ground on the runner pushes him forward. (credit “runner”: modification of work by “Greenwich Photography”/Flickr)
{{< /mediafigure >}}

**Example.** *Forces on a Stationary Object.* The package in the figure below is sitting on a scale. For the scale and package at rest (i.e., not accelerating), show that the scale indicates the weight of the package.

{{< mediafigure src="physics-1/CNX_UPhysics_05_05_Package" kind="diagram" alt="A package on a scale, then two lettered drawings. In (a) the package, the scale, and Earth are drawn apart, with four vertical red arrows. Vector w points down at the package and vector S points up at it; they are labeled “Newton’s first-law pair.” Minus vector S points down at the scale, and minus vector w points up from Earth; they too are labeled “Newton’s first-law pair.” Vector S with minus vector S, and vector w with minus vector w, are each labeled “Newton’s third-law pair.” In (b) the package on the scale and the package above Earth are drawn as two separate systems." longdesc="The arrows in each drawing are about equal in length. At the far left, a package that looks like a closed envelope sits on a dial scale. Drawing (a), from top to bottom: an arrow labeled vector w points down, its head just above the package; the package; an arrow labeled vector S points up, its head just below the package; an arrow labeled minus vector S points down, its head just above the scale; the scale; and an arrow labeled minus vector w points up from the top of a globe labeled Earth. Two blue boxes read “Newton’s first-law pair”: curved black pointers run from the first to vector w and vector S, and from the second to minus vector S and minus vector w. Two pink boxes read “Newton’s third-law pair”: pointers run from the first to vector S and minus vector S, and from the second to vector w and minus vector w. Drawing (b), left: the package sits on the scale; an arrow labeled vector S starts at the bottom of the package and points up through it, and an arrow labeled minus vector S starts at the top of the scale and points down across its dial. Drawing (b), right: the package is just above the globe labeled Earth; an arrow labeled minus vector w starts at the bottom of the package and points up through it, and an arrow labeled vector w starts at the top of the globe and points down into it." >}}
(a) The forces on a package sitting on a scale, along with their reaction forces. The force $\vec{\mathbf{w}}$ is the weight of the package (the force due to Earth’s gravity) and $\vec{\mathbf{S}}$ is the force of the scale on the package. (b) Isolation of the package-scale system and the package-Earth system makes the action and reaction pairs clear.
{{< /mediafigure >}}

*Source note:* in the right-hand drawing of part (b) of the figure above, the two arrows are on the wrong bodies: the weight $\vec{\mathbf{w}}$ acts downward on the package, and $-\vec{\mathbf{w}}$ acts upward on Earth, as part (a) shows.

**Strategy.** The forces on the package are $\vec{\mathbf{S}}$, which is due to the scale, and $\vec{\mathbf{w}}$, which is due to Earth’s gravitational field. The reaction forces that the package exerts are $-\vec{\mathbf{S}}$ on the scale and $-\vec{\mathbf{w}}$ on Earth. Because the package is not accelerating, application of the second law yields

$$\vec{\mathbf{S}} + \vec{\mathbf{w}} = m\vec{\mathbf{a}} = \vec{\mathbf{0}}$$

so

$$\vec{\mathbf{S}} = -\vec{\mathbf{w}}$$

*Source note:* in the strategy above, the source writes $-\vec{\mathbf{w}}$ for the force of gravity on the package and $\vec{\mathbf{w}}$ for the reaction on Earth, and prints $\vec{\mathbf{S}} - \vec{\mathbf{w}} = m\vec{\mathbf{a}} = \vec{\mathbf{0}}$ and $\vec{\mathbf{S}} = \vec{\mathbf{w}}$. The signs here follow part (a) of the figure and the caption, in which $\vec{\mathbf{w}}$ is the weight of the package.

The scale reading indicates the magnitude of the force $\vec{\mathbf{S}}$, which is equal to the magnitude of the package’s weight.

**Significance.** The scale actually does not measure the weight of the package; it measures the force $-\vec{\mathbf{S}}$ on its surface. If the system is accelerating, $\vec{\mathbf{S}}$ and $-\vec{\mathbf{w}}$ would not be equal, as explained in Chapter 6, Applications of Newton’s Laws ([Section 6.1 Solving Problems with Newton’s Laws](/physical-sciences/physics-1/06-applications-of-newtons-laws/01-solving-problems-with-newtons-laws/)).

**Example.** *Getting Up to Speed: Choosing the Correct System.* A physics professor pushes a cart of demonstration equipment to a lecture hall (shown in the figure below). Her mass is 65.0 kg, the cart’s mass is 12.0 kg, and the equipment’s mass is 7.0 kg. Calculate the acceleration produced when the professor exerts a backward force of 150 N on the floor. All forces opposing the motion, such as friction on the cart’s wheels and air resistance, total 24.0 N.

{{< mediafigure src="physics-1/CNX_UPhysics_05_05_ProfCart" kind="diagram" alt="A professor at the left pushes a loaded two-shelf cart to the right. A closed line labeled “System 1” runs around the professor and the cart, and one inside it labeled “System 2” runs around the cart and its load alone. Red arrows show horizontal forces: at the professor’s feet, vector F sub foot to the left, in the floor, and vector F sub floor to the right; at the professor’s hand, vector F sub cart to the left and vector F sub prof to the right; and at the right, near the right-hand wheel, vector f to the left. Two free-body diagrams stand at the right, one for each system." longdesc="In the scene, the arrow labeled vector F sub foot lies below the floor line under the professor’s rear foot and points left. The arrow labeled vector F sub floor lies just above the floor line, starts at the same foot, and points right. The two are about equal in length. At the professor’s hand, where it meets the handle of the cart, vector F sub cart points left, along the arm, and vector F sub prof points right, onto the cart; these two are equal in length and about half as long as the arrows at the feet. The arrow labeled vector f points left, its head at the right-hand wheel. Free-body diagram of System 1, four arrows from one dot: vector N up, vector w down, a short vector f to the left, and a long vector F sub floor to the right. Free-body diagram of System 2, four arrows from one dot: vector N prime up, vector w prime down, a short vector f to the left, and vector F sub prof to the right, about half as long as vector F sub floor in the first diagram. In each diagram the arrows up and down are about equal in length." >}}
A professor pushes the cart with her demonstration equipment. The lengths of the arrows are proportional to the magnitudes of the forces (except for $\vec{\mathbf{f}}$, because it is too small to be drawn to scale). System 1 is appropriate for this example, because it asks for the acceleration of the entire group of objects. Only $\vec{\mathbf{F}}_{\text{floor}}$ and $\vec{\mathbf{f}}$ are external forces acting on System 1 along the line of motion. All other forces either cancel or act on the outside world. System 2 is chosen for the next example so that $\vec{\mathbf{F}}_{\text{prof}}$ is an external force and enters into Newton’s second law. The free-body diagrams, which serve as the basis for Newton’s second law, vary with the system chosen.
{{< /mediafigure >}}

*Source note:* the caption above says that the lengths of the arrows are proportional to the magnitudes of the forces; the arrows in the figure are not drawn to scale.

**Strategy.** Since they accelerate as a unit, we define the system to be the professor, cart, and equipment. This is System 1 in the figure above. The professor pushes backward with a force $F_{\text{foot}}$ of 150 N. According to Newton’s third law, the floor exerts a forward reaction force $F_{\text{floor}}$ of 150 N on System 1. Because all motion is horizontal, we can assume there is no net force in the vertical direction. Therefore, the problem is one-dimensional along the horizontal direction. As noted, friction $f$ opposes the motion and is thus in the opposite direction of $F_{\text{floor}}$. We do not include the forces $F_{\text{prof}}$ or $F_{\text{cart}}$ because these are internal forces, and we do not include $F_{\text{foot}}$ because it acts on the floor, not on the system. There are no other significant forces acting on System 1. If the net external force can be found from all this information, we can use Newton’s second law to find the acceleration as requested. See the free-body diagram in the figure.

**Solution.** Newton’s second law is given by

$$a = \frac{F_{\text{net}}}{m}$$

The net external force on System 1 is deduced from the figure above and the preceding discussion to be

$$\begin{aligned} F_{\text{net}} &= F_{\text{floor}} - f \\ &= 150\ \text{N} - 24.0\ \text{N} = 126\ \text{N} \end{aligned}$$

The mass of System 1 is

$$m = (65.0 + 12.0 + 7.0)\ \text{kg} = 84\ \text{kg}$$

These values of $F_{\text{net}}$ and $m$ produce an acceleration of

$$a = \frac{F_{\text{net}}}{m} = \frac{126\ \text{N}}{84\ \text{kg}} = 1.5\ \text{m/s}^2$$

**Significance.** None of the forces between components of System 1, such as between the professor’s hands and the cart, contribute to the net external force because they are internal to System 1. Another way to look at this is that forces between components of a system cancel because they are equal in magnitude and opposite in direction. For example, the force exerted by the professor on the cart results in an equal and opposite force back on the professor. In this case, both forces act on the same system and therefore cancel. Thus, internal forces (between components of a system) cancel. Choosing System 1 was crucial to solving this problem.

**Example.** *Force on the Cart: Choosing a New System.* Calculate the force the professor exerts on the cart in the figure above, using data from the previous example if needed.

**Strategy.** If we define the system of interest as the cart plus the equipment (System 2 in the figure above), then the net external force on System 2 is the force the professor exerts on the cart minus friction. The force she exerts on the cart, $F_{\text{prof}}$, is an external force acting on System 2. $F_{\text{prof}}$ was internal to System 1, but it is external to System 2 and thus enters Newton’s second law for this system.

**Solution.** Newton’s second law can be used to find $F_{\text{prof}}$. We start with

$$a = \frac{F_{\text{net}}}{m}$$

The magnitude of the net external force on System 2 is

$$F_{\text{net}} = F_{\text{prof}} - f$$

We solve for $F_{\text{prof}}$, the desired quantity:

$$F_{\text{prof}} = F_{\text{net}} + f$$

The value of $f$ is given, so we must calculate net $F_{\text{net}}$. That can be done because both the acceleration and the mass of System 2 are known. Using Newton’s second law, we see that

$$F_{\text{net}} = ma$$

where the mass of System 2 is 19.0 kg ($m = 12.0\ \text{kg} + 7.0\ \text{kg}$) and its acceleration was found to be $a$ = 1.5 m/s² in the previous example. Thus,

$$\begin{aligned} F_{\text{net}} &= ma \\ &= (19.0\ \text{kg})(1.5\ \text{m/s}^2) = 28.5\ \text{N} \end{aligned}$$

Now we can find the desired force:

$$\begin{aligned} F_{\text{prof}} &= F_{\text{net}} + f \\ &= 28.5\ \text{N} + 24.0\ \text{N} = 52.5\ \text{N} \end{aligned}$$

or 53 N to two significant figures.

*Source note:* the source rounds the net force on System 2 to 29 N before it uses it again. Here it is printed with the digits carried; the result, 53 N to two significant figures, is the same.

**Significance.** This force is significantly less than the 150-N force the professor exerted backward on the floor. Not all of that 150-N force is transmitted to the cart; some of it accelerates the professor. The choice of a system is an important analytical step both in solving problems and in thoroughly understanding the physics of the situation (which are not necessarily the same things).

{{< mediafigure src="physics-1/CNX_UPhysics_05_07_Blocks1_img" kind="diagram" alt="Two square blocks stand side by side on the same level, touching. The smaller block, on the left, is labeled m₁, and the larger block, on the right, is labeled m₂. A red arrow labeled vector F points to the right, its head at the left side of the smaller block." >}}
{{< /mediafigure >}}

{{< fillin
  question="Two blocks are at rest and in contact on a frictionless surface as shown in the figure above, with $m_1$ = 2.0 kg, $m_2$ = 6.0 kg, and applied force 24 N. Find the acceleration of the system of blocks. Enter the acceleration in m/s²."
  answer="3.0"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.0\ \text{m/s}^2$"
  hint="Choose the system the question names, and use Newton’s second law for it."
>}}

{{< fillin
  question="Two blocks are at rest and in contact on a frictionless surface as shown in the figure above, with $m_1$ = 2.0 kg, $m_2$ = 6.0 kg, and applied force 24 N. Suppose that the blocks are later separated. What force will give the second block, with the mass of 6.0 kg, the same acceleration as the system of blocks? Enter the magnitude of the force in newtons."
  answer="18"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$18\ \text{N}$"
  hint="Find the acceleration of the system of blocks first, then use Newton’s second law for the second block alone."
>}}

{{< callout type="info" >}}
**Interactive**

View this [video to watch examples of action and reaction](https://openstax.org/l/21actionreact).
{{< /callout >}}

{{< callout type="info" >}}
**Interactive**

View this [video to watch examples of Newton’s laws and internal and external forces](https://openstax.org/l/21NewtonsLaws).
{{< /callout >}}

## Summary

- Newton’s third law of motion represents a basic symmetry in nature, with an experienced force equal in magnitude and opposite in direction to an exerted force.
- The two equal and opposite forces of an action-reaction pair do not cancel because they act on different systems.
- Action-reaction pairs include a swimmer pushing off a wall, helicopters creating lift by pushing air down, and an octopus propelling itself forward by ejecting water from its body. Rockets, airplanes, and cars are pushed forward by a thrust reaction force.
- Choosing a system is an important analytical step in understanding the physics of a problem and solving it.

*Source note:* the source makes the second point above about any two equal and opposite forces; it holds for an action and its reaction, which act on different systems, and not for two such forces on one system.

## Key terms

- **Newton’s third law of motion** — whenever one body exerts a force on a second body, the first body experiences a force that is equal in magnitude and opposite in direction to the force that it exerts.
- **thrust** — reaction force that pushes a body forward in response to a backward force.

## Practice

### State Newton’s third law of motion

{{< textin
  question="Complete the sentence from the section’s opening, on a symmetry in nature: “Forces always occur in ________, and one body cannot exert a force on another without experiencing a force itself.”"
  answer="pairs"
  accept="action-reaction pairs"
  hint="Reread the paragraph after the statement of the law, near the start of the section."
>}}

{{< textin
  question="Complete the sentence from the Summary, on an action and its reaction: “The two equal and opposite forces … do not ________ because they act on different systems.”"
  answer="cancel"
  accept="cancel out|cancel each other|cancel each other out|cancel one another|balance|offset|counteract|neutralize"
  hint="Reread the Summary."
>}}

### Identify the action and reaction forces in different situations

{{< selfcheck question="Identify the action and reaction forces in the following situation: Earth attracts the Moon." hint="Decide which two bodies exert forces on each other, and apply Newton’s third law to them." >}}
Action: Earth pulls on the Moon, reaction: Moon pulls on Earth.
===CHECKS===
action: Earth pulls on the Moon
reaction: Moon pulls on Earth
{{< /selfcheck >}}

{{< selfcheck question="Identify the action and reaction forces in the following situation: a boy kicks a football." hint="Decide which two bodies exert forces on each other, and apply Newton’s third law to them." >}}
Action: foot applies force to ball, reaction: ball applies force to foot.
===CHECKS===
action: foot applies force to ball
reaction: ball applies force to foot
{{< /selfcheck >}}

{{< selfcheck question="Identify the action and reaction forces in the following situation: a rocket accelerates upward." hint="Decide which two bodies exert forces on each other, and apply Newton’s third law to them." >}}
Action: rocket pushes on gas, reaction: gas pushes back on rocket.
===CHECKS===
action: rocket pushes on gas
reaction: gas pushes back on rocket
{{< /selfcheck >}}

{{< selfcheck question="Identify the action and reaction forces in the following situation: a car accelerates forward." hint="Decide which two bodies exert forces on each other, and apply Newton’s third law to them." >}}
Action: car tires push backward on road, reaction: road pushes forward on tires.
===CHECKS===
action: car tires push backward on road
reaction: road pushes forward on tires
{{< /selfcheck >}}

{{< selfcheck question="Identify the action and reaction forces in the following situation: a high jumper leaps." hint="Decide which two bodies exert forces on each other, and apply Newton’s third law to them." >}}
Action: jumper pushes down on ground, reaction: ground pushes up on jumper.
===CHECKS===
action: jumper pushes down on ground
reaction: ground pushes up on jumper
{{< /selfcheck >}}

{{< selfcheck question="Identify the action and reaction forces in the following situation: a bullet is shot from a gun." hint="Decide which two bodies exert forces on each other, and apply Newton’s third law to them." >}}
Action: gun pushes forward on bullet, reaction: bullet pushes backward on gun.
===CHECKS===
action: gun pushes forward on bullet
reaction: bullet pushes backward on gun
{{< /selfcheck >}}

{{< selfcheck question="Why does an ordinary rifle recoil (kick backward) when fired?" hint="Name the force that acts on the bullet, and apply Newton’s third law to it." >}}
The rifle (the shell supported by the rifle) exerts a force to expel the bullet; the reaction to this force is the force that the bullet exerts on the rifle (shell) in opposite direction.
===CHECKS===
the rifle (the shell supported by the rifle) exerts a force to expel the bullet
the reaction to this force is the force that the bullet exerts on the rifle (shell) in opposite direction
{{< /selfcheck >}}

{{< multiplechoice
  question="The barrel of a recoilless rifle is open at both ends. Can you safely stand close behind one when it is fired?"
  answer="no"
  hint="Ask what Newton’s third law requires at each open end of the barrel."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="The barrel of a recoilless rifle is open at both ends. Describe how Newton’s third law applies when one is fired." hint="Name what is pushed forward and what is pushed backward, and apply Newton’s third law to the two." >}}
In a recoilless rifle, the shell is not secured in the rifle; hence, as the bullet is pushed to move forward, the shell is pushed to eject from the opposite end of the barrel.

*Source note:* what leaves the rear of the barrel is gas, not the case of the shell. The breech is open at the rear, and propellant gas is pushed backward out of the open breech as the projectile is pushed forward; the perforated cartridge case stays in the chamber ([Engineering Design Handbook, Recoilless Rifle Weapon Systems](https://archive.org/stream/AMCP706238RecoillessRifleWeaponSystems/AMCP%20706-238%2C%20Recoilless%20Rifle%20Weapon%20Systems_djvu.txt), U.S. Army Materiel Command, 1976).
===CHECKS===
the bullet is pushed to move forward
propellant gas is pushed backward out of the open breech
{{< /selfcheck >}}

### Apply Newton’s third law to define systems and solve problems of motion

{{< fillin
  question="What net external force is exerted on a 1100.0-kg artillery shell fired from a battleship if the shell is accelerated at $2.40 \times 10^{4}$ m/s²? Enter the net external force in newtons."
  answer="2.64\times10^{7}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.64 \times 10^{7}\ \text{N}$"
  hint="Use Newton’s second law for the shell."
>}}

{{< fillin
  question="A 1100.0-kg artillery shell fired from a battleship is accelerated at $2.40 \times 10^{4}$ m/s². What is the magnitude of the force exerted on the ship by the artillery shell? Enter the magnitude of the force in newtons."
  answer="2.64\times10^{7}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.64 \times 10^{7}\ \text{N}$"
  hint="Relate the force on the ship to the force on the shell with Newton’s third law."
>}}

{{< selfcheck question="A 1100.0-kg artillery shell fired from a battleship is accelerated at $2.40 \times 10^{4}$ m/s². What is the magnitude of the force exerted on the ship by the artillery shell, and why?" hint="Relate the force on the ship to the force on the shell with Newton’s third law." >}}
The force exerted on the ship is also $2.64 \times 10^{7}$ N because it is opposite the shell’s direction of motion. The force on the ship is equal in magnitude, by Newton’s third law, to the force that the ship exerts on the shell.

*Source note:* the source’s answer is the first sentence alone, and the reason in it gives only the direction of the force; the sentence on Newton’s third law is added here.
===CHECKS===
the force exerted on the ship is also 2.64 × 10⁷ N
the force on the ship is equal in magnitude, by Newton’s third law, to the force that the ship exerts on the shell
{{< /selfcheck >}}

{{< mediafigure src="physics-1/CNX_UPhysics_05_05_BooksA" kind="diagram" alt="Two closed books lie flat on a table labeled “Desk.” A red book with HISTORY on its cover lies on top of an orange book with PHYSICS on its spine." >}}
{{< /mediafigure >}}

{{< mediafigure src="physics-1/CNX_UPhysics_05_05_BooksB" kind="diagram" alt="Two free-body diagrams, each with red arrows drawn from a black dot. In the one headed “History book,” an arrow labeled vector F sub ph points up and an arrow labeled vector F sub eh points down. In the one headed “Physics book,” an arrow labeled vector F sub dp points up, and two arrows side by side, labeled vector F sub ep and vector F sub hp, point down. The subscripts are printed in small letters." >}}
{{< /mediafigure >}}

*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*

{{< fillin
  question="A history book is lying on top of a physics book on a desk, as shown in the figure above; a free-body diagram is also shown. The history and physics books weigh 14 N and 18 N, respectively. Identify each force on each book with a double subscript notation (for instance, the contact force of the history book pressing against physics book can be described as $\vec{\mathbf{F}}_{\text{HP}}$), and determine the value of each of these forces. Enter the force $\vec{\mathbf{F}}_{\text{EH}}$ as a vector, in newtons, with the positive $y$-axis upward."
  answer="\langle 0,-14\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-14\hat{\mathbf{j}}\ \text{N}$"
  hint="Decide which body exerts each force and which body it acts on. Then apply Newton’s second law to each book at rest, and Newton’s third law where the two books touch."
>}}

{{< fillin
  question="A history book is lying on top of a physics book on a desk, as shown in the figure above; a free-body diagram is also shown. The history and physics books weigh 14 N and 18 N, respectively. Identify each force on each book with a double subscript notation (for instance, the contact force of the history book pressing against physics book can be described as $\vec{\mathbf{F}}_{\text{HP}}$), and determine the value of each of these forces. Enter the force $\vec{\mathbf{F}}_{\text{PH}}$ as a vector, in newtons, with the positive $y$-axis upward."
  answer="\langle 0,14\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$14\hat{\mathbf{j}}\ \text{N}$"
  hint="Decide which body exerts each force and which body it acts on. Then apply Newton’s second law to each book at rest, and Newton’s third law where the two books touch."
>}}

{{< fillin
  question="A history book is lying on top of a physics book on a desk, as shown in the figure above; a free-body diagram is also shown. The history and physics books weigh 14 N and 18 N, respectively. Identify each force on each book with a double subscript notation (for instance, the contact force of the history book pressing against physics book can be described as $\vec{\mathbf{F}}_{\text{HP}}$), and determine the value of each of these forces. Enter the force $\vec{\mathbf{F}}_{\text{EP}}$ as a vector, in newtons, with the positive $y$-axis upward."
  answer="\langle 0,-18\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-18\hat{\mathbf{j}}\ \text{N}$"
  hint="Decide which body exerts each force and which body it acts on. Then apply Newton’s second law to each book at rest, and Newton’s third law where the two books touch."
>}}

{{< fillin
  question="A history book is lying on top of a physics book on a desk, as shown in the figure above; a free-body diagram is also shown. The history and physics books weigh 14 N and 18 N, respectively. Identify each force on each book with a double subscript notation (for instance, the contact force of the history book pressing against physics book can be described as $\vec{\mathbf{F}}_{\text{HP}}$), and determine the value of each of these forces. Enter the force $\vec{\mathbf{F}}_{\text{HP}}$ as a vector, in newtons, with the positive $y$-axis upward."
  answer="\langle 0,-14\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-14\hat{\mathbf{j}}\ \text{N}$"
  hint="Decide which body exerts each force and which body it acts on. Then apply Newton’s second law to each book at rest, and Newton’s third law where the two books touch."
>}}

{{< fillin
  question="A history book is lying on top of a physics book on a desk, as shown in the figure above; a free-body diagram is also shown. The history and physics books weigh 14 N and 18 N, respectively. Identify each force on each book with a double subscript notation (for instance, the contact force of the history book pressing against physics book can be described as $\vec{\mathbf{F}}_{\text{HP}}$), and determine the value of each of these forces. Enter the force $\vec{\mathbf{F}}_{\text{DP}}$ as a vector, in newtons, with the positive $y$-axis upward."
  answer="\langle 0,32\rangle"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$32\hat{\mathbf{j}}\ \text{N}$"
  hint="Decide which body exerts each force and which body it acts on. Then apply Newton’s second law to each book at rest, and Newton’s third law where the two books touch."
>}}

{{< followup >}}
{{< selfcheck question="A history book is lying on top of a physics book on a desk, as shown in the figure above; a free-body diagram is also shown. The history and physics books weigh 14 N and 18 N, respectively. Identify each force on each book with a double subscript notation (for instance, the contact force of the history book pressing against physics book can be described as $\vec{\mathbf{F}}_{\text{HP}}$), and determine the value of each of these forces, explaining the process used." hint="Take one book at a time, and say which law gives each force on it." >}}
Because the weight of the history book is the force exerted by Earth on the history book, we represent it as $\vec{\mathbf{F}}_{\text{EH}} = -14\hat{\mathbf{j}}\ \text{N}$. Aside from this, the history book interacts only with the physics book. Because the acceleration of the history book is zero, the net force on it is zero by Newton’s second law: $\vec{\mathbf{F}}_{\text{PH}} + \vec{\mathbf{F}}_{\text{EH}} = \vec{\mathbf{0}}$, where $\vec{\mathbf{F}}_{\text{PH}}$ is the force exerted by the physics book on the history book. Thus, $\vec{\mathbf{F}}_{\text{PH}} = -\vec{\mathbf{F}}_{\text{EH}} = -(-14\hat{\mathbf{j}})\ \text{N} = 14\hat{\mathbf{j}}\ \text{N}$. We find that the physics book exerts an upward force of magnitude 14 N on the history book. The physics book has three forces exerted on it: $\vec{\mathbf{F}}_{\text{EP}}$ due to Earth, $\vec{\mathbf{F}}_{\text{HP}}$ due to the history book, and $\vec{\mathbf{F}}_{\text{DP}}$ due to the desktop. Since the physics book weighs 18 N, $\vec{\mathbf{F}}_{\text{EP}} = -18\hat{\mathbf{j}}\ \text{N}$. From Newton’s third law, $\vec{\mathbf{F}}_{\text{HP}} = -\vec{\mathbf{F}}_{\text{PH}}$, so $\vec{\mathbf{F}}_{\text{HP}} = -14\hat{\mathbf{j}}\ \text{N}$. Newton’s second law applied to the physics book gives $\sum\vec{\mathbf{F}} = \vec{\mathbf{0}}$, or $\vec{\mathbf{F}}_{\text{DP}} + \vec{\mathbf{F}}_{\text{EP}} + \vec{\mathbf{F}}_{\text{HP}} = \vec{\mathbf{0}}$, so $\vec{\mathbf{F}}_{\text{DP}} = -(-18\hat{\mathbf{j}}) - (-14\hat{\mathbf{j}}) = 32\hat{\mathbf{j}}\ \text{N}$. The desk exerts an upward force of 32 N on the physics book. To arrive at this solution, we apply Newton’s second law twice and Newton’s third law once.
===CHECKS===
the weight of the history book is the force exerted by Earth on the history book
the net force on it is zero by Newton’s second law
the physics book exerts an upward force of magnitude 14 N on the history book
the physics book has three forces exerted on it
the desk exerts an upward force of 32 N on the physics book
we apply Newton’s second law twice and Newton’s third law once
{{< /selfcheck >}}
{{< /followup >}}

---

<small>This section is adapted from [University Physics Volume 1, Section 5.5: Newton’s Third Law](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its titled box kept as a box with its title; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the symbols of quantities set as math in running text; the three worked examples set as prose, with the parts the source titles; in the example on the package, the signs of the weight and of its reaction corrected in the strategy and its two equations, with a Source note; in the example on the force on the cart, the net force printed with its carried digits, with a Source note; three long displays broken onto separate rows; notes added under the figure of the package, on the arrows in one drawing, and under the figure of the professor, on the lengths of the arrows; the second point of the Summary limited to an action and its reaction, with a Source note; numbered references to figures replaced by descriptions, “shown below” in the exercises changed to “shown in the figure above”, and the figure of the student named with its section, Section 5.1, and linked to that section’s page; the reference to the chapter on applications of Newton’s laws given with its number and followed by the section meant, linked to its page; the links to the two videos placed on the words that describe them; the one Check Your Understanding question adapted as two fill-ins at its source position, without its label, its printed answers serving as the keys rather than appearing as text; the four end-of-section exercises the source keys (two Conceptual Questions and two Problems) adapted into the interactive Practice block as seven fill-ins, 10 self-checks, and one multiple-choice item, one item per lettered part and per quantity asked, and the three exercises without a printed answer omitted; a sentence added after each fill-in stem naming what to enter, with the direction of the $y$-axis for the forces on the two books, and a line on how to type a vector above the first vector item; the lead-in of the exercise on action and reaction restated in the singular for each situation; the lettered parts of the Check Your Understanding question and of the exercises on the recoilless rifle and on the artillery shell restated with the data they use from an earlier part; the words that ask for a reason left out of the fill-in on the force on the ship, and those that ask for the process left out of the fill-ins on the two books, each asked in the self-check that follows them; the magnitude alone asked for the force on the second block, where the source’s answer prints no direction; the multiple-choice item on the recoilless rifle placed before the self-check on the same rifle, which comes first in the source; a sentence that gives the reason added to the model answer on the force on the ship, with a note in it; a note added in the model answer on the recoilless rifle; the self-check on the process appears once the item before it is answered correctly; capitals and periods added to the model answers; two text-recall items added to the first objective, which no keyed exercise tests, one on a sentence of the section’s opening and one on a sentence of the Summary, shortened; and the eight figures re-encoded as WebP, with alt text written from the artwork and two extended descriptions.</small>
