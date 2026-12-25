---
title: Review of Functions
description: >-
  Function notation, domain and range in set-builder and interval notation,
  representing functions by tables, graphs, and formulas, zeros and
  intercepts, combining and composing functions, and symmetry — adapted from
  OpenStax Calculus Volume 1, Section 1.1.
source_section: "1.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use functional notation to evaluate a function.
- Determine the domain and range of a function.
- Draw the graph of a function.
- Find the zeros of a function.
- Recognize a function from a table of values.
- Make new functions from two or more given functions.
- Describe the symmetry properties of a function.
{{< /callout >}}

In this section, we provide a formal definition of a function and examine several ways in which functions are represented—namely, through tables, formulas, and graphs. We study formal notation and terms related to functions. We also define composition of functions and symmetry properties. Most of this material will be a review for you, but it serves as a handy reference to remind you of some of the algebraic techniques useful for working with functions.

## Functions

Given two sets $A$ and $B,$ a set with elements that are ordered pairs $(x,y),$ where $x$ is an element of $A$ and $y$ is an element of $B,$ is a relation from $A$ to $B.$ A relation from $A$ to $B$ defines a relationship between those two sets. A function is a special type of relation in which each element of the first set is related to exactly one element of the second set. The element of the first set is called the *input*; the element of the second set is called the *output*. Functions are used all the time in mathematics to describe relationships between two sets. For any function, when we know the input, the output is determined, so we say that the output is a function of the input. For example, the area of a square is determined by its side length, so we say that the area (the output) is a function of its side length (the input). The velocity of a ball thrown in the air can be described as a function of the amount of time the ball is in the air. The cost of mailing a package is a function of the weight of the package. Since functions have so many uses, it is important to have precise definitions and terminology to study them.

{{< callout type="info" >}}
**Definition.** A **function** $f$ consists of a set of inputs, a set of outputs, and a rule for assigning each input to exactly one output. The set of inputs is called the **domain** of the function. The set of outputs is called the **range** of the function.
{{< /callout >}}

For example, consider the function $f,$ where the domain is the set of all real numbers and the rule is to square the input. Then, the input $x=3$ is assigned to the output $3^2=9.$ Since every nonnegative real number has a real-value square root, every nonnegative number is an element of the range of this function. Since there is no real number with a square that is negative, the negative real numbers are not elements of the range. We conclude that the range is the set of nonnegative real numbers.

For a general function $f$ with domain $D,$ we often use $x$ to denote the input and $y$ to denote the output associated with $x.$ When doing so, we refer to $x$ as the **independent variable** and $y$ as the **dependent variable**, because it depends on $x.$ Using function notation, we write $y=f(x),$ and we read this equation as “$y$ equals $f$ of $x.$” For the squaring function described earlier, we write $f(x)=x^2.$

The concept of a function can be visualized using the three figures below.

