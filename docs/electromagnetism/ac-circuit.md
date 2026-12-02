---
title: 第 9 章 暂态与交流电路
page_id: electromagnetism.chapter-9.index
status: draft
author: Physics Learning Wiki Team
description: 从集总模型与开关初值出发，求解 RC、RL 和 RLC 电路的暂态，再用相量计算正弦稳态的谐振、带宽和平均功率．
---

<a id="交流电路"></a>

一套串联的电阻、电感和电容接上 $5.00\,\mathrm{V}$ 直流电源后，电容电压可以先升到 $8.65\,\mathrm{V}$，随后才回到 $5.00\,\mathrm{V}$ 附近．如果改接振幅固定的正弦电源，旋动频率旋钮就能找到电流最大的频率．这两个实验用的是同一条回路方程，只是换了电源电压随时间变化的方式．本章从选定回路、写出元件方程开始，分别求出开关后几毫秒内的信号，以及每个频率下等信号稳定后测得的电流和功率．

## 阅读顺序

先从 [恒定电流与电路](./dc-circuit.md) 回顾节点电流与回路电压的符号，再从 [电磁感应](./induction.md) 找到线圈电压与电流变化率的关系．如果需要补数学工具，可以先读 [一阶微分方程](../math/differential-equations/ode-intro.md) 中的变量分离，再查 [二阶常系数方程](../math/differential-equations/second-order-ode.md) 与 [复指数表示](../math/complex-analysis/complex-numbers.md#简谐振动的复数表示)．

| 专题 | 读完后可以完成的计算 |
| --- | --- |
| [集总电路与元件方程](./chapter-9/lumped-circuit.md) | 估算传播延迟，给电压、电流统一定号，然后列出回路方程 |
| [RC 与 RL 电路的暂态](./chapter-9/rc-rl-transients.md) | 从切换前的状态和切换后的接线求瞬时值与时间常数 |
| [串联 RLC 电路的暂态](./chapter-9/rlc-transients.md) | 用两个初值定出解，预测过冲，并核对能量收支 |
| [正弦稳态、相量与复阻抗](./chapter-9/phasors-and-impedance.md) | 选相位参考，计算给定频率下电流的大小和相位 |
| [交流功率与串联谐振](./chapter-9/resonance-and-power.md) | 从两处半功率点求带宽，并用暂态数据交叉检验 |

## 本章练习与后续学习

在 [综合练习与自测](./chapter-9/exercises.md) 中，可以分别练习开关初值、相位参考和从测量数据估计元件参数．正文统一让电流从所标的正端流入各无源元件，相量的模采用有效值．用示波器读出的振幅先换算成有效值，再代入功率公式．

本章把连线上的传播时间当作远短于观测时间的量．如果同一根线上不同位置的波形已有可辨认的延迟，就要用空间坐标描述信号如何传播．[麦克斯韦方程组与电磁波](./maxwell.md) 将从时变电场和磁场的方程求出传播速度．
