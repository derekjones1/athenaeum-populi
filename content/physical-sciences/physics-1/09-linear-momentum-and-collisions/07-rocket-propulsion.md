---
title: Rocket Propulsion
description: >-
  Conservation of momentum for a system whose mass changes, the rocket
  equation, the thrust and acceleration of a spacecraft, and the change of
  velocity of a rocket launched against gravity — adapted from OpenStax
  University Physics Volume 1, Section 9.7.
source_section: "9.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the application of conservation of momentum when the mass changes with time, as well as the velocity
- Calculate the speed of a rocket in empty space, at some time, given initial conditions
- Calculate the speed of a rocket in Earth’s gravity field, at some time, given initial conditions
{{< /callout >}}

Now we deal with the case where the mass of an object is changing. We analyze the motion of a rocket, which changes its velocity (and hence its momentum) by ejecting burned fuel gases, thus causing it to accelerate in the opposite direction of the velocity of the ejected fuel (see the photograph below). Specifically: A fully fueled rocket ship in deep space has a total mass $m_0$ (this mass includes the initial mass of the fuel). At some moment in time, the rocket has a velocity $\vec{\mathbf{v}}$ and mass $m$; this mass is a combination of the mass of the empty rocket and the mass of the remaining unburned fuel it contains. (We refer to $m$ as the “instantaneous mass” and $\vec{\mathbf{v}}$ as the “instantaneous velocity.”) The rocket accelerates by burning the fuel it carries and ejecting the burned exhaust gases. If the burn rate of the fuel is constant, and the velocity at which the exhaust is ejected is also constant, what is the change of velocity of the rocket as a result of burning all of its fuel?

{{< mediafigure src="physics-1/CNX_UPhysics_09_07_Shuttle" kind="photo" eager="true" alt="The space shuttle just above its launch pad, beside a steel launch tower on the left. The white orbiter, nose up, with “USA” on one wing, is mounted on a taller white fuel tank with a pointed top. A slim white booster stands on either side of the tank. Bright white and yellow flames stream down below the shuttle, and thick clouds of smoke billow out to the left and right." >}}
The space shuttle had a number of reusable parts. Solid fuel boosters on either side were recovered and refueled after each flight, and the entire orbiter returned to Earth for use in subsequent flights. The large liquid fuel tank was expended. The space shuttle was a complex assemblage of technologies, employing both solid and liquid fuel, and pioneering ceramic tiles as reentry heat shields. As a result, it permitted multiple launches as opposed to single-use rockets. (credit: modification of work by NASA)
{{< /mediafigure >}}

