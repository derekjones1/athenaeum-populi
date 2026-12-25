---
title: Derivatives of Trigonometric Functions
description: >-
  The derivatives of the sine and cosine functions and of the other four
  trigonometric functions, with applications to velocity, acceleration, and
  tangent lines, and the repeating pattern of higher-order derivatives of
  sine and cosine — adapted from OpenStax Calculus Volume 1, Section 3.5.
source_section: "3.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the derivatives of the sine and cosine function.
- Find the derivatives of the standard trigonometric functions.
- Calculate the higher-order derivatives of the sine and cosine.
{{< /callout >}}

One of the most important types of motion in physics is simple harmonic motion, which is associated with such systems as an object with mass oscillating on a spring. Simple harmonic motion can be described by using either sine or cosine functions. In this section we expand our knowledge of derivative formulas to include derivatives of these and other trigonometric functions. We begin with the derivatives of the sine and cosine functions and then use them to obtain formulas for the derivatives of the remaining four trigonometric functions. Being able to calculate the derivatives of the sine and cosine functions will enable us to find the velocity and acceleration of simple harmonic motion.

## Derivatives of the Sine and Cosine Functions

We begin our exploration of the derivative for the sine function by using the formula to make a reasonable guess at its derivative. Recall that for a function $f(x),$

$$f'(x)=\lim\limits_{h\to0}\tfrac{f(x+h)-f(x)}{h}.$$

Consequently, for values of $h$ very close to $0,$ $f'(x)\approx\tfrac{f(x+h)-f(x)}{h}.$ We see that by using $h=0.01,$

$$\tfrac{d}{dx}(\sin x)\approx\tfrac{\sin(x+0.01)-\sin x}{0.01}$$

By setting $D(x)=\tfrac{\sin(x+0.01)-\sin x}{0.01}$ and using a graphing utility, we can get a graph of an approximation to the derivative of $\sin x$ (see the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of D(x) = (sin(x + 0.01) − sin x)/0.01 for x from −2π to 2π. The curve looks like a cosine curve: it starts at height 1 at x = −2π, falls to −1 near x = −π, rises to 1 near x = 0, falls to −1 near x = π, and rises to 1 again at x = 2π, crossing the x-axis near ±π/2 and ±3π/2.","xMin":-7,"xMax":7.2,"yMin":-1.2,"yMax":1.35,"xUnit":26,"yUnit":90,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":1,"yTickStep":0.5,"yMarks":[{"at":-0.75},{"at":-0.25},{"at":0.25},{"at":0.75}],"curves":[{"kind":"cosine","a":0.999995833,"h":-0.005,"from":-6.283185307179586,"to":6.283185307179586,"arrows":false}],"texts":[{"at":[3.9,-1.55],"text":"D(x) = (sin(x + 0.01) − sin x)/0.01","italic":true,"anchor":"middle"}],"yTickSides":[{"at":0.5,"side":"se"},{"at":1,"side":"ne"}]}
{{< /apfigure >}}

*The graph of the function $D(x)$ looks a lot like a cosine curve.*

Upon inspection, the graph of $D(x)$ appears to be very close to the graph of the cosine function. Indeed, we will show that

$$\tfrac{d}{dx}(\sin x)=\cos x.$$

If we were to follow the same steps to approximate the derivative of the cosine function, we would find that

$$\tfrac{d}{dx}(\cos x)=-\sin x.$$

{{< callout type="info" >}}
**The Derivatives of $\sin x$ and $\cos x$.** The derivative of the sine function is the cosine and the derivative of the cosine function is the negative sine.

$$\tfrac{d}{dx}(\sin x)=\cos x$$

$$\tfrac{d}{dx}(\cos x)=-\sin x$$
{{< /callout >}}

**Proof**

Because the proofs for $\tfrac{d}{dx}(\sin x)=\cos x$ and $\tfrac{d}{dx}(\cos x)=-\sin x$ use similar techniques, we provide only the proof for $\tfrac{d}{dx}(\sin x)=\cos x.$ Before beginning, recall two important trigonometric limits we learned in [The Limit Laws](/math/calculus-volume-1/02-limits/03-the-limit-laws/):

$$\lim\limits_{h\to0}\tfrac{\sin h}{h}=1\quad\text{and}\quad\lim\limits_{h\to0}\tfrac{\cos h-1}{h}=0.$$

