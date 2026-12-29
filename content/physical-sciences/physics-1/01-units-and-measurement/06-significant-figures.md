---
title: Significant Figures
description: >-
  Accuracy and precision, uncertainty and discrepancy, percent uncertainty and
  the method of adding percents, and the rules for significant figures in
  calculations — adapted from OpenStax University Physics Volume 1,
  Section 1.6.
source_section: "1.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the correct number of significant figures for the result of a computation.
- Describe the relationship between the concepts of accuracy, precision, uncertainty, and discrepancy.
- Calculate the percent uncertainty of a measurement, given its value and its uncertainty.
- Determine the uncertainty of the result of a computation involving quantities with given uncertainties.
{{< /callout >}}

The figure below shows two instruments used to measure the mass of an object. The digital scale has mostly replaced the double-pan balance in physics labs because it gives more accurate and precise measurements. But what exactly do we mean by *accurate* and *precise*? Aren’t they the same thing? In this section we examine in detail the process of making and reporting a measurement.

{{< mediafigure src="physics-1/CNX_UPhysics_01_06_Balance" kind="photo" eager="true" alt="Two photographs. (a) An old balance with a pink, rust-spotted metal body and two shallow metal pans. The left pan is empty, and a small dark metal weight with a ring on top sits in the right pan. (b) A digital laboratory balance. A glass-walled case encloses a round metal pan, and the sloping front below the case holds a dark display. A brush lies on top of the case." >}}
(a) A double-pan mechanical balance is used to compare different masses. Usually an object with unknown mass is placed in one pan and objects of known mass are placed in the other pan. When the bar that connects the two pans is horizontal, then the masses in both pans are equal. The “known masses” are typically metal cylinders of standard mass such as 1 g, 10 g, and 100 g. (b) Many mechanical balances, such as double-pan balances, have been replaced by digital scales, which can typically measure the mass of an object more precisely. A mechanical balance may read only the mass of an object to the nearest tenth of a gram, but many digital scales can measure the mass of an object up to the nearest thousandth of a gram. (credit a: modification of work by Serge Melki; credit b: modification of work by Karel Jakubec)
{{< /mediafigure >}}

## Accuracy and Precision of a Measurement

Science is based on observation and experiment—that is, on measurements. **Accuracy** is how close a measurement is to the accepted reference value for that measurement. For example, let’s say we want to measure the length of standard printer paper. The packaging in which we purchased the paper states that it is 11.0 in. long. We then measure the length of the paper three times and obtain the following measurements: 11.1 in., 11.2 in., and 10.9 in. These measurements are quite accurate because they are very close to the reference value of 11.0 in. In contrast, if we had obtained a measurement of 12 in., our measurement would not be very accurate. Notice that the concept of accuracy requires that an accepted reference value be given.

The **precision** of measurements refers to how close the agreement is between repeated independent measurements (which are repeated under the same conditions). Consider the example of the paper measurements. The precision of the measurements refers to the spread of the measured values. One way to analyze the precision of the measurements is to determine the range, or difference, between the lowest and the highest measured values. In this case, the lowest value was 10.9 in. and the highest value was 11.2 in. Thus, the measured values deviated from each other by, at most, 0.3 in. These measurements were relatively precise because they did not vary too much in value. However, if the measured values had been 10.9 in., 11.1 in., and 11.9 in., then the measurements would not be very precise because there would be significant variation from one measurement to another. Notice that the concept of precision depends only on the actual measurements acquired and does not depend on an accepted reference value.

The measurements in the paper example are both accurate and precise, but in some cases, measurements are accurate but not precise, or they are precise but not accurate. Let’s consider an example of a GPS attempting to locate the position of a restaurant in a city. Think of the restaurant location as existing at the center of a bull’s-eye target and think of each GPS attempt to locate the restaurant as a black dot. In part (a) of the figure below, we see the GPS measurements are spread out far apart from each other, but they are all relatively close to the actual location of the restaurant at the center of the target. This indicates a low-precision, high-accuracy measuring system. However, in part (b) of the figure, the GPS measurements are concentrated quite closely to one another, but they are far away from the target location. This indicates a high-precision, low-accuracy measuring system.

