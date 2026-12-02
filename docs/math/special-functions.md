---
title: 常用特殊函数
status: review
author: Physics Learning Wiki Team
description: 按球面和圆柱边值、积分计算、量子束缚态选择特殊函数，并用具体例题练习正则性、带权投影和归一化．
---

<span id="常用特殊函数"></span>

## 按问题选择函数

球内的电势和圆膜的位移都可用分离变量求解．对球面边界，角向函数要经过南北两极，边界值可沿球面投影．对固定边缘的圆膜，径向解要经过膜心并在圆周归零，贝塞尔函数的正零点给出允许的频率．

| 问题              | 学习入口                                                                  |
| --------------- | --------------------------------------------------------------------- |
| 球面电势只随极角变化      | [勒让德多项式](./special-functions/legendre.md)，用正交投影求两半球电势的展开系数．           |
| 球面电势沿同一纬圈也有变化   | [球谐函数](./special-functions/spherical-harmonics.md)，分解不同方位角次数的贡献．      |
| 圆膜、圆柱及圆孔        | [贝塞尔函数](./special-functions/bessel.md)，根据分离常数和轴线附近的要求选解，再用圆盘面积元做带权投影． |
| 高斯积分、三角积分和高维球体积 | [伽马与贝塔函数](./special-functions/gamma-beta.md)，先认出积分中的幂次和指数因子，再代入参数．    |
| 一维量子谐振子         | [厄米多项式](./special-functions/hermite.md)，从波函数可归一化得到分立能级．               |
| 氢原子束缚态          | [连带拉盖尔多项式](./special-functions/laguerre.md)，利用原点条件和无穷远条件求径向波函数．       |

<span id="统一数学母体sturmliouville-理论"></span>

## 带权正交投影

正交投影可以从给定数据中读出每一项的振幅．例如，将圆盘上的径向函数乘以某个模式后积分，要用权函数 $r$，因为同样宽度的圆环在半径较大处有更大的面积．[Sturm–Liouville 特征值理论](./eigenfunction-methods/sturm-liouville.md)解释了分离后的微分方程和边界条件怎样给出特征函数及其正交权重．
