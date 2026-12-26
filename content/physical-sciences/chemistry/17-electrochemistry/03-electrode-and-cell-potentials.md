---
title: Electrode and Cell Potentials
description: >-
  Cell potentials and electrode potentials, the standard hydrogen electrode,
  a table of standard reduction potentials read as relative oxidant strengths,
  and standard cell potentials calculated to predict redox spontaneity —
  adapted from OpenStax Chemistry 2e, Section 17.3.
source_section: "17.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe and relate the definitions of electrode and cell potentials
- Interpret electrode potentials in terms of relative oxidant and reductant strengths
- Calculate cell potentials and predict redox spontaneity using standard electrode potentials
{{< /callout >}}

Unlike the spontaneous oxidation of copper by aqueous silver(I) ions described in [Section 17.2 Galvanic Cells](/physical-sciences/chemistry/17-electrochemistry/02-galvanic-cells/), immersing a copper wire in an aqueous solution of lead(II) ions yields no reaction. The two species, Ag⁺(*aq*) and Pb²⁺(*aq*), thus show a distinct difference in their redox activity towards copper: the silver ion spontaneously oxidized copper, but the lead ion did not. Electrochemical cells permit this relative redox activity to be quantified by an easily measured property, *potential*. This property is more commonly called *voltage* when referenced in regard to electrical applications, and it is a measure of energy accompanying the transfer of charge. Potentials are measured in the volt unit, defined as one joule of energy per one coulomb of charge, $\text{V} = \text{J/C}$.

When measured for purposes of electrochemistry, a potential reflects the driving force for a specific type of charge transfer process, namely, the transfer of electrons between redox reactants. Considering the nature of potential in this context, it is clear that the potential of a single half-cell or a single electrode can’t be measured; “transfer” of electrons requires both a donor and recipient, in this case a reductant and an oxidant, respectively. Instead, a half-cell potential may only be assessed relative to that of another half-cell. It is only the *difference in potential* between two half-cells that may be measured, and these measured potentials are called **cell potentials, $E_\text{cell}$**, defined as

$$E_\text{cell} = E_\text{cathode} - E_\text{anode}$$

where $E_\text{cathode}$ and $E_\text{anode}$ are the potentials of two different half-cells functioning as specified in the subscripts. As for other thermodynamic quantities, the **standard cell potential, $E^\circ_\text{cell}$**, is a cell potential measured when both half-cells are under standard-state conditions (1 *M* concentrations, 1 bar pressures, 298 K):

$$E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}$$

To simplify the collection and sharing of potential data for half-reactions, the scientific community has designated one particular half-cell to serve as a universal reference for cell potential measurements, assigning it a potential of exactly 0 V. This half-cell is the **standard hydrogen electrode (SHE)** and it is based on the half-reaction below:

$$\ce{2H+(aq) + 2e- -> H2(g)}$$

A typical SHE contains an inert platinum electrode immersed in precisely 1 *M* aqueous H⁺ and a stream of bubbling H₂ gas at 1 bar pressure, all maintained at a temperature of 298 K (see the figure below).

{{< mediafigure src="chemistry/CNX_Chem_17_03_SHE" kind="diagram" eager="true" alt="Left: a beaker of blue liquid holding a glass tube whose lower end is under the liquid. A black wire labeled “Pt wire” runs down the tube to a small gray plate labeled “Pt electrode” below the tube’s end, where white bubbles labeled “H₂(g)” rise, and an arrow labeled “H₂(g) at 1 atm” points into a side port near the top of the tube. A large gray arrow leads from the plate to a circle at the right, a magnified view of gray spheres labeled “Pt electrode atoms” beside white spheres labeled “H⁺” and pairs labeled “H₂”." longdesc="Left, from top to bottom: an arrow labeled “H₂(g) at 1 atm” points right into a short side port near the top of a vertical glass tube that stands in a beaker; the line from the label “Pt wire” ends at a black wire inside the tube, which leaves through the top of the tube and curves to the right; the line from the label “H₂(g)” ends among white bubbles in the blue liquid; the line from the label “Pt electrode” ends at a small gray plate on the end of the wire, below the bottom of the tube; the line from the label “1 M H⁺(aq)” ends in the liquid near the bottom of the beaker. A curved arrow beside the plate points up through the bubbles. A large gray arrow runs from the plate to a circle at the right. Inside the circle: at the left, a close-packed mass of gray spheres, labeled “Pt electrode atoms”; at the right, white spheres. From top to bottom: a curved arrow points left from a single sphere labeled “H⁺” to the label “e⁻” on the gray surface; a straight arrow points right from the surface to a pair of joined spheres labeled “H₂”; a curved arrow points left from a sphere labeled “H⁺” to a second “e⁻”; a curved arrow points right from a third “e⁻” to a sphere labeled “H⁺”; a straight arrow points left from a pair labeled “H₂” to the surface; a curved arrow points right from a fourth “e⁻” to a sphere labeled “H⁺”." >}}
A standard hydrogen electrode (SHE).
{{< /mediafigure >}}