{{< mediafigure src="physics-1/CNX_UPhysics_01_06_Target" kind="diagram" alt="Two round red targets, each with three white rings around a red center. (a) Labeled “High accuracy, low precision”: four black dots stand far apart from one another around the red center, at or near the innermost white ring, one at the top, one at the right, one at the lower left, and one at the left. (b) Labeled “Low accuracy, high precision”: four black dots stand close together at the lower left of the red center, on the middle white ring and just outside it." >}}
A GPS attempts to locate a restaurant at the center of the bull’s-eye. The black dots represent each attempt to pinpoint the location of the restaurant. (a) The dots are spread out quite far apart from one another, indicating low precision, but they are each rather close to the actual location of the restaurant, indicating high accuracy. (b) The dots are concentrated rather closely to one another, indicating high precision, but they are rather far away from the actual location of the restaurant, indicating low accuracy. (credit a and credit b: modification of works by “DarkEvil”/Wikimedia Commons)
{{< /mediafigure >}}

## Accuracy, Precision, Uncertainty, and Discrepancy

The precision of a measuring system is related to the **uncertainty** in the measurements whereas the accuracy is related to the **discrepancy** from the accepted reference value. Uncertainty is a quantitative measure of how much your measured values deviate from one another. There are many different methods of calculating uncertainty, each of which is appropriate to different situations. Some examples include taking the range (that is, the largest minus the smallest) or finding the standard deviation of the measurements. Discrepancy (or “measurement error”) is the difference between the measured value and a given standard or expected value. If the measurements are not very precise, then the uncertainty of the values is high. If the measurements are not very accurate, then the discrepancy of the values is high.

Recall our example of measuring paper length; we obtained measurements of 11.1 in., 11.2 in., and 10.9 in., and the accepted value was 11.0 in. We might average the three measurements to say our best guess is 11.1 in.; in this case, our discrepancy is $11.1 - 11.0 = 0.1$ in., which provides a quantitative measure of accuracy. We might calculate the uncertainty in our best guess by using half of the range of our measured values: 0.15 in. Then we would say the length of the paper is 11.1 in. plus or minus 0.15 in. The uncertainty in a measurement, $A$, is often denoted as $\delta A$ (read “delta $A$”), so the measurement result would be recorded as $A \pm \delta A$. Returning to our paper example, the measured length of the paper could be expressed as 11.1 ± 0.15 in. Since the discrepancy of 0.1 in. is less than the uncertainty of 0.15 in., we might say the measured value agrees with the accepted reference value to within experimental uncertainty.

Some factors that contribute to uncertainty in a measurement include the following:

- Limitations of the measuring device
- The skill of the person taking the measurement
- Irregularities in the object being measured
- Any other factors that affect the outcome (highly dependent on the situation)

In our example, such factors contributing to the uncertainty could be the smallest division on the ruler is 1/16 in., the person using the ruler has bad eyesight, the ruler is worn down on one end, or one side of the paper is slightly longer than the other. At any rate, the uncertainty in a measurement must be calculated to quantify its precision. If a reference value is known, it makes sense to calculate the discrepancy as well to quantify its accuracy.

### Percent uncertainty

Another method of expressing uncertainty is as a percent of the measured value. If a measurement $A$ is expressed with uncertainty $\delta A$, the **percent uncertainty** is defined as

$$\text{Percent uncertainty} = \frac{\delta A}{A} \times 100\%$$

**Example.** *Calculating Percent Uncertainty: A Bag of Apples.* A grocery store sells 5-lb bags of apples. Let’s say we purchase four bags during the course of a month and weigh the bags each time. We obtain the following measurements:

- Week 1 weight: 4.8 lb
- Week 2 weight: 5.3 lb
- Week 3 weight: 4.9 lb
- Week 4 weight: 5.4 lb

We then determine the average weight of the 5-lb bag of apples is 5.1 ± 0.3 lb from using half of the range. What is the percent uncertainty of the bag’s weight?

**Strategy.** First, observe that the average value of the bag’s weight, $A$, is 5.1 lb. The uncertainty in this value, $\delta A$, is 0.3 lb. We can use the following equation to determine the percent uncertainty of the weight:

{{< equationbox >}}
$$\text{Percent uncertainty} = \frac{\delta A}{A} \times 100\%$$
{{< /equationbox >}}

**Solution.** Substitute the values into the equation:

$$\begin{aligned} \text{Percent uncertainty} &= \frac{\delta A}{A} \times 100\% \\[6pt] &= \frac{0.3\ \text{lb}}{5.1\ \text{lb}} \times 100\% \\[6pt] &= 5.9\% \approx 6\% \end{aligned}$$

**Significance.** We can conclude the average weight of a bag of apples from this store is 5.1 lb ± 6%. Notice the percent uncertainty is dimensionless because the units of weight in $\delta A$ = 0.3 lb canceled those in $A$ = 5.1 lb when we took the ratio.

