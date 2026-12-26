---
title: 干涉与双缝条纹
author: Physics Learning Wiki Team
status: review
description: 从两束光的相位差推到双缝屏上的明暗位置，区分远场和小角条件，并用多条亮纹反求波长．
page_id: optics.interference
prerequisites:
  - wave-phase
learning_objectives:
  - id: optics.interference.fringe-spacing
    title: 从双缝几何确定光程差，检验近似并求条纹间距
    anchor: fringe-spacing
assessments:
  - set: optics.interference.transfer
    placement: footer
---

屏上某点本来能被上缝照亮，也能被下缝照亮．两缝同时打开，这一点却可能变暗．要预测暗处在哪里，需要跟踪两列光波到达同一点时的 [相位](concept:wave-phase)．会读简谐波的相位、会用勾股定理，就可以直接从这里开始．

## 屏上记录了什么

用同一束单色平面波垂直照射两条平行窄缝．两缝同时受到波峰照射，出射波初相相同．每缝都有衍射，因而两束光能在屏上重叠．先看靠近中轴的一小片区域，近似认为两束光传播方向相近、偏振相同，且各自照度在几条条纹间变化很慢．这里用 $I$ 表示单位面积上接收的时间平均功率．

在屏上一点，取上缝光波的相位为参考，把两束光沿同一偏振方向的电场分量写成 $E_1=A_1\cos(-\omega t)$ 和 $E_2=A_2\cos(\Delta\phi-\omega t)$．这里 $\Delta\phi$ 是下缝光波的相位减去上缝光波的相位．在上述近似下，光强正比于电场和的平方取时间平均．展开平方，两个平方项各自给出单独开缝时的光强 $I_1$ 和 $I_2$．交叉项利用积化和差，随 $2\omega$ 振荡的部分平均为零，留下

$$
I=I_1+I_2+2\sqrt{I_1 I_2}\cos\Delta\phi .
$$

交叉项随相位差改变光强，这就是 **干涉**．相位差在观测时间内保持稳定，两束光就能形成稳定条纹，这种稳定的相位关联称为相干性．若相位差在曝光期间均匀扫过许多整周，余弦平均为零，条纹就消失．两束光偏振正交时，电场的标量积也为零，普通屏上看不到交叉项．

若 $I_1=I_2=I_0$，同相处为 $4I_0$，反相处为零．沿相位差平均一整周期，平均值仍是 $2I_0$．若两缝透光不等，暗纹处还有 $(\sqrt{I_1}-\sqrt{I_2})^2$ 的光强．

<span id="optical-path"></span>

## 从路程到光程

同一频率下，光在折射率为 $n$ 的均匀介质中传播，波长为 $\lambda=\lambda_0/n$，其中 $\lambda_0$ 是真空波长．走过长度 $r$，相位累积量为 $2\pi r/\lambda=2\pi nr/\lambda_0$．称 $nr$ 为这段路的 **光程**．光走过这段路累积的相位，等于在真空中走过长度 $nr$ 累积的相位．分段均匀时逐段相加，连续变化时沿光路积分得到 $\int n\,\mathrm ds$．

以下约定用下缝光程减上缝光程得到 $\Delta$，相位按 $kr-\omega t$ 记．同相出发且没有附加相移时，$\Delta\phi=2\pi\Delta/\lambda_0$．因此

-   亮纹满足 $\Delta=m\lambda_0$．
-   暗纹满足 $\Delta=(m+1/2)\lambda_0$．

这里 $m$ 可取正整数、零或负整数，实际还须有对应的光路．若两路都在同一均匀介质中，也可把光程差换成几何路程差，同时把真空波长换成介质中的波长．

<span id="fringe-spacing"></span>

## 从双缝几何求条纹间距

两缝中心距为 $d$，屏与双缝所在平面平行，相距 $D$．以两缝中点 $O$ 的正前方为屏上原点，向上为正．屏上 $P$ 点的坐标为 $y$，$OP$ 与水平轴的夹角为 $\theta$．

![双缝截面示意图．上缝在中点上方半个缝距，下缝在下方半个缝距．观察点在屏中央上方，下缝至观察点的路程较长](./images/double-slit.svg)

图中夸大了缝距和偏角．从每条缝到 $P$ 各有一个直角三角形．两条水平直角边都长 $D$，竖直坐标差分别是 $y-d/2$ 和 $y+d/2$．记上、下两路长度为 $r_1,r_2$，用平方差消去根式之差，

$$
\begin{aligned}
r_1&=\sqrt{D^2+(y-d/2)^2},\\
r_2&=\sqrt{D^2+(y+d/2)^2},\\
r_2-r_1&=\dfrac{r_2^2-r_1^2}{r_2+r_1}
=\dfrac{2dy}{r_2+r_1}.
\end{aligned}
$$

$y>0$ 时下缝更远，差值为正，和图一致．接下来分两步近似．

