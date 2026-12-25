---
title: Sequences
description: >-
  The general term of a sequence, limits of sequences, and convergence and divergence — adapted from OpenStax Calculus Volume 2, Section 5.1.
source_section: "5.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the formula for the general term of a sequence.
- Calculate the limit of a sequence if it exists.
- Determine the convergence or divergence of a given sequence.
{{< /callout >}}

In this section, we introduce sequences and define what it means for a sequence to converge or diverge. We show how to find limits of sequences that converge, often by using the properties of limits for functions discussed earlier. We close this section with the Monotone Convergence Theorem, a tool we can use to prove that certain types of sequences converge.

## Terminology of Sequences

To work with this new topic, we need some new terms and definitions. First, an infinite sequence is an ordered list of numbers of the form

$$a_1,a_2,a_3,\ldots,a_n,\ldots.$$

Each of the numbers in the sequence is called a term. The symbol $n$ is called the index variable for the sequence. We use the notation

$$\{a_n\}_{n=1}^{\infty},\ \text{or simply}\ \{a_n\},$$

to denote this sequence. A similar notation is used for sets, but a sequence is an ordered list, whereas a set is not ordered. Because a particular number $a_n$ exists for each positive integer $n,$ we can also define a sequence as a function whose domain is the set of positive integers.

Let’s consider the infinite, ordered list

$$2,4,8,16,32,\ldots.$$

This is a sequence in which the first, second, and third terms are given by $a_1=2,$ $a_2=4,$ and $a_3=8.$ You can probably see that the terms in this sequence have the following pattern:

$$a_1=2^1,\ a_2=2^2,\ a_3=2^3,\ a_4=2^4,\ \text{and}\ a_5=2^5.$$

Assuming this pattern continues, we can write the $n\text{th}$ term in the sequence by the explicit formula $a_n=2^n.$ Using this notation, we can write this sequence as

$$\{2^n\}_{n=1}^{\infty}\ \text{or}\ \{2^n\}.$$

Alternatively, we can describe this sequence in a different way. Since each term is twice the previous term, this sequence can be defined recursively by expressing the $n\text{th}$ term $a_n$ in terms of the previous term $a_{n-1}.$ In particular, we can define this sequence as the sequence $\{a_n\}$ where $a_1=2$ and for all $n\ge2,$ each term $a_n$ is defined by the **recurrence relation** $a_n=2a_{n-1}.$

{{< callout type="info" >}}
**Definition.** An **infinite sequence** $\{a_n\}$ is an ordered list of numbers of the form

$$a_1,a_2,\ldots,a_n,\ldots.$$

The subscript $n$ is called the **index variable** of the sequence. Each number $a_n$ is a **term** of the sequence. Sometimes sequences are defined by **explicit formulas**, in which case $a_n=f(n)$ for some function $f(n)$ defined over the positive integers. In other cases, sequences are defined by using a **recurrence relation**. In a recurrence relation, one term (or more) of the sequence is given explicitly, and subsequent terms are defined in terms of earlier terms in the sequence.
{{< /callout >}}

Note that the index does not have to start at $n=1$ but could start with other integers. For example, a sequence given by the explicit formula $a_n=f(n)$ could start at $n=0,$ in which case the sequence would be

$$a_0,a_1,a_2,\ldots.$$

Similarly, for a sequence defined by a recurrence relation, the term $a_0$ may be given explicitly, and the terms $a_n$ for $n\ge1$ may be defined in terms of $a_{n-1}.$ Since a sequence $\{a_n\}$ has exactly one value for each positive integer $n,$ it can be described as a function whose domain is the set of positive integers. As a result, it makes sense to discuss the graph of a sequence. The graph of a sequence $\{a_n\}$ consists of all points $(n,a_n)$ for all positive integers $n.$ The following figure shows the graph of $\{2^n\}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph in the first quadrant with the horizontal axis labeled n, from 0 to 8, and the vertical axis labeled a sub n, from 0 to 18. Four points are plotted: (1, 2), (2, 4), (3, 8), and (4, 16).","xMin":0,"xMax":8,"yMin":0,"yMax":18,"xUnit":38,"yUnit":19,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"xLabel":"n","yLabel":"a_{n}","points":[{"at":[1,2],"label":"(1, 2)"},{"at":[2,4],"label":"(2, 4)"},{"at":[3,8],"label":"(3, 8)"},{"at":[4,16],"label":"(4, 16)"}]}
{{< /apfigure >}}

*The plotted points are a graph of the sequence $\{2^n\}.$*

Two types of sequences occur often and are given special names: arithmetic sequences and geometric sequences. In an **arithmetic sequence**, the *difference* between every pair of consecutive terms is the same. For example, consider the sequence

$$3,7,11,15,19,\ldots.$$

You can see that the difference between every consecutive pair of terms is $4.$ Assuming that this pattern continues, this sequence is an arithmetic sequence. It can be described by using the recurrence relation

$$
\begin{cases}a_1=3\\a_n=a_{n-1}+4\ \text{for}\ n\ge2.\end{cases}
$$

Note that

$$
\begin{aligned}a_2&=3+4\\[4pt]a_3&=3+4+4=3+2\cdot4\\[4pt]a_4&=3+4+4+4=3+3\cdot4.\end{aligned}
$$

Thus the sequence can also be described using the explicit formula

$$
\begin{aligned}a_n&=3+4(n-1)\\[4pt]&=4n-1.\end{aligned}
$$

In general, an arithmetic sequence is any sequence of the form $a_n=cn+b.$

In a **geometric sequence**, the *ratio* of every pair of consecutive terms is the same. For example, consider the sequence

$$2,-\tfrac{2}{3},\tfrac{2}{9},-\tfrac{2}{27},\tfrac{2}{81},\ldots.$$

We see that the ratio of any term to the preceding term is $-\tfrac{1}{3}.$ Assuming this pattern continues, this sequence is a geometric sequence. It can be defined recursively as

$$
\begin{aligned}a_1&=2\\[4pt]a_n&=-\tfrac{1}{3}\cdot a_{n-1}\ \text{for}\ n\ge2.\end{aligned}
$$

Alternatively, since

$$
\begin{aligned}a_2&=-\tfrac{1}{3}\cdot2\\[4pt]a_3&=\left(-\tfrac{1}{3}\right)\left(-\tfrac{1}{3}\right)(2)=\left(-\tfrac{1}{3}\right)^2\cdot2\\[4pt]a_4&=\left(-\tfrac{1}{3}\right)\left(-\tfrac{1}{3}\right)\left(-\tfrac{1}{3}\right)(2)=\left(-\tfrac{1}{3}\right)^3\cdot2,\end{aligned}
$$

we see that the sequence can be described by using the explicit formula

$$a_n=2\left(-\tfrac{1}{3}\right)^{n-1}.$$

The sequence $\{2^n\}$ that we discussed earlier is a geometric sequence, where the ratio of any term to the previous term is $2.$ In general, a geometric sequence is any sequence of the form $a_n=cr^n.$

### Example: Finding Explicit Formulas

For each of the following sequences, find an explicit formula for the $n\text{th}$ term of the sequence.

a. $-\tfrac{1}{2},\tfrac{2}{3},-\tfrac{3}{4},\tfrac{4}{5},-\tfrac{5}{6},\ldots$

b. $\tfrac{3}{4},\tfrac{9}{7},\tfrac{27}{10},\tfrac{81}{13},\tfrac{243}{16},\ldots$

**Solution**

a. First, note that the sequence is alternating from negative to positive. The odd terms in the sequence are negative, and the even terms are positive. Therefore, the $n\text{th}$ term includes a factor of $(-1)^n.$ Next, consider the sequence of numerators $\{1,2,3,\ldots\}$ and the sequence of denominators $\{2,3,4,\ldots\}.$ We can see that both of these sequences are arithmetic sequences. The $n\text{th}$ term in the sequence of numerators is $n,$ and the $n\text{th}$ term in the sequence of denominators is $n+1.$ Therefore, the sequence can be described by the explicit formula

$$a_n=\tfrac{(-1)^nn}{n+1}.$$

b. The sequence of numerators $3,9,27,81,243,\ldots$ is a geometric sequence. The numerator of the $n\text{th}$ term is $3^n.$ The sequence of denominators $4,7,10,13,16,\ldots$ is an arithmetic sequence. The denominator of the $n\text{th}$ term is $4+3(n-1)=3n+1.$ Therefore, we can describe the sequence by the explicit formula $a_n=\tfrac{3^n}{3n+1}.$

{{< fillin
  question="Find an explicit formula for the $n\text{th}$ term of the sequence $\left\{\tfrac{1}{5},-\tfrac{1}{7},\tfrac{1}{9},-\tfrac{1}{11},\ldots\right\}.$ Enter the formula as an expression in $n.$"
  answer="\frac{(-1)^{n+1}}{3+2n}"
  answerDisplay="$a_n=\tfrac{(-1)^{n+1}}{3+2n}$"
  hint="The denominators form an arithmetic sequence."
>}}

### Example: Defined by Recurrence Relations

For each of the following recursively defined sequences, find an explicit formula for the sequence.

a. $a_1=2,$ $a_n=-3a_{n-1}$ for $n\ge2$

b. $a_1=\tfrac{1}{2},$ $a_n=a_{n-1}+\left(\tfrac{1}{2}\right)^n$ for $n\ge2$

**Solution**

a. Writing out the first few terms, we have

$$
\begin{aligned}a_1&=2\\[4pt]a_2&=-3a_1=-3(2)\\[4pt]a_3&=-3a_2=(-3)^22\\[4pt]a_4&=-3a_3=(-3)^32.\end{aligned}
$$

In general,

