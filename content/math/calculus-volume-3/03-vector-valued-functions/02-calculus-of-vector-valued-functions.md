---
title: Calculus of Vector-Valued Functions
description: >-
  Derivatives of vector-valued functions, tangent and unit tangent vectors,
  and integrals of vector-valued functions — adapted from
  OpenStax Calculus Volume 3, Section 3.2.
source_section: "3.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write an expression for the derivative of a vector-valued function.
- Find the tangent vector at a point for a given position vector.
- Find the unit tangent vector at a point for a given position vector and explain its significance.
- Calculate the definite integral of a vector-valued function.
{{< /callout >}}

To study the calculus of vector-valued functions, we follow a similar path to the one we took in studying real-valued functions. First, we define the derivative, then we examine applications of the derivative, then we move on to defining integrals. However, we will find some interesting new ideas along the way as a result of the vector nature of these functions and the properties of space curves.

## Derivatives of Vector-Valued Functions

Now that we have seen what a vector-valued function is and how to take its limit, the next step is to learn how to differentiate a vector-valued function. The definition of the derivative of a vector-valued function is nearly identical to the definition of the derivative of a real-valued function of one variable. However, because the range of a vector-valued function consists of vectors, the same is true for the range of the derivative of a vector-valued function.

*Source note:* The source prints “the definition of a real-valued function of one variable”; it reads “the definition of the derivative of a real-valued function of one variable” here, as the comparison requires.

{{< callout type="info" >}}
**Definition.** The **derivative of a vector-valued function** $\mathbf{r}(t)$ is

$$\mathbf{r}'(t)=\lim\limits_{\Delta t\to0}\tfrac{\mathbf{r}(t+\Delta t)-\mathbf{r}(t)}{\Delta t},$$

provided the limit exists. If $\mathbf{r}'(t)$ exists, then $\mathbf{r}$ is differentiable at $t.$ If $\mathbf{r}'(t)$ exists for all $t$ in an open interval $(a,b),$ then $\mathbf{r}$ is differentiable over the interval $(a,b).$ For the function to be differentiable over the closed interval $[a,b],$ the following two limits must exist as well:

$$\mathbf{r}'(a)=\lim\limits_{\Delta t\to0^+}\tfrac{\mathbf{r}(a+\Delta t)-\mathbf{r}(a)}{\Delta t}\text{ and }\mathbf{r}'(b)=\lim\limits_{\Delta t\to0^-}\tfrac{\mathbf{r}(b+\Delta t)-\mathbf{r}(b)}{\Delta t}.$$
{{< /callout >}}

Many of the rules for calculating derivatives of real-valued functions can be applied to calculating the derivatives of vector-valued functions as well. Recall that the derivative of a real-valued function can be interpreted as the slope of a tangent line or the instantaneous rate of change of the function. The derivative of a vector-valued function can be understood to be an instantaneous rate of change as well; for example, when the function represents the position of an object at a given point in time, the derivative represents its velocity at that same point in time.

We now demonstrate taking the derivative of a vector-valued function.

### Example: Finding the Derivative of a Vector-Valued Function

Use the definition to calculate the derivative of the function

$$\mathbf{r}(t)=(3t+4)\mathbf{i}+(t^2-4t+3)\mathbf{j}.$$

**Solution**

Let’s use the limit in the definition above:

$$
\begin{aligned}\mathbf{r}'(t)&=\lim\limits_{\Delta t\to0}\tfrac{\mathbf{r}(t+\Delta t)-\mathbf{r}(t)}{\Delta t}\\[4pt]&=\lim\limits_{\Delta t\to0}\tfrac{\left[(3(t+\Delta t)+4)\mathbf{i}+((t+\Delta t)^2-4(t+\Delta t)+3)\mathbf{j}\right]-\left[(3t+4)\mathbf{i}+(t^2-4t+3)\mathbf{j}\right]}{\Delta t}\\[4pt]&=\lim\limits_{\Delta t\to0}\tfrac{(3t+3\Delta t+4)\mathbf{i}-(3t+4)\mathbf{i}+(t^2+2t\Delta t+(\Delta t)^2-4t-4\Delta t+3)\mathbf{j}-(t^2-4t+3)\mathbf{j}}{\Delta t}\\[4pt]&=\lim\limits_{\Delta t\to0}\tfrac{(3\Delta t)\mathbf{i}+(2t\Delta t+(\Delta t)^2-4\Delta t)\mathbf{j}}{\Delta t}\\[4pt]&=\lim\limits_{\Delta t\to0}(3\mathbf{i}+(2t+\Delta t-4)\mathbf{j})\\[4pt]&=3\mathbf{i}+(2t-4)\mathbf{j}.\end{aligned}
$$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Use the definition to calculate the derivative of the function $\mathbf{r}(t)=(2t^2+3)\mathbf{i}+(5t-6)\mathbf{j}.$"
  answer="\langle4t,5\rangle"
  answerDisplay="$\mathbf{r}'(t)=4t\mathbf{i}+5\mathbf{j}$"
  hint="Use the limit in the definition above."
>}}

Notice that in the calculations in the example above, we could also obtain the answer by first calculating the derivative of each component function, then putting these derivatives back into the vector-valued function. This is always true for calculating the derivative of a vector-valued function, whether it is in two or three dimensions. We state this in the following theorem. The proof of this theorem follows directly from the definitions of the limit of a vector-valued function and the derivative of a vector-valued function.

{{< callout type="info" >}}
**Differentiation of Vector-Valued Functions**

Let $f,$ $g,$ and $h$ be differentiable functions of $t.$

- If $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j},$ then $\mathbf{r}'(t)=f'(t)\mathbf{i}+g'(t)\mathbf{j}.$
- If $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k},$ then $\mathbf{r}'(t)=f'(t)\mathbf{i}+g'(t)\mathbf{j}+h'(t)\mathbf{k}.$
{{< /callout >}}

### Example: Calculating the Derivative of Vector-Valued Functions

Use the theorem above to calculate the derivative of each of the following functions.

a. $\mathbf{r}(t)=(6t+8)\mathbf{i}+(4t^2+2t-3)\mathbf{j}$

b. $\mathbf{r}(t)=3\cos t\,\mathbf{i}+4\sin t\,\mathbf{j}$

c. $\mathbf{r}(t)=e^t\sin t\,\mathbf{i}+e^t\cos t\,\mathbf{j}-e^{2t}\mathbf{k}$

**Solution**

We use the theorem and what we know about differentiating functions of one variable.

a. The first component of $\mathbf{r}(t)=(6t+8)\mathbf{i}+(4t^2+2t-3)\mathbf{j}$ is $f(t)=6t+8.$ The second component is $g(t)=4t^2+2t-3.$ We have $f'(t)=6$ and $g'(t)=8t+2,$ so the theorem gives $\mathbf{r}'(t)=6\mathbf{i}+(8t+2)\mathbf{j}.$

b. The first component is $f(t)=3\cos t$ and the second component is $g(t)=4\sin t.$ We have $f'(t)=-3\sin t$ and $g'(t)=4\cos t,$ so we obtain $\mathbf{r}'(t)=-3\sin t\,\mathbf{i}+4\cos t\,\mathbf{j}.$

