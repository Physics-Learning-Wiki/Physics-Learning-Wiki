---
title: 波粒二象性
status: review
description: 从光电效应的截止频率和遏止电压推断单个光子的能量，再用德布罗意波长解释电子干涉条纹的尺度．
page_id: modern.quantum.wave-particle
prerequisites:
  - wave-phase
  - momentum
learning_objectives:
  - id: modern.quantum.wave-particle.photoelectric-effect
    title: 区分频率和光强的作用，计算截止频率与遏止电压
    anchor: photoelectric-effect
  - id: modern.quantum.wave-particle.de-broglie-wavelength
    title: 从动量确定物质波波长，预测电子干涉条纹间距的变化
    anchor: de-broglie-wavelength
---

照亮一块金属，怎样让逸出的电子动能更大？把灯调亮，或把红光换成频率更高的紫光，这两个操作改变的量不同．反过来，给电子束加速，又能改变它在双缝后形成的条纹．理解这两组实验，要分清 **单次探测时交换的能量** 和 **多次探测后显出的空间分布**．

<span id="photoelectric-effect"></span>

## 用电压量出光电子的最大动能

在真空中让单色光照射金属阴极，电子从表面逸出，这种现象叫 **外光电效应**．另一块电极收集电子，电流表记录单位时间通过的电荷量．加足够的正向电压，使逸出的电子几乎都被收集，得到饱和光电流．要测能量上限，就把收集极改接到较低的电势．

![左边发射极受光，电子向右运动，右侧收集极电势低，电场向右、电子受力向左．](../images/wave-particle-stopping-potential.svg)

取电子电荷为 $-e$，$e>0$．设收集极比发射极低 $U$，电子从左移到右时电势能增加 $(-e)(-U)=eU$，动能相应减少．逐渐增大反向电压，刚好让光电流降至零的电压大小叫 **遏止电压**  $U_s$．在理想平行板近似下，假设能量最大的电子中有沿板面法线射出的电子，忽略接触电势差、碰撞与空间电荷，刚好到不了对极的能量边界为

$$
K_{\max}=eU_s .
$$

这说明电流大小与遏止电压测量不同的量．固定金属和照射面积，在通常的弱光、单光子过程范围内，实验有以下规律．[^photo]

-   频率低于某个截止频率时，即使增大光强，也观察不到该过程产生的光电子．
-   固定在截止频率以上，增强光照通常使饱和光电流增大，遏止电压基本不变．
-   改变频率，遏止电压随频率近似线性上升．

单从经典波的平均能流出发，增强光照确实能给同一面积输送更多能量，却无法由此解释为什么最快电子的动能上限由频率控制．

### 一个光子的能量怎样分配

爱因斯坦的光量子模型假设一次吸收能量为 $h\nu$ 的一个光子，$h$ 为普朗克常量，$\nu$ 为光的频率．电子从这种表面逸出至少要付出能量 $W$，称为 **逸出功**．只有初态合适、没有额外损耗的电子才能达到最大动能．能量守恒给出

$$
h\nu=W+K_{\max},\qquad
\nu_0=\dfrac{W}{h},\qquad
U_s=\dfrac{h}{e}(\nu-\nu_0)\quad(\nu\geq\nu_0).
$$

截止频率 $\nu_0$ 由零剩余动能给出．低于它时没有这个单光子发射过程，不能把直线延伸成负的动能．固定频率时，每秒入射的光子数为入射功率除以 $h\nu$；若发射效率不变，光强加倍就使饱和光电流加倍．强场多光子吸收超出这里的假设．

### 从波长判断能否发射

取教学设定 $W=2.20\,\mathrm{eV}$．电子伏特是一个元电荷通过 $1\,\mathrm V$ 电势差所对应的能量大小．真空波长为 $\lambda$ 时，$\nu=c/\lambda$，由定义常量可得 $hc\approx1240\,\mathrm{eV\,nm}$．[^si]

先求最长可用波长 $\lambda_0=hc/W\approx564\,\mathrm{nm}$．对 $500\,\mathrm{nm}$ 的光，光子能量为 $1240/500=2.48\,\mathrm{eV}$，因此

$$
K_{\max}=2.48\,\mathrm{eV}-2.20\,\mathrm{eV}=0.28\,\mathrm{eV},
\qquad U_s=0.28\,\mathrm V .
$$

若换成 $620\,\mathrm{nm}$ 的光，能量只有 $2.00\,\mathrm{eV}$．即使把光强加倍，只要仍在单光子范围内，就不会出现这种光电流．

**反推材料参数** 若另一个表面在 $400\,\mathrm{nm}$ 照射下的遏止电压为 $0.60\,\mathrm V$，换成 $500\,\mathrm{nm}$ 还能发射吗？

??? note "先求这个表面的逸出功"
    逸出功为 $(1240/400-0.60)\,\mathrm{eV}=2.50\,\mathrm{eV}$．换光后的能量为 $2.48\,\mathrm{eV}$，略低于阈值．若是真实测量，还需判断差值能否由测量不确定度分辨．