The assigned potential of the SHE permits the definition of a conveniently measured potential for a single half-cell. The **electrode potential ($E_\text{X}$)** for a half-cell *X* is defined as *the potential measured for a cell comprised of X acting as cathode and the SHE acting as anode*:

$$\begin{aligned} E_\text{cell} &= E_\text{X} - E_\text{SHE} \\ E_\text{SHE} &= 0\ \text{V (defined)} \\ E_\text{cell} &= E_\text{X} \end{aligned}$$

When the half-cell *X* is under standard-state conditions, its potential is the **standard electrode potential, $E^\circ_\text{X}$**. Since the definition of electrode potential requires that the half-cells function as cathodes, these potentials are sometimes called *standard reduction potentials*.

*Source note:* here and in the next paragraph the source writes “the definition of cell potential”. It is the definition of electrode potential, given above, that has the half-cell of interest act as the cathode.

This approach to measuring electrode potentials is illustrated in the figure below, which depicts a cell comprised of an SHE connected to a copper(II)/copper(0) half-cell under standard-state conditions. A voltmeter in the external circuit allows measurement of the potential difference between the two half-cells. Since the Cu half-cell is designated as the cathode in the definition of electrode potential, it is connected to the red (positive) input of the voltmeter, while the designated SHE anode is connected to the black (negative) input. These connections insure that the sign of the measured potential will be consistent with the sign conventions of electrochemistry per the various definitions discussed above. A cell potential of +0.337 V is measured, and so

$$E^\circ_\text{cell} = E^\circ_\text{Cu} = +0.337\ \text{V}$$

Tabulations of $E^\circ$ values for other half-cells measured in a similar fashion are available as reference literature to permit calculations of cell potentials and the prediction of the spontaneity of redox processes.

{{< mediafigure src="chemistry/CNX_Chem_17_03_GalvanCu" kind="diagram" alt="Two beakers joined by an inverted U-shaped tube, each end dipping into a solution and closed by a gray plug. The left beaker holds a very pale blue solution labeled “1 M H⁺” and a standard hydrogen electrode: a glass tube with a gray plate at its bottom, bubbles around it, and an arrow labeled “1 atm H₂(g)” into a side port. The right beaker holds a deeper blue solution labeled “1 M Cu²⁺” and a copper-colored strip labeled “Cu electrode”. Wires from the two electrodes meet at a box labeled “Voltmeter” whose display reads “+0.337 V”." longdesc="Top: a box labeled “Voltmeter” whose display reads “+0.337 V”. To its left, the label “e⁻ flow” with an arrow pointing right, toward the box; to its right, a second arrow pointing right. A wire runs from the left of the box down into the top of a glass tube in the left beaker, and another from the right of the box down to the top of a copper-colored strip in the right beaker. Left beaker: an arrow labeled “1 atm H₂(g)” points right into a side port near the top of the glass tube; inside the tube the wire ends at a gray plate near the bottom, with white bubbles around it; the label “Standard hydrogen electrode” stands at the left, its line ending at the beaker; below the plate a curved arrow runs from the label “H₂” to the label “2H⁺”. The solution is very pale blue, and the beaker is labeled “1 M H⁺” below. Middle: an inverted U-shaped tube, each end in the solution of one beaker and closed by a gray plug; the label “T = 298 K” stands between the beakers. Right beaker: the strip, labeled “Cu electrode” at its top, dips into a deeper blue solution; the label “Cu” is on the strip near its lower end, and a curved arrow runs from the label “Cu²⁺” in the solution up to the strip’s lower end. The beaker is labeled “1 M Cu²⁺” below." >}}
A cell permitting experimental measurement of the standard electrode potential for the half-reaction $\ce{Cu^2+(aq) + 2e- -> Cu(s)}$
{{< /mediafigure >}}

The table below provides a listing of standard electrode potentials for a selection of half-reactions in numerical order, and a more extensive alphabetical listing is given in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).

**Selected Standard Reduction Potentials at 25 °C**