c. The first component of $\mathbf{r}(t)=e^t\sin t\,\mathbf{i}+e^t\cos t\,\mathbf{j}-e^{2t}\mathbf{k}$ is $f(t)=e^t\sin t,$ the second component is $g(t)=e^t\cos t,$ and the third component is $h(t)=-e^{2t}.$ We have $f'(t)=e^t(\sin t+\cos t),$ $g'(t)=e^t(\cos t-\sin t),$ and $h'(t)=-2e^{2t},$ so the theorem gives $\mathbf{r}'(t)=e^t(\sin t+\cos t)\mathbf{i}+e^t(\cos t-\sin t)\mathbf{j}-2e^{2t}\mathbf{k}.$

{{< fillin
  question="Calculate the derivative of the function $\mathbf{r}(t)=(t\ln t)\mathbf{i}+(5e^t)\mathbf{j}+(\cos t-\sin t)\mathbf{k}.$"
  answer="\langle1+\ln t,5e^{t},-\sin t-\cos t\rangle"
  answerDisplay="$\mathbf{r}'(t)=(1+\ln t)\mathbf{i}+5e^t\mathbf{j}-(\sin t+\cos t)\mathbf{k}$"
  hint="Identify the component functions and use the theorem above."
>}}

We can extend to vector-valued functions the properties of the derivative that we presented in [Derivatives](/math/calculus-volume-1/03-derivatives/). In particular, the constant multiple rule, the sum and difference rules, the product rule, and the chain rule all extend to vector-valued functions. However, in the case of the product rule, there are actually three extensions: (1) for a real-valued function multiplied by a vector-valued function, (2) for the dot product of two vector-valued functions, and (3) for the cross product of two vector-valued functions.

{{< callout type="info" >}}
**Properties of the Derivative of Vector-Valued Functions**

Let $\mathbf{r}$ and $\mathbf{u}$ be differentiable vector-valued functions of $t,$ let $f$ be a differentiable real-valued function of $t,$ and let $c$ be a scalar.

$$
\begin{array}{lrcll}\text{i.}&\tfrac{d}{dt}[c\mathbf{r}(t)]&=&c\mathbf{r}'(t)&\text{Scalar multiple}\\[4pt]\text{ii.}&\tfrac{d}{dt}[\mathbf{r}(t)\pm\mathbf{u}(t)]&=&\mathbf{r}'(t)\pm\mathbf{u}'(t)&\text{Sum and difference}\\[4pt]\text{iii.}&\tfrac{d}{dt}[f(t)\mathbf{u}(t)]&=&f'(t)\mathbf{u}(t)+f(t)\mathbf{u}'(t)&\text{Scalar product}\\[4pt]\text{iv.}&\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{u}(t)]&=&\mathbf{r}'(t)\cdot\mathbf{u}(t)+\mathbf{r}(t)\cdot\mathbf{u}'(t)&\text{Dot product}\\[4pt]\text{v.}&\tfrac{d}{dt}[\mathbf{r}(t)\times\mathbf{u}(t)]&=&\mathbf{r}'(t)\times\mathbf{u}(t)+\mathbf{r}(t)\times\mathbf{u}'(t)&\text{Cross product}\\[4pt]\text{vi.}&\tfrac{d}{dt}[\mathbf{r}(f(t))]&=&\mathbf{r}'(f(t))\cdot f'(t)&\text{Chain rule}\\[4pt]\text{vii.}&\text{If }\mathbf{r}(t)\cdot\mathbf{r}(t)&=&c,\text{ then }\mathbf{r}(t)\cdot\mathbf{r}'(t)=0.&\end{array}
$$
{{< /callout >}}

**Proof**

The proofs of the first two properties follow directly from the definition of the derivative of a vector-valued function. The third property can be derived from the first two properties, along with the product rule from [Derivatives](/math/calculus-volume-1/03-derivatives/). Let $\mathbf{u}(t)=g(t)\mathbf{i}+h(t)\mathbf{j}.$ Then

$$
\begin{aligned}\tfrac{d}{dt}[f(t)\mathbf{u}(t)]&=\tfrac{d}{dt}[f(t)(g(t)\mathbf{i}+h(t)\mathbf{j})]\\[4pt]&=\tfrac{d}{dt}[f(t)g(t)\mathbf{i}+f(t)h(t)\mathbf{j}]\\[4pt]&=\tfrac{d}{dt}[f(t)g(t)]\mathbf{i}+\tfrac{d}{dt}[f(t)h(t)]\mathbf{j}\\[4pt]&=(f'(t)g(t)+f(t)g'(t))\mathbf{i}+(f'(t)h(t)+f(t)h'(t))\mathbf{j}\\[4pt]&=f'(t)\mathbf{u}(t)+f(t)\mathbf{u}'(t).\end{aligned}
$$

To prove property iv. let $\mathbf{r}(t)=f_1(t)\mathbf{i}+g_1(t)\mathbf{j}$ and $\mathbf{u}(t)=f_2(t)\mathbf{i}+g_2(t)\mathbf{j}.$ Then

$$
\begin{aligned}\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{u}(t)]&=\tfrac{d}{dt}[f_1(t)f_2(t)+g_1(t)g_2(t)]\\[4pt]&=f_1'(t)f_2(t)+f_1(t)f_2'(t)+g_1'(t)g_2(t)+g_1(t)g_2'(t)\\[4pt]&=f_1'(t)f_2(t)+g_1'(t)g_2(t)+f_1(t)f_2'(t)+g_1(t)g_2'(t)\\[4pt]&=(f_1'\mathbf{i}+g_1'\mathbf{j})\cdot(f_2\mathbf{i}+g_2\mathbf{j})+(f_1\mathbf{i}+g_1\mathbf{j})\cdot(f_2'\mathbf{i}+g_2'\mathbf{j})\\[4pt]&=\mathbf{r}'(t)\cdot\mathbf{u}(t)+\mathbf{r}(t)\cdot\mathbf{u}'(t).\end{aligned}
$$

The proof of property v. is similar to that of property iv. Property vi. can be proved using the chain rule. Last, property vii. follows from property iv:

$$
\begin{aligned}\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{r}(t)]&=\tfrac{d}{dt}[c]\\[4pt]\mathbf{r}'(t)\cdot\mathbf{r}(t)+\mathbf{r}(t)\cdot\mathbf{r}'(t)&=0\\[4pt]2\mathbf{r}(t)\cdot\mathbf{r}'(t)&=0\\[4pt]\mathbf{r}(t)\cdot\mathbf{r}'(t)&=0.\end{aligned}
$$

□

Now for some examples using these properties.

### Example: Using the Properties of Derivatives of Vector-Valued Functions

Given the vector-valued functions

$$\mathbf{r}(t)=(6t+8)\mathbf{i}+(4t^2+2t-3)\mathbf{j}+5t\mathbf{k}$$

and

$$\mathbf{u}(t)=(t^2-3)\mathbf{i}+(2t+4)\mathbf{j}+(t^3-3t)\mathbf{k},$$

calculate each of the following derivatives using the properties of the derivative of vector-valued functions.

a. $\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{u}(t)]$

b. $\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{u}'(t)]$

**Solution**

a. We have $\mathbf{r}'(t)=6\mathbf{i}+(8t+2)\mathbf{j}+5\mathbf{k}$ and $\mathbf{u}'(t)=2t\mathbf{i}+2\mathbf{j}+(3t^2-3)\mathbf{k}.$ Therefore, according to property iv.:

