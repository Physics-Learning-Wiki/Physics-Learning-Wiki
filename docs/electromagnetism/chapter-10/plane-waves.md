---
title: 平面电磁波与偏振
page_id: electromagnetism.chapter-10.plane-waves
status: draft
author: Physics Learning Wiki Team
description: 由波矢确定均匀介质中平面波的传播方向，推导波阻抗，并用电场尖端的轨迹判断偏振．
learning_objectives:
  - id: electromagnetism.chapter-10.plane-wave-fields
    title: 从电场相位与介质参数确定磁场
    anchor: wave-impedance
  - id: electromagnetism.chapter-10.polarization-trajectory
    title: 用固定位置的电场轨迹判断偏振
    anchor: wave-polarization
---

[第 10 章 麦克斯韦方程组与电磁波](../maxwell.md)

## 波矢与相位

一束单频平面波在同一时刻具有平坦的等相位面．在无源、均匀、线性、各向同性、无耗且无色散的介质中，可以用波矢 $\boldsymbol k=k\hat{\boldsymbol k}$ 标记这些平面．相位记为 $\theta=\boldsymbol k\cdot\boldsymbol r-\omega t$，其中 $k>0$，$\omega>0$．同一时刻，$\boldsymbol k\cdot\boldsymbol r$ 相同的位置具有同一相位，因此等相位面垂直于 $\boldsymbol k$．跟随某个固定的相位时，沿 $\hat{\boldsymbol k}$ 的坐标每秒增加 $\omega/k$，所以 $\hat{\boldsymbol k}$ 是传播方向．

为同时表示各个分量的峰值和相位，将真实电场写成 $\boldsymbol E=\operatorname{Re}[\widetilde{\boldsymbol E}\,\mathrm e^{\mathrm i\theta}]$，并用同样的方式表示 $\boldsymbol B$．复振幅 $\widetilde{\boldsymbol E}$ 和 $\widetilde{\boldsymbol B}$ 在时空中保持不变．对 $\mathrm e^{\mathrm i\theta}$ 作空间或时间微分分别带出 $\mathrm i\boldsymbol k$ 和 $-\mathrm i\omega$，因此两个散度方程给出

$$
\boldsymbol k\cdot\widetilde{\boldsymbol E}=0,\qquad
\boldsymbol k\cdot\widetilde{\boldsymbol B}=0 .
$$

电场和磁场都在垂直于传播方向的平面内，因此平面电磁波是横波．将同样的微分规则用到法拉第定律，可得到磁场与电场的关系．

$$
\mathrm i\boldsymbol k\times\widetilde{\boldsymbol E}=
\mathrm i\omega\widetilde{\boldsymbol B},
\qquad
\widetilde{\boldsymbol B}
=\dfrac{1}{\omega}\boldsymbol k\times\widetilde{\boldsymbol E}.
$$