| Half-Reaction | $E^\circ$ (V) |
|---|---|
| $\ce{F2(g) + 2e^- -> 2F^-(aq)}$ | +2.866 |
| $\ce{PbO2(s) + SO4^2-(aq) + 4H^+(aq) + 2e^- -> PbSO4(s) + 2H2O(l)}$ | +1.69 |
| $\ce{MnO4^-(aq) + 8H^+(aq) + 5e^- -> Mn^2+(aq) + 4H2O(l)}$ | +1.507 |
| $\ce{Au^3+(aq) + 3e^- -> Au(s)}$ | +1.498 |
| $\ce{Cl2(g) + 2e^- -> 2Cl^-(aq)}$ | +1.35827 |
| $\ce{O2(g) + 4H^+(aq) + 4e^- -> 2H2O(l)}$ | +1.229 |
| $\ce{Pt^2+(aq) + 2e^- -> Pt(s)}$ | +1.20 |
| $\ce{Br2(aq) + 2e^- -> 2Br^-(aq)}$ | +1.0873 |
| $\ce{Ag^+(aq) + e^- -> Ag(s)}$ | +0.7996 |
| $\ce{Hg2^2+(aq) + 2e^- -> 2Hg(l)}$ | +0.7973 |
| $\ce{Fe^3+(aq) + e^- -> Fe^2+(aq)}$ | +0.771 |
| $\ce{MnO4^-(aq) + 2H2O(l) + 3e^- -> MnO2(s) + 4OH^-(aq)}$ | +0.595 |
| $\ce{I2(s) + 2e^- -> 2I^-(aq)}$ | +0.5355 |
| $\ce{NiO2(s) + 2H2O(l) + 2e^- -> Ni(OH)2(s) + 2OH^-(aq)}$ | +0.49 |
| $\ce{Cu^2+(aq) + 2e^- -> Cu(s)}$ | +0.34 |
| $\ce{Hg2Cl2(s) + 2e^- -> 2Hg(l) + 2Cl^-(aq)}$ | +0.26808 |
| $\ce{AgCl(s) + e^- -> Ag(s) + Cl^-(aq)}$ | +0.22233 |
| $\ce{Sn^4+(aq) + 2e^- -> Sn^2+(aq)}$ | +0.151 |
| $\ce{2H^+(aq) + 2e^- -> H2(g)}$ | 0.00 |
| $\ce{Pb^2+(aq) + 2e^- -> Pb(s)}$ | −0.1262 |
| $\ce{Sn^2+(aq) + 2e^- -> Sn(s)}$ | −0.1375 |
| $\ce{Ni^2+(aq) + 2e^- -> Ni(s)}$ | −0.257 |
| $\ce{Co^2+(aq) + 2e^- -> Co(s)}$ | −0.28 |
| $\ce{PbSO4(s) + 2e^- -> Pb(s) + SO4^2-(aq)}$ | −0.3588 |
| $\ce{Cd^2+(aq) + 2e^- -> Cd(s)}$ | −0.4030 |
| $\ce{Fe^2+(aq) + 2e^- -> Fe(s)}$ | −0.447 |
| $\ce{Cr^3+(aq) + 3e^- -> Cr(s)}$ | −0.744 |
| $\ce{Zn^2+(aq) + 2e^- -> Zn(s)}$ | −0.7618 |
| $\ce{Mn^2+(aq) + 2e^- -> Mn(s)}$ | −1.185 |
| $\ce{Zn(OH)2(s) + 2e^- -> Zn(s) + 2OH^-(aq)}$ | −1.245 |
| $\ce{Al^3+(aq) + 3e^- -> Al(s)}$ | −1.662 |
| $\ce{Mg^2+(aq) + 2e^- -> Mg(s)}$ | −2.372 |
| $\ce{Na^+(aq) + e^- -> Na(s)}$ | −2.71 |
| $\ce{Ca^2+(aq) + 2e^- -> Ca(s)}$ | −2.868 |
| $\ce{Ba^2+(aq) + 2e^- -> Ba(s)}$ | −2.912 |
| $\ce{K^+(aq) + e^- -> K(s)}$ | −2.931 |
| $\ce{Li^+(aq) + e^- -> Li(s)}$ | −3.04 |

*Source note:* the source prints the row for Zn²⁺ between the rows for Zn(OH)₂ and Al³⁺, out of numerical order. The body predicts spontaneity from the relative positions of the table’s entries, so here the row stands in its numerical place, between the rows for Cr³⁺ and Mn²⁺. The values for the reduction of MnO₄⁻ to MnO₂ in basic solution and for the reduction of PbSO₄ to Pb differ from the source’s; each is the value [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/) of this book prints. The value for the reduction of Cu²⁺ to Cu is the +0.337 V of the text and figure above and of Appendix L, rounded to two decimal places.

**Example.** *Calculating Standard Cell Potentials.* What is the standard potential of the galvanic cell shown in the figure of the galvanic cell based on copper and silver(I) ions in [Section 17.2 Galvanic Cells](/physical-sciences/chemistry/17-electrochemistry/02-galvanic-cells/)?

**Solution.** The cell in the figure of the galvanic cell based on copper and silver(I) ions in [Section 17.2 Galvanic Cells](/physical-sciences/chemistry/17-electrochemistry/02-galvanic-cells/) is galvanic, the spontaneous cell reaction involving oxidation of its copper anode and reduction of silver(I) ions at its silver cathode:

$$\begin{aligned} &\text{cell reaction:} \\ &\qquad \ce{Cu(s) + 2Ag+(aq) -> Cu^2+(aq) + 2Ag(s)} \\ &\text{anode half-reaction:} \\ &\qquad \ce{Cu(s) -> Cu^2+(aq) + 2e-} \\ &\text{cathode half-reaction:} \\ &\qquad \ce{2Ag+(aq) + 2e- -> 2Ag(s)} \end{aligned}$$