{{< multiplechoice
  question="A high school track coach has just purchased a new stopwatch. The stopwatch manual states the stopwatch has an uncertainty of ±0.05 s. Runners on the track coach’s team regularly clock 100-m sprints of 11.49 s to 15.01 s. At the school’s last track meet, the first-place sprinter came in at 12.04 s and the second-place sprinter came in at 12.07 s. Will the coach’s new stopwatch be helpful in timing the sprint team? Why or why not?"
  answer="no"
  hint="Compare the uncertainty of the stopwatch with the times it would have to tell apart."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="A high school track coach has just purchased a new stopwatch. The stopwatch manual states the stopwatch has an uncertainty of ±0.05 s. Runners on the track coach’s team regularly clock 100-m sprints of 11.49 s to 15.01 s. At the school’s last track meet, the first-place sprinter came in at 12.04 s and the second-place sprinter came in at 12.07 s. Will the coach’s new stopwatch be helpful in timing the sprint team? Why or why not?" hint="Compare the uncertainty of the stopwatch with the times it would have to tell apart." >}}
No, the coach’s new stopwatch will not be helpful. The uncertainty in the stopwatch is too great to differentiate between the sprint times effectively.
===CHECKS===
the coach’s new stopwatch will not be helpful
the uncertainty in the stopwatch is too great to differentiate between the sprint times effectively
{{< /selfcheck >}}

### Uncertainties in calculations

Uncertainty exists in anything calculated from measured quantities. For example, the area of a floor calculated from measurements of its length and width has an uncertainty because the length and width have uncertainties. How big is the uncertainty in something you calculate by multiplication or division? If the measurements going into the calculation have small uncertainties (a few percent or less), then the **method of adding percents** can be used for multiplication or division. This method states *the percent uncertainty in a quantity calculated by multiplication or division is the sum of the percent uncertainties in the items used to make the calculation*. For example, if a floor has a length of 4.00 m and a width of 3.00 m, with uncertainties of 2% and 1%, respectively, then the area of the floor is 12.0 m² and has an uncertainty of 3%. (Expressed as an area, this is 0.36 m² [$12.0\ \text{m}^2 \times 0.03$], which we round to 0.4 m² since the area of the floor is given to a tenth of a square meter.)

## Precision of Measuring Tools and Significant Figures

An important factor in the precision of measurements involves the precision of the measuring tool. In general, a precise measuring tool is one that can measure values in very small increments. For example, a standard ruler can measure length to the nearest millimeter whereas a caliper can measure length to the nearest 0.01 mm. The caliper is a more precise measuring tool because it can measure extremely small differences in length. The more precise the measuring tool, the more precise the measurements.

When we express measured values, we can only list as many digits as we measured initially with our measuring tool. For example, if we use a standard ruler to measure the length of a stick, we may measure it to be 36.7 cm. We can’t express this value as 36.71 cm because our measuring tool is not precise enough to measure a hundredth of a centimeter. It should be noted that the last digit in a measured value has been estimated in some way by the person performing the measurement. For example, the person measuring the length of a stick with a ruler notices the stick length seems to be somewhere in between 36.6 cm and 36.7 cm, and he or she must estimate the value of the last digit. Using the method of **significant figures**, the rule is that *the last digit written down in a measurement is the first digit with some uncertainty*. To determine the number of significant digits in a value, start with the first measured value at the left and count the number of digits through the last digit written on the right. For example, the measured value 36.7 cm has three digits, or three significant figures. Significant figures indicate the precision of the measuring tool used to measure a value.

### Zeros

Special consideration is given to zeros when counting significant figures. The zeros in 0.053 are not significant because they are placeholders that locate the decimal point. There are two significant figures in 0.053. The zeros in 10.053 are not placeholders; they are significant. This number has five significant figures. The zeros in 1300 may or may not be significant, depending on the style of writing numbers. They could mean the number is known to the last digit or they could be placeholders. So 1300 could have two, three, or four significant figures. To avoid this ambiguity, we should write 1300 in scientific notation as $1.3 \times 10^{3}$, $1.30 \times 10^{3}$, or $1.300 \times 10^{3}$, depending on whether it has two, three, or four significant figures. *Zeros are significant except when they serve only as placeholders*.

*Source note:* the exercises on this site do not leave this open. Their answers count every printed digit of a whole-number datum as significant, trailing zeros included, and assume no figures that the digits do not show: the 30 mL of a fluid ounce in [Section 1.3 Unit Conversion](/physical-sciences/physics-1/01-units-and-measurement/03-unit-conversion/) is two significant figures. A decimal point written after the zeros, as in 1300., marks them as significant.

