---
title: 电磁学课程路线
status: draft
author: Physics Learning Wiki Team
description: 面向本科初学者的十章电磁学路线，从静电场、稳恒电流和磁场学到感应、交流电路与电磁波．
---

## 课程目标与使用方式

这条路线面向首次系统学习电磁学的本科生，要求有基础力学、一元微积分和简单矢量运算．学习目标包括物理图像、完整推导、方法选择与条件核验；唯一性证明、球面镜像和电四极子均在必读范围．后五章逐步引入电流密度、磁通量和时变场．可沿同一个电容器追踪极板的电荷、导线的电流和场传入的能量．

## 五章静电学路线

| 阶段 | 学习入口 | 完成后的能力 |
| --- | --- | --- |
| 1 | [电荷与静电场](../electromagnetism/chapter-1/index.md) | 由给定电荷分布选择积分、对称性或割补方法，说明方向、分段区域和尺度近似． |
| 2 | [电势与静电场方程](../electromagnetism/chapter-2/index.md) | 在电荷、场和势之间转换，理解微分方程、远场展开与边界数据各自提供的信息． |
| 3 | [静电场中的导体与边值问题](../electromagnetism/chapter-3/index.md) | 把区域、源和导体约束写成边值问题，构造并验证平面与球面的镜像解． |
| 4 | [电容与静电能](../electromagnetism/chapter-4/index.md) | 界定能量系统与保持不变的量，以组装功和场能计算静电力并与直接受力核验． |
| 5 | [电介质](../electromagnetism/chapter-5/index.md) | 联立自由电荷、极化、本构与界面条件，解释材料中的场、储能及准静态受力． |

<span id="后续课程接口"></span>

## 从电流到电磁波

| 阶段 | 学习入口 | 完成后的能力 |
| --- | --- | --- |
| 6 | [稳恒电流与直流电路](../electromagnetism/dc-circuit.md) | 从电流连续性求导体各处的电流密度，再从场强求电压和功率． |
| 7 | [恒定磁场与磁介质](../electromagnetism/magnetostatics.md) | 计算典型电流分布的磁场，求带电粒子轨道，写出磁芯和气隙的场方程． |
| 8 | [电磁感应与电感](../electromagnetism/induction.md) | 选定同一回路取向，求感应电流并用机械功和电功核对方向． |
| 9 | [暂态与交流电路](../electromagnetism/ac-circuit.md) | 给开关后的电路确定初始条件，用复阻抗求正弦稳态的电流与平均功率． |
| 10 | [麦克斯韦方程组与电磁波](../electromagnetism/maxwell.md) | 用位移电流解释充电电容器的磁场，并从平面波的场算出传播方向、能流和辐射压． |

## 数学工具的进入时机

第一章在连续电荷模型中使用定积分和坐标微元；第二章由势引入方向导数与梯度，再由通量和环流引入散度、旋度与积分定理；第三章为唯一性推导 Green 恒等式．需要通用细节时，按需阅读 [矢量微分算子](../math/vector-analysis/operators.md)、[矢量积分定理](../math/vector-analysis/integral-theorems.md)及[曲线坐标系](../math/vector-analysis/curvilinear-coordinates.md)．第九章求暂态要用[二阶常微分方程](../math/differential-equations/second-order-ode.md)，求正弦稳态再用[复数](../math/complex-analysis/complex-numbers.md)表示振幅与相位．

## 怎样验证学习进度

前五章各有 12 道概念与方法自测和 3 道综合推导题，章末可开始对应的在线测验．第六至十章的习题和分步解答可直接在章末阅读，新编互动题集处于草稿阶段．做完推导后，可以换一个边界条件或电源连接方式，再看原解的哪一步需要重算．

## 课程之后

[光学](../optics/index.md)接着讨论波的叠加、偏振和传播．

中山大学物理学院的 3 套期中和期末试卷见[中山大学电磁学历年真题集](sysu-electromagnetism-exams.md)．

