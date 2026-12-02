---
title: 级数展开与奇点
assessments:
  - placement: footer
    set: math.complex-analysis.integrals-series
status: review
author: Physics Learning Wiki Team
description: 用柯西积分公式展开泰勒和洛朗级数，确定收敛区域，再用负幂项分类孤立奇点．
page_id: math.complex-analysis.series-expansion
---

<a id="级数展开与奇点"></a>

## 泰勒级数与洛朗级数 {#物理问题引入当函数遭遇奇点时会发生什么}

展开 $1/(1+z^2)$ 时，原点的泰勒级数只在 $|z|<1$ 内收敛，因为分母在 $z=\pm i$ 为零．要在 $i$ 附近展开，就可以把 $i$ 排除在定义域外，从而允许展开式出现 $(z-i)^{-1}$ 这样的负次幂．这种展开称为洛朗级数，其中的负一次幂系数直接用于[计算留数](residue-methods.md)．

***

## 1. 复数项级数与等比级数基石

### 1.1 复数列极限与级数绝对收敛

设复数列 $z_n = x_n + i y_n$．$z_n$ 收敛于极限 $z_0 = x_0 + i y_0$ 的充分必要条件是其实部与虚部实数列同时收敛：

$$
\lim_{n \to \infty} x_n = x_0 \quad \text{且} \quad \lim_{n \to \infty} y_n = y_0
$$

对于无穷复数项级数 $\sum_{n=1}^\infty z_n$：

-   若正项实级数 $\sum_{n=1}^\infty |z_n|$ 收敛，则称复级数 $\sum_{n=1}^\infty z_n$  **绝对收敛**；
-   绝对收敛的复数项级数可以交换求和项的次序．下文的幂级数在收敛圆内局部一致收敛，可以逐项求导或积分．

### 1.2 几何级数（等比级数）：一切级数展开的母体

考察无穷复等比级数 $\sum_{k=0}^\infty z^k$．其前 $n$ 项部分和为：

$$
S_n = 1 + z + z^2 + \dots + z^n = \dfrac{1 - z^{n+1}}{1 - z} \quad (z \neq 1)
$$

当 $|z| < 1$ 时，$|z^{n+1}| = |z|^{n+1} \to 0$；当 $|z| \ge 1$ 时通项不趋于 0 发散．因此：

$$
\sum_{k=0}^\infty z^k = \dfrac{1}{1 - z} \quad (|z| < 1)
$$

此公式是后续推导泰勒定理、洛朗定理与部分分式展开不可替代的代数核．

***

<a id="2-泰勒展开定理-taylors-theorem"></a>

## 2. 泰勒展开定理（Taylor's Theorem）

### 2.1 定理陈述与柯西核展开证明

**定理**：设函数 $f(z)$ 在以 $z_0$ 为中心、半径为 $R$ 的圆域 $D: |z - z_0| < R$ 内全纯解析，则在此圆域内 $f(z)$ 可以唯一地展开为收敛的幂级数：

$$
f(z) = \sum_{n=0}^\infty c_n (z - z_0)^n
$$

其中展开系数由高阶柯西积分公式唯一确定：

$$
c_n = \dfrac{f^{(n)}(z_0)}{n!} = \dfrac{1}{2\pi i} \oint_C \dfrac{f(\zeta)}{(\zeta - z_0)^{n+1}}\mathrm{d}\zeta \quad (n = 0, 1, 2, \dots)
$$

其中围道 $C$ 为圆域内围绕 $z_0$ 逆时针一周的任意简单闭曲线．

**严密证明**：  
在圆盘内任取一点 $z = z_0 + \xi$（满足 $|\xi| < R$）．作同心圆周围道 $C: |\zeta - z_0| = r$（使得 $|\xi| < r < R$）．由柯西积分公式：

