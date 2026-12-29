---
title: Unit Conversion
description: >-
  Conversion factors as ratios that cancel unwanted units, conversions between
  nonmetric and metric units, and conversions of squared, cubed, and derived
  units — adapted from OpenStax University Physics Volume 1, Section 1.3.
source_section: "1.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use conversion factors to express the value of a given quantity in different units.
{{< /callout >}}

It is often necessary to convert from one unit to another. For example, if you are reading a European cookbook, some quantities may be expressed in units of liters and you need to convert them to cups. Or perhaps you are reading walking directions from one location to another and you are interested in how many miles you will be walking. In this case, you may need to convert units of feet or meters to miles.

Let’s consider a simple example of how to convert units. Suppose we want to convert 80 m to kilometers. The first thing to do is to list the units you have and the units to which you want to convert. In this case, we have units in *meters* and we want to convert to *kilometers*. Next, we need to determine a conversion factor relating meters to kilometers. A **conversion factor** is a ratio that expresses how many of one unit are equal to another unit. For example, there are 12 in. in 1 ft, 1609 m in 1 mi, 100 cm in 1 m, 60 s in 1 min, and so on. Refer to [Appendix B](/physical-sciences/physics-1/appendices/b-conversion-factors/) for a more complete list of conversion factors. In this case, we know that there are 1000 m in 1 km. Now we can set up our unit conversion. We write the units we have and then multiply them by the conversion factor so the units cancel out, as shown:

$$80\ \cancel{\text{m}} \times \frac{1\ \text{km}}{1{,}000\ \cancel{\text{m}}} = 0.080\ \text{km}$$

Note that the unwanted meter unit cancels, leaving only the desired kilometer unit. You can use this method to convert between any type of unit. Now, the conversion of 80 m to kilometers is simply the use of a metric prefix, as we saw in the preceding section ([Section 1.2 Units and Standards](/physical-sciences/physics-1/01-units-and-measurement/02-units-and-standards/)), so we can get the same answer just as easily by noting that

$$\begin{aligned} 80\ \text{m} &= 8.0 \times 10^{1}\ \text{m} \\ &= 8.0 \times 10^{-2}\ \text{km} \\ &= 0.080\ \text{km} \end{aligned}$$

since “kilo-” means $10^{3}$ (see the table of metric prefixes in [Section 1.2 Units and Standards](/physical-sciences/physics-1/01-units-and-measurement/02-units-and-standards/)) and $1 = -2 + 3$. However, using conversion factors is handy when converting between units that are not metric or when converting between derived units, as the following examples illustrate.

**Example.** *Converting Nonmetric Units to Metric.* The distance from the university to home is 10 mi and it usually takes 20 min to drive this distance. Calculate the average speed in meters per second (m/s). (*Note:* Average speed is distance traveled divided by time of travel.)

**Strategy.** First we calculate the average speed using the given units, then we can get the average speed into the desired units by picking the correct conversion factors and multiplying by them. The correct conversion factors are those that cancel the unwanted units and leave the desired units in their place. In this case, we want to convert miles to meters, so we need to know the fact that there are 1609 m in 1 mi. We also want to convert minutes to seconds, so we use the conversion of 60 s in 1 min.

**Solution.**

1. Calculate average speed. Average speed is distance traveled divided by time of travel. (Take this definition as a given for now. Average speed and other motion concepts are covered in later chapters.) In equation form,

   $$\text{Average speed} = \frac{\text{Distance}}{\text{Time}}$$

2. Substitute the given values for distance and time:

   $$\text{Average speed} = \frac{10\ \text{mi}}{20\ \text{min}} = 0.50\ \frac{\text{mi}}{\text{min}}$$

3. Convert miles per minute to meters per second by multiplying by the conversion factor that cancels miles and leaves meters, and also by the conversion factor that cancels minutes and leaves seconds:

   $$\begin{aligned} &0.50\ \frac{\cancel{\text{mile}}}{\cancel{\text{min}}} \times \frac{1{,}609\ \text{m}}{1\ \cancel{\text{mile}}} \times \frac{1\ \cancel{\text{min}}}{60\ \text{s}} \\[6pt] &\quad = \frac{(0.50)(1{,}609)}{60}\ \text{m/s} \\[6pt] &\quad = 13\ \text{m/s} \end{aligned}$$