{{< apfigure kind="figure" >}}
{"ariaLabel":"An input and output diagram. The text Input, x, on the left has an arrow pointing to a box labeled Function, and an arrow leaves the box pointing to the text Output, f(x), on the right.","polygons":[{"points":[[0,0],[3,0],[3,2.2],[0,2.2]],"fill":true}],"segments":[{"from":[-1.5,1.1],"to":[-0.15,1.1],"arrow":true},{"from":[3.15,1.1],"to":[4.5,1.1],"arrow":true}],"texts":[{"at":[1.5,0.95],"text":"Function","anchor":"middle"},{"at":[-2.3,1.3],"text":"Input","anchor":"middle"},{"at":[-2.3,0.6],"text":"x","italic":true,"anchor":"middle"},{"at":[5.4,1.3],"text":"Output","anchor":"middle"},{"at":[5.4,0.6],"text":"f(x)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*A function can be visualized as an input/output device.*

{{< apfigure kind="figure" >}}
{"ariaLabel":"A mapping diagram. A rounded box labeled Domain holds 1, 2, 3, and 4; a rounded box labeled Range holds 2, 4, and 6; a curved arrow labeled f runs over the top from the domain box to the range box. Arrows go from 1 to 6, from 2 to 4, from 3 to 2, and from 4 to 2.","polygons":[{"points":[[2.4,4.15],[2.3994,4.1728],[2.3977,4.1955],[2.3948,4.2181],[2.3908,4.2406],[2.3856,4.2628],[2.3794,4.2847],[2.372,4.3063],[2.3635,4.3275],[2.354,4.3482],[2.3435,4.3684],[2.3319,4.388],[2.3193,4.4071],[2.3058,4.4254],[2.2914,4.4431],[2.2762,4.46],[2.26,4.4762],[2.2431,4.4914],[2.2254,4.5058],[2.2071,4.5193],[2.188,4.5319],[2.1684,4.5435],[2.1482,4.554],[2.1275,4.5635],[2.1063,4.572],[2.0847,4.5794],[2.0628,4.5856],[2.0406,4.5908],[2.0181,4.5948],[1.9955,4.5977],[1.9728,4.5994],[1.95,4.6],[0.45,4.6],[0.4272,4.5994],[0.4045,4.5977],[0.3819,4.5948],[0.3594,4.5908],[0.3372,4.5856],[0.3153,4.5794],[0.2937,4.572],[0.2725,4.5635],[0.2518,4.554],[0.2316,4.5435],[0.212,4.5319],[0.1929,4.5193],[0.1746,4.5058],[0.1569,4.4914],[0.14,4.4762],[0.1238,4.46],[0.1086,4.4431],[0.0942,4.4254],[0.0807,4.4071],[0.0681,4.388],[0.0565,4.3684],[0.046,4.3482],[0.0365,4.3275],[0.028,4.3063],[0.0206,4.2847],[0.0144,4.2628],[0.0092,4.2406],[0.0052,4.2181],[0.0023,4.1955],[0.0006,4.1728],[0.0,4.15],[0.0,0.45],[0.0006,0.4272],[0.0023,0.4045],[0.0052,0.3819],[0.0092,0.3594],[0.0144,0.3372],[0.0206,0.3153],[0.028,0.2937],[0.0365,0.2725],[0.046,0.2518],[0.0565,0.2316],[0.0681,0.212],[0.0807,0.1929],[0.0942,0.1746],[0.1086,0.1569],[0.1238,0.14],[0.14,0.1238],[0.1569,0.1086],[0.1746,0.0942],[0.1929,0.0807],[0.212,0.0681],[0.2316,0.0565],[0.2518,0.046],[0.2725,0.0365],[0.2937,0.028],[0.3153,0.0206],[0.3372,0.0144],[0.3594,0.0092],[0.3819,0.0052],[0.4045,0.0023],[0.4272,0.0006],[0.45,0.0],[1.95,0.0],[1.9728,0.0006],[1.9955,0.0023],[2.0181,0.0052],[2.0406,0.0092],[2.0628,0.0144],[2.0847,0.0206],[2.1063,0.028],[2.1275,0.0365],[2.1482,0.046],[2.1684,0.0565],[2.188,0.0681],[2.2071,0.0807],[2.2254,0.0942],[2.2431,0.1086],[2.26,0.1238],[2.2762,0.14],[2.2914,0.1569],[2.3058,0.1746],[2.3193,0.1929],[2.3319,0.212],[2.3435,0.2316],[2.354,0.2518],[2.3635,0.2725],[2.372,0.2937],[2.3794,0.3153],[2.3856,0.3372],[2.3908,0.3594],[2.3948,0.3819],[2.3977,0.4045],[2.3994,0.4272],[2.4,0.45]],"fill":true},{"points":[[7.8,4.15],[7.7994,4.1728],[7.7977,4.1955],[7.7948,4.2181],[7.7908,4.2406],[7.7856,4.2628],[7.7794,4.2847],[7.772,4.3063],[7.7635,4.3275],[7.754,4.3482],[7.7435,4.3684],[7.7319,4.388],[7.7193,4.4071],[7.7058,4.4254],[7.6914,4.4431],[7.6762,4.46],[7.66,4.4762],[7.6431,4.4914],[7.6254,4.5058],[7.6071,4.5193],[7.588,4.5319],[7.5684,4.5435],[7.5482,4.554],[7.5275,4.5635],[7.5063,4.572],[7.4847,4.5794],[7.4628,4.5856],[7.4406,4.5908],[7.4181,4.5948],[7.3955,4.5977],[7.3728,4.5994],[7.35,4.6],[5.85,4.6],[5.8272,4.5994],[5.8045,4.5977],[5.7819,4.5948],[5.7594,4.5908],[5.7372,4.5856],[5.7153,4.5794],[5.6937,4.572],[5.6725,4.5635],[5.6518,4.554],[5.6316,4.5435],[5.612,4.5319],[5.5929,4.5193],[5.5746,4.5058],[5.5569,4.4914],[5.54,4.4762],[5.5238,4.46],[5.5086,4.4431],[5.4942,4.4254],[5.4807,4.4071],[5.4681,4.388],[5.4565,4.3684],[5.446,4.3482],[5.4365,4.3275],[5.428,4.3063],[5.4206,4.2847],[5.4144,4.2628],[5.4092,4.2406],[5.4052,4.2181],[5.4023,4.1955],[5.4006,4.1728],[5.4,4.15],[5.4,0.45],[5.4006,0.4272],[5.4023,0.4045],[5.4052,0.3819],[5.4092,0.3594],[5.4144,0.3372],[5.4206,0.3153],[5.428,0.2937],[5.4365,0.2725],[5.446,0.2518],[5.4565,0.2316],[5.4681,0.212],[5.4807,0.1929],[5.4942,0.1746],[5.5086,0.1569],[5.5238,0.14],[5.54,0.1238],[5.5569,0.1086],[5.5746,0.0942],[5.5929,0.0807],[5.612,0.0681],[5.6316,0.0565],[5.6518,0.046],[5.6725,0.0365],[5.6937,0.028],[5.7153,0.0206],[5.7372,0.0144],[5.7594,0.0092],[5.7819,0.0052],[5.8045,0.0023],[5.8272,0.0006],[5.85,0.0],[7.35,0.0],[7.3728,0.0006],[7.3955,0.0023],[7.4181,0.0052],[7.4406,0.0092],[7.4628,0.0144],[7.4847,0.0206],[7.5063,0.028],[7.5275,0.0365],[7.5482,0.046],[7.5684,0.0565],[7.588,0.0681],[7.6071,0.0807],[7.6254,0.0942],[7.6431,0.1086],[7.66,0.1238],[7.6762,0.14],[7.6914,0.1569],[7.7058,0.1746],[7.7193,0.1929],[7.7319,0.212],[7.7435,0.2316],[7.754,0.2518],[7.7635,0.2725],[7.772,0.2937],[7.7794,0.3153],[7.7856,0.3372],[7.7908,0.3594],[7.7948,0.3819],[7.7977,0.4045],[7.7994,0.4272],[7.8,0.45]],"fill":true}],"circles":[{"at":[3.9,3.4932],"r":2.0568,"from":55.461,"to":132.895}],"texts":[{"at":[1.2,3.65],"text":"1","anchor":"middle"},{"at":[1.2,2.65],"text":"2","anchor":"middle"},{"at":[1.2,1.65],"text":"3","anchor":"middle"},{"at":[1.2,0.65],"text":"4","anchor":"middle"},{"at":[6.6,3.35],"text":"2","anchor":"middle"},{"at":[6.6,2.35],"text":"4","anchor":"middle"},{"at":[6.6,1.35],"text":"6","anchor":"middle"},{"at":[1.2,-0.75],"text":"Domain","anchor":"middle"},{"at":[6.6,-0.75],"text":"Range","anchor":"middle"},{"at":[3.9,5.85],"text":"f","italic":true,"anchor":"middle"}],"segments":[{"from":[1.6,3.8],"to":[6.1,1.55],"arrow":true},{"from":[1.6,2.8],"to":[6.1,2.5],"arrow":true},{"from":[1.6,1.8],"to":[6.1,3.4],"arrow":true},{"from":[1.6,0.8],"to":[6.1,3.3],"arrow":true},{"from":[5.0661,5.1875],"to":[5.3,5.0],"arrow":true}]}
{{< /apfigure >}}

*A function maps every element in the domain to exactly one element in the range. Although each input can be sent to only one output, two different inputs can be sent to the same output.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with three plotted points: (1, 2), labeled (1, f(1)) = (1, 2); (2, 1), labeled (2, f(2)) = (2, 1); and (3, 2), labeled (3, f(3)) = (3, 2). The x-axis is the independent variable and the y-axis is the dependent variable y = f(x). Text below the x-axis reads Domain = {1, 2, 3}, and text beside the y-axis reads Range = {1, 2}.","xMin":-0.2,"xMax":5.4,"yMin":-0.2,"yMax":4.6,"unit":34,"grid":false,"tickLabels":true,"xLabel":"x","yLabel":"y = f(x)","points":[{"at":[1,2],"label":"(1, \\mathit{f}(1)) = (1, 2)","labelSide":"ne"},{"at":[2,1],"label":"(2, \\mathit{f}(2)) = (2, 1)","labelSide":"e"},{"at":[3,2],"label":"(3, \\mathit{f}(3)) = (3, 2)","labelSide":"e"}],"texts":[{"at":[2.7,-0.95],"text":"Domain = {1, 2, 3}","anchor":"middle"},{"at":[-0.55,1.5],"text":"Range = {1, 2}","anchor":"end"},{"at":[0.15,4.05],"text":"Dependent variable"},{"at":[5.4,-1.65],"text":"Independent variable","anchor":"end"}]}
{{< /apfigure >}}

*In this case, a graph of a function $f$ has a domain of $\{1,2,3\}$ and a range of $\{1,2\}.$ The independent variable is $x$ and the dependent variable is $y.$*

Visit this [applet link](http://www.openstax.org/l/grapherrors) to see more about graphs of functions.

We can also visualize a function by plotting points $(x,y)$ in the coordinate plane where $y=f(x).$ The **graph of a function** is the set of all these points. For example, consider the function $f,$ where the domain is the set $D=\{1,2,3\}$ and the rule is $f(x)=3-x.$ In the graph below, we plot a graph of this function.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with three plotted points, (1, 2), (2, 1), and (3, 0). Text below the x-axis reads Domain = {1, 2, 3}, and text beside the y-axis reads Range = {0, 1, 2}.","xMin":-0.2,"xMax":5.4,"yMin":-0.2,"yMax":4.6,"unit":30,"grid":false,"tickLabels":true,"points":[{"at":[1,2],"label":"(1, 2)"},{"at":[2,1],"label":"(2, 1)"},{"at":[3,0],"label":"(3, 0)","labelSide":"ne"}],"texts":[{"at":[2.7,-1.05],"text":"Domain = {1, 2, 3}","anchor":"middle"},{"at":[-0.6,3.4],"text":"Range = {0, 1, 2}","anchor":"end"}]}
{{< /apfigure >}}

*Here we see a graph of the function $f$ with domain $\{1,2,3\}$ and rule $f(x)=3-x.$ The graph consists of the points $(x,f(x))$ for all $x$ in the domain.*

Every function has a domain. However, sometimes a function is described by an equation, as in $f(x)=x^2,$ with no specific domain given. In this case, the domain is taken to be the set of all real numbers, $x,$ for which $f(x)$ is a real number. For example, since any real number can be squared, if no other domain is specified, we consider the domain of $f(x)=x^2$ to be the set of all real numbers. On the other hand, the square root function $f(x)=\sqrt{x}$ gives a real output only if $x$ is nonnegative. Therefore, the domain of the function $f(x)=\sqrt{x}$ is the set of nonnegative real numbers, sometimes called the *natural domain*.

For the functions $f(x)=x^2$ and $f(x)=\sqrt{x},$ the domains are sets with an infinite number of elements. Clearly we cannot list all these elements. When describing a set with an infinite number of elements, it is often helpful to use set-builder or interval notation. When using set-builder notation to describe a subset of all real numbers, denoted $\mathbb{R},$ we write

$$\{x\mid x\text{ has some property}\}.$$

We read this as the set of real numbers $x$ such that $x$ has some property. For example, if we were interested in the set of real numbers that are greater than one but less than five, we could denote this set using set-builder notation by writing

$$\{x\mid 1<x<5\}.$$

A set such as this, which contains all numbers greater than $a$ and less than $b,$ can also be denoted using the interval notation $(a,b).$ Therefore,

$$(1,5)=\{x\mid 1<x<5\}.$$

The numbers $1$ and $5$ are called the *endpoints* of this set. If we want to consider the set that includes the endpoints, we would denote this set by writing

$$[1,5]=\{x\mid 1\le x\le5\}.$$

We can use similar notation if we want to include one of the endpoints, but not the other. To denote the set of nonnegative real numbers, we would use the set-builder notation

$$\{x\mid 0\le x\}.$$

The smallest number in this set is zero, but this set does not have a largest number. Using interval notation, we would use the symbol $\infty,$ which refers to positive infinity, and we would write the set as

$$[0,\infty)=\{x\mid 0\le x\}.$$

It is important to note that $\infty$ is not a real number. It is used symbolically here to indicate that this set includes all real numbers greater than or equal to zero. Similarly, if we wanted to describe the set of all nonpositive numbers, we could write

$$(-\infty,0]=\{x\mid x\le0\}.$$

Here, the notation $-\infty$ refers to negative infinity, and it indicates that we are including all numbers less than or equal to zero, no matter how small. The set

$$(-\infty,\infty)=\{x\mid x\text{ is any real number}\}$$

refers to the set of all real numbers.

Some functions are defined using different equations for different parts of their domain. These types of functions are known as *piecewise-defined functions*. For example, suppose we want to define a function $f$ with a domain that is the set of all real numbers such that $f(x)=3x+1$ for $x\ge2$ and $f(x)=x^2$ for $x<2.$ We denote this function by writing

$$f(x)=\begin{cases}3x+1 & x\ge2\\ x^2 & x<2\end{cases}.$$

When evaluating this function for an input $x,$ the equation to use depends on whether $x\ge2$ or $x<2.$ For example, since $5>2,$ we use the fact that $f(x)=3x+1$ for $x\ge2$ and see that $f(5)=3(5)+1=16.$ On the other hand, for $x=-1,$ we use the fact that $f(x)=x^2$ for $x<2$ and see that $f(-1)=1.$

### Example: Evaluating Functions

For the function $f(x)=3x^2+2x-1,$ evaluate

a. $f(-2)$

b. $f(\sqrt{2})$

c. $f(a+h)$

**Solution**

Substitute the given value for $x$ in the formula for $f(x).$

a. $f(-2)=3(-2)^2+2(-2)-1=12-4-1=7$

b. $f(\sqrt{2})=3(\sqrt{2})^2+2\sqrt{2}-1=6+2\sqrt{2}-1=5+2\sqrt{2}$

c.

$$\begin{aligned}f(a+h)=3(a+h)^2+2(a+h)-1&=3(a^2+2ah+h^2)+2a+2h-1\\&=3a^2+6ah+3h^2+2a+2h-1\end{aligned}$$

{{< fillin
  question="For $f(x)=x^2-3x+5,$ evaluate $f(1).$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$f(1)=3$"
  hint="Substitute $1$ for $x$ in the formula for $f(x).$"
>}}

{{< fillin
  question="For $f(x)=x^2-3x+5,$ evaluate $f(a+h).$ Expand and combine like terms."
  answer="a^2+2ah+h^2-3a-3h+5"
  answerForm="expanded distributed no-like-terms"
  answerDisplay="$f(a+h)=a^2+2ah+h^2-3a-3h+5$"
  hint="Substitute $a+h$ for $x$ in the formula for $f(x),$ then multiply out $(a+h)^2$ and $-3(a+h).$"
>}}

### Example: Finding Domain and Range

For each of the following functions, determine the i. domain and ii. range.

a. $f(x)=(x-4)^2+5$

b. $f(x)=\sqrt{3x+2}-1$

c. $f(x)=\tfrac{3}{x-2}$

**Solution**

a. Consider $f(x)=(x-4)^2+5.$

i. Since $f(x)=(x-4)^2+5$ is a real number for any real number $x,$ the domain of $f$ is the interval $(-\infty,\infty).$

ii. Since $(x-4)^2\ge0,$ we know $f(x)=(x-4)^2+5\ge5.$ Therefore, the range must be a subset of $\{y\mid y\ge5\}.$ To show that every element in this set is in the range, we need to show that for a given $y$ in that set, there is a real number $x$ such that $f(x)=(x-4)^2+5=y.$ Solving this equation for $x,$ we see that we need $x$ such that

$$(x-4)^2=y-5.$$

This equation is satisfied as long as there exists a real number $x$ such that

$$x-4=\pm\sqrt{y-5}.$$

Since $y\ge5,$ the square root is well-defined. We conclude that for $x=4\pm\sqrt{y-5},$ $f(x)=y,$ and therefore the range is $\{y\mid y\ge5\}.$

b. Consider $f(x)=\sqrt{3x+2}-1.$

i. To find the domain of $f,$ we need the expression $3x+2\ge0.$ Solving this inequality, we conclude that the domain is $\{x\mid x\ge-2/3\}.$

ii. To find the range of $f,$ we note that since $\sqrt{3x+2}\ge0,$ $f(x)=\sqrt{3x+2}-1\ge-1.$ Therefore, the range of $f$ must be a subset of the set $\{y\mid y\ge-1\}.$ To show that every element in this set is in the range of $f,$ we need to show that for all $y$ in this set, there exists a real number $x$ in the domain such that $f(x)=y.$ Let $y\ge-1.$ Then, $f(x)=y$ if and only if

$$\sqrt{3x+2}-1=y.$$

Solving this equation for $x,$ we see that $x$ must solve the equation

$$\sqrt{3x+2}=y+1.$$

Since $y\ge-1,$ such an $x$ could exist. Squaring both sides of this equation, we have $3x+2=(y+1)^2.$ Therefore, we need

$$3x=(y+1)^2-2,$$

which implies

$$x=\tfrac{1}{3}(y+1)^2-\tfrac{2}{3}.$$

We just need to verify that $x$ is in the domain of $f.$ Since the domain of $f$ consists of all real numbers greater than or equal to $-2/3,$ and

$$\tfrac{1}{3}(y+1)^2-\tfrac{2}{3}\ge-\tfrac{2}{3},$$

there does exist an $x$ in the domain of $f.$ We conclude that the range of $f$ is $\{y\mid y\ge-1\}.$

c. Consider $f(x)=3/(x-2).$

i. Since $3/(x-2)$ is defined when the denominator is nonzero, the domain is $\{x\mid x\ne2\}.$

ii. To find the range of $f,$ we need to find the values of $y$ such that there exists a real number $x$ in the domain with the property that

$$\tfrac{3}{x-2}=y.$$

Solving this equation for $x,$ we find that

$$x=\tfrac{3}{y}+2.$$

Therefore, as long as $y\ne0,$ there exists a real number $x$ in the domain such that $f(x)=y.$ Thus, the range is $\{y\mid y\ne0\}.$

{{< fillin
  question="Find the domain and range for $f(x)=\sqrt{4-2x}+5.$ Enter the domain in interval notation."
  answer="(-\infty,2]"
  answerForm="decimal"
  answerDisplay="Domain $=(-\infty,2]=\{x\mid x\le2\}$"
  hint="Use $4-2x\ge0.$"
>}}

{{< fillin
  question="Find the domain and range for $f(x)=\sqrt{4-2x}+5.$ Enter the range in interval notation."
  answer="[5,\infty)"
  answerForm="decimal"
  answerDisplay="Range $=[5,\infty)=\{y\mid y\ge5\}$"
  hint="Find the smallest value $\sqrt{4-2x}$ can take, then add $5.$"
>}}

## Representing Functions

Typically, a function is represented using one or more of the following tools:

- A table
- A graph
- A formula

We can identify a function in each form, but we can also use them together. For instance, we can plot on a graph the values from a table or create a table from a formula.

## Tables

Functions described using a **table of values** arise frequently in real-world applications. Consider the following simple example. We can describe temperature on a given day as a function of time of day. Suppose we record the temperature every hour for a 24-hour period starting at midnight. We let our input variable $x$ be the time after midnight, measured in hours, and the output variable $y$ be the temperature $x$ hours after midnight, measured in degrees Fahrenheit. We record our data in the table below.

| Hours after Midnight | Temperature (°F) | Hours after Midnight | Temperature (°F) |
| :--- | :--- | :--- | :--- |
| 0 | 58 | 12 | 84 |
| 1 | 54 | 13 | 85 |
| 2 | 53 | 14 | 85 |
| 3 | 52 | 15 | 83 |
| 4 | 52 | 16 | 82 |
| 5 | 55 | 17 | 80 |
| 6 | 60 | 18 | 77 |
| 7 | 64 | 19 | 74 |
| 8 | 72 | 20 | 69 |
| 9 | 75 | 21 | 65 |
| 10 | 78 | 22 | 60 |
| 11 | 80 | 23 | 58 |

*Temperature as a Function of Time of Day*

We can see from the table that temperature is a function of time, and the temperature decreases, then increases, and then decreases again. However, we cannot get a clear picture of the behavior of the function without graphing it.

## Graphs

Given a function $f$ described by a table, we can provide a visual picture of the function in the form of a graph. Graphing the temperatures listed in the table above can give us a better idea of their fluctuation throughout the day. The graph below shows the plot of the temperature function.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A plot of 24 points, the temperature in degrees Fahrenheit against hours after midnight from 0 to 23. The temperature starts at 58, falls to a low of 52 at hours 3 and 4, rises to a high of 85 at hours 13 and 14, and falls back to 58 at hour 23. The vertical axis starts at 45.","xMin":-0.6,"xMax":25,"yMin":45,"yMax":90,"xUnit":10,"yUnit":5,"grid":false,"tickLabels":true,"xTickStep":4,"yTickStep":10,"texts":[{"at":[12,38],"text":"Hours after midnight","anchor":"middle"},{"at":[-3.2,74],"text":"Temperature (°F)","anchor":"end"}],"points":[{"at":[0,58]},{"at":[1,54]},{"at":[2,53]},{"at":[3,52]},{"at":[4,52]},{"at":[5,55]},{"at":[6,60]},{"at":[7,64]},{"at":[8,72]},{"at":[9,75]},{"at":[10,78]},{"at":[11,80]},{"at":[12,84]},{"at":[13,85]},{"at":[14,85]},{"at":[15,83]},{"at":[16,82]},{"at":[17,80]},{"at":[18,77]},{"at":[19,74]},{"at":[20,69]},{"at":[21,65]},{"at":[22,60]},{"at":[23,58]}]}
{{< /apfigure >}}

*The graph of the data from the table above shows temperature as a function of time.*

From the points plotted on the graph above, we can visualize the general shape of the graph. It is often useful to connect the dots in the graph, which represent the data from the table. In this example, although we cannot make any definitive conclusion regarding what the temperature was at any time for which the temperature was not recorded, given the number of data points collected and the pattern in these points, it is reasonable to suspect that the temperatures at other times followed a similar pattern, as we can see in the graph below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same 24 temperature points, joined in order by straight line segments: the temperature falls from 58 to a low of 52 at hours 3 and 4, rises to a high of 85 at hours 13 and 14, and falls back to 58 at hour 23.","xMin":-0.6,"xMax":25,"yMin":45,"yMax":90,"xUnit":10,"yUnit":5,"grid":false,"tickLabels":true,"xTickStep":4,"yTickStep":10,"texts":[{"at":[12,38],"text":"Hours after midnight","anchor":"middle"},{"at":[-3.2,74],"text":"Temperature (°F)","anchor":"end"}],"points":[{"at":[0,58]},{"at":[1,54]},{"at":[2,53]},{"at":[3,52]},{"at":[4,52]},{"at":[5,55]},{"at":[6,60]},{"at":[7,64]},{"at":[8,72]},{"at":[9,75]},{"at":[10,78]},{"at":[11,80]},{"at":[12,84]},{"at":[13,85]},{"at":[14,85]},{"at":[15,83]},{"at":[16,82]},{"at":[17,80]},{"at":[18,77]},{"at":[19,74]},{"at":[20,69]},{"at":[21,65]},{"at":[22,60]},{"at":[23,58]}],"polylines":[{"through":[[0,58],[1,54],[2,53],[3,52],[4,52],[5,55],[6,60],[7,64],[8,72],[9,75],[10,78],[11,80],[12,84],[13,85],[14,85],[15,83],[16,82],[17,80],[18,77],[19,74],[20,69],[21,65],[22,60],[23,58]]}]}
{{< /apfigure >}}

*Connecting the dots in the previous graph shows the general pattern of the data.*

## Algebraic Formulas

Sometimes we are not given the values of a function in table form, rather we are given the values in an explicit formula. Formulas arise in many applications. For example, the area of a circle of radius $r$ is given by the formula $A(r)=\pi r^2.$ When an object is thrown upward from the ground with an initial velocity $v_0$ ft/s, its height above the ground from the time it is thrown until it hits the ground is given by the formula $s(t)=-16t^2+v_0t.$ When $P$ dollars are invested in an account at an annual interest rate $r$ compounded continuously, the amount of money after $t$ years is given by the formula $A(t)=Pe^{rt}.$ Algebraic formulas are important tools to calculate function values. Often we also represent these functions visually in graph form.

Given an algebraic formula for a function $f,$ the graph of $f$ is the set of points $(x,f(x)),$ where $x$ is in the domain of $f$ and $f(x)$ is in the range. To graph a function given by a formula, it is helpful to begin by using the formula to create a table of inputs and outputs. If the domain of $f$ consists of an infinite number of values, we cannot list all of them, but because listing some of the inputs and outputs can be very useful, it is often a good way to begin.

When creating a table of inputs and outputs, we typically check to determine whether zero is an output. Those values of $x$ where $f(x)=0$ are called the **zeros of a function**. For example, the zeros of $f(x)=x^2-4$ are $x=\pm2.$ The zeros determine where the graph of $f$ intersects the $x$-axis, which gives us more information about the shape of the graph of the function. The graph of a function may never intersect the $x$-axis, or it may intersect multiple (or even infinitely many) times.

Another point of interest is the $y$-intercept, if it exists. The $y$-intercept is given by $(0,f(0)).$

Since a function has exactly one output for each input, the graph of a function can have, at most, one $y$-intercept. If $x=0$ is in the domain of a function $f,$ then $f$ has exactly one $y$-intercept. If $x=0$ is not in the domain of $f,$ then $f$ has no $y$-intercept. Similarly, for any real number $c,$ if $c$ is in the domain of $f,$ there is exactly one output $f(c),$ and the line $x=c$ intersects the graph of $f$ exactly once. On the other hand, if $c$ is not in the domain of $f,$ $f(c)$ is not defined and the line $x=c$ does not intersect the graph of $f.$ This property is summarized in the **vertical line test**.

{{< callout type="info" >}}
**Rule: Vertical Line Test.** Given a function $f,$ every vertical line that may be drawn intersects the graph of $f$ no more than once. If any vertical line intersects a set of points more than once, the set of points does not represent a function.
{{< /callout >}}

We can use this test to determine whether a set of plotted points represents the graph of a function (see the two graphs below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (a), labeled y = f(x): a curve that falls steeply from the upper left, crosses the x-axis just left of the y-axis and the y-axis below the origin, dips to a low point, rises to a peak above the x-axis, dips to a second low point, and climbs steeply to the upper right. Two vertical lines, one near the first low point and one through the peak, each meet the curve at one plotted point, and a third plotted point sits where the curve crosses the y-axis.","caption":"(a)","xMin":-2,"xMax":8.2,"yMin":-4.6,"yMax":8.6,"unit":20,"grid":false,"polylines":[{"through":[[-1.4,5.589],[-1.325,4.89],[-1.25,4.335],[-1.174,3.869],[-1.099,3.458],[-1.024,3.075],[-0.949,2.708],[-0.874,2.346],[-0.798,1.988],[-0.723,1.632],[-0.648,1.281],[-0.573,0.938],[-0.497,0.606],[-0.422,0.288],[-0.347,-0.014],[-0.272,-0.297],[-0.197,-0.561],[-0.121,-0.805],[-0.046,-1.031],[0.029,-1.238],[0.104,-1.428],[0.179,-1.604],[0.255,-1.768],[0.33,-1.922],[0.405,-2.067],[0.48,-2.207],[0.555,-2.342],[0.631,-2.474],[0.706,-2.604],[0.781,-2.731],[0.856,-2.855],[0.932,-2.977],[1.007,-3.094],[1.082,-3.205],[1.157,-3.308],[1.232,-3.401],[1.308,-3.481],[1.383,-3.546],[1.458,-3.594],[1.533,-3.62],[1.608,-3.624],[1.684,-3.604],[1.759,-3.556],[1.834,-3.48],[1.909,-3.375],[1.984,-3.241],[2.06,-3.077],[2.135,-2.884],[2.21,-2.664],[2.285,-2.418],[2.361,-2.149],[2.436,-1.859],[2.511,-1.553],[2.586,-1.233],[2.661,-0.905],[2.737,-0.572],[2.812,-0.24],[2.887,0.086],[2.962,0.402],[3.037,0.703],[3.113,0.984],[3.188,1.241],[3.263,1.469],[3.338,1.665],[3.413,1.825],[3.489,1.947],[3.564,2.028],[3.639,2.069],[3.714,2.066],[3.789,2.022],[3.865,1.937],[3.94,1.811],[4.015,1.648],[4.09,1.45],[4.166,1.221],[4.241,0.965],[4.316,0.686],[4.391,0.389],[4.466,0.079],[4.542,-0.238],[4.617,-0.558],[4.692,-0.875],[4.767,-1.183],[4.842,-1.479],[4.918,-1.758],[4.993,-2.016],[5.068,-2.249],[5.143,-2.455],[5.218,-2.632],[5.294,-2.778],[5.369,-2.893],[5.444,-2.977],[5.519,-3.03],[5.595,-3.053],[5.67,-3.048],[5.745,-3.017],[5.82,-2.96],[5.895,-2.881],[5.971,-2.779],[6.046,-2.657],[6.121,-2.513],[6.196,-2.348],[6.271,-2.16],[6.347,-1.945],[6.422,-1.699],[6.497,-1.416],[6.572,-1.09],[6.647,-0.713],[6.723,-0.276],[6.798,0.227],[6.873,0.804],[6.948,1.458],[7.024,2.191],[7.099,2.996],[7.174,3.859],[7.249,4.755],[7.324,5.643],[7.4,6.463],[7.475,7.128],[7.55,7.523]]}],"segments":[{"from":[1.25,-4.4],"to":[1.25,8.3]},{"from":[3.875,-4.4],"to":[3.875,8.3]}],"points":[{"at":[0,-1.16]},{"at":[1.25,-3.421]},{"at":[3.875,1.922]}],"texts":[{"at":[4.6,4.1],"text":"y = f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (b), labeled y ≠ f(x): a curve that starts on the y-axis high above the x-axis, bulges to the right, swings back to the left across to just right of the y-axis near the x-axis, and then sweeps out to the right below the x-axis. Two vertical lines each meet the curve at three plotted points.","caption":"(b)","xMin":-0.6,"xMax":5,"yMin":-4.6,"yMax":8.6,"unit":20,"grid":false,"polylines":[{"through":[[4.143,-2.35],[3.57,-2.261],[3.081,-2.171],[2.665,-2.082],[2.314,-1.992],[2.017,-1.903],[1.768,-1.813],[1.56,-1.724],[1.387,-1.634],[1.243,-1.545],[1.124,-1.456],[1.026,-1.366],[0.946,-1.277],[0.88,-1.187],[0.825,-1.098],[0.781,-1.008],[0.745,-0.919],[0.716,-0.829],[0.692,-0.74],[0.674,-0.65],[0.66,-0.561],[0.65,-0.472],[0.643,-0.382],[0.64,-0.293],[0.641,-0.203],[0.646,-0.114],[0.655,-0.024],[0.668,0.065],[0.686,0.155],[0.708,0.244],[0.736,0.333],[0.768,0.423],[0.807,0.512],[0.852,0.602],[0.902,0.691],[0.959,0.781],[1.022,0.87],[1.091,0.96],[1.167,1.049],[1.249,1.139],[1.338,1.228],[1.432,1.317],[1.531,1.407],[1.637,1.496],[1.747,1.586],[1.861,1.675],[1.979,1.765],[2.101,1.854],[2.226,1.944],[2.352,2.033],[2.481,2.122],[2.61,2.212],[2.739,2.301],[2.867,2.391],[2.994,2.48],[3.119,2.57],[3.241,2.659],[3.36,2.749],[3.474,2.838],[3.584,2.928],[3.688,3.017],[3.785,3.106],[3.876,3.196],[3.96,3.285],[4.036,3.375],[4.105,3.464],[4.164,3.554],[4.216,3.643],[4.258,3.733],[4.292,3.822],[4.317,3.911],[4.333,4.001],[4.34,4.09],[4.34,4.18],[4.331,4.269],[4.314,4.359],[4.29,4.448],[4.259,4.538],[4.222,4.627],[4.179,4.717],[4.131,4.806],[4.078,4.895],[4.022,4.985],[3.963,5.074],[3.901,5.164],[3.837,5.253],[3.773,5.343],[3.707,5.432],[3.641,5.522],[3.574,5.611],[3.508,5.7],[3.442,5.79],[3.375,5.879],[3.307,5.969],[3.237,6.058],[3.165,6.148],[3.088,6.237],[3.006,6.327],[2.914,6.416],[2.812,6.506],[2.695,6.595],[2.559,6.684],[2.4,6.774],[2.213,6.863],[1.992,6.953],[1.729,7.042],[1.417,7.132],[1.048,7.221],[0.611,7.311],[0.095,7.4]]}],"segments":[{"from":[1.23,-4.4],"to":[1.23,8.3]},{"from":[3.81,-4.4],"to":[3.81,8.3]}],"points":[{"at":[1.23,-1.536]},{"at":[1.23,1.118]},{"at":[1.23,7.179]},{"at":[3.81,-2.3]},{"at":[3.81,3.13]},{"at":[3.81,5.291]}],"texts":[{"at":[1.6,4.1],"text":"y ≠ f(x)","italic":true}]}
{{< /apfigure >}}

*(a) The set of plotted points represents the graph of a function because every vertical line intersects the set of points, at most, once. (b) The set of plotted points does not represent the graph of a function because some vertical lines intersect the set of points more than once.*

### Example: Finding Zeros and $y$-Intercepts of a Function

Consider the function $f(x)=-4x+2.$

a. Find all zeros of $f.$

b. Find the $y$-intercept (if any).

c. Sketch a graph of $f.$

**Solution**

a. To find the zeros, solve $f(x)=-4x+2=0.$ We discover that $f$ has one zero at $x=1/2.$

b. The $y$-intercept is given by $(0,f(0))=(0,2).$

c. Given that $f$ is a linear function of the form $f(x)=mx+b$ that passes through the points $(1/2,0)$ and $(0,2),$ we can sketch the graph of $f$ (see the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = −4x + 2, a straight line falling steeply from upper left to lower right. Two points are marked on it: (0, 2) on the y-axis and (1/2, 0) on the x-axis.","xMin":-2.5,"xMax":5.5,"yMin":-2.5,"yMax":5.5,"unit":26,"grid":false,"segments":[{"from":[-0.8,5.2],"to":[1.1,-2.4]}],"points":[{"at":[0,2],"label":"(0, 2)","labelSide":"e"},{"at":[0.5,0],"label":"(1/2, 0)","labelSide":"e","labelNudge":[2,-12]}],"texts":[{"at":[0.3,3.7],"text":"f(x) = −4x + 2","italic":true}],"xMarks":[{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4},{"at":5}],"yMarks":[{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4},{"at":5}]}
{{< /apfigure >}}

*The function $f(x)=-4x+2$ is a line with $x$-intercept $(1/2,0)$ and $y$-intercept $(0,2).$*

### Example: Using Zeros and $y$-Intercepts to Sketch a Graph

Consider the function $f(x)=\sqrt{x+3}+1.$

a. Find all zeros of $f.$

b. Find the $y$-intercept (if any).

c. Sketch a graph of $f.$

**Solution**

a. To find the zeros, solve $\sqrt{x+3}+1=0.$ This equation implies $\sqrt{x+3}=-1.$ Since $\sqrt{x+3}\ge0$ for all $x,$ this equation has no solutions, and therefore $f$ has no zeros.

b. The $y$-intercept is given by $(0,f(0))=(0,\sqrt{3}+1).$

c. To graph this function, we make a table of values. Since we need $x+3\ge0,$ we need to choose values of $x\ge-3.$ We choose values that make the square-root function easy to evaluate.

| $x$ | $-3$ | $-2$ | $1$ |
| :--- | :--- | :--- | :--- |
| $f(x)$ | $1$ | $2$ | $3$ |

Making use of the table and knowing that, since the function is a square root, the graph of $f$ should be similar to the graph of $y=\sqrt{x},$ we sketch the graph (see the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √(x + 3) + 1, a curve starting at the point (−3, 1) and rising ever more slowly to the right. Points are marked at (−3, 1), (−2, 2), (0, 1 + √3), and (1, 3). The curve stays above the x-axis.","xMin":-4,"xMax":3,"yMin":-2.5,"yMax":4.5,"unit":30,"grid":false,"curves":[{"kind":"sqrt","h":-3,"k":1,"from":-3,"to":2.3}],"points":[{"at":[-3,1],"label":"(−3, 1)","labelSide":"s"},{"at":[-2,2],"label":"(−2, 2)","labelSide":"s"},{"at":[0,2.7320508],"label":"(0, 1 + √3)","labelSide":"nw"},{"at":[1,3],"label":"(1, 3)","labelSide":"s"}],"texts":[{"at":[0.9,4],"text":"f(x) = √(x + 3) + 1","italic":true}],"xMarks":[{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2}],"yMarks":[{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}]}
{{< /apfigure >}}

*The graph of $f(x)=\sqrt{x+3}+1$ has a $y$-intercept but no $x$-intercepts.*

{{< fillin
  question="Find the zeros of $f(x)=x^3-5x^2+6x.$ Enter the zeros separated by commas."
  answer="0,2,3"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$x=0,2,3$"
  hint="Factor the polynomial."
>}}

### Example: Finding the Height of a Free-Falling Object

If a ball is dropped from a height of $100$ ft, its height $s$ at time $t$ is given by the function $s(t)=-16t^2+100,$ where $s$ is measured in feet and $t$ is measured in seconds. The domain is restricted to the interval $[0,c],$ where $t=0$ is the time when the ball is dropped and $t=c$ is the time when the ball hits the ground.

a. Create a table showing the height $s(t)$ when $t=0,$ $0.5,$ $1,$ $1.5,$ $2,$ and $2.5.$ Using the data from the table, determine the domain for this function. That is, find the time $c$ when the ball hits the ground.

b. Sketch a graph of $s.$

**Solution**

a.

| $t$ | $0$ | $0.5$ | $1$ | $1.5$ | $2$ | $2.5$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $s(t)$ | $100$ | $96$ | $84$ | $64$ | $36$ | $0$ |

*Height $s$ as a Function of Time $t$*

Since the ball hits the ground when $t=2.5,$ the domain of this function is the interval $[0,2.5].$

b.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of s(t) = −16t² + 100 for t from 0 to 2.5, with time in seconds on the horizontal axis and height in feet on the vertical axis. The curve starts at (0, 100) and falls ever more steeply to (2.5, 0). Points are marked at t = 0, 0.5, 1, 1.5, 2, and 2.5.","xMin":-0.25,"xMax":3.3,"yMin":-8,"yMax":110,"xUnit":70,"yUnit":2.4,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":50,"xLabel":"t","yLabel":"s(t)","quadratics":[{"a":-16,"b":0,"c":100,"from":0,"to":2.5,"arrows":false}],"points":[{"at":[0,100]},{"at":[0.5,96]},{"at":[1,84]},{"at":[1.5,64]},{"at":[2,36]},{"at":[2.5,0]}],"texts":[{"at":[0.8,99],"text":"s(t) = −16t² + 100","italic":true},{"at":[1.5,-22],"text":"Time (s)","anchor":"middle"},{"at":[-0.45,25],"text":"Height (ft)","anchor":"end"}]}
{{< /apfigure >}}

Note that for this function and the function $f(x)=-4x+2$ graphed in the example on zeros and $y$-intercepts, the values of $f(x)$ are getting smaller as $x$ is getting larger. A function with this property is said to be decreasing. On the other hand, for the function $f(x)=\sqrt{x+3}+1$ graphed in the example that follows it, the values of $f(x)$ are getting larger as the values of $x$ are getting larger. A function with this property is said to be increasing. It is important to note, however, that a function can be increasing on some interval or intervals and decreasing over a different interval or intervals. For example, using our temperature function graphed earlier, we can see that the function is decreasing on the interval $(0,4),$ increasing on the interval $(4,14),$ and then decreasing on the interval $(14,23).$ We make the idea of a function increasing or decreasing over a particular interval more precise in the next definition.

{{< callout type="info" >}}
**Definition.** We say that a function $f$ is **increasing on the interval $I$** if for all $x_1,x_2\in I,$

$$f(x_1)\le f(x_2)\text{ when }x_1<x_2.$$

We say $f$ is strictly increasing on the interval $I$ if for all $x_1,x_2\in I,$

$$f(x_1)<f(x_2)\text{ when }x_1<x_2.$$

We say that a function $f$ is **decreasing on the interval $I$** if for all $x_1,x_2\in I,$

$$f(x_1)\ge f(x_2)\text{ if }x_1<x_2.$$

We say that a function $f$ is strictly decreasing on the interval $I$ if for all $x_1,x_2\in I,$

$$f(x_1)>f(x_2)\text{ if }x_1<x_2.$$
{{< /callout >}}

For example, the function $f(x)=3x$ is increasing on the interval $(-\infty,\infty)$ because $3x_1<3x_2$ whenever $x_1<x_2.$ On the other hand, the function $f(x)=-x^3$ is strictly decreasing on the interval $(-\infty,\infty)$ because $-x_1^3>-x_2^3$ whenever $x_1<x_2$ (see the graphs below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of f(x) = 3x, a straight line through the origin rising steeply from lower left to upper right.","caption":"(a)","xMin":-3.3,"xMax":5,"yMin":-6,"yMax":7.9,"unit":24,"grid":false,"segments":[{"from":[-1.85,-5.55],"to":[2.45,7.35]}],"texts":[{"at":[2.2,4.6],"text":"f(x) = 3x","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graph of f(x) = −x³, a curve falling from the upper left, flattening as it passes through the origin, and then falling steeply to the lower right.","caption":"(b)","xMin":-3.3,"xMax":5,"yMin":-6,"yMax":7.9,"unit":24,"grid":false,"cubics":[{"a":-1,"b":0,"c":0,"d":0,"from":-1.95,"to":1.78,"arrows":false}],"texts":[{"at":[2.0,-3.2],"text":"f(x) = −x³","italic":true}]}
{{< /apfigure >}}

*(a) The function $f(x)=3x$ is increasing on the interval $(-\infty,\infty).$ (b) The function $f(x)=-x^3$ is decreasing on the interval $(-\infty,\infty).$*

## Combining Functions

Now that we have reviewed the basic characteristics of functions, we can see what happens to these properties when we combine functions in different ways, using basic mathematical operations to create new functions. For example, if the cost for a company to manufacture $x$ items is described by the function $C(x)$ and the revenue created by the sale of $x$ items is described by the function $R(x),$ then the profit on the manufacture and sale of $x$ items is defined as $P(x)=R(x)-C(x).$ Using the difference between two functions, we created a new function.

Alternatively, we can create a new function by composing two functions. For example, given the functions $f(x)=x^2$ and $g(x)=3x+1,$ the composite function $f\circ g$ is defined such that

$$(f\circ g)(x)=f(g(x))=(g(x))^2=(3x+1)^2.$$

The composite function $g\circ f$ is defined such that

$$(g\circ f)(x)=g(f(x))=3f(x)+1=3x^2+1.$$

Note that these two new functions are different from each other.

## Combining Functions with Mathematical Operators

To combine functions using mathematical operators, we simply write the functions with the operator and simplify. Given two functions $f$ and $g,$ we can define four new functions:

$$\begin{array}{ll}(f+g)(x)=f(x)+g(x) & \qquad\textit{Sum}\\[4pt] (f-g)(x)=f(x)-g(x) & \qquad\textit{Difference}\\[4pt] (f\cdot g)(x)=f(x)g(x) & \qquad\textit{Product}\\[4pt] \left(\tfrac{f}{g}\right)(x)=\tfrac{f(x)}{g(x)}\text{ for }g(x)\ne0 & \qquad\textit{Quotient}\end{array}$$

### Example: Combining Functions Using Mathematical Operations

Given the functions $f(x)=2x-3$ and $g(x)=x^2-1,$ find each of the following functions and state its domain.

a. $(f+g)(x)$

b. $(f-g)(x)$

c. $(f\cdot g)(x)$

d. $\left(\tfrac{f}{g}\right)(x)$

**Solution**

a. $(f+g)(x)=(2x-3)+(x^2-1)=x^2+2x-4.$ The domain of this function is the interval $(-\infty,\infty).$

b. $(f-g)(x)=(2x-3)-(x^2-1)=-x^2+2x-2.$ The domain of this function is the interval $(-\infty,\infty).$

c. $(f\cdot g)(x)=(2x-3)(x^2-1)=2x^3-3x^2-2x+3.$ The domain of this function is the interval $(-\infty,\infty).$

d. $\left(\tfrac{f}{g}\right)(x)=\tfrac{2x-3}{x^2-1}.$ The domain of this function is $\{x\mid x\ne\pm1\}.$

{{< fillin
  question="For $f(x)=x^2+3$ and $g(x)=2x-5,$ find $(f/g)(x).$"
  answer="\frac{x^2+3}{2x-5}"
  answerForm="single-fraction reduced-fraction"
  answerDisplay="$\left(\tfrac{f}{g}\right)(x)=\tfrac{x^2+3}{2x-5}$"
  hint="The new function $(f/g)(x)$ is a quotient of two functions: write the formula for $f(x)$ over the formula for $g(x).$"
>}}

{{< fillin
  question="For $f(x)=x^2+3$ and $g(x)=2x-5,$ state the domain of $(f/g)(x).$ Enter the domain in interval notation."
  answer="(-\infty,\frac{5}{2})\cup(\frac{5}{2},\infty)"
  answerForm="lowest-terms"
  answerDisplay="$(-\infty,\tfrac{5}{2})\cup(\tfrac{5}{2},\infty)=\{x\mid x\ne\tfrac{5}{2}\}$"
  hint="The new function $(f/g)(x)$ is a quotient of two functions. For what values of $x$ is the denominator zero?"
>}}

## Function Composition

When we compose functions, we take a function of a function. For example, suppose the temperature $T$ on a given day is described as a function of time $t$ (measured in hours after midnight) as in the temperature table earlier in this section. Suppose the cost $C,$ to heat or cool a building for 1 hour, can be described as a function of the temperature $T.$ Combining these two functions, we can describe the cost of heating or cooling a building as a function of time by evaluating $C(T(t)).$ We have defined a new function, denoted $C\circ T,$ which is defined such that $(C\circ T)(t)=C(T(t))$ for all $t$ in the domain of $T.$ This new function is called a composite function. We note that since cost is a function of temperature and temperature is a function of time, it makes sense to define this new function $(C\circ T)(t).$ It does not make sense to consider $(T\circ C)(t),$ because temperature is not a function of cost.

{{< callout type="info" >}}
**Definition.** Consider the function $f$ with domain $A$ and range $B,$ and the function $g$ with domain $D$ and range $E.$ If $B$ is a subset of $D,$ then the **composite function** $(g\circ f)(x)$ is the function with domain $A$ such that

$$(g\circ f)(x)=g(f(x)).$$
{{< /callout >}}

A composite function $g\circ f$ can be viewed in two steps. First, the function $f$ maps each input $x$ in the domain of $f$ to its output $f(x)$ in the range of $f.$ Second, since the range of $f$ is a subset of the domain of $g,$ the output $f(x)$ is an element in the domain of $g,$ and therefore it is mapped to an output $g(f(x))$ in the range of $g.$ In the figure below, we see a visual image of a composite function.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A diagram of a composite function in three rounded boxes. The left box, the domain of f and of g∘f, holds 1, 2, and 3. The middle box, the domain of g, holds 2 and 3 and an inner box, the range of f, holding 0 and 1. The right box, the range of g, holds 3 and an inner box, the range of g∘f, holding 4 and 5. Arrows for f go from 1 to 0, from 2 to 1, and from 3 to 0; the arrow from 1 to 0 curves and is labeled f. Arrows for g go from 2 to 3, from 3 to 5, from 0 to 4, and from 1 to 5, and a curved arrow labeled g runs over the top from the middle box to the right box. A curved arrow labeled g∘f runs underneath from the left box to the inner box on the right.","polygons":[{"points":[[1.6,2.95],[1.5994,2.9728],[1.5977,2.9955],[1.5948,3.0181],[1.5908,3.0406],[1.5856,3.0628],[1.5794,3.0847],[1.572,3.1063],[1.5635,3.1275],[1.554,3.1482],[1.5435,3.1684],[1.5319,3.188],[1.5193,3.2071],[1.5058,3.2254],[1.4914,3.2431],[1.4762,3.26],[1.46,3.2762],[1.4431,3.2914],[1.4254,3.3058],[1.4071,3.3193],[1.388,3.3319],[1.3684,3.3435],[1.3482,3.354],[1.3275,3.3635],[1.3063,3.372],[1.2847,3.3794],[1.2628,3.3856],[1.2406,3.3908],[1.2181,3.3948],[1.1955,3.3977],[1.1728,3.3994],[1.15,3.4],[0.45,3.4],[0.4272,3.3994],[0.4045,3.3977],[0.3819,3.3948],[0.3594,3.3908],[0.3372,3.3856],[0.3153,3.3794],[0.2937,3.372],[0.2725,3.3635],[0.2518,3.354],[0.2316,3.3435],[0.212,3.3319],[0.1929,3.3193],[0.1746,3.3058],[0.1569,3.2914],[0.14,3.2762],[0.1238,3.26],[0.1086,3.2431],[0.0942,3.2254],[0.0807,3.2071],[0.0681,3.188],[0.0565,3.1684],[0.046,3.1482],[0.0365,3.1275],[0.028,3.1063],[0.0206,3.0847],[0.0144,3.0628],[0.0092,3.0406],[0.0052,3.0181],[0.0023,2.9955],[0.0006,2.9728],[0.0,2.95],[0.0,0.45],[0.0006,0.4272],[0.0023,0.4045],[0.0052,0.3819],[0.0092,0.3594],[0.0144,0.3372],[0.0206,0.3153],[0.028,0.2937],[0.0365,0.2725],[0.046,0.2518],[0.0565,0.2316],[0.0681,0.212],[0.0807,0.1929],[0.0942,0.1746],[0.1086,0.1569],[0.1238,0.14],[0.14,0.1238],[0.1569,0.1086],[0.1746,0.0942],[0.1929,0.0807],[0.212,0.0681],[0.2316,0.0565],[0.2518,0.046],[0.2725,0.0365],[0.2937,0.028],[0.3153,0.0206],[0.3372,0.0144],[0.3594,0.0092],[0.3819,0.0052],[0.4045,0.0023],[0.4272,0.0006],[0.45,0.0],[1.15,0.0],[1.1728,0.0006],[1.1955,0.0023],[1.2181,0.0052],[1.2406,0.0092],[1.2628,0.0144],[1.2847,0.0206],[1.3063,0.028],[1.3275,0.0365],[1.3482,0.046],[1.3684,0.0565],[1.388,0.0681],[1.4071,0.0807],[1.4254,0.0942],[1.4431,0.1086],[1.46,0.1238],[1.4762,0.14],[1.4914,0.1569],[1.5058,0.1746],[1.5193,0.1929],[1.5319,0.212],[1.5435,0.2316],[1.554,0.2518],[1.5635,0.2725],[1.572,0.2937],[1.5794,0.3153],[1.5856,0.3372],[1.5908,0.3594],[1.5948,0.3819],[1.5977,0.4045],[1.5994,0.4272],[1.6,0.45]],"fill":true},{"points":[[6.2,4.75],[6.1994,4.7728],[6.1977,4.7955],[6.1948,4.8181],[6.1908,4.8406],[6.1856,4.8628],[6.1794,4.8847],[6.172,4.9063],[6.1635,4.9275],[6.154,4.9482],[6.1435,4.9684],[6.1319,4.988],[6.1193,5.0071],[6.1058,5.0254],[6.0914,5.0431],[6.0762,5.06],[6.06,5.0762],[6.0431,5.0914],[6.0254,5.1058],[6.0071,5.1193],[5.988,5.1319],[5.9684,5.1435],[5.9482,5.154],[5.9275,5.1635],[5.9063,5.172],[5.8847,5.1794],[5.8628,5.1856],[5.8406,5.1908],[5.8181,5.1948],[5.7955,5.1977],[5.7728,5.1994],[5.75,5.2],[3.85,5.2],[3.8272,5.1994],[3.8045,5.1977],[3.7819,5.1948],[3.7594,5.1908],[3.7372,5.1856],[3.7153,5.1794],[3.6937,5.172],[3.6725,5.1635],[3.6518,5.154],[3.6316,5.1435],[3.612,5.1319],[3.5929,5.1193],[3.5746,5.1058],[3.5569,5.0914],[3.54,5.0762],[3.5238,5.06],[3.5086,5.0431],[3.4942,5.0254],[3.4807,5.0071],[3.4681,4.988],[3.4565,4.9684],[3.446,4.9482],[3.4365,4.9275],[3.428,4.9063],[3.4206,4.8847],[3.4144,4.8628],[3.4092,4.8406],[3.4052,4.8181],[3.4023,4.7955],[3.4006,4.7728],[3.4,4.75],[3.4,-0.15],[3.4006,-0.1728],[3.4023,-0.1955],[3.4052,-0.2181],[3.4092,-0.2406],[3.4144,-0.2628],[3.4206,-0.2847],[3.428,-0.3063],[3.4365,-0.3275],[3.446,-0.3482],[3.4565,-0.3684],[3.4681,-0.388],[3.4807,-0.4071],[3.4942,-0.4254],[3.5086,-0.4431],[3.5238,-0.46],[3.54,-0.4762],[3.5569,-0.4914],[3.5746,-0.5058],[3.5929,-0.5193],[3.612,-0.5319],[3.6316,-0.5435],[3.6518,-0.554],[3.6725,-0.5635],[3.6937,-0.572],[3.7153,-0.5794],[3.7372,-0.5856],[3.7594,-0.5908],[3.7819,-0.5948],[3.8045,-0.5977],[3.8272,-0.5994],[3.85,-0.6],[5.75,-0.6],[5.7728,-0.5994],[5.7955,-0.5977],[5.8181,-0.5948],[5.8406,-0.5908],[5.8628,-0.5856],[5.8847,-0.5794],[5.9063,-0.572],[5.9275,-0.5635],[5.9482,-0.554],[5.9684,-0.5435],[5.988,-0.5319],[6.0071,-0.5193],[6.0254,-0.5058],[6.0431,-0.4914],[6.06,-0.4762],[6.0762,-0.46],[6.0914,-0.4431],[6.1058,-0.4254],[6.1193,-0.4071],[6.1319,-0.388],[6.1435,-0.3684],[6.154,-0.3482],[6.1635,-0.3275],[6.172,-0.3063],[6.1794,-0.2847],[6.1856,-0.2628],[6.1908,-0.2406],[6.1948,-0.2181],[6.1977,-0.1955],[6.1994,-0.1728],[6.2,-0.15]],"fill":true},{"points":[[5.2,2.3],[5.1996,2.3152],[5.1985,2.3304],[5.1965,2.3454],[5.1939,2.3604],[5.1904,2.3752],[5.1862,2.3898],[5.1813,2.4042],[5.1757,2.4183],[5.1693,2.4321],[5.1623,2.4456],[5.1546,2.4587],[5.1462,2.4714],[5.1372,2.4836],[5.1276,2.4954],[5.1174,2.5067],[5.1067,2.5174],[5.0954,2.5276],[5.0836,2.5372],[5.0714,2.5462],[5.0587,2.5546],[5.0456,2.5623],[5.0321,2.5693],[5.0183,2.5757],[5.0042,2.5813],[4.9898,2.5862],[4.9752,2.5904],[4.9604,2.5939],[4.9454,2.5965],[4.9304,2.5985],[4.9152,2.5996],[4.9,2.6],[4.3,2.6],[4.2848,2.5996],[4.2696,2.5985],[4.2546,2.5965],[4.2396,2.5939],[4.2248,2.5904],[4.2102,2.5862],[4.1958,2.5813],[4.1817,2.5757],[4.1679,2.5693],[4.1544,2.5623],[4.1413,2.5546],[4.1286,2.5462],[4.1164,2.5372],[4.1046,2.5276],[4.0933,2.5174],[4.0826,2.5067],[4.0724,2.4954],[4.0628,2.4836],[4.0538,2.4714],[4.0454,2.4587],[4.0377,2.4456],[4.0307,2.4321],[4.0243,2.4183],[4.0187,2.4042],[4.0138,2.3898],[4.0096,2.3752],[4.0061,2.3604],[4.0035,2.3454],[4.0015,2.3304],[4.0004,2.3152],[4.0,2.3],[4.0,0.1],[4.0004,0.0848],[4.0015,0.0696],[4.0035,0.0546],[4.0061,0.0396],[4.0096,0.0248],[4.0138,0.0102],[4.0187,-0.0042],[4.0243,-0.0183],[4.0307,-0.0321],[4.0377,-0.0456],[4.0454,-0.0587],[4.0538,-0.0714],[4.0628,-0.0836],[4.0724,-0.0954],[4.0826,-0.1067],[4.0933,-0.1174],[4.1046,-0.1276],[4.1164,-0.1372],[4.1286,-0.1462],[4.1413,-0.1546],[4.1544,-0.1623],[4.1679,-0.1693],[4.1817,-0.1757],[4.1958,-0.1813],[4.2102,-0.1862],[4.2248,-0.1904],[4.2396,-0.1939],[4.2546,-0.1965],[4.2696,-0.1985],[4.2848,-0.1996],[4.3,-0.2],[4.9,-0.2],[4.9152,-0.1996],[4.9304,-0.1985],[4.9454,-0.1965],[4.9604,-0.1939],[4.9752,-0.1904],[4.9898,-0.1862],[5.0042,-0.1813],[5.0183,-0.1757],[5.0321,-0.1693],[5.0456,-0.1623],[5.0587,-0.1546],[5.0714,-0.1462],[5.0836,-0.1372],[5.0954,-0.1276],[5.1067,-0.1174],[5.1174,-0.1067],[5.1276,-0.0954],[5.1372,-0.0836],[5.1462,-0.0714],[5.1546,-0.0587],[5.1623,-0.0456],[5.1693,-0.0321],[5.1757,-0.0183],[5.1813,-0.0042],[5.1862,0.0102],[5.1904,0.0248],[5.1939,0.0396],[5.1965,0.0546],[5.1985,0.0696],[5.1996,0.0848],[5.2,0.1]],"fill":true},{"points":[[10.8,4.75],[10.7994,4.7728],[10.7977,4.7955],[10.7948,4.8181],[10.7908,4.8406],[10.7856,4.8628],[10.7794,4.8847],[10.772,4.9063],[10.7635,4.9275],[10.754,4.9482],[10.7435,4.9684],[10.7319,4.988],[10.7193,5.0071],[10.7058,5.0254],[10.6914,5.0431],[10.6762,5.06],[10.66,5.0762],[10.6431,5.0914],[10.6254,5.1058],[10.6071,5.1193],[10.588,5.1319],[10.5684,5.1435],[10.5482,5.154],[10.5275,5.1635],[10.5063,5.172],[10.4847,5.1794],[10.4628,5.1856],[10.4406,5.1908],[10.4181,5.1948],[10.3955,5.1977],[10.3728,5.1994],[10.35,5.2],[8.45,5.2],[8.4272,5.1994],[8.4045,5.1977],[8.3819,5.1948],[8.3594,5.1908],[8.3372,5.1856],[8.3153,5.1794],[8.2937,5.172],[8.2725,5.1635],[8.2518,5.154],[8.2316,5.1435],[8.212,5.1319],[8.1929,5.1193],[8.1746,5.1058],[8.1569,5.0914],[8.14,5.0762],[8.1238,5.06],[8.1086,5.0431],[8.0942,5.0254],[8.0807,5.0071],[8.0681,4.988],[8.0565,4.9684],[8.046,4.9482],[8.0365,4.9275],[8.028,4.9063],[8.0206,4.8847],[8.0144,4.8628],[8.0092,4.8406],[8.0052,4.8181],[8.0023,4.7955],[8.0006,4.7728],[8.0,4.75],[8.0,-0.15],[8.0006,-0.1728],[8.0023,-0.1955],[8.0052,-0.2181],[8.0092,-0.2406],[8.0144,-0.2628],[8.0206,-0.2847],[8.028,-0.3063],[8.0365,-0.3275],[8.046,-0.3482],[8.0565,-0.3684],[8.0681,-0.388],[8.0807,-0.4071],[8.0942,-0.4254],[8.1086,-0.4431],[8.1238,-0.46],[8.14,-0.4762],[8.1569,-0.4914],[8.1746,-0.5058],[8.1929,-0.5193],[8.212,-0.5319],[8.2316,-0.5435],[8.2518,-0.554],[8.2725,-0.5635],[8.2937,-0.572],[8.3153,-0.5794],[8.3372,-0.5856],[8.3594,-0.5908],[8.3819,-0.5948],[8.4045,-0.5977],[8.4272,-0.5994],[8.45,-0.6],[10.35,-0.6],[10.3728,-0.5994],[10.3955,-0.5977],[10.4181,-0.5948],[10.4406,-0.5908],[10.4628,-0.5856],[10.4847,-0.5794],[10.5063,-0.572],[10.5275,-0.5635],[10.5482,-0.554],[10.5684,-0.5435],[10.588,-0.5319],[10.6071,-0.5193],[10.6254,-0.5058],[10.6431,-0.4914],[10.66,-0.4762],[10.6762,-0.46],[10.6914,-0.4431],[10.7058,-0.4254],[10.7193,-0.4071],[10.7319,-0.388],[10.7435,-0.3684],[10.754,-0.3482],[10.7635,-0.3275],[10.772,-0.3063],[10.7794,-0.2847],[10.7856,-0.2628],[10.7908,-0.2406],[10.7948,-0.2181],[10.7977,-0.1955],[10.7994,-0.1728],[10.8,-0.15]],"fill":true},{"points":[[9.8,2.3],[9.7996,2.3152],[9.7985,2.3304],[9.7965,2.3454],[9.7939,2.3604],[9.7904,2.3752],[9.7862,2.3898],[9.7813,2.4042],[9.7757,2.4183],[9.7693,2.4321],[9.7623,2.4456],[9.7546,2.4587],[9.7462,2.4714],[9.7372,2.4836],[9.7276,2.4954],[9.7174,2.5067],[9.7067,2.5174],[9.6954,2.5276],[9.6836,2.5372],[9.6714,2.5462],[9.6587,2.5546],[9.6456,2.5623],[9.6321,2.5693],[9.6183,2.5757],[9.6042,2.5813],[9.5898,2.5862],[9.5752,2.5904],[9.5604,2.5939],[9.5454,2.5965],[9.5304,2.5985],[9.5152,2.5996],[9.5,2.6],[8.9,2.6],[8.8848,2.5996],[8.8696,2.5985],[8.8546,2.5965],[8.8396,2.5939],[8.8248,2.5904],[8.8102,2.5862],[8.7958,2.5813],[8.7817,2.5757],[8.7679,2.5693],[8.7544,2.5623],[8.7413,2.5546],[8.7286,2.5462],[8.7164,2.5372],[8.7046,2.5276],[8.6933,2.5174],[8.6826,2.5067],[8.6724,2.4954],[8.6628,2.4836],[8.6538,2.4714],[8.6454,2.4587],[8.6377,2.4456],[8.6307,2.4321],[8.6243,2.4183],[8.6187,2.4042],[8.6138,2.3898],[8.6096,2.3752],[8.6061,2.3604],[8.6035,2.3454],[8.6015,2.3304],[8.6004,2.3152],[8.6,2.3],[8.6,0.1],[8.6004,0.0848],[8.6015,0.0696],[8.6035,0.0546],[8.6061,0.0396],[8.6096,0.0248],[8.6138,0.0102],[8.6187,-0.0042],[8.6243,-0.0183],[8.6307,-0.0321],[8.6377,-0.0456],[8.6454,-0.0587],[8.6538,-0.0714],[8.6628,-0.0836],[8.6724,-0.0954],[8.6826,-0.1067],[8.6933,-0.1174],[8.7046,-0.1276],[8.7164,-0.1372],[8.7286,-0.1462],[8.7413,-0.1546],[8.7544,-0.1623],[8.7679,-0.1693],[8.7817,-0.1757],[8.7958,-0.1813],[8.8102,-0.1862],[8.8248,-0.1904],[8.8396,-0.1939],[8.8546,-0.1965],[8.8696,-0.1985],[8.8848,-0.1996],[8.9,-0.2],[9.5,-0.2],[9.5152,-0.1996],[9.5304,-0.1985],[9.5454,-0.1965],[9.5604,-0.1939],[9.5752,-0.1904],[9.5898,-0.1862],[9.6042,-0.1813],[9.6183,-0.1757],[9.6321,-0.1693],[9.6456,-0.1623],[9.6587,-0.1546],[9.6714,-0.1462],[9.6836,-0.1372],[9.6954,-0.1276],[9.7067,-0.1174],[9.7174,-0.1067],[9.7276,-0.0954],[9.7372,-0.0836],[9.7462,-0.0714],[9.7546,-0.0587],[9.7623,-0.0456],[9.7693,-0.0321],[9.7757,-0.0183],[9.7813,-0.0042],[9.7862,0.0102],[9.7904,0.0248],[9.7939,0.0396],[9.7965,0.0546],[9.7985,0.0696],[9.7996,0.0848],[9.8,0.1]],"fill":true}],"circles":[{"at":[1.9388,-0.54],"r":3.3597,"from":50.463,"to":105.339},{"at":[7.2,4.3695],"r":1.4005,"from":56.709,"to":135.565},{"at":[5.0734,2.6023],"r":4.6533,"from":214.749,"to":318.502}],"texts":[{"at":[0.8,2.55],"text":"1","anchor":"middle"},{"at":[0.8,1.55],"text":"2","anchor":"middle"},{"at":[0.8,0.55],"text":"3","anchor":"middle"},{"at":[5.6,4.25],"text":"2","anchor":"middle"},{"at":[5.6,3.25],"text":"3","anchor":"middle"},{"at":[4.6,1.75],"text":"0","anchor":"middle"},{"at":[4.6,0.55],"text":"1","anchor":"middle"},{"at":[9.4,4.25],"text":"3","anchor":"middle"},{"at":[9.2,1.75],"text":"4","anchor":"middle"},{"at":[9.2,0.55],"text":"5","anchor":"middle"},{"at":[0.8,4.55],"text":"Domain","anchor":"middle"},{"at":[0.8,3.85],"text":"of \\mathit{f}","anchor":"middle"},{"at":[4.8,5.75],"text":"Domain of \\mathit{g}","anchor":"middle"},{"at":[9.4,5.75],"text":"Range of \\mathit{g}","anchor":"middle"},{"at":[7.1,6.25],"text":"g","italic":true,"anchor":"middle"},{"at":[2.4,3.25],"text":"f","italic":true,"anchor":"middle"},{"at":[0.5,-0.75],"text":"Domain","anchor":"middle"},{"at":[0.5,-1.45],"text":"of \\mathit{g}∘\\mathit{f}","anchor":"middle"},{"at":[4.6,-1.3],"text":"Range of \\mathit{f}","anchor":"middle"},{"at":[10.3,-1.2],"text":"Range of","anchor":"middle"},{"at":[10.3,-1.9],"text":"g∘f","italic":true,"anchor":"middle"},{"at":[5.0,-2.65],"text":"g∘f","italic":true,"anchor":"middle"}],"segments":[{"from":[4.0775,2.051],"to":[4.3,1.85],"arrow":true},{"from":[1.05,1.7],"to":[4.3,0.7],"arrow":true},{"from":[1.05,0.7],"to":[4.3,1.6],"arrow":true},{"from":[5.85,4.4],"to":[9.15,4.4],"arrow":true},{"from":[5.85,3.4],"to":[8.95,0.75],"arrow":true},{"from":[4.85,1.9],"to":[8.95,1.9],"arrow":true},{"from":[4.85,0.7],"to":[8.95,0.6],"arrow":true},{"from":[7.9687,5.5402],"to":[8.2,5.35],"arrow":true},{"from":[8.5586,-0.4809],"to":[8.75,-0.25],"arrow":true},{"from":[5.3,-0.95],"to":[5.0,-0.3],"arrow":true},{"from":[10.0,-0.75],"to":[9.75,-0.3],"arrow":true}]}
{{< /apfigure >}}

*For the composite function $g\circ f,$ we have $(g\circ f)(1)=4,$ $(g\circ f)(2)=5,$ and $(g\circ f)(3)=4.$*

### Example: Compositions of Functions Defined by Formulas

Consider the functions $f(x)=x^2+1$ and $g(x)=1/x.$

a. Find $(g\circ f)(x)$ and state its domain and range.

b. Evaluate $(g\circ f)(4),$ $(g\circ f)(-1/2).$

c. Find $(f\circ g)(x)$ and state its domain and range.

d. Evaluate $(f\circ g)(4),$ $(f\circ g)(-1/2).$

**Solution**

a. We can find the formula for $(g\circ f)(x)$ in two different ways. We could write

$$(g\circ f)(x)=g(f(x))=g(x^2+1)=\tfrac{1}{x^2+1}.$$

Alternatively, we could write

$$(g\circ f)(x)=g(f(x))=\tfrac{1}{f(x)}=\tfrac{1}{x^2+1}.$$

Since $x^2+1\ne0$ for all real numbers $x,$ the domain of $(g\circ f)(x)$ is the set of all real numbers. Since $0<1/(x^2+1)\le1,$ the range is, at most, the interval $(0,1].$ To show that the range is this entire interval, we let $y=1/(x^2+1)$ and solve this equation for $x$ to show that for all $y$ in the interval $(0,1],$ there exists a real number $x$ such that $y=1/(x^2+1).$ Solving this equation for $x,$ we see that $x^2+1=1/y,$ which implies that

$$x=\pm\sqrt{\tfrac{1}{y}-1}.$$

If $y$ is in the interval $(0,1],$ the expression under the radical is nonnegative, and therefore there exists a real number $x$ such that $1/(x^2+1)=y.$ We conclude that the range of $g\circ f$ is the interval $(0,1].$

b. $(g\circ f)(4)=g(f(4))=g(4^2+1)=g(17)=\tfrac{1}{17}$

$(g\circ f)\left(-\tfrac{1}{2}\right)=g\left(f\left(-\tfrac{1}{2}\right)\right)=g\left(\left(-\tfrac{1}{2}\right)^2+1\right)=g\left(\tfrac{5}{4}\right)=\tfrac{4}{5}$

c. We can find a formula for $(f\circ g)(x)$ in two ways. First, we could write

$$(f\circ g)(x)=f(g(x))=f\left(\tfrac{1}{x}\right)=\left(\tfrac{1}{x}\right)^2+1.$$

Alternatively, we could write

$$(f\circ g)(x)=f(g(x))=(g(x))^2+1=\left(\tfrac{1}{x}\right)^2+1.$$

The domain of $f\circ g$ is the set of all real numbers $x$ such that $x\ne0.$ To find the range of $f\circ g,$ we need to find all values $y$ for which there exists a real number $x\ne0$ such that

$$\left(\tfrac{1}{x}\right)^2+1=y.$$

Solving this equation for $x,$ we see that we need $x$ to satisfy

$$\left(\tfrac{1}{x}\right)^2=y-1,$$

which simplifies to

$$\tfrac{1}{x}=\pm\sqrt{y-1}.$$

Finally, we obtain

$$x=\pm\tfrac{1}{\sqrt{y-1}}.$$

Since $1/\sqrt{y-1}$ is a real number if and only if $y>1,$ the range of $f\circ g$ is the set $\{y\mid y>1\}.$

*Source note:* the source prints “To find the range of $f$” here; the equation solved is $(f\circ g)(x)=y$ and the paragraph concludes with the range of $f\circ g,$ so $f\circ g$ is written here.

d. $(f\circ g)(4)=f(g(4))=f\left(\tfrac{1}{4}\right)=\left(\tfrac{1}{4}\right)^2+1=\tfrac{17}{16}$

$(f\circ g)\left(-\tfrac{1}{2}\right)=f\left(g\left(-\tfrac{1}{2}\right)\right)=f(-2)=(-2)^2+1=5$

In the example above, we can see that $(f\circ g)(x)\ne(g\circ f)(x).$ This tells us, in general terms, that the order in which we compose functions matters.

{{< fillin
  question="Let $f(x)=2-5x.$ Let $g(x)=\sqrt{x}.$ Find $(f\circ g)(x).$"
  answer="2-5\sqrt{x}"
  answerForm="simplified-radical no-like-terms"
  answerDisplay="$(f\circ g)(x)=2-5\sqrt{x}$"
  hint="Substitute $g(x)$ for $x$ in the formula for $f.$"
>}}

### Example: Composition of Functions Defined by Tables

Consider the functions $f$ and $g$ described by the two tables below.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $f(x)$ | $0$ | $4$ | $2$ | $4$ | $-2$ | $0$ | $-2$ | $4$ |

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $g(x)$ | $1$ | $0$ | $3$ | $0$ | $5$ |

a. Evaluate $(g\circ f)(3),$ $(g\circ f)(0).$

b. State the domain and range of $(g\circ f)(x).$

c. Evaluate $(f\circ f)(3),$ $(f\circ f)(1).$

d. State the domain and range of $(f\circ f)(x).$

**Solution**

a. $(g\circ f)(3)=g(f(3))=g(-2)=0$

$(g\circ f)(0)=g(4)=5$

b. The domain of $g\circ f$ is the set $\{-3,-2,-1,0,1,2,3,4\}.$ Since the range of $f$ is the set $\{-2,0,2,4\},$ the range of $g\circ f$ is the set $\{0,3,5\}.$

c. $(f\circ f)(3)=f(f(3))=f(-2)=4$

$(f\circ f)(1)=f(f(1))=f(-2)=4$

d. The domain of $f\circ f$ is the set $\{-3,-2,-1,0,1,2,3,4\}.$ Since the range of $f$ is the set $\{-2,0,2,4\},$ the range of $f\circ f$ is the set $\{0,4\}.$

### Example: Application Involving a Composite Function

A store is advertising a sale of $20\%$ off all merchandise. Caroline has a coupon that entitles her to an additional $15\%$ off any item, including sale merchandise. If Caroline decides to purchase an item with an original price of $x$ dollars, how much will she end up paying if she applies her coupon to the sale price? Solve this problem by using a composite function.

**Solution**

Since the sale price is $20\%$ off the original price, if an item is $x$ dollars, its sale price is given by $f(x)=0.80x.$ Since the coupon entitles an individual to $15\%$ off the price of any item, if an item is $y$ dollars, the price, after applying the coupon, is given by $g(y)=0.85y.$ Therefore, if the price is originally $x$ dollars, its sale price will be $f(x)=0.80x$ and then its final price after the coupon will be $g(f(x))=0.85(0.80x)=0.68x.$

{{< fillin
  question="If items are on sale for $10\%$ off their original price, and a customer has a coupon for an additional $30\%$ off, what will be the final price for an item that is originally $x$ dollars, after applying the coupon to the sale price? Enter the final price as an expression in $x.$"
  answer="0.63x"
  answerForm="single-term"
  answerDisplay="$(g\circ f)(x)=0.63x$"
  hint="The sale price of an item with an original price of $x$ dollars is $f(x)=0.90x.$ The coupon price for an item that is $y$ dollars is $g(y)=0.70y.$ Compose the two and multiply out."
>}}

## Symmetry of Functions

The graphs of certain functions have symmetry properties that help us understand the function and the shape of its graph. For example, consider the function $f(x)=x^4-2x^2-3$ shown in graph (a) below. If we take the part of the curve that lies to the right of the $y$-axis and flip it over the $y$-axis, it lies exactly on top of the curve to the left of the $y$-axis. In this case, we say the function has **symmetry about the $y$-axis**. On the other hand, consider the function $f(x)=x^3-4x$ shown in graph (b) below. If we take the graph and rotate it $180^\circ$ about the origin, the new graph will look exactly the same. In this case, we say the function has **symmetry about the origin**.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (a): the curve f(x) = x⁴ − 2x² − 3 on a grid. It falls from the top of the grid near x = −2 to a low point at (−1, −4), rises to (0, −3), falls again to a low point at (1, −4), and rises to the top of the grid near x = 2.","caption":"(a) Symmetry about the \\mathit{y}‐axis","xMin":-3,"xMax":4,"yMin":-4,"yMax":5,"unit":24,"polynomials":[{"coeffs":[-3,0,-2,0,1],"from":-2,"to":2,"arrows":false}],"texts":[{"at":[2.15,1.5],"text":"f(x) = x⁴ − 2x² − 3","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (b): the curve f(x) = x³ − 4x on a grid. It rises from the bottom of the grid near x = −2.4 through (−2, 0) to a high point near (−1.2, 3.1), falls through the origin to a low point near (1.2, −3.1), and rises through (2, 0) to the top of the grid near x = 2.5.","caption":"(b) Symmetry about the origin","xMin":-3,"xMax":4,"yMin":-4,"yMax":5,"unit":24,"cubics":[{"a":1,"b":0,"c":-4,"d":0,"from":-2.382,"to":2.4567,"arrows":false}],"texts":[{"at":[2.65,1.5],"text":"f(x) = x³ − 4x","italic":true}]}
{{< /apfigure >}}

*(a) A graph that is symmetric about the $y$-axis. (b) A graph that is symmetric about the origin.*

If we are given the graph of a function, it is easy to see whether the graph has one of these symmetry properties. But without a graph, how can we determine algebraically whether a function $f$ has symmetry? Looking at graph (a) above again, we see that since $f$ is symmetric about the $y$-axis, if the point $(x,y)$ is on the graph, the point $(-x,y)$ is on the graph. In other words, $f(-x)=f(x).$ If a function $f$ has this property, we say $f$ is an even function, which has symmetry about the $y$-axis. For example, $f(x)=x^2$ is even because

$$f(-x)=(-x)^2=x^2=f(x).$$

In contrast, looking at graph (b) above again, if a function $f$ is symmetric about the origin, then whenever the point $(x,y)$ is on the graph, the point $(-x,-y)$ is also on the graph. In other words, $f(-x)=-f(x).$ If $f$ has this property, we say $f$ is an odd function, which has symmetry about the origin. For example, $f(x)=x^3$ is odd because

$$f(-x)=(-x)^3=-x^3=-f(x).$$

{{< callout type="info" >}}
**Definition.** If $f(x)=f(-x)$ for all $x$ in the domain of $f,$ then $f$ is an **even function**. An even function is symmetric about the $y$-axis.

If $f(-x)=-f(x)$ for all $x$ in the domain of $f,$ then $f$ is an **odd function**. An odd function is symmetric about the origin.
{{< /callout >}}

### Example: Even and Odd Functions

Determine whether each of the following functions is even, odd, or neither.

a. $f(x)=-5x^4+7x^2-2$

b. $f(x)=2x^5-4x+5$

c. $f(x)=\tfrac{3x}{x^2+1}$

**Solution**

To determine whether a function is even or odd, we evaluate $f(-x)$ and compare it to $f(x)$ and $-f(x).$

a. $f(-x)=-5(-x)^4+7(-x)^2-2=-5x^4+7x^2-2=f(x).$ Therefore, $f$ is even.

b. $f(-x)=2(-x)^5-4(-x)+5=-2x^5+4x+5.$ Now, $f(-x)\ne f(x).$ Furthermore, noting that $-f(x)=-2x^5+4x-5,$ we see that $f(-x)\ne-f(x).$ Therefore, $f$ is neither even nor odd.

c. $f(-x)=3(-x)/((-x)^2+1)=-3x/(x^2+1)=-[3x/(x^2+1)]=-f(x).$ Therefore, $f$ is odd.

{{< multiplechoice
  question="Determine whether $f(x)=4x^3-5x$ is even, odd, or neither."
  answer="odd"
  hint="Compare $f(-x)$ with $f(x)$ and $-f(x).$"
>}}
even
odd
neither
{{< /multiplechoice >}}

One symmetric function that arises frequently is the **absolute value function**, written as $|x|.$ The absolute value function is defined as

$$f(x)=\begin{cases}-x, & x<0\\ x, & x\ge0\end{cases}.$$

Some students describe this function by stating that it “makes everything positive.” By the definition of the absolute value function, we see that if $x<0,$ then $|x|=-x>0,$ and if $x>0,$ then $|x|=x>0.$ However, for $x=0,$ $|x|=0.$ Therefore, it is more accurate to say that for all nonzero inputs, the output is positive, but if $x=0,$ the output $|x|=0.$ We conclude that the range of the absolute value function is $\{y\mid y\ge0\}.$ In the graph below, we see that the absolute value function is symmetric about the $y$-axis and is therefore an even function.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = |x|, a V shape with its corner at the origin: a straight line falls from (−3, 3) to the origin, and another rises from the origin to (3, 3).","xMin":-3.6,"xMax":3.6,"yMin":-4.5,"yMax":4.5,"unit":27,"grid":false,"polylines":[{"through":[[-3,3],[0,0],[3,3]]}],"texts":[{"at":[0.45,3.3],"text":"f(x) = |x|","italic":true}],"xMarks":[{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3}],"yMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}]}
{{< /apfigure >}}

*The graph of $f(x)=|x|$ is symmetric about the $y$-axis.*

### Example: Working with the Absolute Value Function

Find the domain and range of the function $f(x)=2|x-3|+4.$

**Solution**

Since the absolute value function is defined for all real numbers, the domain of this function is $(-\infty,\infty).$ Since $|x-3|\ge0$ for all $x,$ the function $f(x)=2|x-3|+4\ge4.$ Therefore, the range is, at most, the set $\{y\mid y\ge4\}.$ To see that the range is, in fact, this whole set, we need to show that for $y\ge4$ there exists a real number $x$ such that

$$2|x-3|+4=y.$$

A real number $x$ satisfies this equation as long as

$$|x-3|=\tfrac{1}{2}(y-4).$$

Since $y\ge4,$ we know $y-4\ge0,$ and thus the right-hand side of the equation is nonnegative, so it is possible that there is a solution. Furthermore,

$$|x-3|=\begin{cases}-(x-3) & \text{if }x<3\\ x-3 & \text{if }x\ge3\end{cases}.$$

Therefore, we see there are two solutions:

$$x=\pm\tfrac{1}{2}(y-4)+3.$$

The range of this function is $\{y\mid y\ge4\}.$

{{< fillin
  question="For the function $f(x)=|x+2|-4,$ find the domain and range. Enter the domain in interval notation."
  answer="(-\infty,\infty)"
  answerForm="decimal"
  answerDisplay="Domain $=(-\infty,\infty)$"
  hint="Ask whether $|x+2|-4$ is defined for every real number $x.$"
>}}

{{< fillin
  question="For the function $f(x)=|x+2|-4,$ find the domain and range. Enter the range in interval notation."
  answer="[-4,\infty)"
  answerForm="decimal"
  answerDisplay="Range $=[-4,\infty)=\{y\mid y\ge-4\}$"
  hint="$|x+2|\ge0$ for all real numbers $x.$"
>}}

## Key concepts

- A function is a mapping from a set of inputs to a set of outputs with exactly one output for each input.
- If no domain is stated for a function $y=f(x),$ the domain is considered to be the set of all real numbers $x$ for which the function is defined.
- When sketching the graph of a function $f,$ each vertical line may intersect the graph, at most, once.
- A function may have any number of zeros, but it has, at most, one $y$-intercept.
- To define the composition $g\circ f,$ the range of $f$ must be contained in the domain of $g.$
- Even functions are symmetric about the $y$-axis whereas odd functions are symmetric about the origin.

## Key equations

| | |
| :--- | :--- |
| **Composition of two functions** | $(g\circ f)(x)=g(f(x))$ |
| **Absolute value function** | $f(x)=\begin{cases}-x, & x<0\\ x, & x\ge0\end{cases}$ |

## Key terms

- **absolute value function** — $f(x)=\begin{cases}-x, & x<0\\ x, & x\ge0\end{cases}$
- **composite function** — given two functions $f$ and $g,$ a new function, denoted $g\circ f,$ such that $(g\circ f)(x)=g(f(x))$
- **decreasing on the interval $I$** — a function is decreasing on the interval $I$ if, for all $x_1,x_2\in I,$ $f(x_1)\ge f(x_2)$ if $x_1<x_2$
- **dependent variable** — the output variable for a function
- **domain** — the set of inputs for a function
- **even function** — a function is even if $f(-x)=f(x)$ for all $x$ in the domain of $f$
- **function** — a set of inputs, a set of outputs, and a rule for mapping each input to exactly one output
- **graph of a function** — the set of points $(x,y)$ such that $x$ is in the domain of $f$ and $y=f(x)$
- **increasing on the interval $I$** — a function is increasing on the interval $I$ if, for all $x_1,x_2\in I,$ $f(x_1)\le f(x_2)$ if $x_1<x_2$
- **independent variable** — the input variable for a function
- **odd function** — a function is odd if $f(-x)=-f(x)$ for all $x$ in the domain of $f$
- **range** — the set of outputs for a function
- **symmetry about the origin** — the graph of a function $f$ is symmetric about the origin if $(-x,-y)$ is on the graph of $f$ whenever $(x,y)$ is on the graph
- **symmetry about the $y$-axis** — the graph of a function $f$ is symmetric about the $y$-axis if $(-x,y)$ is on the graph of $f$ whenever $(x,y)$ is on the graph
- **table of values** — a table containing a list of inputs and their corresponding outputs
- **vertical line test** — given the graph of a function, every vertical line intersects the graph, at most, once
- **zeros of a function** — when a real number $x$ is a zero of a function $f,$ $f(x)=0$

## Practice

### Use functional notation to evaluate a function

{{< multiplechoice
  question="For $f(x)=5x-2,$ find the value of $f(0),$ if it exists."
  answer="$-2$"
  hint="Substitute $0$ for $x$ in the formula and check whether the result is a real number."
>}}
$-2$
$0$
$2$
undefined
{{< /multiplechoice >}}

{{< fillin
  question="For $f(x)=5x-2,$ find $f(a+h),$ then simplify."
  answer="5a+5h-2"
  answerForm="expanded distributed no-like-terms"
  answerDisplay="$f(a+h)=5a+5h-2$"
  hint="Replace every $x$ in the formula with $a+h,$ then distribute the $5.$"
>}}

{{< multiplechoice
  question="For $f(x)=\tfrac{2}{x},$ find the value of $f(0),$ if it exists."
  answer="undefined"
  hint="Substitute $0$ for $x$ in the formula and check whether the result is a real number."
>}}
$0$
$2$
undefined
{{< /multiplechoice >}}

{{< fillin
  question="For $f(x)=\tfrac{2}{x},$ find $f(3),$ then simplify."
  answer="\frac{2}{3}"
  answerForm="lowest-terms"
  answerDisplay="$f(3)=\tfrac{2}{3}$"
  hint="Substitute $3$ for $x$ in the formula."
>}}

{{< multiplechoice
  question="For $f(x)=\sqrt{6x+5},$ find the value of $f(0),$ if it exists."
  answer="$\sqrt{5}$"
  hint="Substitute $0$ for $x$ under the radical and check whether the result is a real number."
>}}
$0$
$\sqrt{5}$
$5$
undefined
{{< /multiplechoice >}}

{{< fillin
  question="For $f(x)=\sqrt{6x+5},$ find $f(3),$ then simplify."
  answer="\sqrt{23}"
  answerForm="simplified-radical"
  answerDisplay="$f(3)=\sqrt{23}$"
  hint="Substitute $3$ for $x$ and carry out the arithmetic under the radical."
>}}

### Determine the domain and range of a function

{{< fillin
  question="Find the domain of $g(x)=\sqrt{8x-1}.$ Enter the domain in interval notation."
  answer="[\frac{1}{8},\infty)"
  answerForm="lowest-terms"
  answerDisplay="$[\tfrac{1}{8},\infty)$, that is, $x\ge\tfrac{1}{8}$"
  hint="The expression under a square root must be nonnegative: solve $8x-1\ge0.$"
>}}

{{< fillin
  question="Find the range of $g(x)=\sqrt{8x-1}.$ Enter the range in interval notation."
  answer="[0,\infty)"
  answerForm="decimal"
  answerDisplay="$[0,\infty)$, that is, $y\ge0$"
  hint="Ask which outputs a principal square root can produce as $8x-1$ runs over all nonnegative numbers."
>}}

{{< fillin
  question="Find the domain of $g(x)=\tfrac{3}{x-4}.$ Enter the domain in interval notation."
  answer="(-\infty,4)\cup(4,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,4)\cup(4,\infty)$, that is, $x\ne4$"
  hint="A quotient is defined wherever its denominator is nonzero."
>}}

{{< fillin
  question="Find the range of $g(x)=\tfrac{3}{x-4}.$ Enter the range in interval notation."
  answer="(-\infty,0)\cup(0,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,0)\cup(0,\infty)$, that is, $y\ne0$"
  hint="Set $\tfrac{3}{x-4}=y,$ solve for $x,$ and see which values of $y$ give a real $x$ in the domain."
>}}

{{< fillin
  question="Find the domain of $g(x)=\sqrt{\tfrac{7}{x-5}}.$ Enter the domain in interval notation."
  answer="(5,\infty)"
  answerForm="decimal"
  answerDisplay="$(5,\infty)$, that is, $x>5$"
  hint="The quotient under the radical must be defined and nonnegative; ask what sign $x-5$ must have."
>}}

### Draw the graph of a function

Sketch the graph of $f(x)=3x-6$ with the aid of the table given:

| $x$ | $y$ | $x$ | $y$ |
| :--- | :--- | :--- | :--- |
| $-3$ | $-15$ | $1$ | $-3$ |
| $-2$ | $-12$ | $2$ | $0$ |
| $-1$ | $-9$ | $3$ | $3$ |
| $0$ | $-6$ | | |

{{< graphplot
  question="Sketch the graph of $f(x)=3x-6$ with the aid of the table above."
  answerDisplay="The line through $(1,-3),$ $(2,0),$ and $(3,3)$"
  ariaLabel="A blank coordinate grid from −7 to 7 on both axes."
  hint="Plot the rows of the table whose points fit on the grid."
>}}
{"answer":{"slope":3,"intercept":-6,"plotPoints":3},"grid":{"xMin":-7,"xMax":7,"yMin":-7,"yMax":7}}
{{< /graphplot >}}

Sketch the graph of $f(x)=2|x|$ with the aid of the table given:

| $x$ | $y$ | $x$ | $y$ |
| :--- | :--- | :--- | :--- |
| $-3$ | $6$ | $1$ | $2$ |
| $-2$ | $4$ | $2$ | $4$ |
| $-1$ | $2$ | $3$ | $6$ |
| $0$ | $0$ | | |

{{< multiplechoice
  question="Which graph is the sketch of $f(x)=2|x|$ made with the aid of the table above?"
  mode="graph"
  answerIndex="1"
  hint="Find each row of the table on the graphs, paying attention to the rows with negative $x.$"
>}}
{"ariaLabel":"A straight line through the origin rising from (−3, −6) to (3, 6).","xMin":-3.5,"xMax":3.5,"yMin":-6.5,"yMax":6.5,"xUnit":24,"yUnit":14,"tickLabels":true,"yTickStep":2,"yGridStep":2,"polylines":[{"through":[[-3,-6],[3,6]]}]}
===OPT===
{"ariaLabel":"A V shape with its corner at the origin, opening upward: straight lines from (−3, 6) down to the origin and from the origin up to (3, 6).","xMin":-3.5,"xMax":3.5,"yMin":-6.5,"yMax":6.5,"xUnit":24,"yUnit":14,"tickLabels":true,"yTickStep":2,"yGridStep":2,"polylines":[{"through":[[-3,6],[0,0],[3,6]]}]}
===OPT===
{"ariaLabel":"A V shape with its corner at the origin, opening downward: straight lines from (−3, −6) up to the origin and from the origin down to (3, −6).","xMin":-3.5,"xMax":3.5,"yMin":-6.5,"yMax":6.5,"xUnit":24,"yUnit":14,"tickLabels":true,"yTickStep":2,"yGridStep":2,"polylines":[{"through":[[-3,-6],[0,0],[3,-6]]}]}
===OPT===
{"ariaLabel":"A wide V shape with its corner at the origin, opening upward: straight lines from (−3, 1.5) down to the origin and from the origin up to (3, 1.5).","xMin":-3.5,"xMax":3.5,"yMin":-6.5,"yMax":6.5,"xUnit":24,"yUnit":14,"tickLabels":true,"yTickStep":2,"yGridStep":2,"polylines":[{"through":[[-3,1.5],[0,0],[3,1.5]]}]}
{{< /multiplechoice >}}

Sketch the graph of $f(x)=x^3$ with the aid of the table given:

| $x$ | $y$ | $x$ | $y$ |
| :--- | :--- | :--- | :--- |
| $-3$ | $-27$ | $1$ | $1$ |
| $-2$ | $-8$ | $2$ | $8$ |
| $-1$ | $-1$ | $3$ | $27$ |
| $0$ | $0$ | | |

{{< multiplechoice
  question="Which graph is the sketch of $f(x)=x^3$ made with the aid of the table above?"
  mode="graph"
  answerIndex="2"
  hint="Find each row of the table on the graphs, paying attention to the sign of $y$ when $x$ is negative."
>}}
{"ariaLabel":"A curve that falls from (−3, 27) through (−2, 8) and (−1, 1), flattens through the origin, and keeps falling through (1, −1) and (2, −8) to (3, −27).","xMin":-3.5,"xMax":3.5,"yMin":-29,"yMax":29,"xUnit":24,"yUnit":3.2,"tickLabels":true,"yTickStep":9,"yGridStep":9,"xTickOffset":1,"cubics":[{"a":-1,"b":0,"c":0,"d":0,"from":-3,"to":3,"arrows":false}]}
===OPT===
{"ariaLabel":"A U-shaped curve, flat at the origin, rising on both sides through (−1, 1), (−2, 8), and (−3, 27) on the left and through (1, 1), (2, 8), and (3, 27) on the right.","xMin":-3.5,"xMax":3.5,"yMin":-29,"yMax":29,"xUnit":24,"yUnit":3.2,"tickLabels":true,"yTickStep":9,"yGridStep":9,"xTickOffset":1,"cubics":[{"a":-1,"b":0,"c":0,"d":0,"from":-3,"to":0,"arrows":false},{"a":1,"b":0,"c":0,"d":0,"from":0,"to":3,"arrows":false}]}
===OPT===
{"ariaLabel":"A curve that rises from (−3, −27) through (−2, −8) and (−1, −1), flattens through the origin, and keeps rising through (1, 1) and (2, 8) to (3, 27).","xMin":-3.5,"xMax":3.5,"yMin":-29,"yMax":29,"xUnit":24,"yUnit":3.2,"tickLabels":true,"yTickStep":9,"yGridStep":9,"xTickOffset":1,"cubics":[{"a":1,"b":0,"c":0,"d":0,"from":-3,"to":3,"arrows":false}]}
{{< /multiplechoice >}}

### Find the zeros of a function

{{< fillin
  question="Find all zeros of $g(x)=\sqrt{8x-1},$ if any."
  answer="\frac{1}{8}"
  answerForm="lowest-terms"
  answerDisplay="$x=\tfrac{1}{8}$"
  hint="Set $g(x)=0$ and solve; a square root is zero only when the expression under it is zero."
>}}

{{< fillin
  question="Find all zeros of $f(x)=-1+\sqrt{x+2},$ if any."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$x=-1$"
  hint="Set $f(x)=0,$ isolate the square root, and square both sides."
>}}

{{< fillin
  question="Find the $y$-intercept of $f(x)=-1+\sqrt{x+2},$ if any. Enter its $y$-value."
  answer="-1+\sqrt{2}"
  answerForm="simplified-radical no-like-terms"
  answerDisplay="$y=-1+\sqrt{2}$"
  hint="The $y$-intercept is $(0,f(0))$: evaluate the function at $x=0.$"
>}}

{{< fillin
  question="Find the $y$-intercept of $g(x)=\tfrac{3}{x-4},$ if any. Enter its $y$-value."
  answer="-\frac{3}{4}"
  answerForm="lowest-terms"
  answerDisplay="$y=-\tfrac{3}{4}$"
  hint="The $y$-intercept is $(0,g(0))$: evaluate the function at $x=0.$"
>}}

### Recognize a function from a table of values

For the following exercises, (a) determine the domain and the range of each relation, and (b) state whether the relation is a function.

| $x$ | $y$ | $x$ | $y$ |
| :--- | :--- | :--- | :--- |
| $-3$ | $9$ | $1$ | $1$ |
| $-2$ | $4$ | $2$ | $4$ |
| $-1$ | $1$ | $3$ | $9$ |
| $0$ | $0$ | | |

{{< fillin
  question="Determine the range of the relation in the table above. Enter the numbers separated by commas."
  answer="0,1,4,9"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="Range $=\{0,1,4,9\}$"
  hint="List every $y$-value that appears in the table, each one once."
>}}

{{< multiplechoice
  question="State whether the relation in the table above is a function."
  answer="yes"
  hint="Check whether any $x$-value in the table is paired with two different $y$-values."
>}}
yes
no
{{< /multiplechoice >}}

| $x$ | $y$ | $x$ | $y$ |
| :--- | :--- | :--- | :--- |
| $1$ | $-3$ | $1$ | $1$ |
| $2$ | $-2$ | $2$ | $2$ |
| $3$ | $-1$ | $3$ | $3$ |
| $0$ | $0$ | | |

{{< fillin
  question="Determine the domain of the relation in the table above. Enter the numbers separated by commas."
  answer="0,1,2,3"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="Domain $=\{0,1,2,3\}$"
  hint="List every $x$-value that appears in the table, each one once."
>}}

{{< multiplechoice
  question="State whether the relation in the table above is a function."
  answer="no"
  hint="Check whether any $x$-value in the table is paired with two different $y$-values."
>}}
yes
no
{{< /multiplechoice >}}

The table below lists the NBA championship winners for the years 2001 to 2012.

| Year | Winner |
| :--- | :--- |
| 2001 | LA Lakers |
| 2002 | LA Lakers |
| 2003 | San Antonio Spurs |
| 2004 | Detroit Pistons |
| 2005 | San Antonio Spurs |
| 2006 | Miami Heat |
| 2007 | San Antonio Spurs |
| 2008 | Boston Celtics |
| 2009 | LA Lakers |
| 2010 | LA Lakers |
| 2011 | Dallas Mavericks |
| 2012 | Miami Heat |

{{< multiplechoice
  question="For the NBA table above, consider the relation in which the domain values are the years 2001 to 2012 and the range is the corresponding winner. Is this relation a function?"
  answer="yes"
  hint="Ask how many winners the table lists for each single year."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the NBA table above, consider the relation where the domain values are the winners and the range is the corresponding years. Is this relation a function?"
  answer="no"
  hint="Ask how many years the table lists for each single winner."
>}}
yes
no
{{< /multiplechoice >}}

### Make new functions from two or more given functions

{{< fillin
  question="For $f(x)=x-8$ and $g(x)=5x^2,$ find $f\cdot g.$"
  answer="5x^3-40x^2"
  answerForm="expanded distributed no-like-terms"
  answerDisplay="$(f\cdot g)(x)=5x^3-40x^2$"
  hint="Multiply the two formulas and distribute."
>}}

{{< fillin
  question="For $f(x)=9-x^2$ and $g(x)=x^2-2x-3,$ find $f/g.$ Simplify the result."
  answer="-\frac{x+3}{x+1}"
  answerForm="single-fraction reduced-fraction"
  answerDisplay="$\left(\tfrac{f}{g}\right)(x)=-\tfrac{x+3}{x+1}$"
  hint="Factor the numerator and the denominator, then cancel the common factor, watching its sign."
>}}

{{< fillin
  question="For $f(x)=9-x^2$ and $g(x)=x^2-2x-3,$ determine the domain of $f/g.$ Enter the domain in interval notation."
  answer="(-\infty,-1)\cup(-1,3)\cup(3,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,-1)\cup(-1,3)\cup(3,\infty)$, that is, $x\ne-1,3$"
  hint="Exclude every $x$ that makes $g(x)=0,$ including any whose factor cancels when you simplify."
>}}

{{< fillin
  question="For $f(x)=\tfrac{3}{2x+1}$ and $g(x)=\tfrac{2}{x},$ find $(f\circ g)(x).$ Simplify the result."
  answer="\frac{3x}{4+x}"
  answerForm="single-fraction reduced-fraction"
  answerDisplay="$(f\circ g)(x)=\tfrac{3x}{4+x}$"
  hint="Substitute $g(x)$ for $x$ in $f,$ then clear the fraction inside the denominator by multiplying the top and bottom by $x.$"
>}}

{{< fillin
  question="For $f(x)=\tfrac{3}{2x+1}$ and $g(x)=\tfrac{2}{x},$ find the domain of $(f\circ g)(x).$ Enter the domain in interval notation."
  answer="(-\infty,-4)\cup(-4,0)\cup(0,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,-4)\cup(-4,0)\cup(0,\infty)$, that is, $x\ne0,-4$"
  hint="Exclude the inputs where $g$ is undefined and those where $g(x)$ makes the denominator of $f$ zero."
>}}

{{< fillin
  question="A certain bacterium grows in culture in a circular region. The radius of the circle, measured in centimeters, is given by $r(t)=6-[5/(t^2+1)],$ where $t$ is time measured in hours since a circle of a 1-cm radius of the bacterium was put into the culture. Find the exact area of the bacterial culture in 3 hours. Enter the exact value."
  answer="\frac{121\pi}{4}"
  answerForm="single-term"
  answerDisplay="$A(3)=\tfrac{121\pi}{4}\approx95\text{ cm}^2$"
  hint="Compose the area of a circle, $A(r)=\pi r^2,$ with $r(t),$ then evaluate at $t=3.$"
>}}

### Describe the symmetry properties of a function

For the following exercises, use the vertical line test to determine whether each of the given graphs represents a function. **Assume that a graph continues at both ends if it extends beyond the given grid.** If the graph represents a function, then determine the intervals for which the function is increasing or decreasing, its symmetry about any axis and/or the origin, and whether the function is even, odd, or neither.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph on a grid from −5 to 5 on both axes. The curve comes down steeply from the top of the grid near x = −1.8, touches the x-axis at (−1, 0), rises to (0, 1), falls to touch the x-axis at (1, 0), and climbs steeply to the top of the grid near x = 1.8.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"tickLabels":true,"polynomials":[{"coeffs":[1,0,-2,0,1],"from":-1.799,"to":1.799,"arrows":false}],"yTickSides":[{"at":1,"side":"ne"}]}
{{< /apfigure >}}

{{< multiplechoice
  question="For the graph above, determine the symmetry about any axis and/or the origin."
  answer="the $y$-axis"
  hint="Reflect the right half of the graph across the $y$-axis and rotate the whole graph a half turn about the origin, and see which one lands on the graph."
>}}
the $y$-axis
the origin
the $x$-axis
none of these
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph on a grid from −5 to 5 on both axes, made of three straight pieces: a horizontal line at y = −2 from the left edge of the grid to (−2, −2), a line rising from (−2, −2) through the origin to (2, 2), and a horizontal line at y = 2 from (2, 2) to the right edge of the grid.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"tickLabels":true,"polylines":[{"through":[[-5,-2],[-2,-2],[2,2],[5,2]]}],"xTickSides":[{"at":-1,"side":"nw"}],"yTickSides":[{"at":-1,"side":"se"}]}
{{< /apfigure >}}

{{< multiplechoice
  question="For the graph above, determine the intervals for which the function is increasing. Choose where it is strictly increasing."
  answer="$-2<x<2$"
  hint="Read the graph from left to right and find where it rises."
>}}
$-2<x<2$
$-\infty<x<-2$ and $2<x<\infty$
none
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the graph above, determine whether the function is even, odd, or neither."
  answer="odd"
  hint="Compare the height of the graph at $x$ and at $-x$ for a few values of $x.$"
>}}
even
odd
neither
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph on a grid from −5 to 5 on both axes. A horizontal segment at y = 4 runs from a filled point at (−4, 4) to (0, 4). From (0, 4) a curve falls steeply, crosses the x-axis near x = 1.2, and levels off as it reaches a filled point at (4, −4).","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"tickLabels":true,"segments":[{"from":[-4,4],"to":[0,4]}],"polynomials":[{"coeffs":[4,-3.863946,0.431973,0.008503],"from":0,"to":4,"arrows":false}],"points":[{"at":[-4,4]},{"at":[4,-4]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="For the graph above, determine the symmetry about any axis and/or the origin."
  answer="none of these"
  hint="Reflect the right half of the graph across the $y$-axis and rotate the whole graph a half turn about the origin, and see which one lands on the graph."
>}}
the $y$-axis
the origin
the $x$-axis
none of these
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the graph above, determine the intervals for which the function is decreasing. Choose where it is strictly decreasing."
  answer="$0<x<4$"
  hint="Read the graph from left to right and find where it falls."
