---
title: Power
description: >-
  Average and instantaneous power, the watt and the horsepower, the work done
  when the power is constant or varies with time, and the power expended by a
  force acting on a moving body — adapted from OpenStax University Physics
  Volume 1, Section 7.4.
source_section: "7.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Relate the work done during a time interval to the power delivered
- Find the power expended by a force acting on a moving body
{{< /callout >}}

The concept of work involves force and displacement; the work-energy theorem relates the net work done on a body to the difference in its kinetic energy, calculated between two points on its trajectory. None of these quantities or relations involves time explicitly, yet we know that the time available to accomplish a particular amount of work is frequently just as important to us as the amount itself. In the [chapter-opening figure](/physical-sciences/physics-1/07-work-and-kinetic-energy/), several sprinters may have achieved the same velocity at the finish, and therefore did the same amount of work, but the winner of the race did it in the least amount of time.

*Source note:* sprinters who reach the same velocity did the same amount of work only if they have the same mass, which the source does not say.

We express the relation between work done and the time interval involved in doing it, by introducing the concept of power. Since work can vary as a function of time, we first define **average power** as the work done during a time interval, divided by the interval,

$$P_\text{ave} = \frac{\Delta W}{\Delta t}$$

Then, we can define the **instantaneous power** (frequently referred to as just plain **power**).

{{< titledbox title="Power" >}}
Power is defined as the rate of doing work, or the limit of the average power for time intervals approaching zero,

$$P = \frac{dW}{dt}$$
{{< /titledbox >}}

If the power is constant over a time interval, the average power for that interval equals the instantaneous power, and the work done by the agent supplying the power is $W = P\Delta t$. If the power during an interval varies with time, then the work done is the time integral of the power,

$$W = \int P\,dt$$

The work-energy theorem relates how work can be transformed into kinetic energy. Since there are other forms of energy as well, as we discuss in the next chapter, in [Section 8.5 Sources of Energy](/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/05-sources-of-energy/), we can also define power as the rate of transfer of energy. Work and energy are measured in units of joules, so power is measured in units of joules per second, which has been given the SI name watts, abbreviation W: $1\ \text{J/s} = 1\ \text{W}$. Another common unit for expressing the power capability of everyday devices is horsepower: $1\ \text{hp} = 746\ \text{W}$.

**Example.** *Pull-Up Power.* An 80-kg army trainee does pull-ups on a horizontal bar (shown in the figure below). It takes the trainee 0.8 seconds to raise the body from a lower position to where the chin is above the bar. How much power do the trainee’s muscles supply moving his body from the lower position to where the chin is above the bar? (*Hint:* Make reasonable estimates for any quantities needed.)

{{< mediafigure src="physics-1/CNX_UPhysics_07_04_Pullup" kind="diagram" eager="true" alt="A man doing a pull-up, drawn twice from behind on one horizontal bar. At the left the man hangs from the bar with arms stretched up and the head below it. At the right the arms are bent and the head is above the bar. A short horizontal line is drawn from about the same height on the torso in each position, and the vertical distance between the two lines is labeled Δy. From each line a red arrow points straight down, labeled m times vector g; the two arrows are equally long." >}}
What is the power expended in doing ten pull-ups in ten seconds?
{{< /mediafigure >}}

**Strategy.** The work done against gravity, going up a distance $\Delta y$, is $mg\Delta y$. Let’s assume that $\Delta y$ = 2 ft ≈ 60 cm. Also, assume that the arms comprise 10% of the body mass and are not included in the moving mass. With these assumptions, we can calculate the work done.

*Source note:* the source prints “going up or down a distance”; the work done against gravity is $mg\Delta y$ for the way up.

**Solution.** The result we get, applying our assumptions, is

$$\begin{aligned} P &= \frac{mg(\Delta y)}{t} \\[6pt] &= \frac{0.9(80\ \text{kg})(9.8\ \text{m/s}^2)(0.60\ \text{m})}{0.8\ \text{s}} \\[6pt] &= 529\ \text{W} \end{aligned}$$

