---
title: 复数与复变函数
assessments:
  - placement: footer
    set: math.complex-analysis.foundations
  - placement: footer
    set: math.complex-analysis.integrals-series
  - placement: footer
    set: math.complex-analysis.residue-physics
status: review
author: Physics Learning Wiki Team
description: 从复数的几何表示学习解析函数、复变积分、级数和留数，再用分支与锁孔围道计算含分数幂的积分．
page_id: math.complex-analysis.hub
---

<a id="复数与复变函数"></a>

在复平面上，乘以 $e^{i\theta}$ 会让一个复数绕原点转过角度 $\theta$．这使同频振动的叠加可以用复数加法计算．到了复变积分，复平面还提供了实轴以外的积分路径．例如，计算反常积分时可以把实轴的一段与圆弧连成闭路，并用被积函数在极点附近的展开求值．

## 知识全景逻辑图

```mermaid
flowchart TD
    A["复数的极坐标表示与复幂"] --> B["复导数与柯西–黎曼条件"]
    B --> C["围道积分与柯西积分公式"]
    C --> D["泰勒、洛朗展开与奇点分类"]
    D --> E["留数与实积分"]
    A -.-> F["对数与平方根的分支"]
    D --> F
    E --> G["锁孔围道"]
    F --> G
    E --> H["傅里叶变换与拉普拉斯变换"]
    G --> H
```

## 模块专题导航

<div class="grid cards" markdown>

-   **[1. 复数与几何表示](complex-analysis/complex-numbers.md)**

    ***

    用极坐标计算复数的乘积和方根，再用复指数计算三角和．

-   **[2. 解析函数与柯西–黎曼条件](complex-analysis/analytic-functions.md)**

    ***

    从差商判断函数何时可导，并用偏导数求共轭调和函数．

-   **[3. 复变积分与柯西定理](complex-analysis/contour-integrals.md)**

    ***

    从定向闭路上的积分求围道内的函数值和导数，并用扇形围道计算菲涅尔积分．

-   **[4. 级数展开与奇点](complex-analysis/series-expansion.md)**

    ***

    写出泰勒或洛朗级数，确定其收敛区域，并用负幂项分类孤立奇点．

-   **[5. 留数定理与实积分计算](complex-analysis/residue-calculus.md)**

    ***

    用洛朗展开中的一个系数计算围道积分，并估计接到实轴上的圆弧积分．

-   **[6. 解析延拓与分支](complex-analysis/analytic-continuation-and-branches.md)**

    ***

    沿复平面上的路径追踪平方根和对数的取值，选定割线后用锁孔围道求分数幂积分．

</div>

## 学习路线与自测实践衔接

第一次学习时，可以按卡片顺序阅读．学过孤立奇点以后，可用[留数的计算方法](complex-analysis/residue-methods.md)选择公式，先做[六套专项习题](complex-analysis/residue-exercises/index.md)，再完成[44 题综合卷](complex-analysis/residue-exercises/comprehensive.md)．

[数学物理方法课程路线](../courses/mathematical-methods-for-physics.md)接着介绍积分变换、偏微分方程及特殊函数．

## 知识小测与巩固练习 {#practice}

下方小测分别检查复数与解析性、复变积分与级数展开、留数与实积分．
