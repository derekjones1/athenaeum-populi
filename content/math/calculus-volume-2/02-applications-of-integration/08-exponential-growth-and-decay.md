---
title: "Exponential Growth and Decay"
description: >-
  The exponential growth and decay models and their applications — population
  growth, continuously compounded interest, Newton’s law of cooling, and
  radiocarbon dating — with doubling time and half-life — adapted from
  OpenStax Calculus Volume 2, Section 2.8.
source_section: "2.8"
weight: 8
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the exponential growth model in applications, including population growth and compound interest.
- Explain the concept of doubling time.
- Use the exponential decay model in applications, including radioactive decay and Newton’s law of cooling.
- Explain the concept of half-life.
{{< /callout >}}

One of the most prevalent applications of exponential functions involves growth and decay models. Exponential growth and decay show up in a host of natural applications. From population growth and continuously compounded interest to radioactive decay and Newton’s law of cooling, exponential functions are ubiquitous in nature. In this section, we examine exponential growth and decay in the context of some of these applications.

## Exponential Growth Model

Many systems exhibit exponential growth. These systems follow a model of the form $y=y_0e^{kt},$ where $y_0$ represents the initial state of the system and $k$ is a positive constant, called the *growth constant*. Notice that in an exponential growth model, we have

$$y'=ky_0e^{kt}=ky.$$

That is, the rate of growth is proportional to the current function value. This is a key feature of exponential growth. The equation above involves derivatives and is called a *differential equation.* We learn more about differential equations in [Introduction to Differential Equations](/math/calculus-volume-2/04-introduction-to-differential-equations/).

{{< callout type="info" >}}
**Rule: Exponential Growth Model**

Systems that exhibit **exponential growth** increase according to the mathematical model

$$y=y_0e^{kt},$$

where $y_0$ represents the initial state of the system and $k>0$ is a constant, called the *growth constant*.
{{< /callout >}}

Population growth is a common example of exponential growth. Consider a population of bacteria, for instance. It seems plausible that the rate of population growth would be proportional to the size of the population. After all, the more bacteria there are to reproduce, the faster the population grows. The figure and the table below represent the growth of a population of bacteria with an initial population of $200$ bacteria and a growth constant of $0.02.$ Notice that after only $2$ hours $(120$ minutes), the population is more than $10$ times its original size!

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = 200e^(0.02t) for t from 0 to about 115, with the t-axis numbered every 20 from 20 to 120 and the y-axis numbered every 500 up to 2,000. The curve starts on the y-axis at 200 and rises ever more steeply, reaching 2,000 near t = 115.","xMin":0,"xMax":128,"yMin":0,"yMax":2100,"xUnit":1.8,"yUnit":0.12,"grid":false,"tickLabels":true,"xTickStep":20,"yTickStep":250,"yBareTicks":[250,750,1250,1750],"xLabel":"t","yLabel":"y","curves":[{"kind":"exp","a":200,"b":1.0202013400267558,"from":0,"to":115.13,"arrows":false}],"texts":[{"at":[52.78,1396.67],"text":"y = 200e^{0.02t}","italic":true}]}
{{< /apfigure >}}

*An example of exponential growth for bacteria.*

| Time (min) | Population Size (no. of bacteria) |
| :--- | :--- |
| $10$ | $244$ |
| $20$ | $298$ |
| $30$ | $364$ |
| $40$ | $445$ |
| $50$ | $544$ |
| $60$ | $664$ |
| $70$ | $811$ |
| $80$ | $991$ |
| $90$ | $1{,}210$ |
| $100$ | $1{,}478$ |
| $110$ | $1{,}805$ |
| $120$ | $2{,}205$ |

*Exponential Growth of a Bacterial Population*

*Source note:* the source says that the population is $10$ times its original size after $120$ minutes; the table gives about $11$ times.

Note that we are using a continuous function to model what is inherently discrete behavior. At any given time, the real-world population contains a whole number of bacteria, although the model takes on noninteger values. When using exponential growth models, we must always be careful to interpret the function values in the context of the phenomenon we are modeling.

### Example: Population Growth

