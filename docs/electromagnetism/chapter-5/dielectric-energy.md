---
title: 介质中的储能与受力
page_id: electromagnetism.electrostatics.chapter-5.dielectric-energy
status: draft
author: Physics Learning Wiki Team
description: 在线性可逆介质内推导储能，计算分层体系及介质插入电容器的固定电荷与电压过程．
prerequisites:
  - electric-displacement
  - electrostatic-energy
---

本页属于 [第 5 章：电介质](./index.md)，是本章第 6 个专题．

## 储能包含材料的响应代价

介质的极化会随充电改变，宏观储能不能只沿用真空 $\varepsilon_0E^2/2$ 然后忽略材料响应．本页在线性、可逆、几何和材料参数固定的静态模型中推导储能，再计算可移动介质的准静态力．先修是电容器能量、电源功与本构关系．

## 从充电功到能量密度

在线性介质中固定几何形状，把自由电荷从零按比例加到终值，电势也按同一比例增长．累加充电功得到 $W=\tfrac12\int\rho_f\varphi\,\mathrm dV$，其中自由电荷包括电极上的面电荷．为看清能量分布，取一个包住电荷的体积 $V$，把 $\rho_f=\nabla\cdot\boldsymbol D$ 代入．对 $\varphi\boldsymbol D$ 用乘积求导，再用散度定理得

$$
\frac12\int_V\varphi\rho_f\,\mathrm dV
=\frac12\oint_{\partial V}\varphi\boldsymbol D\cdot\mathrm d\boldsymbol S
+\frac12\int_V\boldsymbol E\cdot\boldsymbol D\,\mathrm dV
$$

末项的正号来自 $\nabla\varphi=-\boldsymbol E$．例如真空中有限大小的带电装置，取无穷远为零势；半径 $r$ 很大时，电势为 $O(1/r)$，而 $D_r=O(1/r^2)$．即使乘上球面面积，第一项仍趋于零．若只取极板间的一段体积，就须保留两端的表面积分．取全空间并满足上述衰减条件，在线性各向同性介质中得到

$$
W=\dfrac12\int\boldsymbol E\cdot\boldsymbol D\,\mathrm{d}V,
\qquad w=\dfrac12\boldsymbol E\cdot\boldsymbol D
=\dfrac12\varepsilon E^2
$$

这里的宏观储能包括可逆极化过程．对更一般但仍可逆的响应，应沿实际充电路径积分 $\mathrm{d}w=\boldsymbol E\cdot\mathrm{d}\boldsymbol D$；有滞回或损耗时，不能仅用终态 $\boldsymbol E,\boldsymbol D$ 的乘积描述全部输入功．上述简单式不无条件适用于非线性、色散或变形耦合介质．

## 铁电材料的极化回线

若电源缓慢改变电压，让一块铁电材料沿同一方向反复极化，在相同电场处可以测到两个不同的 $P$ 值．从正向饱和状态逐渐撤去外场，材料在 $E=0$ 时还能保持正的剩余极化 $P_r$．继续施加反向电场，极化才在 $E=-E_c$ 附近变号，其中 $E_c$ 是这条回线对应的矫顽场大小．

[![铁电极化示意回线，箭头从正饱和沿上支向左，从负饱和沿下支向右](./images/polarization-loop.svg)](./images/polarization-loop.svg)

图中沿闭合路径走一周后，材料回到原状态．电源在单位体积上做的净功为 $\oint E\,\mathrm dD$．因为 $D=\varepsilon_0 E+P$，真空项在整周上的积分为零，留下 $\oint E\,\mathrm dP$．在图示的取向下，这个正值等于回线包围的面积，单位为 $\mathrm{J/m^3}$．若只有电滞损耗，这些能量在一周内转化成热．仅知道终点的场和极化无法算出这笔损耗．

## 完整例题：介质充满电容器的两种过程

真空电容为 $C_0$，充至电压 $U_0$ 后，缓慢插入相对介电系数 $\varepsilon_r$ 的介质使其完全填充，末电容 $C_f=\varepsilon_rC_0$．

断开电源时 $Q=C_0U_0$ 固定，末电压 $U_f=U_0/\varepsilon_r$，储能从 $W_i=C_0U_0^2/2$ 降至 $W_f=W_i/\varepsilon_r$．忽略损耗时，差额成为对外机械功．

保持电源时电压不变，储能增加 $(\varepsilon_r-1)C_0U_0^2/2$；电源输入为 $U_0(Q_f-Q_i)=(\varepsilon_r-1)C_0U_0^2$，另一半输出为机械功．两个过程均可能把介质吸入，但能量来源的记账不同．

## 介质部分插入时的力

平板长度 $L$、宽度 $b$、间距 $d$，刚性介质板填满间距，插入长度为 $x$．忽略边缘的电容估计可按两个并排区域相加：

$$
C(x)=\dfrac{\varepsilon_0b}{d}\left[L+(\varepsilon_r-1)x\right]
$$

由能量法，固定电压时：

$$
F_x=\dfrac12U^2\dfrac{\mathrm{d}C}{\mathrm{d}x}
=\dfrac{\varepsilon_0(\varepsilon_r-1)bU^2}{2d}
$$

固定电荷时则为 $F_x=Q^2C'(x)/[2C(x)^2]$．两式均指向增大插入量的方向，前提为 $\varepsilon_r>1$ 的普通静态介质．实际局部力集中与边缘场有关；这里通过总电容随构型的领先变化求合力，不是声称没有边缘场也能在均匀体内找到全部局部力．

[![介质插入量增大使电容增大，能量法给出向内合力](./images/dielectric-insert.svg)](./images/dielectric-insert.svg)

## 即时辨析与迁移练习

把「介质使能量降低」当作普遍说法会混淆约束．固定电荷时储能降低，固定电压时储能增加，但有效能量含电源贡献后仍给出吸入趋势．

两层介质串联填充电容器，已知自由电荷 $Q$，求各层能量并与等效电容核验．

??? note "参考解答"
    两层 $D=Q/A$ 相同，$W_i=Q^2d_i/(2A\varepsilon_i)$．求和得 $W=Q^2(d_1/\varepsilon_1+d_2/\varepsilon_2)/(2A)=Q^2/(2C)$．不能把同一电压直接分别代到两层，因为串联时两层电压一般不同．

## 迁移练习：极板之间的液面会上升多高

两块竖直平行板下端浸在一大槽绝缘液体中，板宽 $b$，间距 $d$，恒定电压为 $U$．液体的质量密度为 $\rho_m$，相对介电常数为 $\varepsilon_r>1$．槽外液面高度近似不变，忽略边缘和毛细作用，液面位于极板中段．求板内液面高出槽外的高度 $h$，并预测交换电源两极会怎样．

??? note "先画出增高的一小层，再核对"
    液面上升 $\mathrm dh$ 后，一条面积 $b\,\mathrm dh$ 的空气间隙被液体替代．这条窄带与其余区域共用同一电压，所以 $\mathrm dC=(\varepsilon_r-1)\varepsilon_0b\,\mathrm dh/d$．电场向上的合力为 $U^2(\mathrm dC/\mathrm dh)/2$．
    
    板间多出的液柱体积为 $bdh$，重力为 $\rho_m gbdh$．两力平衡给出 $h=\varepsilon_0(\varepsilon_r-1)U^2/(2\rho_mgd^2)$．反接电源不改变高度，因为电压以平方进入．当 $U$ 趋于零，或介质的介电常数趋于空气值，液面高度差也趋于零．

## 学习衔接

前一页：[介质界面与静电场求解](./interfaces.md)；下一页：[本章综合练习](./exercises.md)．