**Significance.** Check the answer in the following ways:

1. Be sure the units in the unit conversion cancel correctly. If the unit conversion factor was written upside down, the units do not cancel correctly in the equation. We see the “miles” in the numerator in 0.50 mi/min cancels the “mile” in the denominator in the first conversion factor. Also, the “min” in the denominator in 0.50 mi/min cancels the “min” in the numerator in the second conversion factor.
2. Check that the units of the final answer are the desired units. The problem asked us to solve for average speed in units of meters per second and, after the cancellations, the only units left are a meter (m) in the numerator and a second (s) in the denominator, so we have indeed obtained these units.

{{< fillin
  question="Light travels about 9 Pm in a year. Given that a year is about $3 \times 10^{7}$ s, what is the speed of light in meters per second? Enter the speed in m/s."
  answer="3\times10^{8}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$3 \times 10^{8}\ \text{m/s}$"
  hint="Find what the prefix “peta-” stands for in the table of metric prefixes in Section 1.2 Units and Standards, and use the definition of average speed."
>}}

**Example.** *Converting between Metric Units.* The density of iron is 7.86 g/cm³ under standard conditions. Convert this to kg/m³.

**Strategy.** We need to convert grams to kilograms and cubic centimeters to cubic meters. The conversion factors we need are $1\ \text{kg} = 10^{3}\ \text{g}$ and $1\ \text{cm} = 10^{-2}\ \text{m}$. However, we are dealing with cubic centimeters ($\text{cm}^3 = \text{cm} \times \text{cm} \times \text{cm}$), so we have to use the second conversion factor three times (that is, we need to cube it). The idea is still to multiply by the conversion factors in such a way that they cancel the units we want to get rid of and introduce the units we want to keep.

**Solution.**

$$\begin{aligned} &7.86\ \frac{\cancel{\text{g}}}{\cancel{\text{cm}}\ ^3} \times \frac{\text{kg}}{10^{3}\ \cancel{\text{g}}} \times \left(\frac{\cancel{\text{cm}}}{10^{-2}\ \text{m}}\right)^3 \\[6pt] &\quad = \frac{7.86}{(10^{3})(10^{-6})}\ \text{kg/m}^3 \\[6pt] &\quad = 7.86 \times 10^{3}\ \text{kg/m}^3 \end{aligned}$$

**Significance.** Remember, it’s always important to check the answer.

1. Be sure to cancel the units in the unit conversion correctly. We see that the gram (“g”) in the numerator in 7.86 g/cm³ cancels the “g” in the denominator in the first conversion factor. Also, the three factors of “cm” in the denominator in 7.86 g/cm³ cancel with the three factors of “cm” in the numerator that we get by cubing the second conversion factor.
2. Check that the units of the final answer are the desired units. The problem asked for us to convert to kilograms per cubic meter. After the cancellations just described, we see the only units we have left are “kg” in the numerator and three factors of “m” in the denominator (that is, one factor of “m” cubed, or “m³”). Therefore, the units on the final answer are correct.

{{< fillin
  question="We know from the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics/) that the diameter of Earth is on the order of $10^{7}$ m, so the order of magnitude of its surface area is $10^{14}$ m². What is that in square kilometers (that is, km²)? (Try doing this both by converting $10^{7}$ m to km and then squaring it and then by converting $10^{14}$ m² directly to square kilometers. You should get the same answer both ways.) Enter the surface area in square kilometers, as a power of ten."
  answer="10^{8}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{8}\ \text{km}^2$"
  hint="Write the conversion factor that relates meters and kilometers, and ask how many times a squared unit needs it."
>}}