The graphs of $y=\tfrac{(\sin h)}{h}$ and $y=\tfrac{(\cos h-1)}{h}$ are shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of y = (sin h)/h for h from −3π to 3π, about −9.4 to 9.4. The curve is symmetric about the y-axis: it rises to an open circle at (0, 1), crosses the h-axis near ±3.14, dips to about −0.22 near h = ±4.5, crosses again near ±6.28, and rises to small humps of about 0.13 near h = ±7.7 before returning to the h-axis at the ends.","caption":"(a)","xMin":-10.5,"xMax":10.5,"yMin":-0.5,"yMax":1.18,"xUnit":13,"yUnit":140,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":0.2,"xLabel":"h","xMarks":[{"at":-7.5},{"at":-2.5},{"at":2.5},{"at":7.5}],"polylines":[{"through":[[-9.4248,0.0],[-9.3462,0.00839],[-9.2677,0.01688],[-9.1892,0.0254],[-9.1106,0.03392],[-9.0321,0.04237],[-8.9535,0.05071],[-8.875,0.05887],[-8.7965,0.06682],[-8.7179,0.0745],[-8.6394,0.08185],[-8.5608,0.08882],[-8.4823,0.09538],[-8.4038,0.10146],[-8.3252,0.10702],[-8.2467,0.11203],[-8.1681,0.11643],[-8.0896,0.1202],[-8.0111,0.12329],[-7.9325,0.12567],[-7.854,0.12732],[-7.7754,0.12821],[-7.6969,0.12832],[-7.6184,0.12764],[-7.5398,0.12614],[-7.4613,0.12382],[-7.3827,0.12069],[-7.3042,0.11673],[-7.2257,0.11196],[-7.1471,0.10639],[-7.0686,0.10004],[-6.99,0.09291],[-6.9115,0.08504],[-6.833,0.07647],[-6.7544,0.06721],[-6.6759,0.05732],[-6.5973,0.04684],[-6.5188,0.03581],[-6.4403,0.02429],[-6.3617,0.01233],[-6.2832,-0.0],[-6.2046,-0.01265],[-6.1261,-0.02554],[-6.0476,-0.0386],[-5.969,-0.05177],[-5.8905,-0.06497],[-5.8119,-0.07811],[-5.7334,-0.09113],[-5.6549,-0.10394],[-5.5763,-0.11647],[-5.4978,-0.12862],[-5.4192,-0.14032],[-5.3407,-0.15148],[-5.2622,-0.16203],[-5.1836,-0.17189],[-5.1051,-0.18097],[-5.0265,-0.18921],[-4.948,-0.19652],[-4.8695,-0.20283],[-4.7909,-0.20808],[-4.7124,-0.21221],[-4.6338,-0.21514],[-4.5553,-0.21682],[-4.4768,-0.2172],[-4.3982,-0.21624],[-4.3197,-0.21388],[-4.2412,-0.21009],[-4.1626,-0.20483],[-4.0841,-0.19809],[-4.0055,-0.18984],[-3.927,-0.18006],[-3.8485,-0.16876],[-3.7699,-0.15591],[-3.6914,-0.14155],[-3.6128,-0.12566],[-3.5343,-0.10828],[-3.4558,-0.08942],[-3.3772,-0.06912],[-3.2987,-0.04742],[-3.2201,-0.02437],[-3.1416,-0.0],[-3.0631,0.02561],[-2.9845,0.05242],[-2.906,0.08033],[-2.8274,0.10929],[-2.7489,0.13921],[-2.6704,0.17001],[-2.5918,0.2016],[-2.5133,0.23387],[-2.4347,0.26674],[-2.3562,0.30011],[-2.2777,0.33385],[-2.1991,0.36788],[-2.1206,0.40208],[-2.042,0.43633],[-1.9635,0.47053],[-1.885,0.50455],[-1.8064,0.53829],[-1.7279,0.57162],[-1.6493,0.60444],[-1.5708,0.63662],[-1.4923,0.66806],[-1.4137,0.69865],[-1.3352,0.72827],[-1.2566,0.75683],[-1.1781,0.78421],[-1.0996,0.81033],[-1.021,0.83509],[-0.9425,0.85839],[-0.8639,0.88016],[-0.7854,0.90032],[-0.7069,0.91878],[-0.6283,0.93549],[-0.5498,0.95038],[-0.4712,0.9634],[-0.3927,0.9745],[-0.3142,0.98363],[-0.2356,0.99077],[-0.1571,0.99589],[-0.0785,0.99897],[0.0,1.0],[0.0785,0.99897],[0.1571,0.99589],[0.2356,0.99077],[0.3142,0.98363],[0.3927,0.9745],[0.4712,0.9634],[0.5498,0.95038],[0.6283,0.93549],[0.7069,0.91878],[0.7854,0.90032],[0.8639,0.88016],[0.9425,0.85839],[1.021,0.83509],[1.0996,0.81033],[1.1781,0.78421],[1.2566,0.75683],[1.3352,0.72827],[1.4137,0.69865],[1.4923,0.66806],[1.5708,0.63662],[1.6493,0.60444],[1.7279,0.57162],[1.8064,0.53829],[1.885,0.50455],[1.9635,0.47053],[2.042,0.43633],[2.1206,0.40208],[2.1991,0.36788],[2.2777,0.33385],[2.3562,0.30011],[2.4347,0.26674],[2.5133,0.23387],[2.5918,0.2016],[2.6704,0.17001],[2.7489,0.13921],[2.8274,0.10929],[2.906,0.08033],[2.9845,0.05242],[3.0631,0.02561],[3.1416,0.0],[3.2201,-0.02437],[3.2987,-0.04742],[3.3772,-0.06912],[3.4558,-0.08942],[3.5343,-0.10828],[3.6128,-0.12566],[3.6914,-0.14155],[3.7699,-0.15591],[3.8485,-0.16876],[3.927,-0.18006],[4.0055,-0.18984],[4.0841,-0.19809],[4.1626,-0.20483],[4.2412,-0.21009],[4.3197,-0.21388],[4.3982,-0.21624],[4.4768,-0.2172],[4.5553,-0.21682],[4.6338,-0.21514],[4.7124,-0.21221],[4.7909,-0.20808],[4.8695,-0.20283],[4.948,-0.19652],[5.0265,-0.18921],[5.1051,-0.18097],[5.1836,-0.17189],[5.2622,-0.16203],[5.3407,-0.15148],[5.4192,-0.14032],[5.4978,-0.12862],[5.5763,-0.11647],[5.6549,-0.10394],[5.7334,-0.09113],[5.8119,-0.07811],[5.8905,-0.06497],[5.969,-0.05177],[6.0476,-0.0386],[6.1261,-0.02554],[6.2046,-0.01265],[6.2832,-0.0],[6.3617,0.01233],[6.4403,0.02429],[6.5188,0.03581],[6.5973,0.04684],[6.6759,0.05732],[6.7544,0.06721],[6.833,0.07647],[6.9115,0.08504],[6.99,0.09291],[7.0686,0.10004],[7.1471,0.10639],[7.2257,0.11196],[7.3042,0.11673],[7.3827,0.12069],[7.4613,0.12382],[7.5398,0.12614],[7.6184,0.12764],[7.6969,0.12832],[7.7754,0.12821],[7.854,0.12732],[7.9325,0.12567],[8.0111,0.12329],[8.0896,0.1202],[8.1681,0.11643],[8.2467,0.11203],[8.3252,0.10702],[8.4038,0.10146],[8.4823,0.09538],[8.5608,0.08882],[8.6394,0.08185],[8.7179,0.0745],[8.7965,0.06682],[8.875,0.05887],[8.9535,0.05071],[9.0321,0.04237],[9.1106,0.03392],[9.1892,0.0254],[9.2677,0.01688],[9.3462,0.00839],[9.4248,0.0]]}],"points":[{"at":[0,1],"open":true}],"texts":[{"at":[6.2,0.5],"text":"y = (sin h)/h","italic":true,"anchor":"middle"},{"at":[-2.0,0.77],"text":"0.8","anchor":"end"},{"at":[-2.0,0.57],"text":"0.6","anchor":"end"}],"yTickSides":[{"at":1,"side":"ne"}],"yBareTicks":[0.6,0.8]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graph of y = (cos h − 1)/h for h from −4π to 4π, about −12.6 to 12.6. The curve is symmetric about the origin: from the left end it rises to a hump of about 0.21 near h = −9.2, touches the h-axis at about −6.28, rises to a peak of about 0.72 near h = −2.3, and falls to an open circle at the origin; to the right it falls to a low of about −0.72 near h = 2.3, rises to touch the h-axis at about 6.28, dips to about −0.21 near h = 9.2, and returns to the h-axis at the right end.","caption":"(b)","xMin":-13.5,"xMax":13.5,"yMin":-0.9,"yMax":0.9,"xUnit":10,"yUnit":120,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":0.2,"xLabel":"h","xMarks":[{"at":-12.5},{"at":-7.5},{"at":-2.5},{"at":2.5},{"at":7.5},{"at":12.5}],"polylines":[{"through":[[-12.5664,-0.0],[-12.5035,0.00016],[-12.4407,0.00063],[-12.3779,0.00143],[-12.315,0.00255],[-12.2522,0.00399],[-12.1894,0.00576],[-12.1265,0.00785],[-12.0637,0.01025],[-12.0009,0.01297],[-11.9381,0.016],[-11.8752,0.01932],[-11.8124,0.02294],[-11.7496,0.02685],[-11.6867,0.03102],[-11.6239,0.03546],[-11.5611,0.04015],[-11.4982,0.04507],[-11.4354,0.05021],[-11.3726,0.05556],[-11.3097,0.0611],[-11.2469,0.0668],[-11.1841,0.07266],[-11.1212,0.07865],[-11.0584,0.08475],[-10.9956,0.09095],[-10.9327,0.09721],[-10.8699,0.10353],[-10.8071,0.10987],[-10.7442,0.11622],[-10.6814,0.12255],[-10.6186,0.12884],[-10.5558,0.13507],[-10.4929,0.14121],[-10.4301,0.14725],[-10.3673,0.15315],[-10.3044,0.1589],[-10.2416,0.16448],[-10.1788,0.16986],[-10.1159,0.17502],[-10.0531,0.17995],[-9.9903,0.18461],[-9.9274,0.189],[-9.8646,0.1931],[-9.8018,0.19688],[-9.7389,0.20034],[-9.6761,0.20345],[-9.6133,0.2062],[-9.5504,0.20859],[-9.4876,0.21059],[-9.4248,0.21221],[-9.3619,0.21342],[-9.2991,0.21423],[-9.2363,0.21462],[-9.1735,0.2146],[-9.1106,0.21415],[-9.0478,0.21329],[-8.985,0.212],[-8.9221,0.2103],[-8.8593,0.20818],[-8.7965,0.20565],[-8.7336,0.20272],[-8.6708,0.1994],[-8.608,0.1957],[-8.5451,0.19162],[-8.4823,0.18719],[-8.4195,0.18241],[-8.3566,0.17731],[-8.2938,0.17191],[-8.231,0.16622],[-8.1681,0.16026],[-8.1053,0.15406],[-8.0425,0.14764],[-7.9796,0.14103],[-7.9168,0.13424],[-7.854,0.12732],[-7.7911,0.12029],[-7.7283,0.11318],[-7.6655,0.10601],[-7.6027,0.09882],[-7.5398,0.09164],[-7.477,0.08451],[-7.4142,0.07745],[-7.3513,0.0705],[-7.2885,0.06369],[-7.2257,0.05705],[-7.1628,0.05062],[-7.1,0.04443],[-7.0372,0.03851],[-6.9743,0.0329],[-6.9115,0.02763],[-6.8487,0.02273],[-6.7858,0.01823],[-6.723,0.01416],[-6.6602,0.01054],[-6.5973,0.00742],[-6.5345,0.00481],[-6.4717,0.00274],[-6.4088,0.00123],[-6.346,0.00031],[-6.2832,-0.0],[-6.2204,0.00032],[-6.1575,0.00128],[-6.0947,0.00291],[-6.0319,0.00521],[-5.969,0.0082],[-5.9062,0.01189],[-5.8434,0.01629],[-5.7805,0.0214],[-5.7177,0.02723],[-5.6549,0.03377],[-5.592,0.04104],[-5.5292,0.04902],[-5.4664,0.05771],[-5.4035,0.0671],[-5.3407,0.07718],[-5.2779,0.08795],[-5.215,0.09938],[-5.1522,0.11145],[-5.0894,0.12416],[-5.0265,0.13747],[-4.9637,0.15136],[-4.9009,0.16581],[-4.8381,0.18079],[-4.7752,0.19627],[-4.7124,0.21221],[-4.6496,0.22858],[-4.5867,0.24535],[-4.5239,0.26247],[-4.4611,0.27991],[-4.3982,0.29762],[-4.3354,0.31557],[-4.2726,0.33371],[-4.2097,0.35198],[-4.1469,0.37036],[-4.0841,0.38878],[-4.0212,0.40719],[-3.9584,0.42556],[-3.8956,0.44383],[-3.8327,0.46194],[-3.7699,0.47986],[-3.7071,0.49752],[-3.6442,0.51487],[-3.5814,0.53186],[-3.5186,0.54845],[-3.4558,0.56458],[-3.3929,0.5802],[-3.3301,0.59527],[-3.2673,0.60972],[-3.2044,0.62352],[-3.1416,0.63662],[-3.0788,0.64897],[-3.0159,0.66053],[-2.9531,0.67126],[-2.8903,0.68111],[-2.8274,0.69005],[-2.7646,0.69803],[-2.7018,0.70503],[-2.6389,0.71101],[-2.5761,0.71594],[-2.5133,0.71978],[-2.4504,0.72253],[-2.3876,0.72414],[-2.3248,0.72461],[-2.2619,0.7239],[-2.1991,0.72201],[-2.1363,0.71892],[-2.0735,0.71463],[-2.0106,0.70912],[-1.9478,0.7024],[-1.885,0.69446],[-1.8221,0.68529],[-1.7593,0.67492],[-1.6965,0.66334],[-1.6336,0.65057],[-1.5708,0.63662],[-1.508,0.62151],[-1.4451,0.60525],[-1.3823,0.58787],[-1.3195,0.5694],[-1.2566,0.54987],[-1.1938,0.5293],[-1.131,0.50772],[-1.0681,0.48519],[-1.0053,0.46172],[-0.9425,0.43737],[-0.8796,0.41218],[-0.8168,0.3862],[-0.754,0.35947],[-0.6912,0.33204],[-0.6283,0.30396],[-0.5655,0.27529],[-0.5027,0.24608],[-0.4398,0.21639],[-0.377,0.18627],[-0.3142,0.15579],[-0.2513,0.125],[-0.1885,0.09397],[-0.1257,0.06275],[-0.0628,0.03141],[0.0,0.0]]},{"through":[[0.0,0.0],[0.0628,-0.03141],[0.1257,-0.06275],[0.1885,-0.09397],[0.2513,-0.125],[0.3142,-0.15579],[0.377,-0.18627],[0.4398,-0.21639],[0.5027,-0.24608],[0.5655,-0.27529],[0.6283,-0.30396],[0.6912,-0.33204],[0.754,-0.35947],[0.8168,-0.3862],[0.8796,-0.41218],[0.9425,-0.43737],[1.0053,-0.46172],[1.0681,-0.48519],[1.131,-0.50772],[1.1938,-0.5293],[1.2566,-0.54987],[1.3195,-0.5694],[1.3823,-0.58787],[1.4451,-0.60525],[1.508,-0.62151],[1.5708,-0.63662],[1.6336,-0.65057],[1.6965,-0.66334],[1.7593,-0.67492],[1.8221,-0.68529],[1.885,-0.69446],[1.9478,-0.7024],[2.0106,-0.70912],[2.0735,-0.71463],[2.1363,-0.71892],[2.1991,-0.72201],[2.2619,-0.7239],[2.3248,-0.72461],[2.3876,-0.72414],[2.4504,-0.72253],[2.5133,-0.71978],[2.5761,-0.71594],[2.6389,-0.71101],[2.7018,-0.70503],[2.7646,-0.69803],[2.8274,-0.69005],[2.8903,-0.68111],[2.9531,-0.67126],[3.0159,-0.66053],[3.0788,-0.64897],[3.1416,-0.63662],[3.2044,-0.62352],[3.2673,-0.60972],[3.3301,-0.59527],[3.3929,-0.5802],[3.4558,-0.56458],[3.5186,-0.54845],[3.5814,-0.53186],[3.6442,-0.51487],[3.7071,-0.49752],[3.7699,-0.47986],[3.8327,-0.46194],[3.8956,-0.44383],[3.9584,-0.42556],[4.0212,-0.40719],[4.0841,-0.38878],[4.1469,-0.37036],[4.2097,-0.35198],[4.2726,-0.33371],[4.3354,-0.31557],[4.3982,-0.29762],[4.4611,-0.27991],[4.5239,-0.26247],[4.5867,-0.24535],[4.6496,-0.22858],[4.7124,-0.21221],[4.7752,-0.19627],[4.8381,-0.18079],[4.9009,-0.16581],[4.9637,-0.15136],[5.0265,-0.13747],[5.0894,-0.12416],[5.1522,-0.11145],[5.215,-0.09938],[5.2779,-0.08795],[5.3407,-0.07718],[5.4035,-0.0671],[5.4664,-0.05771],[5.5292,-0.04902],[5.592,-0.04104],[5.6549,-0.03377],[5.7177,-0.02723],[5.7805,-0.0214],[5.8434,-0.01629],[5.9062,-0.01189],[5.969,-0.0082],[6.0319,-0.00521],[6.0947,-0.00291],[6.1575,-0.00128],[6.2204,-0.00032],[6.2832,0.0],[6.346,-0.00031],[6.4088,-0.00123],[6.4717,-0.00274],[6.5345,-0.00481],[6.5973,-0.00742],[6.6602,-0.01054],[6.723,-0.01416],[6.7858,-0.01823],[6.8487,-0.02273],[6.9115,-0.02763],[6.9743,-0.0329],[7.0372,-0.03851],[7.1,-0.04443],[7.1628,-0.05062],[7.2257,-0.05705],[7.2885,-0.06369],[7.3513,-0.0705],[7.4142,-0.07745],[7.477,-0.08451],[7.5398,-0.09164],[7.6027,-0.09882],[7.6655,-0.10601],[7.7283,-0.11318],[7.7911,-0.12029],[7.854,-0.12732],[7.9168,-0.13424],[7.9796,-0.14103],[8.0425,-0.14764],[8.1053,-0.15406],[8.1681,-0.16026],[8.231,-0.16622],[8.2938,-0.17191],[8.3566,-0.17731],[8.4195,-0.18241],[8.4823,-0.18719],[8.5451,-0.19162],[8.608,-0.1957],[8.6708,-0.1994],[8.7336,-0.20272],[8.7965,-0.20565],[8.8593,-0.20818],[8.9221,-0.2103],[8.985,-0.212],[9.0478,-0.21329],[9.1106,-0.21415],[9.1735,-0.2146],[9.2363,-0.21462],[9.2991,-0.21423],[9.3619,-0.21342],[9.4248,-0.21221],[9.4876,-0.21059],[9.5504,-0.20859],[9.6133,-0.2062],[9.6761,-0.20345],[9.7389,-0.20034],[9.8018,-0.19688],[9.8646,-0.1931],[9.9274,-0.189],[9.9903,-0.18461],[10.0531,-0.17995],[10.1159,-0.17502],[10.1788,-0.16986],[10.2416,-0.16448],[10.3044,-0.1589],[10.3673,-0.15315],[10.4301,-0.14725],[10.4929,-0.14121],[10.5558,-0.13507],[10.6186,-0.12884],[10.6814,-0.12255],[10.7442,-0.11622],[10.8071,-0.10987],[10.8699,-0.10353],[10.9327,-0.09721],[10.9956,-0.09095],[11.0584,-0.08475],[11.1212,-0.07865],[11.1841,-0.07266],[11.2469,-0.0668],[11.3097,-0.0611],[11.3726,-0.05556],[11.4354,-0.05021],[11.4982,-0.04507],[11.5611,-0.04015],[11.6239,-0.03546],[11.6867,-0.03102],[11.7496,-0.02685],[11.8124,-0.02294],[11.8752,-0.01932],[11.9381,-0.016],[12.0009,-0.01297],[12.0637,-0.01025],[12.1265,-0.00785],[12.1894,-0.00576],[12.2522,-0.00399],[12.315,-0.00255],[12.3779,-0.00143],[12.4407,-0.00063],[12.5035,-0.00016],[12.5664,0.0]]}],"points":[{"at":[0,0],"open":true}],"texts":[{"at":[9,0.45],"text":"y = (cos h − 1)/h","italic":true,"anchor":"middle"}],"yTickSides":[{"at":0.2,"side":"ne"},{"at":0.4,"side":"ne"},{"at":0.6,"side":"ne"}]}
{{< /apfigure >}}

