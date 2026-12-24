---
title: Estimates and Fermi Calculations
description: >-
  Strategies for estimating lengths, areas, volumes, and masses, bounding a
  quantity between two others, working to one significant figure, and checking
  that an estimate makes sense — adapted from OpenStax University Physics
  Volume 1, Section 1.5.
source_section: "1.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Estimate the values of physical quantities.
{{< /callout >}}

On many occasions, physicists, other scientists, and engineers need to make *estimates* for a particular quantity. Other terms sometimes used are *guesstimates*, *order-of-magnitude approximations*, *back-of-the-envelope calculations*, or *Fermi calculations*. (The physicist Enrico Fermi mentioned earlier, in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/), was famous for his ability to estimate various kinds of data with surprising precision.) Will that piece of equipment fit in the back of the car or do we need to rent a truck? How long will this download take? About how large a current will there be in this circuit when it is turned on? How many houses could a proposed power plant actually power if it is built? Note that estimating does not mean guessing a number or a formula at random. Rather, **estimation** means using prior experience and sound physical reasoning to arrive at a rough idea of a quantity’s value. Because the process of determining a reliable approximation usually involves the identification of correct physical principles and a good guess about the relevant variables, estimating is very useful in developing physical intuition. Estimates also allow us to perform “sanity checks” on calculations or policy proposals by helping us rule out certain scenarios or unrealistic numbers. They allow us to challenge others (as well as ourselves) in our efforts to learn truths about the world.

Many estimates are based on formulas in which the input quantities are known only to a limited precision. As you develop physics problem-solving skills (which are applicable to a wide variety of fields), you also will develop skills at estimating. You develop these skills by thinking quantitatively and being willing to take risks. As with any skill, experience helps. Familiarity with dimensions (see the table of base quantities and their dimensions in [Section 1.4 Dimensional Analysis](/physical-sciences/physics-1/01-units-and-measurement/04-dimensional-analysis/)) and units (see the table of base quantities and their SI units and the table of metric prefixes in [Section 1.2 Units and Standards](/physical-sciences/physics-1/01-units-and-measurement/02-units-and-standards/)), and the scales of base quantities (see the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/)) also helps.

To make some progress in estimating, you need to have some definite ideas about how variables may be related. The following strategies may help you in practicing the art of estimation:

- *Get big lengths from smaller lengths.* When estimating lengths, remember that anything can be a ruler. Thus, imagine breaking a big thing into smaller things, estimate the length of one of the smaller things, and multiply to get the length of the big thing. For example, to estimate the height of a building, first count how many floors it has. Then, estimate how big a single floor is by imagining how many people would have to stand on each other’s shoulders to reach the ceiling. Last, estimate the height of a person. The product of these three estimates is your estimate of the height of the building. It helps to have memorized a few length scales relevant to the sorts of problems you find yourself solving. For example, knowing some of the length scales in the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/) might come in handy. Sometimes it also helps to do this in reverse—that is, to estimate the length of a small thing, imagine a bunch of them making up a bigger thing. For example, to estimate the thickness of a sheet of paper, estimate the thickness of a stack of paper and then divide by the number of pages in the stack. These same strategies of breaking big things into smaller things or aggregating smaller things into a bigger thing can sometimes be used to estimate other physical quantities, such as masses and times.
- *Get areas and volumes from lengths.* When dealing with an area or a volume of a complex object, introduce a simple model of the object such as a sphere or a box. Then, estimate the linear dimensions (such as the radius of the sphere or the length, width, and height of the box) first, and use your estimates to obtain the volume or area from standard geometric formulas. If you happen to have an estimate of an object’s area or volume, you can also do the reverse; that is, use standard geometric formulas to get an estimate of its linear dimensions.
- *Get masses from volumes and densities.* When estimating masses of objects, it can help first to estimate its volume and then to estimate its mass from a rough estimate of its average density (recall, density has dimension mass over length cubed, so mass is density times volume). For this, it helps to remember that the density of air is around 1 kg/m³, the density of water is $10^{3}$ kg/m³, and the densest everyday solids max out at around $10^{4}$ kg/m³. Asking yourself whether an object floats or sinks in either air or water gets you a ballpark estimate of its density. You can also do this the other way around; if you have an estimate of an object’s mass and its density, you can use them to get an estimate of its volume.
- *If all else fails, bound it.* For physical quantities for which you do not have a lot of intuition, sometimes the best you can do is think something like: Well, it must be bigger than this and smaller than that. For example, suppose you need to estimate the mass of a moose. Maybe you have a lot of experience with moose and know their average mass offhand. If so, great. But for most people, the best they can do is to think something like: It must be bigger than a person (of order $10^{2}$ kg) and less than a car (of order $10^{3}$ kg). If you need a single number for a subsequent calculation, you can take the geometric mean of the upper and lower bound—that is, you multiply them together and then take the square root. For the moose mass example, this would be

  $$\begin{aligned} \left(10^{2} \times 10^{3}\right)^{0.5} &= 10^{2.5} = 10^{0.5} \times 10^{2} \\ &\approx 3 \times 10^{2}\ \text{kg} \end{aligned}$$

  The tighter the bounds, the better. Also, no rules are unbreakable when it comes to estimation. If you think the value of the quantity is likely to be closer to the upper bound than the lower bound, then you may want to bump up your estimate from the geometric mean by an order or two of magnitude.

  *Source note:* with the bounds of this paragraph, an adjustment of even one order of magnitude passes the upper bound. The geometric mean is about 300 kg, ten times that is about 3000 kg, and the upper bound is $10^{3}$ kg, so the bounds allow an adjustment by a factor of two or three.

