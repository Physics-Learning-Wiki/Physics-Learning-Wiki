---
title: 稳恒传导与界面条件
page_id: electromagnetism.circuits.chapter-6.steady-conduction
status: draft
author: Physics Learning Wiki Team
description: 从电荷守恒和欧姆定律建立传导方程，用法向电流与切向电场的连续性求分区电场．
prerequisites:
  - charge-continuity
  - local-ohm-law
  - gradient
  - electric-displacement
learning_objectives:
  - id: electromagnetism.circuits.chapter-6.steady-conduction.boundary-equation
    title: 写出稳恒传导的电势方程及电极和绝缘边界条件
    anchor: steady-conduction
  - id: electromagnetism.circuits.chapter-6.steady-conduction.interface-matching
    title: 用法向电流与切向电场拼接分区解
    anchor: conduction-interface
---

## 传导方程与外边界

一块导电材料如果形状不规则，电流线就可能在材料内转弯，沿一条轴线积分也就无法给出每一点的电场．这时可以先求电势 $\varphi$，再计算电流密度．

<span id="steady-conduction"></span>

在稳恒直流条件下，电荷分布不随时间变化，磁场也不随时间变化，电场可以写成 $\boldsymbol E=-\nabla\varphi$．在没有电源驱动力的欧姆材料中，把 $\boldsymbol J=-\sigma\nabla\varphi$ 代入 [电荷连续性方程](./current-continuity.md#charge-continuity)，得到

$$
\nabla\cdot(\sigma\nabla\varphi)=0
$$

这里 $\sigma$ 是材料在各点的标量电导率．只有在 $\sigma$ 为正常数的区域，才能把它提出散度，得到 $\nabla^2\varphi=0$．为了确定具体解，需要把电流怎样进出材料告诉方程．例如，把金属电极视为等势面时，可以给定其电势作为边界条件．绝缘外壁没有法向电流，边界条件就是 $\boldsymbol J\cdot\boldsymbol n=0$．对有限正电导率的各向同性导体，绝缘面内侧因而有 $\boldsymbol E\cdot\boldsymbol n=0$，也就是电场沿表面．

对于均匀的欧姆材料，$\nabla\cdot\boldsymbol J=0$ 还给出 $\nabla\cdot\boldsymbol E=0$．如果介电系数 $\varepsilon$ 也均匀，[电位移的高斯定理](../chapter-5/displacement.md) 就给出自由体电荷密度 $\rho_{\mathrm f}=0$．载流子在近似电中性的材料内部仍会漂移，因为等量的反号电荷可以留在晶格上．

## 导电材料的界面

<span id="conduction-interface"></span>

取界面法向 $\boldsymbol n$ 从材料 1 指向材料 2，两种材料直接接触．把一个固定的小柱跨放在界面上，让两个底面平行于界面．靠材料 2 的底面外法向为 $+\boldsymbol n$，靠材料 1 的底面外法向为 $-\boldsymbol n$．如果界面没有作为独立导电薄层来输运电荷，小柱变薄时侧面电流便趋于零．界面达到稳恒后，小柱内的电荷也不再改变，因此两底面的电流通量之和为零．

$$
(\boldsymbol J_2-\boldsymbol J_1)\cdot\boldsymbol n=0
$$

[![跨过界面的小柱两底面外法向相反，法向电流从材料 1 流入材料 2](./images/conduction-interface.svg)](./images/conduction-interface.svg)

再取一个跨界面的窄矩形回路，长边平行于界面．两条长边沿回路的行进方向相反．当短边缩到零时，有界电场在短边上的积分也趋于零．稳恒电场沿闭合回路的积分为零，因此两条长边给出的切向分量必须相等．在这个有界电场、没有理想接触电势跳变的模型中，跨界面的短路径积分趋于零，普通接触面的电势也连续．

$$
\boldsymbol E_{2t}=\boldsymbol E_{1t},
\qquad
\varphi_2=\varphi_1
$$

用 $J_n$ 表示两侧共同的法向电流密度．两材料的法向电场分别是 $E_{1n}=J_n/\sigma_1$ 和 $E_{2n}=J_n/\sigma_2$．因此导电较差的一侧需要较强的法向电场才能维持同一电流．当 $J_n>0$ 且场与 $\boldsymbol n$ 成角 $\theta_i$ 时，代入 $\tan\theta_i=|\boldsymbol E_t|/E_{in}$ 可得 $\tan\theta_2=(\sigma_2/\sigma_1)\tan\theta_1$．这样就能判断电流斜穿界面时场线朝哪个方向折转．

### 界面电荷

小柱中电荷不再改变的条件容许存在固定的界面电荷．若两侧同时满足各向同性线性介电关系 $\boldsymbol D_i=\varepsilon_i\boldsymbol E_i$，取同一法向代入 [电介质界面条件](../chapter-5/interfaces.md)，得到自由面电荷密度

$$
\Sigma_{\mathrm f}=(\boldsymbol D_2-\boldsymbol D_1)\cdot\boldsymbol n
=J_n\left(\dfrac{\varepsilon_2}{\sigma_2}
-\dfrac{\varepsilon_1}{\sigma_1}\right)
$$

例如两侧的介电系数相同而 $\sigma_2=\sigma_1/2$，当 $J_n>0$ 时，材料 2 所需的法向电场是材料 1 的两倍，因此交界处的 $\Sigma_{\mathrm f}$ 为正．接通电源后电荷可先在界面累积，直到两侧的法向电流相同．

??? note "均匀材料内的电荷弛豫"
    若材料处处具有相同的 $\varepsilon$ 和 $\sigma$，并且在所研究的时间尺度上可以采用电准静态与欧姆近似，则 $\nabla\cdot\boldsymbol J=(\sigma/\varepsilon)\rho_{\mathrm f}$．代入连续性方程后，材料内部任一点的自由体电荷密度按 $\rho_{\mathrm f}(t)=\rho_{\mathrm f}(0)\exp(-t/\tau_{\mathrm r})$ 衰减，其中 $\tau_{\mathrm r}=\varepsilon/\sigma$．这个局部方程描述均匀区域内的体电荷，界面电荷的变化由跨界面的电流另行计算．

下一页从 [电场对载流子做功](./joule-heating.md) 求导体内的发热．法向条件、电势方程和弛豫模型可对照 Haus 和 Melcher 的教材 [Electromagnetic Fields and Energy，第 7 章](https://ocw.mit.edu/courses/res-6-001-electromagnetic-fields-and-energy-spring-2008/dd75cf8d0d3d03d6a6a986362e9870ab_07.pdf) §7.2 和 §7.9．
