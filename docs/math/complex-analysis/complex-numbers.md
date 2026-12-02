---
title: 复数与几何表示
assessments:
  - placement: footer
    set: math.complex-analysis.foundations
status: review
author: Physics Learning Wiki Team
description: 用复平面和极坐标表示复数，求方根和复对数的全部取值，并用复指数计算三角和及振动叠加．
page_id: math.complex-analysis.complex-numbers
---

<a id="复数与几何表示"></a>

<a id="物理问题引入为什么实数物理世界需要虚数-i"></a>

## 简谐振动的复数表示

一个简谐振动可以写成 $x(t)=A\cos(\omega t+\phi)$．我们也可以取 $Ae^{i\phi}e^{i\omega t}$ 的实部来表示同一个位移．其中 $Ae^{i\phi}$ 同时记录振幅 $A$ 和初相位 $\phi$．叠加同频振动时，可以先把这些复数系数相加，最后再取实部．对时间求导时，因子 $e^{i\omega t}$ 只会多乘一个 $i\omega$，所以这套表示也便于求速度和加速度．

量子力学也用复数表示概率幅．例如两条路径通向同一位置时，要先将概率幅 $\psi_1$ 和 $\psi_2$ 相加，再用 $|\psi_1+\psi_2|^2$ 求概率密度．其中的交叉项会随两者的相位差变化，这就是干涉的来源．

***

## 1. 复数的数系扩充历史与代数结构

### 1.1 从一元三次方程到阿根图复平面

三次方程 $x^3=15x+4$ 给出了一个会在中间步骤遇到复数的例子．卡尔达诺公式要求计算 $\sqrt{4-125}$，其中一个平方根是 $11i$．由于 $(2+i)^3=2+11i$，又有 $(2+i)(2-i)=5$，可以在公式中选取配对的立方根 $2+i$ 与 $2-i$，相加得到实根 $x=4$．

复数也可以用平面上的点表示．例如 $2+i$ 对应坐标 $(2,1)$，它的共轭 $2-i$ 对应 $(2,-1)$．这种表示也称为阿根图（Argand diagram）．

### 1.2 复数定义与基本四则运算

**定义**：一个复数 $z$ 由一对有序实数 $(x, y)$ 与虚数单位 $i$ 线性组合而成：

$$
z = x + iy \quad (x, y \in \mathbb{R})
$$

其中：

-   $x = \operatorname{Re}(z)$ 称为复数 $z$ 的 **实部（Real Part）**；
-   $y = \operatorname{Im}(z)$ 称为复数 $z$ 的 **虚部（Imaginary Part）**．注意虚部本身是实数．

复数的加法和乘法仍满足交换律、结合律和分配律．乘法中用 $i^2=-1$ 化简，因此 $i$ 的整数次幂每四次重复．

$$
i^2 = -1, \quad i^3 = -i, \quad i^4 = 1, \quad i^{4k+n} = i^n \quad (k \in \mathbb{Z})
$$

设有两个复数 $z_1 = x_1 + i y_1$，$z_2 = x_2 + i y_2$：

-   **加减法**：实部虚部分别相加减：

    $$
    z_1 \pm z_2 = (x_1 \pm x_2) + i(y_1 \pm y_2)
    $$

-   **乘法**：按多项式乘法展开并利用 $i^2 = -1$：

    $$
    z_1 z_2 = (x_1 x_2 - y_1 y_2) + i(x_1 y_2 + x_2 y_1)
    $$

-   **除法**（分子分母同乘分母的共轭复数实现「分母实数化」）：

    $$
    \dfrac{z_1}{z_2} = \dfrac{(x_1 + i y_1)(x_2 - i y_2)}{(x_2 + i y_2)(x_2 - i y_2)} = \dfrac{x_1 x_2 + y_1 y_2}{x_2^2 + y_2^2} + i\dfrac{x_2 y_1 - x_1 y_2}{x_2^2 + y_2^2} \quad (z_2 \neq 0)
    $$

***

## 2. 复共轭与模长几何性质

<a id="21-复共轭-complex-conjugation"></a>

