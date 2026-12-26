---
author: 匿名同学
status: review
description: "从等效原理、度规与曲率引入广义相对论，并讨论史瓦西时空及经典检验．"
page_id: modern.general-relativity
assessments:
  - set: modern.general-relativity.foundations
    placement: footer
    title: 广义相对论基础自测
---

## 广义相对论基础（General Relativity Basics）

本章目标：从「等效原理」出发，建立广义相对论的最小数学工具箱（张量、度规、协变导数、曲率），给出爱因斯坦场方程的常见推导动机与弱场极限，并以 史瓦西（Schwarzschild）时空为主线串起经典检验（引力红移、光线偏折、近日点进动、夏皮罗（Shapiro）延迟）与典型考题．

为方便计算，本文会在不同小节切换单位：

-   **几何单位**：$c=G=1$（常用于黑洞/测地线推导）
-   **SI 单位**：保留 $c,G$（适合数值估算与实验量级）

先修可从 [固有时](concept:proper-time) 和 [度规、联络](../math/differential-geometry.md) 回顾．

**全篇符号约定**

-   指标：希腊字母 $\mu,\nu,\dots=0,1,2,3$，其中 $x^0=ct$．
-   度规号：本文默认 $(-,+,+,+)$（时间分量为负）．
-   爱因斯坦求和约定：重复上下指标自动求和．
-   4 - 速度：$u^\mu=\dfrac{dx^\mu}{d\tau}$，其中 $\tau$ 为固有时．

***

## 0. 从「引力是什么」到「时空几何」

牛顿引力把引力看作一种作用于物体的力：

$$
\mathbf{F}=m\mathbf{g},\qquad \nabla\cdot\mathbf{g}=-4\pi G\rho.
$$

然而两个关键事实迫使我们升级理论：

1.  **惯性质量 = 引力质量**（实验精度极高）
2.  光也会被引力影响（偏折、延迟、红移），而光「没有静止质量」

广义相对论的核心观点是：

??? note "补充说明"
    引力不是一种「额外的力」，而是 **时空几何（度规）**的体现；自由落体沿着时空中的**测地线** 运动．

***

## 1. 等效原理：广义相对论的出发点

### 1.1 弱等效原理（WEP）

所有自由落体在同一重力场中具有相同的加速度，与其内部组成无关．

这等价于「惯性质量 $m_i$ 与引力质量 $m_g$ 相等」，从而

$$
m_i \mathbf{a}=m_g\mathbf{g}\ \Rightarrow\ \mathbf{a}=\mathbf{g}.
$$

### 1.2 爱因斯坦等效原理（EEP）

在任意一点附近，总能选择一个局部惯性系，使得该点附近的物理定律与狭义相对论相同．

直观表述：

-   封闭电梯里做实验：无法区分「处于均匀重力场静止」与「在无重力的空间做匀加速运动」．

### 1.3 用等效原理推导引力红移（最经典的 1 页推导）

考虑一部在深空中以加速度 $a$ 匀加速上升的电梯．电梯底部发出频率 $\nu_\text{emit}$ 的光子向上，顶部接收．

顶部在光子飞行时间 $\Delta t\approx h/c$ 内获得速度增量 $\Delta v\approx a\Delta t = ah/c$．

对顶部而言，接收到的光发生相对论多普勒效应（弱速）：

$$
\dfrac{\nu_\text{rec}}{\nu_\text{emit}}\approx 1-\dfrac{\Delta v}{c}=1-\dfrac{ah}{c^2}.
$$

由等效原理，把匀加速与匀重力 $g=a$ 等价，得到引力场中「向上爬升」会 **红移**：

$$
\boxed{\ \dfrac{\Delta\nu}{\nu}\approx-\dfrac{gh}{c^2}\ }\qquad (gh\ll c^2)
$$

同理可得时间膨胀：上方的钟走得更快．

***

## 2. 最小数学工具箱：度规、张量与协变导数

### 2.1 间隔与度规（metric）

狭义相对论中 闵可夫斯基（Minkowski）间隔：

$$
ds^2=\eta_{\mu\nu}dx^\mu dx^\nu=-c^2dt^2+dx^2+dy^2+dz^2.
$$

广义相对论把 $\eta_{\mu\nu}$ 推广为随位置变化的 $g_{\mu\nu}(x)$：

$$
\boxed{\ ds^2=g_{\mu\nu}(x)\,dx^\mu dx^\nu\ }
$$

物理意义：度规决定「距离/时间」的测量方式，因此也决定自由粒子的运动．

### 2.2 固有时与 4 - 速度

对时类轨迹（可作为粒子世界线），定义固有时：

$$
d\tau=\dfrac{1}{c}\sqrt{-ds^2}.
$$

因此