### Significant figures in calculations

When combining measurements with different degrees of precision with the mathematical operations of addition, subtraction, multiplication, or division, then *the number of significant digits in the final answer can be no greater than the number of significant digits in the least-precise measured value*. There are two different rules, one for multiplication and division and the other for addition and subtraction.

*Source note:* the rule in italics holds for products and quotients. A sum can have more significant figures than either of its terms, as in $9.7 + 8.6 = 18.3$, which is why the section gives addition and subtraction a rule of their own, the second one below.

1. *For multiplication and division, the result should have the same number of significant figures as the quantity with the least number of significant figures entering into the calculation*. For example, the area of a circle can be calculated from its radius using $A = \pi r^2$. Let’s see how many significant figures the area has if the radius has only two—say, $r$ = 1.2 m. Using a calculator with an eight-digit output, we would calculate

   $$\begin{aligned} A &= \pi r^2 = (3.1415927\ldots) \times (1.2\ \text{m})^2 \\ &= 4.5238934\ \text{m}^2 \end{aligned}$$

   But because the radius has only two significant figures, it limits the calculated quantity to two significant figures, or

   $$A = 4.5\ \text{m}^2$$

   although $\pi$ is good to at least eight digits.

2. *For addition and subtraction, the answer can contain no more decimal places than the least-precise measurement.* Suppose we buy 7.56 kg of potatoes in a grocery store as measured with a scale with precision 0.01 kg, then we drop off 6.052 kg of potatoes at your laboratory as measured by a scale with precision 0.001 kg. Then, we go home and add 13.7 kg of potatoes as measured by a bathroom scale with precision 0.1 kg. How many kilograms of potatoes do we now have and how many significant figures are appropriate in the answer? The mass is found by simple addition and subtraction:

   $$\begin{aligned} &7.56\ \text{kg} - 6.052\ \text{kg} + 13.7\ \text{kg} \\ &\quad = 15.208\ \text{kg} \end{aligned}$$

   Next, we identify the least-precise measurement: 13.7 kg. This measurement is expressed to the 0.1 decimal place, so our final answer must also be expressed to the 0.1 decimal place. Thus, the answer is rounded to the tenths place, giving us 15.2 kg.

### Significant figures in this text

In this text, most numbers are assumed to have three significant figures. Furthermore, consistent numbers of significant figures are used in all worked examples. An answer given to three digits is based on input good to at least three digits, for example. If the input has fewer significant figures, the answer will also have fewer significant figures. Care is also taken that the number of significant figures is reasonable for the situation posed. In some topics, particularly in optics, more precise numbers are needed and we use more than three significant figures. Finally, if a number is *exact*, such as the two in the formula for the circumference of a circle, $C = 2\pi r$, it does not affect the number of significant figures in a calculation. Likewise, conversion factors such as 100 cm/1 m are considered exact and do not affect the number of significant figures in a calculation.

*Source note:* the answers on this site do not assume three significant figures; they count figures as the note in the Zeros subsection above says. The worked examples of the book do not all keep three figures either.

## Summary

- Accuracy of a measured value refers to how close a measurement is to an accepted reference value. The discrepancy in a measurement is the amount by which the measurement result differs from this value.
- Precision of measured values refers to how close the agreement is between repeated measurements. The uncertainty of a measurement is a quantification of this.
- The precision of a measuring tool is related to the size of its measurement increments. The smaller the measurement increment, the more precise the tool.
- Significant figures express the precision of a measuring tool.
- When multiplying or dividing measured values, the final answer can contain only as many significant figures as the value with the least number of significant figures.
- When adding or subtracting measured values, the final answer cannot contain more decimal places than the least-precise value.

## Key terms

- **accuracy** — the degree to which a measured value agrees with an accepted reference value for that measurement.
- **discrepancy** — the difference between the measured value and a given standard or expected value.
- **method of adding percents** — the percent uncertainty in a quantity calculated by multiplication or division is the sum of the percent uncertainties in the items used to make the calculation.
- **percent uncertainty** — the ratio of the uncertainty of a measurement to the measured value, expressed as a percentage.
- **precision** — the degree to which repeated measurements agree with each other.
- **significant figures** — used to express the precision of a measuring tool used to measure a value.
- **uncertainty** — a quantitative measure of how much measured values deviate from one another.

## Practice

### Determine the correct number of significant figures for the result of a computation