### 2.1 复共轭（Complex Conjugation）

复数 $z = x + iy$ 的 **共轭复数** 记作 $z^*$ 或 $\bar{z}$，几何上对应于复平面内关于实轴（$X$ 轴）的镜像对称反射：

$$
z^* \equiv x - iy, \quad i^* = -i
$$

核心代数性质：

1.  **提取实部与虚部**：

    $$
    x = \operatorname{Re}(z) = \dfrac{z + z^*}{2}, \quad y = \operatorname{Im}(z) = \dfrac{z - z^*}{2i}
    $$

2.  **模长平方**：

    $$
    z z^* = (x + iy)(x - iy) = x^2 + y^2 = |z|^2 \ge 0
    $$

3.  **共轭运算的分配律**：

    $$
    (z_1 \pm z_2)^* = z_1^* \pm z_2^*, \quad (z_1 z_2)^* = z_1^* z_2^*, \quad \left(\dfrac{z_1}{z_2}\right)^* = \dfrac{z_1^*}{z_2^*}
    $$

### 2.2 复平面阿根图与几何不等式

复数 $z = x + iy$ 与平面直角坐标系中的点 $(x, y)$ 或以原点为起点的二维矢量 $\boldsymbol{r} = (x, y)$ 存在严格的一一对应映射．

**三角形不等式**：对任意两复数 $z_1, z_2$，有：

$$
||z_1| - |z_2|| \le |z_1 + z_2| \le |z_1| + |z_2|
$$

??? note "补充说明"
    **几何与代数证明**：  
    在复平面阿根图上，矢量 $z_1, z_2$ 与其和 $z_1 + z_2$ 构成平面三角形．几何上，任意两边之和至少等于第三边，两边长度差的绝对值至多等于第三边．等号对应退化为一条线段的情形．
    
    也可以直接展开模长平方．
    
    $$
    |z_1+z_2|^2=|z_1|^2+|z_2|^2+2\operatorname{Re}(z_1z_2^*)
    $$
    
    因为 $\operatorname{Re}(z_1z_2^*)\le |z_1||z_2|$，开方可得 $|z_1+z_2|\le |z_1|+|z_2|$．将 $z_1$ 写成 $(z_1+z_2)-z_2$ 并应用这个上界，可得 $|z_1+z_2|\ge |z_1|-|z_2|$．交换 $z_1,z_2$ 后得到另一个下界，合起来即为左侧不等式．

### 2.3 复平面常见轨迹曲线

利用复数模长方程可极简描述平面解析几何曲线：

1.  **圆周**：$|z - z_0| = R$ 表示以 $z_0$ 为圆心、半径为 $R$ 的圆周；
2.  **椭圆**：$|z - z_1| + |z - z_2| = 2a$（$2a > |z_1 - z_2|$）表示以 $z_1, z_2$ 为焦点的椭圆；例如 $|z - 3| + |z + 3| = 10$，焦点在 $(\pm 3, 0)$，$c = 3, a = 5 \implies b = \sqrt{5^2 - 3^2} = 4$，标准方程为 $\frac{x^2}{25} + \frac{y^2}{16} = 1$；
3.  **直线/垂直平分线**：$|z - z_1| = |z - z_2|$ 表示连接 $z_1, z_2$ 两点线段的中垂线．

***

## 3. 欧拉公式、极坐标与多值辐角

<a id="31-欧拉公式-eulers-formula"></a>

### 3.1 欧拉公式（Euler's Formula）

用**欧拉公式**可以从复指数读出余弦和正弦．

$$
e^{i\theta} = \cos\theta + i\sin\theta \quad (\theta \in \mathbb{R})
$$

取 $\theta=\pi$，就得到欧拉恒等式．

$$
e^{i\pi}+1=0
$$

由 $	heta$ 和 $-	heta$ 对应的两个指数式相加或相减，就能分别写出余弦和正弦．

$$
\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}, \quad \sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}
$$

### 3.2 极坐标形式与辐角主值

引入平面极坐标 $(r, \theta)$，任意非零复数可写为：

