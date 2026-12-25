---
title: L’Hôpital’s Rule
description: >-
  Using derivatives to evaluate limits of the indeterminate forms 0/0 and
  ∞/∞, rewriting the other indeterminate forms so the rule applies, and
  comparing the growth rates of functions — adapted from OpenStax Calculus
  Volume 1, Section 4.8.
source_section: "4.8"
weight: 8
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize when to apply L’Hôpital’s rule.
- Identify indeterminate forms produced by quotients, products, subtractions, and powers, and apply L’Hôpital’s rule in each case.
- Describe the relative growth rates of functions.
{{< /callout >}}

In this section, we examine a powerful tool for evaluating limits. This tool, known as **L’Hôpital’s rule**, uses derivatives to calculate limits. With this rule, we will be able to evaluate many limits we have not yet been able to determine. Instead of relying on numerical evidence to conjecture that a limit exists, we will be able to show definitively that a limit exists and to determine its exact value.

## Applying L’Hôpital’s Rule

L’Hôpital’s rule can be used to evaluate limits involving the quotient of two functions. Consider

$$\lim\limits_{x\to a}\tfrac{f(x)}{g(x)}.$$

If $\lim_{x\to a}f(x)=L_1$ and $\lim_{x\to a}g(x)=L_2\ne0,$ then

$$\lim\limits_{x\to a}\tfrac{f(x)}{g(x)}=\tfrac{L_1}{L_2}.$$

However, what happens if $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=0?$ We call this one of the **indeterminate forms**, of type $\tfrac{0}{0}.$ This is considered an indeterminate form because we cannot determine the exact behavior of $\tfrac{f(x)}{g(x)}$ as $x\to a$ without further analysis. We have seen examples of this earlier in the text. For example, consider

$$\lim\limits_{x\to2}\tfrac{x^2-4}{x-2}\quad\text{and}\quad\lim\limits_{x\to0}\tfrac{\sin x}{x}.$$

For the first of these examples, we can evaluate the limit by factoring the numerator and writing

$$\lim\limits_{x\to2}\tfrac{x^2-4}{x-2}=\lim\limits_{x\to2}\tfrac{(x+2)(x-2)}{x-2}=\lim\limits_{x\to2}(x+2)=2+2=4.$$

For $\lim_{x\to0}\tfrac{\sin x}{x}$ we were able to show, using a geometric argument, that

$$\lim\limits_{x\to0}\tfrac{\sin x}{x}=1.$$

Here we use a different technique for evaluating limits such as these. Not only does this technique provide an easier way to evaluate these limits, but also, and more important, it provides us with a way to evaluate many other limits that we could not calculate previously.

The idea behind L’Hôpital’s rule can be explained using local linear approximations. Consider two differentiable functions $f$ and $g$ such that $\lim_{x\to a}f(x)=0=\lim_{x\to a}g(x)$ and such that $g'(a)\ne0.$ For $x$ near $a,$ we can write

$$f(x)\approx f(a)+f'(a)(x-a)$$

and

$$g(x)\approx g(a)+g'(a)(x-a).$$

Therefore,

$$\tfrac{f(x)}{g(x)}\approx\tfrac{f(a)+f'(a)(x-a)}{g(a)+g'(a)(x-a)}.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two curves in the first quadrant that cross at a point above x = a on the x-axis, with a dashed vertical line from a up to the crossing. The curve y = f(x) rises from left to right, slowly at first and then steeply; the curve y = g(x) falls from left to right, slowly at first and then steeply. Two straight lines pass through the crossing point: the rising line y = f(a) + f′(a)(x − a), tangent to y = f(x) there, and the falling line y = g(a) + g′(a)(x − a), tangent to y = g(x) there.","xMin":-0.6,"xMax":16,"yMin":-0.6,"yMax":11,"unit":24,"grid":false,"tickLabels":false,"segments":[{"from":[6.25,2.2787],"to":[14,8.3574]},{"from":[5.775,7.7176],"to":[14.325,2.6633]},{"from":[10,0],"to":[10,5.22],"dashed":true}],"xMarks":[{"at":10,"label":"a"}],"texts":[{"at":[14.4,10.3],"text":"y = f(x)","italic":true,"anchor":"start"},{"at":[14.2,8.0],"text":"y = f(a) + f′(a)(x − a)","italic":true,"anchor":"start"},{"at":[14.5,3.3],"text":"y = g(a) + g′(a)(x − a)","italic":true,"anchor":"start"},{"at":[11.2,0.9],"text":"y = g(x)","italic":true,"anchor":"start"}],"polylines":[{"through":[[0.95,1.5487],[1.0436,1.581],[1.1371,1.6133],[1.2307,1.6456],[1.3243,1.678],[1.4179,1.7103],[1.5114,1.7426],[1.605,1.775],[1.6986,1.8073],[1.7921,1.8396],[1.8857,1.8719],[1.9793,1.9043],[2.0729,1.9366],[2.1664,1.969],[2.26,2.0013],[2.3536,2.0336],[2.4471,2.066],[2.5407,2.0983],[2.6343,2.1307],[2.7279,2.1631],[2.8214,2.1954],[2.915,2.2278],[3.0086,2.2602],[3.1021,2.2925],[3.1957,2.3249],[3.2893,2.3573],[3.3829,2.3897],[3.4764,2.4221],[3.57,2.4545],[3.6636,2.4869],[3.7571,2.5194],[3.8507,2.5518],[3.9443,2.5843],[4.0379,2.6167],[4.1314,2.6492],[4.225,2.6817],[4.3186,2.7142],[4.4121,2.7468],[4.5057,2.7793],[4.5993,2.8119],[4.6929,2.8445],[4.7864,2.8772],[4.88,2.9098],[4.9736,2.9425],[5.0671,2.9753],[5.1607,3.0081],[5.2543,3.0409],[5.3479,3.0738],[5.4414,3.1067],[5.535,3.1397],[5.6286,3.1728],[5.7221,3.2059],[5.8157,3.2392],[5.9093,3.2725],[6.0029,3.3059],[6.0964,3.3394],[6.19,3.3731],[6.2836,3.4068],[6.3771,3.4408],[6.4707,3.4748],[6.5643,3.5091],[6.6579,3.5435],[6.7514,3.5781],[6.845,3.613],[6.9386,3.6481],[7.0321,3.6834],[7.1257,3.7191],[7.2193,3.7551],[7.3129,3.7914],[7.4064,3.8281],[7.5,3.8653],[7.5936,3.9028],[7.6871,3.9409],[7.7807,3.9795],[7.8743,4.0188],[7.9679,4.0586],[8.0614,4.0991],[8.155,4.1404],[8.2486,4.1825],[8.3421,4.2255],[8.4357,4.2694],[8.5293,4.3143],[8.6229,4.3603],[8.7164,4.4075],[8.81,4.456],[8.9036,4.5057],[8.9971,4.557],[9.0907,4.6097],[9.1843,4.6641],[9.2779,4.7201],[9.3714,4.778],[9.465,4.8377],[9.5586,4.8995],[9.6521,4.9633],[9.7457,5.0293],[9.8393,5.0975],[9.9329,5.168],[10.0264,5.2408],[10.12,5.3161],[10.2136,5.3939],[10.3071,5.4742],[10.4007,5.557],[10.4943,5.6424],[10.5879,5.7303],[10.6814,5.8208],[10.775,5.9139],[10.8686,6.0094],[10.9621,6.1074],[11.0557,6.2078],[11.1493,6.3106],[11.2429,6.4157],[11.3364,6.523],[11.43,6.6325],[11.5236,6.744],[11.6171,6.8574],[11.7107,6.9728],[11.8043,7.0899],[11.8979,7.2087],[11.9914,7.3292],[12.085,7.4511],[12.1786,7.5745],[12.2721,7.6991],[12.3657,7.8251],[12.4593,7.9522],[12.5529,8.0803],[12.6464,8.2095],[12.74,8.3396],[12.8336,8.4706],[12.9271,8.6023],[13.0207,8.7349],[13.1143,8.868],[13.2079,9.0019],[13.3014,9.1363],[13.395,9.2712],[13.4886,9.4066],[13.5821,9.5425],[13.6757,9.6787],[13.7693,9.8154],[13.8629,9.9524],[13.9564,10.0897],[14.05,10.2273]]},{"through":[[0.95,7.9725],[1.0464,7.9475],[1.1429,7.9225],[1.2393,7.8975],[1.3357,7.8725],[1.4321,7.8475],[1.5286,7.8226],[1.625,7.7976],[1.7214,7.7726],[1.8179,7.7476],[1.9143,7.7226],[2.0107,7.6976],[2.1071,7.6726],[2.2036,7.6476],[2.3,7.6226],[2.3964,7.5976],[2.4929,7.5726],[2.5893,7.5476],[2.6857,7.5226],[2.7821,7.4976],[2.8786,7.4726],[2.975,7.4476],[3.0714,7.4225],[3.1679,7.3975],[3.2643,7.3725],[3.3607,7.3474],[3.4571,7.3224],[3.5536,7.2973],[3.65,7.2723],[3.7464,7.2472],[3.8429,7.2221],[3.9393,7.197],[4.0357,7.1719],[4.1321,7.1468],[4.2286,7.1217],[4.325,7.0965],[4.4214,7.0714],[4.5179,7.0462],[4.6143,7.021],[4.7107,6.9958],[4.8071,6.9705],[4.9036,6.9453],[5.0,6.92],[5.0964,6.8946],[5.1929,6.8693],[5.2893,6.8439],[5.3857,6.8184],[5.4821,6.7929],[5.5786,6.7674],[5.675,6.7418],[5.7714,6.7161],[5.8679,6.6903],[5.9643,6.6645],[6.0607,6.6386],[6.1571,6.6126],[6.2536,6.5866],[6.35,6.5604],[6.4464,6.534],[6.5429,6.5076],[6.6393,6.481],[6.7357,6.4542],[6.8321,6.4273],[6.9286,6.4002],[7.025,6.3728],[7.1214,6.3453],[7.2179,6.3175],[7.3143,6.2894],[7.4107,6.261],[7.5071,6.2323],[7.6036,6.2032],[7.7,6.1737],[7.7964,6.1438],[7.8929,6.1135],[7.9893,6.0826],[8.0857,6.0512],[8.1821,6.0192],[8.2786,5.9865],[8.375,5.9532],[8.4714,5.9191],[8.5679,5.8841],[8.6643,5.8483],[8.7607,5.8115],[8.8571,5.7737],[8.9536,5.7348],[9.05,5.6948],[9.1464,5.6534],[9.2429,5.6108],[9.3393,5.5667],[9.4357,5.5211],[9.5321,5.474],[9.6286,5.4251],[9.725,5.3746],[9.8214,5.3221],[9.9179,5.2678],[10.0143,5.2115],[10.1107,5.1532],[10.2071,5.0928],[10.3036,5.0302],[10.4,4.9654],[10.4964,4.8983],[10.5929,4.829],[10.6893,4.7574],[10.7857,4.6835],[10.8821,4.6074],[10.9786,4.529],[11.075,4.4483],[11.1714,4.3654],[11.2679,4.2804],[11.3643,4.1932],[11.4607,4.104],[11.5571,4.0128],[11.6536,3.9197],[11.75,3.8247],[11.8464,3.728],[11.9429,3.6296],[12.0393,3.5295],[12.1357,3.428],[12.2321,3.325],[12.3286,3.2207],[12.425,3.1151],[12.5214,3.0083],[12.6179,2.9005],[12.7143,2.7915],[12.8107,2.6816],[12.9071,2.5709],[13.0036,2.4592],[13.1,2.3468],[13.1964,2.2337],[13.2929,2.12],[13.3893,2.0056],[13.4857,1.8907],[13.5821,1.7753],[13.6786,1.6593],[13.775,1.543],[13.8714,1.4263],[13.9679,1.3092],[14.0643,1.1917],[14.1607,1.074],[14.2571,0.956],[14.3536,0.8377],[14.45,0.7192]]}]}
{{< /apfigure >}}