$$
\begin{aligned}\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{u}(t)]&=\mathbf{r}'(t)\cdot\mathbf{u}(t)+\mathbf{r}(t)\cdot\mathbf{u}'(t)\\[4pt]&=(6\mathbf{i}+(8t+2)\mathbf{j}+5\mathbf{k})\cdot((t^2-3)\mathbf{i}+(2t+4)\mathbf{j}+(t^3-3t)\mathbf{k})\\[4pt]&\quad+((6t+8)\mathbf{i}+(4t^2+2t-3)\mathbf{j}+5t\mathbf{k})\cdot(2t\mathbf{i}+2\mathbf{j}+(3t^2-3)\mathbf{k})\\[4pt]&=6(t^2-3)+(8t+2)(2t+4)+5(t^3-3t)\\[4pt]&\quad+2t(6t+8)+2(4t^2+2t-3)+5t(3t^2-3)\\[4pt]&=20t^3+42t^2+26t-16.\end{aligned}
$$

b. First, we need to adapt property v. for this problem:

$$\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{u}'(t)]=\mathbf{u}'(t)\times\mathbf{u}'(t)+\mathbf{u}(t)\times\mathbf{u}''(t).$$

Recall that the cross product of any vector with itself is zero. Furthermore, $\mathbf{u}''(t)$ represents the second derivative of $\mathbf{u}(t)\text{:}$

$$\mathbf{u}''(t)=\tfrac{d}{dt}[\mathbf{u}'(t)]=\tfrac{d}{dt}[2t\mathbf{i}+2\mathbf{j}+(3t^2-3)\mathbf{k}]=2\mathbf{i}+6t\mathbf{k}.$$

Therefore,

$$
\begin{aligned}\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{u}'(t)]&=\mathbf{0}+((t^2-3)\mathbf{i}+(2t+4)\mathbf{j}+(t^3-3t)\mathbf{k})\times(2\mathbf{i}+6t\mathbf{k})\\[4pt]&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\t^2-3&2t+4&t^3-3t\\2&0&6t\end{vmatrix}\\[4pt]&=6t(2t+4)\mathbf{i}-(6t(t^2-3)-2(t^3-3t))\mathbf{j}-2(2t+4)\mathbf{k}\\[4pt]&=(12t^2+24t)\mathbf{i}+(12t-4t^3)\mathbf{j}-(4t+8)\mathbf{k}.\end{aligned}
$$

{{< fillin
  question="Given the vector-valued functions $\mathbf{r}(t)=\cos t\,\mathbf{i}+\sin t\,\mathbf{j}-e^{2t}\mathbf{k}$ and $\mathbf{u}(t)=t\mathbf{i}+\sin t\,\mathbf{j}+\cos t\,\mathbf{k},$ calculate $\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{r}'(t)]$ and $\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{r}(t)].$ Enter $\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{r}'(t)].$"
  answer="8e^{4t}"
  answerDisplay="$\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{r}'(t)]=8e^{4t}$"
  hint="Follow the same steps as in the example above."
>}}

{{< fillin
  question="Given the vector-valued functions $\mathbf{r}(t)=\cos t\,\mathbf{i}+\sin t\,\mathbf{j}-e^{2t}\mathbf{k}$ and $\mathbf{u}(t)=t\mathbf{i}+\sin t\,\mathbf{j}+\cos t\,\mathbf{k},$ calculate $\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{r}'(t)]$ and $\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{r}(t)].$ Enter $\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{r}(t)].$"
  answer="\langle-e^{2t}(\cos t+2\sin t)-\cos(2t),e^{2t}(2t+1)-\sin(2t),t\cos t+\sin t-\cos(2t)\rangle"
  answerDisplay="$-(e^{2t}(\cos t+2\sin t)+\cos2t)\mathbf{i}+(e^{2t}(2t+1)-\sin2t)\mathbf{j}+(t\cos t+\sin t-\cos2t)\mathbf{k}$"
  hint="Follow the same steps as in the example above."
>}}

## Tangent Vectors and Unit Tangent Vectors

Recall from [Derivatives](/math/calculus-volume-1/03-derivatives/) that the derivative at a point can be interpreted as the slope of the tangent line to the graph at that point. In the case of a vector-valued function, the derivative provides a tangent vector to the curve represented by the function. Consider the vector-valued function $\mathbf{r}(t)=\cos t\,\mathbf{i}+\sin t\,\mathbf{j}.$ The derivative of this function is $\mathbf{r}'(t)=-\sin t\,\mathbf{i}+\cos t\,\mathbf{j}.$ If we substitute the value $t=\pi/6$ into both functions we get

$$\mathbf{r}\left(\tfrac{\pi}{6}\right)=\tfrac{\sqrt3}{2}\mathbf{i}+\tfrac{1}{2}\mathbf{j}\text{ and }\mathbf{r}'\left(\tfrac{\pi}{6}\right)=-\tfrac{1}{2}\mathbf{i}+\tfrac{\sqrt3}{2}\mathbf{j}.$$

The graph of this function appears in the figure below, along with the vectors $\mathbf{r}\left(\tfrac{\pi}{6}\right)$ and $\mathbf{r}'\left(\tfrac{\pi}{6}\right).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle of radius 1 centered at the origin, traced counterclockwise and labeled r(t) = cos t i + sin t j. An arrow labeled r(π/6) runs from the origin to a point of the circle in the first quadrant. From that point a second arrow, labeled r′(π/6), points up and to the left, tangent to the circle.","xMin":-2.25,"xMax":2.25,"yMin":-2.25,"yMax":2.25,"unit":72,"grid":false,"tickLabels":true,"tickStep":0.5,"xBareTicks":[-1.5,-0.5,0.5,1.5],"yBareTicks":[-1.5,-0.5,0.5,1.5],"parametric":[{"x":"cos(t)","y":"sin(t)","from":0,"to":"2pi","orientation":[2.21,5.33]}],"segments":[{"from":[0,0],"to":[0.8660254,0.5],"arrows":"end"},{"from":[0.8660254,0.5],"to":[0.3660254,1.3660254],"arrows":"end"}],"texts":[{"at":[1.02,0.56],"text":"\\mathbf{r}(π/6)"},{"at":[0.56,1.36],"text":"\\mathbf{r}′(π/6)"},{"at":[-2.2,-1.36],"text":"\\mathbf{r}(t) = cos t \\mathbf{i} + sin t \\mathbf{j}","italic":true}]}
{{< /apfigure >}}

*The tangent line at a point is calculated from the derivative of the vector-valued function $\mathbf{r}(t).$*

Notice that the vector $\mathbf{r}'\left(\tfrac{\pi}{6}\right)$ is tangent to the circle at the point corresponding to $t=\pi/6.$ This is an example of a **tangent vector** to the plane curve defined by $\mathbf{r}(t)=\cos t\,\mathbf{i}+\sin t\,\mathbf{j}.$

{{< callout type="info" >}}
**Definition.** Let $C$ be a curve defined by a vector-valued function $\mathbf{r},$ and assume that $\mathbf{r}'(t)$ exists when $t=t_0.$ A tangent vector $\mathbf{v}$ at $t=t_0$ is any vector such that, when the tail of the vector is placed at point $\mathbf{r}(t_0)$ on the graph, vector $\mathbf{v}$ is tangent to curve $C.$ Vector $\mathbf{r}'(t_0)$ is an example of a tangent vector at point $t=t_0.$ Furthermore, assume that $\mathbf{r}'(t)\ne\mathbf{0}.$ The **principal unit tangent vector** at $t$ is defined to be

$$\mathbf{T}(t)=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert},$$

provided $\lVert\mathbf{r}'(t)\rVert\ne0.$
{{< /callout >}}

