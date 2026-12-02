---
title: 第 6 章 稳恒电流与直流电路
page_id: electromagnetism.circuits.chapter-6.index
status: draft
author: Physics Learning Wiki Team
description: 从电荷守恒和局域欧姆定律求导体中的电流与发热，再用电源和基尔霍夫定律求解稳恒直流电路．
prerequisites:
  - electric-potential
  - gradient
  - electric-displacement
---

<span id="恒定电流与电路"></span>

## 本章的物理问题

一根粗细均匀的电阻丝在稳恒通电时，各横截面的电流相同．一条同轴电缆的径向漏电流也可以在不同半径的圆柱面上保持相同，但每平方米每秒流过的电荷量会随半径改变．本章从每一点的电荷流动出发，求连续材料中的电场、电流和发热．如果导线的电压降可以忽略，且各元件只通过端口相连，就可以用节点电势和支路电流求解整个电路．

读完 [第 5 章综合练习](./chapter-5/exercises.md) 后，可以从 [电场方程的积分与微分形式](./chapter-2/field-equations.md) 回顾闭合面的外法向和散度，再复习怎样从 [电势梯度](./chapter-2/potential-gradient.md) 得到电场．本章约定电势为 $\varphi$，电势差为 $U_{AB}=\varphi_A-\varphi_B$．

## 阅读顺序

| 专题 | 读完后可以完成的任务 |
| --- | --- |
| [电流密度与连续性方程](./chapter-6/current-continuity.md) | 为截面选定方向，写出带符号的电流，从净流出量求区域内电荷的变化 |
| [局域欧姆定律与电阻](./chapter-6/ohmic-conduction.md) | 由载流子的漂移模型得到电导率，对沿途变化的截面积或电导率建立电阻积分 |
| [稳恒传导与界面条件](./chapter-6/steady-conduction.md) | 写出电势方程及边界条件，拼接两种导电材料中的场 |
| [焦耳热与电功率](./chapter-6/joule-heating.md) | 求单位体积的发热功率，并用端口电功率核对体积分 |
| [同轴电缆的漏电流](./chapter-6/coaxial-leakage.md) | 选取径向电流穿过的曲面，完整求出电势、电阻与功率 |
| [电动势、内阻与端电压](./chapter-6/emf-terminal-voltage.md) | 解释电源怎样维持电流，按支路方向计算端电压和电源功率 |
| [基尔霍夫定律与电路求解](./chapter-6/kirchhoff-rules.md) | 选定支路方向和独立回路，联立方程并检查功率收支 |

完成 [本章综合练习与自测](./chapter-6/exercises.md) 时，可以先在纸上写出每个电流所穿的面，或画出每条支路的参考箭头．[第 7 章 稳恒磁场](./magnetostatics.md) 会用本章得到的稳恒电流密度作为磁场的源．

## 参考资料

- 王鑫（中山大学物理与天文学院），《EM-14 恒定电流》，§14.1–14.4．
- Samuel J. Ling、Jeff Sanny、William Moebs，*University Physics Volume 2*，OpenStax，[第 9 章 Current and Resistance](https://openstax.org/books/university-physics-volume-2/pages/9-introduction) 和 [第 10 章 Direct-Current Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-introduction)．
- Hermann A. Haus、James R. Melcher，*Electromagnetic Fields and Energy*，[第 7 章 Conduction and Electroquasistatic Charge Relaxation](https://ocw.mit.edu/courses/res-6-001-electromagnetic-fields-and-energy-spring-2008/dd75cf8d0d3d03d6a6a986362e9870ab_07.pdf)，§7.2 和 §7.9．
