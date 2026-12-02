---
title: 基尔霍夫定律与电路求解
page_id: electromagnetism.circuits.chapter-6.kirchhoff-rules
status: draft
author: Physics Learning Wiki Team
description: 从电荷守恒和稳恒电场的环路积分导出基尔霍夫定律，求解两电源直流网络并校验功率．
prerequisites:
  - electromotive-force
  - charge-continuity
  - electric-potential
learning_objectives:
  - id: electromagnetism.circuits.chapter-6.kirchhoff-rules.network-laws
    title: 给节点电流和回路电势变化赋予符号并选出独立方程
    anchor: kirchhoff-rules
  - id: electromagnetism.circuits.chapter-6.kirchhoff-rules.branch-currents
    title: 求解含多个电源的稳恒网络并核对能量收支
    anchor: branch-current-example
---

## 节点与回路

如果导线上的电压降可以忽略，由这些导线连在一起的接点就可以视为同一个**节点**，共用一个电势．通过电阻、电源等元件连接两个节点的路径称为**支路**．在稳恒直流模型里，支路的电流和两端电势差描述了元件与电路其余部分的联系．这种建模方式称为集总电路．

<span id="kirchhoff-rules"></span>

### 节点电流定律

用一个闭合面围住节点，使它只在各支路上与导线相交．稳恒时这个区域内的总电荷不变，因此其向外的总电流为零．先给各支路任选一个电流的参考方向．在节点方程中，箭头在支路 $k$ 上指向节点外时取 $s_k=+1$，指向节点内时取 $s_k=-1$．因此节点电流定律为

$$
\sum_{\text{节点各支路}}s_k I_k=0
$$

若解出的 $I_k$ 为负，就说明实际方向与参考箭头相反．

### 回路电压定律

任意固定闭合回路中，稳恒磁场没有时变磁通，电场线积分为零．电势变化逐段相加，走一周回到同一点时总和为零．这就是回路电压定律．

$$
\sum_{\text{回路各段}}\Delta\varphi=0
$$

每一项 $\Delta\varphi$ 都用走过该段后的电势减去出发时的电势．先选回路的行进方向，再按下表写符号．

| 沿回路经过的元件和方向 | 电势变化 $\Delta\varphi$ |
| --- | --- |
| 电阻 $R$，沿支路参考电流 $I$ 的箭头 | $-IR$ |
| 电阻 $R$，逆支路参考电流 $I$ 的箭头 | $+IR$ |
| 理想电源，从电动势的负端到正端 | $+\mathcal E$ |
| 理想电源，从电动势的正端到负端 | $-\mathcal E$ |

实际电源可以拆成一个理想电源和一个串联的内阻，各自按规则计入．如果回路穿过显著的时变磁通，沿实物回路的电场积分须计入感应电动势．这会在 [电磁感应](../induction.md) 中推导．

### 独立方程与串并联

连通电路若有 $N$ 个节点和 $B$ 条支路，可以取 $N-1$ 个独立的节点方程．如果把各节点方程全加起来，每条支路会在两端各出现一次且符号相反，因此最后一个方程可由其余方程得到．一组节点方程的线性组合如果能让每条支路都抵消，支路两端的节点权重必然相同．连通性保证这些权重全相等，所以上述相加关系就是唯一需要去掉的重复关系．

可以从 $B$ 条支路中先选 $N-1$ 条，使所有节点相连且没有回路．这是电路的生成树．每补回一条未选的支路，都可以沿树上连接其两端的唯一路径闭合成一个回路．每个这样得到的回路都含有自己独有的补回支路，所以可选出 $B-N+1$ 个独立回路．

两个电阻串接且中间没有分支时，节点定律给它们相同的电流．回路定律让两段电势降相加，因此 $R_{\mathrm{eq}}=R_1+R_2$．并联电阻接在同一对节点上，用同一个电势差分别除以各电阻，再按节点定律相加，就得到 $1/R_{\mathrm{eq}}=1/R_1+1/R_2$．

## 两个电源并接在负载两端

<span id="branch-current-example"></span>

图中三条支路连接节点 $A$ 与 $B$，先规定每条支路的参考电流 $I_1,I_2,I_3$ 都从 $A$ 指向 $B$．上、下两条支路的理想电源正端都朝向 $B$，分别串联一个电阻．取 $\mathcal E_1=10\,\mathrm V$、$\mathcal E_3=4\,\mathrm V$，各支路的电阻为 $R_1=2\,\mathrm\Omega$、$R_2=R_3=4\,\mathrm\Omega$．这里的电阻可以包括相应电源的内阻．

[![两节点间有三条支路，上下两支路各有正端朝向 B 的电源和电阻，中间支路只有电阻](./images/three-branch-circuit.svg)](./images/three-branch-circuit.svg)

在节点 $A$，三个参考箭头都指向外侧，所以 $I_1+I_2+I_3=0$．选上支路去、中支路回作为一个回路，再选下支路去、中支路回作为另一个回路．每次沿中支路返回都逆着它的参考电流，因而有

$$
\mathcal E_1-R_1I_1+R_2I_2=0,
\qquad
\mathcal E_3-R_3I_3+R_2I_2=0
$$

电势差可以直接用中间的电阻表示为 $U_{AB}=R_2I_2$．把回路方程写成 $I_1=(U_{AB}+\mathcal E_1)/R_1$ 和 $I_3=(U_{AB}+\mathcal E_3)/R_3$，代入节点方程即可求得 $U_{AB}=-6\,\mathrm V$．三条支路的电流为

$$
I_1=2.0\,\mathrm A,\qquad
I_2=-1.5\,\mathrm A,\qquad
I_3=-0.5\,\mathrm A
$$

下支路的电流从 $B$ 流回 $A$，进入下方电源的正端．因此上方电源提供的 $20\,\mathrm W$ 中有 $2\,\mathrm W$ 被下方电源吸收．用三段电阻的 $I^2R$ 求和得到 $8\,\mathrm W+9\,\mathrm W+1\,\mathrm W=18\,\mathrm W$，恰好等于两电源送出的净功率．

可以用 [本章综合练习](./exercises.md) 检查一处新节点的电势和各支路的功率．串并联和回路符号可对照 OpenStax 的 [§10.2 Resistors in Series and Parallel](https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel) 和 [§10.3 Kirchhoff’s Rules](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules)．