*If $\lim_{x\to a}f(x)=\lim_{x\to a}g(x),$ then the ratio $f(x)/g(x)$ is approximately equal to the ratio of their linear approximations near $a.$ The curves here meet above the $x$-axis; in the $\tfrac{0}{0}$ case they meet on it, at $(a,0).$*

Since $f$ is differentiable at $a,$ then $f$ is continuous at $a,$ and therefore $f(a)=\lim_{x\to a}f(x)=0.$ Similarly, $g(a)=\lim_{x\to a}g(x)=0.$ If we also assume that $f'$ and $g'$ are continuous at $x=a,$ then $f'(a)=\lim_{x\to a}f'(x)$ and $g'(a)=\lim_{x\to a}g'(x).$ Using these ideas, we conclude that

$$\lim\limits_{x\to a}\tfrac{f(x)}{g(x)}=\lim\limits_{x\to a}\tfrac{f'(x)(x-a)}{g'(x)(x-a)}=\lim\limits_{x\to a}\tfrac{f'(x)}{g'(x)}.$$

Note that the assumption that $f'$ and $g'$ are continuous at $a$ and $g'(a)\ne0$ can be loosened. We state L’Hôpital’s rule formally for the indeterminate form $\tfrac{0}{0}.$ Also note that the notation $\tfrac{0}{0}$ does not mean we are actually dividing zero by zero. Rather, we are using the notation $\tfrac{0}{0}$ to represent a quotient of limits, each of which is zero.

{{< callout type="info" >}}
**L’Hôpital’s Rule (0/0 Case).** Suppose $f$ and $g$ are differentiable functions over an open interval containing $a,$ except possibly at $a.$ If $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=0,$ then

$$\lim\limits_{x\to a}\tfrac{f(x)}{g(x)}=\lim\limits_{x\to a}\tfrac{f'(x)}{g'(x)},$$

assuming the limit on the right exists or is $\infty$ or $-\infty.$ This result also holds if we are considering one-sided limits, or if $a=\infty$ or $-\infty.$
{{< /callout >}}

*Source note:* the source prints “if $a=\infty$ and $-\infty$”; it reads “or” here, as the rule for the $\infty/\infty$ case says.

**Proof**

We provide a proof of this theorem in the special case when $f,$ $g,$ $f',$ and $g'$ are all continuous over an open interval containing $a$ and $g'(a)\ne0.$ In that case, since $\lim_{x\to a}f(x)=0=\lim_{x\to a}g(x)$ and $f$ and $g$ are continuous at $a,$ it follows that $f(a)=0=g(a).$ Therefore,

$$\begin{array}{rcll}\lim\limits_{x\to a}\tfrac{f(x)}{g(x)}&=&\lim\limits_{x\to a}\tfrac{f(x)-f(a)}{g(x)-g(a)}&\quad\text{since }f(a)=0=g(a)\\[8pt] &=&\lim\limits_{x\to a}\cfrac{\tfrac{f(x)-f(a)}{x-a}}{\tfrac{g(x)-g(a)}{x-a}}&\quad\text{algebra}\\[12pt] &=&\cfrac{\lim\limits_{x\to a}\tfrac{f(x)-f(a)}{x-a}}{\lim\limits_{x\to a}\tfrac{g(x)-g(a)}{x-a}}&\quad\text{limit of a quotient}\\[12pt] &=&\tfrac{f'(a)}{g'(a)}&\quad\text{definition of the derivative}\\[8pt] &=&\cfrac{\lim\limits_{x\to a}f'(x)}{\lim\limits_{x\to a}g'(x)}&\quad\text{continuity of }f'\text{ and }g'\\[12pt] &=&\lim\limits_{x\to a}\tfrac{f'(x)}{g'(x)}.&\quad\text{limit of a quotient}\end{array}$$

Note that L’Hôpital’s rule states we can calculate the limit of a quotient $\tfrac{f}{g}$ by considering the limit of the quotient of the derivatives $\tfrac{f'}{g'}.$ It is important to realize that we are not calculating the derivative of the quotient $\tfrac{f}{g}.$

□

*Source note:* the source’s special case does not name $g'(a)\ne0;$ the two steps that take the limit of a quotient divide by $g'(a),$ so the condition is stated here.

### Example: Applying L’Hôpital’s Rule (0/0 Case)

Evaluate each of the following limits by applying L’Hôpital’s rule.

a. $\lim_{x\to0}\tfrac{1-\cos x}{x}$

b. $\lim_{x\to1}\tfrac{\sin(\pi x)}{\ln x}$

c. $\lim_{x\to\infty}\tfrac{e^{1/x}-1}{1/x}$

d. $\lim_{x\to0}\tfrac{\sin x-x}{x^2}$

**Solution**

a. Since the numerator $1-\cos x\to0$ and the denominator $x\to0,$ we can apply L’Hôpital’s rule to evaluate this limit. We have

$$\begin{array}{rcl}\lim\limits_{x\to0}\tfrac{1-\cos x}{x}&=&\lim\limits_{x\to0}\cfrac{\tfrac{d}{dx}(1-\cos x)}{\tfrac{d}{dx}(x)}\\[12pt] &=&\lim\limits_{x\to0}\tfrac{\sin x}{1}\\[8pt] &=&\cfrac{\lim\limits_{x\to0}(\sin x)}{\lim\limits_{x\to0}(1)}\\[12pt] &=&\tfrac{0}{1}=0.\end{array}$$

b. As $x\to1,$ the numerator $\sin(\pi x)\to0$ and the denominator $\ln(x)\to0.$ Therefore, we can apply L’Hôpital’s rule. We obtain