Unit conversions may not seem very interesting, but not doing them can be costly. One famous example of this situation was seen with the *Mars Climate Orbiter*. This probe was launched by NASA on December 11, 1998. On September 23, 1999, while attempting to guide the probe into its planned orbit around Mars, NASA lost contact with it. Subsequent investigations showed a piece of software called SM_FORCES (or “small forces”) was recording thruster performance data in the English units of pound-force-seconds (lbf-s). However, other pieces of software that used these values for course corrections expected them to be recorded in the SI units of newton-seconds (N-s), as dictated in the software interface protocols. This error caused the probe to follow a very different trajectory from what NASA thought it was following, which most likely caused the probe either to burn up in the Martian atmosphere or to shoot out into space. This failure to pay attention to unit conversions cost hundreds of millions of dollars, not to mention all the time invested by the scientists and engineers who worked on the project.

{{< multiplechoice
  question="Given that 1 lbf (pound-force) is 4.45 N, were the numbers being output by SM_FORCES too big or too small?"
  answer="too small"
  hint="Take one pound-force-second, and compare the number SM_FORCES would record for it with the number the other software expected."
>}}
too big
too small
{{< /multiplechoice >}}

## Summary

- To convert a quantity from one unit to another, multiply by conversion factors in such a way that you cancel the units you want to get rid of and introduce the units you want to end up with.
- Be careful with areas and volumes. Units obey the rules of algebra so, for example, if a unit is squared we need two factors to cancel it.

## Key terms

- **conversion factor** — a ratio that expresses how many of one unit are equal to another unit.

## Practice

### Use conversion factors to express the value of a given quantity in different units

{{< fillin
  question="The speed limit on some interstate highways is roughly 100 km/h. What is this in meters per second? Enter the speed in m/s."
  answer="27.8"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$27.8\ \text{m/s}$"
  hint="List the units you have and the units you want, then write a conversion factor for each unit that must change, oriented so that the unwanted unit cancels."
>}}

{{< fillin
  question="The speed limit on some interstate highways is roughly 100 km/h. How many miles per hour is this? Enter the speed in mi/h."
  answer="62.1"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$62.1\ \text{mi/h}$"
  hint="List the units you have and the units you want, then write a conversion factor for each unit that must change, oriented so that the unwanted unit cancels."
>}}

{{< selfcheck question="In SI units, speeds are measured in meters per second (m/s). But, depending on where you live, you’re probably more comfortable thinking of speeds in terms of either kilometers per hour (km/h) or miles per hour (mi/h). In this problem, you will see that 1 m/s is roughly 4 km/h or 2 mi/h, which is handy to use when developing your physical intuition. More precisely, show that 1.0 m/s = 3.6 km/h." hint="Start from 1.0 m/s, and write out each conversion factor with its units so that you can see which ones cancel." >}}
Multiply by the conversion factor that cancels meters and leaves kilometers, and by the conversion factor that cancels seconds and leaves hours, with $60 \times 60 = 3{,}600$ s in 1 h:

$$\begin{aligned} &1.0\ \frac{\cancel{\text{m}}}{\cancel{\text{s}}} \times \frac{1\ \text{km}}{1{,}000\ \cancel{\text{m}}} \times \frac{3{,}600\ \cancel{\text{s}}}{1\ \text{h}} \\[6pt] &\quad = 3.6\ \text{km/h} \end{aligned}$$

So a speed of 1.0 m/s is 3.6 km/h.
===CHECKS===
the conversion factor that cancels meters and leaves kilometers
the conversion factor that cancels seconds and leaves hours
{{< /selfcheck >}}

{{< selfcheck question="In SI units, speeds are measured in meters per second (m/s). But, depending on where you live, you’re probably more comfortable thinking of speeds in terms of either kilometers per hour (km/h) or miles per hour (mi/h). In this problem, you will see that 1 m/s is roughly 4 km/h or 2 mi/h, which is handy to use when developing your physical intuition. More precisely, show that 1.0 m/s = 2.2 mi/h." hint="Start from 1.0 m/s, and write out each conversion factor with its units so that you can see which ones cancel." >}}
Multiply by the conversion factor that cancels meters and leaves miles, and by the conversion factor that cancels seconds and leaves hours, with 1609 m in 1 mi and 3600 s in 1 h:

