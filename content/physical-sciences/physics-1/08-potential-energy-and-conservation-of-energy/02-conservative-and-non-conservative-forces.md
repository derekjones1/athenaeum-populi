---
title: Conservative and Non-Conservative Forces
description: >-
  Conservative and non-conservative forces, the path independence of the work
  a conservative force does, the condition its components satisfy, and the
  force found from the derivative of the potential energy — adapted from
  OpenStax University Physics Volume 1, Section 8.2.
source_section: "8.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Characterize a conservative force in several different ways
- Specify mathematical conditions that must be satisfied by a conservative force and its components
- Relate the conservative force between particles of a system to the potential energy of the system
- Calculate the components of a conservative force in various cases
{{< /callout >}}

In the interactions we considered in the chapter on potential energy and conservation of energy ([Section 8.1 Potential Energy of a System](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system/)), any transition between kinetic and potential energy did not change the total energy of the system. This was path independent, meaning that we can start and stop at any two points in the problem, and the total energy of the system—kinetic plus potential—at these points are equal to each other. This is characteristic of a **conservative force**. We dealt with conservative forces in the preceding section ([Section 8.1 Potential Energy of a System](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system/)), such as the gravitational force and spring force. When comparing the motion of the football in the figure of the football’s path in that section, the total energy of the system never changes, even though the gravitational potential energy of the football increases, as the ball rises relative to ground and falls back to the initial gravitational potential energy when the football player catches the ball. **Non-conservative forces** and the work that they do are path dependent. Dissipative forces such as friction or air resistance, for example, are non-conservative. These forces take energy away from the system as the system progresses; energy that you can’t get back. Push-pull forces are also generally non-conservative. Imagine pushing a merry-go-round. The total work done in returning to the starting point depends on how many revolutions are completed, and therefore the total energy at that location is not constant.

*Source note:* that the total energy stays constant and that the work done is independent of the path are two different statements; the box below gives the definition of a conservative force.

{{< titledbox title="Conservative Force" >}}
The work done by a conservative force is independent of the path; in other words, the work done by a conservative force is the same for any path connecting two points:

$$\begin{aligned} W_{AB,\text{path-1}} &= \int\limits_{AB,\text{path-1}} \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} \\[6pt] = W_{AB,\text{path-2}} &= \int\limits_{AB,\text{path-2}} \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} \end{aligned}$$

The work done by a non-conservative force depends on the path taken.

Equivalently, a force is conservative if the work it does around any closed path is zero:

$$W_\text{closed path} = \oint \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} = 0$$
{{< /titledbox >}}

[In the second equation of the box above, we use the notation of a circle in the middle of the integral sign for a line integral over a closed path, a notation found in most physics and engineering texts.] The two equations of the box are equivalent because any closed path is the sum of two paths: the first going from $A$ to $B$, and the second going from $B$ to $A$. The work done going along a path from $B$ to $A$ is the negative of the work done going along the same path from $A$ to $B$, where $A$ and $B$ are any two points on the closed path:

$$\begin{aligned} 0 &= \oint \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} \\[6pt] &= \int\limits_{AB,\text{path-1}} \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} + \int\limits_{BA,\text{path-2}} \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} \\[6pt] &= \int\limits_{AB,\text{path-1}} \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} - \int\limits_{AB,\text{path-2}} \vec{\mathbf{F}}_\text{cons} \cdot d\vec{\mathbf{r}} \\[6pt] &= 0 \end{aligned}$$

You might ask how we go about proving whether or not a force is conservative, since the definitions involve any and all paths from $A$ to $B$, or any and all closed paths, but to do the integral for the work, you have to choose a particular path. One answer is that the work done is independent of path if the infinitesimal work $\vec{\mathbf{F}} \cdot d\vec{\mathbf{r}}$ is an **exact differential**, the way the infinitesimal net work was equal to the exact differential of the kinetic energy, $dW_\text{net} = m\vec{\mathbf{v}} \cdot d\vec{\mathbf{v}} = d\frac{1}{2}mv^2$, when we derived the work-energy theorem in [Section 7.3 Work-Energy Theorem](/physical-sciences/physics-1/07-work-and-kinetic-energy/03-work-energy-theorem/). There are mathematical conditions that you can use to test whether the infinitesimal work done by a force is an exact differential, and the force is conservative. These conditions only involve differentiation and are thus relatively easy to apply. In two dimensions, the condition for $\vec{\mathbf{F}} \cdot d\vec{\mathbf{r}} = F_x\,dx + F_y\,dy$ to be an exact differential is