1.  **两缝到观察点的方向接近**．当 $d\ll\sqrt{D^2+y^2}$ 时，在分母中可用 $2\sqrt{D^2+y^2}$ 代替两路之和，得到 $r_2-r_1\approx d\sin\theta$．分子来自两路的微小差别，不能先把两路都视为相等再相减．
2.  **只看屏中央附近**．当 $|y|\ll D$ 时，$\sin\theta\approx\tan\theta=y/D$，因而 $r_2-r_1\approx dy/D$．远处的屏也可能很宽，第一步成立并不保证第二步成立．

在同一均匀介质中，将几何路程差代入明暗条件，得到

$$
y_m^{\rm 亮}\approx m\dfrac{\lambda D}{d},\qquad
y_m^{\rm 暗}\approx \left(m+\dfrac12\right)\dfrac{\lambda D}{d}.
$$

相邻亮纹的级次相差一，故 **条纹间距** $\Delta y\approx\lambda D/d$．相邻暗纹之间也是这个间距．亮纹和最近暗纹只相隔半个间距．缝距越大，屏上移动同样距离引起的路程差变化越大，所以条纹越密．

## 用五条亮纹测波长

设空气折射率近似取一，$D=2.00\,\mathrm m$，$d=0.300\,\mathrm{mm}$．从第 $-2$ 级到第 $+2$ 级亮纹，测得跨度为 $16.0\,\mathrm{mm}$．两端之间有五条亮纹、四个间隔．端点距中心只有 $8.0\,\mathrm{mm}$，$|y|/D=0.004$，且 $d/D=0.00015$，可以使用上面的两步近似．

$$
\begin{aligned}
\Delta y&=\dfrac{16.0\,\mathrm{mm}}{4}=4.00\,\mathrm{mm},\\
\lambda&\approx \dfrac{d\,\Delta y}{D}
=\dfrac{(3.00\times10^{-4}\,\mathrm m)(4.00\times10^{-3}\,\mathrm m)}
{2.00\,\mathrm m}=600\,\mathrm{nm}.
\end{aligned}
$$

把波长代回去，在 $y=2.00\,\mathrm{mm}$ 处算得路程差为 $300\,\mathrm{nm}$，恰是半个波长，符合中央亮纹旁的第一条暗纹．

## 从光路预测屏上明暗

仍取空气中两束同频、同相出射且在屏上等强的光，忽略单缝包络．用 $600\,\mathrm{nm}$ 的光和 $2.00\,\mathrm m$ 的屏距，在离中心 $2.00\,\mathrm{mm}$ 处作标记．保持双缝中点与标记不动，增加缝距，哪一条光路变长，哪一条变短？

<div data-plw-interactive data-lab="double-slit" markdown="1">

| 缝距      | 相邻亮纹间距  | 标记处下路减上路的光程差 | 标记处光强 |
| ------- | ------- | ------------ | ----- |
| 0.30 mm | 4.00 mm | 300 nm       | 为零    |
| 0.60 mm | 2.00 mm | 600 nm       | 达到极大  |

</div>

在这个近轴模型中，标记位于中心上方，下路比上路长．缝距加倍使该处光程差也加倍，原来相消的两束光变成相长．若预测和观察不符，回到 [相位与光程](#optical-path)，先判断相差的是几个波长．

## 换一个条件再判断

保持缝距与光源不变，把屏距减半．五条亮纹的跨度和中央到第一条暗纹的距离各是多少？

??? note "核对距离"
    两个距离都减半，分别为 $8.00\,\mathrm{mm}$ 和 $1.00\,\mathrm{mm}$．若不确定两个距离之比为何是八，回看 [亮纹级次与间隔](#fringe-spacing)，在草稿上标出五个亮点和四段空隙，每段中点各有一条暗纹．

恢复原屏距，在下缝后加入使该路光程额外增加 $\lambda_0/2$ 的薄片，忽略反射、偏折和透光率变化．原中央位置怎样变化？零级亮纹向哪边移？

??? note "核对相移和方向"
    原中央的总光程差现在为半个真空波长，变成暗纹．要让总光程差回到零，下缝的几何路程须更短，零级亮纹向下移半个条纹间距．若误判为条纹间距改变，回看 [光程](#optical-path) 并比较两相邻观察点，薄片给两点增加了相同的光程．

若测到 $y/D=0.75$，而缝距依旧远小于屏距，还能把路程差写成 $0.75d$ 吗？

??? note "核对近似"
    此时 $\sin\theta=0.75/\sqrt{1+0.75^2}=0.60$，路程差约为 $0.60d$．可保留 [第一步近似](#fringe-spacing)，须放弃第二步．实际能否看清高阶条纹，还受单缝衍射对光强的调制和两束光重叠范围限制．

## 继续学习

[光学导读](./index.md) 列出另一条成像路线．若想知道光的波动性怎样与粒子性联系起来，可接着读 [波粒二象性](../modern/quantum/wave-particle.md)．

双缝的相干条件和程差几何可对照 OpenStax《University Physics》第三卷 [双缝干涉一节](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_III_-_Optics_and_Modern_Physics_%28OpenStax%29/03%253A_Interference/3.02%253A_Young%27s_Double-Slit_Interference)．