Consider the population of bacteria described earlier. This population grows according to the function $f(t)=200e^{0.02t},$ where $t$ is measured in minutes. How many bacteria are present in the population after $5$ hours $(300$ minutes)? When does the population reach $100{,}000$ bacteria?

**Solution**

We have $f(t)=200e^{0.02t}.$ Then

$$f(300)=200e^{0.02(300)}\approx80{,}686.$$

There are $80{,}686$ bacteria in the population after $5$ hours.

To find when the population reaches $100{,}000$ bacteria, we solve the equation

$$\begin{aligned}100{,}000&=200e^{0.02t}\\[4pt]500&=e^{0.02t}\\[4pt]\ln500&=0.02t\\[4pt]t&=\tfrac{\ln500}{0.02}\approx310.73.\end{aligned}$$

The population reaches $100{,}000$ bacteria after $310.73$ minutes.

{{< fillin
  question="Consider a population of bacteria that grows according to the function $f(t)=500e^{0.05t},$ where $t$ is measured in minutes. How many bacteria are present in the population after 4 hours? When does the population reach $100$ million bacteria? For the first question, enter the number of bacteria. Round to the nearest whole number."
  answer="81377396"
  answerForm="decimal"
  answerDisplay="$81{,}377{,}396$ bacteria"
  hint="Use the process from the previous example."
>}}

{{< fillin
  question="Consider a population of bacteria that grows according to the function $f(t)=500e^{0.05t},$ where $t$ is measured in minutes. How many bacteria are present in the population after 4 hours? When does the population reach $100$ million bacteria? For the second question, enter the time in minutes. Round to two decimal places."
  answer="244.12"
  answerForm="decimal"
  answerDisplay="$244.12$ minutes"
  hint="Use the process from the previous example."
>}}

Let’s now turn our attention to a financial application: compound interest. Interest that is not compounded is called *simple interest*. Simple interest is paid once, at the end of the specified time period (usually $1$ year). So, if we put \$1,000 in a savings account earning $2\%$ simple interest per year, then at the end of the year we have

$$1{,}000(1+0.02)=\$1{,}020.$$

Compound interest is paid multiple times per year, depending on the compounding period. Therefore, if the bank compounds the interest every $6$ months, it credits half of the year’s interest to the account after $6$ months. During the second half of the year, the account earns interest not only on the initial \$1,000, but also on the interest earned during the first half of the year. Mathematically speaking, at the end of the year, we have

$$1{,}000\left(1+\tfrac{0.02}{2}\right)^2=\$1{,}020.10.$$

Similarly, if the interest is compounded every $4$ months, we have

$$1{,}000\left(1+\tfrac{0.02}{3}\right)^3=\$1{,}020.13,$$

and if the interest is compounded daily $(365$ times per year), we have \$1,020.20. If we extend this concept, so that the interest is compounded continuously, after $t$ years we have

$$1{,}000\lim_{n\to\infty}\left(1+\tfrac{0.02}{n}\right)^{nt}.$$

Now let’s manipulate this expression so that we have an exponential growth function. Recall that the number $e$ can be expressed as a limit:

$$e=\lim_{m\to\infty}\left(1+\tfrac{1}{m}\right)^m.$$

Based on this, we want the expression inside the parentheses to have the form $(1+1/m).$ Let $n=0.02m.$ Note that as $n\to\infty,$ $m\to\infty$ as well. Then we get

$$1{,}000\lim_{n\to\infty}\left(1+\tfrac{0.02}{n}\right)^{nt}=1{,}000\lim_{m\to\infty}\left(1+\tfrac{0.02}{0.02m}\right)^{0.02mt}=1{,}000\left[\lim_{m\to\infty}\left(1+\tfrac{1}{m}\right)^m\right]^{0.02t}.$$

We recognize the limit inside the brackets as the number $e.$ So, the balance in our bank account after $t$ years is given by $1{,}000e^{0.02t}.$ Generalizing this concept, we see that if a bank account with an initial balance of $\text{\textdollar}P$ earns interest at an annual rate $r$ (written as a decimal, so that $2\%$ is $r=0.02$), compounded continuously, then the balance of the account after $t$ years is

$$\text{Balance}=Pe^{rt}.$$

*Source note:* the source calls the rate “$r\%$”; in this formula $r$ is the decimal, as in $1{,}000e^{0.02t}$ above.

