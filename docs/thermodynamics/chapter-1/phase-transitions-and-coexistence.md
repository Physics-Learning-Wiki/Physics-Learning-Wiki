---
author: Physics Learning Wiki, Leafuke
status: review
description: 从等温线上判断气液共存范围，按总体积计算两相比例，并在相图上区分三相点与临界点．
page_id: thermodynamics.phase-coexistence
learning_objectives:
  - id: thermodynamics.phase-coexistence.lever-rule
    title: 在定温两相共存段用总体积求气液两相的物质的量比例
    anchor: lever-rule
assessments:
  - set: thermodynamics.phase-coexistence.transfer
    placement: footer
---

## 物质聚集态随状态参量的转化与共存

把纯物质封在带活塞的容器中，慢慢压缩并让它与恒温热源充分换热．起初压强随体积减小而升高．当第一滴液体出现后，活塞还在移动，压强表却可以一直保持同一个读数，直到最后一个气泡消失．这时只看温度计和压强表，能知道容器里还有多少蒸气吗？

<span id="学习目标"></span><span id="本页将重点处理什么"></span>

要回答这个问题，需要先在等温线上找到两个端点，再把中间各点的体积还原成两相各自的贡献．

## 核心内容

以下考察物质的量固定、只考虑体积功的纯物质，每一步都等到温度、压强和相组成达到平衡，忽略重力造成的压差与界面效应．敞口杯上方混有空气，水蒸气的分压不等于总压，不能直接套用这个模型．

![研究物质封闭系统状态变化的装置](./images/phase-transitions-closed-system.png)

在普通单相区，若压强 $p$、温度 $T$ 能独立改变并唯一标定状态，就可由物态方程求体积 $V$．气液两相共存时，给定温度就确定了饱和蒸气压，$T$ 和 $p$ 已经不独立．必须再给出体积或相比例等信息．

### 等温线 多相共存

在描述 $p$、$V$、$T$ 关系的曲面上固定温度，截线投影到压强与体积构成的平面，就得到一条等温线．

![通常物质的 p-V-T 曲面](./images/phase-transitions-pvt-surface.png)

下图沿等温线从右往左读，表示体积减小．选择的温度高于三相点温度、低于临界温度．图中物质凝固时体积减小，固液段的方向不能照搬到常压附近的水和冰．

![等温压缩时从 F 经 E、D、C 到 B，气液共存段 DE 和固液共存段 BC 都是水平线](./images/phase-transitions-isotherm-coexistence.png)

图按《新概念物理教程 热学》图 1-18 绘制．

-   $F\to E$ 为纯气相压缩，压强升高到该温度的 **饱和蒸气压**．
-   $E\to D$ 为气液共存，压强不变，蒸气逐渐液化．
-   $D\to C$ 为纯液相压缩，压强再次升高．
-   $C\to B$ 为固液共存，固体逐渐增多．

<span id="lever-rule"></span>

#### 气液共存的杠杆定则

以气液共存段为例，$D$ 是饱和液体端，$E$ 是饱和蒸气端．设总物质的量为 $\nu$，两相各自的摩尔体积为 $V_L^\mathrm{mol}$、$V_g^\mathrm{mol}$．端点的总体积分别为

$$
V_E = \nu V_g^\mathrm{mol},\qquad V_D = \nu V_L^\mathrm{mol},
$$

令 $\nu_g$、$\nu_L$ 为气相、液相的物质的量，定义两相占总物质的量的比例 $x_g=\nu_g/\nu$、$x_L=\nu_L/\nu=1-x_g$．在同一温度的共存段上，各相的摩尔体积保持不变．总体积等于两相体积之和，因而

$$
\begin{aligned}
V&=\nu_g V_g^\mathrm{mol}+\nu_L V_L^\mathrm{mol}\\
&=x_g V_E+(1-x_g)V_D\\
&=V_D+x_g(V_E-V_D).
\end{aligned}
$$

从液体端 $D$ 起走过的距离 $V-V_D$，占整段长度的比例正是气相比例．这就是 **杠杆定则**．将分子、分母同除以 $\nu$，也可用平均摩尔体积 $\overline V=V/\nu$ 计算，