The standard cell potential is computed as

$$\begin{aligned} E^\circ_\text{cell} &= E^\circ_\text{cathode} - E^\circ_\text{anode} \\ &= E^\circ_\text{Ag} - E^\circ_\text{Cu} \\ &= 0.7996\ \text{V} - 0.34\ \text{V} \\ &= +0.46\ \text{V} \end{aligned}$$

{{< fillin
  question="What is the standard cell potential expected if the silver cathode half-cell in the figure of the galvanic cell based on copper and silver(I) ions in [Section 17.2 Galvanic Cells](/physical-sciences/chemistry/17-electrochemistry/02-galvanic-cells/) is replaced with a lead half-cell: $\ce{Pb^2+(aq) + 2e- -> Pb(s)}$? (That cell has a copper anode in 1 *M* copper(II) nitrate and a silver cathode in 1 *M* silver nitrate. Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts."
  answer="-0.47"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$-0.47\ \text{V}$"
  hint="Use the equation for the standard cell potential, with each half-cell in the role the question gives it."
>}}

## Interpreting Electrode and Cell Potentials

Thinking carefully about the definitions of cell and electrode potentials and the observations of spontaneous redox change presented thus far, a significant relation is noted. The opening paragraph of this section described the spontaneous oxidation of copper by aqueous silver(I) ions, but no observed reaction with aqueous lead(II) ions. Results of the calculations in the example above have just shown *the spontaneous process is described by a positive cell potential* while *the nonspontaneous process exhibits a negative cell potential*. And so, with regard to the relative effectiveness (“strength”) with which aqueous Ag⁺ and Pb²⁺ ions oxidize Cu under standard conditions, *the stronger oxidant is the one exhibiting the greater standard electrode potential, $E^\circ$*. Since by convention electrode potentials are for reduction processes, an increased value of $E^\circ$ corresponds to an increased driving force behind the reduction of the species (hence increased effectiveness of its action as an *oxidizing agent* on some other species). Negative values for electrode potentials are simply a consequence of assigning a value of 0 V to the SHE, indicating the reactant of the half-reaction is a weaker oxidant than aqueous hydrogen ions.

Applying this logic to the numerically ordered listing of standard electrode potentials in the table above shows this listing to be likewise in order of the oxidizing strength of the half-reaction’s reactant species, decreasing from strongest oxidant (most positive $E^\circ$) to weakest oxidant (most negative $E^\circ$). Predictions regarding the spontaneity of redox reactions under standard state conditions can then be easily made by simply comparing the relative positions of their table entries. By definition, $E^\circ_\text{cell}$ is positive when $E^\circ_\text{cathode} > E^\circ_\text{anode}$, and so any redox reaction in which the oxidant’s entry is above the reductant’s entry is predicted to be spontaneous.

Reconsideration of the two redox reactions in the example above provides support for this fact. The entry for the silver(I)/silver(0) half-reaction is above that for the copper(II)/copper(0) half-reaction, and so the oxidation of Cu by Ag⁺ is predicted to be spontaneous ($E^\circ_\text{cathode} > E^\circ_\text{anode}$ and so $E^\circ_\text{cell}$ > 0). Conversely, the entry for the lead(II)/lead(0) half-cell is beneath that for copper(II)/copper(0), and the oxidation of Cu by Pb²⁺ is nonspontaneous ($E^\circ_\text{cathode} < E^\circ_\text{anode}$ and so $E^\circ_\text{cell}$ < 0).

Recalling the chapter on thermodynamics ([Section 16.1 Spontaneity](/physical-sciences/chemistry/16-thermodynamics/01-spontaneity/)), the spontaneities of the forward and reverse reactions of a reversible process show a reciprocal relationship: if a process is spontaneous in one direction, it is non-spontaneous in the opposite direction. As an indicator of spontaneity for redox reactions, the potential of a cell reaction shows a consequential relationship in its arithmetic sign. The spontaneous oxidation of copper by lead(II) ions is *not* observed,

$$\begin{aligned} &\ce{Cu(s) + Pb^2+(aq) -> Cu^2+(aq) + Pb(s)} \\ &E^\circ_\text{forward} = -0.47\ \text{V (negative, non-spontaneous)} \end{aligned}$$

and so the reverse reaction, the oxidation of lead by copper(II) ions, is predicted to occur spontaneously:

$$\begin{aligned} &\ce{Pb(s) + Cu^2+(aq) -> Pb^2+(aq) + Cu(s)} \\ &E^\circ_\text{reverse} = +0.47\ \text{V (positive, spontaneous)} \end{aligned}$$

*Source note:* the source labels both of these potentials “forward”. The second is labeled “reverse” here, since its reaction is the reverse of the first.

