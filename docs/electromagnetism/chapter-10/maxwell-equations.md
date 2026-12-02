---
title: 麦克斯韦方程组
page_id: electromagnetism.chapter-10.maxwell-equations
status: draft
author: Physics Learning Wiki Team
description: 从定向通量和环量写出麦克斯韦方程的积分形式与微分形式，并导出电荷连续性方程．
prerequisites:
  - displacement-current
  - faraday-induction
  - gauss-law
  - electric-displacement
learning_objectives:
  - id: electromagnetism.chapter-10.maxwell-forms
    title: 转换麦克斯韦方程的两种形式并检验电荷守恒
    anchor: maxwell-equations
---

[第 10 章 麦克斯韦方程组与电磁波](../maxwell.md)

## 四条场方程

<span id="maxwell-equations"></span>

前一节给出了安培环路定律在有时变电场时的形式．把它与电磁感应定律以及电场、磁场的两条高斯定律合在一起，就得到**麦克斯韦方程组**．以下使用国际单位制．在宏观描述中，$\boldsymbol E$ 是电场，$\boldsymbol B$ 是磁感应强度，$\boldsymbol D$ 是[电位移](concept:electric-displacement)，$\boldsymbol H$ 是磁场强度．方程右边的 $\rho_{\rm f}$ 和 $\boldsymbol J_{\rm f}$ 分别表示自由电荷密度和自由电流密度．

设 $V$ 是固定体积，闭合面 $\partial V$ 取外法向．设 $S$ 是固定开曲面，边界 $\partial S$ 的绕行方向按右手定则与 $S$ 的法向配套．开曲面固定后，磁通量或电位移通量的时间变化就来自场本身．

### 积分形式

$$
\begin{aligned}
\oiint_{\partial V}\boldsymbol D\cdot\mathrm d\boldsymbol S
  &=\iiint_V\rho_{\rm f}\,\mathrm dV,\\
\oiint_{\partial V}\boldsymbol B\cdot\mathrm d\boldsymbol S
  &=0,\\
\oint_{\partial S}\boldsymbol E\cdot\mathrm d\boldsymbol l
  &=-\dfrac{\mathrm d}{\mathrm dt}\iint_S\boldsymbol B\cdot\mathrm d\boldsymbol S,\\
\oint_{\partial S}\boldsymbol H\cdot\mathrm d\boldsymbol l
  &=\iint_S\boldsymbol J_{\rm f}\cdot\mathrm d\boldsymbol S
    +\dfrac{\mathrm d}{\mathrm dt}\iint_S\boldsymbol D\cdot\mathrm d\boldsymbol S .
\end{aligned}
$$

电场高斯定律把穿出闭合面的 $\boldsymbol D$ 净通量与面内自由电荷相联系．磁场高斯定律给出磁通量的收支，穿入和穿出任何闭合面的磁通量大小相等．[法拉第电磁感应定律](../chapter-8/faraday-law.md)把磁通量的变化转换成电场环量，负号给出楞次定律所要求的环绕方向．安培–麦克斯韦定律把自由电流和电位移的变化共同计入 $\boldsymbol H$ 的环量．

### 微分形式

$$
\begin{aligned}
\nabla\cdot\boldsymbol D &= \rho_{\rm f},\\
\nabla\cdot\boldsymbol B &= 0,\\
\nabla\times\boldsymbol E &= -\partial_t\boldsymbol B,\\
\nabla\times\boldsymbol H &= \boldsymbol J_{\rm f}+\partial_t\boldsymbol D.
\end{aligned}
$$

$\partial_t$ 表示固定空间位置取时间偏导数．在真空中代入 $\boldsymbol D=\varepsilon_0\boldsymbol E$ 和 $\boldsymbol H=\boldsymbol B/\mu_0$，自由源就是全部源，分别以 $\rho$ 和 $\boldsymbol J$ 表示．此时可直接写成关于 $\boldsymbol E$ 与 $\boldsymbol B$ 的形式．

$$
\begin{aligned}
\nabla\cdot\boldsymbol E&=\dfrac{\rho}{\varepsilon_0},\\
\nabla\cdot\boldsymbol B&=0,\\
\nabla\times\boldsymbol E&=-\partial_t\boldsymbol B,\\
\nabla\times\boldsymbol B&=\mu_0\boldsymbol J+\mu_0\varepsilon_0\partial_t\boldsymbol E .
\end{aligned}
$$

