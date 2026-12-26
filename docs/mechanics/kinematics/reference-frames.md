---
author: Leafuke
status: review
description: 区分换参考系与换坐标轴，用直角坐标、极坐标和沿轨迹的切向与法向分解速度和加速度，判断转弯时需要多大的向心力．
---

??? warning "注意"
    本页内容正在编写中，部分内容可能不完整或存在错误，敬请谅解．欢迎补充和指正！

<a id="参考系与坐标系-reference-frames-and-coordinate-systems"></a>

## 参考系与坐标系（Reference Frames and Coordinate Systems）

在物理学中，参考系和坐标系是描述物体运动的基本工具．理解它们对于分析运动学问题至关重要．在实际的分析过程中，选择合适的参考系和坐标系可以简化计算并提供更清晰的物理意义．

<a id="参考系-reference-frames"></a>

### 参考系（Reference Frames）

参考系是观察和测量物体运动的视角．某物体的运动总是相对于某个参考系而言的．例如研究一辆行驶中汽车的运动时，可以选择地面作为参考系，站在地面上的人看来，此时汽车是 **运动的**．如果选择汽车内的座椅为参考系，坐着车中的人观察到汽车是 **静止的**．为什么会出现这种差异呢？这是参考系的选择不同导致的．常见的参考系类型包括：

-   **惯性参考系**：在这种参考系中，牛顿第一定律成立，即物体在没有外力作用时保持静止或匀速直线运动．
    -   举例：在时间、空间范围较小且地球自转影响可忽略时，可把地面系近似看成惯性系．

-   **非惯性参考系**：在这种参考系中，观察到的物体运动会受到额外的惯性力影响，例如旋转参考系中的离心力．关于非惯性参考系的详细讲解见 [惯性力](../dynamics/inertial-force.md)．
    -   举例：加速中的汽车参考系、旋转的地球参考系等．

<a id="坐标系-coordinate-systems"></a>

### 坐标系（Coordinate Systems）

坐标系是用于描述物体位置的数学工具．常见的坐标系包括直角坐标系、极坐标系和球坐标系．

<a id="直角坐标系-cartesian-coordinates"></a>

#### 直角坐标系（Cartesian Coordinates）

在所选参考系中固定一组互相垂直的 $x$、$y$、$z$ 轴，相应的单位矢量不随时间变化．求速度和加速度时，只需对三个坐标分量求导．

-   **位置矢量** $\boldsymbol{r} = x\hat{\boldsymbol{i}} + y\hat{\boldsymbol{j}} + z\hat{\boldsymbol{k}}$

-   **速度** $\boldsymbol{v} = \frac{d\boldsymbol{r}}{dt} = \dot{x}\hat{\boldsymbol{i}} + \dot{y}\hat{\boldsymbol{j}} + \dot{z}\hat{\boldsymbol{k}}$

-   **加速度** $\boldsymbol{a} = \frac{d\boldsymbol{v}}{dt} = \ddot{x}\hat{\boldsymbol{i}} + \ddot{y}\hat{\boldsymbol{j}} + \ddot{z}\hat{\boldsymbol{k}}$

![空间直角坐标系](../images/Cartesian-Coordinates.svg)

???+ note "例题：抛物运动"
    设一小球以 $v_0 = 50\,\mathrm{m/s}$ 的初速度从地面以 $\theta = 60^\circ$ 的仰角抛出，落到同一高度，忽略空气阻力，取 $g=9.8\,\mathrm{m/s^2}$，求：
    
    1.  小球的飞行时间；
    2.  最大高度；
    3.  落地点与发射点的水平距离．
    
    **解答：**
    
    1.  **飞行时间：**
    
        -   初速度分解：
    
        $$
        v_{0x} = v_0 \cos\theta, \quad v_{0y} = v_0 \sin\theta  
        $$
    
        -   飞行时间由垂直方向运动决定：
    
        $$
        t = \dfrac{2v_{0y}}{g} = \dfrac{2v_0 \sin\theta}{g}  
        $$
    
        代入 $v_0 = 50\,\mathrm{m/s}$，$\theta = 60^\circ$，$g = 9.8\,\mathrm{m/s^2}$：
    
        $$
        t \approx 8.84\,\mathrm{s}  
        $$
    
    2.  **最大高度：**
    
        -   最大高度由垂直方向速度为零时的位置决定：
    
        $$
        h = \dfrac{v_{0y}^2}{2g} = \dfrac{(v_0 \sin\theta)^2}{2g}  
        $$
    
        代入数据：
    
        $$
        h \approx 95.66\,\mathrm{m}
        $$
    
    3.  **水平距离：**
    
        -   水平距离由水平速度和飞行时间决定：
    
        $$
        x = v_{0x} \cdot t = v_0 \cos\theta \cdot \dfrac{2v_0 \sin\theta}{g}  
        $$
    
        利用 $\sin(2\theta) = 2\sin\theta\cos\theta$：
    
        $$
        x = \dfrac{v_0^2 \sin(2\theta)}{g}  
        $$
    
        代入数据：
    
        $$
        x \approx 220.92\,\mathrm{m}
        $$

