---
title: Drag Force and Terminal Speed
description: >-
  The drag force on an object moving in a fluid, drag coefficients, terminal
  velocity, Stokes’ law, and the calculus of frictional forces that depend on
  velocity — adapted from OpenStax University Physics Volume 1, Section 6.4.
source_section: "6.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Express the drag force mathematically
- Describe applications of the drag force
- Define terminal velocity
- Determine an object’s terminal velocity given its mass
{{< /callout >}}

Another interesting force in everyday life is the force of drag on an object when it is moving in a fluid (either a gas or a liquid). You feel the drag force when you move your hand through water. You might also feel it if you move your hand during a strong wind. The faster you move your hand, the harder it is to move. You feel a smaller drag force when you tilt your hand so only the side goes through the air—you have decreased the area of your hand that faces the direction of motion.

## Drag Forces

Like friction, the **drag force** always opposes the motion of an object. Unlike simple friction, the drag force is proportional to some function of the velocity of the object in that fluid. This functionality is complicated and depends upon the shape of the object, its size, its velocity, and the fluid it is in. For most large objects such as cyclists, cars, and baseballs not moving too slowly, the magnitude of the drag force $F_\text{D}$ is proportional to the square of the speed of the object. We can write this relationship mathematically as $F_\text{D} \propto v^2$. When taking into account other factors, this relationship becomes

{{< equationbox >}}
$$F_\text{D} = \frac{1}{2}C\rho Av^2$$
{{< /equationbox >}}

where $C$ is the drag coefficient, $A$ is the area of the object facing the fluid, and $\rho$ is the density of the fluid. (Recall that density is mass per unit volume.) This equation can also be written in a more generalized fashion as $F_\text{D} = bv^n$, where $b$ is a constant equivalent to $0.5C\rho A$. We have set the exponent $n$ for these equations as 2 because when an object is moving at high velocity through air, the magnitude of the drag force is proportional to the square of the speed. As we shall see in the chapter on fluid mechanics, in Section 14.7 Viscosity and Turbulence, for small particles moving at low speeds in a fluid, the exponent $n$ is equal to 1.

*Source note:* the paragraph above the boxed equation says that the drag force always opposes the motion of an object. The motion meant is the motion relative to the fluid: in a wind, the drag force on a hand held still points the way the wind blows.

{{< titledbox title="Drag Force" >}}
Drag force $F_\text{D}$ is proportional to the square of the speed of the object. Mathematically,

$$F_\text{D} = \frac{1}{2}C\rho Av^2$$

where $C$ is the drag coefficient, $A$ is the area of the object facing the fluid, and $\rho$ is the density of the fluid.
{{< /titledbox >}}

Athletes as well as car designers seek to reduce the drag force to lower their race times (see the photograph below). Aerodynamic shaping of an automobile can reduce the drag force and thus increase a car’s gas mileage.

{{< mediafigure src="physics-1/CNX_UPhysics_06_04_Bobsled" kind="photo" eager="true" alt="A black bobsled on an icy track, seen from above, with its rounded nose to the right. Two riders in helmets sit low in the open rear half, one behind the other. A short black fin stands out from each side at the front and at the rear. The nose carries the letters USA in red, an American flag, and the number 10. The Olympic rings show faintly in the ice beyond the sled." >}}
From racing cars to bobsled racers, aerodynamic shaping is crucial to achieving top speeds. Bobsleds are designed for speed and are shaped like a bullet with tapered fins. (credit: “U.S. Army”/Wikimedia Commons)
{{< /mediafigure >}}

The value of the drag coefficient $C$ is determined empirically, usually with the use of a wind tunnel (shown in the figure below).

{{< mediafigure src="physics-1/CNX_UPhysics_06_04_WindTunnel" kind="photo" alt="A white model of a passenger jet with three engines, one under each wing and one at the tail, stands on a tall white post, with a thinner post banded in yellow and black behind it, inside a large round tunnel with pale, curved walls. Its nose points to the left and toward the camera. The tunnel is dark behind the model, with tall, narrow vanes lit in dark red at its far end." >}}
NASA researchers test a model plane in a wind tunnel. (credit: NASA/Ames)
{{< /mediafigure >}}

