---
title: Batteries and Fuel Cells
description: >-
  The electrochemistry of common single-use and rechargeable batteries — the
  dry cell, the alkaline, nickel-cadmium, lithium ion, and lead acid
  batteries — and how a fuel cell differs from a battery — adapted from
  OpenStax Chemistry 2e, Section 17.5.
source_section: "17.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the electrochemistry associated with several common batteries
- Distinguish the operation of a fuel cell from that of a battery
{{< /callout >}}

There are many technological products associated with the past two centuries of electrochemistry research, none more immediately obvious than the battery. A **battery** is a galvanic cell that has been specially designed and constructed in a way that best suits its intended use: a source of electrical power for specific applications. Among the first successful batteries was the *Daniell cell*, which relied on the spontaneous oxidation of zinc by copper(II) ions (shown in the figure below):

$$\ce{Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)}$$

{{< mediafigure src="chemistry/CNX_Chem_17_08_Daniell" kind="diagram" eager="true" alt="Two pictures side by side. Left: an old engraving of a tall glass jar titled “Élément Daniell.”, labeled “Vase poreux”, “Zn”, “Cu”, “SO⁴Cu”, and “Eau acidulée”, with two wires marked + and −. Right: two beakers of blue solution, paler on the left, joined by an upside-down U-tube with a plug at each end. A gray strip labeled “Zn anode” stands in the left beaker and a copper-colored strip labeled “Cu cathode” in the right; a wire rises from each strip, the zinc’s to a − sign and the copper’s to a + sign." longdesc="Right-hand drawing. Above the left wire, an arrow labeled “flow of e⁻” points right, toward the − sign. Above the U-tube, the label “Flow of anions” has an arrow pointing left and the label “Flow of cations” an arrow pointing right. Inside the tube, an arrow labeled SO₄²⁻ curves down toward the left beaker and an arrow labeled Zn²⁺ curves down toward the right beaker. In the left beaker, a curved arrow runs from the zinc strip to the label Zn²⁺, and an arrow runs from the tube’s plugged end down to the label SO₄²⁻; a line labels that plug “Porous plug”. In the right beaker, an arrow runs up from the label SO₄²⁻ to the tube’s end, and an arrow runs up from the label Cu²⁺ to the copper strip." >}}
Illustration of a Daniell cell taken from a 1904 journal publication (left) along with a simplified illustration depicting the electrochemistry of the cell (right). The 1904 design used a porous clay pot both to contain the contents of one of the half-cells and to serve as a salt bridge to the other half-cell.
{{< /mediafigure >}}

Modern batteries exist in a multitude of forms to accommodate various applications, from tiny button batteries that provide the modest power needs of a wristwatch to the very large batteries used to supply backup energy to municipal power grids. Some batteries are designed for single-use applications and cannot be recharged (**primary cells**), while others are based on conveniently reversible cell reactions that allow recharging by an external power source (**secondary cells**). This section will provide a summary of the basic electrochemical aspects of several batteries familiar to most consumers, and will introduce a related electrochemical device called a *fuel cell* that can offer improved performance in certain applications.

{{< callout type="info" >}}
**Link to Learning**

