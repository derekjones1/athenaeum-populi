---
title: Nuclear Structure and Stability
description: >-
  Nucleons and the strong nuclear force, the mass defect and nuclear binding
  energy from the mass-energy equivalence equation, and the band of stability
  and binding energy per nucleon — adapted from OpenStax Chemistry 2e,
  Section 21.1.
source_section: "21.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe nuclear structure in terms of protons, neutrons, and electrons
- Calculate mass defect and binding energy for nuclei
- Explain trends in the relative stability of nuclei
{{< /callout >}}

**Nuclear chemistry** is the study of reactions that involve changes in nuclear structure. The chapter on atoms, molecules, and ions ([Section 2.3 Atomic Structure and Symbolism](/physical-sciences/chemistry/02-atoms-molecules-and-ions/03-atomic-structure-and-symbolism/)) introduced the basic idea of nuclear structure, that the nucleus of an atom is composed of protons and, with the exception of $\ce{^{1}_{1}H}$, neutrons. Recall that the number of protons in the nucleus is called the atomic number ($Z$) of the element, and the sum of the number of protons and the number of neutrons is the mass number ($A$). Atoms with the same atomic number but different mass numbers are isotopes of the same element. When referring to a single type of nucleus, we often use the term **nuclide** and identify it by the notation ${}^{A}_{Z}X$, where *X* is the symbol for the element, $A$ is the mass number, and $Z$ is the atomic number (for example, $\ce{^{14}_{6}C}$). Often a nuclide is referenced by the name of the element followed by a hyphen and the mass number. For example, $\ce{^{14}_{6}C}$ is called “carbon-14.”

Protons and neutrons, collectively called **nucleons**, are packed together tightly in a nucleus. With a radius of about $10^{-15}$ meters, a nucleus is quite small compared to the radius of the entire atom, which is about $10^{-10}$ meters. Nuclei are extremely dense compared to bulk matter, averaging $1.8 \times 10^{14}$ grams per cubic centimeter. For example, water has a density of 1 gram per cubic centimeter, and iridium, one of the densest elements known, has a density of 22.6 g/cm³. If the earth’s density were equal to the average nuclear density, the earth’s radius would be only about 200 meters (earth’s actual radius is approximately $6.4 \times 10^{6}$ meters, 30,000 times larger). The example below demonstrates just how great nuclear densities can be in the natural world.

**Example.** *Density of a Neutron Star.* Neutron stars form when the core of a very massive star undergoes gravitational collapse, causing the star’s outer layers to explode in a supernova. Composed almost completely of neutrons, they are the densest-known stars in the universe, with densities comparable to the average density of an atomic nucleus. A neutron star in a faraway galaxy has a mass equal to 2.4 solar masses (1 solar mass = $M_\odot$ = mass of the sun = $1.99 \times 10^{30}$ kg) and a diameter of 26 km.

(a) What is the density of this neutron star?

(b) How does this neutron star’s density compare to the density of a uranium nucleus, which has a diameter of about 15 fm (1 fm = $10^{-15}$ m)?

**Solution.** We can treat both the neutron star and the U-235 nucleus as spheres. Then the density for both is given by:

$$d = \frac{m}{V} \qquad \text{with} \qquad V = \frac{4}{3}\pi r^3$$

(a) The radius of the neutron star is $\frac{1}{2} \times 26\ \text{km} = \frac{1}{2} \times 2.6 \times 10^{4}\ \text{m} = 1.3 \times 10^{4}\ \text{m}$, so the density of the neutron star is:

$$
\begin{aligned}
d = \frac{m}{V} = \frac{m}{\cfrac{4}{3}\pi r^3} &= \frac{2.4(1.99 \times 10^{30}\ \text{kg})}{\cfrac{4}{3}\pi(1.3 \times 10^{4}\ \text{m})^3} \\[6pt]
&= 5.2 \times 10^{17}\ \text{kg/m}^3
\end{aligned}
$$

(b) The radius of the U-235 nucleus is $\frac{1}{2} \times 15 \times 10^{-15}\ \text{m} = 7.5 \times 10^{-15}\ \text{m}$, so the density of the U-235 nucleus is:

$$
\begin{aligned}
d = \frac{m}{V} = \frac{m}{\cfrac{4}{3}\pi r^3} &= \frac{235\ \text{amu}}{\cfrac{4}{3}\pi(7.5 \times 10^{-15}\ \text{m})^3} \times \frac{1.66 \times 10^{-27}\ \text{kg}}{1\ \text{amu}} \\[6pt]
&= 2.2 \times 10^{17}\ \text{kg/m}^3
\end{aligned}
$$

These values are fairly similar (same order of magnitude), but the neutron star is more than twice as dense as the U-235 nucleus.

{{< fillin
  question="Find the density of a neutron star with a mass of 1.97 solar masses and a diameter of 13 km, and compare it to the density of a hydrogen nucleus, which has a diameter of 1.75 fm (1 fm = $1 \times 10^{-15}$ m). Enter the density of the neutron star in kg/m³."
  answer="3.4\times10^{18}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.4 \times 10^{18}\ \text{kg/m}^3$"
  hint="Treat the star as a sphere, as the example above does, with the mass of the sun the example gives."
>}}

{{< fillin
  question="Find the density of a neutron star with a mass of 1.97 solar masses and a diameter of 13 km, and compare it to the density of a hydrogen nucleus, which has a diameter of 1.75 fm (1 fm = $1 \times 10^{-15}$ m). (A hydrogen nucleus is one proton, with a mass of 1.0073 amu; 1 amu = $1.66 \times 10^{-27}$ kg.) Enter the density of the hydrogen nucleus in kg/m³."
  answer="5.96\times10^{17}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$5.96 \times 10^{17}\ \text{kg/m}^3$"
  hint="Treat the nucleus as a sphere, with the mass the question gives."
>}}