The unit tangent vector is exactly what it sounds like: a unit vector that is tangent to the curve. To calculate a unit tangent vector, first find the derivative $\mathbf{r}'(t).$ Second, calculate the magnitude of the derivative. The third step is to divide the derivative by its magnitude.

### Example: Finding a Unit Tangent Vector

Find the unit tangent vector for each of the following vector-valued functions:

a. $\mathbf{r}(t)=\cos t\,\mathbf{i}+\sin t\,\mathbf{j}$

b. $\mathbf{u}(t)=(3t^2+2t)\mathbf{i}+(2-4t^3)\mathbf{j}+(6t+5)\mathbf{k}$

**Solution**

a.

$$
\begin{array}{lrcl}\text{First step:}&\mathbf{r}'(t)&=&-\sin t\,\mathbf{i}+\cos t\,\mathbf{j}\\[4pt]\text{Second step:}&\lVert\mathbf{r}'(t)\rVert&=&\sqrt{(-\sin t)^2+(\cos t)^2}=1\\[4pt]\text{Third step:}&\mathbf{T}(t)&=&\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}=\tfrac{-\sin t\,\mathbf{i}+\cos t\,\mathbf{j}}{1}=-\sin t\,\mathbf{i}+\cos t\,\mathbf{j}\end{array}
$$

b.

$$
\begin{array}{lrcl}\text{First step:}&\mathbf{u}'(t)&=&(6t+2)\mathbf{i}-12t^2\mathbf{j}+6\mathbf{k}\\[4pt]\text{Second step:}&\lVert\mathbf{u}'(t)\rVert&=&\sqrt{(6t+2)^2+(-12t^2)^2+6^2}\\[4pt]&&=&\sqrt{144t^4+36t^2+24t+40}\\[4pt]&&=&2\sqrt{36t^4+9t^2+6t+10}\\[4pt]\text{Third step:}&\mathbf{T}(t)&=&\tfrac{\mathbf{u}'(t)}{\lVert\mathbf{u}'(t)\rVert}=\tfrac{(6t+2)\mathbf{i}-12t^2\mathbf{j}+6\mathbf{k}}{2\sqrt{36t^4+9t^2+6t+10}}\\[12pt]&&=&\tfrac{3t+1}{\sqrt{36t^4+9t^2+6t+10}}\mathbf{i}-\tfrac{6t^2}{\sqrt{36t^4+9t^2+6t+10}}\mathbf{j}+\tfrac{3}{\sqrt{36t^4+9t^2+6t+10}}\mathbf{k}\end{array}
$$

{{< fillin
  question="Find the unit tangent vector for the vector-valued function $\mathbf{r}(t)=(t^2-3)\mathbf{i}+(2t+1)\mathbf{j}+(t-2)\mathbf{k}.$"
  answer="\langle\frac{2t}{\sqrt{4t^{2}+5}},\frac{2}{\sqrt{4t^{2}+5}},\frac{1}{\sqrt{4t^{2}+5}}\rangle"
  answerDisplay="$\mathbf{T}(t)=\tfrac{2t}{\sqrt{4t^2+5}}\mathbf{i}+\tfrac{2}{\sqrt{4t^2+5}}\mathbf{j}+\tfrac{1}{\sqrt{4t^2+5}}\mathbf{k}$"
  hint="Follow the same steps as in the example above."
>}}

## Integrals of Vector-Valued Functions

We introduced antiderivatives of real-valued functions in [Antiderivatives](/math/calculus-volume-1/04-applications-of-derivatives/10-antiderivatives/) and definite integrals of real-valued functions in [The Definite Integral](/math/calculus-volume-2/01-integration/02-the-definite-integral/). Each of these concepts can be extended to vector-valued functions. Also, just as we can calculate the derivative of a vector-valued function by differentiating the component functions separately, we can calculate the antiderivative in the same manner. Furthermore, the Fundamental Theorem of Calculus applies to vector-valued functions as well.

The antiderivative of a vector-valued function appears in applications. For example, if a vector-valued function represents the velocity of an object at time $t,$ then its antiderivative represents position. Or, if the function represents the acceleration of the object at a given time, then the antiderivative represents its velocity.

{{< callout type="info" >}}
**Definition.** Let $f,$ $g,$ and $h$ be integrable real-valued functions over the closed interval $[a,b].$

1. The **indefinite integral of a vector-valued function** $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j}$ is

   $$\int[f(t)\mathbf{i}+g(t)\mathbf{j}]\,dt=\left[\int f(t)\,dt\right]\mathbf{i}+\left[\int g(t)\,dt\right]\mathbf{j}.$$

   The **definite integral of a vector-valued function** is

   $$\int_a^b[f(t)\mathbf{i}+g(t)\mathbf{j}]\,dt=\left[\int_a^bf(t)\,dt\right]\mathbf{i}+\left[\int_a^bg(t)\,dt\right]\mathbf{j}.$$

2. The indefinite integral of a vector-valued function $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k}$ is

   $$\int[f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k}]\,dt=\left[\int f(t)\,dt\right]\mathbf{i}+\left[\int g(t)\,dt\right]\mathbf{j}+\left[\int h(t)\,dt\right]\mathbf{k}.$$

   The definite integral of the vector-valued function is

   $$\begin{aligned}&\int_a^b[f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k}]\,dt\\[4pt] &\quad=\left[\int_a^bf(t)\,dt\right]\mathbf{i}+\left[\int_a^bg(t)\,dt\right]\mathbf{j}+\left[\int_a^bh(t)\,dt\right]\mathbf{k}.\end{aligned}$$
{{< /callout >}}

Since the indefinite integral of a vector-valued function involves indefinite integrals of the component functions, each of these component integrals contains an integration constant. They can all be different. For example, in the two-dimensional case, we can have

$$\int f(t)\,dt=F(t)+C_1\text{ and }\int g(t)\,dt=G(t)+C_2,$$

where $F$ and $G$ are antiderivatives of $f$ and $g,$ respectively. Then

$$
\begin{aligned}\int[f(t)\mathbf{i}+g(t)\mathbf{j}]\,dt&=\left[\int f(t)\,dt\right]\mathbf{i}+\left[\int g(t)\,dt\right]\mathbf{j}\\[4pt]&=(F(t)+C_1)\mathbf{i}+(G(t)+C_2)\mathbf{j}\\[4pt]&=F(t)\mathbf{i}+G(t)\mathbf{j}+C_1\mathbf{i}+C_2\mathbf{j}\\[4pt]&=F(t)\mathbf{i}+G(t)\mathbf{j}+\mathbf{C},\end{aligned}
$$

where $\mathbf{C}=C_1\mathbf{i}+C_2\mathbf{j}.$ Therefore, the integration constant becomes a constant vector.

### Example: Integrating Vector-Valued Functions

Calculate each of the following integrals:

a. $\int[(3t^2+2t)\mathbf{i}+(3t-6)\mathbf{j}+(6t^3+5t^2-4)\mathbf{k}]\,dt$

b. $\int[\langle t,t^2,t^3\rangle\times\langle t^3,t^2,t\rangle]\,dt$

c. $\int_0^{\pi/3}[\sin2t\,\mathbf{i}+\tan t\,\mathbf{j}+e^{-2t}\mathbf{k}]\,dt$

**Solution**

a. We use the first part of the definition of the integral of a space curve:

$$
\begin{aligned}&\int[(3t^2+2t)\mathbf{i}+(3t-6)\mathbf{j}+(6t^3+5t^2-4)\mathbf{k}]\,dt\\[4pt]&=\left[\int(3t^2+2t)\,dt\right]\mathbf{i}+\left[\int(3t-6)\,dt\right]\mathbf{j}+\left[\int(6t^3+5t^2-4)\,dt\right]\mathbf{k}\\[4pt]&=(t^3+t^2)\mathbf{i}+\left(\tfrac{3}{2}t^2-6t\right)\mathbf{j}+\left(\tfrac{3}{2}t^4+\tfrac{5}{3}t^3-4t\right)\mathbf{k}+\mathbf{C}.\end{aligned}
$$

b. First calculate $\langle t,t^2,t^3\rangle\times\langle t^3,t^2,t\rangle\text{:}$

$$
\begin{aligned}\langle t,t^2,t^3\rangle\times\langle t^3,t^2,t\rangle&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\t&t^2&t^3\\t^3&t^2&t\end{vmatrix}\\[4pt]&=(t^2(t)-t^3(t^2))\mathbf{i}-(t^2-t^3(t^3))\mathbf{j}+(t(t^2)-t^2(t^3))\mathbf{k}\\[4pt]&=(t^3-t^5)\mathbf{i}+(t^6-t^2)\mathbf{j}+(t^3-t^5)\mathbf{k}.\end{aligned}
$$

Next, substitute this back into the integral and integrate:

$$
\begin{aligned}\int[\langle t,t^2,t^3\rangle\times\langle t^3,t^2,t\rangle]\,dt&=\int[(t^3-t^5)\mathbf{i}+(t^6-t^2)\mathbf{j}+(t^3-t^5)\mathbf{k}]\,dt\\[4pt]&=\left(\tfrac{t^4}{4}-\tfrac{t^6}{6}\right)\mathbf{i}+\left(\tfrac{t^7}{7}-\tfrac{t^3}{3}\right)\mathbf{j}+\left(\tfrac{t^4}{4}-\tfrac{t^6}{6}\right)\mathbf{k}+\mathbf{C}.\end{aligned}
$$

c. Use the second part of the definition of the integral of a space curve:

$$
\begin{aligned}&\int_0^{\pi/3}[\sin2t\,\mathbf{i}+\tan t\,\mathbf{j}+e^{-2t}\mathbf{k}]\,dt\\[4pt]&=\left[\int_0^{\pi/3}\sin2t\,dt\right]\mathbf{i}+\left[\int_0^{\pi/3}\tan t\,dt\right]\mathbf{j}+\left[\int_0^{\pi/3}e^{-2t}\,dt\right]\mathbf{k}\\[4pt]&=\left.\left(-\tfrac{1}{2}\cos2t\right)\right|_0^{\pi/3}\mathbf{i}-\left.(\ln(\cos t))\right|_0^{\pi/3}\mathbf{j}-\left.\left(\tfrac{1}{2}e^{-2t}\right)\right|_0^{\pi/3}\mathbf{k}\\[4pt]&=\left(-\tfrac{1}{2}\cos\tfrac{2\pi}{3}+\tfrac{1}{2}\cos0\right)\mathbf{i}-\left(\ln\left(\cos\tfrac{\pi}{3}\right)-\ln(\cos0)\right)\mathbf{j}-\left(\tfrac{1}{2}e^{-2\pi/3}-\tfrac{1}{2}e^{-2(0)}\right)\mathbf{k}\\[4pt]&=\left(\tfrac{1}{4}+\tfrac{1}{2}\right)\mathbf{i}-(-\ln2)\mathbf{j}-\left(\tfrac{1}{2}e^{-2\pi/3}-\tfrac{1}{2}\right)\mathbf{k}\\[4pt]&=\tfrac{3}{4}\mathbf{i}+(\ln2)\mathbf{j}+\left(\tfrac{1}{2}-\tfrac{1}{2}e^{-2\pi/3}\right)\mathbf{k}.\end{aligned}
$$

{{< fillin
  question="Calculate the following integral: $\int_1^3[(2t+4)\mathbf{i}+(3t^2-4t)\mathbf{j}]\,dt.$"
  answer="\langle16,10\rangle"
  answerForm="decimal"
  answerDisplay="$\int_1^3[(2t+4)\mathbf{i}+(3t^2-4t)\mathbf{j}]\,dt=16\mathbf{i}+10\mathbf{j}$"
  hint="Use the definition of the definite integral of a plane curve."
>}}

## Key concepts

- To calculate the derivative of a vector-valued function, calculate the derivatives of the component functions, then put them back into a new vector-valued function.
- Many of the properties of differentiation from [Derivatives](/math/calculus-volume-1/03-derivatives/) also apply to vector-valued functions.
- The derivative of a vector-valued function $\mathbf{r}(t)$ is also a tangent vector to the curve. The unit tangent vector $\mathbf{T}(t)$ is calculated by dividing the derivative of a vector-valued function by its magnitude.
- The antiderivative of a vector-valued function is found by finding the antiderivatives of the component functions, then putting them back together in a vector-valued function.
- The definite integral of a vector-valued function is found by finding the definite integrals of the component functions, then putting them back together in a vector-valued function.

## Key equations

| | |
| :--- | :--- |
| **Derivative of a vector-valued function** | $\mathbf{r}'(t)=\lim\limits_{\Delta t\to0}\tfrac{\mathbf{r}(t+\Delta t)-\mathbf{r}(t)}{\Delta t}$ |
| **Principal unit tangent vector** | $\mathbf{T}(t)=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}$ |
| **Indefinite integral of a vector-valued function** | $\int[f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k}]\,dt=\left[\int f(t)\,dt\right]\mathbf{i}+\left[\int g(t)\,dt\right]\mathbf{j}+\left[\int h(t)\,dt\right]\mathbf{k}$ |
| **Definite integral of a vector-valued function** | $\int_a^b[f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k}]\,dt=\left[\int_a^bf(t)\,dt\right]\mathbf{i}+\left[\int_a^bg(t)\,dt\right]\mathbf{j}+\left[\int_a^bh(t)\,dt\right]\mathbf{k}$ |

## Key terms

- **definite integral of a vector-valued function** — the vector obtained by calculating the definite integral of each of the component functions of a given vector-valued function, then using the results as the components of the resulting function
- **derivative of a vector-valued function** — the derivative of a vector-valued function $\mathbf{r}(t)$ is $\mathbf{r}'(t)=\lim\limits_{\Delta t\to0}\tfrac{\mathbf{r}(t+\Delta t)-\mathbf{r}(t)}{\Delta t},$ provided the limit exists
- **indefinite integral of a vector-valued function** — a vector-valued function with a derivative that is equal to a given vector-valued function
- **principal unit tangent vector** — a unit vector tangent to a curve $C$
- **tangent vector** — to $\mathbf{r}(t)$ at $t=t_0$ any vector $\mathbf{v}$ such that, when the tail of the vector is placed at point $\mathbf{r}(t_0)$ on the graph, vector $\mathbf{v}$ is tangent to curve $C$

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Write an expression for the derivative of a vector-valued function

{{< fillin
  question="Compute the derivative of the vector-valued function $\mathbf{r}(t)=t^3\mathbf{i}+3t^2\mathbf{j}+\tfrac{t^3}{6}\mathbf{k}.$"
  answer="\langle3t^{2},6t,\frac{1}{2}t^{2}\rangle"
  answerDisplay="$\left\langle3t^2,6t,\tfrac{1}{2}t^2\right\rangle$"
  hint="Differentiate each component function separately, with the power rule."
>}}