$$
u^\mu=\dfrac{dx^\mu}{d\tau},\qquad u_\mu u^\mu=-c^2.
$$

### 2.3 指标升降

$$
v_\mu=g_{\mu\nu}v^\nu,\qquad v^\mu=g^{\mu\nu}v_\nu,
$$

其中 $g^{\mu\nu}$ 是 $g_{\mu\nu}$ 的矩阵逆：$g^{\mu\alpha}g_{\alpha\nu}=\delta^\mu_{\ \nu}$．

### 2.4 为什么需要协变导数？

在曲面/曲时空中，普通偏导 $\partial_\mu$ 作用在张量上不再保持「张量变换律」．需要引入带「连接」的导数：

$$
\nabla_\mu v^\nu = \partial_\mu v^\nu + \Gamma^{\nu}_{\ \mu\lambda}v^\lambda.
$$

其中 $\Gamma^{\nu}_{\ \mu\lambda}$ 为 克里斯托费尔（Christoffel）符号（列维 - 奇维塔（Levi-Civita）连接）．

<a id="25-christoffel-符号的公式"></a>

### 2.5 克里斯托费尔 符号的公式

在无挠、度规相容（$\nabla_\alpha g_{\mu\nu}=0$）的假设下：

$$
\boxed{\ \Gamma^{\rho}_{\ \mu\nu}=\frac12 g^{\rho\sigma}\left(\partial_\mu g_{\nu\sigma}+\partial_\nu g_{\mu\sigma}-\partial_\sigma g_{\mu\nu}\right)\ }
$$

联络系数本身不是张量．可以在一点选局部惯性坐标使其为零，但曲率张量一般不会同时消失．曲率张量的分量随坐标变换，张量是否为零却与坐标选择无关．

***

## 3. 测地线：自由落体的方程

### 3.1 从「极值固有时」推导测地线方程

对自由有质量粒子，在固定事件之间改变类时路径，真实世界线使固有时取驻值．在足够短的局部区间，类时测地线给出局部最大固有时；跨越长区间时不能直接断言全局最大．按上文的号差，用任意单调递增参数 $\lambda$，记 $\dot x^\mu=\mathrm dx^\mu/\mathrm d\lambda$，有

$$
\begin{aligned}
L&=\sqrt{-g_{\mu\nu}\dot x^\mu\dot x^\nu}
=c\,\dfrac{\mathrm d\tau}{\mathrm d\lambda}>0,\\
S&=-mc^2\int\mathrm d\tau=-mc\int L\,\mathrm d\lambda .
\end{aligned}
$$