$$
z = r\cos\theta + i r\sin\theta = r e^{i\theta}
$$

其中：

-   **模长**：$r = |z| = \sqrt{x^2 + y^2} > 0$；
-   **辐角（Argument）**：$\theta = \arg(z)$．

由于三角函数具有 $2\pi$ 周期性，$e^{i(\theta + 2k\pi)} = e^{i\theta}$，复数的辐角具有天然的 **多值性**．为了避免歧义，引入 **辐角主值（Principal Value of Argument）**：

$$
\operatorname{Arg}(z) \in (-\pi, \pi]
$$

通值辐角与主值的关系为：

$$
\arg(z) = \operatorname{Arg}(z) + 2k\pi \quad (k \in \mathbb{Z})
$$

???+ tip "乘除法的几何图像：模相乘除，辐角相加减"
    设 $z_1 = r_1 e^{i\theta_1}, z_2 = r_2 e^{i\theta_2}$：
    
    $$
    z_1 z_2 = (r_1 r_2) e^{i(\theta_1 + \theta_2)}, \quad \dfrac{z_1}{z_2} = \left(\dfrac{r_1}{r_2}\right) e^{i(\theta_1 - \theta_2)}
    $$
    
    乘以因子 $e^{i\phi}$ 的物理本质是：在复平面上将向量以原点为轴 **逆时针纯旋转 $\phi$ 弧度**，模长保持恒定．

***

## 4. 棣莫弗公式、方根与分圆方程

<a id="41-棣莫弗公式-de-moivres-formula"></a>

### 4.1 棣莫弗公式（de Moivre's Formula）

棣莫弗公式对任意整数 $n$ 成立．负整数次幂按倒数计算．

$$
(\cos\theta + i\sin\theta)^n = \left(e^{i\theta}\right)^n = e^{i n\theta} = \cos(n\theta) + i\sin(n\theta)
$$