>}}
$-4<x<0$
$0<x<4$
none
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 1.1: Review of Functions](https://openstax.org/books/calculus-volume-1/pages/1-1-review-of-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph and diagram is recreated as an apfigure spec on the source window and drawn in one color; the two vertical-line-test curves are fitted to formulas read off the source art, the temperature graphs start their vertical axis at 45 without the source’s axis-break mark, axis titles the source sets sideways are set level, and the graph of $f(x)=\sqrt{x+3}+1$ marks its $y$-intercept with a point. In the example on compositions defined by formulas, the source’s “To find the range of $f$” is corrected to “range of $f\circ g$,” the function whose range that paragraph finds; the page corrects it with a source note. Cross-references to numbered figures, tables, and examples are reworded to point to them in place, and the equation numbers are dropped. Each checkpoint is an interactive component, one per value asked; a domain or a range is asked in interval notation where the source prints set-builder notation or an inequality, and a domain or range that is a finite set is entered as a list. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. In the exercises that ask for function values, $f(0)$ is asked as one multiple choice among values and “undefined”; of the exercises that sketch a graph from a table, the line is plotted on a grid and the other two are asked as a choice among graphs; the NBA exercise asks for the yes-or-no verdicts and not the explanations; the bacterium exercise asks for the exact area only; and the vertical-line-test instruction is shortened to the parts asked: an interval where the function increases or decreases, the symmetry, and whether the function is even, odd, or neither. The graph of $f(x)=x^3-4x$ is drawn on past $x=\pm2$ to the edges of its grid. Small wording slips are corrected: “it lays exactly on top” reads “lies,” and the key terms on decreasing and increasing functions gain their missing “is.”</small>