$$
\begin{aligned}
x_g&=\dfrac{V-V_D}{V_E-V_D}
=\dfrac{\overline V-V_L^\mathrm{mol}}{V_g^\mathrm{mol}-V_L^\mathrm{mol}},\\
x_L&=\dfrac{V_E-V}{V_E-V_D}=1-x_g .
\end{aligned}\tag{1}
$$

**从体积读相比例**．取一组示意端点 $V_D=1\,\mathrm L$、$V_E=9\,\mathrm L$．压缩到 $V=3\,\mathrm L$ 时，$x_g=(3-1)/(9-1)=1/4$，液相占 $3/4$．蒸气占据的体积却是 $x_g V_E=2.25\,\mathrm L$，占总体积的 $3/4$．这两个比例不同，因为相同物质的量的蒸气占据更大体积．

<div data-plw-interactive data-lab="phase-coexistence" markdown="1">

| 总体积 | 气相物质的量占比 | 蒸气占据的体积 | 气相体积分数 |
| --- | -------- | ------- | ------ |
| 1 L | 0        | 0 L     | 0      |
| 3 L | 25%      | 2.25 L  | 75%    |
| 5 L | 50%      | 4.50 L  | 90%    |
| 9 L | 100%     | 9 L     | 100%   |

在这条定温共存线上，压强始终等于该温度的饱和蒸气压．

</div>

若把活塞退回到 $V=5\,\mathrm L$，压强和气相比例怎样变化？再退到 $10\,\mathrm L$，能否继续用同一公式？

??? note "核对端点和分母"
    $5\,\mathrm L$ 在共存段中点，气相比例为 $1/2$，温度与压强和刚才一样．$10\,\mathrm L$ 已越过蒸气端，不能再外推两相比例．若得到大于一的结果，回到 [共存段两端](#lever-rule)，先检查 $V_D\le V\le V_E$．

固液共存也可按同样的体积加和关系求两相比例，须先辨别哪个端点属于哪一相．

#### 临界点

如图，当等温线的温度升高时，气液共存线逐渐缩短，说明气、液体积的差别在减小．到 $T_K$ 时，共存线缩成一点 $K$，气液之间不再有突变，转变变为连续过程．$K$ 称为临界点，$T_K$ 称为临界温度．高于临界温度后，不能再用等温压缩把气体液化．

![临界点示意图](./images/phase-transitions-critical-point.jpg)

到临界点时，两端摩尔体积之差为零，杠杆定则的分母也变为零，已不能用这条线段区分气相和液相．

#### 三相点

对纯物质，固、液、气三相在特定的温度和压强下同时平衡．这对温度和压强在相图上对应 **三相点**．在这对条件下改变三相的比例，总体积仍可变化，因此不存在一个适用于所有三相混合物的唯一「三相点摩尔体积」．即使给出总体积，加上三相比例之和为一，也只有两条约束，一般还不能确定三个比例．

![水的三相点实验装置](./images/phase-transitions-triple-point-apparatus.png)

??? note "水三相点的制备"
    实验时先将三相点管预冷，再在温度计管内形成冰衣；当冰衣长到合适厚度后，让其表面薄薄融化一层，把杂质留在外侧水里．这样，温度计外壁附近就能得到纯冰、纯水和水蒸气共存状态．

#### p-T 三相图

下面的相图用温度作横轴、压强作纵轴．气液、固液、固气三条共存线交于三相点，气液共存线终止于临界点．等温线上的整段 $DE$ 投影到这张图上只剩汽化线上的一个点，丢失的信息正是相比例．

![气液固三相图](./images/phase-transitions-triple-point-diagram.png)

若在低于三相点压强的条件下加热图中的固体，沿水平方向往右读，只穿过升华线，固体会直接转化为气体．图只示意相区关系，不能用线条的斜率读出定量数据．

相区、三相点和临界点可对照 OpenStax《Chemistry: Atoms First》的 [相图一节](https://openstax.org/books/chemistry-atoms-first/pages/10-4-phase-diagrams)．查数值时可从 [NIST 流体热物性数据库](https://webbook.nist.gov/chemistry/fluid/) 选择物质、单位和饱和条件，分别读取相应相态的数据．

## 学习衔接

先修可回看 [温度](./temperature.md) 和 [热量及其本质](./heat-and-its-nature.md)．下一页进入 [气体](./gas.md)，先看单一气相的物态方程．
