---
title: 位移电流
page_id: electromagnetism.chapter-10.displacement-current
status: draft
author: Physics Learning Wiki Team
description: 比较充电电容器同一闭合曲线的两张跨面，由电通量的变化求位移电流和板隙中的磁场．
prerequisites:
  - ampere-circuital-law
  - charge-continuity
  - electric-flux
  - capacitance
learning_objectives:
  - id: electromagnetism.chapter-10.displacement-flux
    title: 由定向电通量求位移电流和磁场环量
    anchor: displacement-current
---

[第 10 章 麦克斯韦方程组与电磁波](../maxwell.md)

## 同一闭合曲线的两张跨面

设真空平行板电容器的圆形极板半径为 $a$，间距为 $d$，且 $d\ll a$．两根导线沿共同轴线接到极板中心．取 $+\boldsymbol e_z$ 从正极板指向负极板，充电电流 $I=\mathrm{d}Q/\mathrm{d}t>0$ 沿 $+\boldsymbol e_z$ 流入正极板，其中 $Q$ 是正极板上的电荷．变化足够慢时，电容器各处的传播延迟远小于充电的时间尺度，板隙内可用近似均匀的电场．

![同一条环绕进线的曲线 C 张开平面 S1 和绕过正极板的杯状曲面 S2，杯底伸进真空板隙](./images/capacitor-spanning-surfaces.svg)

图中沿轴线剖开了环绕进线的一条闭合曲线 $\mathcal C$，以及以它为边界的两张曲面．这样的曲面称为 $\mathcal C$ 的跨面．平面 $S_1$ 切穿进线，取法向 $+\boldsymbol e_z$，从而规定了 $\mathcal C$ 的绕行方向．把曲面沿轴向鼓出并绕过正极板，就得到 $S_2$．它的底部伸到两板之间，底部法向也是 $+\boldsymbol e_z$，因为整张曲面须与 $\mathcal C$ 的绕行方向相容．

把稳恒电流的[安培环路定律](../chapter-7/magnetic-flux-and-ampere-law.md)直接用于这个过程，右边就只含穿过所选曲面的电流 $I_{\rm cond}$．

$$
\oint_{\mathcal C}\boldsymbol B\cdot\mathrm d\boldsymbol l
=\mu_0 I_{\rm cond}
=
\begin{cases}
\mu_0 I, & S=S_1,\\
0, & S=S_2 .
\end{cases}
$$

左边只沿 $\mathcal C$ 积分，所以换一张曲面就出现两个值，说明稳恒电流的公式漏掉了充电时的一项．可以用[电荷](concept:electric-charge)守恒定位这一项．令闭合面 $\Sigma=S_2\cup(-S_1)$ 包住正极板和一小段进线，其中 $-S_1$ 表示翻转 $S_1$ 的法向．在电流流入 $\Sigma$ 的过程中，面内总电荷会增加．由电流连续性和[高斯定理](concept:gauss-law)，

$$
\begin{aligned}
\oint_{\Sigma}\boldsymbol J\cdot\mathrm d\boldsymbol S
  &=-\dfrac{\mathrm dQ_{\rm enc}}{\mathrm dt},\\
\varepsilon_0\dfrac{\mathrm d}{\mathrm dt}
\oint_{\Sigma}\boldsymbol E\cdot\mathrm d\boldsymbol S
  &=\dfrac{\mathrm dQ_{\rm enc}}{\mathrm dt}.
\end{aligned}
$$

把两个式子相加，闭合面的净通量就为零．展开 $\Sigma$ 后，穿过 $S_1$ 和 $S_2$ 的 $\boldsymbol J+\varepsilon_0\partial_t\boldsymbol E$ 通量因此相等．这个等式用到的是电荷守恒，适用于任意固定的两张跨面，只要它们围成的体积在场方程的定义域内．

## 位移电流与安培–麦克斯韦定律

<span id="displacement-current"></span>

真空中的**位移电流密度**是 $\boldsymbol J_{\rm d}=\varepsilon_0\partial_t\boldsymbol E$．对固定曲面 $S$ 积分，得到带方向的位移电流 $I_{\rm d}$．其中 $\Phi_E=\int_S\boldsymbol E\cdot\mathrm d\boldsymbol S$ 是[电通量](concept:electric-flux)．

$$
\begin{gathered}
I_{\rm d}=\varepsilon_0\dfrac{\mathrm d\Phi_E}{\mathrm dt},\\
\oint_{\mathcal C}\boldsymbol B\cdot\mathrm d\boldsymbol l
=\mu_0\int_S\bigl(\boldsymbol J+\varepsilon_0\partial_t\boldsymbol E\bigr)
\cdot\mathrm d\boldsymbol S .
\end{gathered}
$$

第二式是用总电流和 $\boldsymbol E,\boldsymbol B$ 表示的安培–麦克斯韦定律．在此模型中，$\boldsymbol J$ 包括导线和极板上电荷运动形成的电流密度．板隙里没有电荷穿过去，但 $\partial_t\boldsymbol E$ 的通量会贡献磁场环量．

在理想平行板模型中，板间电场 $E_z\simeq Q/(\varepsilon_0 A)$，其中 $A=\pi a^2$．图中 $S_2$ 的底部截住整个板隙的轴向通量，近似得到

$$
\varepsilon_0\dfrac{\mathrm d}{\mathrm dt}(E_z A)
\simeq\dfrac{\mathrm dQ}{\mathrm dt}=I .
$$

这个模型把板缘附近的非均匀场与 $S_1$ 的电通量变化略去，因此 $S_1$ 的贡献主要来自进线电流．换成实际场分布时，要把各曲面的两项贡献都计入，得到的总通量才会严格相等．

## 板隙内的磁场

另取一条位于板隙、垂直于轴线的同心圆，半径 $r<a$．从 $+\boldsymbol e_z$ 一侧望向圆面，按逆时针绕行，记正切方向为 $\boldsymbol e_\phi$．装置绕轴旋转后保持不变，所以磁场沿圆周的分量大小处处相同，左边就是 $2\pi rB_\phi$．张开的圆盘完全位于板隙，所截电通量约为 $E_z\pi r^2$，只占整块极板通量的 $r^2/a^2$．

$$
2\pi r B_\phi\simeq\mu_0 I\dfrac{r^2}{a^2},
\qquad
\boldsymbol B\simeq\dfrac{\mu_0 I r}{2\pi a^2}\boldsymbol e_\phi .
$$

这里磁场只沿 $\boldsymbol e_\phi$．装置关于任意包含轴线的平面都对称，磁场是轴矢量，所以反射后该平面内的磁场分量会反向，只有法向分量能保持不变．磁场在轴上趋于零，因为所截电通量随 $r^2$ 减少得比圆周长更快．这个结果也给出了[板间能量从哪一面流入](./electromagnetic-energy.md#capacitor-energy-flow)所需的磁场方向．

### 迁移练习

理想平行板电容器从充电转入放电的一段时间内，正极板仍带正电，$I=\mathrm d Q/\mathrm d t$ 已变成负值．保持板间圆盘法向不变，电场和磁场各指向哪里？

??? note "参考答案"
    因为 $Q$ 仍为正，板间电场继续沿 $+\boldsymbol e_z$．电场大小开始减小，所以位移电流为负，磁场随之改沿 $-\boldsymbol e_\phi$．

充电电容器的两张跨面与位移电流见 [OpenStax《University Physics Volume 2》§16.1](https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves)．

下一页是[麦克斯韦方程组](./maxwell-equations.md)．