$$\begin{array}{rcl}\lim\limits_{x\to1}\tfrac{\sin(\pi x)}{\ln x}&=&\lim\limits_{x\to1}\tfrac{\pi\cos(\pi x)}{1/x}\\[8pt] &=&\lim\limits_{x\to1}(\pi x)\cos(\pi x)\\[8pt] &=&(\pi\cdot1)(-1)=-\pi.\end{array}$$

c. As $x\to\infty,$ the numerator $e^{1/x}-1\to0$ and the denominator $\left(\tfrac{1}{x}\right)\to0.$ Therefore, we can apply L’Hôpital’s rule. We obtain

$$\lim\limits_{x\to\infty}\cfrac{e^{1/x}-1}{\tfrac{1}{x}}=\lim\limits_{x\to\infty}\cfrac{e^{1/x}\left(\tfrac{-1}{x^2}\right)}{\left(\tfrac{-1}{x^2}\right)}=\lim\limits_{x\to\infty}e^{1/x}=e^0=1.$$

d. As $x\to0,$ both the numerator and denominator approach zero. Therefore, we can apply L’Hôpital’s rule. We obtain

$$\lim\limits_{x\to0}\tfrac{\sin x-x}{x^2}=\lim\limits_{x\to0}\tfrac{\cos x-1}{2x}.$$

Since the numerator and denominator of this new quotient both approach zero as $x\to0,$ we apply L’Hôpital’s rule again. In doing so, we see that

$$\lim\limits_{x\to0}\tfrac{\cos x-1}{2x}=\lim\limits_{x\to0}\tfrac{-\sin x}{2}=0.$$

Therefore, we conclude that

$$\lim\limits_{x\to0}\tfrac{\sin x-x}{x^2}=0.$$

{{< fillin
  question="Evaluate $\lim_{x\to0}\tfrac{x}{\tan x}.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}\tfrac{x}{\tan x}=1$"
  hint="$\tfrac{d}{dx}\tan x=\sec^2x$"
>}}

We can also use L’Hôpital’s rule to evaluate limits of quotients $\tfrac{f(x)}{g(x)}$ in which $f(x)\to\pm\infty$ and $g(x)\to\pm\infty.$ Limits of this form are classified as **indeterminate forms of type** $\infty/\infty.$ Again, note that we are not actually dividing $\infty$ by $\infty.$ Since $\infty$ is not a real number, that is impossible; rather, $\infty/\infty$ is used to represent a quotient of limits, each of which is $\infty$ or $-\infty.$

{{< callout type="info" >}}
**L’Hôpital’s Rule ($\infty/\infty$ Case).** Suppose $f$ and $g$ are differentiable functions over an open interval containing $a,$ except possibly at $a.$ Suppose $\lim_{x\to a}f(x)=\infty$ (or $-\infty$) and $\lim_{x\to a}g(x)=\infty$ (or $-\infty$). Then,

$$\lim\limits_{x\to a}\tfrac{f(x)}{g(x)}=\lim\limits_{x\to a}\tfrac{f'(x)}{g'(x)},$$

assuming the limit on the right exists or is $\infty$ or $-\infty.$ This result also holds if the limit is infinite, if $a=\infty$ or $-\infty,$ or the limit is one-sided.
{{< /callout >}}

### Example: Applying L’Hôpital’s Rule ($\infty/\infty$ Case)

Evaluate each of the following limits by applying L’Hôpital’s rule.

a. $\lim_{x\to\infty}\tfrac{3x+5}{2x+1}$

b. $\lim_{x\to0^+}\tfrac{\ln x}{\cot x}$

**Solution**

a. Since $3x+5$ and $2x+1$ are first-degree polynomials with positive leading coefficients, $\lim_{x\to\infty}(3x+5)=\infty$ and $\lim_{x\to\infty}(2x+1)=\infty.$ Therefore, we apply L’Hôpital’s rule and obtain

$$\lim\limits_{x\to\infty}\tfrac{3x+5}{2x+1}=\lim\limits_{x\to\infty}\tfrac{3}{2}=\tfrac{3}{2}.$$

Note that this limit can also be calculated without invoking L’Hôpital’s rule. Earlier in the chapter we showed how to evaluate such a limit by dividing the numerator and denominator by the highest power of $x$ in the denominator. In doing so, we saw that

$$\lim\limits_{x\to\infty}\tfrac{3x+5}{2x+1}=\lim\limits_{x\to\infty}\tfrac{3+5/x}{2+1/x}=\tfrac{3}{2}.$$

L’Hôpital’s rule provides us with an alternative means of evaluating this type of limit.

b. Here, $\lim_{x\to0^+}\ln x=-\infty$ and $\lim_{x\to0^+}\cot x=\infty.$ Therefore, we can apply L’Hôpital’s rule and obtain

$$\lim\limits_{x\to0^+}\tfrac{\ln x}{\cot x}=\lim\limits_{x\to0^+}\tfrac{1/x}{-\csc^2x}=\lim\limits_{x\to0^+}\tfrac{1}{-x\csc^2x}.$$

Now as $x\to0^+,$ $\csc^2x\to\infty.$ Therefore, the first term in the denominator is approaching zero and the second term is getting really large. In such a case, anything can happen with the product. Therefore, we cannot make any conclusion yet. To evaluate the limit, we use the definition of $\csc x$ to write

$$\lim\limits_{x\to0^+}\tfrac{1}{-x\csc^2x}=\lim\limits_{x\to0^+}\tfrac{\sin^2x}{-x}.$$

Now $\lim_{x\to0^+}\sin^2x=0$ and $\lim_{x\to0^+}x=0,$ so we apply L’Hôpital’s rule again. We find

$$\lim\limits_{x\to0^+}\tfrac{\sin^2x}{-x}=\lim\limits_{x\to0^+}\tfrac{2\sin x\cos x}{-1}=\tfrac{0}{-1}=0.$$

We conclude that

$$\lim\limits_{x\to0^+}\tfrac{\ln x}{\cot x}=0.$$

{{< fillin
  question="Evaluate $\lim_{x\to\infty}\tfrac{\ln x}{5x}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to\infty}\tfrac{\ln x}{5x}=0$"
  hint="$\tfrac{d}{dx}\ln x=\tfrac{1}{x}$"
>}}

As mentioned, L’Hôpital’s rule is an extremely useful tool for evaluating limits. It is important to remember, however, that to apply L’Hôpital’s rule to a quotient $\tfrac{f(x)}{g(x)},$ it is essential that the limit of $\tfrac{f(x)}{g(x)}$ be of the form $\tfrac{0}{0}$ or $\infty/\infty.$ Consider the following example.

### Example: When L’Hôpital’s Rule Does Not Apply

Consider $\lim_{x\to1}\tfrac{x^2+5}{3x+4}.$ Show that the limit cannot be evaluated by applying L’Hôpital’s rule.

**Solution**

Because the limits of the numerator and denominator are not both zero and are not both infinite, we cannot apply L’Hôpital’s rule. If we try to do so, we get

$$\tfrac{d}{dx}(x^2+5)=2x$$

and

$$\tfrac{d}{dx}(3x+4)=3.$$

At which point we would conclude erroneously that

$$\lim\limits_{x\to1}\tfrac{x^2+5}{3x+4}=\lim\limits_{x\to1}\tfrac{2x}{3}=\tfrac{2}{3}.$$

However, since $\lim_{x\to1}(x^2+5)=6$ and $\lim_{x\to1}(3x+4)=7,$ we actually have

$$\lim\limits_{x\to1}\tfrac{x^2+5}{3x+4}=\tfrac{6}{7}.$$

We can conclude that

$$\lim\limits_{x\to1}\tfrac{x^2+5}{3x+4}\ne\lim\limits_{x\to1}\cfrac{\tfrac{d}{dx}(x^2+5)}{\tfrac{d}{dx}(3x+4)}.$$

{{< multiplechoice
  question="Explain why we cannot apply L’Hôpital’s rule to evaluate $\lim_{x\to0^+}\tfrac{\cos x}{x}.$ Choose the reason."
  answer="The numerator approaches $1,$ so the quotient is of neither form $\tfrac{0}{0}$ nor $\infty/\infty.$"
  hint="Determine the limits of the numerator and denominator separately."
>}}
The limit is one-sided, and the rule applies only to two-sided limits.
The numerator approaches $1,$ so the quotient is of neither form $\tfrac{0}{0}$ nor $\infty/\infty.$
The denominator approaches $0,$ and the rule never applies to a denominator that approaches $0.$
The function $\cos x$ is not differentiable at $x=0,$ so the rule cannot be used.
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate $\lim_{x\to0^+}\tfrac{\cos x}{x}$ by other means. Enter a number, $\infty$, or $-\infty$."
  answer="\infty"
  answerDisplay="$\lim_{x\to0^+}\tfrac{\cos x}{x}=\infty$"
  hint="Find what the numerator and the denominator each approach as $x\to0^+,$ and note the sign of the denominator."
