---
title: 第 10 章综合练习与自测
page_id: electromagnetism.chapter-10.exercises
status: draft
author: Physics Learning Wiki Team
description: 用八道概念题和六道综合推导检查位移电流、场方程、平面波、侧向能流和真空辐射压．
assessments:
  - set: electromagnetism.chapter-10.selftest
    placement: footer
  - set: electromagnetism.chapter-10.derivations
    placement: footer
---

[第 10 章 麦克斯韦方程组与电磁波](../maxwell.md)

做综合题时，先写出所取的法向以及在哪个区域使用场方程，再核对答案中的推导．涉及波的叉积或功率时，可以分别用相位和能量收支检查方向．

## 概念自测

### 自测 1 同一回路的两张跨面

<span id="q-001150"></span>

真空圆形平行板电容器正在缓慢充电，导线流入正极板的电流大小为 $I$．一张固定跨面切过进线，另一张绕过极板并截住整个板隙，两张跨面有同一条有向边界，轴向法向都指向负极板．按忽略边缘场的模型，穿过两张跨面的传导电流与位移电流之和各是多少？

- A．穿过导线的跨面为 $I$，绕进板隙的跨面为零．
- B．两张跨面都为 $2I$．
- C．两张跨面都为 $I$．
- D．穿过导线的跨面为 $I$，绕进板隙的跨面为 $-I$．

### 自测 2 位移电流的符号与单位

<span id="q-001151"></span>

取固定平面圆盘，面积为 $1.0\times10^{-2}\,\mathrm{m^2}$，法向取 $+\boldsymbol e_z$．穿过盘面的真空电场均匀且沿 $+z$，其分量满足 $\partial_t E_z=-2.0\times10^{11}\,\mathrm{V/(m\,s)}$．以给定法向为正，盘面的位移电流约为多少？取 $\varepsilon_0=8.85\times10^{-12}\,\mathrm{F/m}$．

- A．$-1.8\times10^{-2}\,\mathrm A$．
- B．$+1.8\times10^{-2}\,\mathrm A$．
- C．$-1.8\,\mathrm A$．
- D．$0$．

### 自测 3 从旋度恢复环量

<span id="q-001152"></span>

一张固定开曲面的正法向与边界的正向绕行按右手定则配套．某时刻，沿正法向的磁通量变化率为 $+0.30\,\mathrm{Wb/s}$．从法拉第定律的微分式求正向电场环量，应选什么积分定理，结果是多少？

- A．高斯散度定理，$+0.30\,\mathrm V$．
- B．斯托克斯定理，$+0.30\,\mathrm V$．
- C．高斯散度定理，$-0.30\,\mathrm V$．
- D．斯托克斯定理，$-0.30\,\mathrm V$．

### 自测 4 对波动方程解的检验

<span id="q-001153"></span>

无源真空中，有人提出 $\boldsymbol E=E_0\cos(kz-\omega t)\boldsymbol e_z$、$\boldsymbol B=0$，其中 $E_0,k>0$ 且 $\omega=ck$．两个场都能满足各自的波动方程．检查原来的麦克斯韦方程后，应怎样判断这组场？

- A．是一组合法的真空场，因为两个场都满足波动方程．
- B．电场的高斯方程与安培–麦克斯韦方程都不满足．
- C．只违反磁场的高斯方程．
- D．只违反法拉第方程．

### 自测 5 波速与波阻抗

<span id="q-001154"></span>

单频平面波在均匀、线性、各向同性、无耗且无色散的介质中传播．材料常数为 $\varepsilon=9\varepsilon_0$ 与 $\mu=4\mu_0$．相对真空中的 $c$ 与 $\eta_0$，介质中的波速 $v$ 与波阻抗 $\eta$ 分别是多少？

- A．$v=c/6$，$\eta=2\eta_0/3$．
- B．$v=c/6$，$\eta=3\eta_0/2$．
- C．$v=c/3$，$\eta=\eta_0/3$．
- D．$v=6c$，$\eta=2\eta_0/3$．

### 自测 6 固定位置的偏振转向

<span id="q-001155"></span>