{{< fillin
  question="A can contains 375 mL of soda. How much is left after 308 mL is removed? Enter the volume in milliliters."
  answer="67"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$67\ \text{mL}$"
  hint="Decide which of the two rules for significant figures applies to this calculation."
>}}

{{< fillin
  question="What is the area of a circle 3.102 cm in diameter? Enter the area in square centimeters."
  answer="7.557"
  answerForm="sig-figs:4 last-digit:0"
  answerDisplay="$7.557\ \text{cm}^2$"
  hint="Use the equation for the area of a circle from the subsection on significant figures in calculations, and check which length of the circle it takes."
>}}

{{< fillin
  question="Perform the following calculation and express your answer using the correct number of significant digits. A woman has two bags weighing 13.5 lb and one bag with a weight of 10.2 lb. What is the total weight of the bags? (Each of the two bags weighs 13.5 lb.) Enter the total weight in pounds."
  answer="37.2"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$37.2\ \text{lb}$"
  hint="Decide which of the two rules for significant figures applies, and whether any number in the calculation is exact."
>}}

{{< fillin
  question="Perform the following calculation and express your answer using the correct number of significant digits. The force $F$ on an object is equal to its mass $m$ multiplied by its acceleration $a$. If a wagon with mass 55 kg accelerates at a rate of 0.0255 m/s², what is the force on the wagon? (The unit of force is called the *newton* and it is expressed with the symbol N.) Enter the force in newtons."
  answer="1.4"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.4\ \text{N}$"
  hint="Decide which of the two rules for significant figures applies, and whether any number in the calculation is exact."
>}}

### Describe the relationship between the concepts of accuracy, precision, uncertainty, and discrepancy

{{< selfcheck question="What is the relationship between the precision and the uncertainty of a measurement?" hint="Reread the opening paragraph of the subsection that names all four concepts in its title." >}}
Uncertainty is a quantitative measure of precision.
===CHECKS===
uncertainty is a quantitative measure of precision
{{< /selfcheck >}}

{{< selfcheck question="What is the relationship between the accuracy and the discrepancy of a measurement?" hint="Reread the opening paragraph of the subsection that names all four concepts in its title." >}}
Discrepancy is a quantitative measure of accuracy.
===CHECKS===
discrepancy is a quantitative measure of accuracy
{{< /selfcheck >}}

{{< multiplechoice
  question="Which kind of measuring system does the following statement describe? “The GPS measurements are concentrated quite closely to one another, but they are far away from the target location.”"
  answer="a high-precision, low-accuracy measuring system"
  hint="Ask which concept compares the measurements with one another, and which compares them with a reference value."
>}}
a high-precision, low-accuracy measuring system
a low-precision, high-accuracy measuring system
{{< /multiplechoice >}}

### Calculate the percent uncertainty of a measurement, given its value and its uncertainty

{{< fillin
  question="Suppose your bathroom scale reads your mass as 65 kg with a 3% uncertainty. What is the uncertainty in your mass (in kilograms)? Enter the uncertainty in kilograms, to one significant figure."
  answer="2"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$2\ \text{kg}$"
  hint="Write the equation for percent uncertainty, and decide which of its quantities is the unknown."
>}}

{{< fillin
  question="An infant’s pulse rate is measured to be 130 ± 5 beats/min. What is the percent uncertainty in this measurement? Enter the percent uncertainty as a number, without the percent sign, to one significant figure."
  answer="4"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$4\%$"
  hint="Use the equation for percent uncertainty."
>}}

{{< fillin
  question="How many significant figures are in the numbers 99 and 100.? Enter the number of significant figures in 99 as it is written."
  answer="2"
  answerForm="whole-number"
  answerDisplay="$2$"
  hint="Count from the first digit at the left through the last digit at the right, and test any zero against the rule in the subsection on zeros."
>}}

{{< fillin
  question="How many significant figures are in the numbers 99 and 100.? Enter the number of significant figures in 100. as it is written, with its decimal point."
  answer="3"
  answerForm="whole-number"
  answerDisplay="$3$"
  hint="Count from the first digit at the left through the last digit at the right, and test any zero against the rule in the subsection on zeros."
>}}

{{< fillin
  question="If the uncertainty in each of the numbers 99 and 100. is 1, what is the percent uncertainty in each? Enter the percent uncertainty in 99 as a number, without the percent sign, to one significant figure."
  answer="1"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$1\%$"
  hint="Use the equation for percent uncertainty."
>}}