The drag coefficient can depend upon velocity, but we assume that it is a constant here. The table below lists some typical drag coefficients for a variety of objects. Notice that the drag coefficient is a dimensionless quantity. At highway speeds, over 50% of the power of a car is used to overcome air drag. The most fuel-efficient cruising speed is about 70–80 km/h (about 45–50 mi/h). For this reason, during the 1970s oil crisis in the United States, maximum speeds on highways were set at about 90 km/h (55 mi/h).

**Typical Values of Drag Coefficient $C$**

| Object | $C$ |
|---|---|
| Airfoil | 0.05 |
| Toyota Camry | 0.28 |
| Ford Focus | 0.32 |
| Honda Civic | 0.36 |
| Ferrari Testarossa | 0.37 |
| Dodge Ram Pickup | 0.43 |
| Sphere | 0.45 |
| Hummer H2 SUV | 0.64 |
| Skydiver (feet first) | 0.70 |
| Bicycle | 0.90 |
| Skydiver (horizontal) | 1.0 |
| Circular flat plate | 1.12 |

Substantial research is under way in the sporting world to minimize drag. The dimples on golf balls are being redesigned, as are the clothes that athletes wear. Bicycle racers and some swimmers and runners wear full bodysuits. Australian Cathy Freeman wore a full body suit in the 2000 Sydney Olympics and won a gold medal in the 400-m race. Many swimmers in the 2008 Beijing Olympics wore (Speedo) body suits; it might have made a difference in breaking many world records (see the photograph below). Most elite swimmers (and cyclists) shave their body hair. Such innovations can have the effect of slicing away milliseconds in a race, sometimes making the difference between a gold and a silver medal. One consequence is that careful and precise guidelines must be continuously developed to maintain the integrity of the sport.

{{< mediafigure src="physics-1/CNX_UPhysics_06_04_BodySuit" kind="photo" alt="Three swimmers stand side by side on a dark stage in matching dark, close-fitting suits that cover them from the shoulders to the lower legs and leave their arms and feet bare. Each suit has a small white logo at the chest. The backs of a few heads in the audience show along the bottom." >}}
Body suits, such as this LZR Racer Suit, have been credited with aiding in many world records after their release in 2008. Smoother “skin” and more compression forces on a swimmer’s body provide at least 10% less drag. (credit: NASA/Kathy Barnstorff)
{{< /mediafigure >}}

