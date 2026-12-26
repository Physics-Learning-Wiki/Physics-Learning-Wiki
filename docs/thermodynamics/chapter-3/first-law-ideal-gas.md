---
author: Physics Learning Wiki, Leafuke
status: review
description: 计算理想气体典型过程的热量、功和内能变化，检验可逆绝热与多方过程的适用条件．
prerequisites:
  - ideal-gas-law
  - heat-capacity
---

## 热力学第一定律对理想气体的应用

在热力学中，理想气体是研究气态物质热力学性质的理想模型．热力学第一定律给出：

$$
Q = \Delta U + A
$$

对于 $\nu$ 摩尔的理想气体，内能仅是温度的函数；在摩尔定容热容不随温度变化的近似下，$\Delta U = \nu C_{V,m} \Delta T$．下文固定物质的量，只计算体积功，假设 [热容](concept:heat-capacity) 在考察范围内近似不变．用气体压强计算边界功时，假定过程准静态且没有摩擦耗散．

## 核心内容

### 等体过程

**等体过程（Isochoric process）** 是指系统体积保持不变的过程，即 $V = \text{const}$ 或 $\text{d}V = 0$．

在等体过程中，气体不对外做功，也不接收 **外界的功**：

$$
A = \int_{V_1}^{V_2} p \,\text{d}V = 0
$$

根据热力学第一定律，系统吸收的热量全部用于增加系统的内能：

$$
Q_V = \Delta U = \nu C_{V,m} (T_2 - T_1) = \nu C_{V,m} \Delta T
$$

其中 $C_{V,m}$ 为理想气体的摩尔定容热容．

### 等压过程

**等压过程（Isobaric process）** 是指系统压强保持不变的过程，即 $p = \text{const}$ 或 $\text{d}p = 0$．

在等压过程中，**气体对外做的功** 为：

$$
A = \int_{V_1}^{V_2} p \,\text{d}V = p(V_2 - V_1) = p \Delta V
$$

根据理想气体物态方程 $pV = \nu RT$，做功也可表示为 $A = \nu R (T_2 - T_1) = \nu R \Delta T$．

系统在等压过程中吸收的热量为：

$$
Q_p = \nu C_{p,m} \Delta T
$$

其中 $C_{p,m}$ 为理想气体的摩尔定压热容．根据热力学第一定律 $Q_p = \Delta U + A$，可以推导出迈耶公式（Mayer's relation）：

$$
\nu C_{p,m} \Delta T = \nu C_{V,m} \Delta T + \nu R \Delta T \implies C_{p,m} = C_{V,m} + R
$$

### 等温过程

**等温过程（Isothermal process）** 是指系统温度保持不变的过程，即 $T = \text{const}$ 或 $\text{d}T = 0$．

由于理想气体的内能仅是温度的函数，因此在等温过程中，内能变化为零：

$$
\Delta U = 0
$$

根据热力学第一定律，系统吸收的热量全部用来对外做功：

$$
Q_T = A = \int_{V_1}^{V_2} p \,\text{d}V = \int_{V_1}^{V_2} \dfrac{\nu RT}{V} \,\text{d}V = \nu RT \ln\dfrac{V_2}{V_1}
$$

由玻意耳定律 $p_1 V_1 = p_2 V_2$，做功及吸热也可表示为：

$$
Q_T = A = \nu RT \ln\dfrac{p_1}{p_2}
$$

### 绝热过程

**绝热过程（Adiabatic process）** 是指系统与外界没有热量交换的过程，要求每一步均有 $\delta Q=0$．仅仅全程的净热量 $Q=0$ 还不足以判定绝热，因为不同阶段的吸热和放热可能恰好抵消．

???+ note "适用条件"
    1.  良好绝热材料包围的系统内发生的过程．
    2.  进行得足够快，以至于来不及与外界交换热量的过程．比如声音的传播．

根据热力学第一定律，绝热过程中外界对系统做功等于系统内能的增加（或系统对外做功等于内能的减少）：

$$
\text{d}U + \delta A = 0 \implies \nu C_{V,m} \,\text{d}T + p \,\text{d}V = 0
$$