<a id="平面极坐标系-polar-coordinates"></a>

#### 平面极坐标系（Polar Coordinates）

使用距离和角度来描述位置，适用于圆周运动和旋转运动问题．

当 $r>0$ 时，径向单位矢量 $\hat{\boldsymbol{e}}_r$ 从原点指向质点，横向单位矢量 $\hat{\boldsymbol{e}}_\theta$ 沿极角增大的方向．两者随极角转动．横向沿等半径圆的切线，质点同时改变半径时，实际轨迹的切线会偏离这个方向．

**位置** $\boldsymbol{r} = r\hat{\boldsymbol{e}}_r$

**速度**

$$
\boldsymbol{v} = \dfrac{d}{dt}(r\hat{\boldsymbol{e}}_r) = \dot{r}\hat{\boldsymbol{e}}_r + r\dot{\hat{\boldsymbol{e}}}_r = \dot{r}\hat{\boldsymbol{e}}_r + r\dot{\theta}\hat{\boldsymbol{e}}_\theta
$$

其中 $\dot{r}$ 为径向速度，$r\dot{\theta}$ 为横向速度．

**加速度**

$$
\boldsymbol{a} = (\ddot{r} - r\dot{\theta}^2)\hat{\boldsymbol{e}}_r + (r\ddot{\theta} + 2\dot{r}\dot{\theta})\hat{\boldsymbol{e}}_\theta
$$

径向分量是 $\ddot r-r\dot\theta^2$，横向分量是 $r\ddot\theta+2\dot r\dot\theta$．其中 $2\dot r\dot\theta$ 有两份相等的贡献，一份来自径向速度方向的转动，另一份来自横向速度中半径的变化．在固定半径的圆周运动中，径向分量简化为 $-r\dot\theta^2=-v^2/r$，负号表示指向圆心．

![极坐标系](../images/Polar-Coordinates.svg)

