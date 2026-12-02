---
title: 留数定理与实积分计算
assessments:
  - placement: footer
    set: math.complex-analysis.residue-physics
status: review
author: Physics Learning Wiki Team
description: 从洛朗展开求留数，选取实积分的围道并估计圆弧贡献，再用留数计算反常积分及傅里叶积分．
page_id: math.complex-analysis.residue-calculus
---

<a id="留数定理与实积分计算"></a>

## 从实轴积分到闭合围道 {#物理问题引入如何用复数绕道解决算不出来的实积分}

要计算 $\int_{-\infty}^{\infty}\cos(kx)/(x^2+a^2)\,\mathrm dx$，可以把余弦写成 $e^{ikx}$ 的实部，再把 $x$ 换成复变量 $z$．当 $k>0$ 时，指数因子在上半平面衰减，所以可以在实轴上方补一段圆弧．只要圆弧的积分趋于零，就能用闭路积分求原来的实积分．留数定理把闭路积分化成极点附近的系数之和．

如果需要复习怎样判断极点的实际阶数，可以先读[求留数：方法选择与计算](residue-methods.md)．

***

## 1. 留数的定义与计算 {#1-留数的诞生哲学与计算工具箱}

<a id="11-留数-residue-诞生的代数直觉"></a>

<a id="11-留数&#114;esidue-诞生的代数直觉"></a>

### 1.1 洛朗系数与留数

设 $z_0$ 为函数 $f(z)$ 的孤立奇点．在以 $z_0$ 为中心的去心圆环域内将函数作洛朗级数展开：

$$
f(z) = \dots + \dfrac{b_2}{(z - z_0)^2} + \dfrac{b_1}{z - z_0} + a_0 + a_1(z - z_0) + a_2(z - z_0)^2 + \dots
$$

取去心圆盘内以 $z_0$ 为圆心的逆时针圆周 $C$．洛朗级数在这条圆周上一致收敛，因此可以逐项积分．根据整幂的圆周积分公式，

$$
\oint_C (z - z_0)^n \mathrm{d}z = \begin{cases} 2\pi i, & n = -1 \\ 0, & n \neq -1 \end{cases}
$$

所有幂次的积分都为零，只有负一次幂的积分是 $2\pi i$，所以整个洛朗级数的积分是 $2\pi i b_1$．系数 $b_1$（也记作 $a_{-1}$）称为 $f$ 在 $z_0$ 处的**留数**（residue）．

$$
\operatorname{Res}[f(z), z_0] = b_1 = a_{-1}
$$

### 1.2 极点与无穷远点的留数 {#12-极点留数的极速计算法则}

已知极点阶数时，乘上相应次数的 $(z-z_0)$ 可把函数化为解析函数，再取值或求导来读出原函数的留数．

#### 法则 1：一阶单极点极限法与「商式法则」

若 $z_0$ 为一阶单极点，直接乘以 $(z - z_0)$ 消除分母后取极限：

$$
\operatorname{Res}[f, z_0] = \lim_{z \to z_0} (z - z_0) f(z)
$$