>}}

## Other Indeterminate Forms

L’Hôpital’s rule is very useful for evaluating limits involving the indeterminate forms $\tfrac{0}{0}$ and $\infty/\infty.$ However, we can also use L’Hôpital’s rule to help evaluate limits involving other indeterminate forms that arise when evaluating limits. The expressions $0\cdot\infty,$ $\infty-\infty,$ $1^\infty,$ $\infty^0,$ and $0^0$ are all considered indeterminate forms. These expressions are not real numbers. Rather, they represent forms that arise when trying to evaluate certain limits. Next we realize why these are indeterminate forms and then understand how to use L’Hôpital’s rule in these cases. The key idea is that we must rewrite the indeterminate forms in such a way that we arrive at the indeterminate form $\tfrac{0}{0}$ or $\infty/\infty.$

## Indeterminate Form of Type $0\cdot\infty$

Suppose we want to evaluate $\lim_{x\to a}(f(x)\cdot g(x)),$ where $f(x)\to0$ and $g(x)\to\infty$ (or $-\infty$) as $x\to a.$ Since one term in the product is approaching zero but the other term is becoming arbitrarily large (in magnitude), anything can happen to the product. We use the notation $0\cdot\infty$ to denote the form that arises in this situation. The expression $0\cdot\infty$ is considered indeterminate because we cannot determine without further analysis the exact behavior of the product $f(x)g(x)$ as $x\to a.$ For example, let $n$ be a positive integer and consider

$$f(x)=\tfrac{1}{(x^n+1)}\quad\text{and}\quad g(x)=3x^2.$$

As $x\to\infty,$ $f(x)\to0$ and $g(x)\to\infty.$ However, the limit as $x\to\infty$ of $f(x)g(x)=\tfrac{3x^2}{(x^n+1)}$ varies, depending on $n.$ If $n=2,$ then $\lim_{x\to\infty}f(x)g(x)=3.$ If $n=1,$ then $\lim_{x\to\infty}f(x)g(x)=\infty.$ If $n=3,$ then $\lim_{x\to\infty}f(x)g(x)=0.$ Here we consider another limit involving the indeterminate form $0\cdot\infty$ and show how to rewrite the function as a quotient to use L’Hôpital’s rule.

### Example: Indeterminate Form of Type $0\cdot\infty$

Evaluate $\lim_{x\to0^+}x\ln x.$

**Solution**

First, rewrite the function $x\ln x$ as a quotient to apply L’Hôpital’s rule. If we write

$$x\ln x=\tfrac{\ln x}{1/x},$$

we see that $\ln x\to-\infty$ as $x\to0^+$ and $\tfrac{1}{x}\to\infty$ as $x\to0^+.$ Therefore, we can apply L’Hôpital’s rule and obtain

$$\lim\limits_{x\to0^+}\tfrac{\ln x}{1/x}=\lim\limits_{x\to0^+}\cfrac{\tfrac{d}{dx}(\ln x)}{\tfrac{d}{dx}(1/x)}=\lim\limits_{x\to0^+}\tfrac{1/x}{-1/x^2}=\lim\limits_{x\to0^+}(-x)=0.$$

We conclude that

$$\lim\limits_{x\to0^+}x\ln x=0.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = x ln x for x from 0 to about 4.2. The curve starts at the origin, dips just below the x-axis to a low point near (0.37, −0.37), crosses the x-axis at x = 1, and rises to about (4.2, 6).","xMin":-1,"xMax":8.6,"yMin":-2.4,"yMax":6.5,"unit":26,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"xMarks":[{"at":1},{"at":3},{"at":5},{"at":7}],"yMarks":[{"at":-1},{"at":1},{"at":3},{"at":5}],"polylines":[{"through":[[0,0],[0.002,-0.0123],[0.006,-0.0306],[0.0114,-0.0511],[0.0181,-0.0726],[0.0259,-0.0946],[0.0346,-0.1165],[0.0443,-0.1381],[0.0549,-0.1593],[0.0663,-0.1798],[0.0784,-0.1996],[0.0914,-0.2186],[0.105,-0.2366],[0.1193,-0.2537],[0.1344,-0.2697],[0.15,-0.2846],[0.1664,-0.2984],[0.1833,-0.311],[0.2009,-0.3224],[0.219,-0.3326],[0.2378,-0.3415],[0.2571,-0.3492],[0.2769,-0.3556],[0.2973,-0.3606],[0.3183,-0.3644],[0.3398,-0.3668],[0.3618,-0.3678],[0.3843,-0.3675],[0.4073,-0.3658],[0.4308,-0.3628],[0.4549,-0.3583],[0.4794,-0.3525],[0.5043,-0.3452],[0.5298,-0.3366],[0.5557,-0.3265],[0.5821,-0.315],[0.6089,-0.3021],[0.6362,-0.2877],[0.664,-0.2719],[0.6921,-0.2547],[0.7207,-0.236],[0.7498,-0.2159],[0.7793,-0.1944],[0.8092,-0.1713],[0.8395,-0.1469],[0.8702,-0.121],[0.9014,-0.0936],[0.9329,-0.0648],[0.9649,-0.0345],[0.9972,-0.0028],[1.03,0.0304],[1.0632,0.0651],[1.0967,0.1012],[1.1306,0.1388],[1.165,0.1779],[1.1997,0.2184],[1.2348,0.2604],[1.2702,0.3038],[1.3061,0.3488],[1.3423,0.3952],[1.3789,0.443],[1.4158,0.4923],[1.4532,0.5431],[1.4908,0.5954],[1.5289,0.6491],[1.5673,0.7042],[1.606,0.7609],[1.6452,0.819],[1.6846,0.8786],[1.7244,0.9396],[1.7646,1.0021],[1.8051,1.0661],[1.8459,1.1315],[1.8871,1.1984],[1.9287,1.2668],[1.9705,1.3366],[2.0127,1.4079],[2.0553,1.4807],[2.0982,1.5549],[2.1414,1.6305],[2.1849,1.7076],[2.2288,1.7862],[2.2729,1.8663],[2.3175,1.9477],[2.3623,2.0307],[2.4074,2.1151],[2.4529,2.201],[2.4987,2.2883],[2.5448,2.377],[2.5913,2.4672],[2.638,2.5589],[2.6851,2.652],[2.7324,2.7466],[2.7801,2.8426],[2.8281,2.9401],[2.8764,3.039],[2.925,3.1393],[2.9739,3.2411],[3.0231,3.3443],[3.0726,3.449],[3.1224,3.5551],[3.1725,3.6627],[3.2229,3.7717],[3.2736,3.8821],[3.3246,3.994],[3.3759,4.1073],[3.4275,4.2221],[3.4794,4.3383],[3.5315,4.4559],[3.584,4.5749],[3.6368,4.6954],[3.6898,4.8173],[3.7431,4.9406],[3.7967,5.0654],[3.8507,5.1916],[3.9048,5.3192],[3.9593,5.4483],[4.0141,5.5787],[4.0691,5.7106],[4.1244,5.844],[4.18,5.9787]]}],"texts":[{"at":[4.35,4.8],"text":"y = x ln x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*Finding the limit at $x=0$ of the function $f(x)=x\ln x.$*

{{< fillin
  question="Evaluate $\lim_{x\to0}x\cot x.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}x\cot x=1$"
  hint="Write $x\cot x=\tfrac{x\cos x}{\sin x}.$"
>}}

## Indeterminate Form of Type $\infty-\infty$

Another type of indeterminate form is $\infty-\infty.$ Consider the following example. Let $n$ be a positive integer and let $f(x)=3x^n$ and $g(x)=3x^2+5.$ As $x\to\infty,$ $f(x)\to\infty$ and $g(x)\to\infty.$ We are interested in $\lim_{x\to\infty}(f(x)-g(x)).$ Depending on whether $f(x)$ grows faster, $g(x)$ grows faster, or they grow at the same rate, as we see next, anything can happen in this limit. Since $f(x)\to\infty$ and $g(x)\to\infty,$ we write $\infty-\infty$ to denote the form of this limit. As with our other indeterminate forms, $\infty-\infty$ has no meaning on its own and we must do more analysis to determine the value of the limit. For example, suppose the exponent $n$ in the function $f(x)=3x^n$ is $n=3,$ then

$$\lim\limits_{x\to\infty}(f(x)-g(x))=\lim\limits_{x\to\infty}(3x^3-3x^2-5)=\infty.$$

On the other hand, if $n=2,$ then

$$\lim\limits_{x\to\infty}(f(x)-g(x))=\lim\limits_{x\to\infty}(3x^2-3x^2-5)=-5.$$