{{< equationbox >}}
$$\frac{dF_x}{dy} = \frac{dF_y}{dx}$$
{{< /equationbox >}}

You may recall that the work done by the force in the example “Work Done by a Variable Force over a Curved Path” in [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/) depended on the path. For that force,

$$F_x = (5\ \text{N/m})y \text{ and } F_y = (10\ \text{N/m})x$$

Therefore,

$$\begin{aligned} (dF_x/dy) &= 5\ \text{N/m} \\ &\ne (dF_y/dx) = 10\ \text{N/m} \end{aligned}$$

which indicates it is a non-conservative force. Can you see what you could change to make it a conservative force?

{{< mediafigure src="physics-1/CNX_UPhysics_08_02_Grinding" kind="photo" eager="true" alt="A close view of a worker in a dark blue shirt pressing a hand-held power tool against the edge of a worn steel frame with chipped yellow paint. At the end of the tool’s metal body, a thin dark disk seen nearly edge-on touches the steel, and streaks of orange sparks fly from it." >}}
A grinding wheel applies a non-conservative force, because the work done depends on how many rotations the wheel makes, so it is path-dependent. (credit: modification of work by Grantez Stephens, U.S. Navy)
{{< /mediafigure >}}

**Example.** *Conservative or Not?* Which of the following two-dimensional forces are conservative and which are not? Assume $a$ and $b$ are constants with appropriate units:

(a) $axy^3\hat{\mathbf{i}} + ayx^3\hat{\mathbf{j}}$, (b) $a[(y^2/x)\hat{\mathbf{i}} + 2y\ln(x/b)\hat{\mathbf{j}}]$, (c) $\frac{ax\hat{\mathbf{i}} + ay\hat{\mathbf{j}}}{x^2 + y^2}$

**Strategy.** Apply the condition stated in the boxed equation above, namely, using the derivatives of the components of each force indicated. If the derivative of the $y$-component of the force with respect to $x$ is equal to the derivative of the $x$-component of the force with respect to $y$, the force is a conservative force, which means the path taken for potential energy or work calculations always yields the same results.

**Solution.** (a) We have

$$\frac{dF_x}{dy} = \frac{d(axy^3)}{dy} = 3axy^2$$

and

$$\frac{dF_y}{dx} = \frac{d(ayx^3)}{dx} = 3ayx^2$$

so this force is non-conservative.

(b) We have

$$\frac{dF_x}{dy} = \frac{d(ay^2/x)}{dy} = \frac{2ay}{x}$$

and

$$\frac{dF_y}{dx} = \frac{d(2ay\ln(x/b))}{dx} = \frac{2ay}{x}$$

so this force is conservative.

(c) We have

$$\begin{aligned} \frac{dF_x}{dy} &= \frac{d(ax/(x^2 + y^2))}{dy} = -\frac{ax(2y)}{(x^2 + y^2)^2} \\[6pt] &= \frac{dF_y}{dx} = \frac{d(ay/(x^2 + y^2))}{dx} \end{aligned}$$

again conservative.

**Significance.** The conditions in the boxed equation above are derivatives as functions of a single variable; in three dimensions, similar conditions exist that involve more derivatives.

{{< fillin
  question="A two-dimensional, conservative force is zero on the $x$- and $y$-axes, and satisfies the condition $(dF_x/dy) = (dF_y/dx) = (4\ \text{N/m}^3)xy$. What is the magnitude of the force at the point $x = y = 1$ m? Enter the magnitude of the force in newtons."
  answer="2.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.8\ \text{N}$"
  hint="Each component of the force is an integral of the condition, and the force on the axes fixes the constant of integration. The magnitude comes from the two components."
>}}

Before leaving this section, we note that non-conservative forces do not have potential energy associated with them. There is always a conservative force associated with every potential energy. We have seen that potential energy is defined in relation to the work done by conservative forces. This relation, the equation for the potential energy difference in [Section 8.1 Potential Energy of a System](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system/), involved an integral for the work; starting with the force and displacement, you integrated to get the work and the change in potential energy. However, integration is the inverse operation of differentiation; you could equally well have started with the potential energy and taken its derivative, with respect to displacement, to get the force. The infinitesimal increment of potential energy is the negative of the dot product of the force and the infinitesimal displacement,