$$a_n=2(-3)^{n-1}.$$

b. Write out the first few terms:

$$
\begin{aligned}a_1&=\tfrac{1}{2}\\[4pt]a_2&=a_1+\left(\tfrac{1}{2}\right)^2=\tfrac{1}{2}+\tfrac{1}{4}=\tfrac{3}{4}\\[4pt]a_3&=a_2+\left(\tfrac{1}{2}\right)^3=\tfrac{3}{4}+\tfrac{1}{8}=\tfrac{7}{8}\\[4pt]a_4&=a_3+\left(\tfrac{1}{2}\right)^4=\tfrac{7}{8}+\tfrac{1}{16}=\tfrac{15}{16}.\end{aligned}
$$

From this pattern, we derive the explicit formula

$$a_n=\tfrac{2^n-1}{2^n}=1-\tfrac{1}{2^n}.$$

{{< fillin
  question="Find an explicit formula for the sequence defined recursively such that $a_1=-4$ and $a_n=a_{n-1}+6.$ Enter the formula as an expression in $n.$"
  answer="6n-10"
  answerDisplay="$a_n=6n-10$"
  hint="This is an arithmetic sequence."
>}}

## Limit of a Sequence

A fundamental question that arises regarding infinite sequences is the behavior of the terms as $n$ gets larger. Since a sequence is a function defined on the positive integers, it makes sense to discuss the limit of the terms as $n\to\infty.$ For example, consider the following four sequences and their different behaviors as $n\to\infty$ (see the four graphs below):

a. $\{1+3n\}=\{4,7,10,13,\ldots\}.$ The terms $1+3n$ become arbitrarily large as $n\to\infty.$ In this case, we say that $1+3n\to\infty$ as $n\to\infty.$

b. $\left\{1-\left(\tfrac{1}{2}\right)^n\right\}=\left\{\tfrac{1}{2},\tfrac{3}{4},\tfrac{7}{8},\tfrac{15}{16},\ldots\right\}.$ The terms $1-\left(\tfrac{1}{2}\right)^n\to1$ as $n\to\infty.$

c. $\{(-1)^n\}=\{-1,1,-1,1,\ldots\}.$ The terms alternate but do not approach one single value as $n\to\infty.$