- *One “sig. fig.” is fine.* There is no need to go beyond one significant figure, or one digit in the coefficient of an expression in scientific notation, when doing calculations to obtain an estimate. In most cases, the order of magnitude is good enough. The goal is just to get in the ballpark figure, so keep the arithmetic as simple as possible.
- *Ask yourself: Does this make any sense?* Last, check to see whether your answer is reasonable. How does it compare with the values of other quantities with the same dimensions that you already know or can look up easily? If you get some wacky answer (for example, if you estimate the mass of the Atlantic Ocean to be bigger than the mass of Earth, or some time span to be longer than the age of the universe), first check to see whether your units are correct. Then, check for arithmetic errors. Then, rethink the logic you used to arrive at your answer. If everything checks out, you may have just proved that some slick new idea is actually bogus.

**Example.** *Mass of Earth’s Oceans.* Estimate the total mass of the oceans on Earth.

**Strategy.** We know the density of water is about $10^{3}$ kg/m³, so we start with the advice to “get masses from densities and volumes.” Thus, we need to estimate the volume of the planet’s oceans. Using the advice to “get areas and volumes from lengths,” we can estimate the volume of the oceans as surface area times average depth, or $V = AD$. We know the diameter of Earth from the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/) and we know that most of Earth’s surface is covered in water, so we can estimate the surface area of the oceans as being roughly equal to the surface area of the planet. By following the advice to “get areas and volumes from lengths” again, we can approximate Earth as a sphere and use the formula for the surface area of a sphere of diameter $d$—that is, $A = \pi d^2$, to estimate the surface area of the oceans. Now we just need to estimate the average depth of the oceans. For this, we use the advice: “If all else fails, bound it.” We happen to know the deepest points in the ocean are around 10 km and that it is not uncommon for the ocean to be deeper than 1 km, so we take the average depth to be around $(10^{3} \times 10^{4})^{0.5} \approx 3 \times 10^{3}\ \text{m}$. Now we just need to put it all together, heeding the advice that “one ‘sig. fig.’ is fine.”

**Solution.** We estimate the surface area of Earth (and hence the surface area of Earth’s oceans) to be roughly

$$A = \pi d^2 = \pi(10^{7}\ \text{m})^2 \approx 3 \times 10^{14}\ \text{m}^2$$

Next, using our average depth estimate of $D$ = $3 \times 10^{3}$ m, which was obtained by bounding, we estimate the volume of Earth’s oceans to be

$$\begin{aligned} V = AD &= (3 \times 10^{14}\ \text{m}^2)(3 \times 10^{3}\ \text{m}) \\ &= 9 \times 10^{17}\ \text{m}^3 \end{aligned}$$

Last, we estimate the mass of the world’s oceans to be

$$\begin{aligned} M = \rho V &= (10^{3}\ \text{kg/m}^3)(9 \times 10^{17}\ \text{m}^3) \\ &= 9 \times 10^{20}\ \text{kg} \end{aligned}$$

Thus, we estimate that the order of magnitude of the mass of the planet’s oceans is $10^{21}$ kg.

**Significance.** To verify our answer to the best of our ability, we first need to answer the question: Does this make any sense? From the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/), we see the mass of Earth’s atmosphere is on the order of $10^{19}$ kg and the mass of Earth is on the order of $10^{25}$ kg. It is reassuring that our estimate of $10^{21}$ kg for the mass of Earth’s oceans falls somewhere between these two. So, yes, it does seem to make sense. It just so happens that we did a search on the Web for “mass of oceans” and the top search results all said $1.4 \times 10^{21}$ kg, which is the same order of magnitude as our estimate. Now, rather than having to trust blindly whoever first put that number up on a website (most of the other sites probably just copied it from them, after all), we can have a little more confidence in it.