**Significance.** This is typical for power expenditure in strenuous exercise; in everyday units, it’s somewhat less than one horsepower ($1\ \text{hp} = 746\ \text{W}$).

*Source note:* the source prints “somewhat more than one horsepower”; 529 W is about 0.71 hp.

{{< fillin
  question="Estimate the power expended by a weightlifter raising a 150-kg barbell 2 m in 3 s. Use $g$ = 9.80 m/s². Enter the power in watts."
  answer="980"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$980\ \text{W}$"
  hint="Find the work done against gravity in raising the barbell, and use the definition of average power."
>}}

The power involved in moving a body can also be expressed in terms of the forces acting on it. If a force $\vec{\mathbf{F}}$ acts on a body that is displaced $d\vec{\mathbf{r}}$ in a time $dt$, the power expended by the force is

{{< equationbox >}}
$$\begin{aligned} P &= \frac{dW}{dt} = \frac{\vec{\mathbf{F}} \cdot d\vec{\mathbf{r}}}{dt} \\[6pt] &= \vec{\mathbf{F}} \cdot \left(\frac{d\vec{\mathbf{r}}}{dt}\right) = \vec{\mathbf{F}} \cdot \vec{\mathbf{v}} \end{aligned}$$
{{< /equationbox >}}

where $\vec{\mathbf{v}}$ is the velocity of the body. The fact that the limits implied by the derivatives exist, for the motion of a real body, justifies the rearrangement of the infinitesimals.

**Example.** *Automotive Power Driving Uphill.* How much power must an automobile engine expend to move a 1200-kg car up a 15% grade at 90 km/h (shown in the figure below)? Assume that 25% of this power is dissipated overcoming air resistance and friction.

{{< mediafigure src="physics-1/CNX_UPhysics_07_04_Ex2" kind="diagram" alt="A blue car, seen from the side, drives up a straight slope that rises to the right. The car is labeled m = 1200 kg, and the slope is labeled 15% grade. Above the slope, ahead of the car, a green arrow points up and to the right along the direction of the slope, labeled v = 90 km/h." >}}
We want to calculate the power needed to move a car up a hill at constant speed.
{{< /mediafigure >}}

**Strategy.** At constant velocity, there is no change in kinetic energy, so the net work done to move the car is zero. Therefore the power supplied by the engine to move the car equals the power expended against gravity, air resistance, and friction. By assumption, 75% of the power is supplied against gravity, which equals $-m\vec{\mathbf{g}} \cdot \vec{\mathbf{v}} = mgv\sin\theta$, where $\theta$ is the angle of the incline. A 15% grade means $\tan\theta = 0.15$. This reasoning allows us to solve for the power required.

*Source note:* the source prints the product $m\vec{\mathbf{g}} \cdot \vec{\mathbf{v}}$ without the minus sign before it, and “gravity and air resistance” where the 25% in the problem is for air resistance and friction.

**Solution.** Carrying out the suggested steps, we find

$$0.75P = mgv\sin(\tan^{-1} 0.15)$$

or

$$\begin{aligned} P &= \frac{(1200 \times 9.8\ \text{N})(90\ \text{m}/3.6\ \text{s})}{0.75} \\[6pt] &\quad \times \sin(8.53^\circ) \\[6pt] &= 58\ \text{kW} \end{aligned}$$

or about 78 hp. (You should supply the steps used to convert units.)

**Significance.** This is a reasonable amount of power for the engine of a small to mid-size car to supply ($1\ \text{hp} = 0.746\ \text{kW}$). Note that this is only the power expended to move the car. Much of the engine’s power goes elsewhere, for example, into waste heat. That’s why cars need radiators. Any remaining power could be used for acceleration, or to operate the car’s accessories.

## Summary

- Power is the rate of doing work; that is, the derivative of work with respect to time.
- Alternatively, the work done, during a time interval, is the integral of the power supplied over the time interval.
- The power delivered by a force, acting on a moving particle, is the dot product of the force and the particle’s velocity.