*These graphs show two important limits needed to establish the derivative formulas for the sine and cosine functions.*

We also recall the following trigonometric identity for the sine of the sum of two angles:

$$\sin(x+h)=\sin x\cos h+\cos x\sin h.$$

Now that we have gathered all the necessary equations and identities, we proceed with the proof.

$$\begin{array}{rcll}\tfrac{d}{dx}\sin x&=&\lim\limits_{h\to0}\tfrac{\sin(x+h)-\sin x}{h}&\quad\kern-5pt\begin{array}{l}\text{Apply the definition}\\[2pt] \text{of the derivative.}\\[7pt]\end{array}\\[8pt] &=&\lim\limits_{h\to0}\tfrac{\sin x\cos h+\cos x\sin h-\sin x}{h}&\quad\kern-5pt\begin{array}{l}\text{Use trig identity}\\[2pt] \text{for the sine of the}\\[2pt] \text{sum of two angles.}\\[7pt]\end{array}\\[8pt] &=&\lim\limits_{h\to0}\left(\tfrac{\sin x\cos h-\sin x}{h}+\tfrac{\cos x\sin h}{h}\right)&\quad\text{Regroup.}\\[8pt] &=&\lim\limits_{h\to0}\left(\sin x\left(\tfrac{\cos h-1}{h}\right)+\cos x\left(\tfrac{\sin h}{h}\right)\right)&\quad\kern-5pt\begin{array}{l}\text{Factor out }\sin x\\[2pt] \text{and }\cos x.\\[7pt]\end{array}\\[8pt] &=&\sin x\cdot0+\cos x\cdot1&\quad\text{Apply trig limit formulas.}\\[10pt] &=&\cos x&\quad\text{Simplify.}\end{array}$$