$$\begin{aligned} &1.0\ \frac{\cancel{\text{m}}}{\cancel{\text{s}}} \times \frac{1\ \text{mi}}{1{,}609\ \cancel{\text{m}}} \times \frac{3{,}600\ \cancel{\text{s}}}{1\ \text{h}} \\[6pt] &\quad = 2.2\ \text{mi/h} \end{aligned}$$

So a speed of 1.0 m/s is 2.2 mi/h, to two significant figures.
===CHECKS===
the conversion factor that cancels meters and leaves miles
the conversion factor that cancels seconds and leaves hours
{{< /selfcheck >}}

*Source note:* the stem of the two items above leaves out one word that the source prints by mistake.

{{< fillin
  question="Soccer fields vary in size. A large soccer field is 115 m long and 85.0 m wide. What is its area in square feet? (Assume that 1 m = 3.281 ft.) Enter the area in square feet."
  answer="1.05\times10^{5}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.05 \times 10^{5}\ \text{ft}^2$"
  hint="Reread the last point of the Summary, on areas and volumes, before you use the conversion factor."
>}}

{{< fillin
  question="Mount Everest, at 29,028 ft, is the tallest mountain on Earth. What is its height in kilometers? (Assume that 1 m = 3.281 ft.) Enter the height in kilometers."
  answer="8.847"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$8.847\ \text{km}$"
  hint="Feet to meters to kilometers."
>}}

*Source note:* the stem’s 29,028 ft is the height the Survey of India found in the 1950s; the height Nepal and China announced together in December 2020 is 29,032 ft. The stem’s “tallest” holds for height above sea level; from base to peak, Mauna Kea is taller (NOAA, National Ocean Service, “What is the highest point on Earth as measured from Earth’s center?”). The answer graded here follows the stem as printed.

{{< fillin
  question="Tectonic plates are large segments of Earth’s crust that move slowly. Suppose one such plate has an average speed of 4.0 cm/yr. What distance does it move in 1.0 s at this speed? (Conversion factors are in [Appendix B](/physical-sciences/physics-1/appendices/b-conversion-factors/).) Enter the distance in meters."
  answer="1.3\times10^{-9}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.3 \times 10^{-9}\ \text{m}$"
  hint="Convert the length unit and the time unit of the speed separately, each with its own conversion factor."
>}}

{{< fillin
  question="Tectonic plates are large segments of Earth’s crust that move slowly. Suppose one such plate has an average speed of 4.0 cm/yr. What is its speed in kilometers per million years? Enter the speed in km/My."
  answer="40"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$40\ \text{km/My}$"
  hint="Convert the length unit and the time unit of the speed separately, each with its own conversion factor."
>}}

{{< fillin
  question="The density of nuclear matter is about $10^{18}$ kg/m³. Given that 1 mL is equal in volume to 1 cm³, what is the density of nuclear matter in megagrams per microliter (that is, Mg/µL)? Enter the density in Mg/µL, as a power of ten."
  answer="10^{6}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$10^{6}\ \text{Mg/}\mu\text{L}$"
  hint="Convert the mass unit and the volume unit separately, with the table of metric prefixes in Section 1.2 Units and Standards and the volume relation in the question."
>}}

*Source note:* the stem of the item above supplies one numeral that the source leaves out.

*Source note:* the accepted density of nuclear matter is nearer $2 \times 10^{17}$ kg/m³ than the stem’s value (HyperPhysics, Georgia State University, “Nuclear Units”). The answer graded here follows the stem as printed.

{{< fillin
  question="A commonly used unit of mass in the English system is the pound-mass, abbreviated lbm, where 1 lbm = 0.454 kg. What is the density of water in pound-mass per cubic foot? (The density of water is 1000 kg/m³. Conversion factors are in [Appendix B](/physical-sciences/physics-1/appendices/b-conversion-factors/).) Enter the density in lbm/ft³."
  answer="62.4"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$62.4\ \text{lbm/ft}^3$"
  hint="Convert the mass unit and the volume unit separately: the question relates the mass units, and the volume table of Appendix B relates the volume units."
>}}

