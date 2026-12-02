---
title: 电磁场的波动方程
page_id: electromagnetism.chapter-10.wave-equation
status: draft
author: Physics Learning Wiki Team
description: 从无源区域的麦克斯韦方程推导电场与磁场的波动方程，并由材料常数求波速．
learning_objectives:
  - id: electromagnetism.chapter-10.source-free-wave-equation
    title: 由无源场方程推导波动方程和速度
    anchor: wave-equation
---

[第 10 章 麦克斯韦方程组与电磁波](../maxwell.md)

## 无源区域的场方程

没有自由电荷和自由电流的区域也能传播电磁波．例如，一束光通过远离光源的真空区域时，那里的电场和磁场都会随时间和位置变化．[麦克斯韦方程组](./maxwell-equations.md)给出了这些变化必须满足的关系．

设整个求解区域由同一种线性、各向同性、无耗且无色散的介质填满，用正的实常数 $\varepsilon,\mu$ 写出本构关系 $\boldsymbol D=\varepsilon\boldsymbol E$ 和 $\boldsymbol B=\mu\boldsymbol H$．真空对应 $\varepsilon=\varepsilon_0$ 和 $\mu=\mu_0$．由于 $\varepsilon$ 处处相同，又有 $\rho_{\rm f}=0$，电位移的零散度就给出电场的零散度．四条式子在这个区域简化为

$$
\begin{aligned}
\nabla\cdot\boldsymbol E&=0, &
\nabla\cdot\boldsymbol B&=0,\\
\nabla\times\boldsymbol E&=-\partial_t\boldsymbol B, &
\nabla\times\boldsymbol B&=\mu\varepsilon\,\partial_t\boldsymbol E .
\end{aligned}
$$

## 电场和磁场的波动方程

<span id="wave-equation"></span>

要得到只含电场的方程，可以先对法拉第定律再取一次旋度．右边于是出现 $\boldsymbol B$ 的旋度，正好可用安培–麦克斯韦定律消去．在场光滑的区域，空间偏导与时间偏导可以交换，所以

$$
\nabla\times(\nabla\times\boldsymbol E)
=-\partial_t(\nabla\times\boldsymbol B)
=-\mu\varepsilon\,\partial_t^2\boldsymbol E .
$$

左边的两次旋度可以用[矢量微分恒等式](../../math/vector-analysis/operators.md)展开．拉普拉斯算子 $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$ 在直角坐标中分别作用于各矢量分量．

$$
\nabla\times(\nabla\times\boldsymbol E)
=\nabla(\nabla\cdot\boldsymbol E)-\nabla^2\boldsymbol E
=-\nabla^2\boldsymbol E .
$$

最后一个等号使用了 $\nabla\cdot\boldsymbol E=0$．把两个负号约去，就得到电场的波动方程．求磁场时，从安培–麦克斯韦定律出发取旋度，再用法拉第定律消去电场．

$$
-\nabla^2\boldsymbol B
=\nabla\times(\nabla\times\boldsymbol B)
=\mu\varepsilon\,\partial_t(\nabla\times\boldsymbol E)
=-\mu\varepsilon\,\partial_t^2\boldsymbol B .
$$

因此两种场的每个直角坐标分量都满足相同的齐次波动方程．

$$
\begin{gathered}
\nabla^2\boldsymbol E-\dfrac{1}{v^2}\partial_t^2\boldsymbol E=0,\\
\nabla^2\boldsymbol B-\dfrac{1}{v^2}\partial_t^2\boldsymbol B=0,\\
v=\dfrac{1}{\sqrt{\mu\varepsilon}} .
\end{gathered}
$$

如果一个分量只随 $z$ 和 $t$ 变化，代入 $F(z-vt)$ 时，$\partial_z^2F=F''$，$\partial_t^2F=v^2F''$，两项就相消．波形上固定的点满足 $z-vt$ 为常数，所以这个波形会以速度 $v$ 沿 $+z$ 移动．真空的 $v=c=1/\sqrt{\mu_0\varepsilon_0}\simeq 3.00\times10^8\,\mathrm{m/s}$，也就是光速．

得到波动方程时已经消去了另一个场．例如，$\boldsymbol E=F(z-vt)\boldsymbol e_z$ 可以满足波动方程，但 $F$ 随 $z-vt$ 变化时，$\nabla\cdot\boldsymbol E=F'$ 会违反无源高斯方程．确定电磁场的解时，要用原来的散度和旋度方程把允许的电场与磁场配成一对．

### 迁移练习

某均匀无耗介质的 $\varepsilon=4\varepsilon_0$、$\mu=\mu_0$．一个频率为 $75\,\mathrm{MHz}$ 的平面波在其中传播，求速度与波长．

??? note "参考答案"
    代入本构常数得 $v=c/2\simeq1.50\times10^8\,\mathrm{m/s}$．因为波形在一个周期内前进一个波长，所以 $\lambda=v/f\simeq2.00\,\mathrm m$．

真空中的平面波速度与波动方程见 [OpenStax《University Physics Volume 2》§16.2](https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves)．

下一页用四条无源方程建立[平面电磁波与偏振](./plane-waves.md)的场关系．
