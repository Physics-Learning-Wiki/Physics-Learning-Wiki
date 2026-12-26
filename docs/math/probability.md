---

status: review
description: 从事件与分布选择概率工具，按需要进入统计推断和实验拟合，区分当前可读专题与规划内容．
---

## 本章建议阅读顺序

1.  [概率论的基本概念](./probability-statistics/basic-concepts.md) 与 [一维随机变量及其分布](./probability-statistics/one-dimensional-random-variables-and-distributions.md) 帮你从事件转到计数与区间概率．
2.  先读 [数字特征](./probability-statistics/characteristic-values-of-random-variables.md) 中单个随机变量的期望与方差，再看 [大数定律及中心极限定理](./probability-statistics/law-of-large-numbers-and-central-limit-theorem.md) 怎样描述独立重复抽样．
3.  需要处理样本时，顺读 [抽样分布](./probability-statistics/sample-and-sampling-distribution.md)、[参数估计](./probability-statistics/parameter-estimation.md) 与 [假设检验](./probability-statistics/hypothesis-testing.md)，按需查 [附表](./probability-statistics/appendix-tables.md)．

[多维分布](./probability-statistics/multivariate-random-variables-and-distributions.md) 和 [方差分析及回归分析](./probability-statistics/analysis-of-variance-and-regression-analysis.md) 仍在规划中．只需辨认事件的交集和条件概率时，可回看 [基础篇](./probability-statistics/basic-concepts.md#条件概率)．需要根据实验点估计斜率和截距时，先用 [直线拟合与结果检验](../experiment/error-analysis/least-squares.md)，它不覆盖一般方差分析．

## 概率论基础

### 定义

-   **样本空间 ($\Omega$)**：一个随机实验所有可能结果的集合．
-   **事件（A）**：样本空间的可测子集．
-   **概率 (P(A))**：一个事件发生的可能性的度量，是一个介于 0 和 1 之间的数字．

**概率公理**（柯尔莫哥洛夫公理）：

1.  **非负性**：对于任何事件 $A$，$P(A) \ge 0$．
2.  **归一化**：整个样本空间的概率为 1，即 $P(\Omega) = 1$．
3.  **可加性**：如果 $A_1, A_2, \dots$ 是一系列互不相交的事件，则 $P(A_1 \cup A_2 \cup \dots) = \sum_i P(A_i)$．

### 条件概率与贝叶斯定理

当 $P(B)>0$ 时，**条件概率**  $P(A|B)$ 是指在事件 $B$ 已经发生的条件下，事件 $A$ 发生的概率．

$$
P(A|B) = \dfrac{P(A \cap B)}{P(B)}
$$

其中 $P(A \cap B)$ 是 $A$ 和 $B$ 同时发生的概率．

一般以 $P(A\cap B)=P(A)P(B)$ 定义 **独立**．当 $P(B)>0$ 时，这等价于 $P(A\mid B)=P(A)$．

**贝叶斯定理（Bayes' Theorem）** 描述了在获得新证据后，如何更新一个假设的概率．下式要求 $P(A)>0$、$P(B)>0$．

$$
P(A|B) = \dfrac{P(B|A)P(A)}{P(B)}
$$

-   $P(A)$ 是 **先验概率**(prior probability)．
-   $P(A|B)$ 是 **后验概率**(posterior probability)．
-   $P(B|A)$ 是 **似然**(likelihood)．
-   $P(B)$ 是 **证据**(evidence)．

### 随机变量与概率分布

**随机变量**(Random Variable) 是一个函数，它将样本空间中的每个结果映射到一个实数．

-   **离散随机变量**：在有限或可数个值上的概率总和为 1．
-   **连续随机变量**：本章只讨论具有概率密度的连续情形．

**概率分布** 描述了随机变量取各个值的概率．

-   对于离散随机变量，我们使用 **概率质量函数（PMF）** $p(x) = P(X=x)$．
-   对于连续随机变量，我们使用 **概率密度函数（PDF）** $f(x)$，其中事件 $a \le X \le b$ 的概率为 $P(a \le X \le b) = \int_a^b f(x)dx$．PDF 本身不是概率，但它描述了概率在数轴上的分布密度．

### 期望与方差

以下假定二阶矩有限．

-   **期望（Expectation）** 或均值 ($\mu$) 是随机变量的平均值，是其概率分布的中心趋势的度量．
    -   离散：$E[X] = \mu = \sum_x x p(x)$
    -   连续：$E[X] = \mu = \int_{-\infty}^{\infty} x f(x)dx$

-   **方差（Variance）**($\sigma^2$ 或 Var(X)) 是随机变量取值与其期望值偏离程度的度量．

    $$
    \text{Var}(X) = \sigma^2 = E[(X-\mu)^2] = E[X^2] - (E[X])^2
    $$

-   **标准差（Standard Deviation）**($\sigma$) 是方差的平方根，与随机变量本身具有相同的单位．

## 重要概率分布

### 离散分布

-   **伯努利分布（Bernoulli Distribution）**：单次试验，结果只有两种（成功或失败）．
-   **二项分布（Binomial Distribution）**：$n$ 次成功概率相同且彼此独立的伯努利试验中成功次数的分布．

    $$
    P(X=k) = \dbinom{n}{k} p^k (1-p)^{n-k}
    $$

    其中 $p$ 是单次试验的成功概率．
-   **泊松分布（Poisson Distribution）**：描述在固定时间或空间内，一个事件发生固定次数的概率，如果这些事件以已知的平均速率独立发生．

    $$
    P(X=k) = \dfrac{\lambda^k e^{-\lambda}}{k!}
    $$

    其中 $\lambda$ 是选定时间窗或空间区间内的平均事件数．在放射性衰变等物理现象中很常见．

### 连续分布

-   **均匀分布（Uniform Distribution）**：在区间 $[a, b]$ 内，取任何值的概率密度都相等．
-   **正态分布（Normal Distribution）** 或高斯分布（Gaussian Distribution）：自然界和科学研究中最常见的分布．其概率密度函数为：

    $$
    f(x) = \dfrac{1}{\sigma\sqrt{2\pi}} e^{-\dfrac{(x-\mu)^2}{2\sigma^2}}
    $$

    由均值 $\mu$ 和标准差 $\sigma$ 完全确定．在独立同分布、方差有限且非零等条件下，中心极限定理说明标准化的和渐近服从标准正态分布．
-   **指数分布（Exponential Distribution）**：在齐次泊松过程中描述相邻两次事件的等待时间．

    $$
    f(t) = \lambda e^{-\lambda t} \quad (t \ge 0)
    $$

    其中 $\lambda$ 是事件发生的速率．

**例题** 放射性粒子计数器在 1 秒内平均记录到 4 次衰变．假设衰变事件服从泊松分布，求在下一秒内恰好记录到 3 次衰变的概率．**解：** 这里一秒内的平均计数 $\lambda = 4$．我们要求 $P(X=3)$．
根据泊松分布公式：

$$
P(X=3) = \dfrac{4^3 e^{-4}}{3!} = \dfrac{64 \cdot e^{-4}}{6} \approx 10.67 \cdot 0.0183 \approx 0.1954
$$

所以，下一秒恰好记录到 3 次衰变的概率约为 19.5%．

## 统计力学中的应用

在统计力学中，我们处理由巨大数量的粒子（如原子或分子）组成的系统．我们无法追踪每个粒子的状态，而是使用概率分布来描述系统的宏观性质．

-   **微正则系综**：孤立系统，能量、体积、粒子数固定．系统在每个可及的微观状态上等概率分布．
-   **正则系综**：与恒温热库接触的系统，体积、粒子数固定，能量可以交换．系统处于能量为 $E_i$ 的特定微观态 $i$ 的概率与 **玻尔兹曼因子（Boltzmann factor）**$\exp(-E_i/(k_B T))$ 成正比．

    $$
    P_i \propto \exp\left(-\dfrac{E_i}{k_B T}\right)
    $$

    其中 $k_B$ 是玻尔兹曼常量，$T$ 是热力学温度．若关心某个离散能量的总概率，还要把具有该能量的所有微观态的概率相加．
-   **巨正则系综**：与热库和粒子库接触的系统，能量和粒子数都可以交换．

**麦克斯韦 - 玻尔兹曼分布（Maxwell–Boltzmann distribution）** 是一个描述理想气体在热平衡状态下，分子速率分布的概率密度函数．

$$
f(v) = 4\pi \left(\dfrac{m}{2\pi k_B T}\right)^{3/2} v^2 e^{-\dfrac{mv^2}{2k_B T}}
$$

这个分布可以从玻尔兹曼因子推导出来，是统计力学的一个经典结果．
