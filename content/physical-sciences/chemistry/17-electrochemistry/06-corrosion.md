---
title: Corrosion
description: >-
  Corrosion as the degradation of metals by a natural electrochemical process,
  the galvanic cell at a corroding iron surface, and the ways metals are protected:
  paint, alloying, galvanization, and cathodic protection with sacrificial
  anodes — adapted from OpenStax Chemistry 2e, Section 17.6.
source_section: "17.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Define corrosion
- List some of the methods used to prevent or slow corrosion
{{< /callout >}}

**Corrosion** is usually defined as the degradation of metals by a naturally occurring electrochemical process. The formation of rust on iron, tarnish on silver, and the blue-green patina that develops on copper are all examples of corrosion. The total cost of corrosion remediation in the United States is significant, with estimates in excess of half a trillion dollars a year.

{{< callout type="info" >}}
**Chemistry in Everyday Life.** *Statue of Liberty: Changing Colors.*

The Statue of Liberty is a landmark every American recognizes. The Statue of Liberty is easily identified by its height, stance, and unique blue-green color (shown in the figure below). When this statue was first delivered from France, its appearance was not green. It was brown, the color of its copper “skin.” So how did the Statue of Liberty change colors?

{{< mediafigure src="chemistry/CNX_Chem_17_06_Statue" kind="photo" eager="true" alt="Two pictures of the Statue of Liberty on its tall stone pedestal, torch raised. (a) A painting: the statue is dark brown, the pedestal rises from low walls at its base, and small boats sail on the water behind it under a pale, cloudy sky. (b) A photograph: the statue is pale blue-green above a gray pedestal, with trees and paths below it and water, a far shore, and a city skyline behind it." >}}
(a) The Statue of Liberty is covered with a copper skin, and was originally brown, as shown in this painting. (b) Exposure to the elements has resulted in the formation of the blue-green patina seen today.
{{< /mediafigure >}}

The change in appearance was a direct result of corrosion. The copper that is the primary component of the statue slowly underwent oxidation from the air. The oxidation-reduction reactions of copper metal in the environment occur in several steps. Copper metal is oxidized to copper(I) oxide (Cu₂O), which is red, and then to copper(II) oxide, which is black

$$\begin{aligned} &\ce{2Cu(s) + 1/2O2(g) -> Cu2O(s)} && \text{(red)} \\[6pt] &\ce{Cu2O(s) + 1/2O2(g) -> 2CuO(s)} && \text{(black)} \end{aligned}$$

Coal, which was often high in sulfur, was burned extensively in the early part of the last century. As a result, atmospheric sulfur trioxide, carbon dioxide, and water all reacted with the CuO

$$\begin{aligned} &\ce{2CuO(s) + CO2(g) + H2O(l) -> Cu2CO3(OH)2(s)} && \text{(green)} \\ &\ce{3CuO(s) + 2CO2(g) + H2O(l) -> Cu3(CO3)2(OH)2(s)} && \text{(blue)} \\ &\ce{4CuO(s) + SO3(g) + 3H2O(l) -> Cu4SO4(OH)6(s)} && \text{(green)} \end{aligned}$$

These three compounds are responsible for the characteristic blue-green patina seen on the Statue of Liberty (and other outdoor copper structures). Fortunately, formation of patina creates a protective layer on the copper surface, preventing further corrosion of the underlying copper. The formation of the protective layer is called *passivation*, a phenomenon discussed further in another chapter of this text ([Section 18.1 Periodicity](/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/01-periodicity/)).