Note that reversing the direction of a redox reaction effectively interchanges the identities of the cathode and anode half-reactions, and so the cell potential is calculated from electrode potentials in the reverse subtraction order than that for the forward reaction. In practice, a voltmeter would report a potential of −0.47 V with its red and black inputs connected to the Pb and Cu electrodes, respectively. If the inputs were swapped, the reported voltage would be +0.47 V.

**Example.** *Predicting Redox Spontaneity.* Are aqueous iron(II) ions predicted to spontaneously oxidize elemental chromium under standard state conditions? Assume the half-reactions to be those available in the table above.

**Solution.** Referring to the tabulated half-reactions, the redox reaction in question can be represented by the equation below:

$$\ce{2Cr(s) + 3Fe^2+(aq) -> 2Cr^3+(aq) + 3Fe(s)}$$

The entry for the putative oxidant, Fe²⁺, appears *above* the entry for the reductant, Cr, and so a spontaneous reaction is predicted per the quick approach described above. Supporting this prediction by calculating the standard cell potential for this reaction gives

$$\begin{aligned} E^\circ_\text{cell} &= E^\circ_\text{cathode} - E^\circ_\text{anode} \\ &= E^\circ_\text{Fe(II)} - E^\circ_\text{Cr} \\ &= -0.447\ \text{V} - (-0.744\ \text{V}) = +0.297\ \text{V} \end{aligned}$$

The positive value for the standard cell potential indicates the process is spontaneous under standard state conditions.

*Source note:* the source prints this example’s equation unbalanced, with no coefficients; here it is written balanced. The standard cell potential is unchanged.

{{< fillin
  question="Use the data in the table of selected standard reduction potentials above to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine. Enter the standard cell potential of the oxidation of bromide ion by molecular iodine in volts."
  answer="-0.5518"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-0.5518\ \text{V}$"
  hint="Write each reaction from the two half-reactions, the oxidant’s as the cathode."
>}}

{{< multiplechoice
  question="Use the data in the table of selected standard reduction potentials above to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine. Is the oxidation of bromide ion by molecular iodine spontaneous or nonspontaneous under standard state conditions?"
  answer="nonspontaneous"
  hint="Write each reaction from the two half-reactions, the oxidant’s as the cathode."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Use the data in the table of selected standard reduction potentials above to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine. Enter the standard cell potential of the oxidation of iodide ion by molecular bromine in volts."
  answer="0.5518"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+0.5518\ \text{V}$"
  hint="Write each reaction from the two half-reactions, the oxidant’s as the cathode."
>}}

{{< multiplechoice
  question="Use the data in the table of selected standard reduction potentials above to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine. Is the oxidation of iodide ion by molecular bromine spontaneous or nonspontaneous under standard state conditions?"
  answer="spontaneous"
  hint="Write each reaction from the two half-reactions, the oxidant’s as the cathode."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< selfcheck question="Use the data in the table of selected standard reduction potentials above to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine." hint="Write each reaction from the two half-reactions, the oxidant’s as the cathode." >}}
$\ce{I2(s) + 2Br-(aq) -> 2I-(aq) + Br2(aq)}$, $E^\circ_\text{cell}$ = −0.5518 V (nonspontaneous); $\ce{Br2(aq) + 2I-(aq) -> 2Br-(aq) + I2(s)}$, $E^\circ_\text{cell}$ = +0.5518 V (spontaneous).
===CHECKS===
I₂(s) + 2Br⁻(aq) ⟶ 2I⁻(aq) + Br₂(aq)
Br₂(aq) + 2I⁻(aq) ⟶ 2Br⁻(aq) + I₂(s)
{{< /selfcheck >}}

*Source note:* the model answer writes bromine as Br₂(*aq*) in both equations, as the table’s half-reaction does; the source prints Br₂(*l*) in the first and Br₂(*s*) in the second.

## Summary

- The property of potential, $E$, is the energy per unit of charge associated with the separation/transfer of charge. In electrochemistry, the potentials of cells and half-cells are thermodynamic quantities that reflect the driving force or the spontaneity of their redox processes. The cell potential of an electrochemical cell is the difference in potential between its cathode and anode. To permit easy sharing of half-cell potential data, the standard hydrogen electrode (SHE) is assigned a potential of exactly 0 V and used to define a single electrode potential for any given half-cell. The electrode potential of a half-cell, $E_\text{X}$, is the cell potential of said half-cell acting as a cathode when connected to an SHE acting as an anode. When the half-cell is operating under standard state conditions, its potential is the standard electrode potential, $E^\circ_\text{X}$. Standard electrode potentials reflect the relative oxidizing strength of the half-reaction’s reactant, with stronger oxidants exhibiting larger (more positive) $E^\circ_\text{X}$ values. Tabulations of standard electrode potentials may be used to compute standard cell potentials, $E^\circ_\text{cell}$, for many redox reactions. The arithmetic sign of a cell potential indicates the spontaneity of the cell reaction, with positive values for spontaneous reactions and negative values for nonspontaneous reactions (spontaneous in the reverse direction).