把同样的代换用于积分式，就得到真空中的通量与环量关系，例如 $\oint_{\partial V}\boldsymbol E\cdot\mathrm d\boldsymbol S=Q_{\rm enc}/\varepsilon_0$．在物质中，$\boldsymbol D=\varepsilon_0\boldsymbol E+\boldsymbol P$ 将极化强度 $\boldsymbol P$ 计入场方程，$\boldsymbol H=\boldsymbol B/\mu_0-\boldsymbol M$ 将磁化强度 $\boldsymbol M$ 计入场方程．求解时要给出材料如何响应场，例如均匀、线性、各向同性且无色散时可取 $\boldsymbol D=\varepsilon\boldsymbol E$ 和 $\boldsymbol B=\mu\boldsymbol H$，其中 $\varepsilon$ 和 $\mu$ 是常量．

## 通量、环量与局域方程

高斯散度定理把穿过闭合面的净通量改写成体积内散度的积分．以电场高斯定律为例，

$$
\iiint_V \bigl(\nabla\cdot\boldsymbol D-\rho_{\rm f}\bigr)\,\mathrm dV=0 .
$$

在场和源光滑的区域内，$V$ 可取得任意小．如果括号里的量在某一点非零，由连续性可在该点附近选出一块同号的小体积，它的积分也会非零．因此括号必须处处为零．对磁通量用同一个定理就得到 $\nabla\cdot\boldsymbol B=0$．

斯托克斯定理把沿边界的环量改写成旋度穿过开曲面的通量．以安培–麦克斯韦定律为例，曲面固定，所以可以把时间偏导移入面积分．

$$
\iint_S
\bigl(\nabla\times\boldsymbol H-\boldsymbol J_{\rm f}-\partial_t\boldsymbol D\bigr)
\cdot\mathrm d\boldsymbol S=0 .
$$

小曲面的法向可以任意选，因此括号里的矢量在任何方向的分量都为零，就得到相应的旋度方程．同理，法拉第定律给出 $\nabla\times\boldsymbol E=-\partial_t\boldsymbol B$．从微分式出发，按同一法向积分再应用两条积分定理，就能恢复积分式．材料界面上的场可能跳变，可以用跨界面的窄矩形或薄小柱直接应用积分式来求跳变量．

## 电荷守恒的检验

对安培–麦克斯韦方程取散度时，$\nabla\cdot(\nabla\times\boldsymbol H)=0$．用电场高斯定律替换 $\boldsymbol D$ 的散度，就得到自由电荷连续性方程．

$$
0=\nabla\cdot\boldsymbol J_{\rm f}+\partial_t(\nabla\cdot\boldsymbol D)
=\nabla\cdot\boldsymbol J_{\rm f}+\partial_t\rho_{\rm f}.
$$

当自由电流从一点附近净流出时，$\nabla\cdot\boldsymbol J_{\rm f}>0$，局域自由电荷密度就会下降．如果删去位移电流项，方程会强制 $\nabla\cdot\boldsymbol J_{\rm f}=0$，从而无法描述充电极板上电荷的积累．

### 迁移练习

小圆环位于 $xy$ 平面，取 $+\boldsymbol e_z$ 为法向．穿过环面的磁通量在增加，而且磁场沿 $+\boldsymbol e_z$．从 $+z$ 一侧观察，电场环量会取哪个符号？

??? note "参考答案"
    右手拇指沿 $+\boldsymbol e_z$，四指指向逆时针．法拉第定律给出负环量，所以净环绕方向为顺时针．场具有绕圆心的轴对称性时，这也是沿圆周各点的切向电场方向．

- 积分形式与位移电流见 [OpenStax《University Physics Volume 2》§16.1](https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves)．
- 宏观场记号与两种形式见 [MIT 6.013《Electromagnetics and Applications》第 2 章 §2.1、§2.4.3](https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/5d9f5c06b6e82844f59979eeb093388c_MIT6_013S09_chap02.pdf)．

上一篇是[位移电流](./displacement-current.md)．下一页会由这组局域方程推导[电磁场的波动方程](./wave-equation.md)．