□

The graph below shows the relationship between the graph of $f(x)=\sin x$ and its derivative $f'(x)=\cos x.$ Notice that at the points where $f(x)=\sin x$ has a horizontal tangent, its derivative $f'(x)=\cos x$ takes on the value zero. We also see that where $f(x)=\sin x$ is increasing, $f'(x)=\cos x>0$ and where $f(x)=\sin x$ is decreasing, $f'(x)=\cos x<0.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graphs of f(x) = sin x, drawn solid, and f′(x) = cos x, drawn dashed, for x from 0 to 2π. Dots mark the maximum (π/2, 1) and the minimum (3π/2, −1) of sin x, the points (π/2, 0) and (3π/2, 0) where cos x is zero, and the point (2π, 1) at the end of the cosine curve.","xMin":-0.3,"xMax":6.9,"yMin":-1.15,"yMax":1.15,"xUnit":44,"yUnit":110,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":1,"yTickStep":0.5,"xMarks":[{"at":0.7853981633974483},{"at":1.5707963267948966},{"at":2.356194490192345},{"at":3.9269908169872414},{"at":4.71238898038469},{"at":5.497787143782138}],"yMarks":[{"at":-0.75},{"at":-0.25},{"at":0.25},{"at":0.75}],"curves":[{"kind":"sine","from":0,"to":6.283185307179586,"arrows":false},{"kind":"cosine","from":0,"to":6.283185307179586,"arrows":false,"dashed":true}],"points":[{"at":[1.5707963267948966,1]},{"at":[1.5707963267948966,0]},{"at":[4.71238898038469,0]},{"at":[4.71238898038469,-1]},{"at":[6.283185307179586,1]}],"texts":[{"at":[3.9,0.8],"text":"f′(x) = cos x","italic":true,"anchor":"middle"},{"at":[5.9,-0.6],"text":"f(x) = sin x","italic":true,"anchor":"start"}],"xTickSides":[{"at":1,"side":"ne"}]}
{{< /apfigure >}}