### Example: Compound Interest

A 25-year-old student is offered an opportunity to invest some money in a retirement account that pays $5\%$ annual interest compounded continuously. How much does the student need to invest today to have \$1 million when she retires at age $65?$ What if she could earn $6\%$ annual interest compounded continuously instead?

**Solution**

We have

$$\begin{aligned}1{,}000{,}000&=Pe^{0.05(40)}\\[4pt]P&=135{,}335.28.\end{aligned}$$

She must invest \$135,335.28 at $5\%$ interest.

If, instead, she is able to earn $6\%,$ then the equation becomes

$$\begin{aligned}1{,}000{,}000&=Pe^{0.06(40)}\\[4pt]P&=90{,}717.95.\end{aligned}$$

In this case, she needs to invest only \$90,717.95. This is roughly two-thirds the amount she needs to invest at $5\%.$ Because the interest is compounded over $40$ years, the increase of $1$ percentage point in the interest rate has a large effect.

*Source note:* the source credits the size of the effect to continuous compounding; compounding once a year for $40$ years gives nearly the same ratio, so the length of time is named here.

{{< fillin
  question="Suppose instead of investing at age $25,$ the student waits until age $35.$ How much would she have to invest at $5\%?$ At $6\%?$ For the first question, enter the amount in dollars. Round to the nearest cent."
  answer="223130.16"
  answerForm="decimal"
  answerDisplay="\$223,130.16"
  hint="Use the process from the previous example."
>}}

{{< fillin
  question="Suppose instead of investing at age $25,$ the student waits until age $35.$ How much would she have to invest at $5\%?$ At $6\%?$ For the second question, enter the amount in dollars. Round to the nearest cent."
  answer="165298.89"
  answerForm="decimal"
  answerDisplay="\$165,298.89"
  hint="Use the process from the previous example."
>}}

If a quantity grows exponentially, the time it takes for the quantity to double remains constant. In other words, it takes the same amount of time for a population of bacteria to grow from $100$ to $200$ bacteria as it does to grow from $10{,}000$ to $20{,}000$ bacteria. This time is called the doubling time. To calculate the doubling time, we want to know when the quantity reaches twice its original size. So we have

$$\begin{aligned}2y_0&=y_0e^{kt}\\[4pt]2&=e^{kt}\\[4pt]\ln2&=kt\\[4pt]t&=\tfrac{\ln2}{k}.\end{aligned}$$

{{< callout type="info" >}}
**Definition.** If a quantity grows exponentially, the **doubling time** is the amount of time it takes the quantity to double. It is given by

$$\text{Doubling time}=\tfrac{\ln2}{k}.$$
{{< /callout >}}

### Example: Using the Doubling Time

Assume a population of fish grows exponentially. A pond is stocked initially with $500$ fish. After $6$ months, there are $1{,}000$ fish in the pond. The owner will allow his friends and neighbors to fish on his pond after the fish population reaches $10{,}000.$ When will the owner’s friends be allowed to fish?

**Solution**

We know it takes the population of fish $6$ months to double in size. So, if $t$ represents time in months, by the doubling-time formula, we have $6=(\ln2)/k.$ Then, $k=(\ln2)/6.$ Thus, the population is given by $y=500e^{((\ln2)/6)t}.$ To figure out when the population reaches $10{,}000$ fish, we must solve the following equation:

$$\begin{aligned}10{,}000&=500e^{(\ln2/6)t}\\[4pt]20&=e^{(\ln2/6)t}\\[4pt]\ln20&=\left(\tfrac{\ln2}{6}\right)t\\[4pt]t&=\tfrac{6(\ln20)}{\ln2}\approx25.93.\end{aligned}$$

The owner’s friends have to wait $25.93$ months (a little more than $2$ years) to fish in the pond.

{{< fillin
  question="Suppose it takes $9$ months for the fish population in the example above to reach $1{,}000$ fish. Under these circumstances, how long do the owner’s friends have to wait? Enter the time in months. Round to two decimal places."
  answer="38.90"
  answerForm="decimal"
  answerDisplay="$38.90$ months"
  hint="Use the process from the previous example."
>}}