???+ note "证明"
    在极坐标系中，单位矢量 $\hat{\boldsymbol{e}}_r$ 和 $\hat{\boldsymbol{e}}_\theta$ 随角度 $\theta$ 变化，因此求导时需注意基矢量的变化．
    
    **重要推论**   
    由极角与直角坐标轴的关系可得
    
    $$
    \begin{aligned}  
        \hat{\boldsymbol{e}}_r &= \cos\theta\,\hat{\boldsymbol{i}} + \sin\theta\,\hat{\boldsymbol{j}} \\  
        \hat{\boldsymbol{e}}_\theta &= -\sin\theta\,\hat{\boldsymbol{i}} + \cos\theta\,\hat{\boldsymbol{j}}  
    \end{aligned}  
    $$
    
    $$
    \begin{aligned}  
        \dfrac{d\hat{\boldsymbol{e}}_r}{d\theta} &= -\sin\theta\,\hat{\boldsymbol{i}} + \cos\theta\,\hat{\boldsymbol{j}} = \hat{\boldsymbol{e}}_\theta \\  
        \dfrac{d\hat{\boldsymbol{e}}_\theta}{d\theta} &= -\cos\theta\,\hat{\boldsymbol{i}} - \sin\theta\,\hat{\boldsymbol{j}} = -\hat{\boldsymbol{e}}_r  
    \end{aligned}  
    $$
    
    则
    
    $$
    \begin{aligned}  
        \dfrac{d\hat{\boldsymbol{e}}_r}{dt} &= \dfrac{d\hat{\boldsymbol{e}}_r}{d\theta}\dfrac{d\theta}{dt} = \dot{\theta}\,\hat{\boldsymbol{e}}_\theta \\  
        \dfrac{d\hat{\boldsymbol{e}}_\theta}{dt} &= \dfrac{d\hat{\boldsymbol{e}}_\theta}{d\theta}\dfrac{d\theta}{dt} = -\dot{\theta}\,\hat{\boldsymbol{e}}_r  
    \end{aligned}  
    $$
    
    **1. 速度的推导：**
    
    位置矢量为 $\boldsymbol{r} = r\hat{\boldsymbol{e}}_r$．
    
    对时间求导：
    
    $$
    \boldsymbol{v} = \dfrac{d\boldsymbol{r}}{dt} = \dfrac{d}{dt}(r\hat{\boldsymbol{e}}_r) = \dot{r}\hat{\boldsymbol{e}}_r + r\dfrac{d\hat{\boldsymbol{e}}_r}{dt}  
    $$
    
    由于 $\hat{\boldsymbol{e}}_r$ 随 $\theta$ 变化，$\frac{d\hat{\boldsymbol{e}}_r}{dt} = \dot{\theta}\hat{\boldsymbol{e}}_\theta$，所以：
    
    $$
    \boldsymbol{v} = \dot{r}\hat{\boldsymbol{e}}_r + r\dot{\theta}\hat{\boldsymbol{e}}_\theta  
    $$
    
    **2. 加速度的推导：**
    
    对速度再求导：
    
    $$
    \boldsymbol{a} = \dfrac{d\boldsymbol{v}}{dt} = \dfrac{d}{dt}(\dot{r}\hat{\boldsymbol{e}}_r + r\dot{\theta}\hat{\boldsymbol{e}}_\theta)  
    $$
    
    展开后：
    
    $$
    \boldsymbol{a} = \ddot{r}\hat{\boldsymbol{e}}_r + \dot{r}\dfrac{d\hat{\boldsymbol{e}}_r}{dt} + \dot{r}\dot{\theta}\hat{\boldsymbol{e}}_\theta + r\ddot{\theta}\hat{\boldsymbol{e}}_\theta + r\dot{\theta}\dfrac{d\hat{\boldsymbol{e}}_\theta}{dt}  
    $$
    
    其中
    
    $$
    \dfrac{d\hat{\boldsymbol{e}}_r}{dt} = \dot{\theta}\hat{\boldsymbol{e}}_\theta,\quad \dfrac{d\hat{\boldsymbol{e}}_\theta}{dt} = -\dot{\theta}\hat{\boldsymbol{e}}_r  
    $$
    
    代入后整理得：
    
    $$
    \boldsymbol{a} = (\ddot{r} - r\dot{\theta}^2)\hat{\boldsymbol{e}}_r + (r\ddot{\theta} + 2\dot{r}\dot{\theta})\hat{\boldsymbol{e}}_\theta  
    $$
    
    这就是极坐标系下速度和加速度的标准表达式．

???+ note "例题：圆周运动"
    设一颗卫星沿半径为 $r = 7000\,\mathrm{km}$ 的圆轨道匀速运行，周期为 $T = 90\,\mathrm{min}$，求：
    
    1.  卫星的角速度；
    2.  卫星的线速度；
    3.  卫星的向心加速度．
    
    **解答：**
    
    1.  **角速度：**
    
        -   角速度由周期决定：
    
        $$
        \omega = \dfrac{2\pi}{T}  
        $$
    
        代入 $T = 90\,\mathrm{min} = 5400\,\mathrm{s}$：
    
        $$
        \omega \approx 0.00116\,\mathrm{rad/s}  
        $$
    
    2.  **线速度：**
    
        -   线速度由角速度和半径决定：
    
        $$
        v = \omega r  
        $$
    
        代入 $r = 7000\,\mathrm{km} = 7.0 \times 10^6\,\mathrm{m}$：
    
        $$
        v \approx 8145\,\mathrm{m/s}
        $$
    
    3.  **向心加速度：**
    
        -   向心加速度由线速度和半径决定：
    
        $$
        a_c = \dfrac{v^2}{r}  
        $$
    
        代入数据：
    
        $$
        a_c \approx 9.48\,\mathrm{m/s^2}
        $$

<a id="自然坐标系-intrinsic-coordinates"></a>

#### 自然坐标系（Intrinsic Coordinates）

车速表的读数不变，转弯时仍有加速度．要把速率变化和方向变化分开，可以沿轨迹建立自然坐标系．

设轨迹光滑，在速率 $v>0$ 的一段上，用 $s$ 表示沿运动方向走过的弧长，则 $v=\mathrm ds/\mathrm dt$．用固定原点量出位置矢量 $\boldsymbol r(s)$．两点间的位移沿弦，弧长趋于零时弦长与弧长之比趋于一，弦的方向趋于切线方向．因此切向单位矢量为