{{< fillin
  question="If the uncertainty in each of the numbers 99 and 100. is 1, what is the percent uncertainty in each? Enter the percent uncertainty in 100. as a number, without the percent sign, to one significant figure."
  answer="1"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$1\%$"
  hint="Use the equation for percent uncertainty."
>}}

{{< multiplechoice
  question="The numbers 99 and 100. each have an uncertainty of 1. Which is a more meaningful way to express the accuracy of these two numbers: significant figures or percent uncertainties?"
  answer="percent uncertainties"
  hint="Compare what the four previous items say about the two numbers: their counts of significant figures, and their percent uncertainties."
>}}
significant figures
percent uncertainties
{{< /multiplechoice >}}

{{< fillin
  question="A person’s blood pressure is measured to be 120 ± 2 mm Hg. What is its percent uncertainty? Enter the percent uncertainty as a number, without the percent sign, to one significant figure."
  answer="2"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$2\%$"
  hint="Use the equation for percent uncertainty, and round only the number you enter, never one you use again."
>}}

{{< fillin
  question="A person’s blood pressure is measured to be 120 ± 2 mm Hg. Assuming the same percent uncertainty, what is the uncertainty in a blood pressure measurement of 80 mm Hg? Use the unrounded percent uncertainty, not the rounded one. Enter the uncertainty in millimeters of mercury, to one significant figure."
  answer="1"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$1\ \text{mm Hg}$"
  hint="Use the equation for percent uncertainty, and round only the number you enter, never one you use again."
>}}

### Determine the uncertainty of the result of a computation involving quantities with given uncertainties

{{< fillin
  question="A runner’s average speed is found by dividing the distance run by the time taken. The distance has a percent uncertainty of 3%, and the time has a percent uncertainty of 4%. What is the percent uncertainty in the average speed? Enter the percent uncertainty as a number, without the percent sign, to one significant figure."
  answer="7"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$7\%$"
  hint="Recall how this section finds the percent uncertainty in a quantity calculated by multiplication or division."
>}}

{{< textin
  question="Complete the sentence from the Uncertainties in calculations subsection, on the uncertainty of a calculated quantity: “If the measurements going into the calculation have small uncertainties (a few percent or less), then the ________ can be used for multiplication or division.”"
  answer="method of adding percents"
  accept="adding percents|method of adding percentages|adding percentages"
  hint="Reread the subsection the sentence comes from."
>}}

---

<small>This section is adapted from [University Physics Volume 1, Section 1.6: Significant Figures](https://openstax.org/books/university-physics-volume-1/pages/1-6-significant-figures) by William Moebs, Samuel J. Ling, Jeff Sanny, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: the source’s equations typeset as KaTeX math, without the punctuation that ends them, and its boxed equation kept in a box; its quantity symbols set as math in running text; the solution’s equation in the worked example broken onto two aligned rows; numbered references to figures replaced by describing phrases; three Source notes added: after the paragraph on zeros, on how the exercises of this book count the significant figures of a whole number and on a decimal point written after its zeros; after the general rule that opens the subsection on significant figures in calculations, on the operations it holds for; and after the paragraph on significant figures in this text, on the number of figures it says is assumed; the two figures re-encoded as WebP and marked as a photograph and a diagram, with alt text written from the artwork; the worked example set as prose, with the parts the source titles; the Check Your Understanding question adapted as a multiple-choice item and a self-check at its source position, without its label, the printed answer serving as the key and the model answer; the eight end-of-section exercises the source keys (one Conceptual Question and seven Problems) adapted into the interactive Practice block as 15 items (12 fill-ins, one multiple-choice item, and two self-checks), one item per lettered part and per quantity asked, with a sentence added after each fill-in’s stem naming what to enter; the lead-in of the exercise on the bags and the wagon restated in the singular for each part, and a parenthesis added to its first part saying that each of the two bags has the weight given; the numbers and their uncertainty restated in the later parts of the exercise on two numbers, and the measured value restated in the second part of the exercise on blood pressure, with a sentence added there saying which percent uncertainty to use; the reasons that the source’s answer key prints beside the answers on the bags and the wagon not asked for and left out; answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers; three items added where an objective had no keyed exercise, or none that the page can grade (a multiple-choice item on a sentence about the GPS measurements in the subsection on accuracy and precision, a fill-in on an average speed, whose data are not the source’s and whose answer follows from the rule in italics in the subsection on uncertainties in calculations, and a text-recall item on a sentence of that subsection); and the seven end-of-section exercises the source prints no answer for omitted.</small>