## Exponential Decay Model

Exponential functions can also be used to model populations that shrink (from disease, for example), or chemical compounds that break down over time. We say that such systems exhibit exponential decay, rather than exponential growth. The model is nearly the same, except there is a negative sign in the exponent. Thus, for some positive constant $k,$ we have $y=y_0e^{-kt}.$

As with exponential growth, there is a differential equation associated with exponential decay. We have

$$y'=-ky_0e^{-kt}=-ky.$$

{{< callout type="info" >}}
**Rule: Exponential Decay Model**

Systems that exhibit **exponential decay** behave according to the model

$$y=y_0e^{-kt},$$

where $y_0$ represents the initial state of the system and $k>0$ is a constant, called the *decay constant*.
{{< /callout >}}

The following figure shows a graph of a representative exponential decay function.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a decreasing exponential curve for t from 0 to 120, with the t-axis numbered every 20 from 20 to 120 and the y-axis numbered every 500 up to 2,000. The curve starts on the y-axis at 2,000 and decreases toward the t-axis, ever less steeply, reaching about 180 at t = 120.","xMin":0,"xMax":128,"yMin":0,"yMax":2100,"xUnit":1.8,"yUnit":0.12,"grid":false,"tickLabels":true,"xTickStep":20,"yTickStep":250,"yBareTicks":[250,750,1250,1750],"xLabel":"t","yLabel":"y","curves":[{"kind":"exp","a":2000,"b":0.9801986733067553,"from":0,"to":120,"arrows":false}]}
{{< /apfigure >}}

*An example of exponential decay.*

Let’s look at a physical application of exponential decay. Newton’s law of cooling says that an object cools at a rate proportional to the difference between the temperature of the object and the temperature of the surroundings. In other words, if $T$ represents the temperature of the object and $T_a$ represents the ambient temperature in a room, then

$$T'=-k(T-T_a).$$

Note that this is not quite the right model for exponential decay. We want the derivative to be proportional to the function, and this expression has the additional $T_a$ term. Fortunately, we can make a change of variables that resolves this issue. Let $y(t)=T(t)-T_a.$ Then $y'(t)=T'(t)-0=T'(t),$ and our equation becomes

$$y'=-ky.$$

From our previous work, we know this relationship between $y$ and its derivative leads to exponential decay. Thus,

$$y=y_0e^{-kt},$$

and we see that

$$\begin{aligned}T-T_a&=(T_0-T_a)e^{-kt}\\[4pt]T&=(T_0-T_a)e^{-kt}+T_a\end{aligned}$$

where $T_0$ represents the initial temperature. Let’s apply this formula in the following example.

### Example: Newton’s Law of Cooling

According to experienced baristas, the optimal temperature to serve coffee is between $155^\circ\text{F}$ and $175^\circ\text{F}.$ Suppose coffee is poured at a temperature of $200^\circ\text{F},$ and after $2$ minutes in a $70^\circ\text{F}$ room it has cooled to $180^\circ\text{F}.$ When is the coffee first cool enough to serve? When is the coffee too cold to serve? Round answers to the nearest half minute.

**Solution**

We have

$$\begin{aligned}T&=(T_0-T_a)e^{-kt}+T_a\\[4pt]180&=(200-70)e^{-k(2)}+70\\[4pt]110&=130e^{-2k}\\[4pt]\tfrac{11}{13}&=e^{-2k}\\[4pt]\ln\tfrac{11}{13}&=-2k\\[4pt]\ln11-\ln13&=-2k\\[4pt]k&=\tfrac{\ln13-\ln11}{2}.\end{aligned}$$

Then, the model is

$$T=130e^{\left(\tfrac{\ln11-\ln13}{2}\right)t}+70.$$

The coffee reaches $175^\circ\text{F}$ when

$$\begin{aligned}175&=130e^{\left(\tfrac{\ln11-\ln13}{2}\right)t}+70\\[4pt]105&=130e^{\left(\tfrac{\ln11-\ln13}{2}\right)t}\\[4pt]\tfrac{21}{26}&=e^{\left(\tfrac{\ln11-\ln13}{2}\right)t}\\[4pt]\ln\tfrac{21}{26}&=\tfrac{\ln11-\ln13}{2}t\\[4pt]\ln21-\ln26&=\tfrac{\ln11-\ln13}{2}t\\[4pt]t&=\tfrac{2(\ln21-\ln26)}{\ln11-\ln13}\approx2.56.\end{aligned}$$