Visit this [site](http://openstax.org/l/16batteries) to learn more about batteries.
{{< /callout >}}

## Single-Use Batteries

A common primary battery is the **dry cell**, which uses a zinc can as both container and anode (“−” terminal) and a graphite rod as the cathode (“+” terminal). The Zn can is filled with an electrolyte paste containing manganese(IV) oxide, zinc(II) chloride, ammonium chloride, and water. A graphite rod is immersed in the electrolyte paste to complete the cell. The spontaneous cell reaction involves the oxidation of zinc:

$$\begin{array}{l} \text{anode reaction:} \\ \ce{Zn(s) -> Zn^2+(aq) + 2e-} \end{array}$$

and the reduction of manganese(IV)

$$\begin{array}{l} \text{reduction reaction:} \\ \ce{2MnO2(s) + 2NH4Cl(aq) + 2e- ->} \\ \qquad \ce{Mn2O3(s) + 2NH3(aq) + H2O(l) + 2Cl-} \end{array}$$

which together yield the cell reaction:

$$\begin{array}{l} \text{cell reaction:} \\ \ce{2MnO2(s) + 2NH4Cl(aq) + Zn(s) ->} \\ \qquad \ce{Zn^2+(aq) + Mn2O3(s) + 2NH3(aq) + H2O(l) + 2Cl-} \\ E_\text{cell} \sim 1.5\ \text{V} \end{array}$$

The voltage (*cell potential*) of a dry cell is approximately 1.5 V. Dry cells are available in various sizes (e.g., D, C, AA, AAA). All sizes of dry cells comprise the same components, and so they exhibit the same voltage, but larger cells contain greater amounts of the redox reactants and therefore are capable of transferring correspondingly greater amounts of charge. Like other galvanic cells, dry cells may be connected in series to yield batteries with greater voltage outputs, if needed.

{{< mediafigure src="chemistry/CNX_Chem_17_05_DryCell" kind="diagram" alt="A cutaway of a cylindrical dry cell. A thin red outer layer labeled “zinc can (electrode)” and a gray layer just inside it labeled “Porous separator” enclose a purple dotted filling labeled “Paste of MnO₂, NH₄Cl, ZnCl₂, water (cathode)”. A gray rod labeled “Carbon rod (electrode)” runs down the middle from the top to near the bottom. At the top, a salmon-colored “Seal” lies under a thin gray “Insulator” and a raised “Metal top cover (+)”; a light gray “Metal bottom cover (−)” closes the bottom." >}}
A schematic diagram shows a typical dry cell.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Link to Learning**

Visit this [site](http://openstax.org/l/16zinccarbon) to learn more about zinc-carbon batteries.
{{< /callout >}}

**Alkaline batteries** (shown in the figure below) were developed in the 1950s to improve on the performance of the dry cell, and they were designed around the same redox couples. As their name suggests, these types of batteries use alkaline electrolytes, often potassium hydroxide. The reactions are

$$\begin{array}{l} \text{anode:} \\ \ce{Zn(s) + 2OH-(aq) -> ZnO(s) + H2O(l) + 2e-} \\[6pt] \text{cathode:} \\ \ce{2MnO2(s) + H2O(l) + 2e- -> Mn2O3(s) + 2OH-(aq)} \\[6pt] \hline \rule{0pt}{3ex}\text{cell:} \\ \ce{Zn(s) + 2MnO2(s) -> ZnO(s) + Mn2O3(s)} \\ E_\text{cell} = +1.43\ \text{V} \end{array}$$

An alkaline battery can deliver about three to five times the energy of a zinc-carbon dry cell of similar size. Alkaline batteries are prone to leaking potassium hydroxide, so they should be removed from devices for long-term storage. While some alkaline batteries are rechargeable, most are not. Attempts to recharge an alkaline battery that is not rechargeable often lead to rupture of the battery and leakage of the potassium hydroxide electrolyte.

{{< mediafigure src="chemistry/CNX_Chem_17_05_AlkalineBat" kind="diagram" alt="A cutaway of a cylindrical alkaline battery. Inside an outer can labeled “steel can, cathode current collector” is a blue dotted layer labeled “MnO₂ powder mixed with coal dust (cathode)”, then a gray “Porous separator” around a purple dotted core labeled “zinc powder with potassium hydroxide (anode)”. A pointed gray pin labeled “Anode current collector” rises into the core from the bottom, where a salmon-colored “Plastic cover” sits just above the “Metal bottom cover (−)”. A “Metal top cover (+)” caps the top." >}}
Alkaline batteries were designed as improved replacements for zinc-carbon (dry cell) batteries.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Link to Learning**

Visit this [site](http://openstax.org/l/16alkaline) to learn more about alkaline batteries.
{{< /callout >}}

## Rechargeable (Secondary) Batteries

**Nickel-cadmium**, or NiCd, batteries (shown in the figure below) consist of a nickel-plated cathode, cadmium-plated anode, and a potassium hydroxide electrolyte. The positive and negative plates, which are prevented from shorting by the separator, are rolled together and put into the case. This is a “jelly-roll” design and allows the NiCd cell to deliver much more current than a similar-sized alkaline battery. The reactions are

$$\begin{array}{l} \text{anode:} \\ \ce{Cd(s) + 2OH-(aq) -> Cd(OH)2(s) + 2e-} \\[6pt] \text{cathode:} \\ \ce{NiO2(s) + 2H2O(l) + 2e- -> Ni(OH)2(s) + 2OH-(aq)} \\[6pt] \hline \rule{0pt}{3ex}\text{cell:} \\ \ce{Cd(s) + NiO2(s) + 2H2O(l) -> Cd(OH)2(s) + Ni(OH)2(s)} \\ E_\text{cell} \sim 1.2\ \text{V} \end{array}$$

When properly treated, a NiCd battery can be recharged about 1000 times. Cadmium is a toxic heavy metal so NiCd batteries should never be ruptured or incinerated, and they should be disposed of in accordance with relevant toxic waste guidelines.

{{< mediafigure src="chemistry/CNX_Chem_17_05_NiCd" kind="diagram" alt="A cutaway of a cylindrical nickel-cadmium battery beside an enlarged view. In the battery, a red “Case” encloses vertical bands of yellow, purple, and blue around a central silver rod. Labels at the top read, from the top down, “Metal top cover (+)”, “Safety valve”, “Insulation ring”, and “Positive electrode collector”; at the bottom, “Negative electrode collector” and “Metal bottom cover (−)”. An arrow leads to a box titled “Jelly-roll” that shows the bands as layers rolled in a spiral around the rod: purple labeled “Negative electrode”, yellow “Separator”, and blue “Positive electrode”." >}}
NiCd batteries use a “jelly-roll” design that significantly increases the amount of current the battery can deliver as compared to a similar-sized alkaline battery.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Link to Learning**

Visit this [site](http://openstax.org/l/16NiCdrecharge) for more information about nickel cadmium rechargeable batteries.
{{< /callout >}}

**Lithium ion batteries** (shown in the figure below) are among the most popular rechargeable batteries and are used in many portable electronic devices. The reactions are

$$\begin{array}{l} \text{cathode:} \\ \ce{Li_{1-x}CoO2} + x\,\ce{Li+} + x\,\ce{e-} \rightleftharpoons \ce{LiCoO2} \\[6pt] \text{anode:} \\ x\,\ce{LiC6} \rightleftharpoons x\,\ce{Li+} + x\,\ce{e-} + x\,\ce{C6} \\[6pt] \hline \rule{0pt}{3ex}\text{cell:} \\ \ce{Li_{1-x}CoO2} + x\,\ce{LiC6} \rightleftharpoons \ce{LiCoO2} + x\,\ce{C6} \\ E_\text{cell} \sim 3.7\ \text{V} \end{array}$$

The variable stoichiometry of the cell reaction leads to variation in cell voltages, but for typical conditions, $x$ is usually no more than 0.5 and the cell voltage is approximately 3.7 V. Lithium batteries are popular because they can provide a large amount of current, are lighter than comparable batteries of other types, produce a nearly constant voltage as they discharge, and only slowly lose their charge when stored.

{{< mediafigure src="chemistry/CNX_Chem_17_05_LiIon" kind="diagram" alt="Lithium ions moving between two electrodes. Left, labeled “Positive electrode”: a block of red spheres labeled “oxygen”, gray spheres labeled “Metal”, and purple spheres labeled “lithium”. Right, labeled “Negative electrode”: stacked black “Graphite layers” with purple spheres between them. Between them are six purple spheres marked +. Green arrows, matching an arrow labeled “Charge” that points right, carry ions from the block toward the graphite; blue arrows, matching an arrow labeled “Discharge” that points left, carry ions out of the graphite. Dashed circles mark the sites the ions leave." longdesc="Three green arrows start at dashed circles on the block of the positive electrode, and each ends at one of the three purple + spheres nearest the block; from the upper and the lower of those three, a further green arrow runs on into the graphite, between two of its layers. Three blue arrows start at dashed circles between the graphite layers and each ends at one of the other three purple + spheres, nearer the graphite; from the lowest of these, a long blue arrow curves back to the block of the positive electrode." >}}
In a lithium ion battery, charge flows as the lithium ions are transferred between the anode and cathode.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Link to Learning**

Visit this [site](http://openstax.org/l/16lithiumion) for more information about lithium ion batteries.
{{< /callout >}}

The **lead acid battery** (shown in the figure below) is the type of secondary battery commonly used in automobiles. It is inexpensive and capable of producing the high current required by automobile starter motors. The reactions for a lead acid battery are

$$\begin{array}{l} \text{anode:} \\ \ce{Pb(s) + HSO4^-(aq) -> PbSO4(s) + H+(aq) + 2e-} \\[6pt] \text{cathode:} \\ \ce{PbO2(s) + HSO4^-(aq) + 3H+(aq) + 2e- ->} \\ \qquad \ce{PbSO4(s) + 2H2O(l)} \\[6pt] \hline \rule{0pt}{3ex}\text{cell:} \\ \ce{Pb(s) + PbO2(s) + 2H2SO4(aq) -> 2PbSO4(s) + 2H2O(l)} \\ E_\text{cell} \sim 2\ \text{V} \end{array}$$

Each cell produces 2 V, so six cells are connected in series to produce a 12-V car battery. Lead acid batteries are heavy and contain a corrosive liquid electrolyte, H₂SO₄(*aq*), but are often still the battery of choice because of their high current density. Since these batteries contain a significant amount of lead, they must always be disposed of properly.

{{< mediafigure src="chemistry/CNX_Chem_17_05_Lead" kind="diagram" alt="A cutaway of a black, box-shaped car battery labeled “Protective casing”, with a “Positive terminal” and a “Negative terminal” on top. The cut-away side shows three cells separated by black plates labeled “Cell divider”, each packed with thin blue plates, labeled “Positive electrode (lead dioxide)” and “Negative electrode (lead)”. The plates stand in a blue-green liquid labeled “Dilute H₂SO₄”." >}}
The lead acid battery in your automobile consists of six cells connected in series to give 12 V.
{{< /mediafigure >}}

{{< callout type="info" >}}
**Link to Learning**

Visit this [site](http://openstax.org/l/16leadacid) for more information about lead acid batteries.
{{< /callout >}}

## Fuel Cells

A **fuel cell** is a galvanic cell that uses traditional combustive fuels, most often hydrogen or methane, that are continuously fed into the cell along with an oxidant. (An alternative, but not very popular, name for a fuel cell is a *flow battery*.) Within the cell, fuel and oxidant undergo the same redox chemistry as when they are combusted, but via a catalyzed electrochemical process that is significantly more efficient. For example, a typical hydrogen fuel cell uses graphite electrodes embedded with platinum-based catalysts to accelerate the two half-cell reactions:

$$\begin{array}{l} \text{Anode:} \\ \ce{2H2(g) -> 4H+(aq) + 4e-} \\[6pt] \text{Cathode:} \\ \ce{O2(g) + 4H+(aq) + 4e- -> 2H2O(g)} \\[6pt] \hline \rule{0pt}{3ex}\text{Cell:} \\ \ce{2H2(g) + O2(g) -> 2H2O(g)} \\ E_\text{cell} \sim 1.2\ \text{V} \end{array}$$

*Source note:* the name “flow battery” is now used for a different device, a rechargeable battery that stores its energy in electrolytes held in tanks: Sandia National Laboratories’ energy storage handbook describes redox flow batteries as “a class of batteries well-suited to the demands of grid scale energy storage” (Small and others, 2021).

{{< mediafigure src="chemistry/CNX_Chem_17_05_FuelCell" kind="diagram" alt="A hydrogen fuel cell drawn as three upright slabs: a purple dotted “Anode” on the left, a peach “Electrolyte” marked H⁺ twice in the middle, and a blue dotted “Cathode” on the right. On the left, arrows show “Fuel in” entering, H₂ passing into the anode, and “Excess fuel” leaving; on the right, “Air in” entering, O₂ passing into the cathode, H₂O coming out of it, and “Unused gases out” leaving. A wire over the top joins the anode to the cathode through a yellow zigzag labeled “Electric current”; red arrows show e⁻ moving up through the anode, along the wire, and down into the cathode." >}}
In this hydrogen fuel cell, oxygen from the air reacts with hydrogen, producing water and electricity.
{{< /mediafigure >}}

The ideal voltage of this type of fuel cell is approximately 1.2 V; a cell in operation delivers less. Compared to an internal combustion engine, the energy efficiency of a fuel cell using the same redox reaction is typically more than double (~20%–25% for an engine versus ~50%–75% for a fuel cell). Hydrogen fuel cells are commonly used on extended space missions, and prototypes for personal vehicles have been developed, though the technology remains relatively immature.

*Source note:* the source says these fuel cells “generally produce voltages of approximately 1.2 V”, which is the standard cell potential of the reaction above. A U.S. Department of Energy fact sheet (*Fuel Cells*, Fuel Cell Technologies Office) says that a single fuel cell “produces roughly 0.5 to 1.0 volt”.

*Source note:* fuel cell passenger cars have been sold since this was written; the U.S. government’s fueleconomy.gov lists fuel cell vehicles of three makes for model years from 2014 on (read December 2026).

{{< callout type="info" >}}
**Link to Learning**

Check out this [link](http://openstax.org/l/16fuelcells) to learn more about fuel cells.
{{< /callout >}}

## Summary

- Galvanic cells designed specifically to function as electrical power supplies are called batteries. A variety of both single-use batteries (primary cells) and rechargeable batteries (secondary cells) are commercially available to serve a variety of applications, with important specifications including voltage, size, and lifetime. Fuel cells, sometimes called flow batteries, are devices that harness the energy of spontaneous redox reactions normally associated with combustion processes. Like batteries, fuel cells enable the reaction’s electron transfer via an external circuit, but they require continuous input of the redox reactants (fuel and oxidant) from an external reservoir. Fuel cells are typically much more efficient in converting the energy released by the reaction to useful work in comparison to internal combustion engines.

## Key terms

- **alkaline battery** — primary battery similar to a *dry cell* that uses an alkaline (often potassium hydroxide) electrolyte; designed to be an improved replacement for the dry cell, but with more energy storage and less electrolyte leakage than a typical dry cell.
- **battery** — single or series of galvanic cells designed for use as a source of electrical power.
- **dry cell** — primary battery, also called a zinc-carbon battery, based on the spontaneous oxidation of zinc by manganese(IV).
- **fuel cell** — devices similar to galvanic cells that require a continuous feed of redox reactants; also called a *flow battery*.
- **lead acid battery** — rechargeable battery commonly used in automobiles; it typically comprises six galvanic cells based on Pb half-reactions in acidic solution.
- **lithium ion battery** — widely used rechargeable battery commonly used in portable electronic devices, based on lithium ion transfer between the anode and cathode.
- **nickel-cadmium battery** — rechargeable battery based on Ni/Cd half-cells with applications similar to those of lithium ion batteries.
- **primary cell** — nonrechargeable battery, suitable for single use only.
- **secondary cell** — battery designed to allow recharging.

## Practice

### Describe the electrochemistry associated with several common batteries

{{< textin
  question="Consider a battery with the overall reaction: Cu(*s*) + 2Ag⁺(*aq*) ⟶ 2Ag(*s*) + Cu²⁺(*aq*). What is the reaction at the anode and cathode? Enter the half-reaction at the anode. Type an electron as e-."
  answer="Cu(s) ⟶ Cu²⁺(aq) + 2e⁻"
  answerForm="equation"
  hint="Split the overall reaction into its oxidation and its reduction, and recall at which electrode each takes place, from Section 17.2 Galvanic Cells."
>}}

{{< textin
  question="Consider a battery with the overall reaction: Cu(*s*) + 2Ag⁺(*aq*) ⟶ 2Ag(*s*) + Cu²⁺(*aq*). What is the reaction at the anode and cathode? Enter the half-reaction at the cathode. Type an electron as e-."
  answer="Ag⁺(aq) + e⁻ ⟶ Ag(s)"
  answerForm="equation"
  hint="Split the overall reaction into its oxidation and its reduction, and recall at which electrode each takes place, from Section 17.2 Galvanic Cells."
>}}

{{< fillin
  question="Consider a battery with the overall reaction: $\ce{Cu(s) + 2Ag+(aq) -> 2Ag(s) + Cu^2+(aq)}$. A battery is “dead” when its cell potential is zero. What is the value of $Q$ when this battery is dead? (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the reaction quotient, $Q$."
  answer="4.2\times10^{15}"
  answerForm="sig-figs:2 last-digit:2"
  answerDisplay="$4.2 \times 10^{15}$"
  hint="Use the Nernst equation from Section 17.4 Potential, Free Energy, and Equilibrium for the cell potential of a dead battery, with the standard cell potential worked from Appendix L’s values."
>}}

{{< fillin
  question="Consider a battery with the overall reaction: $\ce{Cu(s) + 2Ag+(aq) -> 2Ag(s) + Cu^2+(aq)}$. A battery is “dead” when its cell potential is zero. If a particular dead battery was found to have $[\ce{Cu^2+}]$ = 0.11 *M*, what was the concentration of silver ion? (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).) Enter the concentration of silver ion in mol/L."
  answer="5.1\times10^{-9}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.1 \times 10^{-9}\ \text{mol/L}$"
  hint="Use the Nernst equation from Section 17.4 Potential, Free Energy, and Equilibrium for the cell potential of a dead battery, with the standard cell potential worked from Appendix L’s values."
>}}

*Source note:* the answers graded for the two items above are not the ones the source prints for this exercise; the source’s values are worked from a rounded intermediate result, not from [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/)’s data carried unrounded.

{{< selfcheck question="Automobile batteries are often rated with regard to “cold-cranking amps,” a measure of the ability of the battery to perform in low-temperature weather. Suggest a reason to explain why a battery’s ability to deliver current is diminished at low temperatures. (Hint: Consider the kinetics of chemical reactions.)" hint="Recall how temperature affects reaction rates, from Section 12.5 Collision Theory." >}}
According to kinetic theory, chemical reactions occur more slowly at lower temperatures due to the decreased rate of collisions between reactant molecules. The rates of the redox reactions taking place within batteries decrease as the temperature falls, resulting in a decreased production of electrical current.
===CHECKS===
chemical reactions occur more slowly at lower temperatures
the decreased rate of collisions between reactant molecules
the rates of the redox reactions taking place within batteries decrease as the temperature falls
resulting in a decreased production of electrical current
{{< /selfcheck >}}

*Source note:* one phrase of the model answer above, on how temperature enters, is reworded, since the source’s can be read two ways. The answer names one of the two ways a lower temperature slows a reaction; [Section 12.5 Collision Theory](/physical-sciences/chemistry/12-kinetics/05-collision-theory/) explains the other.

{{< textin
  question="Complete the sentence from the Single-Use Batteries subsection: “Like other galvanic cells, dry cells may be connected in ________ to yield batteries with greater voltage outputs, if needed.”"
  answer="series"
  hint="Reread the paragraph on the voltage of a dry cell, in the Single-Use Batteries subsection."
>}}

### Distinguish the operation of a fuel cell from that of a battery

{{< selfcheck question="Why do batteries go dead, but fuel cells do not?" hint="Reread the Fuel Cells subsection, on how a fuel cell differs from a battery." >}}
Batteries are self-contained and have a limited supply of reagents to expend before going dead. Alternatively, battery reaction byproducts accumulate and interfere with the reaction. Because a fuel cell is constantly resupplied with reactants and products are expelled, it can continue to function as long as reagents are supplied.
===CHECKS===
batteries are self-contained and have a limited supply of reagents to expend before going dead
battery reaction byproducts accumulate and interfere with the reaction
a fuel cell is constantly resupplied with reactants and products are expelled
{{< /selfcheck >}}

{{< textin
  question="Complete the sentence from the Summary: “Fuel cells are typically much more efficient in converting the energy released by the reaction to useful work in comparison to internal ________ engines.”"
  answer="combustion"
  accept="combustion engines|internal combustion|internal combustion engines"
  hint="Reread the paragraph on the voltage and efficiency of hydrogen fuel cells, in the Fuel Cells subsection."
>}}

---

<small>This section is adapted from [Chemistry 2e, Section 17.5: Batteries and Fuel Cells](https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the seven figures re-encoded as WebP and marked as diagrams, their alt texts written from the images, where the source’s alt texts for the alkaline battery, the lead acid battery, and the hydrogen fuel cell name labels, colors, and arrows the drawings do not show, and the one for the Daniell cell calls the right beaker’s blue solution colorless, and extended descriptions added for the arrows of the Daniell cell and the lithium ion battery; references to the numbered figures replaced by describing phrases (“shown in the figure below”); the seven Link to Learning notes set as callouts; the source’s equations typeset as KaTeX math, each battery’s half-reactions set in one column with each label on its own row above its reaction and the cell potential on its own row below the cell reaction, the rule under the half-reactions kept above the cell reaction, and the dry cell’s reduction and cell reactions and the lead acid battery’s cathode reaction broken after the arrow, to fit the column; the variable x of the lithium ion battery set as math; a colon added in “its intended use: a source of electrical power”, where the source prints no punctuation; “a catalyzed electrochemical that” corrected to “a catalyzed electrochemical process that”; “a large amount current” corrected to “a large amount of current”; small corrections of wording, in the caption of the Daniell cell (“both to contain the contents of one of the half-cells and to serve”), in the paragraph on alkaline batteries (“often lead”), in the paragraph on lead acid batteries (“corrosive” for “caustic”), and in the Key-terms entry for the alkaline battery (“a typical dry cell”); “a potassium hydroxide electrode” in the nickel-cadmium paragraph corrected to “a potassium hydroxide electrolyte”, as the alkaline battery paragraph names it; a Source note added after the hydrogen fuel cell’s reactions, citing Sandia National Laboratories’ energy storage handbook, saying the name “flow battery” is now used for a different device, the source’s words kept; the hydrogen fuel cell’s figure moved below its reactions, which the sentence before them introduces; the voltage of a hydrogen fuel cell described as the ideal one, which a cell in operation does not reach, with a Source note citing a U.S. Department of Energy fact sheet; a Source note added after the paragraph on fuel cell efficiency, citing fueleconomy.gov, saying fuel cell passenger cars have been sold since the source called them prototypes; the 3 end-of-section exercises the source keys adapted into the interactive Practice block as 6 items (2 equation text-recall items, 2 fill-ins, and 2 self-checks), each lead-in restated for one part, with a sentence added after each fill-in and equation text-recall stem saying what to enter: for the dead-battery exercise, the reaction at the anode and cathode asked as two equation text-recall items, the electrode potentials the source’s answer prints beside them not asked, the parenthesis “(Standard reduction potentials are in Appendix L.)”, linked, added to the stems of the reaction quotient and the silver ion concentration, the source linking nothing there, the silver ion item restating the sentence that defines a dead battery, and the source’s keys for the reaction quotient and the silver ion concentration corrected to the values Appendix L’s data give carried unrounded, with one Source note; the cold-cranking-amps exercise keeps its own hint in its stem and its model answer as the source prints it but for one phrase, which could be read as saying the opposite and is reworded, in the checks too, with a Source note after it that says so and points to Section 12.5 Collision Theory, linked, for the other effect of temperature on a reaction’s rate; two items added: a cloze text-recall item on the Single-Use Batteries sentence about connecting dry cells, since no keyed exercise asks about single-use batteries, and, under the second objective, which one keyed exercise reaches, a cloze text-recall item on the Summary sentence that compares the efficiency of fuel cells with that of engines; and the 2 exercises the source prints no answer for are omitted.</small>