<span id="de-broglie-wavelength"></span>

## 给电子束加速，条纹怎样变

光在双缝后产生干涉，同时又能以单个光子的能量与电子交换能量．电子也能逐个被探测，而大量记录累积起来会形成干涉分布．描述自由粒子的德布罗意（de Broglie）关系把 [动量](concept:momentum) 大小 $p$ 与波长联系起来．[^matter]

$$
\lambda=\dfrac{h}{p}.
$$

这是一条物理假设，可由电子衍射等实验检验，单靠经典动量公式推不出来．$h$ 的量纲为能量乘时间，除以动量确实得到长度．

### 单个落点和干涉分布

考虑相干、近似单色的稀疏电子束．保持两缝打开，电子逐个到达屏上．一次记录只给一个位置；要预测许多次记录的相对频率，需要在同一位置叠加两条不可区分路径的 **概率振幅**．振幅是带相位的复数，模平方给出对应小探测区的概率．[^amplitude]

设到达某小区的两项振幅为 $a_1$、$a_2$，相位差为 $\Delta\phi$．把总振幅乘以自身的复共轭，得到

$$
P=|a_1+a_2|^2
=|a_1|^2+|a_2|^2+2|a_1||a_2|\cos\Delta\phi .
$$

若两项大小相等，在 $\Delta\phi=\pi$ 处它们恰好抵消．若装置留下完全可区分的路径记录，路径与不同记录状态关联，忽略记录只看屏幕时交叉项消失，概率才按两项模平方相加．这与有没有人事后查看记录无关．

### 用动量反推条纹尺度

设两条窄缝相距 $d$，屏距为 $D$．两缝入射同相，缝后无外场．在远场，方向角为 $\theta$ 的两条路程相差约 $d\sin\theta$．每多走一个波长，[相位](concept:wave-phase) 就多变一整周．相长条件为 $d\sin\theta=n\lambda$，其中 $n$ 是整数．屏上位置 $y=D\tan\theta$，在近轴小角范围内 $\sin\theta\approx\tan\theta$，相邻相长位置间距为

$$
\Delta y\approx\dfrac{D\lambda}{d}=\dfrac{Dh}{dp}.
$$

几何过程可对照 [双缝间距推导](../../optics/interference.md#fringe-spacing)．例如取 $D=1.0\,\mathrm m$、$d=1.0\,\mathrm{\mu m}$、$p=6.63\times10^{-24}\,\mathrm{kg\,m/s}$，得到 $\lambda\approx0.100\,\mathrm{nm}$，$\Delta y\approx0.10\,\mathrm{mm}$．这里 $d^2/\lambda\approx0.010\,\mathrm m$ 远小于屏距，第一条亮纹偏角约 $10^{-4}$ 弧度，远场和小角近似相容．这些数值是理想模型的教学设定，能否辨出条纹还取决于探测器分辨率和相干性．

**改变加速电压** 若电子从静止出发，通过加速电压 $U_a$，忽略能量损失且 $eU_a\ll m_ec^2$，其中 $m_e$ 是电子质量．由 $p^2/(2m_e)=eU_a$ 得 $p=\sqrt{2m_e eU_a}$．把加速电压提高到原来的四倍，条纹间距和单次落点分别会怎样变化？

??? note "先判断能预测什么"
    非相对论近似仍成立时，动量加倍，波长和条纹间距减半．计算给出分布尺度，不能指出下一个电子必落在哪一点．加速电压使电子获得动能，与光电实验中使电子减速的遏止电压作用相反．

## 回到实验量

面对一条电流曲线，先问改变的是光子数还是单个光子能量，再回看 [遏止电压](#photoelectric-effect)．面对一幅条纹图，先问相位能否稳定叠加，再从 [物质波波长](#de-broglie-wavelength) 追到动量．想继续理解概率振幅，可先复习 [复数的相位](../../math/complex-analysis/complex-numbers.md) 和 [概率分布](../../math/probability-statistics/one-dimensional-random-variables-and-distributions.md)．量子态演化的后续章节仍在规划中．

## 参考资料与注释

[^photo]: OpenStax [光电效应](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_III_-_Optics_and_Modern_Physics_%28OpenStax%29/06%3A_Photons_and_Matter_Waves/6.03%3A_Photoelectric_Effect)，参见反向电压与光电流、截止频率的实验讨论．

[^si]: 国际计量局 [国际单位制定义常量表](https://www.bipm.org/en/measurement-units/si-defining-constants) 给出 $h$、$c$、$e$ 的精确值．

[^matter]: OpenStax [物质的波动性](https://phys.libretexts.org/Bookshelves/College_Physics/College_Physics_1e_%28OpenStax%29/29%3A_Introduction_to_Quantum_Physics/29.06%3A_The_Wave_Nature_of_Matter)，参见德布罗意关系与电子衍射．

[^amplitude]: [费曼物理学讲义第三卷第一章](https://www.feynmanlectures.caltech.edu/III_01.html) 以双孔思想实验比较单次探测、干涉概率和路径观测．
