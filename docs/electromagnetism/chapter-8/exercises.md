---
title: 第 8 章练习与自测
page_id: electromagnetism.induction.chapter-8.exercises
status: draft
author: Physics Learning Wiki Team
description: 用选择题和综合推导题练习磁通量、感生与动生电动势、自感互感及电磁感应中的能量收支．
assessments:
  - set: electromagnetism.induction.chapter-8.selftest
    placement: footer
---

## 选择题

每题有一个正确选项．求带符号的电动势时，可先画出回路正向和面法向，再对照分步解答．

<span id="oriented-flux-problem"></span>

### 1. 斜穿过回路的磁场

平面回路的面积是 $0.040\,\mathrm{m^2}$．均匀磁场的大小为 $0.50\,\mathrm T$，与回路所在平面成 $30^\circ$，并具有沿正法向的分量．求穿过回路的有向磁通量．

- A．$+1.7\times10^{-2}\,\mathrm{Wb}$
- B．$+1.0\times10^{-2}\,\mathrm{Wb}$
- C．$-1.0\times10^{-2}\,\mathrm{Wb}$
- D．$+2.0\times10^{-2}\,\mathrm{Wb}$

??? note "分步解答"
    **答案为 B．**
    
    1. 磁场与正法向的夹角是 $60^\circ$，所以沿正法向的分量为 $B\cos60^\circ$．
    
    2. 将该分量乘以面积，得到 $\Phi_B=(0.50)(0.040)\cos60^\circ\,\mathrm{Wb}=+1.0\times10^{-2}\,\mathrm{Wb}$．
    
    回看[磁通量与电磁感应定律](./faraday-law.md#oriented-flux)．

<span id="changing-flux-problem"></span>

### 2. 磁通量为正时的电动势

一个固定的单匝电阻回路没有电源，自感可忽略．面对正法向看，逆时针为正向．回路内的外磁通量为 $\Phi_B(t)=\alpha t-\beta t^2$，其中 $\alpha=6\,\mathrm{mWb/s}$，$\beta=2\,\mathrm{mWb/s^2}$．在 $t=2\,\mathrm s$ 时，电动势和电流方向分别是什么？

- A．$-2\,\mathrm{mV}$，顺时针
- B．$+4\,\mathrm{mV}$，逆时针
- C．$0$，无电流
- D．$+2\,\mathrm{mV}$，逆时针

??? note "分步解答"
    **答案为 D．**
    
    1. 求导后得到 $\mathrm d\Phi_B/\mathrm dt=\alpha-2\beta t=-2\,\mathrm{mWb/s}$．所以在这一时刻，正磁通量正在减小．
    
    2. 法拉第定律给出 $\mathcal E=+2\,\mathrm{mV}$．因为回路只需计入电阻，电流沿正向，即逆时针．
    
    回看[磁通量与电磁感应定律](./faraday-law.md#lenz-direction)．

<span id="field-circulation-problem"></span>

### 3. 管外圆周上的电场环流

时变均匀磁场局限在半径为 $a$ 的长圆柱内，磁场沿 $+\hat{\boldsymbol z}$ 且正在增强．取两个与圆柱同轴的固定圆，半径分别为 $a$ 和 $3a$，都从 $+z$ 一侧观察．哪项描述符合感生电场？

- A．半径 $3a$ 处的切向电场大小是 $a$ 处的三分之一，两条路径的电场环流相等
- B．半径 $3a$ 处的感生电场为零
- C．两处的切向电场大小相等，且都沿顺时针
- D．两条路径的电场环流之比为 $1:9$

??? note "分步解答"
    **答案为 A．**
    
    1. 两条路径包含同一个有场截面，磁通量变化率都是 $\pi a^2\,\mathrm dB/\mathrm dt$．所以在逆时针正向下，两个环流相等且都为负．
    
    2. 由 $\oint\boldsymbol E\cdot\mathrm d\boldsymbol\ell=2\pi rE_\phi$，半径增至三倍时，切向电场大小降为原来的三分之一．
    
    回看[感生电场与固定回路](./induced-electric-field.md#cylindrical-induced-field)．

<span id="rigid-loop-problem"></span>

### 4. 完全在均匀磁场中平移的回路

一只刚性矩形导线回路在 $xy$ 平面内向 $+x$ 方向匀速平移．恒定均匀外磁场沿 $+\hat{\boldsymbol z}$，回路始终完整地处在磁场中．只计算外场造成的感应电动势，取逆时针为回路正向．关于平行于 $y$ 轴的两条边和整个回路，哪项判断成立？

- A．两条边的动生项等大反号，整个回路的电动势为零
- B．两条边上的 $\boldsymbol u\times\boldsymbol B$ 都为零，整个回路的电动势为零
- C．只有右边有动生项，整个回路的电动势为负
- D．两条边的动生项同号，整个回路的电动势为负

??? note "分步解答"
    **答案为 A．**
    
    1. 整个回路各处的 $\boldsymbol u\times\boldsymbol B$ 都指向 $-\hat{\boldsymbol y}$．两条平行于 $y$ 轴的边在回路正向上的绕行方向相反，长度相同，所以动生项抵消．
    
    2. 其余两边与叉积垂直，所以整个回路的电动势为零．这也与面积、取向和磁场始终不变相符．
    
    回看[动生电动势与滑动杆](./motional-emf.md#motional-line-integral)．

<span id="unequal-turns-problem"></span>

### 5. 各匝磁通量不同的线圈

一只固定线圈只有两匝，两匝沿线圈正向串联．按各匝的正向确定面积法向后，测得两匝的磁通量变化率分别为 $+0.25\,\mathrm{Wb/s}$ 与 $-0.10\,\mathrm{Wb/s}$．求沿整个线圈正向的感应电动势．

- A．$+0.15\,\mathrm V$
- B．$-0.35\,\mathrm V$
- C．$-0.15\,\mathrm V$
- D．$-0.50\,\mathrm V$

??? note "分步解答"
    **答案为 C．**
    
    1. 先沿绕组正向合计两匝的有向磁通量变化率，$\mathrm d\lambda/\mathrm dt=+0.25-0.10=+0.15\,\mathrm{Wb/s}$．
    
    2. 代入 $\mathcal E=-\mathrm d\lambda/\mathrm dt$，得到 $-0.15\,\mathrm V$．
    
    回看[磁通量与电磁感应定律](./faraday-law.md#faraday-and-lenz)．

<span id="inductor-voltage-problem"></span>

### 6. 自感电动势与端电压的符号

一个固定理想电感的自感系数为 $0.15\,\mathrm H$．某时刻，沿参考正向的电流为 $+1.8\,\mathrm A$，变化率为 $-4.0\,\mathrm{A/s}$．以参考电流流入的端子为电压参考正端．沿回路正向的自感电动势 $\mathcal E_{\mathrm{自}}$ 和端电压 $u_L$ 各是多少？

- A．$\mathcal E_{\mathrm{自}}=-0.60\,\mathrm V$，$u_L=+0.60\,\mathrm V$
- B．$\mathcal E_{\mathrm{自}}=+0.60\,\mathrm V$，$u_L=+0.60\,\mathrm V$
- C．$\mathcal E_{\mathrm{自}}=0$，$u_L=0$
- D．$\mathcal E_{\mathrm{自}}=+0.60\,\mathrm V$，$u_L=-0.60\,\mathrm V$

??? note "分步解答"
    **答案为 D．**
    
    1. 代入 $\mathcal E_{\mathrm{自}}=-L\,\mathrm dI/\mathrm dt$，得到 $+0.60\,\mathrm V$．这一方向与正在减小的正向电流一致．
    
    2. 端电压采用被动符号约定，所以 $u_L=-0.60\,\mathrm V$．此时 $u_LI$ 为负，电感向外电路释放能量．
    
    回看[自感与互感](./inductance.md#inductor-voltage)．

<span id="mutual-sign-problem"></span>

### 7. 互感系数的参考方向

在给定的回路正向下，两个固定线圈的互感系数是 $M_{21}=-12\,\mathrm{mH}$．线圈 1 中的电流变化率为 $+5.0\,\mathrm{A/s}$．现在只反转线圈 2 的参考正向及法向，线圈 1 不作改动．在新参考方向下，$M_{21}$ 与线圈 1 在线圈 2 中产生的电动势各是多少？

- A．$-12\,\mathrm{mH}$，$-60\,\mathrm{mV}$
- B．$+12\,\mathrm{mH}$，$-60\,\mathrm{mV}$
- C．$+12\,\mathrm{mH}$，$+60\,\mathrm{mV}$
- D．$-12\,\mathrm{mH}$，$+60\,\mathrm{mV}$

??? note "分步解答"
    **答案为 B．**
    
    1. 源电流及它产生的磁场没有变化．接收线圈的法向反转，使 $\lambda_{2\leftarrow1}$ 变号，所以 $M_{21}$ 成为 $+12\,\mathrm{mH}$．
    
    2. 应用 $\mathcal E_{2\leftarrow1}=-M_{21}\,\mathrm dI_1/\mathrm dt$，得到 $-60\,\mathrm{mV}$．
    
    回看[自感与互感](./inductance.md#mutual-voltage)．

<span id="decay-heat-problem"></span>

### 8. 电感续流期间的热量

一只固定理想电感和一只电阻组成闭合回路，回路中没有电源．电感为 $0.20\,\mathrm H$，电流从 $1.2\,\mathrm A$ 减小至 $0.60\,\mathrm A$．这段时间内电阻放出了多少热量？

- A．$0.036\,\mathrm J$
- B．$0.072\,\mathrm J$
- C．$0.11\,\mathrm J$
- D．$0.14\,\mathrm J$

??? note "分步解答"
    **答案为 C．**
    
    1. 能量从电感磁场流向电阻，因而这段时间内的放热量为 $Q_R=\frac12 L(I_{\mathrm{初}}^2-I_{\mathrm{末}}^2)$．
    
    2. 代入电流初值和末值，得到 $Q_R=(0.10)(1.44-0.36)\,\mathrm J=0.108\,\mathrm J$，约为 $0.11\,\mathrm J$．
    
    回看[磁场能与机械功](./magnetic-energy.md#rl-decay-energy)．

## 综合题

遇到给定磁场区域的题，可以把它与回路画在同一张草图上，这样就能找出哪部分面积贡献了磁通量．求得功率或能量后，可以代入相应的守恒关系核对符号和数值．

<span id="two-circles-problem"></span>

### 9. 两个圆周上的感生电场

在长螺线管的中段，沿 $+\hat{\boldsymbol z}$ 的均匀磁场局限在半径 $a=6.0\,\mathrm{cm}$ 的圆柱内，且以 $\mathrm dB/\mathrm dt=-4.0\,\mathrm{T/s}$ 的速率减弱．忽略外部磁场和端部效应．取半径分别为 $3.0\,\mathrm{cm}$ 和 $12\,\mathrm{cm}$ 的两个同轴固定圆周，逆时针为正向．分别求各圆周的切向电场和感应电动势，并说明圆周长度怎样进入电动势的计算．

??? note "分步解答"
    1. 对半径 $3.0\,\mathrm{cm}$ 的圆，积分曲面的全部面积都在有场区域，所以 $\mathcal E_1=-\pi(0.030\,\mathrm m)^2\,\mathrm dB/\mathrm dt\simeq+0.011\,\mathrm V$．半径 $12\,\mathrm{cm}$ 的圆只围住半径 $6.0\,\mathrm{cm}$ 的有场面积，因此 $\mathcal E_2=-\pi(0.060\,\mathrm m)^2\,\mathrm dB/\mathrm dt\simeq+0.045\,\mathrm V$．
    
    2. 圆柱对称性给出 $\mathcal E=2\pi rE_\phi$．各自除以圆周长度，两处都得到 $E_\phi=+0.060\,\mathrm{V/m}$，方向均为逆时针．
    
    3. 外侧圆的半径是内侧圆的四倍，所以即使切向电场大小相等，沿外侧圆积分得到的电动势仍是四倍．
    
    回看[感生电场与固定回路](./induced-electric-field.md#cylindrical-induced-field)．

<span id="mixed-emf-problem"></span>

### 10. 运动与时变磁场同时存在的滑动杆

两根无摩擦平行导轨位于 $xy$ 平面，间距 $\ell=0.25\,\mathrm m$，左侧通过 $R=0.70\,\Omega$ 的电阻闭合，右侧接滑动杆．由外力维持杆以 $v=0.50\,\mathrm{m/s}$ 向 $+x$ 方向滑动．导轨与杆的电阻、接触电阻和回路自感均忽略．外磁场在回路区域内空间均匀，沿 $+\hat{\boldsymbol z}$．某时刻，杆距电阻 $x=0.80\,\mathrm m$，磁场大小为 $0.60\,\mathrm T$，且 $\mathrm dB/\mathrm dt=-0.55\,\mathrm{T/s}$．取 $+\hat{\boldsymbol z}$ 为法向．求感生项、动生项以及电流和磁力方向，再核对感生项给回路的电功率、外力功率和焦耳热功率．

??? note "分步解答"
    1. 逆时针为回路正向，面积为 $\ell x$．固定瞬时面积求感生项，得 $\mathcal E_{\mathrm{感}}=-\ell x\,\mathrm dB/\mathrm dt=+0.110\,\mathrm V$．杆上 $\boldsymbol v\times\boldsymbol B$ 向下，沿正向积分得到 $\mathcal E_{\mathrm{动}}=-\ell vB=-0.075\,\mathrm V$．
    
    2. 总电动势为 $+0.035\,\mathrm V$，所以 $I=+0.050\,\mathrm A$．电流沿杆向上，磁力 $I\ell B\,\hat{\boldsymbol x}=7.5\times10^{-3}\,\mathrm N\,\hat{\boldsymbol x}$，方向向右．
    
    3. 为保持匀速，外力向左，功率为 $-3.75\,\mathrm{mW}$．感生项给回路的电功率为 $I\mathcal E_{\mathrm{感}}=5.50\,\mathrm{mW}$．两项相加是 $1.75\,\mathrm{mW}$，正好等于 $I^2R$．
    
    回看[动生电动势与滑动杆](./motional-emf.md#mixed-induction)．

<span id="magnetic-braking-problem"></span>

### 11. 松手后滑动杆的减速

质量为 $0.12\,\mathrm{kg}$ 的滑动杆跨在两根水平无摩擦导轨上，导轨间距为 $0.40\,\mathrm m$．回路在杆左侧通过 $0.60\,\Omega$ 的电阻闭合，磁场一直为 $0.75\,\mathrm T$，垂直纸面向外．忽略回路自感及其他电阻．在 $t=0$ 时撤去拉力，此时杆向右的速度是 $3.0\,\mathrm{m/s}$．导轨足够长．按向外法向与逆时针正向，求 $v(t)$ 和带符号的电流 $I(t)$，再用焦耳热积分核对初始动能的去向．

??? note "分步解答"
    1. 杆在回路右侧，沿杆的正向向上．因此 $I=-B\ell v/R$，磁力沿 $x$ 方向的分量为 $I\ell B$．代入牛顿第二定律得到 $m\,\mathrm dv/\mathrm dt=-(B^2\ell^2/R)v$．
    
    2. 衰减时间为 $\tau=mR/(B^2\ell^2)=0.80\,\mathrm s$．所以 $v(t)=(3.0\,\mathrm{m/s})\exp(-t/\tau)$，$I(t)=-(1.5\,\mathrm A)\exp(-t/\tau)$．
    
    3. 焦耳热为 $\int_0^\infty I^2(t)R\,\mathrm dt=I(0)^2R\tau/2=0.54\,\mathrm J$．杆的初始动能为 $\tfrac12 mv(0)^2=0.54\,\mathrm J$，末速度趋于零．
    
    回看[磁场能与机械功](./magnetic-energy.md#sliding-rod-energy)．

<span id="coupled-energy-problem"></span>

### 12. 两个线圈的储能与电源功

真空中有两只固定的理想线圈，它们的自感分别为 $L_1=80\,\mathrm{mH}$ 和 $L_2=45\,\mathrm{mH}$，所选回路正向下的互感为 $M=-30\,\mathrm{mH}$．第一阶段把 $I_1$ 从零增加到 $1.5\,\mathrm A$，电源 2 保持 $I_2=0$．第二阶段把 $I_2$ 从零增加到 $2.0\,\mathrm A$，电源 1 保持 $I_1=1.5\,\mathrm A$．求终态的磁场总能量，并分别计算第二阶段两路电源对线圈做的功．检查反转线圈 2 的参考正向后，终态能量是否改变．

??? note "分步解答"
    1. 终态能量为 $\tfrac12 L_1I_1^2+MI_1I_2+\tfrac12 L_2I_2^2$．三项分别为 $+0.090\,\mathrm J$、$-0.090\,\mathrm J$ 和 $+0.090\,\mathrm J$，所以总能量是 $0.090\,\mathrm J$．
    
    2. 第二阶段 $I_1$ 固定，但线圈 1 的磁链变化了 $M\Delta I_2$．所以电源 1 的功为 $I_1M\Delta I_2=-0.090\,\mathrm J$，负号表示电源吸收了能量．线圈 2 的互感磁链保持恒定，电源 2 做功 $\tfrac12 L_2 I_2^2=+0.090\,\mathrm J$．第二阶段的电源总功为零，与这段过程的总储能变化一致．
    
    3. 反转线圈 2 的参考正向后，$I_2=-2.0\,\mathrm A$，$M=+30\,\mathrm{mH}$．交叉项的乘积 $MI_1I_2$ 不变，总储能仍为 $0.090\,\mathrm J$．
    
    回看[磁场能与机械功](./magnetic-energy.md#coupled-coil-energy)．

[返回第 8 章导读](../induction.md)．