*Source note:* the source’s first sentence calls potential an energy. It is an energy per unit of charge, as the volt, one joule per coulomb, shows.

## Key equations

- $E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}$

## Key terms

- **cell potential ($E_\text{cell}$)** — difference in potential of the cathode and anode half-cells.
- **electrode potential ($E_\text{X}$)** — the potential of a cell in which the half-cell of interest acts as a cathode when connected to the standard hydrogen electrode.
- **standard cell potential ($E^\circ_\text{cell}$)** — the cell potential when all reactants and products are in their standard states (1 bar or 1 atm for gases; 1 *M* for solutes), usually at 298.15 K.
- **standard hydrogen electrode (SHE)** — half-cell based on hydrogen ion production, assigned a potential of exactly 0 V under standard state conditions, used as the universal reference for measuring electrode potential.
- **standard electrode potential ($E^\circ_\text{X}$)** — electrode potential measured under standard conditions (1 bar or 1 atm for gases; 1 *M* for solutes) usually at 298.15 K.

## Practice

### Describe and relate the definitions of electrode and cell potentials

{{< textin
  question="What term names a half-cell based on hydrogen ion production, assigned a potential of exactly 0 V under standard state conditions, used as the universal reference for measuring electrode potential?"
  answer="standard hydrogen electrode"
  accept="SHE"
  hint="Reread the paragraph that introduces the universal reference half-cell."
>}}

{{< textin
  question="Complete the sentence from the opening paragraphs of the section: “It is only the ________ in potential between two half-cells that may be measured, and these measured potentials are called cell potentials.”"
  answer="difference"
  accept="difference in potential"
  hint="Reread the second paragraph of the section, on why the potential of a single half-cell cannot be measured."
>}}

### Interpret electrode potentials in terms of relative oxidant and reductant strengths

{{< multiplechoice
  question="Which of the two ions the section compares, Ag⁺(*aq*) or Pb²⁺(*aq*), is the stronger oxidant toward copper under standard conditions?"
  answer="Ag⁺(*aq*)"
  hint="Compare the two ions’ half-reactions in the table of selected standard reduction potentials above."
>}}
Ag⁺(*aq*)
Pb²⁺(*aq*)
{{< /multiplechoice >}}

{{< textin
  question="Complete the sentence from the subsection Interpreting Electrode and Cell Potentials: “Negative values for electrode potentials are simply a consequence of assigning a value of 0 V to the SHE, indicating the reactant of the half-reaction is a ________ oxidant than aqueous hydrogen ions.”"
  answer="weaker"
  hint="Reread the first paragraph of the Interpreting Electrode and Cell Potentials subsection, on what the size of a standard electrode potential shows."
>}}

### Calculate cell potentials and predict redox spontaneity using standard electrode potentials