*Where $f(x)$ has a maximum or a minimum, $f'(x)=0;$ that is, $f'(x)=0$ where $f(x)$ has a horizontal tangent. These points are noted with dots on the graphs.*

### Example: Differentiating a Function Containing $\sin x$

Find the derivative of $f(x)=5x^3\sin x.$

**Solution**

Using the product rule, we have

$$\begin{array}{rcl}f'(x)&=&\tfrac{d}{dx}(5x^3)\cdot\sin x+\tfrac{d}{dx}(\sin x)\cdot5x^3\\[4pt] &=&15x^2\cdot\sin x+\cos x\cdot5x^3.\end{array}$$

After simplifying, we obtain

$$f'(x)=15x^2\sin x+5x^3\cos x.$$

{{< fillin
  question="Find the derivative of $f(x)=\sin x\cos x.$"
  answer="\cos^2x-\sin^2x"
  answerDisplay="$f'(x)=\cos^2x-\sin^2x$"
  hint="Don’t forget to use the product rule."
>}}

### Example: Finding the Derivative of a Function Containing $\cos x$

Find the derivative of $g(x)=\tfrac{\cos x}{4x^2}.$

**Solution**

By applying the quotient rule, we have

$$g'(x)=\tfrac{(-\sin x)4x^2-8x(\cos x)}{(4x^2)^2}.$$

Simplifying, we obtain

$$\begin{array}{rcl}g'(x)&=&\tfrac{-4x^2\sin x-8x\cos x}{16x^4}\\[8pt] &=&\tfrac{-x\sin x-2\cos x}{4x^3}.\end{array}$$

{{< fillin
  question="Find the derivative of $f(x)=\tfrac{x}{\cos x}.$"
  answer="\frac{\cos x+x\sin x}{\cos^2x}"
  answerDisplay="$\tfrac{\cos x+x\sin x}{\cos^2x}$"
  hint="Use the quotient rule."
>}}

### Example: An Application to Velocity

A particle moves along a coordinate axis in such a way that its position at time $t$ is given by $s(t)=2\sin t-t$ for $0\le t\le2\pi.$ At what times is the particle at rest?

**Solution**

To determine when the particle is at rest, set $s'(t)=v(t)=0.$ Begin by finding $s'(t).$ We obtain

$$s'(t)=2\cos t-1,$$

so we must solve

$$2\cos t-1=0\text{ for }0\le t\le2\pi.$$

The solutions to this equation are $t=\tfrac{\pi}{3}$ and $t=\tfrac{5\pi}{3}.$ Thus the particle is at rest at times $t=\tfrac{\pi}{3}$ and $t=\tfrac{5\pi}{3}.$

{{< fillin
  question="A particle moves along a coordinate axis. Its position at time $t$ is given by $s(t)=\sqrt{3}t+2\cos t$ for $0\le t\le2\pi.$ At what times is the particle at rest? Enter the times, separated by commas."
  answer="\frac{\pi}{3},\frac{2\pi}{3}"
  answerForm="radians single-term"
  answerMode="unordered"
  answerDisplay="$t=\tfrac{\pi}{3},$ $t=\tfrac{2\pi}{3}$"
  hint="Find $s'(t),$ set it equal to zero, and solve for $t$ with $0\le t\le2\pi,$ as in the example above."
>}}

## Derivatives of Other Trigonometric Functions

Since the remaining four trigonometric functions may be expressed as quotients involving sine, cosine, or both, we can use the quotient rule to find formulas for their derivatives.

### Example: The Derivative of the Tangent Function

Find the derivative of $f(x)=\tan x.$

**Solution**

Start by expressing $\tan x$ as the quotient of $\sin x$ and $\cos x{:}$

$$f(x)=\tan x=\tfrac{\sin x}{\cos x}.$$

Now apply the quotient rule to obtain

$$f'(x)=\tfrac{\cos x\cos x-(-\sin x)\sin x}{(\cos x)^2}.$$

Simplifying, we obtain

$$f'(x)=\tfrac{\cos^2x+\sin^2x}{\cos^2x}.$$

Recognizing that $\cos^2x+\sin^2x=1,$ by the Pythagorean theorem, we now have

$$f'(x)=\tfrac{1}{\cos^2x}.$$

Finally, use the identity $\sec x=\tfrac{1}{\cos x}$ to obtain

$$f'(x)=\sec^2x.$$

{{< fillin
  question="Find the derivative of $f(x)=\cot x.$"
  answer="-\csc^2x"
  answerDisplay="$f'(x)=-\csc^2x$"
  hint="Rewrite $\cot x$ as $\tfrac{\cos x}{\sin x}$ and use the quotient rule."
>}}