d. $\left\{\tfrac{(-1)^n}{n}\right\}=\left\{-1,\tfrac{1}{2},-\tfrac{1}{3},\tfrac{1}{4},\ldots\right\}.$ The terms alternate for this sequence as well, but $\tfrac{(-1)^n}{n}\to0$ as $n\to\infty.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (a), with the horizontal axis labeled n and the vertical axis labeled a sub n. Five points rise in a straight line: (1, 4), (2, 7), (3, 10), (4, 13), and (5, 16).","caption":"(a)","xMin":0,"xMax":8,"yMin":0,"yMax":16,"xUnit":38,"yUnit":19,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"xLabel":"n","yLabel":"a_{n}","points":[{"at":[1,4],"label":"(1, 4)"},{"at":[2,7],"label":"(2, 7)"},{"at":[3,10],"label":"(3, 10)"},{"at":[4,13],"label":"(4, 13)"},{"at":[5,16],"label":"(5, 16)"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (b), with the horizontal axis labeled n and the vertical axis labeled a sub n. Four points rise by smaller and smaller steps toward the height 1: (1, 1/2), (2, 3/4), (3, 7/8), and (4, 15/16).","caption":"(b)","xMin":0,"xMax":4,"yMin":0,"yMax":2,"xUnit":76,"yUnit":152,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xLabel":"n","yLabel":"a_{n}","points":[{"at":[1,0.5],"label":"(1, 1/2)","labelSide":"nw"},{"at":[2,0.75],"label":"(2, 3/4)","labelSide":"nw"},{"at":[3,0.875],"label":"(3, 7/8)","labelSide":"nw"},{"at":[4,0.9375],"label":"(4, 15/16)","labelSide":"nw"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (c), with the horizontal axis labeled n and the vertical axis labeled a sub n. Five points alternate between the heights −1 and 1: (1, −1), (2, 1), (3, −1), (4, 1), and (5, −1).","caption":"(c)","xMin":-1,"xMax":6,"yMin":-1,"yMax":2,"xUnit":38,"yUnit":76,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"xBareTicks":[-1,6],"yBareTicks":[-0.5,0.5,1.5,2],"xLabel":"n","yLabel":"a_{n}","points":[{"at":[1,-1],"label":"(1, -1)","labelSide":"n"},{"at":[2,1],"label":"(2, 1)","labelSide":"n"},{"at":[3,-1],"label":"(3, -1)","labelSide":"n"},{"at":[4,1],"label":"(4, 1)","labelSide":"n"},{"at":[5,-1],"label":"(5, -1)","labelSide":"n"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (d), with the horizontal axis labeled n and the vertical axis labeled a sub n. Five points alternate below and above the n-axis and draw closer to it: (1, −1), (2, 1/2), (3, −1/3), (4, 1/4), and (5, −1/5).","caption":"(d)","xMin":-1,"xMax":6,"yMin":-1,"yMax":2,"xUnit":44,"yUnit":120,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"xBareTicks":[-1,6],"yBareTicks":[-0.5,0.5,1.5,2],"xLabel":"n","yLabel":"a_{n}","points":[{"at":[1,-1],"label":"(1, -1)"},{"at":[2,0.5],"label":"(2, 1/2)"},{"at":[3,-0.333333],"label":"(3, -1/3)"},{"at":[4,0.25],"label":"(4, 1/4)"},{"at":[5,-0.2],"label":"(5, -1/5)"}]}
{{< /apfigure >}}

*(a) The terms in the sequence become arbitrarily large as $n\to\infty.$ (b) The terms in the sequence approach $1$ as $n\to\infty.$ (c) The terms in the sequence alternate between $1$ and $-1$ as $n\to\infty.$ (d) The terms in the sequence alternate between positive and negative values but approach $0$ as $n\to\infty.$*

From these examples, we see several possibilities for the behavior of the terms of a sequence as $n\to\infty.$ In two of the sequences, the terms approach a finite number as $n\to\infty.$ In the other two sequences, the terms do not. If the terms of a sequence approach a finite number $L$ as $n\to\infty,$ we say that the sequence is a convergent sequence and the real number $L$ is the limit of the sequence. We can give an informal definition here.

{{< callout type="info" >}}
**Definition.** Given a sequence $\{a_n\},$ if the terms $a_n$ become arbitrarily close to a finite number $L$ as $n$ becomes sufficiently large, we say $\{a_n\}$ is a **convergent sequence** and $L$ is the **limit of the sequence**. In this case, we write

$$\lim_{n\to\infty}a_n=L.$$

If a sequence $\{a_n\}$ is not convergent, we say it is a **divergent sequence**.
{{< /callout >}}

From graph (b) above, we see that the terms in the sequence $\left\{1-\left(\tfrac{1}{2}\right)^n\right\}$ are becoming arbitrarily close to $1$ as $n$ becomes very large. We conclude that $\left\{1-\left(\tfrac{1}{2}\right)^n\right\}$ is a convergent sequence and its limit is $1.$ In contrast, from graph (a), we see that the terms in the sequence $1+3n$ are not approaching a finite number as $n$ becomes larger. We say that $\{1+3n\}$ is a divergent sequence.

In the informal definition for the limit of a sequence, we used the terms “arbitrarily close” and “sufficiently large.” Although these phrases help illustrate the meaning of a converging sequence, they are somewhat vague. To be more precise, we now present the more formal definition of limit for a sequence and show these ideas graphically in the figure below.

{{< callout type="info" >}}
**Definition.** A sequence $\{a_n\}$ converges to a real number $L$ if for all $\varepsilon>0,$ there exists an integer $N$ such that $|a_n-L|<\varepsilon$ if $n\ge N.$ The number $L$ is the limit of the sequence and we write

$$\lim_{n\to\infty}a_n=L\ \text{or}\ a_n\to L.$$

In this case, we say the sequence $\{a_n\}$ is a convergent sequence. If a sequence does not converge, it is a divergent sequence, and we say the limit does not exist.
{{< /callout >}}

We remark that the convergence or divergence of a sequence $\{a_n\}$ depends only on what happens to the terms $a_n$ as $n\to\infty.$ Therefore, if a finite number of terms $b_1,b_2,\ldots,b_N$ are placed before $a_1$ to create a new sequence

$$b_1,b_2,\ldots,b_N,a_1,a_2,\ldots,$$

this new sequence will converge if $\{a_n\}$ converges and diverge if $\{a_n\}$ diverges. Further, if the sequence $\{a_n\}$ converges to $L,$ this new sequence will also converge to $L.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with the horizontal axis labeled n and the vertical axis labeled a sub n. A solid horizontal line is drawn at the height L, and dashed horizontal lines at the heights L + ε and L − ε, the same distance above and below it. One point is plotted at each of eleven tick marks on the n-axis; the seventh tick is labeled N. Before N, five of the six points lie outside the two dashed lines. From N on, all five points lie between the dashed lines.","xMin":0,"xMax":11,"yMin":0,"yMax":10,"xUnit":38,"yUnit":38,"grid":false,"tickLabels":false,"xLabel":"n","yLabel":"a_{n}","xMarks":[{"at":1},{"at":2},{"at":3},{"at":4},{"at":5},{"at":6},{"at":7,"label":"N"},{"at":8},{"at":9},{"at":10},{"at":11}],"yMarks":[{"at":1},{"at":2},{"at":3,"label":"L - ε"},{"at":4},{"at":5,"label":"L"},{"at":6},{"at":7,"label":"L + ε"},{"at":8},{"at":9},{"at":10}],"segments":[{"from":[0,5],"to":[11,5]},{"from":[0,7],"to":[11,7],"dashed":true},{"from":[0,3],"to":[11,3],"dashed":true}],"points":[{"at":[1,1.68]},{"at":[2,9]},{"at":[3,8]},{"at":[4,2.5]},{"at":[5,4]},{"at":[6,8]},{"at":[7,6.5]},{"at":[8,5.5]},{"at":[9,4]},{"at":[10,4.5]},{"at":[11,5.5]}]}
{{< /apfigure >}}

*As $n$ increases, the terms $a_n$ become closer to $L.$ For values of $n\ge N,$ the distance between each point $(n,a_n)$ and the line $y=L$ is less than $\varepsilon.$*

As defined above, if a sequence does not converge, it is said to be a divergent sequence. For example, the sequences $\{1+3n\}$ and $\{(-1)^n\}$ shown in graphs (a) and (c) above diverge. However, different sequences can diverge in different ways. The sequence $\{(-1)^n\}$ diverges because the terms alternate between $1$ and $-1,$ but do not approach one value as $n\to\infty.$ On the other hand, the sequence $\{1+3n\}$ diverges because the terms $1+3n\to\infty$ as $n\to\infty.$ We say the sequence $\{1+3n\}$ diverges to infinity and write $\lim\limits_{n\to\infty}(1+3n)=\infty.$ It is important to recognize that this notation does not imply the limit of the sequence $\{1+3n\}$ exists. The sequence is, in fact, divergent. Writing that the limit is infinity is intended only to provide more information about why the sequence is divergent. A sequence can also diverge to negative infinity. For example, the sequence $\{-5n+2\}$ diverges to negative infinity because $-5n+2\to-\infty$ as $n\to\infty.$ We write this as $\lim\limits_{n\to\infty}(-5n+2)=-\infty.$

Because a sequence is a function whose domain is the set of positive integers, we can use properties of limits of functions to determine whether a sequence converges. For example, consider a sequence $\{a_n\}$ and a related function $f$ defined on all positive real numbers such that $f(n)=a_n$ for all integers $n\ge1.$ Since the domain of the sequence is a subset of the domain of $f,$ if $\lim\limits_{x\to\infty}f(x)$ exists, then the sequence converges and has the same limit. For example, consider the sequence $\left\{\tfrac{1}{n}\right\}$ and the related function $f(x)=\tfrac{1}{x}.$ Since the function $f$ defined on all real numbers $x>0$ satisfies $f(x)=\tfrac{1}{x}\to0$ as $x\to\infty,$ the sequence $\left\{\tfrac{1}{n}\right\}$ must satisfy $\tfrac{1}{n}\to0$ as $n\to\infty.$

{{< callout type="info" >}}
**Limit of a Sequence Defined by a Function**

Consider a sequence $\{a_n\}$ such that $a_n=f(n)$ for all $n\ge1.$ If there exists a real number $L$ such that

$$\lim_{x\to\infty}f(x)=L,$$

then $\{a_n\}$ converges and

$$\lim_{n\to\infty}a_n=L.$$
{{< /callout >}}

We can use this theorem to evaluate $\lim\limits_{n\to\infty}r^n$ for $0\le r\le1.$ For example, consider the sequence $\{(1/2)^n\}$ and the related exponential function $f(x)=(1/2)^x.$ Since $\lim\limits_{x\to\infty}(1/2)^x=0,$ we conclude that the sequence $\{(1/2)^n\}$ converges and its limit is $0.$ Similarly, for any real number $r$ such that $0\le r<1,$ $\lim\limits_{x\to\infty}r^x=0,$ and therefore the sequence $\{r^n\}$ converges. On the other hand, if $r=1,$ then $\lim\limits_{x\to\infty}r^x=1,$ and therefore the limit of the sequence $\{1^n\}$ is $1.$ If $r>1,$ $\lim\limits_{x\to\infty}r^x=\infty,$ and therefore we cannot apply this theorem. However, in this case, just as the function $r^x$ grows without bound as $x\to\infty,$ the terms $r^n$ in the sequence become arbitrarily large as $n\to\infty,$ and we conclude that the sequence $\{r^n\}$ diverges to infinity if $r>1.$

*Source note:* in the last sentence above, the source prints $n\to\infty$ for the growth of the function $r^x,$ whose variable is $x.$

We summarize these results regarding the geometric sequence $\{r^n\}\text{:}$

$$
\begin{aligned}&r^n\to0\ \text{if}\ 0<r<1\\[4pt]&r^n\to1\ \text{if}\ r=1\\[4pt]&r^n\to\infty\ \text{if}\ r>1.\end{aligned}
$$

Later in this section we consider the case when $r<0.$

We now consider slightly more complicated sequences. For example, consider the sequence $\{(2/3)^n+(1/4)^n\}.$ The terms in this sequence are more complicated than other sequences we have discussed, but luckily the limit of this sequence is determined by the limits of the two sequences $\{(2/3)^n\}$ and $\{(1/4)^n\}.$ As we describe in the following algebraic limit laws, since $\{(2/3)^n\}$ and $\{(1/4)^n\}$ both converge to $0,$ the sequence $\{(2/3)^n+(1/4)^n\}$ converges to $0+0=0.$ Just as we were able to evaluate a limit involving an algebraic combination of functions $f$ and $g$ by looking at the limits of $f$ and $g$ (see [Introduction to Limits](/math/calculus-volume-1/02-limits/)), we are able to evaluate the limit of a sequence whose terms are algebraic combinations of $a_n$ and $b_n$ by evaluating the limits of $\{a_n\}$ and $\{b_n\}.$

{{< callout type="info" >}}
**Algebraic Limit Laws**

Given sequences $\{a_n\}$ and $\{b_n\}$ and any real number $c,$ if there exist constants $A$ and $B$ such that $\lim\limits_{n\to\infty}a_n=A$ and $\lim\limits_{n\to\infty}b_n=B,$ then

i. $\lim\limits_{n\to\infty}c=c$

ii. $\lim\limits_{n\to\infty}ca_n=c\lim\limits_{n\to\infty}a_n=cA$

iii. $\lim\limits_{n\to\infty}(a_n\pm b_n)=\lim\limits_{n\to\infty}a_n\pm\lim\limits_{n\to\infty}b_n=A\pm B$

iv. $\lim\limits_{n\to\infty}(a_n\cdot b_n)=\left(\lim\limits_{n\to\infty}a_n\right)\cdot\left(\lim\limits_{n\to\infty}b_n\right)=A\cdot B$

v. $\lim\limits_{n\to\infty}\left(\tfrac{a_n}{b_n}\right)=\tfrac{\lim\limits_{n\to\infty}a_n}{\lim\limits_{n\to\infty}b_n}=\tfrac{A}{B},$ provided $B\ne0$ and each $b_n\ne0.$
{{< /callout >}}

**Proof**

We prove part iii.

Let $\varepsilon>0.$ Since $\lim\limits_{n\to\infty}a_n=A,$ there exists a constant positive integer $N_1$ such that $|a_n-A|<\tfrac{\varepsilon}{2}$ for all $n\ge N_1.$ Since $\lim\limits_{n\to\infty}b_n=B,$ there exists a constant $N_2$ such that $|b_n-B|<\varepsilon/2$ for all $n\ge N_2.$ Let $N$ be the larger of $N_1$ and $N_2.$ Therefore, for all $n\ge N,$

$$|(a_n+b_n)-(A+B)|\le|a_n-A|+|b_n-B|<\tfrac{\varepsilon}{2}+\tfrac{\varepsilon}{2}=\varepsilon.$$

□

The algebraic limit laws allow us to evaluate limits for many sequences. For example, consider the sequence $\left\{\tfrac{1}{n^2}\right\}.$ As shown earlier, $\lim\limits_{n\to\infty}1/n=0.$ Similarly, for any positive integer $k,$ we can conclude that

$$\lim_{n\to\infty}\tfrac{1}{n^k}=0.$$

In the next example, we make use of this fact along with the limit laws to evaluate limits for other sequences.

### Example: Determining Convergence and Finding Limits

For each of the following sequences, determine whether or not the sequence converges. If it converges, find its limit.

a. $\left\{5-\tfrac{3}{n^2}\right\}$

b. $\left\{\tfrac{3n^4-7n^2+5}{6-4n^4}\right\}$

c. $\left\{\tfrac{2^n}{n^2}\right\}$

d. $\left\{\left(1+\tfrac{4}{n}\right)^n\right\}$

**Solution**

a. We know that $1/n\to0.$ Using this fact, we conclude that

$$\lim_{n\to\infty}\tfrac{1}{n^2}=\lim_{n\to\infty}\left(\tfrac{1}{n}\right)\cdot\lim_{n\to\infty}\left(\tfrac{1}{n}\right)=0.$$

Therefore,

$$\lim_{n\to\infty}\left(5-\tfrac{3}{n^2}\right)=\lim_{n\to\infty}5-3\lim_{n\to\infty}\tfrac{1}{n^2}=5-3\cdot0=5.$$

The sequence converges and its limit is $5.$

b. By factoring $n^4$ out of the numerator and denominator and using the limit laws above, we have

$$
\begin{aligned}\lim_{n\to\infty}\cfrac{3n^4-7n^2+5}{6-4n^4}&=\lim_{n\to\infty}\cfrac{3-\tfrac{7}{n^2}+\tfrac{5}{n^4}}{\tfrac{6}{n^4}-4}\\[8pt]&=\cfrac{\lim\limits_{n\to\infty}\left(3-\tfrac{7}{n^2}+\tfrac{5}{n^4}\right)}{\lim\limits_{n\to\infty}\left(\tfrac{6}{n^4}-4\right)}\\[8pt]&=\cfrac{\left(\lim\limits_{n\to\infty}(3)-\lim\limits_{n\to\infty}\tfrac{7}{n^2}+\lim\limits_{n\to\infty}\tfrac{5}{n^4}\right)}{\left(\lim\limits_{n\to\infty}\tfrac{6}{n^4}-\lim\limits_{n\to\infty}(4)\right)}\\[8pt]&=\cfrac{\left(\lim\limits_{n\to\infty}(3)-7\cdot\lim\limits_{n\to\infty}\tfrac{1}{n^2}+5\cdot\lim\limits_{n\to\infty}\tfrac{1}{n^4}\right)}{\left(6\cdot\lim\limits_{n\to\infty}\tfrac{1}{n^4}-\lim\limits_{n\to\infty}(4)\right)}\\[8pt]&=\cfrac{3-7\cdot0+5\cdot0}{6\cdot0-4}=-\tfrac{3}{4}.\end{aligned}
$$

The sequence converges and its limit is $-3/4.$

c. Consider the related function $f(x)=2^x/x^2$ defined on all real numbers $x>0.$ Since $2^x\to\infty$ and $x^2\to\infty$ as $x\to\infty,$ apply L’Hôpital’s rule and write

$$
\begin{aligned}\lim_{x\to\infty}\tfrac{2^x}{x^2}&=\lim_{x\to\infty}\tfrac{2^x\ln2}{2x}&&\text{Take the derivatives of the numerator and denominator.}\\[4pt]&=\lim_{x\to\infty}\tfrac{2^x(\ln2)^2}{2}&&\text{Take the derivatives again.}\\[4pt]&=\infty.\end{aligned}
$$

We conclude that the sequence diverges.

d. Consider the function $f(x)=\left(1+\tfrac{4}{x}\right)^x$ defined on all real numbers $x>0.$ This function has the indeterminate form $1^{\infty}$ as $x\to\infty.$ Let

$$y=\lim_{x\to\infty}\left(1+\tfrac{4}{x}\right)^x.$$

Now taking the natural logarithm of both sides of the equation, we obtain

$$\ln(y)=\ln\left[\lim_{x\to\infty}\left(1+\tfrac{4}{x}\right)^x\right].$$

Since the function $f(x)=\ln x$ is continuous on its domain, we can interchange the limit and the natural logarithm. Therefore,

$$\ln(y)=\lim_{x\to\infty}\left[\ln\left(1+\tfrac{4}{x}\right)^x\right].$$

Using properties of logarithms, we write

$$\lim_{x\to\infty}\left[\ln\left(1+\tfrac{4}{x}\right)^x\right]=\lim_{x\to\infty}x\ln\left(1+\tfrac{4}{x}\right).$$

Since the right-hand side of this equation has the indeterminate form $\infty\cdot0,$ rewrite it as a fraction to apply L’Hôpital’s rule. Write

$$\lim_{x\to\infty}x\ln\left(1+\tfrac{4}{x}\right)=\lim_{x\to\infty}\tfrac{\ln(1+4/x)}{1/x}.$$

Since the right-hand side is now in the indeterminate form $0/0,$ we are able to apply L’Hôpital’s rule. We conclude that

$$\lim_{x\to\infty}\tfrac{\ln(1+4/x)}{1/x}=\lim_{x\to\infty}\tfrac{4}{1+4/x}=4.$$

Therefore, $\ln(y)=4$ and $y=e^4.$ Therefore, since $\lim\limits_{x\to\infty}\left(1+\tfrac{4}{x}\right)^x=e^4,$ we can conclude that the sequence $\left\{\left(1+\tfrac{4}{n}\right)^n\right\}$ converges to $e^4.$

{{< multiplechoice
  question="Consider the sequence $\{(5n^2+1)/e^n\}.$ Does the sequence converge or diverge?"
  answer="converges"
  hint="Use L’Hôpital’s rule."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $\{(5n^2+1)/e^n\}$ converges. Enter its limit."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Differentiate the numerator and denominator of the related function until the quotient is no longer indeterminate."
>}}
{{< /followup >}}

Recall that if $f$ is a continuous function at a value $L,$ then $f(x)\to f(L)$ as $x\to L.$ This idea applies to sequences as well. Suppose a sequence $a_n\to L,$ and a function $f$ is continuous at $L.$ Then $f(a_n)\to f(L).$ This property often enables us to find limits for complicated sequences. For example, consider the sequence $\sqrt{5-\tfrac{3}{n^2}}.$ From part a. of the example above, we know the sequence $5-\tfrac{3}{n^2}\to5.$ Since $\sqrt{x}$ is a continuous function at $x=5,$

$$\lim_{n\to\infty}\sqrt{5-\tfrac{3}{n^2}}=\sqrt{\lim_{n\to\infty}\left(5-\tfrac{3}{n^2}\right)}=\sqrt{5}.$$

{{< callout type="info" >}}
**Continuous Functions Defined on Convergent Sequences**

Consider a sequence $\{a_n\}$ and suppose there exists a real number $L$ such that the sequence $\{a_n\}$ converges to $L.$ Suppose $f$ is a continuous function at $L.$ Then there exists an integer $N$ such that $f$ is defined at all values $a_n$ for $n\ge N,$ and the sequence $\{f(a_n)\}$ converges to $f(L)$ (see the figure below).
{{< /callout >}}

**Proof**

Let $\varepsilon>0.$ Since $f$ is continuous at $L,$ there exists $\delta>0$ such that $|f(x)-f(L)|<\varepsilon$ if $|x-L|<\delta.$ Since the sequence $\{a_n\}$ converges to $L,$ there exists $N$ such that $|a_n-L|<\delta$ for all $n\ge N.$ Therefore, for all $n\ge N,$ $|a_n-L|<\delta,$ which implies $|f(a_n)-f(L)|<\varepsilon.$ We conclude that the sequence $\{f(a_n)\}$ converges to $f(L).$

□

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with the horizontal axis labeled x and the vertical axis labeled f(x). A smooth curve rises to a high point and then falls. Five points on it are marked, from left to right: (a₁, f(a₁)), (a₃, f(a₃)), (L, f(L)), (a₄, f(a₄)), and (a₂, f(a₂)). Tick marks on the x-axis below them are labeled a₁, a₃, L, a₄, and a₂.","xMin":-1.4,"xMax":7.8,"yMin":-1.4,"yMax":5,"xUnit":48,"yUnit":48,"grid":false,"tickLabels":false,"xLabel":"x","yLabel":"f(x)","polynomials":[{"coeffs":[0.314767,0.666239,-0.617251,0.405171,-0.086569,0.005718],"from":0.825,"to":5.825,"arrows":false}],"xMarks":[{"at":1.35,"label":"a₁"},{"at":2.35,"label":"a₃"},{"at":3.175,"label":"L"},{"at":3.9,"label":"a₄"},{"at":5.475,"label":"a₂"}],"points":[{"at":[1.35,0.8242],"label":"(\\mathit{a}₁, \\mathit{f}(\\mathit{a}₁))","labelSide":"se"},{"at":[2.35,1.4995],"label":"(\\mathit{a}₃, \\mathit{f}(\\mathit{a}₃))","labelSide":"se"},{"at":[3.175,2.2235],"label":"(\\mathit{L}, \\mathit{f}(\\mathit{L}))","labelSide":"nw"},{"at":[3.9,2.6908],"label":"(\\mathit{a}₄, \\mathit{f}(\\mathit{a}₄))","labelSide":"n"},{"at":[5.475,2.2993],"label":"(\\mathit{a}₂, \\mathit{f}(\\mathit{a}₂))","labelSide":"ne"}]}
{{< /apfigure >}}

*Because $f$ is a continuous function as the inputs $a_1,a_2,a_3,\ldots$ approach $L,$ the outputs $f(a_1),f(a_2),f(a_3),\ldots$ approach $f(L).$*

*Source note:* the source’s figure prints “aa” at the first tick mark on the $x$-axis; the label here is the input of the point above it.

### Example: Limits Involving Continuous Functions Defined on Convergent Sequences

Determine whether the sequence $\{\cos(3/n^2)\}$ converges. If it converges, find its limit.

**Solution**

Since the sequence $\{3/n^2\}$ converges to $0$ and $\cos x$ is continuous at $x=0,$ we can conclude that the sequence $\{\cos(3/n^2)\}$ converges and

$$\lim_{n\to\infty}\cos\left(\tfrac{3}{n^2}\right)=\cos(0)=1.$$

{{< multiplechoice
  question="Consider the sequence $\left\{\sqrt{\tfrac{2n+1}{3n+5}}\right\}.$ Does the sequence converge or diverge?"
  answer="converges"
  hint="Consider the sequence $\left\{\tfrac{2n+1}{3n+5}\right\}.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $\left\{\sqrt{\tfrac{2n+1}{3n+5}}\right\}$ converges. Enter its exact limit."
  answer="\sqrt{\frac{2}{3}}"
  answerForm="exact"
  answerDisplay="$\sqrt{2/3}$"
  hint="The square root is a continuous function, so find the limit of the terms under it first."
>}}
{{< /followup >}}

Another theorem involving limits of sequences is an extension of the Squeeze Theorem for limits discussed in [Limits](/math/calculus-volume-1/02-limits/).

{{< callout type="info" >}}
**Squeeze Theorem for Sequences**

Consider sequences $\{a_n\},$ $\{b_n\},$ and $\{c_n\}.$ Suppose there exists an integer $N$ such that

$$a_n\le b_n\le c_n\ \text{for all}\ n\ge N.$$

If there exists a real number $L$ such that

$$\lim_{n\to\infty}a_n=L=\lim_{n\to\infty}c_n,$$

then $\{b_n\}$ converges and $\lim\limits_{n\to\infty}b_n=L$ (see the figure below).
{{< /callout >}}

**Proof**

Let $\varepsilon>0.$ Since the sequence $\{a_n\}$ converges to $L,$ there exists an integer $N_1$ such that $|a_n-L|<\varepsilon$ for all $n\ge N_1.$ Similarly, since $\{c_n\}$ converges to $L,$ there exists an integer $N_2$ such that $|c_n-L|<\varepsilon$ for all $n\ge N_2.$ By assumption, there exists an integer $N$ such that $a_n\le b_n\le c_n$ for all $n\ge N.$ Let $M$ be the largest of $N_1,N_2,$ and $N.$ We must show that $|b_n-L|<\varepsilon$ for all $n\ge M.$ For all $n\ge M,$

$$-\varepsilon<-|a_n-L|\le a_n-L\le b_n-L\le c_n-L\le|c_n-L|<\varepsilon.$$

Therefore, $-\varepsilon<b_n-L<\varepsilon,$ and we conclude that $|b_n-L|<\varepsilon$ for all $n\ge M,$ and we conclude that the sequence $\{b_n\}$ converges to $L.$

□

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with the horizontal axis labeled n and a dashed horizontal line at the height L. Three rows of points are plotted over the same tick marks on the n-axis. The top row, labeled c sub n, falls toward the dashed line. The middle row, labeled b sub n, lies between the other two, just above the dashed line. The bottom row, labeled a sub n, rises toward the dashed line from below. At the right the three rows meet on the line.","xMin":0,"xMax":11,"yMin":0,"yMax":6,"xUnit":38,"yUnit":38,"grid":false,"tickLabels":false,"xLabel":"n","yLabel":"","xMarks":[{"at":1},{"at":2},{"at":3},{"at":4},{"at":5},{"at":6},{"at":7},{"at":8},{"at":9},{"at":10},{"at":11}],"segments":[{"from":[0,3],"to":[11,3],"dashed":true}],"texts":[{"at":[11.2,2.9],"text":"L","italic":true}],"points":[{"at":[1,5.17]},{"at":[2,4.91]},{"at":[3,4.64],"label":"\\mathit{cₙ}","labelSide":"n"},{"at":[4,4.4]},{"at":[5,4.13]},{"at":[6,3.87]},{"at":[7,3.63]},{"at":[8,3.23]},{"at":[9,3.05]},{"at":[1,3.87]},{"at":[2,3.63]},{"at":[3,3.47],"label":"\\mathit{bₙ}","labelSide":"n"},{"at":[4,3.33]},{"at":[5,3.33]},{"at":[6,3.23]},{"at":[7,3.1]},{"at":[1,0.59]},{"at":[2,1.12]},{"at":[3,1.65],"label":"\\mathit{a}_{\\mathit{n}}","labelSide":"s"},{"at":[4,2.05]},{"at":[5,2.32]},{"at":[6,2.59]},{"at":[7,2.69]},{"at":[8,2.83]},{"at":[9,2.91]},{"at":[10,3]}]}
{{< /apfigure >}}

*Each term $b_n$ satisfies $a_n\le b_n\le c_n$ and the sequences $\{a_n\}$ and $\{c_n\}$ converge to the same limit, so the sequence $\{b_n\}$ must converge to the same limit as well.*

*Source note:* the source’s figure labels the top row of points $a_n$ and the bottom row $c_n,$ which reverses the inequality in the theorem and the caption; the two labels are exchanged here.

### Example: Using the Squeeze Theorem

Use the Squeeze Theorem to find the limit of each of the following sequences.

a. $\left\{\tfrac{\cos n}{n^2}\right\}$

b. $\left\{\left(-\tfrac{1}{2}\right)^n\right\}$

**Solution**

a. Since $-1\le\cos n\le1$ for all integers $n,$ we have

$$-\tfrac{1}{n^2}\le\tfrac{\cos n}{n^2}\le\tfrac{1}{n^2}.$$

Since $-1/n^2\to0$ and $1/n^2\to0,$ we conclude that $\cos n/n^2\to0$ as well.

b. Since

$$-\tfrac{1}{2^n}\le\left(-\tfrac{1}{2}\right)^n\le\tfrac{1}{2^n}$$

for all positive integers $n,$ $-1/2^n\to0$ and $1/2^n\to0,$ we can conclude that $(-1/2)^n\to0.$

{{< fillin
  question="Find $\lim\limits_{n\to\infty}\tfrac{2n-\sin n}{n}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Use the fact that $-1\le\sin n\le1.$"
>}}

Using the idea from part b. of the example above, we conclude that $r^n\to0$ for any real number $r$ such that $-1<r<0.$ If $r<-1,$ the sequence $\{r^n\}$ diverges because the terms oscillate and become arbitrarily large in magnitude. If $r=-1,$ the sequence $\{r^n\}=\{(-1)^n\}$ diverges, as discussed earlier. Here is a summary of the properties for geometric sequences.

$$
\begin{aligned}&r^n\to0\ \text{if}\ |r|<1\\[4pt]&r^n\to1\ \text{if}\ r=1\\[4pt]&r^n\to\infty\ \text{if}\ r>1\\[4pt]&\{r^n\}\ \text{diverges if}\ r\le-1\end{aligned}
$$

## Bounded Sequences

We now turn our attention to one of the most important theorems involving sequences: the Monotone Convergence Theorem. Before stating the theorem, we need to introduce some terminology and motivation. We begin by defining what it means for a sequence to be bounded.

{{< callout type="info" >}}
**Definition.** A sequence $\{a_n\}$ is **bounded above** if there exists a real number $M$ such that

$$a_n\le M$$

for all positive integers $n.$

A sequence $\{a_n\}$ is **bounded below** if there exists a real number $M$ such that

$$M\le a_n$$

for all positive integers $n.$

A sequence $\{a_n\}$ is a **bounded sequence** if it is bounded above and bounded below.

If a sequence is not bounded, it is an **unbounded sequence**.
{{< /callout >}}

For example, the sequence $\{1/n\}$ is bounded above because $1/n\le1$ for all positive integers $n.$ It is also bounded below because $1/n\ge0$ for all positive integers $n.$ Therefore, $\{1/n\}$ is a bounded sequence. On the other hand, consider the sequence $\{2^n\}.$ Because $2^n\ge2$ for all $n\ge1,$ the sequence is bounded below. However, the sequence is not bounded above. Therefore, $\{2^n\}$ is an unbounded sequence.

We now discuss the relationship between boundedness and convergence. Suppose a sequence $\{a_n\}$ is unbounded. Then it is not bounded above, or not bounded below, or both. In either case, there are terms $a_n$ that are arbitrarily large in magnitude as $n$ gets larger. As a result, the sequence $\{a_n\}$ cannot converge. Therefore, being bounded is a necessary condition for a sequence to converge.

{{< callout type="info" >}}
**Convergent Sequences Are Bounded**

If a sequence $\{a_n\}$ converges, then it is bounded.
{{< /callout >}}

Note that a sequence being bounded is not a sufficient condition for a sequence to converge. For example, the sequence $\{(-1)^n\}$ is bounded, but the sequence diverges because the sequence oscillates between $1$ and $-1$ and never approaches a finite number. We now discuss a sufficient (but not necessary) condition for a bounded sequence to converge.

Consider a bounded sequence $\{a_n\}.$ Suppose the sequence $\{a_n\}$ is increasing. That is, $a_1\le a_2\le a_3\ldots.$ Since the sequence is increasing, the terms are not oscillating. Therefore, there are two possibilities. The sequence could diverge to infinity, or it could converge. However, since the sequence is bounded, it is bounded above and the sequence cannot diverge to infinity. We conclude that $\{a_n\}$ converges. For example, consider the sequence

$$\left\{\tfrac{1}{2},\tfrac{2}{3},\tfrac{3}{4},\tfrac{4}{5},\ldots\right\}.$$

Since this sequence is increasing and bounded above, it converges. Next, consider the sequence

$$\left\{2,0,3,0,4,0,1,-\tfrac{1}{2},-\tfrac{1}{3},-\tfrac{1}{4},\ldots\right\}.$$

Even though the sequence is not increasing for all values of $n,$ we see that $-1/2<-1/3<-1/4<\cdots.$ Therefore, starting with the eighth term, $a_8=-1/2,$ the sequence is increasing. In this case, we say the sequence is *eventually* increasing. Since the sequence is bounded above, it converges. It is also true that if a sequence is decreasing (or eventually decreasing) and bounded below, it also converges.

{{< callout type="info" >}}
**Definition.** A sequence $\{a_n\}$ is increasing for all $n\ge n_0$ if

$$a_n\le a_{n+1}\ \text{for all}\ n\ge n_0.$$

A sequence $\{a_n\}$ is decreasing for all $n\ge n_0$ if

$$a_n\ge a_{n+1}\ \text{for all}\ n\ge n_0.$$

A sequence $\{a_n\}$ is a **monotone sequence** for all $n\ge n_0$ if it is increasing for all $n\ge n_0$ or decreasing for all $n\ge n_0.$
{{< /callout >}}

We now have the necessary definitions to state the Monotone Convergence Theorem, which gives a sufficient condition for convergence of a sequence.

{{< callout type="info" >}}
**Monotone Convergence Theorem**

If $\{a_n\}$ is a bounded sequence and there exists a positive integer $n_0$ such that $\{a_n\}$ is monotone for all $n\ge n_0,$ then $\{a_n\}$ converges.
{{< /callout >}}

The proof of this theorem is beyond the scope of this text. Instead, we provide a graph to show intuitively why this theorem makes sense (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with the horizontal axis labeled n and the vertical axis labeled a sub n. A dashed horizontal line is drawn above ten plotted points, one at each of the first ten tick marks on the n-axis. The points rise from left to right by smaller and smaller steps and draw close to the dashed line without crossing it.","xMin":0,"xMax":11,"yMin":0,"yMax":5,"xUnit":38,"yUnit":38,"grid":false,"tickLabels":false,"xLabel":"n","yLabel":"a_{n}","xMarks":[{"at":1},{"at":2},{"at":3},{"at":4},{"at":5},{"at":6},{"at":7},{"at":8},{"at":9},{"at":10},{"at":11}],"segments":[{"from":[0,3],"to":[11,3],"dashed":true}],"points":[{"at":[1,0.61]},{"at":[2,1.13]},{"at":[3,1.65]},{"at":[4,2.05]},{"at":[5,2.32]},{"at":[6,2.59]},{"at":[7,2.72]},{"at":[8,2.85]},{"at":[9,2.88]},{"at":[10,2.91]}]}
{{< /apfigure >}}

*Since the sequence $\{a_n\}$ is increasing and bounded above, it must converge.*

In the following example, we show how the Monotone Convergence Theorem can be used to prove convergence of a sequence.

### Example: Using the Monotone Convergence Theorem

For each of the following sequences, use the Monotone Convergence Theorem to show the sequence converges and find its limit.

a. $\left\{\tfrac{4^n}{n!}\right\}$

b. $\{a_n\}$ defined recursively such that

$$a_1=2\ \text{and}\ a_{n+1}=\tfrac{a_n}{2}+\tfrac{1}{2a_n}\ \text{for all}\ n\ge1.$$

*Source note:* the source prints $n\ge2$ in part b., which leaves $a_2$ undefined; the solution computes $a_2$ from $a_1$ by this rule.

**Solution**

a. Writing out the first few terms, we see that

$$\left\{\tfrac{4^n}{n!}\right\}=\left\{4,8,\tfrac{32}{3},\tfrac{32}{3},\tfrac{128}{15},\ldots\right\}.$$

At first, the terms increase. However, after the third term, the terms decrease. In fact, the terms decrease for all $n\ge3.$ We can show this as follows.

$$a_{n+1}=\tfrac{4^{n+1}}{(n+1)!}=\tfrac{4}{n+1}\cdot\tfrac{4^n}{n!}=\tfrac{4}{n+1}\cdot a_n\le a_n\ \text{if}\ n\ge3.$$

Therefore, the sequence is decreasing for all $n\ge3.$ Further, the sequence is bounded below by $0$ because $4^n/n!\ge0$ for all positive integers $n.$ Therefore, by the Monotone Convergence Theorem, the sequence converges.

To find the limit, we use the fact that the sequence converges and let $L=\lim\limits_{n\to\infty}a_n.$ Now note this important observation. Consider $\lim\limits_{n\to\infty}a_{n+1}.$ Since

$$\{a_{n+1}\}=\{a_2,a_3,a_4,\ldots\},$$

the only difference between the sequences $\{a_{n+1}\}$ and $\{a_n\}$ is that $\{a_{n+1}\}$ omits the first term. Since a finite number of terms does not affect the convergence of a sequence,

$$\lim_{n\to\infty}a_{n+1}=\lim_{n\to\infty}a_n=L.$$

Combining this fact with the equation

$$a_{n+1}=\tfrac{4}{n+1}a_n$$

and taking the limit of both sides of the equation

$$\lim_{n\to\infty}a_{n+1}=\lim_{n\to\infty}\tfrac{4}{n+1}a_n,$$

we can conclude that

$$L=0\cdot L=0.$$

b. Writing out the first several terms,

$$\left\{2,\tfrac{5}{4},\tfrac{41}{40},\tfrac{3{,}281}{3{,}280},\ldots\right\},$$

we can conjecture that the sequence is decreasing and bounded below by $1.$ To show that the sequence is bounded below by $1,$ we can show that

$$\tfrac{a_n}{2}+\tfrac{1}{2a_n}\ge1.$$

To show this, first rewrite

$$\tfrac{a_n}{2}+\tfrac{1}{2a_n}=\tfrac{a_n^2+1}{2a_n}.$$

Since $a_1>0$ and $a_2$ is defined as a sum of positive terms, $a_2>0.$ Similarly, all terms $a_n>0.$ Therefore,

$$\tfrac{a_n^2+1}{2a_n}\ge1$$

if and only if

$$a_n^2+1\ge2a_n.$$

Rewriting the inequality $a_n^2+1\ge2a_n$ as $a_n^2-2a_n+1\ge0,$ and using the fact that

$$a_n^2-2a_n+1=(a_n-1)^2\ge0$$

because the square of any real number is nonnegative, we can conclude that

$$\tfrac{a_n}{2}+\tfrac{1}{2a_n}\ge1.$$

To show that the sequence is decreasing, we must show that $a_{n+1}\le a_n$ for all $n\ge1.$ Since $1\le a_n^2,$ it follows that

$$a_n^2+1\le2a_n^2.$$

Dividing both sides by $2a_n,$ we obtain

$$\tfrac{a_n}{2}+\tfrac{1}{2a_n}\le a_n.$$

Using the definition of $a_{n+1},$ we conclude that

$$a_{n+1}=\tfrac{a_n}{2}+\tfrac{1}{2a_n}\le a_n.$$

Since $\{a_n\}$ is bounded below and decreasing, by the Monotone Convergence Theorem, it converges.

To find the limit, let $L=\lim\limits_{n\to\infty}a_n.$ Then using the recurrence relation and the fact that $\lim\limits_{n\to\infty}a_n=\lim\limits_{n\to\infty}a_{n+1},$ we have

$$\lim_{n\to\infty}a_{n+1}=\lim_{n\to\infty}\left(\tfrac{a_n}{2}+\tfrac{1}{2a_n}\right),$$

and therefore

$$L=\tfrac{L}{2}+\tfrac{1}{2L}.$$

Multiplying both sides of this equation by $2L,$ we arrive at the equation

$$2L^2=L^2+1.$$

Solving this equation for $L,$ we conclude that $L^2=1,$ which implies $L=\pm1.$ Since all the terms are positive, the limit $L=1.$

{{< fillin
  question="Consider the sequence $\{a_n\}$ defined recursively such that $a_1=1,$ $a_n=a_{n-1}/2.$ Use the Monotone Convergence Theorem to show that this sequence converges and find its limit. Enter the limit."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Show the sequence is decreasing and bounded below."
>}}

### Student Project: Fibonacci Numbers

The Fibonacci numbers are defined recursively by the sequence $\{F_n\}$ where $F_0=0,$ $F_1=1$ and for $n\ge2,$

$$F_n=F_{n-1}+F_{n-2}.$$

Here we look at properties of the Fibonacci numbers.

1. Write out the first twenty Fibonacci numbers.

2. Find a closed formula for the Fibonacci sequence by using the following steps.

   a. Consider the recursively defined sequence $\{x_n\}$ where $x_0=c$ and $x_{n+1}=ax_n.$ Show that this sequence can be described by the closed formula $x_n=ca^n$ for all $n\ge0.$

   b. Using the result from part a. as motivation, look for a solution of the equation

   $$F_n=F_{n-1}+F_{n-2}$$

   of the form $F_n=c\lambda^n.$ Determine what two values for $\lambda$ will allow $F_n$ to satisfy this equation.

   c. Consider the two solutions from part b.: $\lambda_1$ and $\lambda_2.$ Let $F_n=c_1\lambda_1^n+c_2\lambda_2^n.$ Use the initial conditions $F_0$ and $F_1$ to determine the values for the constants $c_1$ and $c_2$ and write the closed formula $F_n.$

3. Use the answer in 2 c. to show that

   $$\lim_{n\to\infty}\tfrac{F_{n+1}}{F_n}=\tfrac{1+\sqrt{5}}{2}.$$

   The number $\phi=(1+\sqrt{5})/2$ is known as the golden ratio.

## Key concepts

- To determine the convergence of a sequence given by an explicit formula $a_n=f(n),$ we use the properties of limits for functions.
- If $\{a_n\}$ and $\{b_n\}$ are convergent sequences that converge to $A$ and $B,$ respectively, and $c$ is any real number, then the sequence $\{ca_n\}$ converges to $c\cdot A,$ the sequences $\{a_n\pm b_n\}$ converge to $A\pm B,$ the sequence $\{a_n\cdot b_n\}$ converges to $A\cdot B,$ and the sequence $\{a_n/b_n\}$ converges to $A/B,$ provided $B\ne0.$
- If a sequence is bounded and monotone, then it converges, but not all convergent sequences are monotone.
- If a sequence is unbounded, it diverges, but not all divergent sequences are unbounded.
- The geometric sequence $\{r^n\}$ converges if and only if $|r|<1$ or $r=1.$

## Key terms

- **arithmetic sequence** — a sequence in which the difference between every pair of consecutive terms is the same is called an arithmetic sequence
- **bounded above** — a sequence $\{a_n\}$ is bounded above if there exists a constant $M$ such that $a_n\le M$ for all positive integers $n$
- **bounded below** — a sequence $\{a_n\}$ is bounded below if there exists a constant $M$ such that $M\le a_n$ for all positive integers $n$
- **bounded sequence** — a sequence $\{a_n\}$ is bounded if there exists a constant $M$ such that $|a_n|\le M$ for all positive integers $n$
- **convergent sequence** — a convergent sequence is a sequence $\{a_n\}$ for which there exists a real number $L$ such that $a_n$ is arbitrarily close to $L$ as long as $n$ is sufficiently large
- **divergent sequence** — a sequence that is not convergent is divergent
- **explicit formula** — a sequence may be defined by an explicit formula such that $a_n=f(n)$
- **geometric sequence** — a sequence $\{a_n\}$ in which the ratio $a_{n+1}/a_n$ is the same for all positive integers $n$ is called a geometric sequence
- **index variable** — the subscript used to define the terms in a sequence is called the index
- **limit of a sequence** — the real number $L$ to which a sequence converges is called the limit of the sequence
- **monotone sequence** — an increasing or decreasing sequence
- **recurrence relation** — a recurrence relation is a relationship in which a term $a_n$ in a sequence is defined in terms of earlier terms in the sequence
- **sequence** — an ordered list of numbers of the form $a_1,a_2,a_3,\ldots$ is a sequence
- **term** — the number $a_n$ in the sequence $\{a_n\}$ is called the $n\text{th}$ term of the sequence
- **unbounded sequence** — a sequence that is not bounded is called unbounded

## Practice

### Find the formula for the general term of a sequence

{{< fillin
  question="Find the first six terms of the sequence $a_n=1+(-1)^n$ for $n\ge1,$ starting with $n=1.$ Enter the six terms in order, separated by commas."
  answer="0,2,0,2,0,2"
  answerForm="decimal"
  answerDisplay="$0,2,0,2,0,2$"
  hint="Substitute $n=1,$ $n=2,$ and so on, and watch the sign of the power."
>}}

{{< fillin
  question="Find the first six terms of the sequence $a_1=1$ and $a_n=a_{n-1}+n$ for $n\ge2,$ starting with $n=1.$ Enter the six terms in order, separated by commas."
  answer="1,3,6,10,15,21"
  answerForm="decimal"
  answerDisplay="$1,3,6,10,15,21$"
  hint="Each new term is the term before it plus its own index."
>}}

{{< fillin
  question="Find an explicit formula for $a_n$ where $a_1=1$ and $a_n=a_{n-1}+n$ for $n\ge2.$ Enter the formula as an expression in $n.$"
  answer="\frac{n(n+1)}{2}"
  answerDisplay="$a_n=\tfrac{n(n+1)}{2}$"
  hint="Write $a_n$ as a sum of the first several whole numbers, and recall the formula for that sum."
>}}

{{< fillin
  question="Find a formula $a_n$ for the $n\text{th}$ term of the arithmetic sequence whose first term is $a_1=-3$ such that $a_{n+1}-a_n=4$ for $n\ge1.$ Enter the formula as an expression in $n.$"
  answer="4n-7"
  answerDisplay="$a_n=4n-7$"
  hint="Start at the first term and count how many times the common difference is added to reach the $n\text{th}$ term."
>}}

{{< fillin
  question="Find a formula $a_n$ for the $n\text{th}$ term of the geometric sequence whose first term is $a_1=3$ such that $\tfrac{a_{n+1}}{a_n}=1/10$ for $n\ge1.$ Enter the formula as an expression in $n.$"
  answer="3\cdot10^{1-n}"
  answerDisplay="$a_n=3\cdot10^{1-n}$"
  hint="Start at the first term and count how many times it is multiplied by the common ratio to reach the $n\text{th}$ term."
>}}

{{< fillin
  question="Find an explicit formula for the $n\text{th}$ term of the sequence satisfying $a_1=0$ and $a_n=2a_{n-1}+1$ for $n\ge2.$ Enter the formula as an expression in $n.$"
  answer="2^{n-1}-1"
  answerDisplay="$a_n=2^{n-1}-1$"
  hint="Write out several terms, add one to each, and look for the pattern."
>}}

{{< fillin
  question="Find a formula for the general term $a_n$ of the sequence $\{1,-1/3,1/5,-1/7,\ldots\}.$ Enter the formula as an expression in $n.$"
  answer="\frac{(-1)^{n-1}}{2n-1}"
  answerDisplay="$a_n=\tfrac{(-1)^{n-1}}{2n-1}$"
  hint="Treat the signs and the denominators separately, and check your formula at $n=1.$"
>}}

{{< fillin
  question="Find a function $f(n)$ that identifies the $n\text{th}$ term $a_n$ of the recursively defined sequence $a_1=2$ and $a_{n+1}=(n+1)a_n/2$ for $n\ge1,$ as $a_n=f(n).$ Enter the formula as an expression in $n.$"
  answer="\frac{n!}{2^{n-2}}"
  answerDisplay="$f(n)=n!/2^{n-2}$"
  hint="Write out several terms without multiplying, and keep track of the whole-number factors and the factors of 2 separately."
>}}

{{< fillin
  question="A lake initially contains $2{,}000$ fish. Suppose that in the absence of predators or other causes of removal, the fish population increases by $6\%$ each month. However, factoring in all causes, $150$ fish are lost each month. The fish population after $n$ months is modeled by $P_n=1.06P_{n-1}-150$ with $P_0=2{,}000.$ How many fish will be in the lake after one year? Round to the nearest whole number."
  answer="1494"
  answerForm="decimal"
  answerDisplay="$1{,}494$"
  hint="Apply the recurrence relation once for each month, and round only at the end."
>}}

{{< fillin
  question="A student takes out a college loan of \$10,000 at an annual percentage rate of $6\%,$ compounded monthly. If the student makes payments of \$100 per month, each at the end of a month after that month’s interest is added, how much does the student owe after $12$ months? Enter the amount in dollars, rounded to the nearest dollar."
  answer="9383"
  answerForm="decimal"
  answerDisplay="\$9,383"
  hint="Write a recurrence relation for the amount owed: each month it grows by one twelfth of the annual rate, and then the payment is subtracted."
>}}

{{< fillin
  question="A student takes out a college loan of \$10,000 at an annual percentage rate of $6\%,$ compounded monthly. The student makes payments of \$100 per month, each at the end of a month after that month’s interest is added. After how many months will the loan be paid off? Enter a whole number of months."
  answer="139"
  answerForm="whole-number"
  answerDisplay="$139$"
  hint="Continue the recurrence relation for the amount owed, and find the first month in which nothing is left to pay."
>}}

*Source note:* the source does not say when in the month a payment is made; the two loan questions state that each payment follows that month’s interest, the order the source’s answers use.

{{< fillin
  question="The binary representation $x=0.b_1b_2b_3\ldots$ of a number $x$ between $0$ and $1$ can be defined as follows. Let $b_1=0$ if $x<1/2$ and $b_1=1$ if $1/2\le x<1.$ Let $x_1=2x-b_1.$ Let $b_2=0$ if $x_1<1/2$ and $b_2=1$ if $1/2\le x_1<1.$ Let $x_2=2x_1-b_2$ and in general, $x_n=2x_{n-1}-b_n$ and $b_{n+1}=0$ if $x_n<1/2$ and $b_{n+1}=1$ if $1/2\le x_n<1.$ Find the binary expansion of $1/3.$ Enter the first six digits, $b_1$ to $b_6,$ in order, separated by commas."
  answer="0,1,0,1,0,1"
  answerForm="decimal"
  answerDisplay="$0,1,0,1,0,1$"
  hint="Alternate between the two rules: compare the current number with one half to get a digit, then double and subtract that digit to get the next number."
>}}

*Source note:* the source tests $x$ where the rule for $b_2$ must test $x_1,$ and in the general rule it prints $b_{n-1}$ for the digit that $x_n$ decides, which is $b_{n+1}.$

### Calculate the limit of a sequence if it exists

{{< fillin
  question="Find the limit of the sequence $\tfrac{n^2}{2^n},$ using L’Hôpital’s rule when appropriate."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Work with the related function of $x,$ and differentiate the numerator and denominator until the quotient is no longer indeterminate."
>}}

{{< fillin
  question="Find the limit of the sequence $\tfrac{\sqrt{n}}{\sqrt{n+1}},$ using L’Hôpital’s rule when appropriate."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Write the quotient under one square root, and find the limit of the fraction inside it."
>}}

{{< fillin
  question="Use the Squeeze Theorem to find the limit of the sequence $\tfrac{\cos(1/n)-1}{1/n}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Use an identity to write $1-\cos x$ with the square of a sine, and use $|\sin x|\le|x|$ to bound the terms."
>}}

{{< fillin
  question="Use the Squeeze Theorem to find the limit of the sequence $a_n=\sin n\sin(1/n).$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Bound one factor by a constant, and use $|\sin x|\le|x|$ on the other."
>}}

Newton’s method seeks to approximate a solution $f(x)=0$ that starts with an initial approximation $x_0$ and successively defines a sequence $x_{n+1}=x_n-\tfrac{f(x_n)}{f'(x_n)}.$

{{< fillin
  question="Let $f(x)=(x-1)^2-2$ and $x_0=2.$ The sequence appears to converge. Give an exact formula for the solution $x$ that it approaches. Enter the exact value."
  answer="1+\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$x=1+\sqrt{2}$"
  hint="Solve $f(x)=0,$ and choose the solution on the same side as the starting value."
>}}

{{< fillin
  question="Let $f(x)=(x-1)^2-2$ and $x_0=2.$ The sequence appears to converge. Identify the limit $x$ accurate to four decimal places."
  answer="2.4142"
  answerForm="decimal"
  answerDisplay="$2.4142$"
  hint="Compute terms of the sequence until the digits stop changing, and round only at the end."
>}}

{{< fillin
  question="Let $f(x)=\ln x-1$ and $x_0=2.$ The sequence appears to converge. Give an exact formula for the solution $x$ that it approaches. Enter the exact value."
  answer="e"
  answerForm="exact"
  answerDisplay="$x=e$"
  hint="Solve $f(x)=0$ by writing the logarithmic equation in exponential form."
>}}

{{< fillin
  question="Let $f(x)=\ln x-1$ and $x_0=2.$ The sequence appears to converge. Identify the limit $x$ accurate to four decimal places."
  answer="2.7183"
  answerForm="decimal"
  answerDisplay="$2.7183$"
  hint="Compute terms of the sequence until the digits stop changing, and round only at the end."
>}}

Suppose that $\lim\limits_{n\to\infty}a_n=1,$ $\lim\limits_{n\to\infty}b_n=-1,$ and $0<-b_n<a_n$ for all $n.$ Evaluate each of the following limits, or state that the limit does not exist, or state that there is not enough information to determine whether the limit exists.

{{< multiplechoice
  question="$\lim\limits_{n\to\infty}(3a_n-4b_n)$"
  answer="$7$"
  hint="Apply the algebraic limit laws to the numerator and the denominator, if there is one, and check that each law’s conditions hold."
>}}
$-1$
$7$
does not exist
not enough information
{{< /multiplechoice >}}

{{< multiplechoice
  question="$\lim\limits_{n\to\infty}\tfrac{a_n+b_n}{a_n-b_n}$"
  answer="$0$"
  hint="Apply the algebraic limit laws to the numerator and the denominator, if there is one, and check that each law’s conditions hold."
>}}
$0$
$1$
does not exist
not enough information
{{< /multiplechoice >}}

### Determine the convergence or divergence of a given sequence

{{< multiplechoice
  question="Plot the first $30$ terms of the sequence $a_1=1,$ $a_2=2,$ and for $n\ge3,$ $a_n=\tfrac{1}{2}(a_{n-1}+a_{n-2}).$ Does the graphical evidence suggest that the sequence converges or diverges?"
  answer="converges"
  hint="Follow the terms as $n$ grows, and see whether they settle near one number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $a_1=1,$ $a_2=2,$ and for $n\ge3,$ $a_n=\tfrac{1}{2}(a_{n-1}+a_{n-2})$ converges. Enter its exact limit."
  answer="\frac{5}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{5}{3}$"
  hint="Compute enough terms to recognize the repeating decimal they approach, or compare each step from one term to the next with the step before it."
>}}
{{< /followup >}}

*Source note:* the source prints $n\ge2$ for this rule, but the rule cannot give $a_2,$ since there is no $a_0.$

{{< multiplechoice
  question="Plot the first $25$ terms of the sequence $a_n=\cos n.$ Does the graphical evidence suggest that the sequence converges or diverges?"
  answer="diverges"
  hint="Follow the terms as $n$ grows, and see whether they settle near one number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="The $n\text{th}$ term of a sequence is $n/2^n,$ $n\ge2.$ Is the sequence bounded?"
  answer="bounded"
  hint="Look for one number that no term exceeds and one that no term falls below."
>}}
bounded
not bounded
{{< /multiplechoice >}}

{{< multiplechoice
  question="The $n\text{th}$ term of a sequence is $n/2^n,$ $n\ge2.$ Is the sequence eventually monotone, and if so, is it increasing or decreasing?"
  answer="eventually decreasing"
  hint="Compare each term with the one after it, for large $n$ as well as small."
>}}
eventually increasing
eventually decreasing
not eventually monotone
{{< /multiplechoice >}}

{{< multiplechoice
  question="The $n\text{th}$ term of a sequence is $\sin n.$ Is the sequence bounded?"
  answer="bounded"
  hint="Look for one number that no term exceeds and one that no term falls below."
>}}
bounded
not bounded
{{< /multiplechoice >}}

{{< multiplechoice
  question="The $n\text{th}$ term of a sequence is $\sin n.$ Is the sequence eventually monotone, and if so, is it increasing or decreasing?"
  answer="not eventually monotone"
  hint="Compare each term with the one after it, for large $n$ as well as small."
>}}
eventually increasing
eventually decreasing
not eventually monotone
{{< /multiplechoice >}}

{{< multiplechoice
  question="The $n\text{th}$ term of a sequence is $\tan n.$ Is the sequence bounded?"
  answer="not bounded"
  hint="Look for one number that no term exceeds and one that no term falls below."
>}}
bounded
not bounded
{{< /multiplechoice >}}

{{< multiplechoice
  question="The $n\text{th}$ term of a sequence is $\tan n.$ Is the sequence eventually monotone, and if so, is it increasing or decreasing?"
  answer="not eventually monotone"
  hint="Compare each term with the one after it, for large $n$ as well as small."
>}}
eventually increasing
eventually decreasing
not eventually monotone
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the sequence defined as follows: $a_1=3,$ $a_n=\sqrt{2a_{n-1}},$ $n=2,3,\ldots.$ Does the sequence converge or diverge?"
  answer="converges"
  hint="Compute several terms, and check whether the sequence is monotone and whether it is bounded."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence defined by $a_1=3,$ $a_n=\sqrt{2a_{n-1}},$ $n=2,3,\ldots$ converges. Enter its limit."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Take the limit of both sides of the recurrence relation, and solve the equation that results."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider the sequence $a_n=(2n)^{1/n}-n^{1/n}.$ Does the sequence converge or diverge?"
  answer="converges"
  hint="Try a limit you already know, L’Hôpital’s rule, the Squeeze Theorem, or the ratio of consecutive terms, and see whether the terms approach one finite number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $a_n=(2n)^{1/n}-n^{1/n}$ converges. Enter its limit."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Write $(2n)^{1/n}$ as a product, and find the limits of $2^{1/n}$ and $n^{1/n}$ separately."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider the sequence $a_n=\tfrac{(-1)^n(3n+2)}{5n}.$ Does the sequence converge or diverge?"
  answer="diverges"
  hint="Try a limit you already know, L’Hôpital’s rule, the Squeeze Theorem, or the ratio of consecutive terms, and see whether the terms approach one finite number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the sequence $a_n=\left(1-\tfrac{2}{n}\right)^n.$ Does the sequence converge or diverge?"
  answer="converges"
  hint="Try a limit you already know, L’Hôpital’s rule, the Squeeze Theorem, or the ratio of consecutive terms, and see whether the terms approach one finite number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $a_n=\left(1-\tfrac{2}{n}\right)^n$ converges. Enter its exact limit."
  answer="e^{-2}"
  answerForm="exact"
  answerDisplay="$e^{-2}$"
  hint="Take the natural logarithm of the related function, and use L’Hôpital’s rule."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider the sequence $a_n=\tfrac{2^n+3^n}{4^n}.$ Does the sequence converge or diverge?"
  answer="converges"
  hint="Try a limit you already know, L’Hôpital’s rule, the Squeeze Theorem, or the ratio of consecutive terms, and see whether the terms approach one finite number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $a_n=\tfrac{2^n+3^n}{4^n}$ converges. Enter its limit."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Split the fraction into two geometric sequences."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider the sequence $a_n=\tfrac{7^n}{5^n+n^3}.$ Does the sequence converge or diverge?"
  answer="diverges"
  hint="Try a limit you already know, L’Hôpital’s rule, the Squeeze Theorem, or the ratio of consecutive terms, and see whether the terms approach one finite number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the sequence $a_n=\tfrac{(n!)^2}{(2n)!}.$ Does the sequence converge or diverge?"
  answer="converges"
  hint="Try a limit you already know, L’Hôpital’s rule, the Squeeze Theorem, or the ratio of consecutive terms, and see whether the terms approach one finite number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence $a_n=\tfrac{(n!)^2}{(2n)!}$ converges. Enter its limit."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Simplify the ratio of each term to the one before it, and find a constant that the ratio never exceeds."
>}}
{{< /followup >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 5.1: Sequences](https://openstax.org/books/calculus-volume-2/pages/5-1-sequences) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source graphs are recreated as apfigure specs on the source windows, the curve the source draws without a formula is fitted to one, and the photographs of a sunflower and the Parthenon in the student project are omitted with their captions and the references to them. In the graph of a continuous function the label of the first tick mark is corrected, and in the graph for the Squeeze Theorem the labels of the top and bottom rows are exchanged. In graph (d) of the four sequences the fifth point, which the source draws too close to the axis, stands at its labeled height. Cross-references to numbered figures and examples are reworded to name the thing or point to it in place, and the one to the graphs of two divergent sequences, which the source links to a different figure, is corrected. The two loan questions state the order of interest and payment, which the source leaves out. The variable under the growth of $r^x$ and the first index of the recurrence relation in the second Monotone Convergence Theorem sequence are corrected; a missing parenthesis in $\{(1/4)^n\},$ a missing period in the first example, and a comma after the listed terms in the last example are supplied; two periods printed for multiplication are dots; and the letter o in the first subscript of the student project is a zero. Each checkpoint is an interactive component: a checkpoint that asks for convergence and a limit asks first whether the sequence converges and then, where it does, for the limit. The checkpoint on the Monotone Convergence Theorem collects the limit alone; the argument that the sequence converges is not asked. Selected end-of-section exercises are adapted into interactive practice in the same way. The exercise on $1+(-1)^n$ asks for the terms, where the source’s answer describes them in words. The plots are not collected as answers, the technology marker is dropped, and in the first plotting exercise the first index of the rule is corrected. Of the Newton’s method exercises, the formula for the next term and the smallest $n$ that gives four decimal places are not asked. The fish exercise gives its model and does not ask for the explanation of it, and the exercise on binary digits has two subscripts in its rule corrected and asks for the first six digits. The exercise that needs a random bit generator is not asked. Two of the questions on whether a sequence converges were written for this page. Instructions on how to enter or round an answer are added. In the exercise on the fish, “pond” is changed to “lake,” the word its first sentence uses.</small>