一个沿 $+z$ 传播的平面波在 $z=0$ 处的电场分量为 $E_x=E_0\cos\omega t$ 和 $E_y=-E_0\sin\omega t$，其中 $E_0,\omega>0$．从 $+z$ 一侧朝原点看，$+x$ 向右、$+y$ 向上．这个波在该点呈什么偏振，从 $t=0$ 起如何转动？

- A．线偏振，沿一条斜直线往返．
- B．圆偏振，逆时针转动．
- C．椭圆偏振，顺时针转动．
- D．圆偏振，顺时针转动．

### 自测 7 平面波的时间平均强度

<span id="q-001156"></span>

真空中有线偏振简谐行波，其电场峰值为 $37.7\,\mathrm{V/m}$．用真空波阻抗 $\eta_0=377\,\Omega$，求通过垂直于传播方向的单位面积的周期平均功率．

- A．$3.77\,\mathrm{W/m^2}$．
- B．$18.9\,\mathrm{W/m^2}$．
- C．$1.89\,\mathrm{W/m^2}$．
- D．$0$．

### 自测 8 部分反射时的辐射压

<span id="q-001157"></span>

强度 $\mathcal I$ 的真空平面波垂直照射固定平板．平板不透射，镜面反射的强度反射率为 $0.60$，其余能量被吸收．平板受到的平均法向压力是多少？

- A．$0.40\,\mathcal I/c$．
- B．$1.60\,\mathcal I/c$．
- C．$1.20\,\mathcal I/c$．
- D．$1.00\,\mathcal I/c$．

## 综合推导

### 综合题 1 充电电容器的环量与板内磁场

<span id="q-001158"></span>

真空平行板电容器有半径为 $a$ 的圆形极板，板距远小于 $a$，导线沿共同轴线从中心接入．取 $+z$ 从正极板指向负极板，正极板正以 $I>0$ 的速率积累电荷．缓慢充电且忽略边缘场．对于同一条环绕进线的闭合曲线，比较切过导线及绕过正极板、截住整个板隙的两张有向跨面．先用闭合面的通量说明结果为何与跨面选择无关，再求板隙中 $r=a/3$ 处的磁场大小和方向．

