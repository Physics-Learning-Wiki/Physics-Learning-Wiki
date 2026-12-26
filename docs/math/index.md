---
status: review
author: Physics Learning Wiki Team, WbZhou-phys
description: 数学工具知识模块导学看板与知识骨架，系统梳理微积分、线性代数、矢量分析、微分几何、微分方程、积分变换、复分析、本征函数方法、特殊函数、变分法与概率统计，并提供大学数学物理方法课程路线直达通道．
---

## 数学工具概览

第一次系统学习复积分、积分变换和边值问题，可以从 [数学物理方法课程路线](../courses/mathematical-methods-for-physics.md) 进入．路线从复平面上的围道走到热杆、球面和圆膜的定解问题，每个入口都说明了读完后可以独立做什么．

如果只想查当前物理问题需要的一种工具，可直接使用下方的专题目录．

***

## 1. 核心理论图景：数学工具与物理主线的双向赋能

数学工具库作为 Wiki 的核心底层支撑，与各大理论物理主线紧密耦合：

```mermaid
flowchart TD
    subgraph T1 ["① 经典力学与分析力学主线"]
        direction LR
        M1["变分法基础<br/>(作用量原理, Euler–Lagrange)"] --> P1["经典力学 / 理论力学<br/>(分析力学体系, 广义坐标, 守恒律)"]
        M2["矩阵与微振动<br/>(简正模, 本征值)"] --> P1
    end
    
    subgraph T2 ["② 电磁学与经典场论主线"]
        direction LR
        M3["矢量分析 & 积分定理<br/>(grad, div, curl, 高斯/斯托克斯)"] --> P2["电磁学 / 电动力学<br/>(麦克斯韦方程组微分/积分, 辐射场)"]
        M4["偏微分方程 & 格林函数<br/>(边值定解, 点源响应, 推迟势)"] --> P2
    end
    
    subgraph T3 ["③ 波动理论与光学主线"]
        direction LR
        M5["偏微分方程分离变量<br/>(波动方程本征模)"] --> P3["波动物理、光学与介质<br/>(波包色散, 驻波谐振, 干涉衍射)"]
        M6["积分变换与广义函数<br/>(Fourier, Laplace, 频域与波包)"] --> P3
    end
    
    subgraph T4 ["④ 近代物理与量子理论主线"]
        direction LR
        M7["算符谱理论 & 内积空间<br/>(Hilbert空间, 厄米算符)"] --> P4["近代物理 / 量子力学<br/>(态矢量演化, 氢原子能级, 中心势阱)"]
        M8["Sturm–Liouville & 特殊函数<br/>(Legendre, Bessel, 球谐函数)"] --> P4
    end
```

***

## 2. 知识模块全景与建设看板

根据 **Issue #14** 的长远规划，底层数学工具库划分为 11 个专业领域，兼顾自学者的 **顺序学习** 与物理正文的 **最小原子化引用**：