安培–麦克斯韦定律在这套记号下给出 $\boldsymbol k\times\widetilde{\boldsymbol B}=-\mu\varepsilon\omega\widetilde{\boldsymbol E}$．将刚求出的磁场代入，再用 $\boldsymbol k\times(\boldsymbol k\times\widetilde{\boldsymbol E})=-k^2\widetilde{\boldsymbol E}$，便得到 $k^2=\mu\varepsilon\omega^2$，与[波动方程](./wave-equation.md#wave-equation)给出的 $v=\omega/k$ 一致．

## 波阻抗与磁场方向

<span id="wave-impedance"></span>

上式的系数和波矢都取实值，所以取实部后仍有 $\boldsymbol B=\hat{\boldsymbol k}\times\boldsymbol E/v$．换成 $\boldsymbol H=\boldsymbol B/\mu$，就得到电场与磁场强度的比例．

$$
\boldsymbol H=\dfrac{1}{\eta}\hat{\boldsymbol k}\times\boldsymbol E,\qquad
\eta=\mu v=\sqrt{\dfrac{\mu}{\varepsilon}} .
$$

$\eta$ 叫作**波阻抗**，单位为 $\Omega$，因为它等于场强单位 $\mathrm{V/m}$ 与 $\mathrm{A/m}$ 的比值．在真空中 $\eta_0\simeq 377\,\Omega$，而 $|\boldsymbol E|/|\boldsymbol B|=c$．

![沿正 z 方向传播的平面波在同相位面内有沿正 x 的电场、沿正 y 的磁场，电场与磁场的叉积指向正 z](./images/plane-wave-directions.svg)

图中选取 $+\boldsymbol e_z$ 为传播方向，并画出同一时刻在某个波面上的场．电场沿 $+\boldsymbol e_x$ 时，$\boldsymbol e_z\times\boldsymbol e_x=\boldsymbol e_y$，所以磁场沿 $+\boldsymbol e_y$．经过半周期后，两种场一起反向，$\boldsymbol E\times\boldsymbol B$ 的方向仍然是 $+z$．

### 负向传播时的磁场

真空中已知 $\boldsymbol E=(30\,\mathrm{V/m})\cos(kz+\omega t)\,\boldsymbol e_x$，其中 $k,\omega>0$．相位不变时 $z$ 随 $t$ 减小，所以 $\hat{\boldsymbol k}=-\boldsymbol e_z$．磁场需要用 $(-\boldsymbol e_z)\times\boldsymbol e_x=-\boldsymbol e_y$ 定向，因此

$$
\boldsymbol B\simeq -(1.0\times10^{-7}\,\mathrm T)
\cos(kz+\omega t)\,\boldsymbol e_y .
$$

相位相同的余弦因子在叉积中平方，所以任何两场非零的时刻，$\boldsymbol E\times\boldsymbol B$ 都指向 $-z$．

## 线偏振、圆偏振与椭圆偏振

<span id="wave-polarization"></span>

**偏振**描述固定一点的电场矢量随时间怎样改变方向．在沿 $+z$ 传播的单频平面波上，可以沿两个垂直方向写出分量，其中 $E_{0x},E_{0y}$ 是峰值，$\delta$ 是 $y$ 分量相对于 $x$ 分量的相位差．

$$
\begin{gathered}
E_x=E_{0x}\cos\theta,\qquad E_y=E_{0y}\cos(\theta+\delta),
\\
\theta=kz-\omega t .
\end{gathered}
$$

当两个峰值都非零时，记 $X=E_x/E_{0x}$、$Y=E_y/E_{0y}$．展开第二个余弦，可得 $Y-X\cos\delta=-\sin\theta\sin\delta$．将它平方并用 $\sin^2\theta=1-X^2$ 消去时间变量，得到轨迹方程．

$$
X^2+Y^2-2XY\cos\delta=\sin^2\delta .
$$

![固定一点的电场尖端依次画出斜直线、圆和椭圆，坐标轴表示电场的两个横向分量](./images/polarization-trajectories.svg)

| 条件 | 固定一点的电场尖端轨迹 |
| --- | --- |
| 一个分量为零，或 $\delta$ 为 $\pi$ 的整数倍 | 沿固定方向来回移动，称为线偏振 |
| $E_{0x}=E_{0y}\ne 0$，且 $\delta=\pm\pi/2$，相差整周视为相同 | 圆，称为圆偏振 |
| 其他两个分量非零且轨迹未退化的情形 | 椭圆，称为椭圆偏振 |

轨迹方程给出形状，旋转方向可以用相邻两个时刻判断．例如令 $\delta=\pi/2$，在 $z=0$ 处从 $t=0$ 开始观察，分量依次为 $E_x=E_{0x}\cos\omega t$、$E_y=E_{0y}\sin\omega t$．从 $+z$ 一侧朝原点看，电场从 $+x$ 转向 $+y$，即沿逆时针转动．把相位差改成 $-\pi/2$ 后，微小正时间内的 $E_y$ 就变成负值，旋转方向随之翻转．

### 迁移练习

沿 $+z$ 传播的波在 $z=0$ 处有 $E_x=3\cos\omega t\,\mathrm{V/m}$、$E_y=-2\sin\omega t\,\mathrm{V/m}$．电场尖端画出什么图形？从 $+z$ 一侧朝原点看，起初朝哪个方向转动？

??? note "参考答案"
    电场沿两条坐标轴的峰值分别是 $3\,\mathrm{V/m}$ 和 $2\,\mathrm{V/m}$，所以是椭圆偏振．从 $t=0$ 开始，电场由 $+x$ 向 $-y$ 转动，从指定方向看为顺时针．

平面波的场关系、波阻抗与偏振见 [MIT 6.013《Electromagnetics and Applications》第 2 章 §2.2–2.3](https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/5d9f5c06b6e82844f59979eeb093388c_MIT6_013S09_chap02.pdf)．

[电磁场的能量与能流](./electromagnetic-energy.md)将用这里的电场和磁场计算单位面积通过的功率．
