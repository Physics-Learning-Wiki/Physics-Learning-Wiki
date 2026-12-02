---
title: 第 7 章 恒定磁场与磁介质
page_id: electromagnetism.magnetostatics.chapter-7.index
status: draft
author: Physics Learning Wiki Team
description: 从稳恒电流求磁场，用洛伦兹力判断运动和受力，再用磁化、界面条件和安培环路定理求有气隙磁芯中的磁通．
prerequisites:
  - electric-charge
  - electric-flux
---

<span id="恒定磁场"></span>

同一根通电导线能使旁边的磁针偏转，也会受到邻近导线的作用力．在这两个问题中，都可以先根据已知的电流分布求磁场，再用求出的磁场计算受力．磁芯能集中磁通，本章最后用相同的场方程估算磁通如何穿过磁芯上的一小段气隙．

开始前应会在 [恒定电流与电路](./dc-circuit.md) 中用电流密度计算穿过定向截面的电流．推导会用到叉积和 [斯托克斯定理](../math/vector-analysis/integral-theorems.md#2-斯托克斯旋度定理-stokes-curl-theorem)，各页会说明怎样选微元、曲面法向和绕行方向．

## 阅读顺序

| 专题 | 读完后可以完成的任务 |
| --- | --- |
| [稳恒电流的磁场](./chapter-7/magnetic-field-from-currents.md) | 用毕奥–萨伐尔定律求直导线、圆电流和有限长螺线管轴线上的场． |
| [磁通与安培环路定理](./chapter-7/magnetic-flux-and-ampere-law.md) | 给磁通和穿面电流确定正号，选取能解出局部磁场的安培环路． |
| [磁力与带电粒子运动](./chapter-7/magnetic-forces-and-particle-motion.md) | 求导线受力与线圈力矩，判断粒子先向哪里偏转，并计算回旋与漂移． |
| [磁矢势、磁标势与磁偶极远场](./chapter-7/magnetic-potentials.md) | 用矢势统一稳恒磁场的局域方程，检验区域能否定义单值磁标势，求小电流环的远场． |
| [磁化、磁介质与气隙](./chapter-7/magnetic-media.md) | 从磁化求束缚电流，用磁通连续与安培环路定理解有气隙磁芯． |
| [综合练习与自测](./chapter-7/exercises.md) | 独立解题，并用方向、单位或极限核对结果． |

## 与下一章的衔接

下一章 [电磁感应](./induction.md) 继续使用定向曲面的磁通．固定线圈的磁场随时间变化，或线圈运动使它穿过不同的磁场区域时，穿过线圈的磁通都可能变化．

## 参考资料

-   中山大学物理与天文学院王鑫《电磁学 PA201》备份课件 EM-16 至 EM-20，用于校对毕奥–萨伐尔积分、典型电流分布、磁通与环路、磁矢势、磁力与粒子轨道．EM-17 的圆电流用于核对磁偶极轴线极限．
-   OpenStax《University Physics Volume 2》第 11、12 章，用于核对运动方向、载流导线受力、安培环路与材料响应．[第 11 章](https://openstax.org/books/university-physics-volume-2/pages/11-introduction) · [第 12 章](https://openstax.org/books/university-physics-volume-2/pages/12-introduction)
-   Hermann A. Haus、James R. Melcher《Electromagnetic Fields and Energy》第 8、9 章，用于补充磁势、磁标势绕行多值的例子、磁介质与磁路模型．[第 8 章](https://web.mit.edu/6.013_book/www/chapter8/8.html) · [第 9 章](https://web.mit.edu/6.013_book/www/chapter9/9.html)
-   Markus Zahn《Electromagnetic Field Theory: A Problem-Solving Approach》第 5 章第 5.5 节，用于核对等效体磁化电流、面磁化电流和界面条件．[MIT OpenCourseWare 教材](https://ocw.mit.edu/courses/res-6-002-electromagnetic-field-theory-a-problem-solving-approach-spring-2008/c3032bc0c615f6d752a650c45c63fed1_MITRES_6_002S08_chapter5.pdf#page=34)