However, if $n=1,$ then

$$\lim\limits_{x\to\infty}(f(x)-g(x))=\lim\limits_{x\to\infty}(3x-3x^2-5)=-\infty.$$

Therefore, the limit cannot be determined by considering only $\infty-\infty.$ Next we see how to rewrite an expression involving the indeterminate form $\infty-\infty$ as a fraction to apply L’Hôpital’s rule.

### Example: Indeterminate Form of Type $\infty-\infty$

Evaluate $\lim_{x\to0^+}\left(\tfrac{1}{x^2}-\tfrac{1}{\tan x}\right).$

**Solution**

By combining the fractions, we can write the function as a quotient. Since the least common denominator is $x^2\tan x,$ we have

$$\tfrac{1}{x^2}-\tfrac{1}{\tan x}=\tfrac{(\tan x)-x^2}{x^2\tan x}.$$

As $x\to0^+,$ the numerator $\tan x-x^2\to0$ and the denominator $x^2\tan x\to0.$ Therefore, we can apply L’Hôpital’s rule. Taking the derivatives of the numerator and the denominator, we have

$$\lim\limits_{x\to0^+}\tfrac{(\tan x)-x^2}{x^2\tan x}=\lim\limits_{x\to0^+}\tfrac{(\sec^2x)-2x}{x^2\sec^2x+2x\tan x}.$$

As $x\to0^+,$ $(\sec^2x)-2x\to1$ and $x^2\sec^2x+2x\tan x\to0.$ Since the denominator is positive as $x$ approaches zero from the right, we conclude that

$$\lim\limits_{x\to0^+}\tfrac{(\sec^2x)-2x}{x^2\sec^2x+2x\tan x}=\infty.$$

Therefore,

$$\lim\limits_{x\to0^+}\left(\tfrac{1}{x^2}-\tfrac{1}{\tan x}\right)=\infty.$$

{{< fillin
  question="Evaluate $\lim_{x\to0^+}\left(\tfrac{1}{x}-\tfrac{1}{\sin x}\right).$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0^+}\left(\tfrac{1}{x}-\tfrac{1}{\sin x}\right)=0$"
  hint="Rewrite the difference of fractions as a single fraction."
>}}

Another type of indeterminate form that arises when evaluating limits involves exponents. The expressions $0^0,$ $\infty^0,$ and $1^\infty$ are all indeterminate forms. On their own, these expressions are meaningless because we cannot actually evaluate these expressions as we would evaluate an expression involving real numbers. Rather, these expressions represent forms that arise when finding limits. Now we examine how L’Hôpital’s rule can be used to evaluate limits involving these indeterminate forms.

Since L’Hôpital’s rule applies to quotients, we use the natural logarithm function and its properties to reduce a problem evaluating a limit involving exponents to a related problem involving a limit of a quotient. For example, suppose we want to evaluate $\lim_{x\to a}f(x)^{g(x)}$ and we arrive at the indeterminate form $\infty^0.$ (The indeterminate forms $0^0$ and $1^\infty$ can be handled similarly.) We proceed as follows. Let

$$y=f(x)^{g(x)}.$$

Then,

$$\ln y=\ln\left(f(x)^{g(x)}\right)=g(x)\ln(f(x)).$$

Therefore,

$$\lim\limits_{x\to a}[\ln(y)]=\lim\limits_{x\to a}[g(x)\ln(f(x))].$$

Since $\lim_{x\to a}f(x)=\infty,$ we know that $\lim_{x\to a}\ln(f(x))=\infty.$ Therefore, $\lim_{x\to a}g(x)\ln(f(x))$ is of the indeterminate form $0\cdot\infty,$ and we can use the techniques discussed earlier to rewrite the expression $g(x)\ln(f(x))$ in a form so that we can apply L’Hôpital’s rule. Suppose $\lim_{x\to a}g(x)\ln(f(x))=L,$ where $L$ may be $\infty$ or $-\infty.$ Then

$$\lim\limits_{x\to a}[\ln(y)]=L.$$

Since the natural logarithm function is continuous, we conclude that

$$\ln\left(\lim\limits_{x\to a}y\right)=L,$$

which gives us

$$\lim\limits_{x\to a}y=\lim\limits_{x\to a}f(x)^{g(x)}=e^L.$$

### Example: Indeterminate Form of Type $\infty^0$

Evaluate $\lim_{x\to\infty}x^{1/x}.$

**Solution**

Let $y=x^{1/x}.$ Then,

$$\ln y=\ln\left(x^{1/x}\right)=\tfrac{1}{x}\ln x=\tfrac{\ln x}{x}.$$

We need to evaluate $\lim_{x\to\infty}\tfrac{\ln x}{x}.$ Applying L’Hôpital’s rule, we obtain

$$\lim\limits_{x\to\infty}\ln y=\lim\limits_{x\to\infty}\tfrac{\ln x}{x}=\lim\limits_{x\to\infty}\tfrac{1/x}{1}=0.$$

Therefore, $\lim_{x\to\infty}\ln y=0.$ Since the natural logarithm function is continuous, we conclude that

$$\ln\left(\lim\limits_{x\to\infty}y\right)=0,$$

which leads to

$$\lim\limits_{x\to\infty}y=\lim\limits_{x\to\infty}e^{\ln(y)}=e^{\lim_{x\to\infty}\ln(y)}=e^0=1.$$

*Source note:* the source leaves the limit sign off the second step of this line, puts one on the constant after it, and prints “(All limits $x\ge\infty$.)”; here each limit sign stands on the step it belongs to, and every limit is as $x\to\infty.$

Hence,

$$\lim\limits_{x\to\infty}x^{1/x}=1.$$

{{< fillin
  question="Evaluate $\lim_{x\to\infty}x^{1/\ln(x)}.$ Enter the exact value."
  answer="e"
  answerForm="no-like-terms"
  answerDisplay="$\lim_{x\to\infty}x^{1/\ln(x)}=e$"
  hint="Let $y=x^{1/\ln(x)}$ and apply the natural logarithm to both sides of the equation."
>}}

### Example: Indeterminate Form of Type $0^0$

Evaluate $\lim_{x\to0^+}x^{\sin x}.$

**Solution**

Let

$$y=x^{\sin x}.$$

Therefore,

$$\ln y=\ln\left(x^{\sin x}\right)=\sin x\ln x.$$

We now evaluate $\lim_{x\to0^+}\sin x\ln x.$ Since $\lim_{x\to0^+}\sin x=0$ and $\lim_{x\to0^+}\ln x=-\infty,$ we have the indeterminate form $0\cdot\infty.$ To apply L’Hôpital’s rule, we need to rewrite $\sin x\ln x$ as a fraction. We could write

$$\sin x\ln x=\tfrac{\sin x}{1/\ln x}$$

or

$$\sin x\ln x=\tfrac{\ln x}{1/\sin x}=\tfrac{\ln x}{\csc x}.$$

Let’s consider the first option. In this case, applying L’Hôpital’s rule, we would obtain

$$\lim\limits_{x\to0^+}\sin x\ln x=\lim\limits_{x\to0^+}\tfrac{\sin x}{1/\ln x}=\lim\limits_{x\to0^+}\tfrac{\cos x}{-1/\left(x(\ln x)^2\right)}=\lim\limits_{x\to0^+}\left(-x(\ln x)^2\cos x\right).$$

Unfortunately, we not only have another expression involving the indeterminate form $0\cdot\infty,$ but the new limit is even more complicated to evaluate than the one with which we started. Instead, we try the second option. By writing

$$\sin x\ln x=\tfrac{\ln x}{1/\sin x}=\tfrac{\ln x}{\csc x},$$

and applying L’Hôpital’s rule, we obtain

$$\lim\limits_{x\to0^+}\sin x\ln x=\lim\limits_{x\to0^+}\tfrac{\ln x}{\csc x}=\lim\limits_{x\to0^+}\tfrac{1/x}{-\csc x\cot x}=\lim\limits_{x\to0^+}\tfrac{-1}{x\csc x\cot x}.$$

Using the fact that $\csc x=\tfrac{1}{\sin x}$ and $\cot x=\tfrac{\cos x}{\sin x},$ we can rewrite the expression on the right-hand side as

$$\lim\limits_{x\to0^+}\tfrac{-\sin^2x}{x\cos x}=\lim\limits_{x\to0^+}\left[\tfrac{\sin x}{x}\cdot(-\tan x)\right]=\left(\lim\limits_{x\to0^+}\tfrac{\sin x}{x}\right)\cdot\left(\lim\limits_{x\to0^+}(-\tan x)\right)=1\cdot0=0.$$

We conclude that $\lim_{x\to0^+}\ln y=0.$ Therefore, $\ln\left(\lim_{x\to0^+}y\right)=0$ and we have