{{< fillin
  question="Compute the derivative of the vector-valued function $\mathbf{r}(t)=e^{-t}\mathbf{i}+\sin(3t)\mathbf{j}+10\sqrt{t}\,\mathbf{k}.$"
  answer="\langle-e^{-t},3\cos(3t),\frac{5}{\sqrt{t}}\rangle"
  answerDisplay="$\left\langle-e^{-t},3\cos(3t),\tfrac{5}{\sqrt{t}}\right\rangle$"
  hint="Two of the components need the chain rule; write the root in the other as a power of $t.$"
>}}

{{< fillin
  question="Compute the derivative of the vector-valued function $\mathbf{r}(t)=\mathbf{i}+\mathbf{j}+\mathbf{k}.$"
  answer="\langle0,0,0\rangle"
  answerForm="decimal"
  answerDisplay="$\langle0,0,0\rangle$"
  hint="Identify the three component functions, and differentiate each one with respect to $t.$"
>}}

{{< fillin
  question="Compute the derivative of the vector-valued function $\mathbf{r}(t)=\tfrac{1}{t+1}\mathbf{i}+\arctan(t)\mathbf{j}+\ln t^3\,\mathbf{k}.$"
  answer="\langle-\frac{1}{(t+1)^{2}},\frac{1}{1+t^{2}},\frac{3}{t}\rangle"
  answerDisplay="$\left\langle\tfrac{-1}{(t+1)^2},\tfrac{1}{1+t^2},\tfrac{3}{t}\right\rangle$"
  hint="Write the first component as a power of $t+1,$ and use a property of logarithms on the third before you differentiate."
>}}

{{< fillin
  question="Compute the derivative of the vector-valued function $\mathbf{r}(t)=3\mathbf{i}+4\sin(3t)\mathbf{j}+t\cos(t)\mathbf{k}.$"
  answer="\langle0,12\cos(3t),\cos t-t\sin t\rangle"
  answerDisplay="$\langle0,12\cos(3t),\cos t-t\sin t\rangle$"
  hint="The second component needs the chain rule, and the third needs the product rule."
>}}

{{< fillin
  question="Let $\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}-t^4\mathbf{k}.$ Find $\tfrac{d}{dt}[\mathbf{r}(t^2)].$"
  answer="\langle2t,4t^{3},-8t^{7}\rangle"
  answerDisplay="$\langle2t,4t^3,-8t^7\rangle$"
  hint="Use the chain rule for vector-valued functions, or replace $t$ by $t^2$ in each component before you differentiate."
>}}

{{< fillin
  question="Let $\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}-t^4\mathbf{k}$ and $\mathbf{s}(t)=\sin(t)\mathbf{i}+e^t\mathbf{j}+\cos(t)\mathbf{k}.$ Find $\tfrac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{s}(t)].$"
  answer="\sin t+2te^{t}-4t^{3}\cos t+t\cos t+t^{2}e^{t}+t^{4}\sin t"
  answerDisplay="$\sin(t)+2te^t-4t^3\cos(t)+t\cos(t)+t^2e^t+t^4\sin(t)$"
  hint="Use the property for the derivative of a dot product; the result is a scalar function."
>}}

{{< fillin
  question="Find $\mathbf{r}'(t)\cdot\mathbf{r}''(t)$ for $\mathbf{r}(t)=-3t^5\mathbf{i}+5t\mathbf{j}+2t^2\mathbf{k}.$"
  answer="900t^{7}+16t"
  answerDisplay="$900t^7+16t$"
  hint="Differentiate each component once and then again before you take the dot product."
>}}

{{< fillin
  question="Evaluate $\tfrac{d}{dt}[\mathbf{u}(t)\times\mathbf{u}'(t)]$ given $\mathbf{u}(t)=t^2\mathbf{i}-2t\mathbf{j}+\mathbf{k}.$"
  answer="\langle0,2,4t\rangle"
  answerDisplay="$0\mathbf{i}+2\mathbf{j}+4t\mathbf{k}$"
  hint="Use the property for the derivative of a cross product; one of the two terms is the cross product of a vector with itself."
>}}

{{< fillin
  question="Given $\mathbf{r}(t)=t\mathbf{i}+2\sin t\,\mathbf{j}+2\cos t\,\mathbf{k}$ and $\mathbf{u}(t)=\tfrac{1}{t}\mathbf{i}+2\sin t\,\mathbf{j}+2\cos t\,\mathbf{k},$ find $\tfrac{d}{dt}(\mathbf{r}(t)\times\mathbf{u}(t)).$"
  answer="\langle0,2\sin t(t-\frac{1}{t})-2\cos t(1+\frac{1}{t^{2}}),2\sin t(1+\frac{1}{t^{2}})+2\cos t(t-\frac{1}{t})\rangle"
  answerDisplay="$\left\langle0,2\sin t\left(t-\tfrac{1}{t}\right)-2\cos t\left(1+\tfrac{1}{t^2}\right),2\sin t\left(1+\tfrac{1}{t^2}\right)+2\cos t\left(t-\tfrac{1}{t}\right)\right\rangle$"
  hint="Find the cross product first and simplify each component; then differentiate with the product rule."
>}}

*Source note:* The third component of the source’s printed answer to this exercise is not the derivative of the third component of the cross product. The answer here is.

{{< fillin
  question="Given $\mathbf{r}(t)=\langle t+\cos t,t-\sin t\rangle,$ find the velocity and the speed at any time. Enter the velocity $\mathbf{v}(t).$"
  answer="\langle1-\sin t,1-\cos t\rangle"
  answerDisplay="$\mathbf{v}(t)=\langle1-\sin t,1-\cos t\rangle$"
  hint="The velocity is the derivative of the position."
>}}

{{< fillin
  question="Given $\mathbf{r}(t)=\langle t+\cos t,t-\sin t\rangle,$ find the velocity and the speed at any time. Enter the speed as an expression in $t.$"
  answer="\sqrt{3-2(\sin t+\cos t)}"
  answerDisplay="$\lVert\mathbf{v}(t)\rVert=\sqrt{3-2(\sin t+\cos t)}$"
  hint="The speed is the magnitude of the velocity; a Pythagorean identity shortens the sum of squares."
>}}

{{< fillin
  question="A particle travels along the path of a helix with the equation $\mathbf{r}(t)=\cos(t)\mathbf{i}+\sin(t)\mathbf{j}+t\mathbf{k}.$ Find the velocity of the particle at any time."
  answer="\langle-\sin t,\cos t,1\rangle"
  answerDisplay="$\mathbf{v}(t)=\langle-\sin t,\cos t,1\rangle$"
  hint="Differentiate the position one component at a time."
>}}

{{< fillin
  question="A particle travels along the path of a helix with the equation $\mathbf{r}(t)=\cos(t)\mathbf{i}+\sin(t)\mathbf{j}+t\mathbf{k}.$ Find the acceleration of the particle at any time."
  answer="\langle-\cos t,-\sin t,0\rangle"
  answerDisplay="$\mathbf{a}(t)=\langle-\cos t,-\sin t,0\rangle$"
  hint="The acceleration is the second derivative of the position."
>}}

{{< fillin
  question="A particle travels along the path of an ellipse with the equation $\mathbf{r}(t)=\cos t\,\mathbf{i}+2\sin t\,\mathbf{j}+0\mathbf{k}.$ Find the velocity of the particle."
  answer="\langle-\sin t,2\cos t,0\rangle"
  answerDisplay="$\mathbf{v}(t)=\langle-\sin t,2\cos t,0\rangle$"
  hint="Differentiate all three components, and keep the constant factor of the second."
>}}