The derivatives of the remaining trigonometric functions may be obtained by using similar techniques. We provide these formulas in the following theorem.

{{< callout type="info" >}}
**Derivatives of $\tan x,$ $\cot x,$ $\sec x,$ and $\csc x$.** The derivatives of the remaining trigonometric functions are as follows:

$$\tfrac{d}{dx}(\tan x)=\sec^2x$$

$$\tfrac{d}{dx}(\cot x)=-\csc^2x$$

$$\tfrac{d}{dx}(\sec x)=\sec x\tan x$$

$$\tfrac{d}{dx}(\csc x)=-\csc x\cot x.$$
{{< /callout >}}

### Example: Finding the Equation of a Tangent Line

Find the equation of a line tangent to the graph of $f(x)=\cot x$ at $x=\tfrac{\pi}{4}.$

**Solution**

To find an equation of the tangent line, we need a point and a slope at that point. To find the point, compute

$$f\left(\tfrac{\pi}{4}\right)=\cot\tfrac{\pi}{4}=1.$$

Thus the tangent line passes through the point $\left(\tfrac{\pi}{4},1\right).$ Next, find the slope by finding the derivative of $f(x)=\cot x$ and evaluating it at $\tfrac{\pi}{4}{:}$

$$f'(x)=-\csc^2x\quad\text{and}\quad f'\left(\tfrac{\pi}{4}\right)=-\csc^2\left(\tfrac{\pi}{4}\right)=-2.$$

Using the point-slope equation of the line, we obtain

$$y-1=-2\left(x-\tfrac{\pi}{4}\right)$$

or equivalently,

$$y=-2x+1+\tfrac{\pi}{2}.$$

### Example: Finding the Derivative of Trigonometric Functions

Find the derivative of $f(x)=\csc x+x\tan x.$

**Solution**

To find this derivative, we must use both the sum rule and the product rule. Using the sum rule, we find

$$f'(x)=\tfrac{d}{dx}(\csc x)+\tfrac{d}{dx}(x\tan x).$$

In the first term, $\tfrac{d}{dx}(\csc x)=-\csc x\cot x,$ and by applying the product rule to the second term we obtain

$$\tfrac{d}{dx}(x\tan x)=(1)(\tan x)+(\sec^2x)(x).$$

Therefore, we have

$$f'(x)=-\csc x\cot x+\tan x+x\sec^2x.$$

{{< fillin
  question="Find the derivative of $f(x)=2\tan x-3\cot x.$"
  answer="2\sec^2x+3\csc^2x"
  answerDisplay="$f'(x)=2\sec^2x+3\csc^2x$"
  hint="Use the rule for differentiating a constant multiple and the rule for differentiating a difference of two functions."
>}}

{{< fillin
  question="Find the slope of the line tangent to the graph of $f(x)=\tan x$ at $x=\tfrac{\pi}{6}.$ Enter the exact value."
  answer="\frac{4}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{4}{3}$"
  hint="Evaluate the derivative at $x=\tfrac{\pi}{6}.$"
>}}

## Higher-Order Derivatives

The higher-order derivatives of $\sin x$ and $\cos x$ follow a repeating pattern. By following the pattern, we can find any higher-order derivative of $\sin x$ and $\cos x.$

### Example: Finding Higher-Order Derivatives of $y=\sin x$

Find the first four derivatives of $y=\sin x.$

**Solution**

Each step in the chain is straightforward:

$$\begin{array}{rcl}y&=&\sin x\\[4pt] \tfrac{dy}{dx}&=&\cos x\\[4pt] \tfrac{d^2y}{dx^2}&=&-\sin x\\[4pt] \tfrac{d^3y}{dx^3}&=&-\cos x\\[4pt] \tfrac{d^4y}{dx^4}&=&\sin x.\end{array}$$

**Analysis**

Once we recognize the pattern of derivatives, we can find any higher-order derivative by determining the step in the pattern to which it corresponds. For example, every fourth derivative of $\sin x$ equals $\sin x,$ so

$$\begin{array}{l}\tfrac{d^4}{dx^4}(\sin x)=\tfrac{d^8}{dx^8}(\sin x)=\tfrac{d^{12}}{dx^{12}}(\sin x)=\ldots=\tfrac{d^{4n}}{dx^{4n}}(\sin x)=\sin x\\[8pt] \tfrac{d^5}{dx^5}(\sin x)=\tfrac{d^9}{dx^9}(\sin x)=\tfrac{d^{13}}{dx^{13}}(\sin x)=\ldots=\tfrac{d^{4n+1}}{dx^{4n+1}}(\sin x)=\cos x.\end{array}$$

{{< multiplechoice
  question="For $y=\cos x,$ find $\tfrac{d^4y}{dx^4}.$"
  answer="$\cos x$"
  hint="Differentiate $\cos x$ four times, following the repeating pattern of the example above."
>}}
$\sin x$
$\cos x$
$-\sin x$
$-\cos x$
{{< /multiplechoice >}}

### Example: Using the Pattern for Higher-Order Derivatives of $y=\sin x$

Find $\tfrac{d^{74}}{dx^{74}}(\sin x).$

**Solution**

We can see right away that for the 74th derivative of $\sin x,$ $74=4(18)+2,$ so

$$\tfrac{d^{74}}{dx^{74}}(\sin x)=\tfrac{d^{72+2}}{dx^{72+2}}(\sin x)=\tfrac{d^2}{dx^2}(\sin x)=-\sin x.$$

{{< fillin
  question="For $y=\sin x,$ find $\tfrac{d^{59}}{dx^{59}}(\sin x).$"
  answer="-\cos x"
  answerDisplay="$-\cos x$"
  hint="$\tfrac{d^{59}}{dx^{59}}(\sin x)=\tfrac{d^{4\cdot14+3}}{dx^{4\cdot14+3}}(\sin x)$"
>}}

### Example: An Application to Acceleration

A particle moves along a coordinate axis in such a way that its position at time $t$ is given by $s(t)=2-\sin t.$ Find $v(\pi/4)$ and $a(\pi/4).$ Compare these values and decide whether the particle is speeding up or slowing down.

**Solution**

First find $v(t)=s'(t){:}$

$$v(t)=s'(t)=-\cos t.$$

Thus,

$$v\left(\tfrac{\pi}{4}\right)=-\tfrac{1}{\sqrt{2}}.$$

Next, find $a(t)=v'(t).$ Thus, $a(t)=v'(t)=\sin t$ and we have

$$a\left(\tfrac{\pi}{4}\right)=\tfrac{1}{\sqrt{2}}.$$

Since $v\left(\tfrac{\pi}{4}\right)=-\tfrac{1}{\sqrt{2}}<0$ and $a\left(\tfrac{\pi}{4}\right)=\tfrac{1}{\sqrt{2}}>0,$ we see that velocity and acceleration are acting in opposite directions; that is, the object is being accelerated in the direction opposite to the direction in which it is traveling. Consequently, the particle is slowing down.