$$
f(z_0 + \xi) = \dfrac{1}{2\pi i} \oint_C \dfrac{f(\zeta)}{\zeta - (z_0 + \xi)}\mathrm{d}\zeta = \dfrac{1}{2\pi i} \oint_C \dfrac{f(\zeta)}{(\zeta - z_0)\left[1 - \dfrac{\xi}{\zeta - z_0}\right]}\mathrm{d}\zeta
$$

在围道 $C$ 上，$\left|\dfrac{\xi}{\zeta - z_0}\right| = \dfrac{|\xi|}{r} < 1$，利用几何级数核公式展开：

$$
\dfrac{1}{1 - \dfrac{\xi}{\zeta - z_0}} = \sum_{n=0}^\infty \left(\dfrac{\xi}{\zeta - z_0}\right)^n = \sum_{n=0}^\infty \dfrac{\xi^n}{(\zeta - z_0)^n}
$$

代入积分号并由于一致收敛性交换求和与积分次序：

$$
f(z_0 + \xi) = \sum_{n=0}^\infty \xi^n \left[\dfrac{1}{2\pi i} \oint_C \dfrac{f(\zeta)}{(\zeta - z_0)^{n+1}}\mathrm{d}\zeta\right]
$$

方括号内的积分正是高阶导数推广公式定义的 $\frac{f^{(n)}(z_0)}{n!}$，即证得：

$$
f(z_0 + \xi) = \sum_{n=0}^\infty \dfrac{f^{(n)}(z_0)}{n!} \xi^n
$$

### 2.2 收敛半径的几何意义

给定展开中心 $z_0$，泰勒级数的收敛半径等于函数可以解析延拓到的最大同心开圆盘的半径．例如，对有理函数先约去可消去的分母因子，再量出 $z_0$ 到最近极点的距离，就能求出收敛半径．

例如函数 $f(z) = \frac{1}{1 + z^2}$：

-   奇点位于分母零点 $1 + z^2 = 0 \implies z = \pm i$；
-   以原点 $z_0 = 0$ 为中心展开，距离最近奇点的距离为 $R = |i - 0| = 1$；
-   当 $|z| < 1$ 时：$\frac{1}{1 + z^2} = \sum_{n=0}^\infty (-z^2)^n = 1 - z^2 + z^4 - z^6 + \dots$．即使实函数在 $x=1$ 有定义，代入级数后所得的各项也会在 $1$ 和 $-1$ 之间交替，所以级数在这一点发散．

***

## 3. 初等超越函数的泰勒展开技巧

在物理实战中，极少通过直接计算 $n$ 阶微商来求泰勒级数，通常采用 **逐项求导、逐项积分与间接代换**．