{{< fillin
  question="The table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/) says the mass of the atmosphere is $10^{19}$ kg. Assuming the density of the atmosphere is 1 kg/m³, estimate the height of Earth’s atmosphere. Use the surface area of Earth from the example above, and enter the height in meters, to one significant figure."
  answer="3\times10^{4}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$3 \times 10^{4}\ \text{m}$"
  hint="Model the atmosphere as the example above models the oceans, a layer spread over the whole surface of Earth, and use the definition of density."
>}}

{{< multiplechoice
  question="The table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/) says the mass of the atmosphere is $10^{19}$ kg. Assuming the density of the atmosphere is 1 kg/m³, estimate the height of Earth’s atmosphere. Do you think your answer is an underestimate or an overestimate? Explain why."
  answer="an underestimate"
  hint="Reread the first sentence of the Strategy in the example above, which takes one density for all the water of the oceans, and ask whether taking one density is as sound for the whole atmosphere."
>}}
an underestimate
an overestimate
{{< /multiplechoice >}}

{{< selfcheck question="The table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/) says the mass of the atmosphere is $10^{19}$ kg. Assuming the density of the atmosphere is 1 kg/m³, estimate the height of Earth’s atmosphere. Do you think your answer is an underestimate or an overestimate? Explain why." hint="Reread the first sentence of the Strategy in the example above, which takes one density for all the water of the oceans, and ask whether taking one density is as sound for the whole atmosphere." >}}
$3 \times 10^{4}$ m or 30 km. It is probably an underestimate because the density of the atmosphere decreases with altitude. (In fact, 30 km does not even get us out of the stratosphere.)
===CHECKS===
it is probably an underestimate
the density of the atmosphere decreases with altitude
{{< /selfcheck >}}

How many piano tuners are there in New York City? How many leaves are on that tree? If you are studying photosynthesis or thinking of writing a smartphone app for piano tuners, then the answers to these questions might be of great interest to you. Otherwise, you probably couldn’t care less what the answers are. However, these are exactly the sorts of estimation problems that people in various tech industries have been asking potential employees to evaluate their quantitative reasoning skills. If building physical intuition and evaluating quantitative claims do not seem like sufficient reasons for you to practice estimation problems, how about the fact that being good at them just might land you a high-paying job?

{{< callout type="info" >}}
**Interactive**