{{< fillin
  question="A block attached to a spring is moving vertically. Its position at time $t$ is given by $s(t)=2\sin t.$ Find $v\left(\tfrac{5\pi}{6}\right).$"
  answer="-\sqrt{3}"
  answerForm="evaluated-trig exact-radical"
  answerDisplay="$v\left(\tfrac{5\pi}{6}\right)=-\sqrt{3}$"
  hint="Differentiate $s(t)$ to get $v(t),$ then evaluate at $t=\tfrac{5\pi}{6}.$"
>}}

{{< fillin
  question="A block attached to a spring is moving vertically. Its position at time $t$ is given by $s(t)=2\sin t.$ Find $a\left(\tfrac{5\pi}{6}\right).$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$a\left(\tfrac{5\pi}{6}\right)=-1$"
  hint="Differentiate $s(t)$ twice to get $a(t),$ then evaluate at $t=\tfrac{5\pi}{6}.$"
>}}

{{< multiplechoice
  question="A block attached to a spring is moving vertically. Its position at time $t$ is given by $s(t)=2\sin t.$ Compare $v\left(\tfrac{5\pi}{6}\right)$ and $a\left(\tfrac{5\pi}{6}\right)$ and decide whether the block is speeding up or slowing down."
  answer="speeding up"
  hint="Compare the signs of the velocity and the acceleration at $t=\tfrac{5\pi}{6},$ as in the example above."
>}}
speeding up
slowing down
{{< /multiplechoice >}}

## Key concepts

- We can find the derivatives of $\sin x$ and $\cos x$ by using the definition of derivative and the limit formulas found earlier. The results are

  $$\tfrac{d}{dx}\sin x=\cos x\qquad\tfrac{d}{dx}\cos x=-\sin x.$$

- With these two formulas, we can determine the derivatives of all six basic trigonometric functions.

## Key equations

| | |
| :--- | :--- |
| **Derivative of sine function** | $\tfrac{d}{dx}(\sin x)=\cos x$ |
| **Derivative of cosine function** | $\tfrac{d}{dx}(\cos x)=-\sin x$ |
| **Derivative of tangent function** | $\tfrac{d}{dx}(\tan x)=\sec^2x$ |
| **Derivative of cotangent function** | $\tfrac{d}{dx}(\cot x)=-\csc^2x$ |
| **Derivative of secant function** | $\tfrac{d}{dx}(\sec x)=\sec x\tan x$ |
| **Derivative of cosecant function** | $\tfrac{d}{dx}(\csc x)=-\csc x\cot x$ |

## Practice

### Find the derivatives of the sine and cosine function

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=(x+\cos x)(1-\sin x).$"
  answer="(1-\sin x)(1-\sin x)-\cos x(x+\cos x)"
  answerDisplay="$\tfrac{dy}{dx}=(1-\sin x)(1-\sin x)-\cos x(x+\cos x)$"
  hint="Use the product rule, with $\tfrac{d}{dx}(\cos x)=-\sin x$ and $\tfrac{d}{dx}(\sin x)=\cos x.$"
>}}

{{< fillin
  question="Find an equation of the tangent line to $f(x)=-\sin x$ at $x=0.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-x"
  answerForm="slope-intercept-form evaluated-trig"
  answerDisplay="$y=-x$"
  hint="The point is $(0,f(0))$ and the slope is $f'(0);$ then use the point-slope equation of the line."
>}}

{{< fillin
  question="Find an equation of the tangent line to $f(x)=1+\cos x$ at $x=\tfrac{3\pi}{2}.$ Enter the equation in the form $y=mx+b.$"
  answer="y=x+\frac{2-3\pi}{2}"
  answerForm="solved:y"
  answerDisplay="$y=x+\tfrac{2-3\pi}{2}$"
  hint="Evaluate $f$ and $f'$ at $x=\tfrac{3\pi}{2}$ for the point and the slope, then solve the point-slope equation for $y.$"
>}}

{{< fillin
  question="Find all $x$ values on the graph of $f(x)=-3\sin x\cos x$ where the tangent line is horizontal. Enter the solutions in the form $x=a+nb$ with $b>0$ and $0\le a<b,$ where $n$ is an integer."
  answer="\frac{(2n+1)\pi}{4}"
  answerForm="no-like-terms"
  answerDisplay="$x=\tfrac{\pi}{4}+n\tfrac{\pi}{2},$ where $n$ is an integer"
  hint="Find $f'(x)$ with the product rule, set it equal to zero, and use $\cos^2x-\sin^2x=\cos2x.$"
>}}

{{< fillin
  question="Let the position of a swinging pendulum in simple harmonic motion be given by $s(t)=a\cos t+b\sin t$ where $a$ and $b$ are constants, $t$ measures time in seconds, and $s$ measures position in centimeters. If the position is 0 cm and the velocity is 3 cm/s when $t=0,$ find the values of $a$ and $b.$ Enter the value of $a.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$a=0$"
  hint="Evaluate $s(0)$ and set it equal to the given position."
>}}

{{< fillin
  question="Let the position of a swinging pendulum in simple harmonic motion be given by $s(t)=a\cos t+b\sin t$ where $a$ and $b$ are constants, $t$ measures time in seconds, and $s$ measures position in centimeters. If the position is 0 cm and the velocity is 3 cm/s when $t=0,$ find the values of $a$ and $b.$ Enter the value of $b.$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$b=3$"
  hint="Find the velocity $s'(t),$ evaluate it at $t=0,$ and set it equal to the given velocity."
>}}

{{< fillin
  question="The number of hamburgers sold at a fast-food restaurant in Pasadena, California, is given by $y=10+5\sin x$ where $y$ is the number of hamburgers sold and $x$ represents the number of hours after the restaurant opened at 11 a.m. until 11 p.m., when the store closes. Find $y'.$"
  answer="5\cos(x)"
  answerDisplay="$y'=5\cos(x)$"
  hint="Differentiate term by term: the constant contributes nothing, and $\tfrac{d}{dx}(\sin x)=\cos x.$"
>}}

{{< fillin
  question="The number of hamburgers sold at a fast-food restaurant in Pasadena, California, is given by $y=10+5\sin x$ where $y$ is the number of hamburgers sold and $x$ represents the number of hours after the restaurant opened at 11 a.m. until 11 p.m., when the store closes. Determine the intervals where the number of burgers being sold is increasing. Enter the open interval(s) in interval notation."
  answer="(0,\frac{\pi}{2})\cup(\frac{3\pi}{2},\frac{5\pi}{2})\cup(\frac{7\pi}{2},12)"
  answerForm="single-term"
  answerDisplay="$\left(0,\tfrac{\pi}{2}\right),$ $\left(\tfrac{3\pi}{2},\tfrac{5\pi}{2}\right),$ and $\left(\tfrac{7\pi}{2},12\right)$"
  hint="The number sold is increasing where $y'>0;$ find where $\cos x>0$ for $x$ between $0$ and $12.$"
>}}