$$dU = -\vec{\mathbf{F}} \cdot d\vec{\mathbf{l}} = -F_l\,dl$$

*Source note:* in the sentence before this equation, the source leaves out the words “the negative of”, which the equation shows.

Here, we chose to represent the displacement in an arbitrary direction by $d\vec{\mathbf{l}}$, so as not to be restricted to any particular coordinate direction. We also expressed the dot product in terms of the magnitude of the infinitesimal displacement and the component of the force in its direction. Both these quantities are scalars, so you can divide by $dl$ to get

{{< equationbox >}}
$$F_l = -\frac{dU}{dl}$$
{{< /equationbox >}}

This equation gives the relation between force and the potential energy associated with it. In words, the component of a conservative force, in a particular direction, equals the negative of the derivative of the corresponding potential energy, with respect to a displacement in that direction. For one-dimensional motion, say along the $x$-axis, this equation gives the entire vector force, $\vec{\mathbf{F}} = F_x\hat{\mathbf{i}} = -\frac{\partial U}{\partial x}\hat{\mathbf{i}}$.

In two dimensions,

$$\begin{aligned} \vec{\mathbf{F}} &= F_x\hat{\mathbf{i}} + F_y\hat{\mathbf{j}} \\[6pt] &= -\left(\frac{\partial U}{\partial x}\right)\hat{\mathbf{i}} - \left(\frac{\partial U}{\partial y}\right)\hat{\mathbf{j}} \end{aligned}$$

From this equation, you can see why the boxed equation that relates the derivatives of the two components is the condition for the work to be an exact differential, in terms of the derivatives of the components of the force. In general, a partial derivative notation is used. If a function has many variables in it, the derivative is taken only of the variable the partial derivative specifies. The other variables are held constant. In three dimensions, you add another term for the $z$-component, and the result is that the force is the negative of the gradient of the potential energy. However, we won’t be looking at three-dimensional examples just yet.

*Source note:* where the paragraph above names the boxed equation that relates the derivatives of the two components, the source points to the equation for $F_l$ instead, which holds no derivative of a component.

**Example.** *Force due to a Quartic Potential Energy.* The potential energy for a particle undergoing one-dimensional motion along the $x$-axis is

$$U(x) = \frac{1}{4}cx^4$$

where $c$ = 8 N/m³. Its total energy at $x = 0$ is 2 J, and it is not subject to any non-conservative forces. Find (a) the positions where its kinetic energy is zero and (b) the forces at those positions.

**Strategy.** (a) We can find the positions where $K = 0$, so the potential energy equals the total energy of the given system. (b) Using the equation for $F_l$ in the box above, we can find the force evaluated at the positions found from the previous part, since the mechanical energy is conserved.

**Solution.** (a) The total energy of the system of 2 J equals the quartic elastic energy as given in the problem,

$$2\ \text{J} = \frac{1}{4}(8\ \text{N/m}^3)x_\text{f}^4$$

Solving for $x_\text{f}$ results in $x_\text{f}$ = ±1 m.

(b) From the equation for $F_l$ in the box above,

$$F_x = -dU/dx = -cx^3$$

Thus, evaluating the force at ±1 m, we get

$$\vec{\mathbf{F}} = -(8\ \text{N/m}^3)(\pm 1\ \text{m})^3\hat{\mathbf{i}} = \mp 8\ \text{N}\,\hat{\mathbf{i}}$$

At both positions, the magnitude of the forces is 8 N and the directions are toward the origin, since this is the potential energy for a restoring force.

*Source note:* the source prints the result for the force with its two signs in the order ±; here they stand in the order that the positions ±1 m give.

**Significance.** Finding the force from the potential energy is mathematically easier than finding the potential energy from the force, because differentiating a function is generally easier than integrating one.

{{< fillin
  question="Find the forces on the particle in the example above when its kinetic energy is 1.0 J at $x = 0$. (The constant $c$ in the example above is 8 N/m³.) Find them where its kinetic energy is zero. Enter the magnitude of the force in newtons."
  answer="4.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.8\ \text{N}$"
  hint="Find where the potential energy equals the total energy, then use the relation between the force and the derivative of the potential energy."
>}}