这个公式可以用乘法展开计算倍角公式．如果指数不是整数，定义复幂时要选定对数的分支，详见[解析延拓与分支](analytic-continuation-and-branches.md#logarithm-branches)．

???+ example "例题：推导三倍角公式"
    令 $n = 3$：
    
    $$
    \cos 3\theta + i\sin 3\theta = (\cos\theta + i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta
    $$
    
    两端分别对比实部与虚部（记 $C \equiv \cos\theta, S \equiv \sin\theta$）：
    
    -   **实部**：$\cos 3\theta = C^3 - 3C S^2 = C^3 - 3C(1 - C^2) = 4C^3 - 3C$；
    -   **虚部**：$\sin 3\theta = 3C^2 S - S^3 = 3(1 - S^2)S - S^3 = 3S - 4S^3$．

### 4.2 复数方根的多值性

设 $n$ 为正整数．非零复数 $z$ 的每个辐角都可用于解方程 $w^n=z$，但相差 $2n\pi$ 的两个辐角对应同一个根．因此只需取下面的 $n$ 个值．

$$
w = z^{1/n} = r^{1/n} \exp\left[i\left(\dfrac{\operatorname{Arg}z + 2k\pi}{n}\right)\right] \quad (k = 0, 1, 2, \dots, n-1)
$$

这 $n$ 个根在半径为 $r^{1/n}$ 的圆周上等角分布．当 $n\ge3$ 时，它们是正 $n$ 边形的顶点．对于 $z=0$，唯一的根是 $w=0$．

???+ example "例题：计算 $(1 + i\sqrt{3})^{1/2}$ 的全部值"
    将 $1 + i\sqrt{3}$ 化为极坐标：$r = \sqrt{1^2 + 3} = 2$，主值 $\operatorname{Arg} = \arctan\sqrt{3} = \frac{\pi}{3}$．
    
    $$
    1 + i\sqrt{3} = 2 e^{i\left(\dfrac{\pi}{3} + 2k\pi\right)}
    $$
    
    取二次方根：
    
    $$
    (1 + i\sqrt{3})^{1/2} = \sqrt{2} e^{i\left(\dfrac{\pi}{6} + k\pi\right)} = (-1)^k \sqrt{2} e^{i\dfrac{\pi}{6}} \quad (k = 0, 1)
    $$
    
    -   当 $k = 0$ 时，主根为 $\sqrt{2}\left(\frac{\sqrt{3}}{2} + \frac{1}{2}i\right) = \frac{\sqrt{6} + \sqrt{2}i}{2}$；
    -   当 $k = 1$ 时，次根为 $-\frac{\sqrt{6} + \sqrt{2}i}{2}$．

### 4.3 割圆方程与单位根分解

方程 $x^n - 1 = 0$ 的根称为 **$n$ 次单位根**：$\omega_k = e^{i\frac{2k\pi}{n}}$（$k = 0, 1, \dots, n-1$）．因式分解得：

$$
x^n - 1 = (x - 1)(x^{n-1} + x^{n-2} + \dots + x + 1) = 0
$$

去掉根 $x=1$ 后，剩下的 $n-1$ 个根满足

$$
x^{n-1}+x^{n-2}+\cdots+x+1=0
$$

当 $n$ 为素数时，剩下的根都是本原 $n$ 次单位根，即没有小于 $n$ 的正整数次幂等于 $1$．这时上式左侧就是第 $n$ 个分圆多项式．

???+ note "例题　五等分角的余弦"
    设 $\zeta=e^{2\pi i/5}$．因为 $\zeta^4+\zeta^3+\zeta^2+\zeta+1=0$，除以 $\zeta^2$ 就可以把正、负次幂配成共轭对．令 $t=\zeta+\zeta^{-1}=2\cos(2\pi/5)$，则 $\zeta^2+\zeta^{-2}=t^2-2$，所以 $t^2+t-1=0$．由于 $2\pi/5$ 在第一象限，取 $t$ 的正根，得到 $\cos(2\pi/5)=(\sqrt 5-1)/4$．

???+ note "例题　七等分角的余弦乘积"
    求 $\cos(2\pi/7)\cos(4\pi/7)\cos(6\pi/7)$．令 $\theta=2\pi/7$．因为 $4\theta$ 与 $3\theta$ 之和为 $2\pi$，它们的余弦相等．于是三个因子的角度等效于 $\theta,2\theta,4\theta$，恰好可以连续用三次正弦二倍角公式．
    
    $$
    \sin(8\theta)=2\sin(4\theta)\cos(4\theta)
    =8\sin\theta\cos\theta\cos(2\theta)\cos(4\theta)
    $$
    
    由于 $8\theta=\theta+2\pi$，左式等于 $\sin\theta$．约去非零的 $\sin\theta$，可知所求乘积为 $1/8$．其中 $\cos(4\pi/7)$ 和 $\cos(6\pi/7)$ 都为负，乘积的正号也可由象限核对．

***

## 5. 理论物理中的实战代数计算工具

### 5.1 物理三角级数复指数求和法

在量子光学干涉光栅、声学阵列以及统计力学配分函数求和中，经常需要计算有限项振动三角级数：

$$
S = \sum_{n=1}^M \sin n\theta, \quad C = \sum_{n=1}^M \cos n\theta
$$

**求解方法**：利用欧拉公式将实三角函数构造为复等比级数的虚部与实部：

$$
P = \sum_{n=1}^M e^{in\theta} = e^{i\theta} + e^{i2\theta} + \dots + e^{iM\theta}
$$

当 $e^{i\theta}\ne1$ 时，可用公比 $q=e^{i\theta}$ 的等比数列求和公式．

$$
P = e^{i\theta} \dfrac{e^{iM\theta} - 1}{e^{i\theta} - 1}
$$

**核心提因子技巧（半角提取）**：分子分母同除以或提出半角因子 $e^{i\theta/2}$：

$$
P = \dfrac{e^{i\theta/2}(e^{iM\theta} - 1)}{e^{i\theta/2} - e^{-i\theta/2}} = \dfrac{e^{i\dfrac{2M+1}{2}\theta} - e^{i\dfrac{\theta}{2}}}{2i\sin\dfrac{\theta}{2}} = -i\dfrac{\left[\cos\left(\dfrac{2M+1}{2}\theta\right) + i\sin\left(\dfrac{2M+1}{2}\theta\right)\right] - \left[\cos\dfrac{\theta}{2} + i\sin\dfrac{\theta}{2}\right]}{2\sin\dfrac{\theta}{2}}
$$

分别提取虚部与实部，得到通用物理结论：

$$
\sum_{n=1}^M \sin n\theta = \operatorname{Im}(P) = \dfrac{\cos\dfrac{\theta}{2} - \cos\left(\dfrac{2M+1}{2}\theta\right)}{2\sin\dfrac{\theta}{2}}
$$

$$
\sum_{n=1}^M \cos n\theta = \operatorname{Re}(P) = \dfrac{-\sin\dfrac{\theta}{2} + \sin\left(\dfrac{2M+1}{2}\theta\right)}{2\sin\dfrac{\theta}{2}}
$$

若 $\theta\in2\pi\mathbb Z$，每个指数项都等于 $1$，故 $S=0$ 且 $C=M$．

### 5.2 多值初等函数：复对数与复幂

对 $z\ne0$，复对数是满足 $e^w=z$ 的所有 $w$．用模长和辐角可以写出这些解．

$$
\ln z = \ln|z| + i\arg(z) = \ln|z| + i(\operatorname{Arg}z + 2k\pi) \quad (k \in \mathbb{Z})
$$

按 $-\pi<\operatorname{Arg}z\le\pi$ 选出的点值是对数的主值．负实轴两侧的辐角极限相差 $2\pi$，因此要把主值用作解析函数，就要从定义域中删去负实轴及原点．有关分支和割线的计算见[复对数的分支](analytic-continuation-and-branches.md#logarithm-branches)．

???+ example "典型例题：$\ln i$ 与纯虚数幂 $i^i$"
    1.  **计算 $\ln i$**：$|i| = 1, \operatorname{Arg}(i) = \frac{\pi}{2}$：
    
        $$
        \ln i = \ln 1 + i\left(\dfrac{\pi}{2} + 2k\pi\right) = i\left(\dfrac{\pi}{2} + 2k\pi\right) \quad (k \in \mathbb{Z})
        $$
    
        其主值为 $i\frac{\pi}{2}$．
    2.  **计算 $i^i$ 的所有可能值**：利用一般复数幂定义 $a^b = \exp(b\ln a)$：
    
        $$
        i^i = \exp(i\ln i) = \exp\left[i \cdot i\left(\dfrac{\pi}{2} + 2k\pi\right)\right] = e^{-\dfrac{\pi}{2} - 2k\pi} \quad (k \in \mathbb{Z})
        $$
    
        这些值都是正实数，因为指数中的两个 $i$ 相乘给出 $-1$．取 $k=0$ 时得到主值 $e^{-\pi/2}\approx0.20788$．

???+ example "例题：在复平面上解方程 $\sin z = 2$"
    由欧拉公式可以把这个方程化为关于 $e^{iz}$ 的二次方程．
    
    $$
    \sin z = \dfrac{e^{iz} - e^{-iz}}{2i} = 2 \implies e^{2iz} - 4i e^{iz} - 1 = 0
    $$
    
    解一元二次方程：
    
    $$
    e^{iz} = \dfrac{4i \pm \sqrt{-16 + 4}}{2} = (2 \pm \sqrt{3})i
    $$
    
    两边取复对数（注意 $(2 \pm \sqrt{3})i$ 的模为 $2 \pm \sqrt{3}$，辐角为 $\frac{\pi}{2} + 2k\pi$）：
    
    $$
    iz = \ln(2 \pm \sqrt{3}) + i\left(\dfrac{\pi}{2} + 2k\pi\right)
    $$
    
    由于 $\ln(2 - \sqrt{3}) = \ln\left(\frac{1}{2+\sqrt{3}}\right) = -\ln(2+\sqrt{3})$，除以 $i$ 整理得：
    
    $$
    z = \dfrac{\pi}{2} + 2k\pi \pm i\ln(2 + \sqrt{3}) \quad (k \in \mathbb{Z})
    $$

### 5.3 利用复指数求实数定积分

???+ example "例题：计算定积分 $\int_0^\pi \cos^n\theta\cos n\theta\,\mathrm{d}\theta$"
    设 $n$ 是非负整数．将两个余弦写成复指数，展开后就可识别哪些项的积分不为零．
    
    $$
    \cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}, \quad \cos n\theta = \dfrac{e^{in\theta} + e^{-in\theta}}{2}
    $$
    
    由二项式定理：
    
    $$
    (e^{i\theta} + e^{-i\theta})^n = \sum_{m=0}^n \binom{n}{m} e^{i(2m-n)\theta}
    $$
    
    因此被积函数展开为：
    
    $$
    \cos^n\theta \cos n\theta = \dfrac{1}{2^{n+1}} \sum_{m=0}^n \binom{n}{m} \left[e^{i 2m\theta} + e^{i 2(m-n)\theta}\right]
    $$
    
    利用复正交积分性质：$\int_0^\pi e^{i 2k\theta}\mathrm{d}\theta = \pi \delta_{k, 0}$（仅在 $k=0$ 时积分为 $\pi$，其余非零整数积分为 $0$）．  
    在求和项中：
    
    -   $e^{i 2m\theta}$ 仅在 $m = 0$ 时产生贡献 $\binom{n}{0}\pi = \pi$；
    -   $e^{i 2(m-n)\theta}$ 仅在 $m = n$ 时产生贡献 $\binom{n}{n}\pi = \pi$．
    
    两项相加即得：
    
    $$
    \int_0^\pi \cos^n\theta\cos n\theta\,\mathrm{d}\theta = \dfrac{1}{2^{n+1}}(\pi + \pi) = \dfrac{\pi}{2^n}
    $$

***

## 6. 复数在振动与波动中的应用 {#6-物理前沿与后续课程出口}

1.  对固定角频率 $\omega>0$ 的[交流稳态电路](../../electromagnetism/ac-circuit.md)，电压和电流都可写成复振幅与 $e^{i\omega t}$ 相乘后取实部．求时间导数时只须乘以 $i\omega$，因此可以像求电阻电路一样，用复阻抗 $i\omega L$、$1/(i\omega C)$ 和 $R$ 列出代数方程．
2.  对[单色电磁平面波](../../electromagnetism/maxwell.md)，可用常复振幅 $\mathbf E_0$ 写出 $\mathbf E(\mathbf r,t)=\operatorname{Re}[\mathbf E_0 e^{i(\mathbf k\cdot\mathbf r-\omega t)}]$．因为对每个空间坐标求导都会乘上对应的 $ik_j$，散度与旋度可以分别用 $i\mathbf k$ 和振幅做点乘与叉乘计算．
3.  在[量子力学](../../modern/quantum/wave-particle.md)中，给 $\psi$ 乘上相位因子 $e^{i\alpha}$ 会保持概率密度 $|\psi|^2$．如果 $\alpha$ 随位置变化，空间导数中会多出与 $\nabla\alpha$ 成正比的一项．在含电磁势的方程中，同时改变电磁势可以抵消这项变化，这就是电磁规范变换中的相位变换．

***

## 7. 学习衔接

-   [解析函数与柯西–黎曼条件](analytic-functions.md)从复导数的定义开始．
-   [解析延拓与分支](analytic-continuation-and-branches.md)从平方根绕原点一周开始，解释怎样选定对数和分数幂的解析分支．
-   **总览回顾**：参考 [复数与复变函数模块导览](../complex.md) 与 [数学物理方法课程路线](../../courses/mathematical-methods-for-physics.md)．

***

## 知识小测与巩固练习 {#practice}

1.  用极坐标计算 $\big[(1+i)/\sqrt 2\big]^{100}$．
2.  利用欧拉公式展开 $\cos(4\theta)$ 与 $\sin(4\theta)$．
3.  写出 $\ln(-1)$ 与 $i^{-2i}$ 的全部值．