结合理想气体物态方程微分形式 $p \,\text{d}V + V \,\text{d}p = \nu R \,\text{d}T$，可推导理想气体可逆绝热过程方程．引入绝热指数（比热容比，adiabatic index）$\gamma = \frac{C_{p,m}}{C_{V,m}}$，取 $\gamma$ 为常量．先用 $p=\nu RT/V$ 代入绝热方程，再除以 $\nu C_{V,m}T$．由迈耶公式 $R/C_{V,m}=\gamma-1$ 得

$$
\dfrac{\mathrm dT}{T}+(\gamma-1)\dfrac{\mathrm dV}{V}=0 .
$$

对初末状态之间积分，得到 $\ln(T_2/T_1)+(\gamma-1)\ln(V_2/V_1)=0$．取指数，得到温度和体积之间的关系．再用物态方程消去温度或体积，得到三种等价的 **绝热泊松公式（Poisson's relations）**．绝热只排除了换热，向真空自由膨胀等不可逆过程不能套用这些公式．

$$
pV^\gamma = \text{const}
$$

$$
TV^{\gamma-1} = \text{const}
$$

$$
p^{1-\gamma}T^\gamma = \text{const}
$$

在绝热过程中，气体对外做功为：

$$
A = -\Delta U = -\nu C_{V,m} (T_2 - T_1) = \dfrac{\nu R}{\gamma - 1}(T_1 - T_2) = \dfrac{p_1 V_1 - p_2 V_2}{\gamma - 1}
$$

### 实际应用

热力学定律对理想气体的应用在诸如大气物理学等领域有着广泛且直观的体现．

<span id="干绝热递减率"></span>

#### 大气的垂直温度梯度

在对流层中，当我们假设一个干燥空气微团快速上升时，由于空气导热性极差且上升迅速，该过程可视为 **绝热膨胀** 过程．

设气团压强始终与周围大气接近，且在所考察的小段内气团与环境的密度差可忽略．随高度 $z$ 增加，周围大气压强 $p$ 下降，遵守流体静力学方程 $\text{d}p = -\rho g \,\text{d}z$．利用理想气体物态方程 $\rho = \frac{pM}{RT}$ 和绝热方程 $T \propto p^{\frac{\gamma-1}{\gamma}}$ 微分形式 $\frac{\text{d}T}{T} = \frac{\gamma-1}{\gamma}\frac{\text{d}p}{p}$，我们可以得到干绝热递减率（Dry adiabatic lapse rate）：

$$
\Gamma_d = -\dfrac{\text{d}T}{\text{d}z} = \dfrac{\gamma - 1}{\gamma} \dfrac{Mg}{R} = \dfrac{g}{c_p}
$$