{{< fillin
  question="Given the vector-valued function $\mathbf{r}(t)=\langle\tan t,\sec t,0\rangle,$ find the speed. Enter the speed as an expression in $t.$"
  answer="\sqrt{\sec^{4}t+\sec^{2}t\tan^{2}t}"
  answerDisplay="$\lVert\mathbf{v}(t)\rVert=\sqrt{\sec^4t+\sec^2t\tan^2t}$"
  hint="Differentiate each component for the velocity, then take the magnitude."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle of radius 3 centered at the origin, traced counterclockwise. One arrow, labeled r(t), runs from the origin to a point of the circle in the fourth quadrant. A second arrow, labeled v(t), starts at that point, is tangent to the circle, and points up and to the right.","xMin":-3.6,"xMax":3.6,"yMin":-3.5,"yMax":3.5,"unit":40,"grid":false,"tickLabels":true,"tickStep":1,"parametric":[{"x":"3cos(t)","y":"3sin(t)","from":0,"to":"2pi","orientation":[0.7,2.27,3.86,5.17]}],"segments":[{"from":[0,0],"to":[2.12132,-2.12132],"arrows":"end"},{"from":[2.12132,-2.12132],"to":[4.92,0.67736],"arrows":"end"}],"texts":[{"at":[1.25,-0.95],"text":"\\mathbf{r}(\\mathit{t})"},{"at":[3.95,-0.75],"text":"\\mathbf{v}(\\mathit{t})"}]}
{{< /apfigure >}}

*To enter $\omega,$ type omega.*

{{< fillin
  question="A particle moves on a circular path of radius $b$ according to the function $\mathbf{r}(t)=b\cos(\omega t)\mathbf{i}+b\sin(\omega t)\mathbf{j},$ where $\omega$ is the angular velocity, $d\theta/dt.$ (The graph above shows a path with $b=3.$) Find the velocity function and show that $\mathbf{v}(t)$ is always orthogonal to $\mathbf{r}(t).$ Enter the velocity $\mathbf{v}(t)$ in terms of $b,$ $\omega,$ and $t.$"
  answer="\langle-b\omega\sin(\omega t),b\omega\cos(\omega t)\rangle"
  answerDisplay="$\mathbf{v}(t)=-b\omega\sin(\omega t)\mathbf{i}+b\omega\cos(\omega t)\mathbf{j}$"
  hint="Treat $b$ and $\omega$ as constants, and use the chain rule in each component."
>}}

{{< selfcheck question="Show that if the speed of a particle traveling along a curve represented by a vector-valued function is constant, then the velocity function is always perpendicular to the acceleration function." hint="Write the square of the speed as a dot product, and differentiate both sides." >}}
$$
\begin{aligned}\lVert\mathbf{v}(t)\rVert&=k\\[4pt]\mathbf{v}(t)\cdot\mathbf{v}(t)&=k^2\\[4pt]\tfrac{d}{dt}(\mathbf{v}(t)\cdot\mathbf{v}(t))&=\tfrac{d}{dt}k^2=0\\[4pt]\mathbf{v}(t)\cdot\mathbf{v}'(t)+\mathbf{v}'(t)\cdot\mathbf{v}(t)&=0\\[4pt]2\mathbf{v}(t)\cdot\mathbf{v}'(t)&=0\\[4pt]\mathbf{v}(t)\cdot\mathbf{v}'(t)&=0.\end{aligned}
$$

The last statement implies that the velocity and acceleration are perpendicular or orthogonal.

*Source note:* The source sets both the speed and $\mathbf{v}(t)\cdot\mathbf{v}(t)$ equal to $k.$ The dot product of a vector with itself is the square of its magnitude, so it is written $k^2$ here.
===CHECKS===
d/dt (v(t) · v(t)) = 0
v(t) · v′(t) = 0
The velocity and acceleration are perpendicular or orthogonal
{{< /selfcheck >}}

### Find the tangent vector at a point for a given position vector

{{< fillin
  question="Find a tangent vector at the indicated value of $t\text{:}$ $\mathbf{r}(t)=t\mathbf{i}+\sin(2t)\mathbf{j}+\cos(3t)\mathbf{k};$ $t=\tfrac{\pi}{3}.$ Enter $\mathbf{r}'\left(\tfrac{\pi}{3}\right).$"
  answer="\langle1,-1,0\rangle"
  answerForm="decimal"
  answerDisplay="$\langle1,-1,0\rangle$"
  hint="Differentiate first; then substitute the value of $t$ and evaluate each trigonometric function."
>}}

{{< fillin
  question="Find a tangent vector at the indicated value of $t\text{:}$ $\mathbf{r}(t)=3e^t\mathbf{i}+2e^{-3t}\mathbf{j}+4e^{2t}\mathbf{k};$ $t=\ln(2).$ Enter $\mathbf{r}'(\ln2).$"
  answer="\langle6,-\frac{3}{4},32\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left\langle6,-\tfrac{3}{4},32\right\rangle$"
  hint="After you differentiate, rewrite each exponential at $t=\ln2$ as a power of $2.$"
>}}

{{< multiplechoice
  question="The position vector of a particle is $\mathbf{r}(t)=5\sec(2t)\mathbf{i}-4\tan(t)\mathbf{j}+7t^2\mathbf{k}.$ Find the velocity as $t$ approaches but is not equal to $\tfrac{\pi}{4}$ (if it exists)."
  answer="does not exist"
  hint="Differentiate each component, then ask how each one behaves when $t$ is close to $\tfrac{\pi}{4}.$"
>}}
$\left\langle0,-8,\tfrac{7\pi}{2}\right\rangle$
does not exist
{{< /multiplechoice >}}

{{< fillin
  question="Find an equation of the tangent line to the curve $\mathbf{r}(t)=\langle e^t,e^{-t},0\rangle$ at $t=0.$ Use the point of tangency as the point at $t=0$ and $\mathbf{r}'(0)$ as the direction vector. Enter the three equations, separated by commas."
  answer="x=t+1,y=-t+1,z=0"
  answerMode="unordered"
  answerDisplay="$x=t+1,$ $y=-t+1,$ $z=0$"
  hint="A line through a point has parametric equations built from that point’s coordinates and the components of the direction vector."
>}}

{{< fillin
  question="Locate the highest point on the curve $\mathbf{r}(t)=\langle6t,6t-t^2\rangle$ and give the value of the function at this point. Enter the value of $t$ at the highest point."
  answer="3"
  answerForm="decimal"
  answerDisplay="$t=3$"
  hint="The height of a point on the curve is its second component; the tangent vector is horizontal where that component is greatest."
>}}

{{< fillin
  question="Locate the highest point on the curve $\mathbf{r}(t)=\langle6t,6t-t^2\rangle$ and give the value of the function at this point. Enter $\mathbf{r}(t)$ at the highest point."
  answer="\langle18,9\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{r}(t)=\langle18,9\rangle$"
  hint="Evaluate both components at the same value of $t,$ the one that makes the second component greatest."
>}}

{{< fillin
  question="The position vector for a particle is $\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}+t^3\mathbf{k}.$ Find the speed of the particle at time $t=2$ sec. Enter the exact value."
  answer="\sqrt{161}"
  answerForm="simplified-radical"
  answerDisplay="$\sqrt{161}$"
  hint="Find the velocity vector at that time, then its magnitude."
>}}

{{< fillin
  question="A particle travels along the path of an ellipse with the equation $\mathbf{r}(t)=\cos t\,\mathbf{i}+2\sin t\,\mathbf{j}+0\mathbf{k}.$ Find the acceleration of the particle at $t=\tfrac{\pi}{4}.$ Enter exact components."
  answer="\langle-\frac{\sqrt{2}}{2},-\sqrt{2},0\rangle"
  answerForm="evaluated-trig exact"
  answerDisplay="$\left\langle-\tfrac{\sqrt2}{2},-\sqrt2,0\right\rangle$"
  hint="Differentiate the position twice before you substitute the value of $t.$"
>}}

{{< fillin
  question="Find the minimum speed of a particle traveling along the curve $\mathbf{r}(t)=\langle t+\cos t,t-\sin t\rangle,$ $t\in[0,2\pi).$ Enter the exact value."
  answer="\sqrt{3-2\sqrt{2}}"
  answerForm="evaluated-trig exact"
  answerDisplay="$\sqrt{3-2\sqrt2}$"
  hint="Write the speed as a function of $t$ and find where the expression under the root is least."
>}}

### Find the unit tangent vector at a point for a given position vector and explain its significance

{{< fillin
  question="Find the unit tangent vector for the parameterized curve $\mathbf{r}(t)=6\mathbf{i}+\cos(3t)\mathbf{j}+3\sin(4t)\mathbf{k},$ $0\le t<2\pi.$"
  answer="\langle0,-\frac{3\sin(3t)}{\sqrt{9\sin^{2}(3t)+144\cos^{2}(4t)}},\frac{12\cos(4t)}{\sqrt{9\sin^{2}(3t)+144\cos^{2}(4t)}}\rangle"
  answerDisplay="$\tfrac{1}{\sqrt{9\sin^2(3t)+144\cos^2(4t)}}\langle0,-3\sin(3t),12\cos(4t)\rangle$"
  hint="Find $\mathbf{r}'(t)$ and its magnitude; the magnitude depends on $t$ and does not simplify to a constant."
>}}

{{< fillin
  question="Find the unit tangent vector for the parameterized curve $\mathbf{r}(t)=3\cos(4t)\mathbf{i}+3\sin(4t)\mathbf{j}+5t\mathbf{k},$ $1\le t\le2.$"
  answer="\langle-\frac{12}{13}\sin(4t),\frac{12}{13}\cos(4t),\frac{5}{13}\rangle"
  answerDisplay="$\mathbf{T}(t)=\tfrac{-12}{13}\sin(4t)\mathbf{i}+\tfrac{12}{13}\cos(4t)\mathbf{j}+\tfrac{5}{13}\mathbf{k}$"
  hint="Use a Pythagorean identity when you compute the magnitude of $\mathbf{r}'(t).$"
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve in two branches. For x from 0 to 2 the branch falls steeply beside the y-axis and flattens toward the x-axis, ending at (2, 0.5). For x from −2 to 0 the branch starts at (−2, −0.5) and falls more and more steeply beside the y-axis.","xMin":-2.2,"xMax":2.2,"yMin":-6.4,"yMax":6.4,"xUnit":72,"yUnit":32,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"xBareTicks":[-1.5,-0.5,0.5,1.5],"yBareTicks":[-5,-3,-1,1,3,5],"curves":[{"kind":"reciprocal","a":1,"from":-2,"to":-0.1666667,"arrows":false},{"kind":"reciprocal","a":1,"from":0.1666667,"to":2,"arrows":false}]}
{{< /apfigure >}}

{{< fillin
  question="Find the unit tangent vector $\mathbf{T}(t)$ for the vector-valued function $\mathbf{r}(t)=\left\langle t,\tfrac{1}{t}\right\rangle.$ The graph is shown above."
  answer="\langle\frac{t^{2}}{\sqrt{t^{4}+1}},-\frac{1}{\sqrt{t^{4}+1}}\rangle"
  answerDisplay="$\mathbf{T}(t)=\left\langle\tfrac{t^2}{\sqrt{t^4+1}},\tfrac{-1}{\sqrt{t^4+1}}\right\rangle$"
  hint="Put the terms under the root over a common denominator before you divide by the magnitude."
>}}

{{< fillin
  question="Find the unit tangent vector $\mathbf{T}(t)$ for the vector-valued function $\mathbf{r}(t)=\langle t+1,2t+1,2t+2\rangle.$ Enter exact components."
  answer="\langle\frac{1}{3},\frac{2}{3},\frac{2}{3}\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\mathbf{T}(t)=\tfrac{1}{3}\langle1,2,2\rangle$"
  hint="Differentiate, then divide each component by the magnitude of the derivative."
>}}

### Calculate the definite integral of a vector-valued function

{{< fillin
  question="Evaluate the integral $\int_0^1\mathbf{r}(t)\,dt,$ where $\mathbf{r}(t)=\left\langle\sqrt[3]{t},\tfrac{1}{t+1},e^{-t}\right\rangle.$ Enter exact components."
  answer="\langle\frac{3}{4},\ln2,1-\frac{1}{e}\rangle"
  answerForm="exact"
  answerDisplay="$\tfrac{3}{4}\mathbf{i}+\ln(2)\mathbf{j}+\left(1-\tfrac{1}{e}\right)\mathbf{k}$"
  hint="Integrate each component from $0$ to $1;$ write the cube root as a power of $t.$"
>}}

{{< fillin
  question="Evaluate $\int_0^3\lVert t\mathbf{i}+t^2\mathbf{j}\rVert\,dt.$ Enter the exact value."
  answer="\frac{1}{3}(10^{3/2}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{3}(10^{3/2}-1)$"
  hint="Find the magnitude first, take $t$ out of the root, and substitute."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 3.2: Calculus of Vector-Valued Functions](https://openstax.org/books/calculus-volume-3/pages/3-2-calculus-of-vector-valued-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color. The vertical stroke the source draws along the $y$-axis in the graph of $\mathbf{r}(t)=\left\langle t,\tfrac{1}{t}\right\rangle$ is not part of the curve and is left out. Cross-references to numbered equations, theorems, figures, and examples are reworded to name what they point to. The sentence that compares the definition of the derivative with the one for real-valued functions is corrected, with a note in place. Each checkpoint is an interactive component, and the checkpoint with two derivatives is asked as two questions. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The computer-drawn box plots beside the exercises are omitted, with the sentences that point to them, as no question reads one; the note that the graph in the circular-motion exercise has radius 3 is added. The third component of the answer to the exercise on the derivative of $\mathbf{r}(t)\times\mathbf{u}(t)$ is corrected, with a note in place, and so is the constant in the second line of the proof that a constant speed makes the velocity and acceleration perpendicular. The exercise on the asymptotic velocity is asked as multiple choice, without its graph, and the circular-motion exercise asks for the velocity and leaves the orthogonality unasked. The velocity and the speed, and the highest point and its value of $t,$ are asked as separate questions. The tangent-vector exercises ask for the derivative at the given value of $t,$ and the tangent-line exercise names the point and direction vector to use. The lines on how to enter a vector and $\omega,$ and instructions on the form of an answer, are added. Three integrands and one sum of vectors under an integral sign are set in parentheses or brackets, the arrow of the position vector in the graph of circular motion runs from the origin to the particle and both arrows there are labeled, and the chapter on derivatives is named by its title on this site.</small>