{{< multiplechoice
  question="Find the forces on the particle in the example above when its kinetic energy is 1.0 J at $x = 0$. Find them where its kinetic energy is zero. Are they directed toward the origin or away from the origin?"
  answer="toward the origin"
  hint="Find where the potential energy equals the total energy, then use the relation between the force and the derivative of the potential energy."
>}}
toward the origin
away from the origin
{{< /multiplechoice >}}

## Summary

- A conservative force is one for which the work done is independent of path. Equivalently, a force is conservative if the work done over any closed path is zero.
- A non-conservative force is one for which the work done depends on the path.
- For a conservative force, the infinitesimal work is an exact differential. This implies conditions on the derivatives of the force’s components.
- The component of a conservative force, in a particular direction, equals the negative of the derivative of the potential energy for that force, with respect to a displacement in that direction.

## Key terms

- **conservative force** — force that does work independent of path.
- **exact differential** — is the total differential of a function and requires the use of partial derivatives if the function involves more than one dimension.
- **non-conservative force** — force that does work that depends on path.

## Practice

### Characterize a conservative force in several different ways

{{< multiplechoice
  question="When a merry-go-round is pushed and returns to its starting point, the total work done depends on how many revolutions are completed. Is the force of the push conservative or non-conservative?"
  answer="non-conservative"
  hint="Compare the case with what the box on conservative forces says about work."
>}}
conservative
non-conservative
{{< /multiplechoice >}}

{{< selfcheck question="What is the physical meaning of a non-conservative force?" hint="Recall what the opening of this section says about friction and air resistance." >}}
A force that takes energy away from the system that can’t be recovered if we were to reverse the action. More generally, the work of a non-conservative force changes the mechanical energy of the system, taking energy away as friction does or adding energy as a push does, and that work depends on the path.

*Source note:* the source’s answer is the first sentence alone; the second sentence is added here.
===CHECKS===
the work of a non-conservative force changes the mechanical energy of the system
that work depends on the path
{{< /selfcheck >}}

{{< selfcheck question="An external force acts on a particle during a trip from one point to another and back to that same point. This particle is only affected by conservative forces. Does this particle’s kinetic energy and potential energy change as a result of this trip?" hint="Consider the work done over the whole trip, and what the change in kinetic energy depends on." >}}
The change in kinetic energy is the net work. Since conservative forces are path independent, when you are back to the same point the kinetic and potential energies are exactly the same as the beginning. During the trip the total energy is conserved, but both the potential and kinetic energy change.
===CHECKS===
conservative forces are path independent
when you are back to the same point the kinetic and potential energies are exactly the same as the beginning
{{< /selfcheck >}}

### Specify mathematical conditions that must be satisfied by a conservative force and its components

{{< textin
  question="Complete the sentence from the Summary, on the work done over a very small displacement: “For a conservative force, the infinitesimal work is an ________.”"
  answer="exact differential"
  accept="total differential"
  hint="Reread the part of the body that asks how to prove whether or not a force is conservative."
>}}

{{< multiplechoice
  question="At every point of the plane, the derivative of the $y$-component of a certain two-dimensional force with respect to $x$ is equal to the derivative of its $x$-component with respect to $y$. Is the force conservative or non-conservative?"
  answer="conservative"
  hint="Find the boxed equation that relates the derivatives of the two components, and ask what it is a test for."
>}}
conservative
non-conservative
{{< /multiplechoice >}}

### Relate the conservative force between particles of a system to the potential energy of the system

{{< fillin
  question="A force $F(x) = (-5.0x^2 + 7.0x)$ N acts on a particle. How much work does the force do on the particle as it moves from $x$ = 2.0 m to $x$ = 5.0 m? Enter the work in joules."
  answer="-120"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$-120\ \text{J}$"
  hint="Use the definition of the work done by a force that varies with position, an integral over the displacement, from Section 7.1 Work."
>}}

{{< fillin
  question="A particle of mass 2.0 kg moves under the influence of the force $F(x) = (-5x^2 + 7x)$ N. If its speed at $x$ = −4.0 m is $v$ = 20.0 m/s, what is its speed at $x$ = 4.0 m? Enter the speed in m/s."
  answer="14"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$14\ \text{m/s}$"
  hint="Find the work the force does between the two positions, then use the theorem of Section 7.3 Work-Energy Theorem."
>}}

### Calculate the components of a conservative force in various cases