### Find the derivatives of the standard trigonometric functions

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=x^2-\sec x+1.$"
  answer="2x-\sec x\tan x"
  answerDisplay="$\tfrac{dy}{dx}=2x-\sec x\tan x$"
  hint="Differentiate term by term, using $\tfrac{d}{dx}(\sec x)=\sec x\tan x.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=x^2\cot x.$"
  answer="2x\cot x-x^2\csc^2x"
  answerDisplay="$\tfrac{dy}{dx}=2x\cot x-x^2\csc^2x$"
  hint="Use the product rule with $\tfrac{d}{dx}(\cot x)=-\csc^2x.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\tfrac{\sec x}{x}.$"
  answer="\frac{x\sec x\tan x-\sec x}{x^2}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{x\sec x\tan x-\sec x}{x^2}$"
  hint="Use the quotient rule with $\tfrac{d}{dx}(\sec x)=\sec x\tan x.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y=\tfrac{1-\cot x}{1+\cot x}.$"
  answer="\frac{2\csc^2x}{(1+\cot x)^2}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{2\csc^2x}{(1+\cot x)^2}$"
  hint="Use the quotient rule with $\tfrac{d}{dx}(\cot x)=-\csc^2x,$ then factor $\csc^2x$ out of the numerator."
>}}

{{< fillin
  question="Find an equation of the tangent line to $f(x)=x^2-\tan x$ at $x=0.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-x"
  answerForm="slope-intercept-form evaluated-trig"
  answerDisplay="$y=-x$"
  hint="The point is $(0,f(0))$ and the slope is $f'(0),$ using $\tfrac{d}{dx}(\tan x)=\sec^2x.$"
>}}

{{< fillin
  question="Find $\tfrac{d^2y}{dx^2}$ for $y=2\csc x.$"
  answer="2\csc x(\csc^{2}x+\cot^{2}x)"
  answerDisplay="$2\csc x\left(\csc^2x+\cot^2x\right)$"
  hint="Differentiate once with $\tfrac{d}{dx}(\csc x)=-\csc x\cot x,$ then differentiate the result with the product rule."
>}}

{{< fillin
  question="Let $f(x)=\cot x.$ Determine the points on the graph of $f$ for $0<x<2\pi$ where the tangent line(s) is (are) parallel to the line $y=-2x.$ Enter the points, separated by commas."
  answer="(\frac{\pi}{4},1),(\frac{3\pi}{4},-1),(\frac{5\pi}{4},1),(\frac{7\pi}{4},-1)"
  answerForm="evaluated-trig radians single-term"
  answerMode="unordered"
  answerDisplay="$\left(\tfrac{\pi}{4},1\right),$ $\left(\tfrac{3\pi}{4},-1\right),$ $\left(\tfrac{5\pi}{4},1\right),$ $\left(\tfrac{7\pi}{4},-1\right)$"
  hint="Parallel lines have equal slopes: solve $f'(x)=-2$ for $0<x<2\pi,$ then find $f(x)$ at each solution."
>}}

{{< fillin
  question="Find the requested higher-order derivative: $\tfrac{d^3y}{dx^3}$ of $y=x^{10}-\sec x.$"
  answer="720x^{7}-5\tan(x)\sec^{3}(x)-\tan^{3}(x)\sec(x)"
  answerDisplay="$720x^7-5\tan(x)\sec^3(x)-\tan^3(x)\sec(x)$"
  hint="Differentiate three times; each derivative of a product of powers of $\sec x$ and $\tan x$ uses the product rule with $\tfrac{d}{dx}(\sec x)=\sec x\tan x$ and $\tfrac{d}{dx}(\tan x)=\sec^2x.$"
>}}

### Calculate the higher-order derivatives of the sine and cosine

{{< fillin
  question="Find $\tfrac{d^2y}{dx^2}$ for $y=x\sin x-\cos x.$"
  answer="3\cos x-x\sin x"
  answerDisplay="$3\cos x-x\sin x$"
  hint="Find $\tfrac{dy}{dx}$ with the product rule, then differentiate again."
>}}

{{< fillin
  question="Find $\tfrac{d^2y}{dx^2}$ for $y=x-\tfrac{1}{2}\sin x.$"
  answer="\frac{1}{2}\sin x"
  answerDisplay="$\tfrac{1}{2}\sin x$"
  hint="Differentiate twice, following the pattern $\sin x\to\cos x\to-\sin x.$"
>}}

{{< fillin
  question="Find the requested higher-order derivative: $\tfrac{d^3y}{dx^3}$ of $y=3\cos x.$"
  answer="3\sin x"
  answerDisplay="$3\sin x$"
  hint="Follow the repeating pattern of derivatives of $\cos x$ three steps, keeping the constant $3.$"
>}}

{{< multiplechoice
  question="Find the requested higher-order derivative: $\tfrac{d^4y}{dx^4}$ of $y=5\cos x.$"
  answer="$5\cos x$"
  hint="Follow the repeating pattern of derivatives of $\cos x$ four steps, keeping the constant $5.$"
>}}
$5\sin x$
$5\cos x$
$-5\sin x$
$-5\cos x$
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 3.5: Derivatives of Trigonometric Functions](https://openstax.org/books/calculus-volume-1/pages/3-5-derivatives-of-trigonometric-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window: the graph of $D(x)$ is drawn from its exact equation, the graphs of $\tfrac{\sin h}{h}$ and $\tfrac{\cos h-1}{h}$ are sampled from their equations, and the graph of $\sin x$ and $\cos x$ is drawn in one color with $\cos x$ dashed as in the source; cross-references to numbered figures, examples, and theorems are reworded to point to them in place, and the pointer to the chapter the source calls Introduction to Limits names and links the section of this site that holds the two limits; a missing semicolon is supplied before “that is” in the caption of the graph of $\sin x$ and $\cos x.$ Each checkpoint is an interactive component; the block-on-a-spring checkpoint is asked as its velocity, its acceleration, and a choice between speeding up and slowing down, and the checkpoint on the fourth derivative of $\cos x,$ whose answer is the function itself, is asked as a choice among the four derivatives in the pattern. The checkpoint hints that point to an example are reworded to name the method. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the tangent-line exercises ask for the equation of the tangent line and not the calculator graph; the exercise on horizontal tangents asks for its solutions in a stated form; the pendulum exercise asks for $a$ and $b$ separately; the hamburger exercise asks for $y'$ and the intervals separately; and the fourth derivative of $5\cos x$ is asked as a choice among the four derivatives in the pattern.</small>