*Source note:* the paragraph above the photograph says that some swimmers wear full bodysuits; full-body swimsuits [have since been disallowed from international competitions](https://www.nasa.gov/image-article/swimsuit-designs/).

## Terminal Velocity

Some interesting situations connected to Newton’s second law occur when considering the effects of drag forces upon a moving object. For instance, consider a skydiver falling through air under the influence of gravity. The two forces acting on him are the force of gravity and the drag force (ignoring the small buoyant force). The downward force of gravity remains constant regardless of the velocity at which the person is moving. However, as the person’s velocity increases, the magnitude of the drag force increases until the magnitude of the drag force is equal to the gravitational force, thus producing a net force of zero. A zero net force means that there is no acceleration, as shown by Newton’s second law. At this point, the person’s velocity remains constant and we say that the person has reached his **terminal velocity** ($v_\text{T}$). Since $F_\text{D}$ is proportional to the speed squared, a heavier skydiver must go faster for $F_\text{D}$ to equal his weight. Let’s see how this works out more quantitatively.

At the terminal velocity,

$$F_\text{net} = mg - F_\text{D} = ma = 0$$

Thus,

$$mg = F_\text{D}$$

Using the equation for drag force, we have

$$mg = \frac{1}{2}C\rho Av_\text{T}^2$$

Solving for the velocity, we obtain

$$v_\text{T} = \sqrt{\frac{2mg}{\rho CA}}$$

Assume the density of air is $\rho$ = 1.21 kg/m³. A 75-kg skydiver descending head first has a cross-sectional area of approximately $A$ = 0.18 m² and a drag coefficient of approximately $C$ = 0.70. We find that

$$\begin{aligned}
v_\text{T} &= \sqrt{\frac{2(75\ \text{kg})(9.80\ \text{m/s}^2)}{(1.21\ \text{kg/m}^3)(0.70)(0.18\ \text{m}^2)}} \\[6pt]
&= 98\ \text{m/s} \\[6pt]
&= 350\ \text{km/h}
\end{aligned}$$

This means a skydiver with a mass of 75 kg achieves a terminal velocity of about 350 km/h while traveling in a headfirst position, minimizing the area and his drag. In a spread-eagle position, that terminal velocity may decrease to about 200 km/h as the area increases. This terminal velocity becomes much smaller after the parachute opens.

**Example.** *Terminal Velocity of a Skydiver.* Find the terminal velocity of an 85-kg skydiver falling in a spread-eagle position. Assume that in the spread-eagle position, the diver has a cross-sectional area of 0.70 m².

**Strategy.** At terminal velocity, $F_\text{net} = 0$. Thus, the drag force on the skydiver must equal the force of gravity (the person’s weight). Using the equation of drag force, we find $mg = \frac{1}{2}\rho CAv^2$.

**Solution.** The terminal velocity $v_\text{T}$ can be written as

$$\begin{aligned}
v_\text{T} &= \sqrt{\frac{2mg}{\rho CA}} \\[6pt]
&= \sqrt{\frac{2(85\ \text{kg})(9.80\ \text{m/s}^2)}{(1.21\ \text{kg/m}^3)(1.0)(0.70\ \text{m}^2)}} \\[6pt]
&= 44\ \text{m/s}
\end{aligned}$$

**Significance.** This result is consistent with the value for $v_\text{T}$ mentioned earlier. The 75-kg skydiver going head first had a terminal velocity of $v_\text{T}$ = 98 m/s. He weighed less but had a smaller frontal area and so a smaller drag due to the air at the same speed.

*Source note:* the source prints “going feet first,” but the 75-kg skydiver above descends head first. The source also leaves out “at the same speed”; at terminal velocity the drag force on each skydiver equals that skydiver’s weight, whatever the area. The 44 m/s found here is about 160 km/h, somewhat below the 200 km/h given earlier for the spread-eagle position.

{{< fillin
  question="Find the terminal velocity of a 50-kg skydiver falling in spread-eagle fashion. (Use 1.21 kg/m³ for the density of air, the cross-sectional area of 0.70 m² given in the example above, and the drag coefficient of a horizontal skydiver from the table of drag coefficients above.) Use $g$ = 9.80 m/s². Enter the magnitude of the terminal velocity in m/s."
  answer="34"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$34\ \text{m/s}$"
  hint="Use the equation for the terminal velocity in this subsection."
>}}

The size of the object that is falling through air presents another interesting application of air drag. If you fall from a 5-m-high branch of a tree, you will likely get hurt—possibly fracturing a bone. However, a small squirrel does this all the time, without getting hurt. You do not reach a terminal velocity in such a short distance, but the squirrel comes much closer to its own.

*Source note:* the source prints “but the squirrel does.” A fall of 5 m from rest brings the squirrel of the Practice exercises to about six-tenths of its terminal velocity.

The following interesting quote on animal size and terminal velocity is from a 1928 essay by a British biologist, J. B. S. Haldane, titled “On Being the Right Size.”

“To the mouse and any smaller animal, [gravity] presents practically no dangers. You can drop a mouse down a thousand-yard mine shaft; and, on arriving at the bottom, it gets a slight shock and walks away, provided that the ground is fairly soft. A rat is killed, a man is broken, and a horse splashes. For the resistance presented to movement by the air is proportional to the surface of the moving object. Divide an animal’s length, breadth, and height each by ten; its weight is reduced to a thousandth, but its surface only to a hundredth. So the resistance to falling in the case of the small animal is relatively ten times greater than the driving force.”

*Source note:* the paragraph above the quotation dates the essay to 1928; it appeared in the [March 1926 issue of Harper’s Magazine](https://harpers.org/archive/1926/03/on-being-the-right-size/).

The above quadratic dependence of air drag upon velocity does not hold if the object is very small, is going very slow, or is in a very viscous medium. Then we find that the drag force is proportional just to the velocity. This relationship is given by Stokes’ law.

*Source note:* the source prints “in a denser medium than air”; a high viscosity favors this relationship, and a high density does not. Water is denser than air, and the drag force on a swimmer in it is still proportional to the square of the speed.

{{< titledbox title="Stokes’ Law" >}}
For a spherical object falling in a medium, the drag force is

$$F_\text{s} = 6\pi r\eta v$$

where $r$ is the radius of the object, $\eta$ is the viscosity of the fluid, and $v$ is the object’s velocity.
{{< /titledbox >}}

Good examples of Stokes’ law are provided by microorganisms, pollen, and dust particles. Because each of these objects is so small, we find that many of these objects travel unaided only at a constant (terminal) velocity. Terminal velocities for bacteria (size about 1 µm) can be about 2 µm/s. To move at a greater speed, many bacteria swim using flagella (organelles shaped like little tails) that are powered by little motors embedded in the cell.

*Source note:* the speed given for bacteria is high for a cell of that size. By Stokes’ law, with the buoyant force included, a sphere 1 µm across and 10% denser than water has a terminal velocity in water of less than 0.1 µm/s.

Sediment in a lake can move at a greater terminal velocity (about 5 µm/s), so it can take days for it to reach the bottom of the lake after being deposited on the surface.

If we compare animals living on land with those in water, you can see how drag has influenced evolution. Fish, dolphins, and even massive whales are streamlined in shape to reduce drag forces. Birds are streamlined and migratory species that fly large distances often have particular features such as long necks. Flocks of birds fly in the shape of a spearhead as the flock forms a streamlined pattern (shown in the figure below). In humans, one important example of streamlining is the shape of sperm, which need to be efficient in their use of energy.

{{< mediafigure src="physics-1/CNX_UPhysics_06_04_Geese" kind="photo" alt="Several dozen dark geese, small against a plain blue sky, fly in two long, uneven lines that meet in a rounded point at the right. One line trails back to the upper left and the other to the lower left." >}}
Geese fly in a V formation during their long migratory travels. This shape reduces drag and energy consumption for individual birds, and also allows them a better way to communicate. (credit: modification of work by “Julo”/Wikimedia Commons)
{{< /mediafigure >}}

{{< callout type="info" >}}
**Interactive**

In lecture demonstrations, we do [measurements of the drag force](https://openstax.org/l/21dragforce) on different objects. The objects are placed in a uniform airstream created by a fan. Calculate the drag coefficient.
{{< /callout >}}

## The Calculus of Velocity-Dependent Frictional Forces

When a body slides across a surface, the frictional force on it is approximately constant and given by $\mu_\text{k}N$. Unfortunately, the frictional force on a body moving through a liquid or a gas does not behave so simply. This drag force is generally a complicated function of the body’s velocity. However, for a body moving in a straight line at moderate speeds through a liquid such as water, the frictional force can often be approximated by

$$f_\text{R} = -bv$$

where $b$ is a constant whose value depends on the dimensions and shape of the body and the properties of the liquid, and $v$ is the velocity of the body. Two situations for which the frictional force can be represented by this equation are a motorboat moving through water and a small object falling slowly through a liquid.

*Source note:* for a real motorboat this equation is a simplification; the drag force on a body of that size is closer to being proportional to the square of the speed.

Let’s consider the object falling through a liquid. The free-body diagram of this object with the positive direction downward is shown in the figure below. Newton’s second law in the vertical direction gives the differential equation

$$mg - bv = m\frac{dv}{dt}$$

where we have written the acceleration as $dv/dt$. As $v$ increases, the frictional force $-bv$ increases until it matches $mg$. At this point, there is no acceleration and the velocity remains constant at the terminal velocity $v_\text{T}$. From the previous equation,

$$mg - bv_\text{T} = 0$$

so

$$v_\text{T} = \frac{mg}{b}$$

{{< mediafigure src="physics-1/CNX_UPhysics_06_04_Sphere" kind="diagram" alt="A dark blue sphere in a column of pale blue fluid between two walls. A red arrow labeled b vector v points straight up from the top of the sphere, and a red arrow of the same length labeled m vector g points straight down from its bottom. Beside the sphere, a green arrow labeled vector v points straight down. Outside the column, at the upper right, a small axis labeled y points down." >}}
Free-body diagram of an object falling through a resistive medium.
{{< /mediafigure >}}

*Source note:* the label on the upward arrow gives the size of that force; its direction is opposite to the velocity.

We can find the object’s velocity by integrating the differential equation for $v$. First, we rearrange terms in this equation to obtain

$$\frac{dv}{g - (b/m)v} = dt$$

Assuming that $v = 0$ at $t = 0$, integration of this equation yields

$$\int_0^v \frac{dv'}{g - (b/m)v'} = \int_0^t dt'$$

or

$$\left. -\frac{m}{b}\ln\left(g - \frac{b}{m}v'\right)\right|_0^v = \left. t'\,\right|_0^t$$

where $v'$ and $t'$ are dummy variables of integration. With the limits given, we find

$$-\frac{m}{b}\left[\ln\left(g - \frac{b}{m}v\right) - \ln g\right] = t$$

Since $\ln A - \ln B = \ln(A/B)$, and $\ln(A/B) = x$ implies $e^x = A/B$, we obtain

$$\frac{g - (bv/m)}{g} = e^{-bt/m}$$

and

$$v = \frac{mg}{b}\left(1 - e^{-bt/m}\right)$$

Notice that as $t \to \infty$, $v \to mg/b = v_\text{T}$, which is the terminal velocity.

The position at any time may be found by integrating the equation for $v$. With $v = dy/dt$,

$$dy = \frac{mg}{b}\left(1 - e^{-bt/m}\right)dt$$

Assuming $y = 0$ when $t = 0$,

$$\int_0^y dy' = \frac{mg}{b}\int_0^t \left(1 - e^{-bt'/m}\right)dt'$$

which integrates to

$$y = \frac{mg}{b}t + \frac{m^2g}{b^2}\left(e^{-bt/m} - 1\right)$$

**Example.** *Effect of the Resistive Force on a Motorboat.* A motorboat is moving across a lake at a speed $v_0$ when its motor suddenly freezes up and stops. The boat then slows down under the frictional force $f_\text{R} = -bv$. (a) What are the velocity and position of the boat as functions of time? (b) If the boat slows down from 4.0 to 1.0 m/s in 10 s, how far does it travel before stopping?

**Solution.** (a) With the motor stopped, the only horizontal force on the boat is $f_\text{R} = -bv$, so from Newton’s second law,

$$m\frac{dv}{dt} = -bv$$

which we can write as

$$\frac{dv}{v} = -\frac{b}{m}dt$$

Integrating this equation between the time zero when the velocity is $v_0$ and the time $t$ when the velocity is $v$, we have

$$\int_{v_0}^v \frac{dv'}{v'} = -\frac{b}{m}\int_0^t dt'$$

*Source note:* the source prints 0 for the lower limit of the integral over the velocity; the velocity at time zero is $v_0$.

Thus,

$$\ln\frac{v}{v_0} = -\frac{b}{m}t$$

which, since $\ln A = x$ implies $e^x = A$, we can write as

$$v = v_0e^{-bt/m}$$

Now from the definition of velocity,

$$\frac{dx}{dt} = v_0e^{-bt/m}$$

so we have

$$dx = v_0e^{-bt/m}dt$$

With the initial position zero, we have

$$\int_0^x dx' = v_0\int_0^t e^{-bt'/m}dt'$$

and

$$\begin{aligned}
x &= \left. -\frac{mv_0}{b}e^{-bt'/m}\right|_0^t \\[6pt]
&= \frac{mv_0}{b}\left(1 - e^{-bt/m}\right)
\end{aligned}$$

As time increases, $e^{-bt/m} \to 0$, and the position of the boat approaches a limiting value

$$x_\text{max} = \frac{mv_0}{b}$$

Although this tells us that the boat takes an infinite amount of time to reach $x_\text{max}$, the boat effectively stops after a reasonable time. For example, at $t = 10m/b$, we have

$$v = v_0e^{-10} \simeq 4.5 \times 10^{-5}v_0$$

whereas we also have

$$x = x_\text{max}\left(1 - e^{-10}\right) \simeq 0.99995x_\text{max}$$

Therefore, the boat’s velocity and position have essentially reached their final values.

(b) With $v_0$ = 4.0 m/s and $v$ = 1.0 m/s, we have $1.0\ \text{m/s} = (4.0\ \text{m/s})e^{-(b/m)(10\ \text{s})}$, so

$$\ln 0.25 = -\ln 4.0 = -\frac{b}{m}(10\ \text{s})$$

and

$$\frac{b}{m} = \frac{1}{10}\ln 4.0\ \text{s}^{-1} = 0.14\ \text{s}^{-1}$$

Now the boat’s limiting position is

$$x_\text{max} = \frac{mv_0}{b} = \frac{4.0\ \text{m/s}}{0.1386\ \text{s}^{-1}} = 29\ \text{m}$$

*Source note:* the source divides by the value of $b/m$ it has already rounded, 0.14 $\text{s}^{-1}$. Here that value is printed in the last step with the digits that are carried, and only the result is rounded; the result is the same.

**Significance.** In both of the previous examples, we found “limiting” values. The terminal velocity is the same as the limiting velocity, which is the velocity of the falling object after a (relatively) long time has passed. Similarly, the limiting distance of the boat is the distance the boat will travel after a long amount of time has passed. Due to the properties of exponential decay, the time involved to reach either of these values is actually not too long (certainly not an infinite amount of time!) but they are quickly found by taking the limit to infinity.

{{< fillin
  question="Suppose the resistive force of the air on a skydiver can be approximated by $f = -bv^2$. If the terminal velocity of a 100-kg skydiver is 60 m/s, what is the value of $b$? Use $g$ = 9.80 m/s². Enter the constant $b$ in kg/m."
  answer="0.27"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.27\ \text{kg/m}$"
  hint="Ask how the resistive force compares with the skydiver’s weight at terminal velocity."
>}}

## Summary

- Drag forces acting on an object moving in a fluid oppose the motion. For larger objects (such as a baseball) moving at a velocity in air, the drag force is determined using the drag coefficient (typical values are given in the table of drag coefficients above), the area of the object facing the fluid, and the fluid density.
- For small objects (such as a bacterium) moving slowly in a fluid (such as water), the drag force is given by Stokes’ law.

*Source note:* in the first point, and in the definition of the drag force below, the motion that the drag force opposes is the motion relative to the fluid. In the second, the source prints “moving in a denser medium”; Stokes’ law holds for small objects moving slowly, whatever the density of the fluid.

## Key terms

- **drag force** — force that always opposes the motion of an object in a fluid; unlike simple friction, the drag force is proportional to some function of the velocity of the object in that fluid.
- **terminal velocity** — constant velocity achieved by a falling object, which occurs when the weight of the object is balanced by the upward drag force.

## Practice

### Express the drag force mathematically

{{< fillin
  question="By what factor does the drag force on a car increase as it goes from 65 to 110 km/h? Enter the factor as a number."
  answer="2.9"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.9$"
  hint="Write the equation for the drag force once for each speed, and ask which of its quantities are the same in both."
>}}

{{< selfcheck question="Using Stokes’ law, verify that the units for viscosity are kilograms per meter per second." hint="Start from the equation of Stokes’ law, and ask for the SI units of each quantity in it." >}}
Stokes’ law is $F_\text{s} = 6\pi r\eta v$. Solving for the viscosity, $\eta = \frac{F_\text{s}}{6\pi r v}$. Considering only the units, this becomes $[\eta] = \frac{\text{kg}}{\text{m} \cdot \text{s}}$. The newton is kg·m/s², so N/(m·m/s) is kg/(m·s).

*Source note:* the last sentence of the answer is added here; the source’s answer does not write out the units of the force.
===CHECKS===
Stokes’ law is Fₛ = 6πrηv
solving for the viscosity, η = Fₛ/(6πrv)
considering only the units, this becomes [η] = kg/(m · s)
the newton is kg·m/s², so N/(m·m/s) is kg/(m·s)
{{< /selfcheck >}}

### Describe applications of the drag force

{{< selfcheck question="Athletes such as swimmers and bicyclists wear body suits in competition. Formulate a list of pros and cons of such suits." hint="Weigh what a suit does for the athlete’s speed against what wearing it does to the athlete’s body." >}}
A good answer lists pros of wearing such suits in competition and lists cons of wearing them. Sample answer: The pros of wearing body suits include: (1) the body suit reduces the drag force on the swimmer and the athlete can move more easily; (2) the tightness of the suit reduces the surface area of the athlete, and even though this is a small amount, it can make a difference in performance time. The cons of wearing body suits are: (1) The tightness of the suits can induce cramping and breathing problems. (2) Heat will be retained and thus the athlete could overheat during a long period of use.
===CHECKS===
lists pros of wearing such suits in competition
lists cons of wearing them
{{< /selfcheck >}}

{{< selfcheck question="As cars travel, oil and gasoline leaks onto the road surface. If a light rain falls, what does this do to the control of the car? Does a heavy rain make any difference?" hint="Ask what lies between the tires and the road in each case, and recall from Section 6.2 Friction what friction depends on." >}}
The oil is less dense than the water and so rises to the top when a light rain falls and collects on the road. This creates a dangerous situation in which friction is greatly lowered, and so a car can lose control. In a heavy rain, the oil is dispersed and does not affect the motion of cars as much.
===CHECKS===
the oil is less dense than the water and so rises to the top when a light rain falls
this creates a dangerous situation in which friction is greatly lowered, and so a car can lose control
in a heavy rain, the oil is dispersed and does not affect the motion of cars as much
{{< /selfcheck >}}

{{< fillin
  question="Stokes’ law describes sedimentation of particles in liquids and can be used to measure viscosity. Particles in liquids achieve terminal velocity quickly. One can measure the time it takes for a particle to fall a certain distance and then use Stokes’ law to calculate the viscosity of the liquid. Suppose a steel ball bearing (density $7.8 \times 10^{3}$ kg/m³, diameter 3.0 mm) is dropped in a container of motor oil. It takes 12 s to fall a distance of 0.60 m. Calculate the viscosity of the oil. (Neglect the buoyant force of the oil.) Use $g$ = 9.80 m/s². Enter the viscosity in kg/(m·s)."
  answer="0.76"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.76\ \text{kg/(m} \cdot \text{s)}$"
  hint="Find the ball’s weight from its density and its volume, and its terminal velocity from the fall. Then ask how the drag force given by Stokes’ law compares with the weight at terminal velocity."
>}}

### Define terminal velocity

{{< fillin
  question="A small diamond of mass 10.0 g drops from a swimmer’s earring and falls through the water, reaching a terminal velocity of 2.0 m/s. Assuming the frictional force on the diamond obeys $f = -bv$, what is $b$? Use $g$ = 9.80 m/s². Enter the constant $b$ in kg/s."
  answer="0.049"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.049\ \text{kg/s}$"
  hint="Use the terminal velocity of an object falling through a liquid, in The Calculus of Velocity-Dependent Frictional Forces subsection."
>}}

{{< fillin
  question="A small diamond of mass 10.0 g drops from a swimmer’s earring and falls through the water, reaching a terminal velocity of 2.0 m/s. Assume that the frictional force on the diamond obeys $f = -bv$. How far does the diamond fall before it reaches 90 percent of its terminal speed? Use $g$ = 9.80 m/s². Enter the distance in meters."
  answer="0.57"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.57\ \text{m}$"
  hint="Use the equations for the velocity and for the position of an object falling through a liquid, in The Calculus of Velocity-Dependent Frictional Forces subsection. The first of them gives the time at which the diamond has this speed."
>}}

### Determine an object’s terminal velocity given its mass

{{< fillin
  question="The terminal velocity of a person falling in air depends upon the weight and the area of the person facing the fluid. Find the terminal velocity (in meters per second and kilometers per hour) of an 80.0-kg skydiver falling in a headfirst position with a surface area of 0.140 m². (Use 1.21 kg/m³ for the density of air and 0.70 for the drag coefficient, the value this section uses for a skydiver descending head first.) Use $g$ = 9.80 m/s². Enter the magnitude of the terminal velocity in m/s."
  answer="110"
  accept="120"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$110\ \text{m/s}$"
  hint="Use the equation for the terminal velocity in the Terminal Velocity subsection, with every quantity in SI units."
>}}

{{< fillin
  question="The terminal velocity of a person falling in air depends upon the weight and the area of the person facing the fluid. Find the terminal velocity (in meters per second and kilometers per hour) of an 80.0-kg skydiver falling in a headfirst position with a surface area of 0.140 m². (Use 1.21 kg/m³ for the density of air and 0.70 for the drag coefficient, the value this section uses for a skydiver descending head first.) Use $g$ = 9.80 m/s². Enter the magnitude of the terminal velocity in km/h."
  answer="410"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$410\ \text{km/h}$"
  hint="Use the equation for the terminal velocity in the Terminal Velocity subsection, with every quantity in SI units, and convert the speed before you round it."
>}}

{{< fillin
  question="A 560-g squirrel with a surface area of 650 cm² falls from a 5.0-m tree to the ground. Estimate its terminal velocity. (Use a drag coefficient for a skydiver falling feet first; it is in the table of drag coefficients above. Use 1.21 kg/m³ for the density of air.) Use $g$ = 9.80 m/s². Enter the magnitude of the terminal velocity in m/s."
  answer="14"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$14\ \text{m/s}$"
  hint="Use the equation for the terminal velocity in the Terminal Velocity subsection, with every quantity in SI units."
>}}

{{< fillin
  question="A 560-g squirrel with a surface area of 650 cm² falls from a 5.0-m tree to the ground. What will be the velocity of a 56-kg person hitting the ground, assuming no drag contribution in such a short distance? Use $g$ = 9.80 m/s². Enter the magnitude of the velocity in m/s."
  answer="9.9"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$9.9\ \text{m/s}$"
  hint="Ask which forces act on the person when there is no drag, and use the equations of Section 3.5 Free Fall."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 6.4: Drag Force and Terminal Speed](https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its boxed equation kept in a box; its two titled boxes kept as boxes with their titles; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the symbols of quantities set as math in running text; three long displays broken onto separate rows; the two worked examples set as prose, with the parts the source titles; in the example on the motorboat, a value printed with its carried digits where the last step computes with it, with a Source note, and two stray words left out, one before the equation for its velocity and one in its Significance; in the same example, the lower limit of the integral over the velocity corrected, with a Source note; the subscript of the resistive force set upright; the sentence on the squirrel’s fall, the position of the 75-kg skydiver and the comparison of the drag on the two skydivers in the Significance of the first example, and the kind of medium in which Stokes’ law holds, in the body and in the Summary, corrected, each with a Source note; Source notes added on the motion that the drag force opposes, on full-body swimsuits, on the speed in the first example beside the one given before it, on the date of the essay quoted, on the terminal velocity of bacteria, and on the equation used for a motorboat; numbered references to figures and to the table replaced by descriptions, and the reference to the chapter on fluid mechanics given with the number and title of the section meant; the Interactive box rendered as a callout, with the link to the video on drag kept on the source’s words; the two Check Your Understanding exercises carried as two fill-ins at their source positions, without their label, with a sentence added after each stem naming the quantity to enter, their printed answers serving as the keys rather than appearing as text; the eight end-of-section exercises the source keys (two Conceptual Questions and six Problems) adapted into the interactive Practice block as 11 items (eight fill-ins and three self-checks), with a sentence added after each fill-in stem naming what to enter, and the seven exercises without a printed answer omitted; the exercise on the headfirst skydiver carried as one item for each of the two units it asks for, and the exercises on the squirrel and on the diamond as one item for each question, the second question on the diamond restating the assumption about the frictional force that the first one makes; a parenthesis added to the stems on the spread-eagle skydiver, the headfirst skydiver, and the squirrel’s terminal velocity, giving the density of air and saying which drag coefficient to use, joined for the squirrel to the source’s own parenthesis, with the cross-sectional area from the worked example added to the first; a sentence leaving out the buoyant force added to the stem on the viscosity of motor oil; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; the magnitude alone asked for each terminal velocity and for the velocity of the falling person, where the source’s answers print no direction; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; in the model answer on the units of viscosity, a sentence added that works out the units, with a Source note; in the model answer on body suits, an opening sentence and the label “Sample answer:” added; a Source note added under the figure of the falling sphere, on the label of its upward arrow; and the five figures re-encoded as WebP, with alt text written from the artwork.</small>