{{< fillin
  question="The potential energy function for either one of the two atoms in a diatomic molecule is often approximated by $U(x) = a/x^{12} - b/x^6$ where $x$ is the distance between the atoms. At what distance of separation does the potential energy have a local minimum (not at $x = \infty$)? Take $a$ and $b$ to be positive. Enter the distance in terms of $a$ and $b$."
  answer="\left(\frac{2a}{b}\right)^{1/6}"
  accept="\left(\frac{b}{2a}\right)^{-1/6}"
  answerDisplay="$\left(\frac{2a}{b}\right)^{1/6}$"
  hint="Start from the derivative of the potential energy with respect to $x$, and from its relation to the force in the equation for $F_l$ above."
>}}

{{< fillin
  question="The potential energy function for either one of the two atoms in a diatomic molecule is often approximated by $U(x) = a/x^{12} - b/x^6$ where $x$ is the distance between the atoms. At what distance of separation does the potential energy have a local minimum (not at $x = \infty$)? What is the force on an atom at this separation? Take $a$ and $b$ to be positive. Enter the force in newtons."
  answer="0"
  answerForm="whole-number"
  answerDisplay="$0\ \text{N}$"
  hint="Start from the derivative of the potential energy with respect to $x$, and from its relation to the force in the equation for $F_l$ above."
>}}

{{< fillin
  question="The potential energy function for either one of the two atoms in a diatomic molecule is often approximated by $U(x) = a/x^{12} - b/x^6$ where $x$ is the distance between the atoms. How does the force vary with the separation distance? Take $a$ and $b$ to be positive. Enter the force $F(x)$ in terms of $a$, $b$, and $x$."
  answer="\frac{12a}{x^{13}}-\frac{6b}{x^{7}}"
  answerDisplay="$\frac{12a}{x^{13}} - \frac{6b}{x^{7}}$"
  hint="Start from the derivative of the potential energy with respect to $x$, and from its relation to the force in the equation for $F_l$ above."
>}}

*Source note:* the answer graded here is not the one the source prints for how the force varies with the separation distance; the source’s value does not follow from the stem’s data.

---

<small>This section is adapted from [University Physics Volume 1, Section 8.2: Conservative and Non-Conservative Forces](https://openstax.org/books/university-physics-volume-1/pages/8-2-conservative-and-non-conservative-forces) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its two boxed equations kept in boxes; its titled box kept as a box with its title; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the symbols of quantities set as math in running text; four long displays broken onto separate rows; the two worked examples set as prose, with the parts the source titles; the derivatives in the Solution of the first example set as displays, with a lead-in added to each of its three parts; the vector force in the one-dimensional and two-dimensional relations to the potential energy set with an arrow, where the source prints a bar; one verb corrected to agree with its subject in the sentence on one-dimensional motion; numbered references to equations, a figure, and the worked examples replaced by descriptions, and each reference to another section of this book linked to that section’s page; the two Check Your Understanding exercises carried as three items (two fill-ins and one multiple-choice item) at their source positions, without their label, with a sentence added after each fill-in stem naming the quantity to enter, their printed answers serving as the keys rather than appearing as text; the exercise on the forces on the particle carried as one item for the size and one for the direction, with a sentence added to both saying where to find the forces, the constant from the worked example given in parentheses on the first, and a question naming the two directions added to the second; the worked example before them answers the question on the direction for another energy, and both remain as the source has them; the five end-of-section exercises the source keys (two Conceptual Questions and three Problems) adapted into the interactive Practice block as seven items (five fill-ins and two self-checks), with a sentence added after each fill-in stem naming what to enter, and the five exercises without a printed answer omitted; the exercise on the diatomic molecule carried as one item for each lettered part, the second repeating the question of the first, with a sentence added to each saying that the two constants are positive; the key for how the force between the atoms varies with their separation corrected, with a Source note; a sentence added to the model answer on the meaning of a non-conservative force, with a Source note; the sentence on the infinitesimal increment of potential energy, the equation named in the paragraph on partial derivatives, and the order of the signs in the last result of the second example corrected, each with a Source note; a Source note added on the total energy and the path in the opening paragraph; three items added where the source’s keyed exercises leave an objective short: a multiple-choice item on the merry-go-round of the opening paragraph, placed first in its group because a model answer below it would give it away, a text-recall item on a sentence of the Summary, and a multiple-choice item on the rule in the Strategy of the first example; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; and the one figure re-encoded as WebP, with alt text written from the artwork.</small>