??? note "分步解答"
    1. 令这两张固定曲面为 $S_1,S_2$，按轴向法向 $+z$ 确定同一条正向边界．将 $S_1$ 翻转后与 $S_2$ 拼合，得到闭合面 $\Sigma$．穿过 $\Sigma$ 的传导电流净通量为 $-\mathrm dQ_{\rm enc}/\mathrm dt$，穿出它的位移电流净通量由高斯定律给出 $+\mathrm dQ_{\rm enc}/\mathrm dt$．相加为零，所以按原朝向分开两张跨面时，总通量相等．
    2. 忽略边缘场时，通过导线跨面的贡献约为 $I$．板隙中的 $E_z\simeq Q/(\varepsilon_0\pi a^2)$，所以绕进板隙的整张曲面有 $\varepsilon_0\,\mathrm d(E_z\pi a^2)/\mathrm dt\simeq I$．
    3. 板隙内另取半径 $a/3$ 的同心圆盘，截住的位移电流只有 $I/9$．从 $+z$ 一侧看，边界正向为逆时针，由 $2\pi(a/3) B_\phi\simeq\mu_0 I/9$ 得 $B_\phi\simeq\mu_0 I/(6\pi a)$，方向沿该正向．
    
    回学可参阅[位移电流](./displacement-current.md#displacement-current)、[麦克斯韦方程组](./maxwell-equations.md#maxwell-equations)．

### 综合题 2 自由电荷连续性与电位移通量

<span id="q-001159"></span>

在一个固定区域内，给出 $\boldsymbol D=\alpha tx\,\boldsymbol e_x$ 和 $\boldsymbol J_{\rm f}=(J_*-\alpha x)\boldsymbol e_x$，其中 $\alpha>0$ 与 $J_*>0$ 为常量．由麦克斯韦微分方程推导自由电荷连续性方程，并核对给定场是否满足它．再计算固定平面 $x=x_0$ 上一块面积 $A$ 的矩形边界所围的 $\boldsymbol H$ 环量，矩形法向取 $+\boldsymbol e_x$，边界正向按右手定则确定．

??? note "分步解答"
    1. 对 $\nabla\times\boldsymbol H=\boldsymbol J_{\rm f}+\partial_t\boldsymbol D$ 取散度．旋度的散度为零，并且 $\nabla\cdot\boldsymbol D=\rho_{\rm f}$，因此 $\nabla\cdot\boldsymbol J_{\rm f}+\partial_t\rho_{\rm f}=0$．
    2. 由给定 $\boldsymbol D$ 得 $\rho_{\rm f}=\alpha t$，因而 $\partial_t\rho_{\rm f}=\alpha$．自由电流散度为 $-\alpha$，与电荷积累率相抵，符合连续性方程．
    3. 斯托克斯定理把环量转成 $\boldsymbol J_{\rm f}+\partial_t\boldsymbol D=J_*\boldsymbol e_x$ 的通量，所以 $\oint\boldsymbol H\cdot\mathrm d\boldsymbol l=J_*A$．正号来自 $+\boldsymbol e_x$ 法向，结果不随 $x_0$ 改变，因为两个含 $x_0$ 的通量项相消．
    
    回学可参阅[麦克斯韦方程组](./maxwell-equations.md#maxwell-equations)．

### 综合题 3 从场方程到介质中的行波

<span id="q-001160"></span>

无源的均匀、线性、各向同性、无耗且无色散介质满足 $\varepsilon=4\varepsilon_0$、$\mu=\mu_0$．先由麦克斯韦方程导出电场的波动方程．已知该区域中的电场是频率为 $100\,\mathrm{MHz}$ 的平面波 $\boldsymbol E=(18\,\mathrm{V/m})\cos(kx+\omega t)\boldsymbol e_z$，其中 $k,\omega>0$．求传播方向、波长、波阻抗和完整的磁感应强度 $\boldsymbol B(x,t)$，用叉积核对方向．

??? note "分步解答"
    1. 在给定介质中两条旋度方程为 $\nabla\times\boldsymbol E=-\partial_t\boldsymbol B$ 与 $\nabla\times\boldsymbol B=\mu\varepsilon\partial_t\boldsymbol E$．对法拉第方程再取旋度，并交换空间与时间偏导，得到 $\nabla\times(\nabla\times\boldsymbol E)=-\mu\varepsilon\partial_t^2\boldsymbol E$．由于 $\nabla\cdot\boldsymbol E=0$，左边等于 $-\nabla^2\boldsymbol E$，所以 $\nabla^2\boldsymbol E=\mu\varepsilon\partial_t^2\boldsymbol E$．
    2. 波速为 $v=1/\sqrt{\mu\varepsilon}=c/2$．固定相位要求 $x$ 随 $t$ 减小，所以传播沿 $-x$．波长 $\lambda=v/f=1.50\,\mathrm m$，故 $k=2\pi/\lambda\simeq4.19\,\mathrm{m^{-1}}$．波阻抗 $\eta=\sqrt{\mu/\varepsilon}=\eta_0/2\simeq188.5\,\Omega$．
    3. 用 $\boldsymbol B=(-\boldsymbol e_x)\times\boldsymbol E/v$ 得 $\boldsymbol B\simeq(1.2\times10^{-7}\,\mathrm T)\cos(kx+\omega t)\boldsymbol e_y$，其中 $\omega=2\pi\times10^8\,\mathrm{s^{-1}}$．非零场处 $\boldsymbol e_z\times\boldsymbol e_y=-\boldsymbol e_x$，与相位给出的方向相同．
    
    回学可参阅[电磁场的波动方程](./wave-equation.md#wave-equation)、[平面电磁波与偏振](./plane-waves.md#wave-impedance)．

### 综合题 4 椭圆偏振的磁场与强度

<span id="q-001161"></span>

一束沿 $+z$ 传播的单频平面波处在无源、均匀、线性、各向同性、无耗且无色散的介质中，波阻抗为 $\eta$．电场分量是 $E_x=3 E_*\cos\theta$ 和 $E_y=4 E_*\sin\theta$，其中 $E_*>0$，$\theta=kz-\omega t$．求 $z=0$ 处电场尖端的轨迹与转向，再求磁场强度 $\boldsymbol H$、坡印廷矢量和平均波强度．从 $+z$ 一侧朝原点观察，取 $+x$ 向右、$+y$ 向上．

??? note "分步解答"
    1. 平方相加给出 $(E_x/(3E_*))^2+(E_y/(4E_*))^2=1$，说明轨迹是椭圆．在 $z=0$，$t$ 从零开始增加时，电场从 $+x$ 转向 $-y$，所以按指定视角顺时针转动．
    2. 从 $\boldsymbol H=\boldsymbol e_z\times\boldsymbol E/\eta$ 得 $\boldsymbol H=(E_*/\eta)(-4\sin\theta\,\boldsymbol e_x+3\cos\theta\,\boldsymbol e_y)$．作叉积得 $\boldsymbol S=(E_*^2/\eta)(9\cos^2\theta+16\sin^2\theta)\boldsymbol e_z$．
    3. 正弦和余弦平方的周期平均各为 $1/2$，因此 $\mathcal I=25E_*^2/(2\eta)$．它介于瞬时能流的最小值 $9E_*^2/\eta$ 与最大值 $16E_*^2/\eta$ 之间．
    
    回学可参阅[平面电磁波与偏振](./plane-waves.md#wave-impedance)、[电磁场的能量与能流](./electromagnetic-energy.md#poynting-vector)．

### 综合题 5 放电电容器的侧向能流

<span id="q-001162"></span>

真空圆形平行板电容器的极板半径为 $a$，间距 $d\ll a$，几何固定、电容为 $C$．缓慢放电时，正负板间电压为 $U(t)=U_0\mathrm e^{-t/\tau}$，其中 $U_0>0$、$\tau\gg a/c$．取 $+\boldsymbol e_z$ 从正极板指向负极板，$I=\mathrm dQ/\mathrm dt$，忽略边缘场．求通过板间半径为 $a/2$ 的同轴圆柱面向外流出的电磁功率，并用圆柱内电场能的变化率核对．

??? note "分步解答"
    1. 由 $I=C\,\mathrm dU/\mathrm dt=-CU/\tau$，可知磁场沿 $-\boldsymbol e_\phi$，而 $\boldsymbol E\simeq (U/d)\boldsymbol e_z$．所以 $\boldsymbol S=\boldsymbol E\times\boldsymbol B/\mu_0$ 指向径向外侧，两个端面的通量为零．
    2. 用 $B_\phi\simeq\mu_0 I r/(2\pi a^2)$ 得侧壁上的坡印廷矢量为 $-E_z I r/(2\pi a^2)\boldsymbol e_r$．在 $r=a/2$ 的侧壁积分，得到 $P_{\rm out}\simeq -UI/4=CU^2/(4\tau)$．
    3. 圆柱体积是整个板间体积的四分之一，按均匀场计算，其电场能 $W_E\simeq CU^2/8$．对时间求导，得 $-\mathrm dW_E/\mathrm dt\simeq CU^2/(4\tau)$，与外流功率相等．慢放电使磁场能的变化为高阶修正．
    
    回学可参阅[电磁场的能量与能流](./electromagnetic-energy.md#poynting-vector)、[位移电流](./displacement-current.md#displacement-current)．

### 综合题 6 斜入射靶板上的法向力和切向力

<span id="q-001163"></span>

真空线偏振平面波的电场峰值为 $30\,\mathrm{V/m}$，照亮一块面积为 $0.60\,\mathrm{m^2}$ 的固定平板，入射方向与指向板内的法向夹角为 $60^\circ$．平板不透射，镜面反射的强度反射率为 $0.50$，其余能量被吸收．求平均法向压力，以及平板所受平均力的法向和切向分量．切向正方向取沿入射方向在板面上的投影．

??? note "分步解答"
    1. 强度 $\mathcal I=E_0^2/(2\eta_0)\simeq1.19\,\mathrm{W/m^2}$．板对来波的有效面积是 $A\cos\theta$，所以接收功率 $P_{\rm i}=\mathcal I A\cos\theta\simeq0.358\,\mathrm W$．
    2. 反射使动量的法向分量反向，因此 $F_\perp=(1+\mathcal R)P_{\rm i}\cos\theta/c\simeq9.0\times10^{-10}\,\mathrm N$，方向指向板内．除以实际面积 $A$ 得 $p_\perp\simeq1.5\times10^{-9}\,\mathrm{Pa}$．
    3. 镜面反射保持切向动量方向，因此只有吸收部分把切向动量交给板．$F_\parallel=(1-\mathcal R)P_{\rm i}\sin\theta/c\simeq5.2\times10^{-10}\,\mathrm N$，沿题定正向．让 $\mathcal R$ 趋近 1 时，切向力应趋零，法向力达到该入射条件下的最大值．
    
    回学可参阅[辐射压](./radiation-pressure.md#radiation-pressure)、[电磁场的能量与能流](./electromagnetic-energy.md#poynting-vector)．

## 概念自测答案

??? note "展开答案"
    1. **C**．穿过导线的跨面计入 $+I$ 的传导电流．板隙中的电通量近似为 $Q/\varepsilon_0$，所以绕进板隙的跨面计入 $+I$ 的位移电流．将一张跨面翻转后与另一张拼合，会得到闭合面．传导电流的净通量与电通量变化项恰好相消，所以两个同向跨面给出相同的总贡献．
    
    2. **A**．圆盘固定，电场均匀且沿盘面法向，所以 $I_{\rm d}=\varepsilon_0 A\,\partial_t E_z$．代入面积和电场的变化率，得 $-1.77\times10^{-2}\,\mathrm A$．虽然 $\boldsymbol E$ 仍指向 $+z$，沿正法向的电通量正在减少．
    
    3. **D**．斯托克斯定理把开曲面上的 $\nabla\times\boldsymbol E$ 通量换成沿正向边界的 $\boldsymbol E$ 环量．由 $\nabla\times\boldsymbol E=-\partial_t\boldsymbol B$ 得 $\oint\boldsymbol E\cdot\mathrm d\boldsymbol l=-0.30\,\mathrm V$．
    
    4. **B**．这里 $\nabla\cdot\boldsymbol E=-kE_0\sin(kz-\omega t)$，一般非零，违反无源高斯方程．此外 $\boldsymbol B=0$ 使 $\nabla\times\boldsymbol B=0$，但 $\partial_t\boldsymbol E$ 一般非零，所以安培–麦克斯韦方程也不成立．
    
    5. **A**．相速度 $v=1/\sqrt{\mu\varepsilon}$，所以 $v/c=1/\sqrt{4\times9}=1/6$．波阻抗 $\eta=\sqrt{\mu/\varepsilon}$，所以 $\eta/\eta_0=\sqrt{4/9}=2/3$．
    
    6. **D**．$E_x^2+E_y^2=E_0^2$，所以电场尖端在圆上．$t=0$ 时电场沿 $+x$，在随后很短的时间内 $E_y<0$，所以按指定视角从右向下转，为顺时针．
    
    7. **C**．瞬时能流大小为 $E^2/\eta_0$．将 $E=E_0\cos\theta$ 代入，一个周期内余弦平方的平均值为 $1/2$，于是 $\mathcal I=E_0^2/(2\eta_0)\simeq1.89\,\mathrm{W/m^2}$．
    
    8. **B**．吸收的 $40\%$ 交给板同方向的入射动量．反射的 $60\%$ 发生法向动量反转，交给板两倍于这部分的入射动量．所以 $p=(0.40+2\times0.60)\mathcal I/c=1.60\,\mathcal I/c$．

涉及定向曲面的题可回看[位移电流](./displacement-current.md#displacement-current)．若卡在平面波的转向，可回看[偏振轨迹](./plane-waves.md#wave-polarization)．完成本章后可进入[光学](../../optics/index.md)，或用[中山大学电磁学历年真题集](../../courses/sysu-electromagnetism-exams.md)中的期末卷继续练习．