{{< fillin
  question="Find the density of a neutron star with a mass of 1.97 solar masses and a diameter of 13 km, and compare it to the density of a hydrogen nucleus, which has a diameter of 1.75 fm (1 fm = $1 \times 10^{-15}$ m). (A hydrogen nucleus is one proton, with a mass of 1.0073 amu; 1 amu = $1.66 \times 10^{-27}$ kg.) Enter how many times denser the neutron star is than the hydrogen nucleus."
  answer="5.7"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.7$"
  hint="Compare the two densities of the previous items."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

To hold positively charged protons together in the very small volume of a nucleus requires very strong attractive forces because the positively charged protons repel one another strongly at such short distances. The force of attraction that holds the nucleus together is the **strong nuclear force**. (The strong force is one of the four fundamental forces that are known to exist. The others are the electromagnetic force, the gravitational force, and the nuclear weak force.) This force acts between protons, between neutrons, and between protons and neutrons. It is very different from the electrostatic force that holds negatively charged electrons around a positively charged nucleus (the attraction between opposite charges). Over distances less than $10^{-15}$ meters and within the nucleus, the strong nuclear force is much stronger than electrostatic repulsions between protons; over larger distances and outside the nucleus, it is essentially nonexistent.

{{< callout type="info" >}}
**Link to Learning**

Visit this [website on the four fundamental forces](http://openstax.org/l/16fourfund) for more information about the four fundamental forces.
{{< /callout >}}

## Nuclear Binding Energy

As a simple example of the energy associated with the strong nuclear force, consider the helium atom composed of two protons, two neutrons, and two electrons. The total mass of these six subatomic particles may be calculated as:

$$
\begin{aligned}
&\underbrace{(2 \times 1.0073\ \text{amu})}_{\text{protons}} + \underbrace{(2 \times 1.0087\ \text{amu})}_{\text{neutrons}} + \underbrace{(2 \times 0.00055\ \text{amu})}_{\text{electrons}} \\[6pt]
&= 4.0331\ \text{amu}
\end{aligned}
$$

However, mass spectrometric measurements reveal that the mass of an $\ce{^{4}_{2}He}$ atom is 4.0026 amu, less than the combined masses of its six constituent subatomic particles. This difference between the calculated and experimentally measured masses is known as the **mass defect** of the atom. In the case of helium, the mass defect indicates a “loss” in mass of $4.0331\ \text{amu} - 4.0026\ \text{amu} = 0.0305\ \text{amu}$. The loss in mass accompanying the formation of an atom from protons, neutrons, and electrons is due to the conversion of that mass into energy that is evolved as the atom forms. The **nuclear binding energy** is the energy produced when the atoms’ nucleons are bound together; this is also the energy needed to break a nucleus into its constituent protons and neutrons. In comparison to chemical bond energies, nuclear binding energies are *vastly* greater, as we will learn in this section. Consequently, the energy changes associated with nuclear reactions are vastly greater than are those for chemical reactions.

The conversion between mass and energy is most identifiably represented by the **mass-energy equivalence equation** as stated by Albert Einstein:

$$E = mc^2$$

where $E$ is energy, $m$ is mass of the matter being converted, and $c$ is the speed of light in a vacuum. This equation can be used to find the amount of energy that results when matter is converted into energy. Using this mass-energy equivalence equation, the nuclear binding energy of a nucleus may be calculated from its mass defect, as demonstrated in the example below. A variety of units are commonly used for nuclear binding energies, including **electron volts (eV)**, with 1 eV equaling the amount of energy necessary to move the charge of an electron across an electric potential difference of 1 volt, making 1 eV = $1.602 \times 10^{-19}$ J.

**Example.** *Calculation of Nuclear Binding Energy.* Determine the binding energy for the nuclide $\ce{^{4}_{2}He}$ in:

(a) joules per mole of nuclei

(b) joules per nucleus

(c) MeV per nucleus

**Solution.** The mass defect for a $\ce{^{4}_{2}He}$ nucleus is 0.0305 amu, as shown previously. Determine the binding energy in joules per nuclide using the mass-energy equivalence equation. To accommodate the requested energy units, the mass defect must be expressed in kilograms (recall that $1\ \text{J} = 1\ \text{kg m}^2/\text{s}^2$).

(a) First, express the mass defect in g/mol. This is easily done considering the *numerical equivalence* of atomic mass (amu) and molar mass (g/mol) that results from the definitions of the amu and mole units (refer to the previous discussion in the chapter on composition of substances and solutions, [Section 3.1 Formula Mass and the Mole Concept](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/), if needed). The mass defect is therefore 0.0305 g/mol. To accommodate the units of the other terms in the mass-energy equation, the mass must be expressed in kg, since $1\ \text{J} = 1\ \text{kg m}^2/\text{s}^2$. Converting grams into kilograms yields a mass defect of $3.05 \times 10^{-5}$ kg/mol. Substituting this quantity into the mass-energy equivalence equation yields:

$$
\begin{aligned}
E = mc^2 &= \frac{3.05 \times 10^{-5}\ \text{kg}}{\text{mol}} \times \left(\frac{2.998 \times 10^{8}\ \text{m}}{\text{s}}\right)^2 \\[6pt]
&= 2.74 \times 10^{12}\ \text{kg m}^2\ \text{s}^{-2}\ \text{mol}^{-1} \\
&= 2.74 \times 10^{12}\ \text{J mol}^{-1} = 2.74\ \text{TJ mol}^{-1}
\end{aligned}
$$

*Source note:* the source places the discussion of the numerical equivalence of atomic mass and molar mass in the chapter on atoms, molecules, and ions; it is in [Section 3.1 Formula Mass and the Mole Concept](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/).

Note that this tremendous amount of energy is associated with the conversion of a very small amount of matter (about 30 mg, roughly the mass of a typical drop of water).

(b) The binding energy for a single nucleus is computed from the molar binding energy using Avogadro’s number:

$$
\begin{aligned}
E &= 2.7413 \times 10^{12}\ \text{J mol}^{-1} \times \frac{1\ \text{mol}}{6.022 \times 10^{23}\ \text{nuclei}} \\[6pt]
&= 4.55 \times 10^{-12}\ \text{J} = 4.55\ \text{pJ}
\end{aligned}
$$

*Source note:* the source rounds the intermediate values of this section’s binding-energy calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same.

(c) Recall that 1 eV = $1.602 \times 10^{-19}$ J. Using the binding energy computed in part (b):

$$
\begin{aligned}
E &= 4.5522 \times 10^{-12}\ \text{J} \times \frac{1\ \text{eV}}{1.602 \times 10^{-19}\ \text{J}} \\[6pt]
&= 2.84 \times 10^{7}\ \text{eV} = 28.4\ \text{MeV}
\end{aligned}
$$

{{< fillin
  question="What is the binding energy for the nuclide $\ce{^{19}_{9}F}$ (atomic mass: 18.9984 amu) in MeV per nucleus?"
  answer="148.4"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$148.4\ \text{MeV}$"
  hint="Use the method of the helium-4 example above: the mass defect from the masses of the nuclide’s particles, then the energy equivalent to that mass, by Einstein’s equation."
>}}

Because the energy changes for breaking and forming bonds are so small compared to the energy changes for breaking or forming nuclei, the changes in mass during all ordinary chemical reactions are virtually undetectable. As described in the chapter on thermochemistry ([Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/)), the most energetic chemical reactions exhibit enthalpies on the order of *thousands* of kJ/mol, which is equivalent to mass differences in the nanogram range ($10^{-9}$ g). On the other hand, nuclear binding energies are typically on the order of *billions* of kJ/mol, corresponding to mass differences in the milligram range ($10^{-3}$ g).

## Nuclear Stability

A nucleus is stable if it cannot be transformed into another configuration without adding energy from the outside. Of the thousands of nuclides that exist, about 250 are stable. A plot of the number of neutrons versus the number of protons for stable nuclei reveals that the stable isotopes fall into a narrow band. This region is known as the **band of stability** (also called the belt, zone, or valley of stability). The straight line in the figure below represents nuclei that have a 1:1 ratio of protons to neutrons (n:p ratio). Note that the lighter stable nuclei, in general, have equal numbers of protons and neutrons. For example, nitrogen-14 has seven protons and seven neutrons. Heavier stable nuclei, however, have increasingly more neutrons than protons. For example: iron-56 has 30 neutrons and 26 protons, an n:p ratio of 1.15, whereas the stable nuclide lead-207 has 125 neutrons and 82 protons, an n:p ratio equal to 1.52. This is because larger nuclei have more proton-proton repulsions, and require larger numbers of neutrons to provide compensating strong forces to overcome these electrostatic repulsions and hold the nucleus together.

{{< mediafigure src="chemistry/CNX_Chem_21_01_BandStable" kind="diagram" eager="true" alt="A graph with the number of protons (Z) on the horizontal axis, 0 to 120, and the number of neutrons (n) on the vertical axis, 0 to 180, both marked every 10. A broad green band, Radioactive in the key, climbs from the origin to its upper end near 118 protons and 178 neutrons. Inside it a stepped trail of blue squares, Nonradioactive in the key, climbs from the origin and ends near 83 protons. A black straight line runs from the origin to 120 protons and 120 neutrons; the band runs along it at first and lies wholly above it from about 55 protons on." >}}
This plot shows the nuclides that are known to exist and those that are stable. The stable nuclides are indicated in blue, and the unstable nuclides are indicated in green. Note that all isotopes of elements with atomic numbers greater than 83 are unstable. The solid line is the line where $n = Z$.
{{< /mediafigure >}}

*Source note:* the blue trail in the drawing leaves out some of the stable nuclides, whose squares are green there.

The nuclei that are to the left or to the right of the band of stability are unstable and exhibit **radioactivity**. They change spontaneously (decay) into other nuclei that are either in, or closer to, the band of stability. These nuclear decay reactions convert one unstable isotope (or **radioisotope**) into another, more stable, isotope. We will discuss the nature and products of this radioactive decay in subsequent sections of this chapter ([Section 21.3 Radioactive Decay](/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay/)).

Several observations may be made regarding the relationship between the stability of a nucleus and its structure. Nuclei with even numbers of protons, neutrons, or both are more likely to be stable (see the table below). Nuclei with certain numbers of nucleons, known as **magic numbers**, are especially stable against nuclear decay. These numbers of protons or neutrons (2, 8, 20, 28, 50, 82, and 126) make complete shells in the nucleus. These are similar in concept to the stable electron shells observed for the noble gases. Nuclei that have magic numbers of both protons and neutrons, such as $\ce{^{4}_{2}He}$, $\ce{^{16}_{8}O}$, $\ce{^{40}_{20}Ca}$, and $\ce{^{208}_{82}Pb}$, are called “double magic” and are particularly stable. These trends in nuclear stability may be rationalized by considering a quantum mechanical model of nuclear energy states analogous to that used to describe electronic states earlier in this textbook ([Section 6.3 Development of Quantum Theory](/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/03-development-of-quantum-theory/)). The details of this model are beyond the scope of this chapter.

**Stable Nuclear Isotopes**

| Number of Stable Isotopes | Proton Number | Neutron Number |
|---|---|---|
| 157 | even | even |
| 53 | even | odd |
| 50 | odd | even |
| 5 | odd | odd |

*Source note:* the rows of this table add to more stable isotopes than the “about 250” of the text, and current evaluations count fewer: the IAEA’s [Live Chart of Nuclides](https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html) lists 244 nuclides as stable in their ground states.

*Source note:* the source says that nuclei with magic numbers of nucleons are stable against nuclear decay; the Nobel Prize page on Maria Goeppert Mayer says that atomic nuclei whose numbers of nucleons correspond to full shells “are especially stable” ([nobelprize.org](https://www.nobelprize.org/prizes/physics/1963/mayer/facts/)).

The relative stability of a nucleus is correlated with its **binding energy per nucleon**, the total binding energy for the nucleus divided by the number of nucleons in the nucleus. For instance, we saw in the helium-4 example above that the binding energy for a $\ce{^{4}_{2}He}$ nucleus is 28.4 MeV. The binding energy *per nucleon* for a $\ce{^{4}_{2}He}$ nucleus is therefore:

$$\frac{28.416\ \text{MeV}}{4\ \text{nucleons}} = 7.10\ \text{MeV/nucleon}$$

In the example below, we learn how to calculate the binding energy per nucleon of a nuclide on the curve shown in the figure below.

{{< mediafigure src="chemistry/CNX_Chem_21_01_BindEnergy" kind="diagram" alt="A graph of binding energy per nucleon in MeV, 0 to 10 marked every 1, on the vertical axis against mass number, 0 to 260 marked every 20, on the horizontal axis. Blue dots are scattered about a red curve that rises steeply from zero near the smallest mass numbers to a broad peak just under 9 MeV around mass numbers 60 to 80, then falls slowly to about 7.5 MeV at mass number 250. A curved arrow labeled Fusion points up beside the steep rise, and a straight arrow labeled Fission points up and to the left, from the lower right toward the falling part of the curve near mass number 145." >}}
The binding energy per nucleon is largest for nuclides with mass number of approximately 56.
{{< /mediafigure >}}

**Example.** *Calculation of Binding Energy per Nucleon.* The iron nuclide $\ce{^{56}_{26}Fe}$ lies near the top of the binding energy curve (shown in the figure above) and is one of the most stable nuclides. What is the binding energy per nucleon (in MeV) for the nuclide $\ce{^{56}_{26}Fe}$ (atomic mass of 55.9349 amu)?

**Solution.** As in the helium-4 example above, we first determine the mass defect of the nuclide, which is the difference between the mass of 26 protons, 30 neutrons, and 26 electrons, and the observed mass of an $\ce{^{56}_{26}Fe}$ atom:

$$
\begin{aligned}
\text{Mass defect} &= [(26 \times 1.0073\ \text{amu}) + (30 \times 1.0087\ \text{amu}) \\
&\qquad + (26 \times 0.00055\ \text{amu})] - 55.9349\ \text{amu} \\
&= 56.4651\ \text{amu} - 55.9349\ \text{amu} \\
&= 0.5302\ \text{amu}
\end{aligned}
$$

We next calculate the binding energy for one nucleus from the mass defect using the mass-energy equivalence equation:

$$
\begin{aligned}
E = mc^2 &= 0.5302\ \text{amu} \times \frac{1.6605 \times 10^{-27}\ \text{kg}}{1\ \text{amu}} \\
&\qquad \times (2.998 \times 10^{8}\ \text{m/s})^2 \\[6pt]
&= 7.913 \times 10^{-11}\ \text{kg}{\cdot}\text{m}^2/\text{s}^2 \\
&= 7.913 \times 10^{-11}\ \text{J}
\end{aligned}
$$

We then convert the binding energy in joules per nucleus into units of MeV per nuclide:

$$7.91301 \times 10^{-11}\ \text{J} \times \frac{1\ \text{MeV}}{1.602 \times 10^{-13}\ \text{J}} = 493.9\ \text{MeV}$$

Finally, we determine the binding energy per nucleon by dividing the total nuclear binding energy by the number of nucleons in the atom:

$$\text{Binding energy per nucleon} = \frac{493.946\ \text{MeV}}{56} = 8.820\ \text{MeV/nucleon}$$

Note that this is almost 25% larger than the binding energy per nucleon for $\ce{^{4}_{2}He}$.

(Note also that this is the same process as in the helium-4 example above, but with the additional step of dividing the total nuclear binding energy by the number of nucleons.)

{{< fillin
  question="What is the binding energy per nucleon in $\ce{^{19}_{9}F}$ (atomic mass, 18.9984 amu)? Carry extra digits through the calculation. Enter the binding energy per nucleon in MeV/nucleon."
  answer="7.808"
  answerForm="sig-figs:4 last-digit:2"
  answerDisplay="$7.808\ \text{MeV/nucleon}$"
  hint="Use the method of the iron-56 example above, starting from the nuclide’s mass defect."
>}}

*Source note:* the answer graded here is not the one the source prints.

## Summary

- An atomic nucleus consists of protons and neutrons, collectively called nucleons. Although protons repel each other, the nucleus is held tightly together by a short-range, but very strong, force called the strong nuclear force. A nucleus has less mass than the total mass of its constituent nucleons. This “missing” mass is the mass defect, which has been converted into the binding energy that holds the nucleus together according to Einstein’s mass-energy equivalence equation, $E = mc^2$. Of the many nuclides that exist, only a small number are stable. Nuclides with even numbers of protons or neutrons, or those with magic numbers of nucleons, are especially likely to be stable. These stable nuclides occupy a narrow band of stability on a graph of number of neutrons versus number of protons. The binding energy per nucleon is largest for the elements with mass numbers near 56; these are the most stable nuclei.

## Key equations

- $E = mc^2$

## Key terms

- **band of stability** — (also, belt of stability, zone of stability, or valley of stability) region of graph of number of neutrons versus number of protons containing stable (nonradioactive) nuclides.
- **binding energy per nucleon** — total binding energy for the nucleus divided by the number of nucleons in the nucleus.
- **electron volt (eV)** — measurement unit of nuclear binding energies, with 1 eV equaling the amount of energy due to moving an electron across an electric potential difference of 1 volt.
- **magic number** — specific number of protons or neutrons that makes a complete shell in the nucleus, making nuclei that have it especially stable.
- **mass defect** — difference between the mass of an atom and the summed mass of its constituent subatomic particles (or the mass “lost” when nucleons are brought together to form a nucleus).
- **mass-energy equivalence equation** — Albert Einstein’s relationship showing that mass and energy are equivalent.
- **nuclear binding energy** — energy lost when an atom’s nucleons are bound together (or the energy needed to break a nucleus into its constituent protons and neutrons).
- **nuclear chemistry** — study of the structure of atomic nuclei and processes that change nuclear structure.
- **nucleon** — collective term for protons and neutrons in a nucleus.
- **nuclide** — nucleus of a particular isotope.
- **radioactivity** — phenomenon exhibited by an unstable nucleus that spontaneously undergoes change into a nucleus that is more stable; an unstable nucleus is said to be radioactive.
- **radioisotope** — isotope that is unstable and undergoes conversion into a different, more stable isotope.
- **strong nuclear force** — force of attraction between nucleons that holds a nucleus together.

*Source note:* two definitions above differ from the source’s: the source defines a magic number as nuclei with specific numbers of nucleons within the band of stability, and its radioactivity entry says nucleon three times where the body says nucleus.

## Practice

### Describe nuclear structure in terms of protons, neutrons, and electrons

{{< textin
  question="Write the following isotope in hyphenated form (e.g., “carbon-14”): ²⁴₁₁Na."
  answer="sodium-24"
  hint="The atomic number names the element; the example in the question shows the form."
>}}

{{< textin
  question="Write the following isotope in hyphenated form (e.g., “carbon-14”): ²⁹₁₃Al."
  answer="aluminum-29"
  hint="The atomic number names the element; the example in the question shows the form."
>}}

{{< textin
  question="Write the following isotope in hyphenated form (e.g., “carbon-14”): ⁷³₃₆Kr."
  answer="krypton-73"
  hint="The atomic number names the element; the example in the question shows the form."
>}}

{{< textin
  question="Write the following isotope in hyphenated form (e.g., “carbon-14”): ¹⁹⁴₇₇Ir."
  answer="iridium-194"
  hint="The atomic number names the element; the example in the question shows the form."
>}}

{{< textin
  question="For the following isotope that has missing information, fill in the missing information to complete the notation: ³⁴₁₄X, where X stands for the missing symbol. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="³⁴₁₄Si"
  answerForm="formula"
  hint="The atomic number names the element."
>}}

{{< textin
  question="For the following isotope that has missing information, fill in the missing information to complete the notation: ³⁶ₓP, where x stands for the missing atomic number. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="³⁶₁₅P"
  answerForm="formula"
  hint="The atomic number names the element."
>}}

{{< textin
  question="For the following isotope that has missing information, fill in the missing information to complete the notation: ⁵⁷ₓMn, where x stands for the missing atomic number. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="⁵⁷₂₅Mn"
  answerForm="formula"
  hint="The atomic number names the element."
>}}

{{< textin
  question="For the following isotope that has missing information, fill in the missing information to complete the notation: ¹²¹₅₆X, where X stands for the missing symbol. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="¹²¹₅₆Ba"
  answerForm="formula"
  hint="The atomic number names the element."
>}}

{{< textin
  question="Write the nuclide notation, including charge if applicable, for an atom with the following characteristics: 25 protons, 20 neutrons, 24 electrons. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="⁴⁵₂₅Mn⁺"
  answerForm="formula"
  hint="Recall what the mass number and an ion’s charge each count."
>}}

{{< textin
  question="Write the nuclide notation, including charge if applicable, for an atom with the following characteristics: 45 protons, 24 neutrons, 43 electrons. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="⁶⁹₄₅Rh²⁺"
  answerForm="formula"
  hint="Recall what the mass number and an ion’s charge each count."
>}}

{{< textin
  question="Write the nuclide notation, including charge if applicable, for an atom with the following characteristics: 53 protons, 89 neutrons, 54 electrons. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="¹⁴²₅₃I⁻"
  answerForm="formula"
  hint="Recall what the mass number and an ion’s charge each count."
>}}

{{< textin
  question="Write the nuclide notation, including charge if applicable, for an atom with the following characteristics: 97 protons, 146 neutrons, 97 electrons. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."
  answer="²⁴³₉₇Bk"
  answerForm="formula"
  hint="Recall what the mass number and an ion’s charge each count."
>}}

### Calculate mass defect and binding energy for nuclei

{{< selfcheck
  question="What are the two principal differences between nuclear reactions and ordinary chemical changes?"
  hint="Reread the opening of the Nuclear Binding Energy subsection and its last paragraph."
>}}
Nuclear reactions usually change one type of nucleus into another; chemical changes rearrange atoms. Nuclear reactions involve much larger energies than chemical reactions and have measurable mass changes.
===CHECKS===
nuclear reactions usually change one type of nucleus into another
chemical changes rearrange atoms
nuclear reactions involve much larger energies than chemical reactions
have measurable mass changes
{{< /selfcheck >}}

{{< textin
  question="What term, ending in the word “equation”, names Albert Einstein’s relationship showing that mass and energy are equivalent?"
  answer="mass-energy equivalence equation"
  hint="Reread the paragraph of the Nuclear Binding Energy subsection that introduces Einstein’s relationship."
>}}

### Explain trends in the relative stability of nuclei

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? chlorine-37."
  answer="yes"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? calcium-40."
  answer="yes"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? ²⁰⁴Bi."
  answer="no"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

*Source note:* the answer graded here is not the one the source prints.

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? ⁵⁶Fe."
  answer="yes"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? ²⁰⁶Pb."
  answer="yes"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? ²¹¹Pb."
  answer="no"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? ²²²Rn."
  answer="no"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does the following nucleus lie within the band of stability shown in the figure of the stable and unstable nuclides above? carbon-14."
  answer="no"
  hint="Find where the nucleus’s numbers of protons and neutrons fall on the plot, and ask whether that point lies along the stepped blue trail of stable nuclides, which follows them closely but not nucleus by nucleus. Where the point lies just off the trail, let the text decide: the caption says which elements have no stable isotopes, the paragraph on magic numbers names some stable nuclei, and Section 21.3 Radioactive Decay names nuclei that decay and the stable ends of decay series."
>}}
yes
no
{{< /multiplechoice >}}

---

<small>This section is adapted from [Chemistry 2e, Section 21.1: Nuclear Structure and Stability](https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: each reference to another section of this book linked to that section’s page — the reference to the chapter on atoms, molecules, and ions for nuclear structure followed by a link to Section 2.3 Atomic Structure and Symbolism; the second such reference, for the numerical equivalence of atomic mass and molar mass, changed to the chapter on composition of substances and solutions and linked to Section 3.1 Formula Mass and the Mole Concept, with a Source note; the reference to the chapter on thermochemistry followed by a link to Section 5.3 Enthalpy; “earlier in this textbook” followed by a link to Section 6.3 Development of Quantum Theory; and “subsequent sections of this chapter” followed by a link to Section 21.3 Radioactive Decay; the source’s equations typeset as KaTeX math, every nuclide with both of its numbers stacked, the long display lines broken into aligned rows, and the helium mass sum set with its three labels under braces; the symbols Z, A, E, m, c, and n, and the solar-mass symbol, set as italic math; the unit of the iron example’s energy line, which the source prints as kg·m/s², a unit of force, written kg·m²/s², the joule’s; the three worked examples set as prose, each followed by its Check Your Learning as interactive fill-ins (five in all, three for the neutron-star example, one per quantity its answer gives), the printed answers serving as their keys rather than appearing as text, with a sentence added after each stem that leaves the quantity or unit open naming the quantity to enter; cross-references to the examples, the figures, and the table written as describing phrases; the iron example’s closing note, which calls its process the same as that of the neutron-star example, pointed to the helium-4 binding-energy example, whose process it repeats; the stable-isotopes table transcribed as a Markdown table with its title as a bold line above it; the two figures re-encoded as WebP and marked as diagrams, their alt texts rewritten from the artwork, where the source alts swap the two axes of each graph and the binding-energy alt misstates its last point; the Link to Learning box rendered as a callout, its link text “website” extended to describe its destination; the key equation listed as inline math; four slips corrected, “to the move the charge” to “to move the charge”, “the number or nucleons” to “the number of nucleons”, “roughly the mass of typical drop” to “roughly the mass of a typical drop”, and, in the electron volt’s Key-terms entry, “the amount energy due to the moving” to “the amount of energy due to moving”; the graph of the band of stability called a graph of neutrons versus protons in the Summary and in Key terms, as its axes and the body have it, where the source names the two the other way round there; a Source note after that graph on the stable nuclides its trail leaves out; the unit conversion of the uranium nucleus’s density set beside the fraction, not inside it; the intermediate values of the binding-energy examples that a later step uses printed with the digits carried, with a Source note, where the source rounds them before using them again (no result changes); the binding energy per nucleon of the second fluorine-19 Check Your Learning keyed to the value the stem’s data give, with a Source note, its stem asking for extra digits to be carried; the hydrogen-nucleus density of the neutron-star Check Your Learning keyed to the number of significant figures its data give, with a Source note, where the source prints fewer; the hydrogen nucleus’s mass, which the page gives only in a later subsection, added in a parenthesis to the stems of the hydrogen-nucleus and ratio fill-ins (one proton, 1.0073 amu, with 1 amu = $1.66 \times 10^{-27}$ kg); the 5 end-of-section exercises the source keys adapted into the interactive Practice block as 21 items: 4 text-recall items for the hyphenated-form exercise, 8 formula text-recall items for the missing-information and nuclide-notation exercises, with a sentence added after each of their stems saying how to type a nuclide and, in the missing-information exercise, a clause added after each nuclide saying what its X or x stands for, 1 self-check carrying the source solution as its model answer with rubric checkpoints, capitals and periods added and its “measureable” spelled “measurable”, and 8 two-option multiple-choice items (yes or no), one per nucleus of the band-of-stability exercise, its lead-in turned into a question about one nucleus and its figure reference written as “the figure of the stable and unstable nuclides above”; the lead-ins of the other lettered exercises restated in the singular for their one part; the band-of-stability key for the bismuth-204 part corrected, with a Source note; the magic-numbers sentence’s “are stable against nuclear decay” corrected to “are especially stable against nuclear decay”, with a Source note after the table of stable isotopes that the paragraph introduces, and the Key-terms entries for magic number, which the source defines as nuclei rather than as a number, and radioactivity, which says nucleon for nucleus, corrected, with one Source note after the list; a Source note under the stable-isotopes table on its rows, which add to more than the text’s count; the general nuclide notation set with its mass and atomic numbers as italic math and its element letter in italics; the iron example and the paragraph on magic numbers above the Practice block name two nuclei of the band-of-stability exercise as stable, which remain as the source asks them; the 5 exercises the source prints no answer for are omitted; and one filler text-recall item added after the self-check in the binding-energy group, a recall of the Key-terms entry on Einstein’s relationship between mass and energy, since that group has only one keyed exercise.</small>