$$
\hat{\boldsymbol{\tau}}=\dfrac{\mathrm d\boldsymbol r}{\mathrm ds}.
$$

**沿射线向外运动时会怎样？** 此时径向单位矢量 $\hat{\boldsymbol e}_r$ 不变，对弧长的导数为零．位置矢量却在增长，对弧长的导数恰好是 $\hat{\boldsymbol e}_r$．这也说明上式中应当对位置矢量求导．

![自然坐标系中切向沿运动方向，主法向指向轨迹弯曲的一侧](../images/Intrinsic-Coordinates.svg)

对 $\hat{\boldsymbol{\tau}}\cdot\hat{\boldsymbol{\tau}}=1$ 求导可知，切向单位矢量的变化率与它垂直．用其大小定义曲率 $\kappa$．在 $\kappa>0$ 处，取这个变化率的方向为主法向 $\hat{\boldsymbol n}$，曲率半径为 $\rho=1/\kappa$，于是

$$
\kappa=\left|\dfrac{\mathrm d\hat{\boldsymbol{\tau}}}{\mathrm ds}\right|,
\qquad
\dfrac{\mathrm d\hat{\boldsymbol{\tau}}}{\mathrm ds}=\dfrac{\hat{\boldsymbol n}}{\rho}.
$$

对平面轨迹，若 $\Theta$ 为切线沿运动方向相对固定轴的有向角，用弧度量角，则 $\hat{\boldsymbol{\tau}}=(\cos\Theta,\sin\Theta)$，求导得 $\kappa=|\mathrm d\Theta/\mathrm ds|$．半径为 $R$ 的圆上，弧长变化量的大小为 $R$ 乘以切线转角的大小，所以 $\rho=R$．

由链式法则，速度为 $\boldsymbol v=(\mathrm d\boldsymbol r/\mathrm ds)(\mathrm ds/\mathrm dt)=v\hat{\boldsymbol{\tau}}$．再求一次时间导数，速率和方向各给出一项．

$$
\boldsymbol a
=\dfrac{\mathrm dv}{\mathrm dt}\hat{\boldsymbol{\tau}}
+v\dfrac{\mathrm d\hat{\boldsymbol{\tau}}}{\mathrm ds}\dfrac{\mathrm ds}{\mathrm dt}
=\dot v\hat{\boldsymbol{\tau}}+\dfrac{v^2}{\rho}\hat{\boldsymbol n}.
$$

切向分量 $a_\tau=\dot v$ 在减速时为负．匀速转弯时它为零，法向分量 $a_n=v^2/\rho$ 仍指向曲率中心．在直线段上 $\kappa=0$，方向变化项为零，也无须指定主法向．

???+ note "例题：弯道上的汽车"
    设一辆汽车以 $v = 20\,\mathrm{m/s}$ 的恒定速率沿半径为 $r = 50\,\mathrm{m}$ 的水平圆弧行驶，求：
    
    1.  汽车的向心加速度；
    2.  如果弯道倾角为 $\theta = 15^\circ$，汽车不打滑所需的最小摩擦系数．
    
    **解答：**
    
    1.  **向心加速度：**
    
        -   向心加速度由速度和半径决定：
    
        $$
        a_c = \dfrac{v^2}{r}  
        $$
    
        代入 $v = 20\,\mathrm{m/s}$，$r = 50\,\mathrm{m}$：
    
        $$
        a_c = 8\,\mathrm{m/s^2}  
        $$
    
    2.  **最小摩擦系数：**
    
        设外侧路面高于内侧，忽略空气阻力．取水平指向圆心为正，竖直向上为正．若只靠支持力和重力，向心加速度为 $g\tan\theta$，小于所需的 $8\,\mathrm{m/s^2}$，所以静摩擦力 $f$ 应沿坡向下、向内．支持力记为 $N$．
    
        $$
        \begin{aligned}
        N\sin\theta+f\cos\theta&=mv^2/r,\\
        N\cos\theta-f\sin\theta&=mg.
        \end{aligned}
        $$
    
        将两式相除消去质量，再解出 $f/N$．用 $f\leq\mu N$，代入 $g=9.8\,\mathrm{m/s^2}$、$\theta=15^\circ$ 得
    
        $$
        \mu_{\min}=\dfrac{v^2/r-g\tan\theta}{g+(v^2/r)\tan\theta}\approx 0.45 .
        $$
    
        若车速低于无摩擦设计速度，摩擦力反向，求最小系数要取比值的绝对值．