???+ example "经典初等函数展开精选"
    1.  用逐项积分展开 $\operatorname{Log}\big[(1+z)/(1-z)\big]$．当 $|z|<1$ 时，$(1+z)/(1-z)$ 的实部为 $(1-|z|^2)/|1-z|^2>0$，所以可以选取[对数主支](analytic-continuation-and-branches.md#logarithm-branches)．
    
        $$
        \dfrac{\mathrm{d}}{\mathrm{d}z}\left[\ln\dfrac{1+z}{1-z}\right] = \dfrac{1}{1+z} + \dfrac{1}{1-z} = \dfrac{2}{1 - z^2} = 2\sum_{n=0}^\infty z^{2n} \quad (|z| < 1)
        $$
    
        逐项从 0 到 $z$ 积分，并由 $\ln 1 = 0$ 得：
    
        $$
        \ln\dfrac{1+z}{1-z} = 2\sum_{n=0}^\infty \dfrac{z^{2n+1}}{2n+1} = 2\left(z + \dfrac{z^3}{3} + \dfrac{z^5}{5} + \dots\right) \quad (|z| < 1)
        $$
    
    2.  **有理分式负二阶幂 $\frac{1}{(1-z)^2}$ 逐项微分**：
    
        $$
        \dfrac{1}{(1-z)^2} = \dfrac{\mathrm{d}}{\mathrm{d}z}\left(\dfrac{1}{1-z}\right) = \dfrac{\mathrm{d}}{\mathrm{d}z}\sum_{n=0}^\infty z^n = \sum_{n=1}^\infty n z^{n-1} = \sum_{n=0}^\infty (n+1)z^n \quad (|z| < 1)
        $$
    
    3.  **双曲函数 $\sinh z, \cosh z$ 级数**：
        由 $\sinh z = -i\sin(iz)$ 与 $\cosh z = \cos(iz)$：
    
        $$
        \sinh z = \sum_{n=0}^\infty \dfrac{z^{2n+1}}{(2n+1)!} = z + \dfrac{z^3}{3!} + \dfrac{z^5}{5!} + \dots, \quad \cosh z = \sum_{n=0}^\infty \dfrac{z^{2n}}{(2n)!} = 1 + \dfrac{z^2}{2!} + \dfrac{z^4}{4!} + \dots
        $$

***

<a id="4-洛朗展开定理-laurents-theorem"></a>

## 4. 洛朗展开定理（Laurent's Theorem）

### 4.1 定理陈述与主部分解

**定理**：设函数 $f(z)$ 在以 $z_0$ 为中心的同心圆环域 $D: R_1 < |z - z_0| < R_2$（$0 \le R_1 < R_2 \le \infty$）内全纯解析，则在此圆环域内 $f(z)$ 可以展开为包含正、负所有整数次幂的双边幂级数：

$$
f(z) = \sum_{n=-\infty}^{+\infty} c_n (z - z_0)^n
$$

其中各项系数由如下闭路积分唯一确定：

$$
c_n = \dfrac{1}{2\pi i} \oint_C \dfrac{f(\zeta)}{(\zeta - z_0)^{n+1}}\mathrm{d}\zeta \quad (n = 0, \pm 1, \pm 2, \dots)
$$

积分围道 $C$ 为圆环域内围绕 $z_0$ 逆时针一周的任意简单闭曲线．

洛朗级数可按幂次正负分为两部分．

$$
f(z) = \underbrace{\sum_{n=0}^\infty a_n (z - z_0)^n}_{\text{解析部分（正规部 / 泰勒部）}} + \underbrace{\sum_{k=1}^\infty \dfrac{b_k}{(z - z_0)^k}}_{\text{主要部分（主部 / 奇点部）}}
$$

-   **解析部分**：包含所有非负幂次，由外圆周边界上的值贡献，在全开圆盘 $|z - z_0| < R_2$ 内解析；
-   **主要部分**：包含所有负幂次，在 $|z-z_0|>R_1$ 内解析．当 $R_1=0$ 时，可以用主部判断 $z_0$ 的奇点类型．

***

## 5. 同心圆环区域洛朗展开经典实战

求洛朗级数时要先标出圆环的内外半径，因为这会限制等比展开所用的比值．

### 5.1 基础范式：有理分式展开

以 $f(z) = \dfrac{1}{(z-1)(z-2)}$ 为例，奇点为 $z = 1$ 和 $z = 2$．以原点 $z_0 = 0$ 为中心，复平面被这两个奇点自然分割为三个互不相交的同心圆环区域：

```mermaid
flowchart LR
    A["区域 I: |z| < 1<br/>（中心圆盘）"] --> B["区域 II: 1 < |z| < 2<br/>（同心圆环域）"] --> C["区域 III: |z| > 2<br/>（外围包含无穷远点域）"]
```

部分分式分解：$f(z) = \dfrac{1}{z-2} - \dfrac{1}{z-1}$．

1.  **在圆盘 $|z| < 1$ 内**（两项变量模长均小于 1）：

    $$
    f(z) = -\dfrac{1}{2}\dfrac{1}{1 - \dfrac{z}{2}} + \dfrac{1}{1 - z} = -\dfrac{1}{2}\sum_{n=0}^\infty \left(\dfrac{z}{2}\right)^n + \sum_{n=0}^\infty z^n = \sum_{n=0}^\infty \left(1 - \dfrac{1}{2^{n+1}}\right) z^n \quad (\text{纯正幂次泰勒级数})
    $$

2.  **在圆环域 $1 < |z| < 2$ 内**（$|z| < 2 \implies |z/2| < 1$；$|z| > 1 \implies |1/z| < 1$）：

    $$
    f(z) = -\dfrac{1}{2}\dfrac{1}{1 - \dfrac{z}{2}} - \dfrac{1}{z}\dfrac{1}{1 - \dfrac{1}{z}} = -\sum_{n=0}^\infty \dfrac{z^n}{2^{n+1}} - \sum_{n=0}^\infty \dfrac{1}{z^{n+1}} = -\sum_{n=-\infty}^{-1} z^n - \sum_{n=0}^\infty \dfrac{z^n}{2^{n+1}} \quad (\text{双边洛朗级数})
    $$

3.  **在外域 $|z| > 2$ 内**（两项均满足 $|1/z| < 1/2 < 1$）：

    $$
    f(z) = \dfrac{1}{z}\dfrac{1}{1 - \dfrac{2}{z}} - \dfrac{1}{z}\dfrac{1}{1 - \dfrac{1}{z}} = \sum_{n=0}^\infty \dfrac{2^n}{z^{n+1}} - \sum_{n=0}^\infty \dfrac{1}{z^{n+1}} = \sum_{n=1}^\infty \dfrac{2^{n-1} - 1}{z^n} \quad (\text{纯负幂次洛朗级数})
    $$

***

### 5.2 进阶范式：斐波那契（Fibonacci）生成函数在三个同心区域的展开

斐波那契数列定义为 $F_0 = 0, F_1 = 1, F_n = F_{n-1} + F_{n-2}$，其生成函数定义为 $F(z) = \sum_{n=0}^\infty F_n z^n$．  
由递推关系易求出其解析闭合解为：

$$
F(z) = \dfrac{z}{1 - z - z^2}
$$

分母零点给出黄金分割特征根：$1 - z - z^2 = 0 \implies z_1 = \dfrac{\sqrt{5}-1}{2} \approx 0.618$，$z_2 = -\dfrac{\sqrt{5}+1}{2} \approx -1.618$．  
模长分别为 $r_1 = \frac{\sqrt{5}-1}{2}$ 和 $r_2 = \frac{\sqrt{5}+1}{2}$．以此两圆为界，复平面划分为三个区域：

1.  **包含原点的圆盘区域 $|z| < \dfrac{\sqrt{5}-1}{2}$**：

    $$
    F(z) = \sum_{n=0}^\infty F_n z^n = z + z^2 + 2z^3 + 3z^4 + 5z^5 + \dots \quad (\text{标准泰勒展开})
    $$

2.  **中间圆环域 $\dfrac{\sqrt{5}-1}{2} < |z| < \dfrac{\sqrt{5}+1}{2}$**：  
    利用部分分式分解：$F(z) = \dfrac{1}{\sqrt{5}}\left(\dfrac{1}{1 - \frac{1+\sqrt{5}}{2}z} - \dfrac{1}{1 - \frac{1-\sqrt{5}}{2}z}\right)$．  
    对第一项按 $1/z$ 展开，对第二项按 $z$ 展开：

    $$
    F(z) = -\dfrac{1}{\sqrt{5}}\left[\sum_{n=1}^\infty \left(\dfrac{\sqrt{5}-1}{2}\right)^n \dfrac{1}{z^n} + \sum_{n=0}^\infty \left(\dfrac{1-\sqrt{5}}{2}\right)^n z^n\right] \quad (\text{双边洛朗展开})
    $$

3.  **包含无穷远点的外部区域 $|z| > \dfrac{\sqrt{5}+1}{2}$**：  
    此时 $|-1/z|<(\sqrt5-1)/2$，所以可以把中心圆盘的级数用于 $F(-1/z)$．直接代入有理式可得 $F(z)=F(-1/z)$，因此外域的系数为 $(-1)^n F_n$．

    $$
    F(z) = \sum_{n=1}^\infty (-1)^n \dfrac{F_n}{z^n} = -\dfrac{1}{z} + \dfrac{1}{z^2} - \dfrac{2}{z^3} + \dfrac{3}{z^4} - \dfrac{5}{z^5} + \dots
    $$

***

<a id="6-数理特殊函数母函数与洛朗级数"></a>

## 6. 数理特殊函数生成函数与洛朗级数

分离变量求解柱坐标下的波动方程时，径向方程的一组解由第一类贝塞尔函数 $J_n(x)$ 给出．这些函数可以同时写成下面这个洛朗级数的系数．

$$
g(x, t) = \exp\left[\dfrac{x}{2}\left(t - \dfrac{1}{t}\right)\right] = \sum_{n=-\infty}^{+\infty} J_n(x) t^n
$$

在此生成函数中：

-   复变量 $t$ 在去心复平面 $0 < |t| < \infty$ 上解析；
-   它的全部正幂次与负幂次洛朗展开系数，**天然就是各阶整数阶贝塞尔函数 $J_n(x)$**！  
    由洛朗展开系数公式：

$$
J_n(x) = \dfrac{1}{2\pi i} \oint_C \dfrac{\exp\left[\dfrac{x}{2}\left(t - \dfrac{1}{t}\right)\right]}{t^{n+1}}\mathrm{d}t
$$

取围绕原点的单位圆 $t = e^{i\theta}$：

$$
t - \dfrac{1}{t} = e^{i\theta} - e^{-i\theta} = 2i\sin\theta, \quad \mathrm{d}t = i e^{i\theta}\mathrm{d}\theta
$$

代入立即直接导出著名且极其难以由实微积分证明的 **贝塞尔积分表达式**：

$$
J_n(x) = \dfrac{1}{2\pi} \int_0^{2\pi} e^{i(x\sin\theta - n\theta)}\mathrm{d}\theta = \dfrac{1}{\pi} \int_0^\pi \cos(n\theta - x\sin\theta)\mathrm{d}\theta
$$

***

## 7. 奇点的严格分类体系

先检查 $f$ 是否在某个完整的去心圆盘内解析，因为只有这时才能用洛朗展开给中心的奇点分类．

<a id="71-非孤立奇点-non-isolated-singularity"></a>

### 7.1 非孤立奇点（Non-isolated Singularity）

若在 $z_0$ 点的任意开邻域内，总包含除 $z_0$ 以外的其它奇点，则称 $z_0$ 为非孤立奇点．

-   **典型范例**：函数 $f(z) = \dfrac{1}{\sin(1/z)}$ 的奇点为分母零点 $1/z = n\pi \implies z_n=1/(n\pi)$（$n\in\mathbb Z\setminus\{0\}$）．由于 $z_n\to0$，每个以原点为中心的圆盘里都有极点．因此原点是**非孤立奇点**．

<a id="72-三大类孤立奇点-isolated-singularities"></a>

### 7.2 三大类孤立奇点（Isolated Singularities）

若存在 $r > 0$，使得在去心邻域 $0 < |z - z_0| < r$ 内函数处处全纯解析，则称 $z_0$ 为孤立奇点．  
根据其在去心邻域内洛朗展开的 **主要部分（负幂次项）**，分为如下三类：

| 类型 | 洛朗主部 | 邻域内的行为 | 例子 |
| --- | --- | --- | --- |
| 可去奇点 | 所有负幂系数为零 | 极限有限，按极限值补定义后解析 | $\sin z/z$ 在原点可补定义为 $1$ |
| $m$ 阶极点 | 只有有限个负幂项，最低为 $-m$ 次 | $\lvert f(z)\rvert\to\infty$，且 $1/f$ 补定义后有 $m$ 阶零点 | $1/(z-z_0)^m$ 在 $z_0$ 有 $m$ 阶极点 |
| 本性奇点 | 有无穷多个非零负幂项 | 复极限不存在．在任意小的去心邻域内，除至多一个值外，每个复数都能取到无穷多次（皮卡大定理） | $e^{1/z}=1+1/z+1/(2!z^2)+\cdots$ 在原点有本性奇点 |

可去奇点也可以用有界性判断．如果 $f$ 在某个去心邻域内解析且有界，就可以给中心补上函数值，使函数在中心也解析．

对数或平方根的分支在割线两侧会给出不同的极限．如果分支点附近无法选出一个定义在完整去心圆盘上的解析分支，就不能用这张表给它分类．可在[平方根绕行与复对数分支](analytic-continuation-and-branches.md)中检查这一点．

***

## 8. 扩充复平面、黎曼球面与无穷远点

<a id="81-黎曼球面与极射赤平投影"></a>

### 8.1 黎曼球面与球极投影（极射赤平投影）

为了对复平面上「无限远」的行为进行统一数学刻画，引入一个理想元素「无穷远点」记为 $\infty$，构成 **扩充复平面** $\bar{\mathbb{C}} = \mathbb{C} \cup \{\infty\}$．

可以用球极投影把无穷远点和有限点放在同一个几何图像里．这样得到的球面称为黎曼球面（Riemann sphere）．

-   将一个单位球面切于复平面原点（球面南极 $S$）；
-   球面的最顶端为北极 $N$；
-   连接复平面上的点 $z$ 与北极 $N$，直线和球面的另一个交点就是 $z$ 所对应的点 $P$．
-   当 $|z| \to \infty$ 时，连线无限趋向于水平切线，交点 $P$ 无限逼近北极 $N$．
-   **北极 $N$ 严格对应扩充复平面的无穷远点 $\infty$**！整个复平面被无缝「紧致化」为一个闭合的二维紧致黎曼曲面（二维流形 $S^2$）．

### 8.2 无穷远点奇性判别法则

在物理计算中，判别函数在无穷远点 $z = \infty$ 的性态，统一采用 **坐标反演变换**：

$$
z = \dfrac{1}{t}
$$

定义变换后的辅助函数：

$$
g(t) = f\left(\dfrac{1}{t}\right)
$$

-   若 $g(t)$ 在 $t = 0$ 处解析（或可去奇点），则称 $f(z)$ 在 $z = \infty$ 处解析；
-   若 $g(t)$ 在 $t = 0$ 处有 $m$ 阶极点（或本性奇点），则称 $f(z)$ 在 $z = \infty$ 处有相应极点（或本性奇点）．

例如：多项式 $P(z) = a_m z^m + \dots + a_0$ 在 $z = \infty$ 处具有 $m$ 阶极点；超越函数 $e^z = \sum \frac{z^n}{n!}$ 在 $z = \infty$ 处具有 **本性奇点**．

***

## 9. 学习衔接

-   **上一节**：柯西积分定理与柯西积分公式，参见 [复变积分与柯西定理](./contour-integrals.md)；
-   [留数定理与实积分计算](residue-calculus.md)用洛朗级数的负一次幂项求闭路积分．
-   [解析延拓与分支](analytic-continuation-and-branches.md#analytic-continuation)说明如何用重叠区域上的泰勒展开延拓解析函数．

***

## 知识小测与巩固练习 {#practice}

??? note "补充说明"
    课后核心技能自测点
    
    1.  函数 $f(z) = \frac{1}{\cos z}$ 在复平面上有哪些奇点？它们是何种类型的奇点？
    2.  写出 $f(z) = z^2 e^{1/z}$ 在 $0 < |z| < \infty$ 内的洛朗级数，指出其主要部分并在 $z=0$ 处的奇点类型．
    3.  函数 $f(z) = \frac{z}{z^2-4}$ 在区域 $1 < |z-1| < 3$ 内能否展开为洛朗级数？收敛边界由什么决定？