$$\lim\limits_{x\to0^+}y=\lim\limits_{x\to0^+}x^{\sin x}=e^0=1.$$

Hence,

$$\lim\limits_{x\to0^+}x^{\sin x}=1.$$

{{< fillin
  question="Evaluate $\lim_{x\to0^+}x^x.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0^+}x^x=1$"
  hint="Let $y=x^x$ and take the natural logarithm of both sides of the equation."
>}}

## Growth Rates of Functions

Suppose the functions $f$ and $g$ both approach infinity as $x\to\infty.$ Although the values of both functions become arbitrarily large as the values of $x$ become sufficiently large, sometimes one function is growing more quickly than the other. For example, $f(x)=x^2$ and $g(x)=x^3$ both approach infinity as $x\to\infty.$ However, as shown in the following table, the values of $x^3$ are growing much faster than the values of $x^2.$

| $x$ | $10$ | $100$ | $1{,}000$ | $10{,}000$ |
| :--- | :--- | :--- | :--- | :--- |
| $f(x)=x^2$ | $100$ | $10{,}000$ | $1{,}000{,}000$ | $100{,}000{,}000$ |
| $g(x)=x^3$ | $1{,}000$ | $1{,}000{,}000$ | $1{,}000{,}000{,}000$ | $1{,}000{,}000{,}000{,}000$ |

*Comparing the Growth Rates of $x^2$ and $x^3$*

In fact,

$$\lim\limits_{x\to\infty}\tfrac{x^3}{x^2}=\lim\limits_{x\to\infty}x=\infty;\quad\text{or, equivalently,}\quad\lim\limits_{x\to\infty}\tfrac{x^2}{x^3}=\lim\limits_{x\to\infty}\tfrac{1}{x}=0.$$

As a result, we say $x^3$ is growing more rapidly than $x^2$ as $x\to\infty.$ On the other hand, for $f(x)=x^2$ and $g(x)=3x^2+4x+1,$ although the values of $g(x)$ are always greater than the values of $f(x)$ for $x>0,$ each value of $g(x)$ is roughly three times the corresponding value of $f(x)$ as $x\to\infty,$ as shown in the following table. In fact,

$$\lim\limits_{x\to\infty}\tfrac{x^2}{3x^2+4x+1}=\tfrac{1}{3}.$$

| $x$ | $10$ | $100$ | $1{,}000$ | $10{,}000$ |
| :--- | :--- | :--- | :--- | :--- |
| $f(x)=x^2$ | $100$ | $10{,}000$ | $1{,}000{,}000$ | $100{,}000{,}000$ |
| $g(x)=3x^2+4x+1$ | $341$ | $30{,}401$ | $3{,}004{,}001$ | $300{,}040{,}001$ |

*Comparing the Growth Rates of $x^2$ and $3x^2+4x+1$*

In this case, we say that $x^2$ and $3x^2+4x+1$ are growing at the same rate as $x\to\infty.$

More generally, suppose $f$ and $g$ are two functions that approach infinity as $x\to\infty.$ We say $g$ grows more rapidly than $f$ as $x\to\infty$ if

$$\lim\limits_{x\to\infty}\tfrac{g(x)}{f(x)}=\infty;\quad\text{or, equivalently,}\quad\lim\limits_{x\to\infty}\tfrac{f(x)}{g(x)}=0.$$

On the other hand, if there exists a constant $M\ne0$ such that

$$\lim\limits_{x\to\infty}\tfrac{f(x)}{g(x)}=M,$$

we say $f$ and $g$ grow at the same rate as $x\to\infty.$

Next we see how to use L’Hôpital’s rule to compare the growth rates of power, exponential, and logarithmic functions.

### Example: Comparing the Growth Rates of $\ln(x),$ $x^2,$ and $e^x$

For each of the following pairs of functions, use L’Hôpital’s rule to evaluate $\lim_{x\to\infty}\left(\tfrac{f(x)}{g(x)}\right).$

a. $f(x)=x^2$ and $g(x)=e^x$

b. $f(x)=\ln(x)$ and $g(x)=x^2$

**Solution**

a. Since $\lim_{x\to\infty}x^2=\infty$ and $\lim_{x\to\infty}e^x=\infty,$ we can use L’Hôpital’s rule to evaluate $\lim_{x\to\infty}\left[\tfrac{x^2}{e^x}\right].$ We obtain

$$\lim\limits_{x\to\infty}\tfrac{x^2}{e^x}=\lim\limits_{x\to\infty}\tfrac{2x}{e^x}.$$

Since $\lim_{x\to\infty}2x=\infty$ and $\lim_{x\to\infty}e^x=\infty,$ we can apply L’Hôpital’s rule again. Since

$$\lim\limits_{x\to\infty}\tfrac{2x}{e^x}=\lim\limits_{x\to\infty}\tfrac{2}{e^x}=0,$$

we conclude that

$$\lim\limits_{x\to\infty}\tfrac{x^2}{e^x}=0.$$