*Source note:* the boosters were not recovered after every flight: both boosters of the launch of June 27, 1982, sank and were lost ([Historic American Engineering Record of the shuttle, p. 359](https://www.nasa.gov/wp-content/uploads/2024/12/5.pdf?emrc=aa224e)).

## Physical Analysis

Here’s a description of what happens, so that you get a feel for the physics involved.

- As the rocket engines operate, they are continuously ejecting burned fuel gases, which have both mass and velocity, and therefore some momentum. By conservation of momentum, the rocket’s momentum changes by this same amount (with the opposite sign). We will assume the burned fuel is being ejected at a constant rate, which means the rate at which the gas gains momentum, measured relative to the rocket, is also constant. By Newton’s second law in terms of momentum, $\vec{\mathbf{F}} = \frac{d\vec{\mathbf{p}}}{dt}$, in [Section 9.2 Impulse and Collisions](/physical-sciences/physics-1/09-linear-momentum-and-collisions/02-impulse-and-collisions/), this represents a constant force on the rocket.
- However, as time goes on, the mass of the rocket (which includes the mass of the remaining fuel) continuously decreases. Thus, even though the force on the rocket is constant, the resulting acceleration is not; it is continuously increasing.
- So, the total change of the rocket’s velocity will depend on the amount of mass of fuel that is burned, and that dependence is not linear.

*Source note:* the first point is corrected here. The source says that the rate of change of the rocket’s momentum is constant; seen from Earth, it changes as the rocket speeds up. The force of the gas on the rocket is constant, since the gas is ejected at a constant rate and at a constant velocity relative to the rocket.

The problem has the mass and velocity of the rocket changing; also, the total mass of ejected gases is changing. If we define our system to be the rocket + fuel, then this is a closed system (since the rocket is in deep space, there are no external forces acting on this system); as a result, momentum is conserved for this system. Thus, we can apply conservation of momentum to answer the question (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_09_07_rocket" kind="diagram" alt="A rocket lies parallel to the x-axis and above it, its nose to the right, its tail at the vertical y-axis. The body of the rocket is labeled m. A pale flame labeled dm sub g extends from the tail to the left. A green arrow labeled vector v points right from the nose, and a green arrow labeled vector u, below the flame, points left. An orange ellipse drawn around the rocket, the flame, and both arrows is labeled “system.”" >}}
The rocket accelerates to the right due to the expulsion of some of its fuel mass to the left. Conservation of momentum enables us to determine the resulting change of velocity. The mass $m$ is the instantaneous total mass of the rocket (i.e., mass of rocket body plus mass of fuel at that point in time). (credit: modification of work by NASA/Bill Ingalls)
{{< /mediafigure >}}

At the same moment that the total instantaneous rocket mass is $m$ (i.e., $m$ is the mass of the rocket body plus the mass of the fuel at that point in time), we define the rocket’s instantaneous velocity to be $\vec{\mathbf{v}} = v\hat{\mathbf{i}}$ (in the $+x$-direction); this velocity is measured relative to an inertial reference system (the Earth, for example). Thus, the initial momentum of the system is

$$\vec{\mathbf{p}}_\text{i} = mv\hat{\mathbf{i}}$$

The rocket’s engines are burning fuel at a constant rate and ejecting the exhaust gases in the $-x$-direction. During an infinitesimal time interval $dt$, the engines eject a (positive) infinitesimal mass of gas $dm_\text{g}$ at velocity $\vec{\mathbf{u}} = -u\hat{\mathbf{i}}$; note that although the rocket velocity $v\hat{\mathbf{i}}$ is measured with respect to Earth, the exhaust gas velocity is measured with respect to the (moving) rocket. Measured with respect to the Earth, therefore, the exhaust gas has velocity $(v - u)\hat{\mathbf{i}}$.

As a consequence of the ejection of the fuel gas, the rocket’s mass decreases by $dm_\text{g}$, and its velocity increases by $dv\,\hat{\mathbf{i}}$. Therefore, including both the change for the rocket and the change for the exhaust gas, the final momentum of the system is

$$\begin{aligned} \vec{\mathbf{p}}_\text{f} &= \vec{\mathbf{p}}_\text{rocket} + \vec{\mathbf{p}}_\text{gas} \\ &= (m - dm_\text{g})(v + dv)\hat{\mathbf{i}} + dm_\text{g}(v - u)\hat{\mathbf{i}} \end{aligned}$$

Since all vectors are in the $x$-direction, we drop the vector notation. Applying conservation of momentum, we obtain

$$\begin{aligned} p_\text{i} &= p_\text{f} \\ mv &= (m - dm_\text{g})(v + dv) \\ &\quad + dm_\text{g}(v - u) \\ mv &= mv + m\,dv - dm_\text{g}\,v - dm_\text{g}\,dv \\ &\quad + dm_\text{g}\,v - dm_\text{g}\,u \\ m\,dv &= dm_\text{g}\,dv + dm_\text{g}\,u \end{aligned}$$

Now, $dm_\text{g}$ and $dv$ are each very small; thus, their product $dm_\text{g}\,dv$ is very, very small, much smaller than the other two terms in this expression. We neglect this term, therefore, and obtain:

$$m\,dv = dm_\text{g}\,u$$

Our next step is to remember that, since $dm_\text{g}$ represents an increase in the mass of ejected gases, it must also represent a decrease of mass of the rocket:

$$dm_\text{g} = -dm$$

Replacing this, we have

$$m\,dv = -dm\,u$$

or

$$dv = -u\frac{dm}{m}$$

Integrating from the initial mass $m_0$ to the final mass $m$ of the rocket gives us the result we are after:

$$\begin{aligned} \int_{v_\text{i}}^{v} dv &= -u\int_{m_0}^{m} \frac{1}{m}\,dm \\[6pt] v - v_\text{i} &= u\ln\left(\frac{m_0}{m}\right) \end{aligned}$$

and thus our final answer is

{{< equationbox >}}
$$\Delta v = u\ln\left(\frac{m_0}{m}\right)$$
{{< /equationbox >}}

This result is called the **rocket equation**. It was originally derived by the Russian rocket scientist Konstantin Tsiolkovsky in 1897. It gives us the change of velocity that the rocket obtains from burning a mass of fuel that decreases the total rocket mass from $m_0$ down to $m$. As expected, the relationship between $\Delta v$ and the change of mass of the rocket is nonlinear.

*Source note:* William Moore had already published an equation for the speed of a rocket at the end of its burn, with the logarithm of the ratio of the masses and a term for gravity, in *A Treatise on the Motion of Rockets* (1813) ([W. Johnson’s commentary](https://web.stanford.edu/~cantwell/AA283_Course_Material/AA283_Resources/A_Treatise%20on%20the%20Motion%20of%20Rockets%20and%20an%20Essay%20on%20Naval%20Gunnery,%20Commentary%20by%20W%20Johnson.pdf); [Complete Dictionary of Scientific Biography](https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/moore-william)).

{{< callout type="info" >}}
**Problem-Solving Strategy.** *Rocket Propulsion.*

In rocket problems, the most common questions are finding the change of velocity due to burning some amount of fuel for some amount of time; or to determine the acceleration that results from burning fuel.

1. To determine the change of velocity, use the rocket equation, in the box above.
2. To determine the acceleration, multiply the speed of the exhaust gas relative to the rocket by the rate at which the gas is ejected, which gives the force on the rocket, and divide by the mass of the rocket at that moment.
{{< /callout >}}

*Source note:* step 2 of the callout is corrected here. The source finds the force from the impulse-momentum theorem and the change of velocity, which gives an average over the burn and does not say which of the changing masses to use.

**Example.** *Thrust on a Spacecraft.* A spacecraft is moving in gravity-free space along a straight path when its pilot decides to accelerate forward. He turns on the thrusters, and burned fuel is ejected at a constant rate of $2.0 \times 10^{2}$ kg/s, at a speed (relative to the rocket) of $2.5 \times 10^{2}$ m/s. The initial mass of the spacecraft and its unburned fuel is $2.0 \times 10^{4}$ kg, and the thrusters are on for 30 s. (a) What is the thrust (the force applied to the rocket by the ejected fuel) on the spacecraft? (b) What is the spacecraft’s acceleration as a function of time? (c) What are the spacecraft’s accelerations at $t$ = 0, 15, 30, and 35 s?

**Strategy.** (a) The force on the spacecraft is equal to the rate of change of the momentum of the fuel.

(b) Knowing the force from part (a), we can use Newton’s second law to calculate the consequent acceleration. The key here is that, although the force applied to the spacecraft is constant (the fuel is being ejected at a constant rate), the mass of the spacecraft isn’t; thus, the acceleration caused by the force won’t be constant. We expect to get a function $a(t)$, therefore.

(c) We’ll use the function we obtain in part (b), and just substitute the numbers given. Important: We expect that the acceleration will get larger as time goes on, since the mass being accelerated is continuously decreasing (fuel is being ejected from the rocket).

**Solution.** (a) The momentum of the ejected fuel gas is

$$p = m_\text{g}v$$

The ejection velocity $v$ = $2.5 \times 10^{2}$ m/s is constant, and therefore the force is

$$F = \frac{dp}{dt} = v\frac{dm_\text{g}}{dt} = -v\frac{dm}{dt}$$

Now, $\frac{dm_\text{g}}{dt}$ is the rate of change of the mass of the fuel; the problem states that this is $2.0 \times 10^{2}$ kg/s. Substituting, we get

$$\begin{aligned} F &= v\frac{dm_\text{g}}{dt} \\[6pt] &= \left(2.5 \times 10^{2}\ \frac{\text{m}}{\text{s}}\right)\left(2.0 \times 10^{2}\ \frac{\text{kg}}{\text{s}}\right) \\[6pt] &= 5 \times 10^{4}\ \text{N} \end{aligned}$$

(b) Above, we defined $m$ to be the combined mass of the empty rocket plus however much unburned fuel it contained: $m = m_\text{R} + m_\text{g}$. From Newton’s second law,

$$a = \frac{F}{m} = \frac{F}{m_\text{R} + m_\text{g}}$$

The force is constant and the empty rocket mass $m_\text{R}$ is constant, but the fuel mass $m_\text{g}$ is decreasing at a uniform rate; specifically:

$$m_\text{g} = m_\text{g}(t) = m_{\text{g}_0} - \left(\frac{dm_\text{g}}{dt}\right)t$$

This gives us

$$\begin{aligned} a(t) &= \frac{F}{m_\text{R} + m_{\text{g}_0} - \left(\frac{dm_\text{g}}{dt}\right)t} \\[6pt] &= \frac{F}{m - \left(\frac{dm_\text{g}}{dt}\right)t} \end{aligned}$$

*Source note:* the source leaves out the plus sign between $m_\text{R}$ and $m_{\text{g}_0}$ in the first denominator. In the second, $m$ is the total mass at $t = 0$, which this section calls $m_0$ elsewhere. In part (b), $m_\text{g}$ is the fuel still in the rocket, while $\frac{dm_\text{g}}{dt}$ is still the rate of ejection of part (a), a positive number. The $v$ of part (a) is the exhaust speed, which the section calls $u$.

Notice that, as expected, the acceleration is a function of time. Substituting the given numbers:

$$a(t) = \frac{5 \times 10^{4}\ \text{N}}{2.0 \times 10^{4}\ \text{kg} - \left(2.0 \times 10^{2}\ \frac{\text{kg}}{\text{s}}\right)t}$$

(c) At $t$ = 0 s:

$$\begin{aligned} &a(0\ \text{s}) \\ &\quad = \frac{5 \times 10^{4}\ \text{N}}{2.0 \times 10^{4}\ \text{kg} - \left(2.0 \times 10^{2}\ \frac{\text{kg}}{\text{s}}\right)(0\ \text{s})} \\[6pt] &\quad = 2.5\ \frac{\text{m}}{\text{s}^2} \end{aligned}$$

At $t$ = 15 s, $a(15\ \text{s})$ = 2.9 m/s².

At $t$ = 30 s, $a(30\ \text{s})$ = 3.6 m/s².

Acceleration is increasing, as we expected.

At $t$ = 35 s (and at any time after $t$ = 30 s), the acceleration is 0 m/s² since the thrusters stopped working and thus no external forces are acting on the spacecraft.

**Significance.** Notice that the acceleration is not constant; as a result, any dynamical quantities must be calculated either using integrals, or (more easily) conservation of momentum.

*Source note:* the source has “conservation of total energy” here. The change of velocity follows from the rocket equation, which is conservation of momentum; an energy balance would also need the energy of the fuel and of the exhaust.

{{< selfcheck question="What is the physical difference (or relationship) between $\frac{dm}{dt}$ and $\frac{dm_\text{g}}{dt}$ in this example?" hint="Write the total mass as the sum of two masses, and ask which of them changes with time." >}}
The notation $m_\text{g}$ stands for the mass of the fuel and $m$ stands for the mass of the rocket plus the remaining mass of the fuel. Note that $m_\text{g}$ changes with time, so we write it as $m_\text{g}(t)$. Using $m_\text{R}$ as the mass of the rocket with no fuel, the total mass of the rocket plus fuel is $m = m_\text{R} + m_\text{g}(t)$. Differentiation with respect to time gives

$$
\frac{dm}{dt} = \frac{dm_\text{R}}{dt} + \frac{dm_\text{g}(t)}{dt} = \frac{dm_\text{g}(t)}{dt}
$$

where we used $\frac{dm_\text{R}}{dt} = 0$ because the mass of the rocket does not change. Thus, time rate of change of the mass of the rocket is the same as that of the fuel. In the equations of the example, the rate at which the fuel is ejected is written as a positive number, so there the two rates are equal in size and opposite in sign.

*Source note:* the word “remaining” is corrected here; the source prints “initial.” The last sentence of this answer is added here: part (b) of the example writes $m_\text{g}$ for the fuel still in the rocket, but $\frac{dm_\text{g}}{dt}$ for the rate at which gas is ejected, a positive number.
===CHECKS===
m stands for the mass of the rocket plus the remaining mass of the fuel
the two rates are equal in size
{{< /selfcheck >}}

## Rocket in a Gravitational Field

Let’s now analyze the velocity change of the rocket during the launch phase, from the surface of Earth. To keep the math manageable, we’ll restrict our attention to distances for which the acceleration caused by gravity can be treated as a constant $g$.

The analysis is similar, except that now there is an external force of $\vec{\mathbf{F}} = -mg\hat{\mathbf{j}}$ acting on our system. This force applies an impulse $d\vec{\mathbf{J}} = \vec{\mathbf{F}}\,dt = -mg\,dt\,\hat{\mathbf{j}}$, which is equal to the change of momentum. This gives us

$$\begin{aligned} d\vec{\mathbf{p}} &= d\vec{\mathbf{J}} \\ \vec{\mathbf{p}}_\text{f} - \vec{\mathbf{p}}_\text{i} &= -mg\,dt\,\hat{\mathbf{j}} \\ [(m - dm_\text{g})(v + dv) + {} & \\ dm_\text{g}(v - u) - mv]\hat{\mathbf{j}} &= -mg\,dt\,\hat{\mathbf{j}} \end{aligned}$$

and so

$$m\,dv - dm_\text{g}\,u = -mg\,dt$$

where we have again neglected the term $dm_\text{g}\,dv$ and dropped the vector notation. Next we replace $dm_\text{g}$ with $-dm$:

$$\begin{aligned} m\,dv + dm\,u &= -mg\,dt \\ m\,dv &= -dm\,u - mg\,dt \end{aligned}$$

Dividing through by $m$ gives

$$dv = -u\frac{dm}{m} - g\,dt$$

and integrating, we have

{{< equationbox >}}
$$\Delta v = u\ln\left(\frac{m_0}{m}\right) - g\Delta t$$
{{< /equationbox >}}

Unsurprisingly, the rocket’s velocity is affected by the (constant) acceleration of gravity.

Remember that $\Delta t$ is the burn time of the fuel. Now, in the absence of gravity, the rocket equation implies that it makes no difference how much time it takes to burn the entire mass of fuel; the change of velocity does not depend on $\Delta t$. However, in the presence of gravity, it matters a lot. The $-g\Delta t$ term in the boxed equation above tells us that the *longer* the burn time is, the *smaller* the rocket’s change of velocity will be. This is the reason that the launch of a rocket is so spectacular at the first moment of liftoff: It’s essential to burn the fuel as quickly as possible, to get as large a $\Delta v$ as possible.

## Summary

- A rocket is an example of conservation of momentum where the mass of the rocket is not constant, since the rocket ejects fuel to provide thrust.
- The rocket equation gives us the change of velocity that the rocket obtains from burning a mass of fuel that decreases the total rocket mass.

*Source note:* the source has “the mass of the system” in the first point. The rocket and the gas it ejects are together the system whose momentum is conserved, and its mass is constant; it is the mass of the rocket that changes.

## Key terms

- **rocket equation** — derived by the Russian rocket scientist Konstantin Tsiolkovsky in 1897, it gives us the change of velocity that the rocket obtains from burning a mass of fuel that decreases the total rocket mass from $m_0$ down to $m$.

*Source note:* the source’s entry has “Soviet physicist” and $m_\text{i}$ here; the words and the symbol are those of the section.

## Practice

### Describe the application of conservation of momentum when the mass changes with time, as well as the velocity

{{< selfcheck question="It is possible for the velocity of a rocket to be greater than the exhaust velocity of the gases it ejects. When that is the case, the gas velocity and gas momentum are in the same direction as that of the rocket. How is the rocket still able to obtain thrust by ejecting the gases?" hint="Ask what happens to the momentum of the gas, as seen from Earth, when the rocket ejects it." >}}
Yes, the rocket speed can exceed the exhaust speed of the gases it ejects. The thrust of the rocket does not depend on the speed of the rocket, it simply depends on conservation of momentum.

*Source note:* the source’s answer says that the thrust does not depend on the relative speeds of the gases and rocket. It is corrected here: the thrust is the speed of the gases relative to the rocket times the rate at which they are ejected, as in the example on the spacecraft.
===CHECKS===
the thrust of the rocket does not depend on the speed of the rocket
it simply depends on conservation of momentum
{{< /selfcheck >}}

{{< fillin
  question="A 5.00-kg squid initially at rest ejects 0.250 kg of fluid with a velocity of 10.0 m/s. What is the recoil velocity of the squid if the ejection is done in 0.100 s and there is a 5.00-N frictional force opposing the squid’s movement? Take the 5.00 kg to include the fluid and the velocity of the fluid to be relative to the water. Assume that the acceleration of the squid is constant. Enter the magnitude of the recoil velocity in m/s."
  answer="0.421"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.421\ \text{m/s}$"
  hint="Find the impulse of the frictional force during the ejection, and use the impulse-momentum theorem of Section 9.2 Impulse and Collisions for the squid and the fluid together."
>}}

{{< fillin
  question="A 5.00-kg squid initially at rest ejects 0.250 kg of fluid with a velocity of 10.0 m/s. The ejection is done in 0.100 s and there is a 5.00-N frictional force opposing the squid’s movement. How much energy is lost to work done against friction? Take the 5.00 kg to include the fluid and the velocity of the fluid to be relative to the water. Assume that the acceleration of the squid is constant. Enter the energy lost during the 0.100 s of the ejection, in joules."
  answer="0.105"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.105\ \text{J}$"
  hint="Find how far the squid moves during the ejection with the equations of Section 3.4 Motion with Constant Acceleration, and recall from Section 7.1 Work how the work of a constant force is found."
>}}

*Source note:* the answers graded for the two items above are not the ones the source prints for the recoil velocity and the energy. The source takes the velocity of the fluid relative to the squid, and it finds the energy as if the squid had its final speed the whole time.

### Calculate the speed of a rocket in empty space, at some time, given initial conditions

{{< fillin
  question="A rocket takes off from a space station, where there is no gravity other than the negligible gravity due to the space station, and reaches a speed of 100 m/s in 10.0 s. If the exhaust speed is 1500 m/s and the mass of fuel burned is 100 kg, what was the initial mass of the rocket? Enter the initial mass in kilograms."
  answer="1550"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1{,}550\ \text{kg}$"
  hint="Use the rocket equation, and write the final mass in terms of the initial mass and the mass of the fuel burned."
>}}

{{< fillin
  question="What exhaust speed is required to accelerate a rocket in deep space from 800 m/s to 1000 m/s in 5.0 s if the total rocket mass is 1200 kg and the rocket only has 50 kg of fuel left? Take the total rocket mass to include the fuel. Assume that all of the fuel is burned. Enter the exhaust speed in km/s."
  answer="4.7"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.7\ \text{km/s}$"
  hint="Use the rocket equation, and ask what the mass of the rocket is before and after the fuel is burned."
>}}

*Source note:* the answer graded here is not the one the source prints for the exhaust speed. The source takes the 1200 kg not to include the fuel.

### Calculate the speed of a rocket in Earth’s gravity field, at some time, given initial conditions

{{< textin
  question="Complete the sentence from the Rocket in a Gravitational Field subsection, on the equation for the change of velocity: “Remember that Δ*t* is the ________ of the fuel.”"
  answer="burn time"
  accept="burning time|burn duration|combustion time|burntime|burn period"
  hint="Reread the Rocket in a Gravitational Field subsection, and ask which interval the last term of its boxed equation counts."
>}}

{{< multiplechoice
  question="When a rocket launched from the surface of Earth takes longer to burn the same mass of fuel at the same exhaust speed, is its change of velocity larger, smaller, or the same?"
  answer="smaller"
  hint="Find the term of the boxed equation in the Rocket in a Gravitational Field subsection that holds the time, and ask what that term does to the change of velocity."
>}}
larger
smaller
the same
{{< /multiplechoice >}}

---

<small>This section is adapted from [University Physics Volume 1, Section 9.7: Rocket Propulsion](https://openstax.org/books/university-physics-volume-1/pages/9-7-rocket-propulsion) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the symbols of quantities set as math in running text; its two boxed equations kept in boxes; the Problem-Solving Strategy rendered as a callout; four long displays broken onto separate rows; numbered references to figures and equations replaced by descriptions, and the reference to an equation of Section 9.2 given as that equation and linked to that section’s page; the worked example set as prose, with the parts the source titles; in part (b) of that example, a plus sign supplied in the equation for the acceleration, with a Source note that also says what three symbols there stand for; in its Significance, the conservation law named corrected, with a Source note; one point of the physical analysis, one step of the Problem-Solving Strategy, one point of the Summary, and the scientist’s description and one symbol in the Key terms corrected, each with a Source note; Source notes added on the recovery of the shuttle’s boosters and on an earlier derivation of the rocket equation; the two figures re-encoded as WebP, with alt text written from the artwork; the one Check Your Understanding exercise carried as one self-check at its source position, without its label, its printed answer serving as the model answer rather than appearing as text, with one word of it corrected, a sentence added on how the equations of the example write the rate, and a Source note inside it; the four end-of-section exercises the source keys (one Conceptual Question and three Problems) carried in the interactive Practice block as five items (four fill-ins and one self-check), and the three exercises without a printed answer omitted; a sentence added after each fill-in stem naming what to enter; one clause of the model answer on the thrust of a fast rocket corrected, with a Source note inside it; the exercise on the squid carried as one item for each lettered part, the second restating the data of the first, with sentences added to both saying what the given mass includes, what the velocity of the fluid is measured from, and that the acceleration is constant, with the unit of the force set upright, and with the magnitude alone asked for the recoil velocity, where the source’s answer prints no direction; the source’s keys for the recoil velocity and the energy corrected, with a Source note; the exercise on the space station, which asks the reader to repeat the preceding problem, given that omitted problem’s data and question in its own stem; two sentences added to the exercise on the exhaust speed, saying that the total mass includes the fuel and that all of the fuel is burned, and the source’s key for that speed corrected, with a Source note; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; and two items added on the last subsection of the body, which no keyed exercise reaches: a text-recall item on its sentence about one symbol of the boxed equation there, and a multiple-choice item on what the paragraph after that equation says of the last term.</small>