The coffee can be served about $2.5$ minutes after it is poured. The coffee reaches $155^\circ\text{F}$ at

$$\begin{aligned}155&=130e^{\left(\tfrac{\ln11-\ln13}{2}\right)t}+70\\[4pt]85&=130e^{\left(\tfrac{\ln11-\ln13}{2}\right)t}\\[4pt]\tfrac{17}{26}&=e^{\left(\tfrac{\ln11-\ln13}{2}\right)t}\\[4pt]\ln17-\ln26&=\left(\tfrac{\ln11-\ln13}{2}\right)t\\[4pt]t&=\tfrac{2(\ln17-\ln26)}{\ln11-\ln13}\approx5.09.\end{aligned}$$

The coffee is too cold to be served about $5$ minutes after it is poured.

{{< fillin
  question="Suppose the room is warmer $(75^\circ\text{F})$ and, after $2$ minutes, the coffee has cooled only to $185^\circ\text{F}.$ When is the coffee first cool enough to serve? When is the coffee too cold to serve? Round answers to the nearest half minute. For the first question, enter the time in minutes."
  answer="3.5"
  answerForm="decimal"
  answerDisplay="$3.5$ minutes"
  hint="Use the process from the previous example."
>}}

{{< fillin
  question="Suppose the room is warmer $(75^\circ\text{F})$ and, after $2$ minutes, the coffee has cooled only to $185^\circ\text{F}.$ When is the coffee first cool enough to serve? When is the coffee too cold to serve? Round answers to the nearest half minute. For the second question, enter the time in minutes."
  answer="7"
  answerForm="decimal"
  answerDisplay="$7$ minutes"
  hint="Use the process from the previous example."
>}}

Just as systems exhibiting exponential growth have a constant doubling time, systems exhibiting exponential decay have a constant half-life. To calculate the half-life, we want to know when the quantity reaches half its original size. Therefore, we have

$$\begin{aligned}\tfrac{y_0}{2}&=y_0e^{-kt}\\[4pt]\tfrac{1}{2}&=e^{-kt}\\[4pt]-\ln2&=-kt\\[4pt]t&=\tfrac{\ln2}{k}.\end{aligned}$$

*Note*: This is the same expression we came up with for doubling time.

{{< callout type="info" >}}
**Definition.** If a quantity decays exponentially, the **half-life** is the amount of time it takes the quantity to be reduced by half. It is given by

$$\text{Half-life}=\tfrac{\ln2}{k}.$$
{{< /callout >}}

### Example: Radiocarbon Dating

One of the most common applications of an exponential decay model is carbon dating. Carbon-14 decays (emits a radioactive particle) at a regular and consistent exponential rate. Therefore, if we know how much carbon-14 was originally present in an object and how much carbon-14 remains, we can determine the age of the object. The half-life of carbon-14 is approximately $5{,}730$ years—meaning, after that many years, half the material has converted from the original carbon-14 to the new nonradioactive nitrogen-14. If we have $100$ g carbon-14 today, how much is left in $50$ years? If an artifact that originally contained $100$ g of carbon-14 now contains $10$ g of carbon-14, how old is it? Round the answer to the nearest hundred years.

**Solution**

We have

$$\begin{aligned}5{,}730&=\tfrac{\ln2}{k}\\[4pt]k&=\tfrac{\ln2}{5{,}730}.\end{aligned}$$

So, the model says

$$y=100e^{-(\ln2/5{,}730)t}.$$

In $50$ years, we have

$$\begin{aligned}y&=100e^{-(\ln2/5{,}730)(50)}\\[4pt]&\approx99.40.\end{aligned}$$

Therefore, in $50$ years, $99.40$ g of carbon-14 remains.

To determine the age of the artifact, we must solve

$$\begin{aligned}10&=100e^{-(\ln2/5{,}730)t}\\[4pt]\tfrac{1}{10}&=e^{-(\ln2/5{,}730)t}\\[4pt]t&\approx19{,}035.\end{aligned}$$