### 参考系与坐标系的转换

在物理学中，复杂运动的分析常常需要在不同参考系和坐标系之间进行转换．这样做可以让问题变得更简单，或者让物理意义更加清晰．下面详细讲解两种常见的转换：

#### 1. 参考系转换

参考系转换就是改变我们观察和描述运动的「视角」．比如：

-   **平移参考系**：假设你在地面上看一辆行驶的汽车，汽车是运动的．如果你坐在汽车里，汽车对你来说是静止的，外面的景物在移动．这就是参考系的平移转换．
-   **旋转参考系**：比如在旋转的游乐场上，地面上的人看到你在做圆周运动，而你自己会感受到一种「离心力」，这是因为你所处的参考系在旋转．

在经典力学中，若两套坐标轴平行且无相对转动，新系原点相对原系的位置为 $\boldsymbol R(t)$，则同一质点有 $\boldsymbol r'=\boldsymbol r-\boldsymbol R$．对共同时间求导，得到 $\boldsymbol v'=\boldsymbol v-\dot{\boldsymbol R}$ 和 $\boldsymbol a'=\boldsymbol a-\ddot{\boldsymbol R}$．反过来，从船相对水的速度求船相对岸的速度时，应加上水相对岸的速度．高速下时间也要转换，见 [狭义相对论](../../modern/special-relativity.md#lorentz-transformation)．

#### 2. 坐标系转换

坐标系转换是改变我们描述位置和运动的「工具」．常见的有：

-   **直角坐标系与极坐标系的转换**：
    -   直角坐标系用 $(x, y)$ 表示位置，极坐标系用 $(r, \theta)$ 表示位置．
    -   转换公式：

        $$
        \begin{aligned}
        x &= r\cos\theta \\
        y &= r\sin\theta
        \end{aligned}
        $$

        反过来：

        $$
        \begin{aligned}
        r &= \sqrt{x^2 + y^2} \\
        \theta &= \operatorname{atan2}(y,x)\quad (r>0)
        \end{aligned}
        $$

-   **旋转矩阵**：保持坐标轴不变，把平面矢量逆时针转过 $\phi$，新分量如下．若保持矢量不动而把坐标轴逆时针转过 $\phi$，应在矩阵中用 $-\phi$ 代替 $\phi$．

    $$
    \begin{pmatrix}
    x' \\
    y'
    \end{pmatrix}
    =
    \begin{pmatrix}
    \cos\phi & -\sin\phi \\
    \sin\phi & \cos\phi
    \end{pmatrix}
    \begin{pmatrix}
    x \\
    y
    \end{pmatrix}
    $$

-   参考系转换是改变观察者的位置或运动状态，影响速度和加速度的表达．

-   坐标系转换是改变描述位置和运动的数学方式，常用公式或矩阵进行转换．

???+ note "例题：船与水流"
    一艘船以相对于水的速度 $v_b = 4\,\mathrm{m/s}$ 垂直于河岸划行，河水以 $v_w = 3\,\mathrm{m/s}$ 的速度平行于河岸流动．河宽为 $d = 100\,\mathrm{m}$．
    
    1.  求船相对于地面的速度大小和方向；
    2.  船到达对岸所需的时间；
    3.  船到达对岸时沿水流方向的漂移距离．
    
    **解答：**
    
    1.  **相对速度：**
    
        -   船相对于地面的速度由矢量合成：
    
        $$
        \boldsymbol{v}_\text{地} = \boldsymbol{v}_b + \boldsymbol{v}_w  
        $$
    
        -   速度大小：
    
        $$
        v_\text{地} = \sqrt{v_b^2 + v_w^2} = \sqrt{4^2 + 3^2} = 5\,\mathrm{m/s}  
        $$
    
        -   方向：
    
        $$
        \theta = \arctan\left(\dfrac{v_w}{v_b}\right) = \arctan\left(\dfrac{3}{4}\right) \approx 36.87^\circ  
        $$
    
        即偏离垂直于河岸的方向 $36.87^\circ$．
    
    2.  **到达时间** 由垂直于河岸的速度分量决定．
    
        $$
        t = \dfrac{d}{v_b} = \dfrac{100}{4} = 25\,\mathrm{s}  
        $$
    
    3.  **沿岸漂移** 由水流速度和时间决定．
    
        $$
        x = v_w \cdot t = 3 \cdot 25 = 75\,\mathrm{m}  
        $$
