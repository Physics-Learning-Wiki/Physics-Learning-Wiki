---
title: 第 10 章 麦克斯韦方程组与电磁波
page_id: electromagnetism.chapter-10
status: draft
author: Physics Learning Wiki Team
description: 从充电电容器的位移电流建立麦克斯韦方程组，推导电磁波，计算场的能流与真空中的辐射压．
prerequisites:
  - electric-flux
  - capacitance
  - electric-displacement
---

<span id="麦克斯韦方程组与电磁波"></span>

电容器充电时，导线中的电流使磁场沿导线环绕．用同一条闭合曲线计算磁场环量时，可以选一张穿过导线的曲面，也可以把曲面绕进真空板隙．导线把电荷送上极板，板隙中的电场随之增强．把电通量的变化计入安培环路定律后，两张曲面就给出同一个磁场环量．这个修正也使没有电荷和电流的区域能支持传播的电磁波．

从 [交流电路](./ac-circuit.md) 过来时，可以先用充电电流等于极板电荷的变化率这个关系．本章会用右手定则确定曲面的朝向，用 [散度与旋度](../math/vector-analysis/operators.md) 写出场在一点附近的变化，再用 [矢量积分定理](../math/vector-analysis/integral-theorems.md) 在局域方程和通量、环量之间转换．

## 阅读顺序

1.  [位移电流](./chapter-10/displacement-current.md) 从同一闭合曲线张开的两张曲面入手，算出电通量的变化率和板隙中的磁场．
2.  [麦克斯韦方程组](./chapter-10/maxwell-equations.md) 把定律写成积分式和微分式，并用连续性方程检查修正后的安培定律．
3.  [电磁场的波动方程](./chapter-10/wave-equation.md) 从无源区域的场方程消去另一个场，求出传播速度．
4.  [平面电磁波与偏振](./chapter-10/plane-waves.md) 由相位判断传播方向，再求磁场、波阻抗和电场尖端的轨迹．
5.  [电磁场的能量与能流](./chapter-10/electromagnetic-energy.md) 用坡印廷定理计算功率，追踪能量如何从侧面流入充电电容器．
6.  [辐射压](./chapter-10/radiation-pressure.md) 从真空电磁波输运的动量算出平面吸收体和反射体承受的压力．
7.  [章末练习](./chapter-10/exercises.md) 提供概念自测、综合推导和分步答案．

固定一点观察电场尖端的运动，就是下一阶段讨论光偏振的出发点．可先用 [电场分量的相位差](./chapter-10/plane-waves.md#线偏振圆偏振与椭圆偏振) 判别偏振，再到 [双缝干涉](../optics/interference.md) 考察两束相干光的相位差．光学偏振器件专题仍在建设中．需要按卷练习能流和电磁波时，可以从 [中山大学电磁学历年真题集](../courses/sysu-electromagnetism-exams.md) 选 2018、2019 或 2021 学年的期末卷．
