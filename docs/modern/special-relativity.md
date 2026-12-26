---
title: 狭义相对论
status: review
description: 用两地校钟和两次闪光理解同时性的相对性，推导洛伦兹变换，辨认固有时与长度测量所需的事件对．
page_id: modern.special-relativity
prerequisites:
  - inertial-frame
learning_objectives:
  - id: modern.special-relativity.lorentz-transformation
    title: 从两个事件的坐标判断另一惯性系中的时间顺序
    anchor: lorentz-transformation
  - id: modern.special-relativity.proper-time
    title: 根据同地或同时条件选取事件，计算固有时与运动长度
    anchor: proper-time
---

一条直轨道旁有两盏闪光灯，地面记录显示它们同时闪光．一辆列车沿轨道向右行驶．车上的人先收到右边的光，这能证明两次闪光在列车系里不同时吗？

仅凭接收顺序还不行．发光和收到光是不同的 **事件**，每个事件都有发生的地点与时刻．要比较两次发光，得先约定相距很远的钟怎样对时，再比较同一对事件在两个参考系里的坐标．

## 怎样给两地的事件记时

在地面 [惯性系](concept:inertial-frame)  $S$ 中放置一列静止的钟．甲钟在 $t_1$ 发出光脉冲，乙钟立即反射，甲钟在 $t_2$ 收到回波．用真空中光往返速度相同的同步约定，把乙钟在反射时的读数定为 $(t_1+t_2)/2$．此后每盏灯闪光时，只需记录旁边那只钟的读数．列车系 $S'$ 也可以用自己的钟做同样的事．

在引力影响可忽略的范围内，狭义相对论从两条公设出发．所有惯性系中的物理定律具有相同形式；按上述方式同步钟，每个惯性系中真空光速都是 $c$，与光源运动无关．这里取 $c\approx3.00\times10^8\,\mathrm{m/s}$．[^si]

若沿用经典的 $x'=x-vt$ 和 $t'=t$，向右的光 $x=ct$ 在列车系就会满足 $x'=(c-v)t'$．这与第二条公设冲突．要保留两个方向的光速，时间坐标也得参与变换．

<span id="lorentz-transformation"></span>

## 从两束光推到洛伦兹变换

设两系的轴平行，原点在 $t=t'=0$ 重合，$S'$ 相对 $S$ 沿正向以恒速 $v$ 运动，$|v|<c$．先只看沿轨道的运动．时空均匀、惯性运动仍为直线匀速运动，采用相同单位后取线性变换．列车原点始终满足 $x=vt$，故可写成

$$
x'=A(x-vt),\qquad t'=Bt+Dx .
$$

从原点向两侧各发一束光．向右时 $x=ct$ 且 $x'=ct'$，向左时 $x=-ct$ 且 $x'=-ct'$．分别代入，消去公共的时间因子，得到

$$
A(c-v)=c(B+cD),\qquad A(c+v)=c(B-cD).
$$

两式相加得 $B=A$，相减得 $D=-Av/c^2$．现在只差比例因子．互换两个惯性系，相对速度变成 $-v$；由空间各向同性，比例因子不随方向改变．把逆变换 $x=A(x'+vt')$ 中的两个坐标换回去，得到 $x=A^2(1-v^2/c^2)x$．取在 $v=0$ 连续接到 1 的正根．

记 $\gamma=1/\sqrt{1-v^2/c^2}$．对任意两个事件，把第二个事件坐标减去第一个，得到 **洛伦兹变换** 的差量形式．横向坐标在这一标准配置下不变．[^lorentz]

$$
\begin{aligned}
\Delta x'&=\gamma(\Delta x-v\Delta t),\\
\Delta t'&=\gamma\left(\Delta t-\dfrac{v\Delta x}{c^2}\right).
\end{aligned}
$$

时间式中 $v\Delta x/c^2$ 的单位是秒．这项把两地的间隔带进了对时问题．即便 $\Delta t=0$，只要 $v\Delta x\ne0$，就不能把两地的钟在两系里同时对齐．

### 轨道两端的闪光

设左灯闪光为事件 A，右灯闪光为事件 B．两灯在地面相距 $300\,\mathrm m$，在同一地面时刻闪光，列车速度为 $0.60c$．按 B 减 A 计算，$\gamma=1.25$，$\Delta x=300\,\mathrm m$，$\Delta t=0$．

$$
\Delta t'=-1.25\times0.60\times\dfrac{300\,\mathrm m}{c}
\approx-0.75\,\mathrm{\mu s}.
$$

负号表示列车系中 B 先发生．这是两盏灯旁的列车系同步钟所记的时间差，已经排除了传光路程不同的影响．