{{< fillin
  question="It takes $2\pi$ radians (rad) to get around a circle, which is the same as $360^\circ$. How many radians are in $1^\circ$? Enter the number of radians as a decimal, to four significant figures."
  answer="0.01745"
  answerForm="sig-figs:4 last-digit:0 decimal"
  answerDisplay="$0.01745\ \text{rad}$"
  hint="Write the two measures of a full circle as a conversion factor, and decide which unit must cancel."
>}}

{{< fillin
  question="A light-nanosecond is the distance light travels in 1 ns. Convert 1 ft to light-nanoseconds. (The 1 ft is exact. The speed of light is in [Appendix C](/physical-sciences/physics-1/appendices/c-fundamental-constants/), and conversion factors are in [Appendix B](/physical-sciences/physics-1/appendices/b-conversion-factors/).) Enter the distance in light-nanoseconds, to three significant figures."
  answer="1.02"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.02\ \text{light-nanoseconds}$"
  hint="Use the speed of light to write one light-nanosecond in meters, and then find the factor that relates feet and meters."
>}}

{{< fillin
  question="A fluid ounce is about 30 mL. What is the volume of a 12 fl-oz can of soda pop in cubic meters? (Conversion factors are in [Appendix B](/physical-sciences/physics-1/appendices/b-conversion-factors/).) Enter the volume in cubic meters."
  answer="3.6\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.6 \times 10^{-4}\ \text{m}^3$"
  hint="Fluid ounces to milliliters to liters to cubic meters."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 1.3: Unit Conversion](https://openstax.org/books/university-physics-volume-1/pages/1-3-unit-conversion) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations and powers of ten typeset as KaTeX math, without the punctuation that ends them, with unit cancellation set with a diagonal strike, some quantities and units that it sets as math inside sentences written as text, and the equation that writes 80 m with powers of ten and the last line of each worked example’s solution broken into aligned rows to fit the column; two verbs corrected in the first worked example, “leaves meters” and “leaves seconds” where the source prints “leave meters” and “leave seconds”; the numbered references to a table and a figure replaced by describing phrases, and each reference to another section of this book linked to that section’s page, the words “the preceding section” followed by a link to the section meant; the reference to Appendix B linked to its page in this book; the two worked examples set as prose, with the parts the source titles; the three Check Your Understanding questions adapted as two fill-ins and one multiple-choice item at their source positions, without their label, their printed answers serving as the keys rather than appearing as text, with a sentence added after each fill-in’s stem naming what to enter, and the factor that the printed answer to the question on SM_FORCES gives after its choice not asked for and left out; the 10 end-of-section exercises the source keys, all Problems, adapted into the interactive Practice block as 11 fill-ins and two self-checks, one item per lettered part, with a sentence added after each fill-in’s stem naming what to enter, which in the exercise on radians also asks for a decimal to four significant figures and in the exercise on light-nanoseconds for three significant figures; the model answers of the two self-checks written out, since the source prints only the results; the density of water, which the source assumes, added to the stem of the exercise that needs it; the foot in the exercise on light-nanoseconds said to be exact; a sentence saying which appendix holds the conversion factors or the speed of light added to four stems, the source linking nothing there; one word left out of the stem of the exercise on speeds in everyday units and one numeral added to the stem of the exercise on nuclear matter, each with a Source note; a Source note added after the Mount Everest exercise, on the height its stem prints and on the word “tallest”, and one after the exercise on nuclear matter, on the density its stem prints, the stems’ words and the keys kept; the micro prefix written with the micro sign (µ) where the source uses the Greek letter mu; the table of angles in Appendix B, which the body links, prints the number that the exercise on radians asks for, which remains as the source asks it; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; and the 10 end-of-section exercises the source prints no answer for omitted.</small>