第一式中的根号来自类时间隔的负号．第二式两边都是能量乘时间．常因子不影响路径的驻值条件，直接对 $L$ 应用 [欧拉–拉格朗日方程](../math/variational-methods/calculus-of-variations.md#2-欧拉---拉格朗日方程的经典推导) 即可．先在固定坐标下对速度求偏导，再在固定速度下对坐标求偏导，得到

$$
\dfrac{\partial L}{\partial\dot x^\nu}=-\dfrac{g_{\nu\mu}\dot x^\mu}{L},
\qquad
\dfrac{\partial L}{\partial x^\nu}
=-\dfrac{\partial_\nu g_{\alpha\beta}\dot x^\alpha\dot x^\beta}{2L}.
$$

沿曲线对第一项求全导数，既要对度规、速度求导，又要对 $1/L$ 求导．乘以 $-L$ 并整理得

$$
g_{\nu\mu}\ddot x^\mu+
\left(\partial_\alpha g_{\nu\beta}
-\dfrac12\partial_\nu g_{\alpha\beta}\right)
\dot x^\alpha\dot x^\beta
=\dfrac{\dot L}{L}g_{\nu\mu}\dot x^\mu .
$$

乘积 $\dot x^\alpha\dot x^\beta$ 对换指标后不变，可将括号中第一项换成交换前后的平均值．再乘 $g^{\rho\nu}$ 升指标，括号变成联络系数．右边只沿切向，反映参数选取的影响．在变分完成后取 $\lambda=\tau$，此时 $L=c$，得到

$$
\dfrac{\mathrm d^2 x^\rho}{\mathrm d\tau^2}
+\Gamma^\rho{}_{\mu\nu}
\dfrac{\mathrm dx^\mu}{\mathrm d\tau}
\dfrac{\mathrm dx^\nu}{\mathrm d\tau}=0 .
$$

使方程具有这种零右端形式的参数称为仿射参数．作常系数线性变换并加常数，仿射性仍保持．这条方程允许坐标加速度非零．

<span id="geodesic-erratum"></span>

**为什么类光曲线要换一种做法？** 自测题 q-000650 第 1 版曾将类光曲线代入含 $\dot L/L$ 的推导．取平直时空 $x^0=x^1=\lambda$，其他坐标为零，即使 $\lambda$ 是仿射参数，仍有 $L=0$，比值没有定义．第 2 版已将这两种曲线分开处理．

类光测地线可改从二次被积式 $F=g_{\mu\nu}\dot x^\mu\dot x^\nu/2$ 出发．先对一般固定端点路径变分，速度偏导直接为 $g_{\nu\mu}\dot x^\mu$，上面求导过程中不再有 $1/L$，立刻得到以 $\lambda$ 为仿射参数的零右端方程．再选非零初切矢满足 $F=0$．度规相容性和测地线方程保证 $\mathrm dF/\mathrm d\lambda=g(\dot x,\nabla_{\dot x}\dot x)=0$，所以整条解都满足零范数．若一开始就限制所有候选路径的 $F$ 恒为零，作用量将无法区分这些路径．两种变分方法可对照 [马里兰大学相对论讲义](https://physics.umd.edu/grt/taj/675d/675bnotes.html)．

<span id="32-牛顿极限测地线如何还原-mathbfamathbfg"></span>

### 3.2 牛顿极限下的自由落体加速度

在弱场、低速下，度规可写成

$$
g_{00}\approx -(1+2\Phi/c^2),\qquad |\Phi|\ll c^2.
$$

测地线的空间分量（只保留一阶小量）给出

$$
\dfrac{d^2 x^i}{dt^2}\approx-\partial_i\Phi,
$$

即恢复牛顿引力势 $\Phi$ 的运动方程．

***

## 4. 曲率：引力的「强度」如何编码

### 4.1 曲率来自「绕一圈不回原位」

在平直空间，把向量平移绕一圈会回到原向量；在曲空间则会发生偏转．数学上表现为协变导数不对易：

$$
\left(\nabla_\mu\nabla_\nu-\nabla_\nu\nabla_\mu\right)v^\rho
=R^{\rho}_{\ \sigma\mu\nu}v^\sigma.
$$

这里 $R^{\rho}_{\ \sigma\mu\nu}$ 是 黎曼（Riemann）曲率张量．

<a id="42-riemannricci-与标量曲率"></a>

### 4.2 黎曼、里奇（Ricci）与标量曲率

从 克里斯托费尔 可写出：

$$
R^{\rho}_{\ \sigma\mu\nu}=\partial_\mu\Gamma^{\rho}_{\ \nu\sigma}-\partial_\nu\Gamma^{\rho}_{\ \mu\sigma}
+\Gamma^{\rho}_{\ \mu\lambda}\Gamma^{\lambda}_{\ \nu\sigma}-\Gamma^{\rho}_{\ \nu\lambda}\Gamma^{\lambda}_{\ \mu\sigma}.
$$

收缩得到 里奇 张量与标量曲率：

$$
R_{\mu\nu}=R^{\rho}_{\ \mu\rho\nu},\qquad R=g^{\mu\nu}R_{\mu\nu}.
$$

<a id="43-爱因斯坦张量与-bianchi-恒等式"></a>

### 4.3 爱因斯坦张量与 比安基（Bianchi）恒等式

定义

$$
G_{\mu\nu}=R_{\mu\nu}-\frac12 g_{\mu\nu}R.
$$

它满足重要恒等式（几何上「守恒」）：

$$
\boxed{\ \nabla_\mu G^{\mu\nu}=0\ }
$$

这将迫使右边的物质源也满足能动量守恒：$\nabla_\mu T^{\mu\nu}=0$．

***

## 5. 爱因斯坦场方程：几何 = 物质

### 5.1 形式与常数

广义相对论最核心的方程：

$$
\boxed{\ G_{\mu\nu}=\dfrac{8\pi G}{c^4}T_{\mu\nu}\ }
$$

其中 $T_{\mu\nu}$ 为能动量张量，描述能量密度、动量流、压强/剪应力等．

<span id="52-为什么是-g_munu最常用的推导动机"></span>

### 5.2 选择爱因斯坦张量的理由

我们希望左边是：

1.  由度规及其一、二阶导数组成（对应「局域」引力）
2.  对称二阶张量（与 $T_{\mu\nu}$ 匹配）
3.  满足协变守恒 $\nabla_\mu(\text{左边})=0$
4.  弱场极限还原泊松方程 $\nabla^2\Phi=4\pi G\rho$

在这些条件下，最自然且最简单的选择就是 $G_{\mu\nu}$．

??? note "另一条路线：爱因斯坦–希尔伯特作用量"
    以 $x^0=ct$ 为时间坐标，记 $g$ 为度规行列式．不含宇宙学常数的总作用量可写为
    
    $$
    S=\dfrac{c^3}{16\pi G}\int R\sqrt{-g}\,\mathrm d^4x+S_{\mathrm{matter}}.
    $$
    
    在内部取紧支撑的度规变分，边界项消失，驻值条件给出上面的场方程．这里仅列出作用量作为进一步推导的起点．

<span id="53-常见物质理想流体的-t_munu"></span>

### 5.3 理想流体的能动量张量

宇宙学与恒星结构常用「理想流体」：

$$
T^{\mu\nu}=(\rho c^2+p)\dfrac{u^\mu u^\nu}{c^2} + p\,g^{\mu\nu},
$$

其中 $\rho c^2$ 为局部流体静止系中的总能量密度（包含内能），$p$ 为各向同性压强．在局部正交惯性坐标中取 $u^\mu=(c,0,0,0)$，则 $T^{00}=(\rho c^2+p)-p=\rho c^2$，三个空间对角元都等于 $p$．若四速度归一化为 $-1$，则对应的是这里的 $u^\mu/c$．参见 [Menon 讲义的理想流体一节](https://spectrum.troy.edu/gmenon/General%20Relativity%20Lecture%20Notes.pdf#page=57)．

***

## 6. 弱场近似与线性化引力（选学但很实用）

设

$$
g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu},\qquad |h_{\mu\nu}|\ll 1.
$$

在线性近似与合适规范（如 洛伦兹（Lorenz）规范）下，场方程会变成「波动方程」形式，真空中存在引力波解．

### 6.1 线性化方程的标准形（了解即可）

定义迹反转（trace-reversed）扰动

$$
\bar h_{\mu\nu}\equiv h_{\mu\nu}-\frac12\eta_{\mu\nu}h,\qquad h\equiv\eta^{\alpha\beta}h_{\alpha\beta}.
$$

在 洛伦兹 规范

$$
\partial_\mu \bar h^{\mu\nu}=0
$$

下，Einstein 方程线性化为

$$
\boxed{\ \Box\bar h_{\mu\nu}=-\dfrac{16\pi G}{c^4}T_{\mu\nu}\ }\qquad (\Box\equiv-\dfrac{1}{c^2}\partial_t^2+\nabla^2)
$$

真空区 $T_{\mu\nu}=0$ 给出波动方程：$\Box\bar h_{\mu\nu}=0$．

### 6.2 引力波最小图景：TT 规范与应变

对沿 $+z$ 传播的平面引力波，可在横向 - 无迹（TT）规范下写成

$$
ds^2\approx -c^2dt^2 + \left(1+h_+\right)dx^2+\left(1-h_+\right)dy^2+2h_\times dxdy+dz^2,
$$

其中 $h_+,h_\times$ 为两种偏振．它们对应干涉仪（LIGO 类）测到的 **应变**  $h\sim\Delta L/L$．

对于入门最关键的是：在静态弱场、低速下

$$
g_{00}\approx -(1+2\Phi/c^2),\qquad \nabla^2\Phi=4\pi G\rho.
$$

因此广义相对论与牛顿引力在日常尺度高度一致，只在精密实验/强引力处显著．

***

<a id="7-schwarzschild-时空最重要的精确解"></a>

## 7. 史瓦西 时空：最重要的精确解

### 7.1 度规（真空、球对称、静态）

对质量 $M$ 的球对称真空外部，Einstein 方程给出 史瓦西 解：

$$
\boxed{
ds^2=-\left(1-\dfrac{2GM}{rc^2}\right)c^2dt^2
+\left(1-\dfrac{2GM}{rc^2}\right)^{-1}dr^2+r^2(d\theta^2+\sin^2\theta\,d\phi^2)
}
$$

定义 史瓦西 半径

$$
r_s=\dfrac{2GM}{c^2}.
$$

当 $r=r_s$ 时，$g_{tt}$ 变号、$g_{rr}$ 发散（在该坐标系下）．这对应事件视界；更好的坐标（爱丁顿 - 芬克尔斯泰因（Eddington-Finkelstein）（Eddington–Finkelstein）、克鲁斯卡尔（Kruskal））能消除坐标奇点．

### 7.2 静止观测者的引力时间膨胀

对固定 $r,\theta,\phi$ 的静止钟，$dr=d\theta=d\phi=0$，有

$$
d\tau=\sqrt{1-\dfrac{r_s}{r}}\,dt.
$$

因此远处观察者看到近处的钟变慢．

![史瓦西 引力时间膨胀因子](images/schwarzschild_time_dilation_factor.png)

### 7.3 能量与角动量守恒（测地线的第一积分）

取类时运动的轨道平面为赤道面．史瓦西度规不显含 $t$、$\phi$，对应的单位质量能量与角动量守恒，分别为

$$
E\equiv\left(1-\dfrac{r_s}{r}\right)c^2\dfrac{dt}{d\tau},\qquad
L\equiv r^2\dfrac{d\phi}{d\tau}.
$$

在赤道面 $\theta=\pi/2$ 可将测地线化为「一维有效势」问题．

### 7.4 有效势（时类测地线）

在几何单位 $G=c=1$ 下，$r_s=2M$，并可写成

$$
\left(\dfrac{dr}{d\tau}\right)^2+V_{\mathrm{eff}}(r)=E^2,
$$

其中（典型形式）

$$
V_{\mathrm{eff}}(r)=\left(1-\dfrac{2M}{r}\right)\left(1+\dfrac{L^2}{r^2}\right).
$$

![史瓦西 有效势示意](images/schwarzschild_effective_potential.png)

### 7.5 光子球与 ISCO（竞赛很常考的两个半径）

在几何单位 $G=c=1$ 的 史瓦西 时空：

-   **光子球（photon sphere）**：不稳定的圆形光子轨道

    $$
    \boxed{\ r_{\text{ph}}=3M=\dfrac{3}{2}r_s\ }
    $$

-   **最内稳定圆轨道（ISCO，时类）**：稳定圆轨道存在的内边界

    $$
    \boxed{\ r_{\text{ISCO}}=6M=3r_s\ }
    $$

直观理解：越靠近黑洞，时空曲率越强，有效势的「势阱」结构改变，稳定圆轨道会消失．

***

## 8. 经典检验与常用结果（入门必会）

<a id="81-引力红移精确形式schwarzschild"></a>

### 8.1 引力红移（精确形式：史瓦西）

两静止观测者分别在 $r_1$（发射）与 $r_2$（接收，通常更远）处：

$$
\boxed{
\dfrac{\nu_2}{\nu_1}=\sqrt{\dfrac{1-r_s/r_1}{1-r_s/r_2}}
}
$$

当 $r_2\to\infty$：

$$
\dfrac{\nu_\infty}{\nu_r}=\sqrt{1-\dfrac{r_s}{r}}.
$$

### 8.2 光线偏折（弱场近似）

对碰撞参数（impact parameter）$b$，弱场一阶：

$$
\boxed{\ \alpha\approx\dfrac{4GM}{bc^2}\ }
$$

![弱场光线偏折角](images/light_deflection_weak_field.png)

### 8.3 近日点进动（弱场、近开普勒轨道）

椭圆轨道半长轴 $a$、偏心率 $e$，每一周额外进动角

$$
\boxed{\ \Delta\phi\approx\dfrac{6\pi GM}{a(1-e^2)c^2}\ }
$$

<a id="84-shapiro-时间延迟选学"></a>

### 8.4 夏皮罗 时间延迟（选学）

雷达信号掠过质量 $M$ 的天体会产生额外往返时间延迟．对「从 $r_1$ 发出、掠过最近距离 $b$、到 $r_2$ 接收」的几何，弱场近似常见写法为

$$
\boxed{\ \Delta t_{\text{Shapiro}}\approx\dfrac{2GM}{c^3}\ln\left(\dfrac{4r_1 r_2}{b^2}\right)\ }
$$

（不同教材对几何定义略有差异，但共同点是：它随 $GM/c^3$ 线性增长，并含对数项．）

<a id="85-宇宙学一瞥frw-度规与-friedmann-方程选读"></a>

### 8.5 宇宙学一瞥：弗里德曼 - 罗伯逊 - 沃克（Friedmann–Robertson–Walker，FRW）度规与 弗里德曼（Friedmann）方程（选读）

在「大尺度均匀各向同性」的宇宙假设下，度规可写为 FRW 形式：

$$
ds^2=-c^2dt^2+a(t)^2\left[\dfrac{dr^2}{1-kr^2}+r^2(d\theta^2+\sin^2\theta\,d\phi^2)\right],
$$

其中 $a(t)$ 为尺度因子，$k=0,\pm1$ 表示空间曲率符号．

代入 Einstein 方程并取物质为理想流体，可得 弗里德曼 方程（最常用版本）：

$$
\boxed{\ \left(\dfrac{\dot a}{a}\right)^2=\dfrac{8\pi G}{3}\rho-\dfrac{kc^2}{a^2}+\dfrac{\Lambda c^2}{3}\ }
$$

以及加速度方程

$$
\boxed{\ \dfrac{\ddot a}{a}=-\dfrac{4\pi G}{3}\left(\rho+\dfrac{3p}{c^2}\right)+\dfrac{\Lambda c^2}{3}\ }
$$

并由 $\nabla_\mu T^{\mu\nu}=0$ 得到连续性方程

$$
\dot\rho+3\dfrac{\dot a}{a}\left(\rho+\dfrac{p}{c^2}\right)=0.
$$

***

## 9. 例题（含全过程推导与计算）

### 例题 1：用弱场近似估算地球表面与高空的引力红移

已知地球半径 $R\approx 6.37\times 10^6\,\text{m}$，质量 $M\approx 5.97\times 10^{24}\,\text{kg}$．在高度 $h\ll R$ 处的钟与地面钟相比，频率相对变化 $\Delta\nu/\nu$ 约为多少？

**解：**

弱场中

$$
\dfrac{\Delta\nu}{\nu}\approx-\dfrac{\Delta\Phi}{c^2}.
$$

地球引力势（取无穷远为 0）为 $\Phi(r)=-GM/r$，因此

$$
\Delta\Phi=\Phi(R+h)-\Phi(R)=-\dfrac{GM}{R+h}+\dfrac{GM}{R}.
$$

当 $h\ll R$，用展开

$$
\dfrac{1}{R+h}\approx\dfrac{1}{R}\left(1-\dfrac{h}{R}\right),
$$

得

$$
\Delta\Phi\approx -\dfrac{GM}{R}\left(1-\dfrac{h}{R}\right)+\dfrac{GM}{R}=\dfrac{GM}{R^2}h=gh.
$$

所以

$$
\boxed{\ \dfrac{\Delta\nu}{\nu}\approx-\dfrac{gh}{c^2}\ }
$$

若取 $h=1000\,\text{m}$、$g\approx 9.8\,\text{m/s}^2$，则

$$
\left|\dfrac{\Delta\nu}{\nu}\right|\approx\dfrac{9.8\times 1000}{(3.0\times 10^8)^2}\sim 1.1\times 10^{-13}.
$$

**结论：** 千米量级高度差带来 $10^{-13}$ 量级的频移（原子钟可测）．

***

<a id="例题-2schwarzschild-时空中的静止钟差精确公式"></a>

### 例题 2：史瓦西 时空中的静止钟差（精确公式）

在 史瓦西 外部时空中，两只静止钟分别位于 $r_1$ 与 $r_2$（$r_2>r_1>r_s$）．若远处坐标时间过了 $\Delta t$，两钟的固有时分别为多少？两者比值？

**解：**

静止钟有 $dr=d\theta=d\phi=0$，于是

$$
d\tau=\sqrt{1-\dfrac{r_s}{r}}\,dt.
$$

积分得到

$$
\Delta\tau(r)=\sqrt{1-\dfrac{r_s}{r}}\,\Delta t.
$$

所以

$$
\boxed{\ \dfrac{\Delta\tau_1}{\Delta\tau_2}=\sqrt{\dfrac{1-r_s/r_1}{1-r_s/r_2}}\ }
$$

与引力红移公式一致（频率与时间尺度互为倒数）．

***

### 例题 3：弱场光线偏折（给出标准推导骨架）

证明在弱场近似下，掠过质量 $M$ 的光线偏折角为 $\alpha\approx\dfrac{4GM}{bc^2}$．

**解题思路骨架：**

1.  弱场近似度规（各向同性形式）可写为

$$
ds^2\approx-(1+2\Phi/c^2)c^2dt^2+(1-2\Phi/c^2)(dx^2+dy^2+dz^2),\quad \Phi=-\dfrac{GM}{r}.
$$

2.  对光线 $ds^2=0$，可得到等效「折射率」

$$
n(r)\approx 1-\dfrac{2\Phi}{c^2}=1+\dfrac{2GM}{rc^2}.
$$

3.  用几何光学近似（费马原理）

$$
\delta\int n\,dl=0
$$

令光从左向右，未扰动轨迹为 $y=b>0$，质量位于原点．对 $\int n(x,y)\sqrt{1+y'^2}\,\mathrm dx$ 取驻值，小偏角下有 $\mathrm d(ny')/\mathrm dx\approx\partial_y n$．远处 $n\to1$，一阶近似下沿未偏折路径积分，得到有符号的斜率变化

$$
\begin{aligned}
\Delta y'&\approx-\dfrac{2GMb}{c^2}\int_{-\infty}^{+\infty}
\dfrac{\mathrm dx}{(x^2+b^2)^{3/2}}\\
&=-\dfrac{2GM}{bc^2}
\left[\dfrac{x}{\sqrt{x^2+b^2}}\right]_{-\infty}^{+\infty}
=-\dfrac{4GM}{bc^2}.
\end{aligned}
$$

负号表示光线向质量所在的一侧弯折．偏折角大小为 $\alpha\approx|\Delta y'|=4GM/(bc^2)$，要求 $GM/(bc^2)\ll1$．

***

### 例题 4：近日点进动公式（从有效势到近似解）

给出椭圆轨道的相对论修正导致的每周进动

$$
\Delta\phi\approx\dfrac{6\pi GM}{a(1-e^2)c^2}.
$$

**推导要点：**

1.  对 史瓦西 测地线，可得到轨道方程的近似形式（令 $u=1/r$）

$$
\dfrac{d^2u}{d\phi^2}+u=\dfrac{GM}{L^2}+3\dfrac{GM}{c^2}u^2.
$$

2.  把 $3\frac{GM}{c^2}u^2$ 视为小扰动，设开普勒解

$$
u_0=\dfrac{GM}{L^2}(1+e\cos\phi).
$$

3.  扰动会把角频率从 1 改成 $1-\delta$，使得一周后相位多走

$$
\Delta\phi\approx 2\pi\delta=\dfrac{6\pi GM}{a(1-e^2)c^2}.
$$

（竞赛层面通常要求记结论并能解释「为何是小扰动导致的频率偏移」．）

***

<a id="例题-5求-schwarzschild-的光子球半径与-isco-半径"></a>

### 例题 5：求 史瓦西 的光子球半径与 ISCO 半径

在几何单位 $G=c=1$ 下，证明 史瓦西 时空中光子的圆轨道半径为 $r=3M$，时类最内稳定圆轨道半径为 $r=6M$．

**解（思路 + 关键步骤）：**

1.  对赤道面运动，利用守恒量可把径向运动写成

$$
\left(\dfrac{dr}{d\lambda}\right)^2+V_{\text{eff}}(r)=E^2.
$$

2.  **圆轨道条件**：$r=\text{常数}$ 意味着

$$
\dfrac{dr}{d\lambda}=0\quad\Rightarrow\quad V_{\text{eff}}(r)=E^2,
$$

且要「保持在圆轨道上」还需

$$
\dfrac{dV_{\text{eff}}}{dr}=0.
$$

3.  **光子（零质量）** 的有效势（形式上）为

$$
V_{\text{eff}}^{(\text{null})}(r)=\left(1-\dfrac{2M}{r}\right)\dfrac{L^2}{r^2}.
$$

固定非零角动量 $L$ 求导，得 $V'=2L^2(3M-r)/r^4$，所以 $r=3M$ 是极大值点，光子圆轨道不稳定．类光运动用仿射参数，不能用固有时．

**类时圆轨道** 以下取 $\lambda=\tau$，$L$ 为单位质量角动量．检验径向扰动时要保持 $L$ 不变．若先把圆轨道的 $L$ 写成半径的函数再求导，比较的就成了不同角动量的轨道．从第 7.4 节的有效势出发，

$$
\begin{aligned}
V'&=\dfrac{2M}{r^2}-\dfrac{2L^2}{r^3}
+\dfrac{6ML^2}{r^4},\\
V''&=-\dfrac{4M}{r^3}+\dfrac{6L^2}{r^4}
-\dfrac{24ML^2}{r^5}.
\end{aligned}
$$

令 $V'=0$ 得 $L^2=Mr^2/(r-3M)$，故类时圆轨道要求 $r>3M$．代回已求出的二阶导数，有

$$
V''\big|_{\mathrm{circ}}=\dfrac{2M(r-6M)}{r^3(r-3M)} .
$$

径向方程为 $\ddot r=-V'/2$，在邻近圆轨道的非零径向速度处可对能量式求导得到，再由连续性延拓至转向点．对小扰动 $\delta r$ 线性化得到 $\delta\ddot r=-V''\delta r/2$．因此 $r>6M$ 有回复作用，$3M<r<6M$ 扰动会增长．$r_{\mathrm{ISCO}}=6M$ 是二者之间的临界半径．

***

### 例题 6：径向自由落体到达视界需要多少固有时？坐标时间会怎样？

考虑从 $r=r_0$（静止释放）径向下落到 $r=r_s$．定性说明：

-   自由落体者的固有时 $\tau$ 是否有限？
-   远处静止观察者的坐标时间 $t$ 是否有限？

**解（定性 + 关键结论）：**

1.  对下落者，$\tau$ 是沿世界线积分得到的真实物理时间．
2.  在 史瓦西 坐标下，$t$ 在靠近 $r_s$ 时会出现对数发散（这是坐标效应）．
3.  结论：

-   **固有时有限**：自由落体者在有限 $\tau$ 内穿过视界．
-   **坐标时间发散**：远处观察者用 $t$ 描述会看到物体「永远接近但不穿过」视界．

（若需要具体积分表达式，可在后续补充「径向测地线第一积分」并做积分计算．）

***

### 例题 7：掠日光线偏折角的数量级估算

取 $b\approx R_\odot\approx 7.0\times10^8\,\text{m}$，$M\approx M_\odot\approx2.0\times10^{30}\,\text{kg}$．

**解：**

$$
\alpha\approx\dfrac{4GM}{bc^2}.
$$

代入 $G\approx6.67\times10^{-11}$、$c\approx3.0\times10^8$，得

$$
\alpha\sim\dfrac{4\times 6.67\times10^{-11}\times2.0\times10^{30}}{7.0\times10^8\times (3.0\times10^8)^2}
\sim 8.5\times10^{-6}\,\text{rad}.
$$

换算为角秒（$1\,\text{rad}\approx 206265\,\text{arcsec}$）：

$$
\alpha\sim 1.75\,\text{arcsec}.
$$

这就是经典的「掠日偏折约 1.75 角秒」．

***

### 例题 8：水星近日点进动的数量级估算

已知水星轨道参数（可查表）：半长轴 $a\approx5.79\times10^{10}\,\text{m}$，偏心率 $e\approx0.206$，太阳质量 $M\approx M_\odot$．估算每周进动角．

**解：**

$$
\Delta\phi\approx\dfrac{6\pi GM}{a(1-e^2)c^2}.
$$

代入数值可得每一周（每绕太阳一圈）约 $\sim 5\times10^{-7}\,\text{rad}$ 量级，对应约 $0.1\,\text{arcsec}$ 量级．累积到每世纪（约 415 圈）即得到著名的 $\sim 43\,\text{arcsec/century}$．

***

## 10. 习题（含提示/答案要点）

配套自测第 4 题考查如何选取作用量．先独立写出变分时允许改变的路径，再用 [类光曲线的反例](#geodesic-erratum) 核对每次约分的条件．

### 10.1 基础题

1.  证明：在局部惯性系中，某点可令 $\Gamma^{\rho}_{\ \mu\nu}=0$，但一般不能令 $\partial_\sigma g_{\mu\nu}=0$ 同时在邻域处处为 0．
2.  设弱场度规 $g_{00}=-(1+2\Phi/c^2)$，证明静止钟的频移满足 $\Delta\nu/\nu\approx-\Delta\Phi/c^2$．
3.  写出理想流体 $T^{\mu\nu}$，在流体静止系核对能量密度和压强．若两者单位不一致，回看 [四速度归一化](#53-常见物质理想流体的-t_munu)．

### 10.2 计算题（更贴近竞赛/考题）

1.  **黑洞视界尺度估算**：太阳质量 $M_\odot\approx 2.0\times 10^{30}\,\text{kg}$，求 $r_s$ 的数量级．

-   答案要点：$r_s=2GM/c^2\approx 3\,\text{km}$．

2.  **引力时间膨胀**：若某天体 $r_s=10\,\text{km}$，在 $r=40\,\text{km}$ 静止的钟相对于无穷远的钟慢多少？

-   提示：$d\tau/dt=\sqrt{1-r_s/r}$．

3.  **光偏折角数值**：太阳半径 $R_\odot\approx 7.0\times 10^8\,\text{m}$，质量 $M_\odot$，估算掠日光线偏折角．

-   提示：$\alpha\approx 4GM/(bc^2)$，取 $b\approx R_\odot$．

4.  **光子球数值**：对某黑洞 $r_s=30\,\text{km}$，求光子球半径 $r_{\text{ph}}$ 与 ISCO 半径 $r_{\text{ISCO}}$．

-   答案要点：$r_{\text{ph}}=\tfrac{3}{2}r_s$，$r_{\text{ISCO}}=3r_s$．

5.  **引力波应变量级**：若某引力波通过地球时的应变 $h\sim10^{-21}$，LIGO 级别的臂长 $L\sim4\,\text{km}$，估算长度变化 $\Delta L$．

-   答案要点：$\Delta L\sim hL\sim 4\times10^{-18}\,\text{m}$．

***

## 11. 用 Python 复现/绘制示意图（可选）

本文插图由 Python 生成并保存在 `docs/modern/images/`：

-   `schwarzschild_time_dilation_factor.png`
-   `schwarzschild_effective_potential.png`
-   `light_deflection_weak_field.png`

??? note "示例代码（生成弱场光偏折图）"
    ```python
    import numpy as np
    import matplotlib.pyplot as plt
    
    M = 1.0
    b = np.linspace(40.0, 800.0, 800)
    alpha = 4 * M / b
    plt.plot(b, alpha)
    plt.xlabel(r"$b/M$")
    plt.ylabel(r"$\alpha\;\mathrm{(rad)}$")
    plt.title(r"弱场近似：$\alpha \approx 4M/b$")
    plt.grid(True, alpha=0.25)
    plt.show()
    ```

***

## 参考与延伸阅读

-   Misner, Thorne, Wheeler,*Gravitation*（体系最全，但很厚）
-   Schutz,*A First Course in General Relativity*（入门友好）
-   Carroll,*Spacetime and Geometry*（现代写法，推导清晰）