其中 $c_p$ 是空气的比定压热容（比热容）．取教学参数 $g=9.8\,\mathrm{m/s^2}$、$c_p=1.0\times10^3\,\mathrm{J/(kg\cdot K)}$，此数值约为 $9.8 \,^\circ \text{C}/\text{km}$．这是干空气团在近似可逆绝热、与周围压强随时接近平衡的模型下，每上升一千米的降温幅度．实际环境气温的垂直梯度可以不同．比较 [等温气柱](../chapter-2/boltzmann-density-distribution.md#barometric-law) 时，要分清在同一时刻比较不同气层和跟随同一气团上升．

#### 焚风

**焚风（Foehn wind）** 是一种常见于山脉背风坡的干热风，其形成原理是热力学过程在大气中的典型应用．

1.  **迎风坡上升**：湿润气流在迎风坡被迫抬升．最初沿干绝热递减率降温，当达到露点温度后水汽凝结，释放潜热．此时空气沿 **湿绝热递减率**（因凝结放热，降温较干绝热过程慢，具体数值随温度和压强改变）继续降温，并在山顶附近形成降水，失去大量水分．
2.  **背风坡下降**：越过山脉后，原本潮湿的空气已经干燥．在背风坡下沉过程中，气压增大，空气做绝热压缩．由于是干空气，沿 **干绝热递减率** 升温（升温快）．
3.  **结果**：当气流到达背风坡山麓时，其温度比迎风坡同海拔处高得多，且因为水汽已经流失，变得异常干燥，形成「焚风」．

### 多方过程

**多方过程（Polytropic process）** 是指在过程进行期间系统摩尔热容保持不变的过程（$C_m = \text{const}$）．这是等温、等压、等体和绝热过程的一般化．

根据热力学第一定律的微分形式 $\delta Q = \text{d}U + \delta A$：

$$
\nu C_m \,\text{d}T = \nu C_{V,m} \,\text{d}T + p \,\text{d}V
$$

结合理想气体物态方程，在 $C_m\ne C_{V,m}$ 时用 $\nu R\,\mathrm dT=p\,\mathrm dV+V\,\mathrm dp$ 消去温度变化，整理为 $\mathrm dp/p+n\,\mathrm dV/V=0$．积分便得 **多方过程方程式**

$$
pV^n = \text{const}
$$

其中 $n$ 称为 **多方指数（Polytropic index）**，其与摩尔热容的关系为：

$$
n = \dfrac{C_m - C_{p,m}}{C_m - C_{V,m}}
$$

多方过程涵盖了多种典型过程，等体过程须单独取 $C_m=C_{V,m}$，等温过程不能用有限的过程热容表示．下表中的无穷大只表示极限情形．

| 过程名称 |  摩尔热容 $C_m$  |   多方指数 $n$   |            多方方程            | 过程特征       |
| :--- | :----------: | :----------: | :------------------------: | :--------- |
| 等压过程 |   $C_{p,m}$  |      $0$     |     $p = \text{const}$     | 压强不变       |
| 等温过程 | $\pm \infty$ |      $1$     |     $pV = \text{const}$    | 温度不变，内能不变  |
| 绝热过程 |      $0$     |   $\gamma$   | $pV^\gamma = \text{const}$ | 无热交换       |
| 等体过程 |   $C_{V,m}$  | $\pm \infty$ |     $V = \text{const}$     | 体积不变，对外不做功 |

多方过程对外做功公式为（其中 $n \neq 1$）：

$$
A = \int_{V_1}^{V_2} p \,\text{d}V = \dfrac{p_1 V_1 - p_2 V_2}{n - 1} = \dfrac{\nu R(T_1 - T_2)}{n - 1}
$$

???+ note "例题：多方过程的功与热"
    **题目**：1 摩尔理想气体（单原子分子，$\gamma = 1.67$，$C_{V,m} = \frac{3}{2}R$）从初始状态 $(p_0, V_0, T_0)$ 经历多方过程膨胀至 $2V_0$，已知其多方指数 $n = 1.25$．求此过程中气体对外做的功 $A$，内能变化 $\Delta U$ 以及吸收的热量 $Q$．
    
    **解答**：  
    由于方程为 $pV^n = \text{const}$，故状态参量的关系为 $T V^{n-1} = \text{const}$．  
    末态温度 $T_2$ 为：
    
    $$
    T_2 = T_0 \left(\dfrac{V_0}{2V_0}\right)^{n-1} = T_0 (0.5)^{1.25 - 1} = T_0 (0.5)^{0.25} \approx 0.841 T_0  
    $$
    
    1.  气体对外做功：
    
    $$
    A = \dfrac{\nu R(T_0 - T_2)}{n - 1} = \dfrac{1 \cdot R \cdot (T_0 - 0.841 T_0)}{1.25 - 1} = \dfrac{0.159 R T_0}{0.25} = 0.636 R T_0  
    $$
    
    2.  内能变化：
    
    $$
    \Delta U = \nu C_{V,m} (T_2 - T_0) = 1 \cdot \dfrac{3}{2}R \cdot (0.841 T_0 - T_0) = 1.5 R (-0.159 T_0) = -0.2385 R T_0  
    $$
    
    3.  吸收热量（根据第一定律）：
    
    $$
    Q = \Delta U + A = -0.2385 R T_0 + 0.636 R T_0 = 0.3975 R T_0  
    $$
    
    由于 $n=1.25$ 介于 $1$（等温）和 $\gamma \approx 1.67$（绝热）之间，说明尽管体积膨胀温度降低（内能减小），但气体其实还在吸热．

## 表格小结

<a id="范德瓦耳斯气体准静态过程公式-"></a>

### 理想气体准静态过程公式

本页以 $A>0$ 表示系统对外做功，$Q>0$ 表示吸热，满足 $Q=\Delta U+A$．下表 $C_V$、$C_p$ 是整个系统的热容，$C_V=\nu C_{V,m}$，$C_p=\nu C_{p,m}$；假设热容为常量，仅考虑体积功．物态方程为 $pV=\nu RT$．

| 过程 | 过程方程                     | 系统对外做功 $A$                    | 吸收热量 $Q$       | 内能变化 $\Delta U$ | 过程热容                         |
| -- | ------------------------ | ----------------------------- | -------------- | --------------- | ---------------------------- |
| 等体 | $V=\text{const}$         | $0$                           | $C_V(T_2-T_1)$ | $C_V(T_2-T_1)$  | $C_V$                        |
| 等压 | $p=\text{const}$         | $p(V_2-V_1)$                  | $C_p(T_2-T_1)$ | $C_V(T_2-T_1)$  | $C_p=C_V+\nu R$              |
| 等温 | $pV=\text{const}$        | $\nu RT\ln(V_2/V_1)$          | $A$            | $0$             | 温度不变，不能以有限的 $Q/\Delta T$ 定义  |
| 绝热 | $pV^\gamma=\text{const}$ | $C_V(T_1-T_2)$                | $0$            | $C_V(T_2-T_1)$  | $0$                          |
| 多方 | $pV^n=\text{const}$      | $\dfrac{\nu R}{1-n}(T_2-T_1)$ | $C_n(T_2-T_1)$ | $C_V(T_2-T_1)$  | $C_n=C_V+\dfrac{\nu R}{1-n}$ |

多方行适用于 $n\ne1$；$n=1$ 应使用等温行．$\gamma=C_p/C_V$．膨胀时等压和等温功为正，绝热膨胀温度降低，故绝热功也为正．

### 范德瓦尔斯（van der Waals）气体准静态过程公式

设 $C_V$ 为常量，仅考虑体积功．令 $V'=V-\nu b$、$p'=p+\nu^2a/V^2$，则 $p'V'=\nu RT$，并记

$$
D=\nu^2a\left(\dfrac{1}{V_2}-\dfrac{1}{V_1}\right),\qquad
\Delta U=C_V(T_2-T_1)-D.
$$

| 过程 | 过程方程                           | 系统对外做功 $A$                      | 吸收热量 $Q$                                       | 内能变化 $\Delta U$  |
| -- | ------------------------------ | ------------------------------- | ---------------------------------------------- | ---------------- |
| 等体 | $V=\text{const}$               | $0$                             | $C_V(T_2-T_1)$                                 | $C_V(T_2-T_1)$   |
| 等压 | $p=\text{const}$               | $p(V_2-V_1)$                    | $\Delta U+A=\int_{T_1}^{T_2}C_p\,\mathrm dT$   | $C_V(T_2-T_1)-D$ |
| 等温 | $p'V'=\text{const}$            | $\nu RT\ln(V'_2/V'_1)+D$        | $\nu RT\ln(V'_2/V'_1)$                         | $-D$             |
| 绝热 | $TV'^{\gamma'-1}=\text{const}$ | $C_V(T_1-T_2)+D$                | $0$                                            | $C_V(T_2-T_1)-D$ |
| 多方 | $p'V'^n=\text{const}$          | $\dfrac{\nu R}{1-n}(T_2-T_1)+D$ | $\left(C_V+\dfrac{\nu R}{1-n}\right)(T_2-T_1)$ | $C_V(T_2-T_1)-D$ |

这里 $\gamma'=1+\nu R/C_V$ 是上述变换后的绝热指数，不等同于一般状态下的 $C_p/C_V$．多方行要求 $n\ne1$．范德瓦尔斯气体的 $C_p$ 一般随状态变化：

$$
C_p=C_V+\dfrac{\nu R}{1-\dfrac{2\nu a(V-\nu b)^2}{RTV^3}}.
$$

等温行的分子间作用修正 $D$ 在 $\Delta U+A$ 中抵消；令 $a,b\to0$，各行回到理想气体结果．

## 学习衔接

-   建议先读：[气体的热容、内能和焓](./gas-heat-capacity-internal-energy-enthalpy.md)
-   读完本页后可以继续阅读：[循环过程和卡诺循环](./cycle-process-and-carnot-cycle.md)