*Source note:* an X-ray diffraction study of the statue’s patina found samples “to consist primarily of the basic copper sulfate known as brochantite”, the third compound above (Matyi and Baboian, *Powder Diffraction* 1986, [doi:10.1017/S0885715600011970](https://doi.org/10.1017/S0885715600011970)); its summary names neither carbonate.
{{< /callout >}}

Perhaps the most familiar example of corrosion is the formation of rust on iron. Iron will rust when it is exposed to oxygen and water. Rust formation involves the creation of a galvanic cell at an iron surface, as illustrated in the figure below. The relevant redox reactions are described by the following equations:

$$\begin{aligned} &\text{anode:} \\ &\qquad \ce{Fe(s) -> Fe^2+(aq) + 2e-} \\ &\qquad E^\circ_{\ce{Fe^2+}/\ce{Fe}} = -0.447\ \text{V} \\[6pt] &\text{cathode:} \\ &\qquad \ce{O2(g) + 4H+(aq) + 4e- -> 2H2O(l)} \\ &\qquad E^\circ_{\ce{O2}/\ce{H2O}} = +1.229\ \text{V} \\[6pt] &\text{overall:} \\ &\qquad \ce{2Fe(s) + O2(g) + 4H+(aq) ->} \\ &\qquad\qquad \ce{2Fe^2+(aq) + 2H2O(l)} \\ &\qquad E^\circ_\text{cell} = +1.676\ \text{V} \end{aligned}$$

*Source note:* the standard reduction potentials of the two half-reactions differ from the source’s; each is the value [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) of this book prints, and the standard cell potential is computed from them.

Further reaction of the iron(II) product in humid air results in the production of an iron(III) oxide hydrate known as rust:

$$\begin{aligned} &\ce{4Fe^2+(aq) + O2(g) + (4 + 2$x$)H2O(l) ->} \\ &\qquad \ce{2Fe2O3*$x$H2O(s) + 8H+(aq)} \end{aligned}$$

The stoichiometry of the hydrate varies, as indicated by the use of $x$ in the compound formula. Unlike the patina on copper, the formation of rust does not create a protective layer and so corrosion of the iron continues as the rust flakes off and exposes fresh iron to the atmosphere.

{{< mediafigure src="chemistry/CNX_Chem_17_06_Rust" kind="diagram" alt="A gray bar labeled “iron,” coated above and below by a thin purple “Paint layer.” At the upper left, a blue droplet labeled “Water” covers a gap in the upper paint, the “Cathodic site”; an arrow curves from O₂ into the gap and up to H₂O. At the right, labeled “Anodic site,” a pit is eaten into the iron above a gap in the lower paint, and a second droplet below the bar fills the pit. An arrow runs from the pit to Fe²⁺ in it, and arrows from Fe²⁺ and from O₂ below meet at a reddish-brown lump under the lower paint. An arrow labeled e⁻ points from the anodic site to the cathodic site." >}}
Corrosion can occur when a painted iron or steel surface is exposed to the environment by a scratch through the paint. A galvanic cell results that may be approximated by the simplified cell schematic<br>Fe(*s*) | Fe²⁺(*aq*) ‖ O₂(*aq*), H₂O(*l*) | Fe(*s*).
{{< /mediafigure >}}

One way to keep iron from corroding is to keep it painted. The layer of paint prevents the water and oxygen necessary for rust formation from coming into contact with the iron. As long as the paint remains intact, the iron is protected from corrosion.

Other strategies include alloying the iron with other metals. For example, stainless steel is an alloy of iron containing a small amount of chromium. The chromium tends to collect near the surface, where it corrodes and forms a passivating oxide layer that protects the iron.

*Source note:* the British Stainless Steel Association defines stainless steel as “an alloy of Iron with a minimum of 10.5% Chromium”.

Iron and other metals may also be protected from corrosion by **galvanization**, a process in which the metal to be protected is coated with a layer of a more readily oxidized metal, usually zinc. When the zinc layer is intact, it prevents air from contacting the underlying iron and thus prevents corrosion. If the zinc layer is breached by either corrosion or mechanical abrasion, the iron may still be protected from corrosion by a *cathodic protection* process, which is described in the next paragraph.

Another important way to protect metal is to make it the cathode in a galvanic cell. This is **cathodic protection** and can be used for metals other than just iron. For example, the rusting of underground iron storage tanks and pipes can be prevented or greatly reduced by connecting them to a more active metal such as zinc or magnesium (shown in the figure below). This is also used to protect the metal parts in water heaters. The more active metals (lower reduction potential) are called **sacrificial anodes** because they get used up as they corrode (oxidize) at the anode. The metal being protected serves as the cathode for the reduction of oxygen in air, and so it simply serves to conduct (not react with) the electrons being transferred. When the anodes are properly monitored and periodically replaced, the useful lifetime of the iron storage tank can be greatly extended.

{{< mediafigure src="chemistry/CNX_Chem_17_06_Protect" kind="diagram" alt="Underground, below a strip of grass, a gray cylinder at the left labeled “Sacrificial anode” holds the label Mg, with an arrow to Mg²⁺. A black wire runs up from its top, across, and down to a large gray tank lying on its side at the right, labeled “Object to be protected (cathode)”; an arrow labeled 2e⁻ beneath the wire points toward the tank. On the tank, an arrow from 2e⁻ curves down out of its underside, where a curved arrow leads from 2H⁺ + O₂ to 2H₂O, as the drawing prints them." >}}
Cathodic protection is a useful approach to electrochemically preventing corrosion of underground storage tanks.
{{< /mediafigure >}}

*Source note:* the half-reaction printed beside the protected object in this drawing is not balanced as printed; the balanced reduction of oxygen is the cathode half-reaction given earlier in this section.

## Summary

- Spontaneous oxidation of metals by natural electrochemical processes is called corrosion, familiar examples including the rusting of iron and the tarnishing of silver. Corrosion processes involve the creation of a galvanic cell in which different sites on the metal object function as anode and cathode, with the corrosion taking place at the anodic site. Approaches to preventing corrosion of metals include use of a protective coating of zinc (galvanization) and the use of sacrificial anodes connected to the metal object (cathodic protection).

## Key terms

- **cathodic protection** — approach to preventing corrosion of a metal object by connecting it to a *sacrificial anode* composed of a more readily oxidized metal.
- **corrosion** — degradation of metal via a natural electrochemical process.
- **galvanization** — method of protecting iron or similar metals from corrosion by coating with a thin layer of more easily oxidized zinc.
- **sacrificial anode** — electrode constructed from an easily oxidized metal, often magnesium or zinc, used to prevent corrosion of metal objects via cathodic protection.

## Practice

### Define corrosion

{{< textin
  question="Complete the sentence from the body of the section, about the iron(II) product of corrosion: “Further reaction of the iron(II) product in humid air results in the production of an iron(III) oxide hydrate known as ________.”"
  answer="rust"
  hint="Reread the paragraphs on the galvanic cell that forms at an iron surface exposed to oxygen and water."
>}}

{{< textin
  question="Complete the sentence from the Statue of Liberty feature box, about the patina on copper: “The formation of the protective layer is called ________, a phenomenon discussed further in another chapter of this text ([Section 18.1 Periodicity](/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/01-periodicity/)).”"
  answer="passivation"
  hint="Reread the paragraph after the reactions that form the blue-green patina, in the Statue of Liberty feature box."
>}}

### List some of the methods used to prevent or slow corrosion

{{< multiplechoice
  question="Consider the following metal: Ag. Could this metal be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)"
  answer="no"
  hint="Compare the metal’s standard reduction potential with the steel’s, and recall which metal of a pair in contact is oxidized."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the following metal: Au. Could this metal be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)"
  answer="no"
  hint="Compare the metal’s standard reduction potential with the steel’s, and recall which metal of a pair in contact is oxidized."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the following metal: Mg. Could this metal be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)"
  answer="yes"
  hint="Compare the metal’s standard reduction potential with the steel’s, and recall which metal of a pair in contact is oxidized."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the following metal: Ni. Could this metal be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)"
  answer="no"
  hint="Compare the metal’s standard reduction potential with the steel’s, and recall which metal of a pair in contact is oxidized."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the following metal: Zn. Could this metal be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)"
  answer="yes"
  hint="Compare the metal’s standard reduction potential with the steel’s, and recall which metal of a pair in contact is oxidized."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="If a sample of iron and a sample of zinc come into contact, the zinc corrodes but the iron does not. If a sample of iron comes into contact with a sample of copper, the iron corrodes but the copper does not. Explain this phenomenon. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)" hint="Compare the standard reduction potentials of the two metals in each pair, and recall which metal of a pair in contact is oxidized." >}}