| 知识领域          | 包含的核心主题                                                                                                                                                                                                                                                                                                                                                                     | 建设状态                 | 支撑物理课程                             |
| :------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------- | :--------------------------------- |
| **基础微积分**     | [极限与连续](./calculus/limit.md)、[导数与微分](./calculus/derivative.md)、[积分学](./calculus/integral.md)                                                                                                                                                                                                                                                                                | **`status: review`** | 普通物理力学、热学宏观定律                      |
| **线性代数与算符代数** | [向量与矩阵](./linear-algebra/matrix.md)、[线性空间](./linear-algebra/space.md)、[线性算符](./linear-algebra/operators.md)、[本征值与对角化](./linear-algebra/eigenvalues.md)、[内积空间](./linear-algebra/inner-product.md)、[厄米与酉变换](./linear-algebra/hermitian-unitary.md)                                                                                                                            | **`status: review`** | 理论力学微振动简正坐标、量子力学力学量算符与表象变换         |
| **矢量分析与场论**   | [梯度、散度与旋度](./vector-analysis/operators.md)、[积分定理](./vector-analysis/integral-theorems.md)、[曲线坐标系](./vector-analysis/curvilinear-coordinates.md)                                                                                                                                                                                                                             | **`status: review`** | 流体力学、电磁场论、麦克斯韦方程组                  |
| **微分几何**      | [流形、张量、联络与曲率](./differential-geometry.md)：流形与坐标、切空间与张量、度规、微分形式、协变导数、测地线、黎曼/Ricci 曲率、Killing 矢量与积分                                                                                                                                                                                                                                                                           | **`status: review`** | 广义相对论、黎曼几何、场论与引力理论                 |
| **常微分与偏微分方程** | [常微分方程基础](./differential-equations/ode-intro.md)、[二阶线性微分方程](./differential-equations/second-order-ode.md)、[幂级数解法](./differential-equations/series-solution.md)、[三类物理偏微分方程](./differential-equations/pde-intro.md)、[分离变量法定解](./differential-equations/separation-of-variables.md)                                                                                            | **`status: review`** | 质点动力学、阻尼受迫振子、弦振动、静电边值问题            |
| **积分变换与广义函数** | [狄拉克 Delta 函数](./transforms/delta-function.md)、[傅里叶级数](./transforms/fourier-series.md)、[傅里叶变换](./transforms/fourier-transform.md)、[拉普拉斯变换](./transforms/laplace-transform.md)                                                                                                                                                                                               | **`status: review`** | 交流电分析、光学干涉与衍射、不确定性原理               |
| **复分析体系**     | [复数与几何表示](./complex-analysis/complex-numbers.md)、[解析函数](./complex-analysis/analytic-functions.md)、[复积分与柯西定理](./complex-analysis/contour-integrals.md)、[洛朗级数展开](./complex-analysis/series-expansion.md)、[留数定理与实积分计算](./complex-analysis/residue-calculus.md)、[解析延拓与分支](./complex-analysis/analytic-continuation-and-branches.md)                                             | **`status: review`** | 简谐振动相量法、二维静电复势、因果响应与色散关系           |
| **本征函数与格林函数** | [Sturm–Liouville 本征值理论](./eigenfunction-methods/sturm-liouville.md)、[格林函数方法](./eigenfunction-methods/greens-function.md)                                                                                                                                                                                                                                                    | **`status: review`** | 数理方法核心枢纽、点源激发电磁势、量子态展开与微扰论         |
| **特殊函数族**     | [伽马与贝塔函数](./special-functions/gamma-beta.md)、[勒让德多项式](./special-functions/legendre.md)、[球谐函数](./special-functions/spherical-harmonics.md)、[贝塞尔函数](./special-functions/bessel.md)、[厄米多项式](./special-functions/hermite.md)、[拉盖尔多项式](./special-functions/laguerre.md)                                                                                                          | **`status: review`** | 球对称/轴对称静电场、圆膜与波导、量子谐振子、氢原子轨道       |
| **变分法与极值原理**  | [变分法基础与欧拉 - 拉格朗日方程](./variational-methods/calculus-of-variations.md)                                                                                                                                                                                                                                                                                                        | **`status: review`** | 理论力学哈密顿原理、几何光学费马原理、量子微扰与变分法        |
| **概率论与数理统计**  | [概率论基础](./probability-statistics/basic-concepts.md)、[随机变量分布](./probability-statistics/one-dimensional-random-variables-and-distributions.md)、[数字特征](./probability-statistics/characteristic-values-of-random-variables.md)、[大数定律](./probability-statistics/law-of-large-numbers-and-central-limit-theorem.md)、[参数估计与假设检验](./probability-statistics/parameter-estimation.md) | **`status: review`** | 气体动理论速率分布、热力学与统计物理微观系综、实验物理误差与数据拟合 |

***

## 3. 学习与编写指引

[概率与统计导读](probability.md) 把已有的单变量分布和统计推断串联起来．多维分布和方差分析仍在规划中，需要从实验点估计斜率时，可直接学习 [直线拟合](../experiment/error-analysis/least-squares.md)．

复习完相关主题后，可在 [课程真题目录](../quiz/course-exams.md?keyword=%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6) 查看高等数学整卷练习．

1.  **从物理场景出发**：先确认要算的量和已知条件，再找相应的方法．例如要把力沿路径累加成做功，可从积分的微元和求和入手；
2.  **渐进式依赖**：
    -   基础微积分与矢量分析是全站所有物理学科的共同地基；
    -   微分几何是矢量分析与线性代数之后、通往广义相对论与黎曼几何的桥梁；
    -   微分方程、积分变换、复分析与特殊函数是进入大二大三理论物理的必修桥梁；
    -   概率与数理统计优先配合实验物理与统计物理阅读；
3.  **内容贡献约定**：参与数学工具编写时，请核对公式记号、读者任务与实际审阅状态，详情参见 [内容编写指引](../intro/writing.md)．