Therefore, $e^x$ grows more rapidly than $x^2$ as $x\to\infty$ (see the figure and the table below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of g(x) = eˣ and f(x) = x² for x from 0 to 6, on a y-axis running from 0 to 60. Both curves start near the origin: eˣ at height 1 and x² at 0. The curve eˣ rises much more steeply, reaching 60 near x = 4.1, while x² reaches only 36 at x = 6.","xMin":0,"xMax":6.4,"yMin":0,"yMax":63,"xUnit":30,"yUnit":3,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":10,"curves":[{"kind":"exp","b":2.718281828459045,"from":0,"to":4.1,"arrows":false}],"quadratics":[{"a":1,"from":0,"to":6,"arrows":false}],"texts":[{"at":[1.8,56.5],"text":"g(x) = eˣ","italic":true,"anchor":"start"},{"at":[4.0,36],"text":"f(x) = x²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*An exponential function grows at a faster rate than a power function.*

| $x$ | $5$ | $10$ | $15$ | $20$ |
| :--- | :--- | :--- | :--- | :--- |
| $x^2$ | $25$ | $100$ | $225$ | $400$ |
| $e^x$ | $148$ | $22{,}026$ | $3{,}269{,}017$ | $485{,}165{,}195$ |

*Growth rates of a power function and an exponential function.*

b. Since $\lim_{x\to\infty}\ln x=\infty$ and $\lim_{x\to\infty}x^2=\infty,$ we can use L’Hôpital’s rule to evaluate $\lim_{x\to\infty}\tfrac{\ln x}{x^2}.$ We obtain

$$\lim\limits_{x\to\infty}\tfrac{\ln x}{x^2}=\lim\limits_{x\to\infty}\tfrac{1/x}{2x}=\lim\limits_{x\to\infty}\tfrac{1}{2x^2}=0.$$

Thus, $x^2$ grows more rapidly than $\ln x$ as $x\to\infty$ (see the figure and the table below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of g(x) = x² and f(x) = ln(x). The parabola y = x² is drawn for x from −2 to about 2.45, rising to 6. The curve y = ln(x) rises from about (0.14, −2) through (1, 0) and climbs slowly, reaching only about 2.1 at x = 8.","xMin":-2.6,"xMax":8.6,"yMin":-2.4,"yMax":6.5,"unit":26,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"xMarks":[{"at":-1},{"at":1},{"at":3},{"at":5},{"at":7}],"yMarks":[{"at":-1},{"at":1},{"at":3},{"at":5}],"quadratics":[{"a":1,"from":-2,"to":2.449,"arrows":false}],"curves":[{"kind":"log","b":2.718281828459045,"from":0.1353,"to":8,"arrows":false}],"texts":[{"at":[2.6,5.55],"text":"g(x) = x²","italic":true,"anchor":"start"},{"at":[5.3,2.55],"text":"f(x) = ln(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*A power function grows at a faster rate than a logarithmic function.*

| $x$ | $10$ | $100$ | $1{,}000$ | $10{,}000$ |
| :--- | :--- | :--- | :--- | :--- |
| $\ln(x)$ | $2.303$ | $4.605$ | $6.908$ | $9.210$ |
| $x^2$ | $100$ | $10{,}000$ | $1{,}000{,}000$ | $100{,}000{,}000$ |

*Growth rates of a power function and a logarithmic function*

{{< multiplechoice
  question="Compare the growth rates of $x^{100}$ and $2^x.$"
  answer="$2^x$ grows more rapidly than $x^{100}$ as $x\to\infty.$"
  hint="Apply L’Hôpital’s rule to $x^{100}/2^x.$"
>}}
$x^{100}$ grows more rapidly than $2^x$ as $x\to\infty.$
$2^x$ grows more rapidly than $x^{100}$ as $x\to\infty.$
$x^{100}$ and $2^x$ grow at the same rate as $x\to\infty.$
{{< /multiplechoice >}}

Using the same ideas as in part a. of the example above, it is not difficult to show that $e^x$ grows more rapidly than $x^p$ for any $p>0.$ In the figure and the table below, we compare $e^x$ with $x^3$ and $x^4$ as $x\to\infty.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graphs of y = eˣ and y = x³ for x from −1 to about 5, on a y-axis running from −20 to 140. Both curves stay near the x-axis until about x = 2, where they meet; x³ then runs above eˣ until they cross again near x = 4.5, after which eˣ rises above x³.","caption":"(a)","xMin":-1.4,"xMax":7.4,"yMin":-25,"yMax":145,"xUnit":26,"yUnit":1.5,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":20,"curves":[{"kind":"exp","b":2.718281828459045,"from":-1,"to":4.94,"arrows":false}],"cubics":[{"a":1,"from":-1,"to":5.19,"arrows":false}],"texts":[{"at":[3.95,130],"text":"y = eˣ","italic":true,"anchor":"end"},{"at":[5.3,128],"text":"y = x³","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graphs of y = eˣ and y = x⁴ for x from −1 to about 9, on a y-axis running from −1,000 to 7,000. Both curves stay near the x-axis until about x = 4; x⁴ then runs above eˣ until they cross near x = 8.6, after which eˣ rises above x⁴.","caption":"(b)","xMin":-1.4,"xMax":11.4,"yMin":-1200,"yMax":7300,"xUnit":18,"yUnit":0.03,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1000,"curves":[{"kind":"exp","b":2.718281828459045,"from":-1,"to":8.85,"arrows":false}],"polynomials":[{"coeffs":[0,0,0,0,1],"from":-1,"to":9.15,"arrows":false}],"texts":[{"at":[8.0,6500],"text":"y = eˣ","italic":true,"anchor":"end"},{"at":[9.4,6300],"text":"y = x⁴","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The exponential function $e^x$ grows faster than $x^p$ for any $p>0.$ (a) A comparison of $e^x$ with $x^3.$ (b) A comparison of $e^x$ with $x^4.$*

| $x$ | $5$ | $10$ | $15$ | $20$ |
| :--- | :--- | :--- | :--- | :--- |
| $x^3$ | $125$ | $1{,}000$ | $3{,}375$ | $8{,}000$ |
| $x^4$ | $625$ | $10{,}000$ | $50{,}625$ | $160{,}000$ |
| $e^x$ | $148$ | $22{,}026$ | $3{,}269{,}017$ | $485{,}165{,}195$ |

*An exponential function grows at a faster rate than any power function*

Similarly, it is not difficult to show that $x^p$ grows more rapidly than $\ln x$ for any $p>0.$ In the figure and the table below, we compare $\ln x$ with $\sqrt[3]{x}$ and $\sqrt{x}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of y = √x, y = ∛x (labeled y = x to the power 1/3), and y = ln(x) for x from 0 to 160, on a y-axis running from 0 to 8. The curve y = √x climbs fastest, reaching 8 at x = 64. The curves y = ∛x and y = ln(x) climb slowly and close together, crossing near x = 93; by x = 160, ∛x is about 5.4 and ln(x) about 5.1.","xMin":0,"xMax":172,"yMin":0,"yMax":8.6,"xUnit":1.5,"yUnit":15,"grid":false,"tickLabels":true,"xTickStep":20,"yTickStep":2,"curves":[{"kind":"sqrt","from":0,"to":64,"arrows":false},{"kind":"cbrt","from":0,"to":160,"arrows":false},{"kind":"log","b":2.718281828459045,"from":1,"to":160,"arrows":false}],"texts":[{"at":[51,6.5],"text":"y = √x","italic":true,"anchor":"start"},{"at":[127,6.0],"text":"y = x^{1/3}","italic":true,"anchor":"start"},{"at":[120,3.85],"text":"y = ln(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The function $y=\ln(x)$ grows more slowly than $x^p$ for any $p>0$ as $x\to\infty.$*

| $x$ | $10$ | $100$ | $1{,}000$ | $10{,}000$ |
| :--- | :--- | :--- | :--- | :--- |
| $\ln(x)$ | $2.303$ | $4.605$ | $6.908$ | $9.210$ |
| $\sqrt[3]{x}$ | $2.154$ | $4.642$ | $10$ | $21.544$ |
| $\sqrt{x}$ | $3.162$ | $10$ | $31.623$ | $100$ |

*A logarithmic function grows at a slower rate than any root function*

## Key concepts

- L’Hôpital’s rule can be used to evaluate the limit of a quotient when the indeterminate form $\tfrac{0}{0}$ or $\infty/\infty$ arises.
- L’Hôpital’s rule can also be applied to other indeterminate forms if they can be rewritten in terms of a limit involving a quotient that has the indeterminate form $\tfrac{0}{0}$ or $\infty/\infty.$
- The exponential function $e^x$ grows faster than any power function $x^p,$ $p>0.$
- The logarithmic function $\ln x$ grows more slowly than any power function $x^p,$ $p>0.$

## Key terms

- **indeterminate forms** — when evaluating a limit, the forms $\tfrac{0}{0},$ $\infty/\infty,$ $0\cdot\infty,$ $\infty-\infty,$ $0^0,$ $\infty^0,$ and $1^\infty$ are considered indeterminate because further analysis is required to determine whether the limit exists and, if so, what its value is
- **L’Hôpital’s rule** — if $f$ and $g$ are differentiable functions over an open interval containing $a,$ except possibly at $a,$ and $\lim_{x\to a}f(x)=0=\lim_{x\to a}g(x)$ or $\lim_{x\to a}f(x)$ and $\lim_{x\to a}g(x)$ are infinite, then $\lim_{x\to a}\tfrac{f(x)}{g(x)}=\lim_{x\to a}\tfrac{f'(x)}{g'(x)},$ assuming the limit on the right exists or is $\infty$ or $-\infty$

*Source note:* the source’s glossary prints “over an interval $a$”; it reads “over an open interval containing $a$” here, as the rule itself says.

## Practice

### Recognize when to apply L’Hôpital’s rule

{{< multiplechoice
  question="Determine whether you can apply L’Hôpital’s rule directly to $\lim_{x\to0}\tfrac{x^2}{1/x}.$"
  answer="no"
  hint="Find the limits of the numerator and the denominator separately, and compare them with the forms $\tfrac{0}{0}$ and $\infty/\infty.$"
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether you can apply L’Hôpital’s rule directly to $\lim_{x\to1}\tfrac{\ln x}{x^2-1}.$"
  answer="yes"
  hint="Find the limits of the numerator and the denominator separately, and compare them with the forms $\tfrac{0}{0}$ and $\infty/\infty.$"
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the quotient $\tfrac{x^2}{1/x}$ in $\lim_{x\to0}\tfrac{x^2}{1/x}.$ For $x\ne0,$ which expression is it equal to?"
  answer="$x^3$"
  hint="Simplify the compound fraction before taking the limit."
>}}
$x$
$\tfrac{1}{x^3}$
$x^3$
$\tfrac{1}{x^2}$
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate $\lim_{x\to3}\tfrac{x^2-9}{x-3}$ with either L’Hôpital’s rule or previously learned methods. Enter a number, $\infty$, or $-\infty$."
  answer="6"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to3}\tfrac{x^2-9}{x-3}=6$"
  hint="Check the form at $x=3,$ then factor the numerator or apply L’Hôpital’s rule."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to\pi}\tfrac{x-\pi}{\sin x}$ with either L’Hôpital’s rule or previously learned methods. Enter a number, $\infty$, or $-\infty$."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to\pi}\tfrac{x-\pi}{\sin x}=-1$"
  hint="Check the form at $x=\pi,$ then differentiate the numerator and the denominator."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to1}\tfrac{x-1}{\ln x}$ with either L’Hôpital’s rule or previously learned methods. Enter a number, $\infty$, or $-\infty$."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to1}\tfrac{x-1}{\ln x}=1$"
  hint="Check the form at $x=1,$ then differentiate the numerator and the denominator."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to0}\tfrac{1+1/x}{1-1/x}$ with either L’Hôpital’s rule or previously learned methods. Enter a number, $\infty$, or $-\infty$."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}\tfrac{1+1/x}{1-1/x}=-1$"
  hint="Multiply the numerator and the denominator by $x$ before taking the limit."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to\infty}xe^{1/x}$ with either L’Hôpital’s rule or previously learned methods. Enter a number, $\infty$, or $-\infty$."
  answer="\infty"
  answerDisplay="$\lim_{x\to\infty}xe^{1/x}=\infty$"
  hint="Find what each factor approaches as $x\to\infty$ before deciding whether the product is an indeterminate form."
>}}

{{< fillin
  question="Use L’Hôpital’s rule to find $\lim_{x\to1}\tfrac{e^{(x-1)}-1}{x-1}$ directly. Enter a number, $\infty$, or $-\infty$."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to1}\tfrac{e^{(x-1)}-1}{x-1}=1$"
  hint="Check the form at $x=1,$ then differentiate the numerator and the denominator."
>}}

{{< fillin
  question="Use L’Hôpital’s rule to find $\lim_{x\to\pi}\tfrac{1+\cos x}{\sin x}$ directly. Enter a number, $\infty$, or $-\infty$."
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to\pi}\tfrac{1+\cos x}{\sin x}=0$"
  hint="Check the form at $x=\pi,$ then differentiate the numerator and the denominator."
>}}

### Identify indeterminate forms produced by quotients, products, subtractions, and powers, and apply L’Hôpital’s rule in each case

{{< fillin
  question="Evaluate the limit $\lim_{x\to a}\tfrac{x-a}{x^2-a^2},$ $a\ne0.$"
  answer="\frac{1}{2a}"
  answerForm="single-fraction"
  answerDisplay="$\lim_{x\to a}\tfrac{x-a}{x^2-a^2}=\tfrac{1}{2a}$"
  hint="Both the numerator and the denominator approach $0;$ differentiate each with respect to $x,$ holding $a$ constant."
>}}

{{< fillin
  question="Evaluate the limit $\lim_{x\to a}\tfrac{x-a}{x^n-a^n},$ $a\ne0.$"
  answer="\frac{1}{na^{n-1}}"
  answerForm="single-fraction"
  answerDisplay="$\lim_{x\to a}\tfrac{x-a}{x^n-a^n}=\tfrac{1}{na^{n-1}}$"
  hint="Both the numerator and the denominator approach $0;$ differentiate each with respect to $x,$ holding $a$ and $n$ constant."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to0}\tfrac{(1+x)^{-2}-1}{x}$ with either L’Hôpital’s rule or previously learned methods."
  answer="-2"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}\tfrac{(1+x)^{-2}-1}{x}=-2$"
  hint="Check the form at $x=0,$ then differentiate the numerator with the chain rule."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to0}\tfrac{(1+x)^n-1}{x}$ with either L’Hôpital’s rule or previously learned methods."
  answer="n"
  answerForm="single-term"
  answerDisplay="$\lim_{x\to0}\tfrac{(1+x)^n-1}{x}=n$"
  hint="Check the form at $x=0,$ then differentiate the numerator, treating $n$ as a constant."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to0}\tfrac{\sin x-\tan x}{x^3}$ with either L’Hôpital’s rule or previously learned methods."
  answer="-\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\lim_{x\to0}\tfrac{\sin x-\tan x}{x^3}=-\tfrac{1}{2}$"
  hint="Apply L’Hôpital’s rule again each time the new quotient is still of the form $\tfrac{0}{0}.$"