{{< fillin
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{Mg(s) + Ni^2+(aq) -> Mg^2+(aq) + Ni(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts."
  answer="2.115"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+2.115\ \text{V}$"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}

{{< multiplechoice
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{Mg(s) + Ni^2+(aq) -> Mg^2+(aq) + Ni(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Is the reaction spontaneous or nonspontaneous under standard state conditions?"
  answer="spontaneous"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{2Ag+(aq) + Cu(s) -> Cu^2+(aq) + 2Ag(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts."
  answer="0.46"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$+0.46\ \text{V}$"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}

*Source note:* the answer graded for this exercise is worked with this page’s table value of $E^\circ$ for the copper half-reaction; the source’s answer was worked with another value.

{{< multiplechoice
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{2Ag+(aq) + Cu(s) -> Cu^2+(aq) + 2Ag(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Is the reaction spontaneous or nonspontaneous under standard state conditions?"
  answer="spontaneous"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{Mn(s) + Sn(NO3)2(aq) ->}$ $\ce{Mn(NO3)2(aq) + Sn(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts."
  answer="1.048"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$+1.048\ \text{V}$"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}

{{< multiplechoice
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{Mn(s) + Sn(NO3)2(aq) ->}$ $\ce{Mn(NO3)2(aq) + Sn(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Is the reaction spontaneous or nonspontaneous under standard state conditions?"
  answer="spontaneous"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{3Fe(NO3)2(aq) + Au(NO3)3(aq) ->}$ $\ce{3Fe(NO3)3(aq) + Au(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts."
  answer="0.727"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+0.727\ \text{V}$"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}

{{< multiplechoice
  question="Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\ce{3Fe(NO3)2(aq) + Au(NO3)3(aq) ->}$ $\ce{3Fe(NO3)3(aq) + Au(s)}$. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Is the reaction spontaneous or nonspontaneous under standard state conditions?"
  answer="spontaneous"
  hint="Find which species is oxidized and which is reduced (an ion unchanged on both sides is a spectator), then use the equation for the standard cell potential."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< textin
  question="Write the balanced cell reaction for the following cell schematic, calculate the standard cell potential, and note whether the reaction is spontaneous under standard state conditions: Cu(*s*) | Cu²⁺(*aq*) ‖ Au³⁺(*aq*) | Au(*s*). (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the balanced cell reaction."
  answer="3Cu(s) + 2Au³⁺(aq) ⟶ 3Cu²⁺(aq) + 2Au(s)"
  answerForm="equation"
  hint="Read the oxidation at the anode and the reduction at the cathode from the schematic, following the guidelines for cell notation in Section 17.2 Galvanic Cells; make the electrons lost equal the electrons gained for the reaction, and use the equation for the standard cell potential for the potential."
>}}

{{< fillin
  question="Write the balanced cell reaction for the following cell schematic, calculate the standard cell potential, and note whether the reaction is spontaneous under standard state conditions: Cu(*s*) | Cu²⁺(*aq*) ‖ Au³⁺(*aq*) | Au(*s*). (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts."
  answer="1.16"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$+1.16\ \text{V}$"
  hint="Read the oxidation at the anode and the reduction at the cathode from the schematic, following the guidelines for cell notation in Section 17.2 Galvanic Cells; make the electrons lost equal the electrons gained for the reaction, and use the equation for the standard cell potential for the potential."
>}}

{{< multiplechoice
  question="Write the balanced cell reaction for the following cell schematic, calculate the standard cell potential, and note whether the reaction is spontaneous under standard state conditions: Cu(*s*) | Cu²⁺(*aq*) ‖ Au³⁺(*aq*) | Au(*s*). (Standard reduction potentials are in the table of selected standard reduction potentials above.) Is the reaction spontaneous or nonspontaneous under standard state conditions?"
  answer="spontaneous"
  hint="Read the oxidation at the anode and the reduction at the cathode from the schematic, following the guidelines for cell notation in Section 17.2 Galvanic Cells; make the electrons lost equal the electrons gained for the reaction, and use the equation for the standard cell potential for the potential."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

{{< textin
  question="Determine the cell reaction and standard cell potential at 25 °C for a cell made from an anode half-cell containing a cadmium electrode in 1 *M* cadmium nitrate and a cathode half-cell consisting of an aluminum electrode in 1 *M* aluminum nitrate solution. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the cell reaction, omitting spectator ions."
  answer="3Cd(s) + 2Al³⁺(aq) ⟶ 3Cd²⁺(aq) + 2Al(s)"
  answerForm="equation"
  hint="Write the oxidation at the anode and the reduction at the cathode as the stem assigns them, make the electrons lost equal the electrons gained, and use the equation for the standard cell potential for the potential."
>}}

{{< fillin
  question="Determine the cell reaction and standard cell potential at 25 °C for a cell made from an anode half-cell containing a cadmium electrode in 1 *M* cadmium nitrate and a cathode half-cell consisting of an aluminum electrode in 1 *M* aluminum nitrate solution. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts."
  answer="-1.259"
  answerForm="sig-figs:4 last-digit:1"
  answerDisplay="$-1.259\ \text{V}$"
  hint="Write the oxidation at the anode and the reduction at the cathode as the stem assigns them, make the electrons lost equal the electrons gained, and use the equation for the standard cell potential for the potential."
>}}

{{< multiplechoice
  question="Determine the cell reaction and standard cell potential at 25 °C for a cell made from an anode half-cell containing a cadmium electrode in 1 *M* cadmium nitrate and a cathode half-cell consisting of an aluminum electrode in 1 *M* aluminum nitrate solution. (Standard reduction potentials are in the table of selected standard reduction potentials above.) Is the reaction spontaneous or nonspontaneous at standard conditions?"
  answer="nonspontaneous"
  hint="Write the oxidation at the anode and the reduction at the cathode as the stem assigns them, make the electrons lost equal the electrons gained, and use the equation for the standard cell potential for the potential."
>}}
spontaneous
nonspontaneous
{{< /multiplechoice >}}

---

<small>This section is adapted from [Chemistry 2e, Section 17.3: Electrode and Cell Potentials](https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the two figures re-encoded as WebP and marked as diagrams, every alt text written from the image (among other things, the source alt of the copper cell calls the solution of the hydrogen half-cell colorless, where the drawing tints it very pale blue), with an extended description added to each; references to numbered figures, the table, and the first example replaced by describing phrases (“the figure below”, “the table below”, “the table above”, “the example above”, “the table of selected standard reduction potentials above”, “the figure of the galvanic cell based on copper and silver(I) ions in Section 17.2 Galvanic Cells”); each reference to another section of this book linked to that section’s page, the plain-text “section 17.2” written as a link to Section 17.2 Galvanic Cells, and the reference to the chapter on thermodynamics followed by the section meant, Section 16.1 Spontaneity, linked, and “The previous section” written “The opening paragraph of this section”, where the copper wire meets silver(I) and lead(II) ions; the reference to Appendix L linked to its page in this book; the source’s equations typeset as KaTeX math, descriptive subscripts set upright where the source italicizes the letters of “forward”, the first example’s three-line block of reactions set with each label on its own row above its equation, and the two lines on the oxidation of copper by lead(II) ions and of lead by copper(II) ions each broken after the reaction, to fit the column; the table of selected standard reduction potentials transcribed as a Markdown table with its title as a bold line above it, the values of the rows for the reduction of permanganate to manganese dioxide in basic solution and for the reduction of lead(II) sulfate to lead printed as Appendix L of this book prints them, with a Source note, the plus sign of the magnesium ion’s charge restored where the source prints “Mg²(aq)”, and the row for the zinc ion moved to its numerical place, with a Source note under the table, which also says that the table’s value for the copper(II) ion is rounded; “the definition of cell potential” corrected to “the definition of electrode potential” in two paragraphs, with a Source note; the potential of the oxidation of lead by copper(II) ions labeled “reverse” where the source labels it “forward”, with a Source note; “energy” corrected to “energy per unit of charge” in the Summary, with a Source note; four small words supplied or corrected (“the half-reaction below”, “requires that the half-cells function”, “is computed as”, and the article before the reference electrode’s abbreviation in the Summary); a negative number after a minus sign put in parentheses; the Key-terms entries for the cell potential and the electrode potential, which the source prints in the glossaries of Sections 17.2 and 17.1, printed here, where the terms are taught; “predication” in the second example corrected to “prediction”, and its equation, which the source prints unbalanced, written balanced, with “the equations below” read as “the equation below” and a Source note; a missing word restored in the Summary’s sentence that defines the cell potential; “or gases” in the first Key-terms entry corrected to “for gases”, as the third entry prints it; the key equation listed as inline math; the two worked examples set as prose, each followed by its Check Your Learning as interactive items keyed with the printed answers, with a closing sentence added after each fill-in and multiple-choice stem: for the first, a fill-in whose reference to the copper–silver cell figure is written as a describing phrase linked to Section 17.2, with a parenthesis added after the question restating that cell’s anode and cathode and naming the table of selected standard reduction potentials; for the second, a fill-in for the potential and a multiple-choice item for the verdict for each of its two reactions, each closing naming the reaction it asks about, then a self-check with the source’s answer as the model answer, its two rows joined in one line, a closing period added, and bromine written as the table’s half-reaction writes it in both equations, with a Source note after it; the first example’s solution and the Interpreting Electrode and Cell Potentials subsection print the keys of the Practice fill-in and multiple-choice item for the reaction of silver(I) ions with copper, and the two displayed reactions of copper and lead in the Interpreting Electrode and Cell Potentials subsection print the key of the first example’s Check Your Learning fill-in, which remain as the source asks them; the 3 end-of-section exercises the source keys adapted into the interactive Practice block as 14 items (6 fill-ins, 6 multiple-choice items, and 2 equation text-recall items): for the four reactions of the first exercise, its lead-in restated in the singular for one reaction, a fill-in for the standard cell potential and a multiple-choice item for the verdict, the options the two words the source’s keys use, with the parenthesis “(Standard reduction potentials are in the table of selected standard reduction potentials above.)” and a closing sentence added after each stem, and the source’s key for the reaction of silver(I) ions with copper corrected to the value this page’s table gives, with a Source note; for the cell-schematic exercise and the cadmium–aluminum exercise, an equation text-recall item, a fill-in, and a multiple-choice item under the same stem, with the same parenthesis and a closing sentence added, the cadmium–aluminum equation item’s closing asking for the reaction “omitting spectator ions”, since its stem names whole nitrate salts and the printed answer shows only the ions, the schematic exercise’s “for the cell schematic below, … conditions.” written “for the following cell schematic, … conditions:” with the schematic set after it, in text with | and ‖ and its state symbols in italics, the cadmium–aluminum stem’s question “Is the reaction spontaneous at standard conditions?” left out of its equation text-recall item and its fill-in, each of which stops at the part’s first question, and out of its multiple-choice item, which asks it once, as the closing question “Is the reaction spontaneous or nonspontaneous at standard conditions?”; four items added, since the source keys no exercise for the first two objectives: under the first, a glossary-recall text-recall item on the Key-terms entry for the reference half-cell and a cloze text-recall item on the second body paragraph’s sentence about what may be measured between two half-cells; under the second, a multiple-choice item asking which of the two ions the opening paragraph compares is the stronger oxidant toward copper, and a cloze text-recall item on the sentence of the Interpreting Electrode and Cell Potentials subsection about negative electrode potentials; the stray space in the first Check Your Learning’s printed answer, “−0. 47 V”, closed; and the 3 exercises the source prints no answer for are omitted.</small>