Both examples involve cathodic protection. The (sacrificial) anode is the metal that corrodes (oxidizes or reacts). In the case of iron (−0.447 V) and zinc (−0.7618 V), zinc has a more negative standard reduction potential and so serves as the anode. In the case of iron and copper (+0.337 V), iron has the smaller standard reduction potential and so corrodes (serves as the anode).
===CHECKS===
the (sacrificial) anode is the metal that corrodes
zinc has a more negative standard reduction potential and so serves as the anode
iron has the smaller standard reduction potential and so corrodes
{{< /selfcheck >}}

*Source note:* the model answer above is not the source’s in one value: it gives copper’s standard reduction potential as [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) prints it, where the source’s answer prints the value of the table of selected standard reduction potentials in [Section 17.3 Electrode and Cell Potentials](/physical-sciences/chemistry/17-electrochemistry/03-electrode-and-cell-potentials/).

{{< selfcheck question="Why would a sacrificial anode made of lithium metal be a bad choice?" hint="Reread the paragraph on sacrificial anodes, and ask what is asked of the metal there." >}}
While the reduction potential of lithium would make it capable of protecting the other metals, this very negative potential is also indicative of how reactive lithium is; it would have a spontaneous reaction with most substances. This means that the lithium would react quickly with other substances, even those that would not oxidize the metal it is attempting to protect. Reactivity like this means the sacrificial anode would be depleted rapidly and need to be replaced frequently. (Optional additional reason: fire hazard in the presence of water.)
===CHECKS===
it would have a spontaneous reaction with most substances
the sacrificial anode would be depleted rapidly and need to be replaced frequently
{{< /selfcheck >}}