>}}

{{< fillin
  question="Evaluate $\lim_{x\to0}\tfrac{e^x-x-1}{x^2}$ with either L’Hôpital’s rule or previously learned methods."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\lim_{x\to0}\tfrac{e^x-x-1}{x^2}=\tfrac{1}{2}$"
  hint="Apply L’Hôpital’s rule again each time the new quotient is still of the form $\tfrac{0}{0}.$"
>}}

{{< fillin
  question="Evaluate $\lim_{x\to1}\tfrac{\sqrt{x}-\sqrt[3]{x}}{x-1}$ with either L’Hôpital’s rule or previously learned methods. Enter the exact value."
  answer="\frac{1}{6}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\lim_{x\to1}\tfrac{\sqrt{x}-\sqrt[3]{x}}{x-1}=\tfrac{1}{6}$"
  hint="Write the roots as the powers $x^{1/2}$ and $x^{1/3},$ then differentiate the numerator and the denominator."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to\infty}x\sin\left(\tfrac{1}{x}\right)$ with either L’Hôpital’s rule or previously learned methods."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to\infty}x\sin\left(\tfrac{1}{x}\right)=1$"
  hint="Rewrite the product as a quotient by dividing by $\tfrac{1}{x}.$"
>}}

{{< fillin
  question="Evaluate $\lim_{x\to\infty}\left(1-\tfrac{1}{x}\right)^x$ with either L’Hôpital’s rule or previously learned methods. Enter the exact value."
  answer="\frac{1}{e}"
  answerForm="no-like-terms"
  answerDisplay="$\lim_{x\to\infty}\left(1-\tfrac{1}{x}\right)^x=\tfrac{1}{e}$"
  hint="Let $y$ be the function, take the natural logarithm of both sides, and evaluate the limit of $\ln y$ first."
>}}

{{< fillin
  question="Evaluate $\lim_{x\to0^+}x^{1/x}$ with either L’Hôpital’s rule or previously learned methods."
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0^+}x^{1/x}=0$"
  hint="Find what the base and the exponent each approach as $x\to0^+$ before deciding whether the power is an indeterminate form."
>}}

{{< fillin
  question="Use L’Hôpital’s rule to find $\lim_{x\to0^+}\tan\left(x^x\right)$ directly. Enter the exact value."
  answer="\tan(1)"
  answerForm="no-like-terms"
  answerDisplay="$\lim_{x\to0^+}\tan\left(x^x\right)=\tan(1)$"
  hint="Find the limit of $x^x$ by taking its natural logarithm, then use the continuity of the tangent."
>}}

{{< fillin
  question="Use L’Hôpital’s rule to find $\lim_{x\to0}\tfrac{e^x-e^{-x}}{x}$ directly."
  answer="2"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to0}\tfrac{e^x-e^{-x}}{x}=2$"
  hint="Check the form at $x=0,$ then differentiate the numerator and the denominator."
>}}

### Describe the relative growth rates of functions

{{< fillin
  question="Evaluate the limit $\lim_{x\to\infty}\tfrac{e^x}{x^k}.$ Enter a number, $\infty$, or $-\infty$."
  answer="\infty"
  answerDisplay="$\lim_{x\to\infty}\tfrac{e^x}{x^k}=\infty$"
  hint="Apply L’Hôpital’s rule until the power of $x$ left in the denominator is zero or negative."
>}}

{{< multiplechoice
  question="Compare the growth rates of $\ln(x^3)$ and $\ln x$ as $x\to\infty.$"
  answer="$\ln(x^3)$ and $\ln x$ grow at the same rate as $x\to\infty.$"
  hint="Simplify the quotient of the two functions with the properties of logarithms, then take its limit."
>}}
$\ln(x^3)$ grows more rapidly than $\ln x$ as $x\to\infty.$
$\ln x$ grows more rapidly than $\ln(x^3)$ as $x\to\infty.$
$\ln(x^3)$ and $\ln x$ grow at the same rate as $x\to\infty.$
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.8: L’Hôpital’s Rule](https://openstax.org/books/calculus-volume-1/pages/4-8-lhopitals-rule) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window and drawn in one color; the two generic curves of the linear-approximation figure are fitted to formulas read off the source art, with the two tangent lines drawn as the fitted curves’ own tangents, and the two-panel figure comparing $e^x$ with $x^3$ and $x^4$ is set as two graphs under one caption. Each growth-rate table, whose source sets its rows beside a header column, is set with the same rows. Cross-references to numbered figures, tables, and an example part are reworded to point to them in place. A missing period after “$g'(a)\ne0$” is supplied and a stray period after “$\infty/\infty$” is dropped, as is a period in the middle of the sentence comparing $x^3$ with $x^2$; in the example on the form $\infty^0$ the line that ends in $e^0=1$ is rewritten with each limit sign on its own step, and the proof of the rule names the condition $g'(a)\ne0,$ each with a note at the place; the caption of the linear-approximation figure adds where the curves meet in the $\tfrac{0}{0}$ case; in the statement of L’Hôpital’s rule for the $\tfrac{0}{0}$ case “if $a=\infty$ and $-\infty$” reads “or”, and in the glossary entry for L’Hôpital’s rule “over an interval $a$” reads “over an open interval containing $a$”, each with a note at the place. Each checkpoint is an interactive component: the checkpoint that asks why L’Hôpital’s rule does not apply is one multiple choice among reasons, followed by the limit, and the comparison of growth rates is one multiple choice among the three outcomes. Selected end-of-section exercises are adapted into interactive practice: the [T] technology marker is dropped and the instruction to graph the function on a calculator and estimate the limit is not asked, only the limit; the exercise asking whether L’Hôpital’s rule applies directly asks only for the verdict, not the explanation, and the source’s “indicate if there is some way you can alter the limit” is asked as the rewriting of the quotient, one multiple choice among expressions. Two items are added by the adapter: whether L’Hôpital’s rule applies directly to $\lim_{x\to1}\tfrac{\ln x}{x^2-1},$ and a comparison of the growth rates of $\ln(x^3)$ and $\ln x.$ Every key with no terminating decimal asks for the exact value.</small>