## Key terms

- **average power** — work done in a time interval divided by the time interval.
- **power** — (or instantaneous power) rate of doing work.

## Practice

### Relate the work done during a time interval to the power delivered

{{< multiplechoice
  question="Most electrical appliances are rated in watts. Does this rating depend on how long the appliance is on? (When off, it is a zero-watt device.)"
  answer="no"
  hint="Ask what quantity is measured in watts, and how that quantity is defined."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Most electrical appliances are rated in watts. Does this rating depend on how long the appliance is on? (When off, it is a zero-watt device.) Explain in terms of the definition of power." hint="Ask what quantity is measured in watts, and how that quantity is defined." >}}
Appliances are rated in terms of the energy consumed in a relatively small time interval. It does not matter how long the appliance is on, only the rate of change of energy per unit time.
===CHECKS===
appliances are rated in terms of the energy consumed in a relatively small time interval
it does not matter how long the appliance is on, only the rate of change of energy per unit time
{{< /selfcheck >}}

{{< selfcheck question="A spark of static electricity, such as that you might receive from a doorknob on a cold dry day, may carry a few hundred watts of power. Explain why you are not injured by such a spark." hint="Use the relation between power and the energy it delivers, and ask what else that energy depends on." >}}
The spark occurs over a relatively short time span, thereby delivering a very low amount of energy to your body.
===CHECKS===
the spark occurs over a relatively short time span
delivering a very low amount of energy to your body
{{< /selfcheck >}}

{{< fillin
  question="A person in good physical condition can put out 100 W of useful power for several hours at a stretch, perhaps by pedaling a mechanism that drives an electric generator. Neglecting any problems of generator efficiency and practical considerations such as resting time, how many people would it take to run a 4.00-kW electric clothes dryer? Enter the number of people."
  answer="40"
  answerForm="whole-number"
  answerDisplay="$40$"
  hint="Express the two powers in the same unit, and ask how many of the smaller one make up the larger."
>}}

{{< fillin
  question="A person in good physical condition can put out 100 W of useful power for several hours at a stretch, perhaps by pedaling a mechanism that drives an electric generator. Neglecting any problems of generator efficiency and practical considerations such as resting time, how many people would it take to replace a large electric power plant that generates 800 MW? Enter the number of people in millions."
  answer="8"
  answerForm="whole-number"
  answerDisplay="$8\ \text{million}$"
  hint="Express the two powers in the same unit, and ask how many of the smaller one make up the larger."
>}}

{{< fillin
  question="A large household air conditioner may consume 15.0 kW of power. What is the cost of operating this air conditioner 3.00 h per day for 30.0 d if the cost of electricity is \$0.110 per kW·h? Enter the cost in dollars."
  answer="149"
  accept="148"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="\$149"
  hint="The kilowatt-hour is a unit of energy. Use the relation between work and constant power to find the energy the air conditioner uses."
>}}

{{< fillin
  question="What is the average useful power output of a person who does $6.00 \times 10^{6}$ J of useful work in 8.00 h? Enter the average power in watts."
  answer="208"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$208\ \text{W}$"
  hint="Use the definition of average power, with every quantity in SI units."
>}}

{{< fillin
  question="A person does $6.00 \times 10^{6}$ J of useful work in 8.00 h. Working at this rate, how long will it take this person to lift 2000 kg of bricks 1.50 m to a platform? (Work done to lift his body can be omitted because it is not considered useful output here.) Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="141"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$141\ \text{s}$"
  hint="Find the work done against gravity in lifting the bricks, and use the relation between work and constant power."
>}}

{{< fillin
  question="How long will it take an 850-kg car with a useful power output of 40.0 hp (1 hp equals 746 W) to reach a speed of 15.0 m/s, neglecting friction? Enter the time in seconds."
  answer="3.20"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$3.20\ \text{s}$"
  hint="Use the work-energy theorem to find the work done on the car, then the relation between work and constant power."
>}}

{{< fillin
  question="An 850-kg car with a useful power output of 40.0 hp (1 hp equals 746 W) accelerates to a speed of 15.0 m/s, neglecting friction. How long will this acceleration take if the car also climbs a 3.00-m high hill in the process? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="4.04"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$4.04\ \text{s}$"
  hint="Ask what the engine’s work must supply besides the car’s kinetic energy, then use the relation between work and constant power."
>}}

{{< fillin
  question="How long would it take a $1.50 \times 10^{5}$-kg airplane with engines that produce 100 MW of power to reach a speed of 250 m/s and an altitude of 12.0 km if air resistance were negligible? Use $g$ = 9.80 m/s². Enter the time in seconds."
  answer="223"
  accept="224"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$223\ \text{s}$"
  hint="Ask what the work of the engines must supply, then use the relation between work and constant power."
>}}

*Source note:* the answer graded here is not the one the source prints for the time; the source’s value does not follow from the stem’s data.

{{< fillin
  question="A $1.50 \times 10^{5}$-kg airplane is to reach a speed of 250 m/s and an altitude of 12.0 km, with air resistance negligible. If it actually takes 900 s, what is the power? Use $g$ = 9.80 m/s². Enter the power in megawatts."
  answer="24.8"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$24.8\ \text{MW}$"
  hint="Ask what the work of the engines must supply, then use the definition of average power."
>}}

{{< fillin
  question="A $1.50 \times 10^{5}$-kg airplane is to reach a speed of 250 m/s and an altitude of 12.0 km, with air resistance negligible. If it actually takes 900 s, what is the power? Given this power, what is the average force of air resistance if the airplane takes 1200 s to reach 250 m/s? (*Hint:* You must find the distance the plane travels in 1200 s assuming constant acceleration.) (Take the airplane to reach the altitude of 12.0 km in the same 1200 s.) Use $g$ = 9.80 m/s². Enter the magnitude of the average force in kilonewtons."
  answer="50"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$50\ \text{kN}$"
  hint="Ask everything that the work of the engines must supply in the longer time, the work done against air resistance included, then use the work done by a constant force over the distance traveled."
>}}

*Source note:* the sentence in the question above that begins “Take the airplane” is added here; the source’s question gives the speed the airplane reaches in the 1200 s and leaves its altitude at that time open.

{{< fillin
  question="A man of mass 80 kg runs up a flight of stairs 20 m high in 10 s. How much power is used to lift the man? Use $g$ = 9.80 m/s². Enter the power in kilowatts."
  answer="1.6"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.6\ \text{kW}$"
  hint="Find the work done against gravity, and use the definition of average power."
>}}

{{< fillin
  question="A man of mass 80 kg runs up a flight of stairs 20 m high in 10 s. If the man’s body is 25% efficient, how much power does he expend? Use $g$ = 9.80 m/s². Enter the power in kilowatts."
  answer="6.3"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.3\ \text{kW}$"
  hint="The efficiency is the fraction of the power he expends that goes into lifting his body."
>}}

### Find the power expended by a force acting on a moving body

{{< multiplechoice
  question="Can the power expended by a force be negative?"
  answer="yes"
  hint="Use the equation for the power expended by a force on a moving body, and ask what decides the sign of a dot product."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Can the power expended by a force be negative? Give the reason for your answer." hint="Use the equation for the power expended by a force on a moving body, and ask what decides the sign of a dot product." >}}
If the force is antiparallel or points in an opposite direction to the velocity, the power expended can be negative.

*Source note:* the source’s answer gives one case; the power is negative whenever the angle between the force and the velocity is greater than 90°.
===CHECKS===
if the force is antiparallel or points in an opposite direction to the velocity, the power expended can be negative
{{< /selfcheck >}}

{{< fillin
  question="An electron in a television tube is accelerated uniformly from rest to a speed of $8.4 \times 10^{7}$ m/s over a distance of 2.5 cm. What is the power delivered to the electron at the instant that its displacement is 1.0 cm? (The mass of the electron is in [Appendix C](/physical-sciences/physics-1/appendices/c-fundamental-constants/).) Enter the power in microwatts."
  answer="6.8"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.8\ \mu\text{W}$"
  hint="Use the equation for the power expended by a force on a moving body. The equations of Section 3.4 Motion with Constant Acceleration relate the speed, the acceleration, and the displacement."
>}}

{{< fillin
  question="A girl pulls her 15-kg wagon along a flat sidewalk by applying a 10-N force at $37^\circ$ to the horizontal. Assume that friction is negligible and that the wagon starts from rest. How much work does the girl do on the wagon in the first 2.0 s? Enter the work in joules."
  answer="8.5"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.5\ \text{J}$"
  hint="Ask which component of the force acts along the motion, and use Newton’s second law to find how the wagon moves."
>}}

{{< fillin
  question="A girl pulls her 15-kg wagon along a flat sidewalk by applying a 10-N force at $37^\circ$ to the horizontal. Assume that friction is negligible and that the wagon starts from rest. How much instantaneous power does she exert at $t$ = 2.0 s? Enter the power in watts."
  answer="8.5"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.5\ \text{W}$"
  hint="Use Newton’s second law to find how the wagon moves, and the equation for the power expended by a force on a moving body."
>}}

{{< fillin
  question="When jogging at 13 km/h on a level surface, a 70-kg man uses energy at a rate of approximately 850 W. Using the facts that the “human engine” is approximately 25% efficient, determine the rate at which this man uses energy when jogging up a $5.0^\circ$ slope at this same speed. Assume that the frictional retarding force is the same in both cases. Use $g$ = 9.80 m/s². Enter the rate in kilowatts."
  answer="1.7"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.7\ \text{kW}$"
  hint="The efficiency is the fraction of the energy used that does mechanical work. Ask what force the man works against on the slope that he does not work against on the level."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 7.4: Power](https://openstax.org/books/university-physics-volume-1/pages/7-4-power) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: its boxed equation kept in a box; its titled box kept as a box with its title; the source’s equations typeset as KaTeX math, without the punctuation that ends them, and the symbols of quantities set as math in running text; three long displays broken onto separate rows; the two worked examples set as prose, with the parts the source titles; numbered references to figures replaced by descriptions, the words “chapter-opening figure” linked to the chapter’s opening page, and the section meant by “the next chapter” named by its number and title and linked to its page; the Check Your Understanding exercise carried as one fill-in at its source position, without its label, with a sentence added after its stem naming the quantity to enter, its printed answer serving as the key rather than appearing as text; the 12 end-of-section exercises the source keys (three Conceptual Questions and nine Problems) adapted into the interactive Practice block as 21 items (16 fill-ins, two multiple-choice items, and three self-checks), with a sentence added after each fill-in stem naming what to enter, and the 11 exercises without a printed answer omitted; the exercises with lettered parts divided into one item per part, each keeping the data it needs, and the questions on an appliance’s rating and on the sign of the power each divided into a multiple-choice item and a self-check, with a sentence asking for the reason added to the self-check on the sign of the power; the number of people who would replace a power plant asked for in millions; a sentence saying where the electron’s mass is found, with a link to Appendix C, added to the question on the television tube; the condition that air resistance is negligible, which the source states in its first question on the airplane, carried into the two questions after it; a sentence saying when the airplane reaches its altitude added to the question on the average force of air resistance, with a Source note; a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none; the magnitude alone asked for the average force of air resistance, where the source’s answer prints no direction; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; the source’s key for the time the airplane takes with air resistance negligible corrected, with a Source note; in the pull-up example, the direction of motion in its Strategy and the comparison with one horsepower in its Significance corrected, and in the uphill example, the expression for the power supplied against gravity corrected and friction named beside air resistance in its Strategy, each paragraph with a Source note; Source notes added on the masses of the sprinters and, inside the model answer on the sign of the power, on the case that answer gives; and the two figures re-encoded as WebP, with alt text written from the artwork.</small>