![地面时空图中两灯事件在同一水平线上，经过左灯事件的列车同时线向右上倾斜，右灯事件在该线下方．](images/special-relativity-simultaneity.svg)

图中横轴为地面位置，纵轴为地面时间乘光速，两轴都用米．令 $\Delta t'=0$ 得 $c\Delta t=(v/c)\Delta x$，这给出图中斜线的斜率．在右灯位置，列车系中与 A 同时的事件 C 比 B 晚 $180\,\mathrm m/c$ 的地面时间．

**换个方向** 若列车以同样的速率向左行驶，哪盏灯先闪？若两次闪光都发生在同一盏地面灯上，换一个惯性系还能颠倒先后吗？

??? note "核对符号"
    换向只改变 $v$ 的符号，$\gamma$ 不变，故向左行驶时 A 先闪．同一盏灯有 $\Delta x=0$，此时 $\Delta t'=\gamma\Delta t$，时间差的正负不变．

<span id="proper-time"></span>

## 一只钟与一把尺各要选哪两个事件

把变换的两式分别平方，用位置项减去时间项乘 $c^2$，交叉项抵消，公共因子 $\gamma^2(1-v^2/c^2)=1$．加上不变的横向分量，得到两系相同的时空间隔

$$
\Delta s^2=-c^2\Delta t^2+\Delta x^2+\Delta y^2+\Delta z^2 .
$$

间隔为负时称为 **类时**，可以有一只匀速运动的钟依次经过两个事件；为零的不同事件可由真空光信号连接；为正时称为 **类空**，即使光也来不及从一个事件赶到另一个．上例两次闪光是类空分离，因此先后顺序可以改变，也不能彼此发送因果信号．

### 钟的两次滴答要在钟的静止系同地

一只钟沿自身轨迹记录的时间叫 **固有时**．列车上同一只钟先后滴答两次，$\Delta x'=0$，故列车记录的 $\Delta t'=\Delta\tau$．地面看这只钟移动了 $v\Delta t$，由间隔不变得

$$
-c^2\Delta\tau^2=-(c^2-v^2)\Delta t^2,\qquad
\Delta t=\gamma\Delta\tau .
$$

例如钟上经过 $4.0\,\mathrm{\mu s}$，列车速度为 $0.60c$，地面两只同步钟记录的时间差为 $5.0\,\mathrm{\mu s}$．若速度随时间变，要沿轨迹逐段累加 $\mathrm d\tau=\sqrt{1-v^2/c^2}\,\mathrm dt$．

### 尺的两端要在测量系同时定位

一根沿车厢放置的尺静止在列车系，固有长度为 $L_0$．地面测量时，必须在 **同一地面时刻** 记录尺尾、尺头的位置，否则两次记录间尺还在移动．令 $\Delta t=0$，$\Delta x=L$．两个端点在列车系位置不变，故虽记录时刻不同，仍有 $\Delta x'=L_0$．代入得 $L_0=\gamma L$．

先前闪光例中 $\Delta x'=375\,\mathrm m$，能否把它当作列车测到的地面两灯间距？

??? note "换一对事件"
    两次发光在列车系并不同步．要在列车系量两灯距离，应选图中 A 和 C，令 $\Delta t'=0$．两灯静止在地面，固有间距是 $300\,\mathrm m$，列车测得 $300/1.25=240\,\mathrm m$．

## 自测与下一步

地面测得一个粒子在 $5.0\,\mathrm{\mu s}$ 内匀速飞行 $1200\,\mathrm m$．先判定产生和终止两个事件的间隔类型，再求粒子自身经过的时间．如果把路程改成 $1800\,\mathrm m$，原来的粒子模型还成立吗？

??? note "核对间隔"
    光在这段时间内约走 $1500\,\mathrm m$．原事件对类时，粒子速率约为 $0.80c$，固有时约 $3.0\,\mathrm{\mu s}$．改后为类空，同一有质量粒子无法连接两事件．

若选错事件，回看 [两地闪光的同时线](#lorentz-transformation) 和 [同地与同时条件](#proper-time)．准备研究引力时，先补 [度规和协变导数](../math/differential-geometry.md)，再看 [广义相对论](general-relativity.md) 如何推广固有时．也可独立转入 [波粒二象性](quantum/wave-particle.md)．

## 参考资料与注释

[^si]: 国际计量局 [国际单位制定义常量](https://www.bipm.org/en/measurement-units/si-defining-constants) 列出真空光速精确值，例题数值采用三位有效数字近似．

[^lorentz]: [费曼物理学讲义第一卷第 15 章](https://www.feynmanlectures.caltech.edu/I_15.html) 第 2、6、7 节讨论坐标变换、同时性和间隔不变性．两灯参数为本页教学设定．