???+ tip "商式法则（物理中应用最广的留数公式）"
    若被积函数为分式 $f(z) = \dfrac{P(z)}{Q(z)}$，其中 $P,Q$ 在 $z_0$ 附近解析，$P(z_0)\ne0$，且 $Q(z_0)=0$、$Q'(z_0)\ne0$，则可以用 $Q$ 在 $z_0$ 处的差商求留数．
    
    $$
    \operatorname{Res}[f, z_0] = \lim_{z \to z_0} (z - z_0)\dfrac{P(z)}{Q(z)} = \lim_{z \to z_0} P(z) \cdot \lim_{z \to z_0} \dfrac{z - z_0}{Q(z) - Q(z_0)} = \dfrac{P(z_0)}{Q'(z_0)}
    $$
    
    若 $P(z_0)=0$，分母的一阶零点可消去，留数就为零．

#### 法则 2：高阶极点 {#法则-2m-阶高阶极点法则}

若 $z_0$ 为 $m$ 阶极点（$m \ge 2$），两端乘 $(z-z_0)^m$ 并求 $m-1$ 阶导数：

$$
\operatorname{Res}[f, z_0] = \dfrac{1}{(m - 1)!} \lim_{z \to z_0} \dfrac{\mathrm{d}^{m-1}}{\mathrm{d}z^{m-1}}\left[(z - z_0)^m f(z)\right]
$$

#### 法则 3：无穷远点留数与全平面留数和定理

如果 $f$ 在充分大的 $|z|$ 范围内解析，可取该范围内的逆时针圆周 $C_R$ 来定义无穷远点留数．负号来自外域的正向边界在 $z$ 平面上为顺时针．

$$
\operatorname{Res}[f(z), \infty] = -\dfrac{1}{2\pi i}\oint_{C_R} f(z)\mathrm{d}z = -\operatorname{Res}\left[\dfrac{1}{z^2}f\left(\dfrac{1}{z}\right), 0\right]
$$

**全平面留数和定理**：如果 $f$ 在复平面上除有限个孤立奇点 $z_1,\dots,z_n$ 外解析，则所有有限奇点与无穷远点的留数之和为零．

$$
\sum_{k=1}^n \operatorname{Res}[f(z), z_k] + \operatorname{Res}[f(z), \infty] = 0
$$

如果只要求所有有限留数的和，可以从无穷远处的展开中直接读出 $1/z$ 的系数．

***

<a id="2-留数定理-residue-theorem"></a>

## 2. 留数定理（Residue Theorem）

设 $C$ 是逆时针的分段光滑简单闭曲线．如果 $f$ 在 $C$ 与其内部组成的闭区域的某个开邻域内，除 $C$ 内部的有限个孤立奇点 $z_1,\dots,z_n$ 外解析，那么

$$
\oint_C f(z)\mathrm{d}z = 2\pi i \sum_{k=1}^n \operatorname{Res}[f(z), z_k]
$$

以每个奇点为圆心挖去一个小圆盘，并将小圆各自记成逆时针路径．按[多连通区域的柯西定理](contour-integrals.md#22-闭路变形原理与多连通区域柯西定理)，外围道的积分等于这些小圆积分之和．每个小圆的积分只取到该奇点处的负一次幂系数，再乘上 $2\pi i$ 就得到上式．

???+ example "例题：Fibonacci 生成函数在不同半径圆周上的围道积分"
    计算积分 $I_R = \oint_{|z|=R} \dfrac{z}{1 - z - z^2}\mathrm{d}z$．  
    分母零点为两个单极点：$z_1 = \dfrac{\sqrt{5}-1}{2} \approx 0.618$，$z_2 = -\dfrac{\sqrt{5}+1}{2} \approx -1.618$．  
    由商式法则计算两奇点的留数（$P(z) = z, Q(z) = 1 - z - z^2, Q'(z) = -1 - 2z$）：
    
    $$
    \operatorname{Res}[F, z_1] = \left.\dfrac{z}{-1 - 2z}\right|_{z_1} = \dfrac{\dfrac{\sqrt{5}-1}{2}}{-1 - (\sqrt{5}-1)} = -\dfrac{\sqrt{5}-1}{2\sqrt{5}} = \dfrac{\sqrt{5} - 5}{10}
    $$
    
    $$
    \operatorname{Res}[F, z_2] = \left.\dfrac{z}{-1 - 2z}\right|_{z_2} = \dfrac{-\dfrac{\sqrt{5}+1}{2}}{-1 + (\sqrt{5}+1)} = -\dfrac{\sqrt{5}+1}{2\sqrt{5}} = -\dfrac{5 + \sqrt{5}}{10}
    $$
    
    1.  **当 $R = 0.5$ 时**：圆周内无任何奇点，由柯西定理：$I_{0.5} = 0$；
    
    2.  **当 $R = 1.0$ 时**：圆周内仅包含奇点 $z_1$：
    
        $$
        I_{1.0} = 2\pi i \operatorname{Res}[F, z_1] = 2\pi i \left(\dfrac{\sqrt{5} - 5}{10}\right) = \pi i \dfrac{\sqrt{5} - 5}{5}
        $$
    
    3.  **当 $R = 2.0$ 时**：圆周同时包含 $z_1$ 与 $z_2$：
    
        $$
        I_{2.0} = 2\pi i (\operatorname{Res}[F, z_1] + \operatorname{Res}[F, z_2]) = 2\pi i \left(\dfrac{\sqrt{5} - 5}{10} - \dfrac{5 + \sqrt{5}}{10}\right) = -2\pi i
        $$
    
    可用无穷远展开 $F(z)=-1/z+O(z^{-2})$ 核对有限留数之和为 $-1$．还可以试算半径为 $0.6,0.7,1.6,1.7$ 时的积分，见[综合题集](residue-exercises/comprehensive.md#q-000081)．圆周经过极点时，普通留数定理不适用．

***

## 3. 实积分的围道选择 {#3-理论物理实积分的五大围道计算范式}

先标出分母的零点和任何需要割开的射线，再根据被积函数的衰减选择闭合路径．下图列出了本节各例题的围道．

```mermaid
flowchart TD
    A["实积分计算需求"] --> B["三角周期积分 \int_0^{2\pi} R(\cos\theta,\sin\theta)\mathrm{d}\theta<br/>【范式一：单位圆代换】"]
    A --> C["实轴无穷有理分式 \int_{-\infty}^\infty \frac{P(x)}{Q(x)}\mathrm{d}x<br/>【范式二：上半平面大半圆弧】"]
    A --> D["傅里叶振荡型积分 \int_{-\infty}^\infty R(x)e^{ikx}\mathrm{d}x<br/>【范式三：约当引理半圆围道】"]
    A --> E["实轴含一阶/二阶奇点（Dirichlet型）<br/>【范式四：凹陷围道法 Indented Contours】"]
    A --> F["高斯傅里叶变换型积分<br/>【范式五：矩形闭合围道】"]
```

***

### 范式一：单位圆代换求解三角函数周期积分

适用于形如 $\int_0^{2\pi} R(\cos\theta, \sin\theta)\mathrm{d}\theta$ 的有理三角积分．  
令 $z = e^{i\theta}$（$\theta$ 从 $0$ 变到 $2\pi$ 正向绕单位圆周 $C: |z| = 1$ 一周）：

$$
\cos\theta = \dfrac{z + z^{-1}}{2}, \quad \sin\theta = \dfrac{z - z^{-1}}{2i}, \quad \mathrm{d}\theta = \dfrac{\mathrm{d}z}{iz}
$$

将三角定积分完全化为单位圆周上的复有理分式围道积分，通过留数定理求出落在 $|z| < 1$ 内部的极点留数之和．

???+ example "例题：计算 $\int_0^{2\pi} \frac{\mathrm{d}\theta}{a + \cos\theta}$($a > 1$)"
    代入参数化变换：
    
    $$
    I = \oint_{|z|=1} \dfrac{1}{a + \dfrac{z + z^{-1}}{2}} \dfrac{\mathrm{d}z}{iz} = \oint_{|z|=1} \dfrac{2}{i(z^2 + 2az + 1)}\mathrm{d}z
    $$
    
    分母零点为 $z_\pm = -a \pm \sqrt{a^2 - 1}$．由于 $a > 1$：
    
    -   $|z_-| = a + \sqrt{a^2 - 1} > 1$（位于圆外）；
    -   $|z_+| = a - \sqrt{a^2 - 1} < 1$（唯一位于单位圆内的单极点）．  
        由商式法则计算 $z_+$ 处的留数：
    
    $$
    \operatorname{Res} = \left.\dfrac{2/i}{2z + 2a}\right|_{z = z_+} = \dfrac{2/i}{2\sqrt{a^2 - 1}} = \dfrac{1}{i\sqrt{a^2 - 1}}
    $$
    
    代入留数定理：
    
    $$
    I = 2\pi i \cdot \dfrac{1}{i\sqrt{a^2 - 1}} = \dfrac{2\pi}{\sqrt{a^2 - 1}}
    $$

***

### 范式二：无穷实轴有理分式积分

适用于 $\int_{-\infty}^{+\infty} \frac{P(x)}{Q(x)}\mathrm{d}x$，其中分母在实轴上无实根，且分母次数比分子至少高 2 次（$\deg Q \ge \deg P + 2$）．  
补上半平面大半圆弧 $C_R: z = R e^{i\theta}$（$\theta \in [0, \pi]$）．圆弧上被积函数的模为 $O(R^{-2})$ 或更小，弧长为 $\pi R$，所以大圆弧的积分趋于零．

$$
\int_{-\infty}^{+\infty} \dfrac{P(x)}{Q(x)}\mathrm{d}x = 2\pi i \sum_{\operatorname{Im} z_k > 0} \operatorname{Res}\left[\dfrac{P(z)}{Q(z)}, z_k\right]
$$

***

<a id="范式三傅里叶振荡积分与约当引理-jordans-lemma"></a>

### 范式三：傅里叶振荡积分与约当引理（Jordan's Lemma）

适用于求解频域谱响应反演积分：

$$
I = \int_{-\infty}^{+\infty} R(x) e^{ikx}\,\mathrm{d}x \quad (k > 0)
$$

**引理（约当引理/Jordan's Lemma）**：  
设 $C_R$ 为上半平面大半圆弧 $z = R e^{i\theta}$（$\theta \in [0, \pi]$）．若在此半圆弧上函数 $R(z)$ 一致地满足当半径 $R\to\infty$ 时有 $M_R=\max_{z\in C_R}|R(z)|\to0$，且 $k>0$，则

$$
\lim_{R \to \infty} \int_{C_R} R(z) e^{ikz}\mathrm{d}z = 0
$$

??? note "补充说明"
    **证明要点**：在 $C_R$ 上 $|e^{ikz}| = |e^{ik R(\cos\theta + i\sin\theta)}| = e^{-k R\sin\theta}$．
    
    $$
    \left|\int_{C_R} R(z)e^{ikz}\mathrm{d}z\right| \le M_R R \int_0^\pi e^{-k R\sin\theta}\mathrm{d}\theta = 2 M_R R \int_0^{\pi/2} e^{-k R\sin\theta}\mathrm{d}\theta
    $$
    
    利用约当不等式 $\sin\theta \ge \frac{2}{\pi}\theta$：
    
    $$
    \le 2 M_R R \int_0^{\pi/2} e^{-k R\dfrac{2\theta}{\pi}}\mathrm{d}\theta = 2 M_R R \cdot \dfrac{\pi}{2kR}\left(1 - e^{-kR}\right) = \dfrac{\pi}{k} M_R (1 - e^{-kR}) \xrightarrow{M_R \to 0} 0
    $$

???+ example "例题　余弦积分 $\int_{-\infty}^\infty \frac{\cos kx}{x^2 + a^2}\mathrm{d}x$($k > 0, a > 0$)"
    构造辅助积分 $\oint_C \frac{e^{ikz}}{z^2 + a^2}\mathrm{d}z$．围道由实轴 $[-R, R]$ 和上半平面半圆弧 $C_R$ 构成．
    
    -   分母极点为 $z = \pm ia$；仅有 $z = ia$ 位于上半平面闭围道内部；
    
    -   计算单极点留数（商式法则）：
    
        $$
        \operatorname{Res}[f, ia] = \left.\dfrac{e^{ikz}}{2z}\right|_{z = ia} = \dfrac{e^{ik(ia)}}{2ia} = \dfrac{e^{-ka}}{2ia}
        $$
    
    -   由约当引理，半圆弧积分趋于 0．取极限 $R \to \infty$：
    
        $$
        \int_{-\infty}^{+\infty} \dfrac{e^{ikx}}{x^2 + a^2}\mathrm{d}x = 2\pi i \cdot \dfrac{e^{-ka}}{2ia} = \dfrac{\pi}{a}e^{-ka}
        $$
    
    取其实部即得：
    
    $$
    \int_{-\infty}^{+\infty} \dfrac{\cos kx}{x^2 + a^2}\mathrm{d}x = \dfrac{\pi}{a}e^{-ka}
    $$

***

<a id="范式四实轴奇点与凹陷围道法-indented-contours"></a>

### 范式四：实轴奇点与凹陷围道法（Indented Contours）

若选来辅助计算的复函数在实轴上有极点，可以用一段小圆弧绕开该点．例如，从 $-\varepsilon$ 沿上半圆走到 $\varepsilon$ 时，行进方向是顺时针．把这段小圆弧的积分保留在等式里，取极限后才可与两段实轴积分相加．

**小圆弧引理（分数留数引理）**：  
若 $z_0$ 为一阶单极点，圆弧 $C_\varepsilon$ 的半径为 $\varepsilon$，圆心角为 $\alpha$（顺时针方向），则当 $\varepsilon \to 0$ 时：

$$
\lim_{\varepsilon \to 0} \int_{C_\varepsilon} f(z)\mathrm{d}z = -\alpha i \operatorname{Res}[f(z), z_0]
$$

若为顺时针小半圆弧（$\alpha = \pi$），其积分极限为 $-\pi i\operatorname{Res}[f,z_0]$．

???+ example "例题 1：Dirichlet 积分 $\int_0^\infty \frac{\sin x}{x}\mathrm{d}x = \frac{\pi}{2}$"
    辅助复函数 $F(z) = \dfrac{e^{iz}}{z}$，在原点具有一阶极点．  
    设计上半平面闭合凹陷围道 $\Gamma$（由 $[-R, -\varepsilon]$、小半圆弧 $C_\varepsilon$（从 $-\varepsilon$ 顺时针绕至 $\varepsilon$）、$[\varepsilon, R]$ 及大半圆弧 $C_R$ 构成）．  
    围道内部处处全纯，由柯西定理：
    
    $$
    \oint_\Gamma \dfrac{e^{iz}}{z}\mathrm{d}z = 0
    $$
    
    1.  大圆弧 $C_R$ 由约当引理衰减趋于 0；
    
    2.  小半圆弧 $C_\varepsilon$ 在原点展开：$\frac{e^{iz}}{z} = \frac{1 + iz + \dots}{z} = \frac{1}{z} + i + \dots$．参数化 $z = \varepsilon e^{i\theta}$（$\theta$ 从 $\pi$ 变到 $0$）：
    
        $$
        \int_{C_\varepsilon} \dfrac{e^{iz}}{z}\mathrm{d}z
        = i\int_\pi^0\mathrm d\theta+O(\varepsilon)=-i\pi+O(\varepsilon)
        $$
    
        误差来自展开中有界的剩余项，乘以弧长 $pi\varepsilon$ 即得上述阶数．
    
    3.  对负半轴作代换，合并实轴两段．
    
        $$
        \int_{-R}^{-\varepsilon} \dfrac{e^{ix}}{x}\mathrm{d}x + \int_\varepsilon^R \dfrac{e^{ix}}{x}\mathrm{d}x = \int_\varepsilon^R \dfrac{e^{ix} - e^{-ix}}{x}\mathrm{d}x = 2i\int_\varepsilon^R \dfrac{\sin x}{x}\mathrm{d}x
        $$
    
    取极限 $\varepsilon \to 0, R \to \infty$ 代入柯西等式：
    
    $$
    2i \int_0^\infty \dfrac{\sin x}{x}\mathrm{d}x - i\pi = 0 \implies \int_0^\infty \dfrac{\sin x}{x}\mathrm{d}x = \dfrac{\pi}{2}
    $$

???+ example "例题 2：先判实际阶数，再用凹陷围道求 $\int_0^\infty \frac{\sin^2 x}{x^2}\mathrm{d}x$"
    由偶函数对称性与二倍角降幂：
    
    $$
    I = \int_0^\infty \dfrac{\sin^2 x}{x^2}\mathrm{d}x = \dfrac{1}{4}\int_{-\infty}^{+\infty} \dfrac{1 - \cos 2x}{x^2}\mathrm{d}x
    $$
    
    构造复变辅助函数 $f(z) = \dfrac{1 - e^{2iz}}{z^2}$，由于分子在 $z = 0$ 处有一阶零点，原点为 **一阶极点**．  
    在相同的上半平面凹陷围道上积分，由柯西定理 $\oint_\Gamma f(z)\mathrm{d}z = 0$．
    
    -   实轴两段实部给出 $4I$；
    -   大圆弧衰减为 0；
    -   小圆弧上展开分子：$\frac{1 - (1 + 2iz - 2z^2 + \dots)}{z^2} = -\frac{2i}{z} + 2 + \dots$．  
        顺时针积分为 $-2i(-i\pi) = -2\pi$．  
        代回柯西方程：
    
    $$
    4I - 2\pi = 0 \implies I = \int_0^\infty \dfrac{\sin^2 x}{x^2}\mathrm{d}x = \dfrac{\pi}{2}
    $$

***

### 范式五：矩形闭合围道与高斯傅里叶变换

???+ example "例题：证明高斯函数傅里叶变换的自对偶性 $\int_{-\infty}^{+\infty} e^{-\pi x^2} e^{-2\pi i x \xi}\mathrm{d}x = e^{-\pi \xi^2}$"
    设 $\xi > 0$．考察全纯整函数 $f(z) = e^{-\pi z^2}$．  
    构造顶点分别为 $-R, R, R + i\xi, -R + i\xi$ 的矩形闭合围道 $\gamma_R$．由柯西积分定理：
    
    $$
    \oint_{\gamma_R} e^{-\pi z^2}\mathrm{d}z = 0
    $$
    
    1.  **底边**（$y = 0$）：$\int_{-R}^R e^{-\pi x^2}\mathrm{d}x \xrightarrow{R \to \infty} 1$（标准高斯积分）；
    2.  **左右两侧竖直边**（$x = \pm R$）：由于被积函数含有模长衰减因子 $e^{-\pi(R^2 - y^2)} \le e^{-\pi R^2} e^{\pi \xi^2}$，当 $R \to \infty$ 时指数衰减至 0；
    3.  **顶边**（$z = x + i\xi, x$ 从 $R$ 变到 $-R$）：
    
        $$
        \int_R^{-R} e^{-\pi(x + i\xi)^2}\mathrm{d}x = -\int_{-R}^R e^{-\pi(x^2 - \xi^2 + 2ix\xi)}\mathrm{d}x = -e^{\pi\xi^2}\int_{-R}^R e^{-\pi x^2} e^{-2\pi i x\xi}\mathrm{d}x
        $$
    
    四边求和令 $R \to \infty$：
    
    $$
    1 + 0 - e^{\pi\xi^2}\int_{-\infty}^{+\infty} e^{-\pi x^2} e^{-2\pi i x\xi}\mathrm{d}x + 0 = 0 \implies \int_{-\infty}^{+\infty} e^{-\pi x^2} e^{-2\pi i x\xi}\mathrm{d}x = e^{-\pi\xi^2}
    $$

***

### 补充例题 {#讲义-37-的计算链留数边界项实积分}

下面的例题保留各条路径的积分，说明怎样由围道等式得到实积分．相应练习见[综合题集](residue-exercises/comprehensive.md)．

#### 二阶极点：有理积分与余弦积分

对 $f(z)=z^2/(z^2+1)^2$，上半平面只有二阶极点 $i$，且

$$
\operatorname{Res}(f,i)=\left.\dfrac{\mathrm d}{\mathrm dz}
\dfrac{z^2}{(z+i)^2}\right|_{z=i}=-\dfrac i4.
$$

大圆上 $|f(z)|\le R^2/(R^2-1)^2$，弧长为 $\pi R$，故圆弧积分为 $O(R^{-1})$．因此

$$
\int_{-\infty}^{\infty}\dfrac{x^2}{(x^2+1)^2}\,\mathrm dx
=2\pi i\left(-\dfrac i4\right)=\dfrac\pi2.
$$

对余弦积分，改用 $g(z)=e^{iz}/(z^2+1)^2$．必须对指数与剩余分母一起求导：

$$
\operatorname{Res}(g,i)
=\left[\dfrac{ie^{iz}}{(z+i)^2}-\dfrac{2e^{iz}}{(z+i)^3}\right]_{z=i}
=-\dfrac{i}{2e}.
$$

大圆弧由约当引理消失；留数定理得到复实轴积分 $\pi/e$，取实部即有

$$
\int_{-\infty}^{\infty}\dfrac{\cos x}{(x^2+1)^2}\,\mathrm dx=\dfrac\pi e.
$$

#### 凹陷围道：辅助函数有极点，原正弦积分可以收敛

设 $a,m>0$，考虑 $I=\int_0^\infty\sin(mx)/[x(x^2+a^2)]\,\mathrm dx$．原实被积函数在零点趋于 $m/a^2$，但辅助函数 $h(z)=e^{imz}/[z(z^2+a^2)]$ 在原点有单极点，留数为 $1/a^2$．

在上半平面用从 $-\varepsilon$ 到 $\varepsilon$ 的顺时针小半圆绕开原点，小弧贡献为 $-i\pi/a^2$．围道内只含 $ia$，其留数为 $-e^{-ma}/(2a^2)$．实轴两段合为 $2iI$，大圆弧由约当引理消失，所以

$$
2iI-\dfrac{i\pi}{a^2}=-\dfrac{\pi i}{a^2}e^{-ma},
\qquad I=\dfrac{\pi}{2a^2}(1-e^{-ma}).
$$

当 $m\to0^+$ 时结果趋零；当 $m$ 很大时趋于 $\pi/(2a^2)$．这些极限也可用来核对小圆弧的符号．

#### 傅里叶积分与 Yukawa 核

对实数 $a\ne0$ 和 $p\ne0$，在满足 $p\operatorname{Im}z>0$ 的半平面闭合，令 $e^{ipz}$ 衰减．围道的取向与 $p$ 同号，内部极点在 $z=i|a|\operatorname{sgn}(p)$．取留数后得到下式．当 $p=0$ 时，被积函数的分母在大圆弧上仍提供 $O(R^{-2})$ 的衰减，取上半圆也得到同一公式．

$$
\int_{-\infty}^{\infty}\dfrac{e^{ipx}}{x^2+a^2}\,\mathrm dx
=\dfrac\pi{|a|}e^{-|ap|}.
$$

??? note "三维动量积分的径向核（进阶）"
    这里使用没有 $(2\pi)^{-3}$ 因子的傅里叶约定．设 $r=|\mathbf r|>0$、$\mu>0$，把极轴取在 $\mathbf r$ 的方向．在有限球内先完成角积分，再让截断半径 $K$ 趋于无穷大．
    
    $$
    I(r)=\lim_{K\to\infty}\int_{|\mathbf k|<K}\dfrac{e^{i\mathbf k\cdot\mathbf r}}{k^2+\mu^2}\,\mathrm d^3k
    =\dfrac{4\pi}{r}\int_0^\infty\dfrac{k\sin(kr)}{k^2+\mu^2}\,\mathrm dk
    =\dfrac{2\pi}{ir}\int_{-\infty}^{\infty}\dfrac{k e^{ikr}}{k^2+\mu^2}\,\mathrm dk.
    $$
    
    最后一步的全实轴积分按对称截断理解．上半平面唯一极点为 $i\mu$，留数为 $e^{-\mu r}/2$；有理因子 $k/(k^2+\mu^2)=O(1/k)$ 满足约当引理条件．因此
    
    $$
    I(r)=\dfrac{2\pi}{ir}\left(2\pi i\dfrac{e^{-\mu r}}2\right)
    =\dfrac{2\pi^2}{r}e^{-\mu r}.
    $$
    
    上式的球形截断固定了取极限的方式．由于原三维被积函数的绝对值积分发散，不能直接按任意次序对三个坐标取无穷积分．若傅里叶逆变换含 $(2\pi)^{-3}$，则径向核为 $e^{-\mu r}/(4\pi r)$．这个指数衰减给出了 Yukawa 势的短程径向形式．

***

<a id="4-理论物理中的深度连接因果律与极点规约"></a>

## 4. 响应函数与实轴极点 {#4-理论物理中的深度连接因果律与极点处方}

如果系统只在受到扰动之后才响应，它的时间响应函数可以取为在 $t<0$ 时为零．这种积分下限在频域中会限制解析区域，也影响怎样理解实轴上的奇点．

<a id="41-柯西主值&#112;&#118;与索霍茨基-普列梅利-sokhotskiplemelj-公式"></a>

### 4.1 柯西主值（P.V.）与索霍茨基 - 普莱姆利（Sokhotski–Plemelj） 公式

当极点落在实轴上时，物理学家在虚轴方向加上微小的扰动 $x \pm i\epsilon$（$\epsilon \to 0^+$）给出绕过实轴极点的处方：

$$
\lim_{\epsilon \to 0^+} \dfrac{1}{x \pm i\epsilon} = \mathcal{P}\dfrac{1}{x} \mp i\pi \delta(x)
$$

其中 $\mathcal{P}$ 代表柯西主值（Cauchy Principal Value），$\delta(x)$ 是狄拉克 Delta 函数．等式在分布意义下成立，不能当作 $x=0$ 处的普通函数等式．改变傅里叶核中的指数符号时，确定极点处方也要使用相应的半平面和围道方向．

<a id="42-克拉默斯-克勒尼希-kramerskronig-色散关系"></a>

### 4.2 克拉默斯 - 克勒尼希（Kramers–Kronig） 色散关系

在光学与凝聚态物理中，物质的复介电常数 $\varepsilon(\omega) = \varepsilon_1(\omega) + i\varepsilon_2(\omega)$．采用 $\chi(\omega)=\int_0^\infty\chi(t)e^{i\omega t}\,\mathrm dt$ 的约定，对稳定且满足相应收敛条件的因果响应，响应函数在上半复平面解析．若高频极限为 $1$，且减去该极限后的大圆弧贡献消失，再结合实时间响应的对称性，可由柯西积分公式得到：

$$
\varepsilon_1(\omega) - 1 = \dfrac{2}{\pi}\mathcal{P}\int_0^\infty \dfrac{\omega' \varepsilon_2(\omega')}{\omega'^2 - \omega^2}\mathrm{d}\omega'
$$

公式在整个频率轴上积分．因此，即使某一频段内的吸收很小，其他频率上的吸收也可以通过积分贡献到这个频段的色散．

<a id="43-量子场论费曼-iepsiloniepsilon-处方"></a>

<a id="43-量子场论费曼-iepsilon-处方"></a>

<a id="43-量子场论费曼&#102;eynmaniepsilon-处方"></a>

### 4.3 费曼极点处方

自由克莱因–戈尔登方程的动量空间格林函数在 $p^2=m^2$ 有奇点．计算能量积分前要指定如何绕开极点．费曼（Feynman）处方在分母中加入 $i\epsilon$，其中 $\epsilon>0$，并在积分后取 $\epsilon\to0^+$．

$$
\Delta_F(p) = \dfrac{1}{p^2 - m^2 + i\epsilon}
$$

在度规约定 $p^2=(p^0)^2-\mathbf p^2$ 下，令 $E_{\mathbf p}=\sqrt{\mathbf p^2+m^2}>0$，两能量极点位于 $p^0\approx E_{\mathbf p}-i\epsilon/(2E_{\mathbf p})$ 和 $p^0\approx-E_{\mathbf p}+i\epsilon/(2E_{\mathbf p})$．这样的极点位置给出时间排序的费曼传播子．例如推迟格林函数要求负时间响应为零，在使用 $e^{-ip^0t}$ 的逆变换约定时，要把两个能量极点都放在下半平面．

***

## 5. 学习衔接

-   **计算训练**：[求留数的方法选择](residue-methods.md) → [六套专项习题](residue-exercises/index.md) → [44 题综合题集](residue-exercises/comprehensive.md)．

-   **上一节**：洛朗级数展开与奇点分类，参见 [级数展开与奇点](./series-expansion.md)；
-   被积函数含有分数幂时，先到[解析延拓与分支](analytic-continuation-and-branches.md#branch-cut-integral)学习怎样选割线和锁孔围道．
-   [傅里叶变换](../transforms/fourier-transform.md)和[拉普拉斯变换](../transforms/laplace-transform.md)继续使用这些实轴积分和围道估计．

***

## 知识小测与巩固练习 {#practice}

??? note "补充说明"
    课后核心技能自测点
    
    1.  用商式法则计算 $f(z) = \frac{e^z}{z^4 - 1}$ 在 $z = i$ 处的留数；
    2.  计算实定积分 $\int_{-\infty}^\infty \frac{x^2}{(x^2+1)(x^2+4)}\mathrm{d}x$；
    3.  说明为什么约当引理中圆弧半径仅需一次衰减（$M_R \to 0$），而普通有理分式需要二次衰减（$M_R \sim 1/R^2$）？

<a id="参考资料"></a>

如果要复习无穷远点的符号约定，可回到[求留数的方法](residue-methods.md#6-无穷远点记住微分带来的负号)．