For practice estimating relative lengths, areas, and volumes, check out this [PhET simulation](https://openstax.org/l/21lengthgame), titled “Estimation.”
{{< /callout >}}

## Summary

- An estimate is a rough educated guess at the value of a physical quantity based on prior experience and sound physical reasoning. Some strategies that may help when making an estimate are as follows:
  - Get big lengths from smaller lengths.
  - Get areas and volumes from lengths.
  - Get masses from volumes and densities.
  - If all else fails, bound it.
  - One “sig. fig.” is fine.
  - Ask yourself: Does this make any sense?

## Key terms

- **estimation** — using prior experience and sound physical reasoning to arrive at a rough idea of a quantity’s value; sometimes called an “order-of-magnitude approximation,” a “guesstimate,” a “back-of-the-envelope calculation,” or a “Fermi calculation.”

## Practice

### Estimate the values of physical quantities

{{< fillin
  question="Assuming the human body is primarily made of water, estimate the number of molecules in it. (Note that water has a molecular mass of 18 g/mol and there are roughly $10^{24}$ molecules in a mole.) Take the mass of a person from the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/). Round each quantity to its order of magnitude first, then enter the number as a power of ten."
  answer="10^{28}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{28}\ \text{molecules}$"
  hint="Kilograms to grams to moles to molecules. To round a number to its order of magnitude, use the rule in Section 1.1 The Scope and Scale of Physics: write the number in scientific notation, and compare its first factor with $\sqrt{10}$, about 3.16."
>}}

*Source note:* the stem of the item above, and its answer, correct one word that the source prints by mistake.

{{< fillin
  question="Estimate the number of molecules that make up Earth, assuming an average molecular mass of 30 g/mol. (Note there are on the order of $10^{24}$ objects per mole.) Take the mass of Earth from the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/). Round each quantity to its order of magnitude first, then enter the number as a power of ten."
  answer="10^{51}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{51}\ \text{molecules}$"
  hint="Kilograms to grams to moles to molecules. To round a number to its order of magnitude, use the rule in Section 1.1 The Scope and Scale of Physics: write the number in scientific notation, and compare its first factor with $\sqrt{10}$, about 3.16."
>}}

{{< fillin
  question="Roughly how many solar systems would it take to tile the disk of the Milky Way? Take the diameters of the Milky Way and the solar system from the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/), and enter the number as a power of ten."
  answer="10^{16}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{16}\ \text{solar systems}$"
  hint="Reread the strategy on areas and volumes, and ask what kind of quantity one tile covers."
>}}

{{< fillin
  question="The average density of the Sun is on the order of $10^{3}$ kg/m³. Estimate the diameter of the Sun. (The mass of the Sun is about $10^{30}$ kg.) Enter the diameter in meters, as a power of ten."
  answer="10^{9}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{9}\ \text{m}$"
  hint="Reread the strategies on masses and densities and on areas and volumes; each of them can also be used in reverse."
>}}

{{< fillin
  question="The average density of the Sun is on the order of $10^{3}$ kg/m³. Given that the Sun subtends an angle of about half a degree in the sky, estimate its distance from Earth. (The mass of the Sun is about $10^{30}$ kg.) Enter the distance in meters, as a power of ten."
  answer="10^{11}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{11}\ \text{m}$"
  hint="Estimate the Sun’s diameter first. Then picture that diameter as a short arc of a large circle centered on Earth, and use the arc length formula, $s = r\theta$, with the angle in radians; an exercise in Section 1.4 Dimensional Analysis states it."
>}}

*Source note:* the stems of the two items above each supply one word that the source leaves out, and the stem of the second leaves out one word that the source prints by mistake.

{{< selfcheck question="A floating-point operation is a single arithmetic operation such as addition, subtraction, multiplication, or division. Estimate the maximum number of floating-point operations a human being could possibly perform in a lifetime." hint="Decide how fast a person could do simple arithmetic, and find the length of a human lifetime in the table of orders of magnitude in Section 1.1 The Scope and Scale of Physics." >}}
A good answer states a rate at which a person could perform the operations, states the length of a human lifetime, and gives the total number of operations as an order of magnitude. Sample answer: A reasonable estimate might be one operation per second for a total of $10^{9}$ in a lifetime, since a human lifetime is about $10^{9}$ s.
===CHECKS===
states a rate at which a person could perform the operations
states the length of a human lifetime
gives the total number of operations as an order of magnitude
{{< /selfcheck >}}

{{< fillin
  question="A floating-point operation is a single arithmetic operation such as addition, subtraction, multiplication, or division. How long would it take a supercomputer to perform that many floating-point operations? (Take $10^{9}$ operations, an estimate of the maximum number a human being could perform in a lifetime.) Take the time for a single floating-point operation from the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/), and enter the time in seconds, as a power of ten."
  answer="10^{-8}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{-8}\ \text{s}$"
  hint="Picture the operations done one directly after another, and ask how long the whole run of them lasts."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 1.5: Estimates and Fermi Calculations](https://openstax.org/books/university-physics-volume-1/pages/1-5-estimates-and-fermi-calculations) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations and powers of ten typeset as KaTeX math, without the punctuation that ends them, its quantity symbols set as math in running text, and the equation in the strategy on bounding a quantity and the last two equations of the worked example broken into aligned rows to fit the column; the numbered references to tables and a figure replaced by describing phrases, and each reference to another section of this book linked to that section’s page, with the section meant by “mentioned earlier” named; one comma in the definition of the key term moved inside the quotation mark beside it; the worked example set as prose, with the parts the source titles; the Interactive box rendered as a callout, its link extended over the word “simulation”; the Check Your Understanding question adapted as three items at its source position (a fill-in, a multiple-choice item, and a self-check), without its label, its printed answer serving as the key and as the model answer, with a sentence added after the fill-in’s stem naming the surface area to use and what to enter; the five end-of-section exercises the source keys, all Problems, adapted into the interactive Practice block as seven items (six fill-ins and one self-check), one item per lettered part, the opening sentence of each two-part exercise repeated with each part; a sentence added after each fill-in’s stem naming what to enter and, since the source leaves the choice of data open, which entries of the table of orders of magnitude to use, or, in the exercise on the Sun, a sentence giving the Sun’s mass; in the two exercises on numbers of molecules, a sentence saying that each quantity is rounded to its order of magnitude first; the number of operations to use, with what it stands for, added to the second question of the exercise on floating-point operations, which leans on the first; one word added to the stems on the Sun and one left out of the second of them, with a Source note; the word “atoms” corrected in the stem and in the answer of the exercise on the human body, with a Source note; a Source note added on the size of the adjustment in the strategy on bounding a quantity; an opening sentence, the label “Sample answer:”, and a closing clause that gives the datum behind the source’s total added to the model answer on floating-point operations; the volume of the Sun, which the source’s answer gives as a step, not asked; and the five end-of-section exercises the source prints no answer for omitted.</small>