The artifact is about $19{,}000$ years old.

*Source note:* the source writes “carbon” for the masses in the artifact, here and in the checkpoint that follows; it is the carbon-14 that decays, and the masses are masses of carbon-14.

{{< fillin
  question="If we have $100$ g of carbon-14, how much is left after $500$ years? If an artifact that originally contained $100$ g of carbon-14 now contains $20$ g of carbon-14, how old is it? Round the answer to the nearest hundred years. For the first question, enter the mass in grams. Round to two decimal places."
  answer="94.13"
  answerForm="decimal"
  answerDisplay="$94.13$ g"
  hint="Use the process from the previous example."
>}}

{{< fillin
  question="If we have $100$ g of carbon-14, how much is left after $500$ years? If an artifact that originally contained $100$ g of carbon-14 now contains $20$ g of carbon-14, how old is it? Round the answer to the nearest hundred years. For the second question, enter the age in years."
  answer="13300"
  answerForm="decimal"
  answerDisplay="$13{,}300$ years"
  hint="Use the process from the previous example."
>}}

## Key concepts

- Exponential growth and exponential decay are two of the most common applications of exponential functions.
- Systems that exhibit exponential growth follow a model of the form $y=y_0e^{kt}.$
- In exponential growth, the rate of growth is proportional to the quantity present. In other words, $y'=ky.$
- Systems that exhibit exponential growth have a constant doubling time, which is given by $(\ln2)/k.$
- Systems that exhibit exponential decay follow a model of the form $y=y_0e^{-kt}.$
- Systems that exhibit exponential decay have a constant half-life, which is given by $(\ln2)/k.$

## Key terms

- **doubling time** — if a quantity grows exponentially, the doubling time is the amount of time it takes the quantity to double, and is given by $(\ln2)/k$
- **exponential decay** — systems that exhibit exponential decay follow a model of the form $y=y_0e^{-kt}$
- **exponential growth** — systems that exhibit exponential growth follow a model of the form $y=y_0e^{kt}$
- **half-life** — if a quantity decays exponentially, the half-life is the amount of time it takes the quantity to be reduced by half. It is given by $(\ln2)/k$

## Practice

### Use the exponential growth model in applications, including population growth and compound interest

{{< multiplechoice
  question="True or false? If you invest \$500, an annual rate of interest of $3\%$ yields more money in the first year than a $2.5\%$ continuous rate of interest."
  answer="true"
  hint="Compute the balance after one year both ways: multiply by $1.03$ for the annual rate, and by $e^{0.025}$ for the continuous rate."
>}}
true
false
{{< /multiplechoice >}}

For the following exercises, use $y=y_0e^{kt}.$

{{< fillin
  question="The populations of New York and Los Angeles are growing at $1\%$ and $1.4\%$ a year, respectively. Starting from $8$ million (New York) and $6$ million (Los Angeles), when are the populations equal? Round your answer to a whole number of years. Enter the time in years."
  answer="73"
  answerForm="decimal"
  accept="72"
  answerDisplay="$73$ years"
  hint="Write each city’s population as its starting value times its own growth factor, set the two equal, and solve for $t.$"
>}}

{{< fillin
  question="What continuous interest rate has the same yield as an annual rate of $9\%?$ Enter the rate as a percent, including the % sign, rounded to three decimal places."
  answer="8.618\%"
  answerForm="percent"
  answerDisplay="$8.618\%$"
  hint="Set the growth factor of one year at the continuous rate, $e^{r},$ equal to the growth factor of one year at the annual rate, and solve for $r.$"
>}}

{{< fillin
  question="You are trying to save \$50,000 in $20$ years for college tuition for your child. If interest is a continuous $10\%,$ how much do you need to invest initially? Enter the amount in dollars. Round to the nearest cent."
  answer="6766.76"
  answerForm="decimal"
  answerDisplay="\$6,766.76"
  hint="Use the balance formula $Pe^{rt}$ with the rate written as a decimal, and solve for $P.$"
>}}

For the next set of exercises, use the following table, which features the world population by decade.