*Source note:* the model answer above is not the source’s in one word: it describes lithium’s standard reduction potential by its value in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/), where the source’s answer calls it high.

---

<small>This section is adapted from [Chemistry 2e, Section 17.6: Corrosion](https://openstax.org/books/chemistry-2e/pages/17-6-corrosion) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the three figures re-encoded as WebP, the Statue of Liberty figure kept as a photo and the other two marked as diagrams, every figure’s alt text written from the image; references to numbered figures replaced by describing phrases, the bare parenthetical references written “(shown in the figure below)”; the sentence on the galvanic cell at an iron surface, which the source points at the Statue of Liberty figure, pointed at the figure of corrosion at a scratch through painted iron, the figure that draws that cell, as “the figure below”; the Chemistry in Everyday Life box rendered as a callout with its figure inside it, the figure placed after the sentences that point to it, so that the box’s first paragraph is divided in two; the white background of that figure made transparent; the Key-terms entry for the salt bridge moved to Section 17.2, which uses the term; the reference to “another chapter of this text” in the Statue of Liberty box followed by the section meant, linked to that section’s page in the box and in the text-recall item that quotes the sentence — the page of Section 18.1 prints the key of that item, as the box itself does; the source’s equations typeset as KaTeX math, the half-reactions of the galvanic cell at an iron surface set in one column, each label on its own row above its half-reaction and each potential on its own row below it, and the overall reaction and the hydrate reaction each broken after the arrow, to fit the column; the subscript of the cathode’s standard reduction potential corrected from “O₂/O²” to “O₂/H₂O”; the two standard reduction potentials of the galvanic cell at an iron surface printed as Appendix L of this book prints them and the standard cell potential computed from them, with a Source note; a Source note added after the Statue of Liberty box’s paragraph on the patina, citing an X-ray diffraction study of the statue’s patina; a Source note added after the paragraph on stainless steel, citing the British Stainless Steel Association’s definition of stainless steel; a Source note added after the cathodic-protection figure, saying that the half-reaction the drawing prints beside the protected object is not balanced; the repeated word removed from “because as they get used up as they corrode”, and “forms a passivating an oxide layer” corrected to “forms a passivating oxide layer”; one word corrected in the Summary, “Corrosion process involve” to “Corrosion processes involve”; the 3 end-of-section exercises the source keys adapted into the interactive Practice block as 7 items (5 multiple-choice items and 2 self-checks): for the sacrificial-anode exercise, one yes-or-no multiple-choice item per metal, in the stem’s order, its lead-in restated in the singular for one metal; for the exercise on two metals in contact, a self-check whose model answer gives copper’s standard reduction potential as Appendix L prints it, with a Source note; and for the lithium exercise, a self-check, a question mark added to its stem, whose model answer describes lithium’s standard reduction potential as Appendix L prints it, where the source’s answer differs in one word, with a Source note; the parenthesis “(Standard reduction potentials are in Appendix L.)”, linked to Appendix L’s page in this book, added to the stems of the sacrificial-anode exercise and the exercise on two metals in contact, the source linking nothing there; two text-recall items added under the first objective, since no keyed exercise practises it: a cloze on the body sentence that names the iron(III) oxide hydrate, and a cloze on the Statue of Liberty box’s sentence that names the formation of the protective layer; the paragraph on cathodic protection and its figure above the Practice block, the Key-terms entry for sacrificial anodes, and the stem of the self-check on two metals in contact print the keys of two of the sacrificial-anode multiple-choice items, which remain as the source asks them; and the 3 exercises the source prints no answer for are omitted.</small>