| Years since 1950 | Population (millions) |
| :--- | :--- |
| $0$ | $2{,}556$ |
| $10$ | $3{,}039$ |
| $20$ | $3{,}706$ |
| $30$ | $4{,}453$ |
| $40$ | $5{,}279$ |
| $50$ | $6{,}083$ |
| $60$ | $6{,}849$ |

*Source: http://www.factmonster.com/ipka/A0762181.html.*

{{< fillin
  question="The best-fit exponential curve to the data of the form $P(t)=ae^{bt}$ is given by $P(t)=2{,}686e^{0.01604t}.$ Find the derivative $P'(t)=ce^{0.01604t}.$ Enter $c,$ rounded to the nearest whole number."
  answer="43"
  answerForm="decimal"
  answerDisplay="$P'(t)=43e^{0.01604t}$"
  hint="Differentiate $P(t)$ with the chain rule: the coefficient of $t$ in the exponent comes down as a factor."
>}}

{{< fillin
  question="The best-fit exponential curve to the data of the form $P(t)=ae^{bt}$ is given by $P(t)=2{,}686e^{0.01604t}.$ Find the predicted date when the population reaches $10$ billion. Enter the year, rounded to the nearest year."
  answer="2032"
  answerForm="decimal"
  answerDisplay="$2032$"
  hint="The table counts people in millions: set $P(t)$ equal to $10$ billion written in millions, solve for $t,$ and count $t$ years on from 1950."
>}}

For the next set of exercises, use the following table, which shows the population of San Francisco during the 19th century.

| Years since 1850 | Population (thousands) |
| :--- | :--- |
| $0$ | $21.00$ |
| $10$ | $56.80$ |
| $20$ | $149.5$ |
| $30$ | $234.0$ |

*Source: http://www.sfgenealogy.com/sf/history/hgpop.htm.*

{{< fillin
  question="The best-fit exponential curve to the data of the form $P(t)=ae^{bt}$ is given by $P(t)=35.26e^{0.06407t}.$ Find the derivative $P'(t)=ce^{0.06407t}.$ Enter $c,$ rounded to three decimal places."
  answer="2.259"
  answerForm="decimal"
  answerDisplay="$P'(t)=2.259e^{0.06407t}$"
  hint="Differentiate $P(t)$ with the chain rule: the coefficient of $t$ in the exponent comes down as a factor."
>}}

### Explain the concept of doubling time

{{< multiplechoice
  question="True or false? If a population grows according to $y=y_0e^{0.04t},$ where $t$ is measured in years, its doubling time is $25$ years."
  answer="false"
  hint="Use the doubling-time formula with the growth constant of this model."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Use $y=y_0e^{kt}.$ If bacteria increase by a factor of $10$ in $10$ hours, how many hours does it take to increase by a factor of $100?$"
  answer="20"
  answerForm="decimal"
  answerDisplay="$20$ hours"
  hint="Find $k$ from the factor of $10$ in $10$ hours, then solve $e^{kt}=100$ for $t.$"
>}}

### Use the exponential decay model in applications, including radioactive decay and Newton’s law of cooling

For the following exercises, use $y=y_0e^{kt}.$

{{< fillin
  question="The effect of advertising decays exponentially. If $40\%$ of the population remembers a new product after $3$ days, how long will $20\%$ remember it? Assume that $100\%$ of the population remembers the product at $t=0.$ Enter the time in days, rounded to two decimal places."
  answer="5.27"
  answerForm="decimal"
  answerDisplay="$5.27$ days"
  hint="Find $k$ from the share after $3$ days, then solve for the time when $20\%$ remember it."
>}}

{{< fillin
  question="If $y=100$ at $t=4$ and $y=10$ at $t=8,$ when does $y=1?$"
  answer="12"
  answerForm="decimal"
  answerDisplay="$t=12$"
  hint="Divide the two given values to find the factor $e^{4k},$ then count how many more such steps take $y$ from $10$ down to $1.$"
>}}

{{< fillin
  question="You are trying to thaw some vegetables that are at a temperature of $1^\circ\text{F}.$ To thaw vegetables safely, you must put them in the refrigerator, which has an ambient temperature of $44^\circ\text{F}.$ You check on your vegetables $2$ hours after putting them in the refrigerator to find that they are now $12^\circ\text{F}.$ Plot the resulting temperature curve and use it to determine when the vegetables reach $33^\circ\text{F}.$ Enter the time in hours, rounded to two decimal places."
  answer="9.23"
  answerForm="decimal"
  answerDisplay="$9.23$ hours"
  hint="Use Newton’s law of cooling, $T=(T_0-T_a)e^{-kt}+T_a,$ with $T_0=1$ and $T_a=44;$ find $k$ from the reading after $2$ hours, then solve for the time when $T=33.$"
>}}

### Explain the concept of half-life

{{< multiplechoice
  question="True or false? If given a half-life of $t$ years, the constant $k$ for $y=e^{kt}$ is calculated by $k=\ln(1/2)/t.$"
  answer="true"
  hint="Set $e^{kt}=\tfrac12$ when the elapsed time equals the half-life, and solve for $k.$"
>}}
true
false
{{< /multiplechoice >}}

For the following exercises, use $y=y_0e^{kt}.$

{{< fillin
  question="If a relic contains $90\%$ as much radiocarbon as new material, can it have come from the time of Christ (approximately $2{,}000$ years ago)? Note that the half-life of radiocarbon is $5{,}730$ years. Enter the relic’s age in years, rounded to the nearest year."
  answer="871"
  answerForm="decimal"
  answerDisplay="about $871$ years old"
  hint="Find $k$ from the half-life, then solve for the time when $90\%$ of the radiocarbon remains."
>}}

{{< fillin
  question="The spent fuel of a nuclear reactor contains plutonium-239, which has a half-life of $24{,}000$ years. If $1$ barrel containing $10$ kg of plutonium-239 is sealed, how many years must pass until only $10$ g of plutonium-239 is left? Round to the nearest year."
  answer="239179"
  answerForm="decimal"
  answerDisplay="$239{,}179$ years"
  hint="Find $k$ from the half-life; then solve for the time when the mass has fallen from $10$ kg to $10$ g, writing both masses in the same unit."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 2.8: Exponential Growth and Decay](https://openstax.org/books/calculus-volume-2/pages/2-8-exponential-growth-and-decay) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Both source figures are recreated as apfigure specs, drawn in one color; the exponential decay curve, for which the source gives no formula, is drawn from the function its art follows. Equation and table numbers are dropped, and cross-references to numbered figures, tables, equations, and examples are reworded to point to them in place. The checkpoint on the cooling coffee drops a stray word from its second question, and the masses the source sets in grams with the unit run into the number are printed with their units. Each checkpoint is an interactive component, a checkpoint that asks two questions is two items, the unit of each answer is named in its instruction and not typed, and a rounding instruction is added where the source’s answer is rounded. Selected end-of-section exercises are adapted into interactive practice, grouped under the section’s objectives, each exercise’s instruction carried in its own stem or in a line above its group, and the [T] technology marker is dropped. For the true-or-false exercises the verdict is asked, and the proof or the true answer is not; one true-or-false item on the doubling time of a growth model is written for this page from the section’s own text. In the exercise on the relic only its age is asked, and whether it can come from the time of Christ is not. The exercise on New York and Los Angeles also accepts the whole number of years the section’s continuous model gives, one year below the source’s answer, which compounds the growth annually. The exercises on advertising and on thawing vegetables, whose times the source prints in days, hours, and minutes, are asked in days and in hours to two decimal places, and the plot of the vegetables’ temperature is not asked. The exercises on the world and San Francisco populations carry the best-fit curve of the unanswered exercise before them, in the source’s words; each derivative is asked for its rounded coefficient, and neither the graphs, where the derivative is increasing, what the increase means, whether it is ever maximal, nor why exponential growth fails to predict the future is asked. The exercises the source leaves without an answer are not included. The bacteria are said to be more than $10$ times their first number after two hours, the interest rate $r$ is described as a decimal, the effect of a higher rate is credited to the length of the investment, and the masses in the dating example and checkpoint are named as carbon-14 (notes mark all four). The exercise on bacteria says “by a factor of” before its second factor, as it does before its first, and the exercise on advertising states the share that remembers the product at the start. The reference to the chapter on differential equations is a link to this site’s chapter.</small>
