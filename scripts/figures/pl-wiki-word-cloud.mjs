// 在仓库根目录运行 corepack yarn node scripts/figures/pl-wiki-word-cloud.mjs
// 外框使用本机 Comic Sans MS Bold。站点与 README 只读取渲染好的透明 WebP。
import { writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const width = 1432;
const height = 332;
const rasterScale = 4;
const exportScale = 2;

// 一套定稿坐标对应四种配色。每行依次为词条、中心 x、中心 y、字号、倾角，
// 可再指定色阶和基线转角。$ 开头的是数学记号。gap 是到下一字母的留白。
const letters = [
  {
    glyph: "P", gap: 36,
    words: [
      ["动量", 101, 51, 34, -9, "accent", 12],
      ["torque", 183, 88, 28, 61, "ink"],
      ["简谐振动", 129, 171, 21, -12, "ink", -15],
      ["角动量", 63, 228, 24, -75, "ink"],
      ["$ω", 62, 284, 28, 9, "ink"],
      ["广义坐标", 192, 152, 11, -57],
      ["impulse", 84, 245, 11, -84],
      ["简正模", 54, 73, 13, -86],
      ["守恒律", 57, 113, 11, 63],
      ["惯性系", 46, 198, 11, -87],
      ["角频率", 49, 144, 11, 90],
      ["质心", 69, 90, 12, -85],
      ["共振", 158, 142, 11, -18],
      ["驻波", 169, 118, 12, -95],
      ["振幅", 93, 104, 11, -90],
      ["单摆", 112, 196, 11, -9],
      ["功率", 89, 128, 11, 87],
      ["惯性", 145, 77, 12, 28],
      ["力矩", 89, 153, 11, -90],
      ["冲量", 74, 142, 13, -90],
      ["引力", 76, 176, 13, 78],
      ["动能", 52, 174, 11, 7],
      ["刚体", 140, 190, 12, -15],
      ["resonance", 80, 100, 10, -75],
      ["orbit", 152, 42, 11, 0],
      ["阻尼", 82, 278, 10, -90],
      ["位移", 180, 142, 10, -68],
      ["约束", 200, 74, 9, 60],
      ["mode", 61, 153, 9, 90],
      ["ODE", 108, 156, 9, -7],
      ["$𝐫×𝐩", 42, 226, 9, -90],
      ["拍", 44, 270, 10, 5],
      ["$Δt", 137, 149, 11, -24],
      ["$θ", 161, 185, 11, -36],
    ],
  },
  {
    glyph: "L", gap: 110,
    words: [
      ["熵", 294, 63, 36, 11, "accent"],
      ["$ΔS", 299, 108, 22, -15, "ink"],
      ["内能", 294, 165, 25, -62, "ink"],
      ["布朗运动", 276, 130, 10, -87, "body"],
      ["Carnot", 292, 247, 30, -81, "ink"],
      ["相变", 379, 277, 29, -4, "ink", -10],
      ["卡诺循环", 274, 217, 11, -81],
      ["分子速率", 339, 285, 11, -90],
      ["entropy", 325, 289, 11, -90],
      ["isotherm", 310, 288, 11, -90],
      ["三相点", 321, 88, 12, -90],
      ["临界点", 430, 274, 11, 0],
      ["自由能", 431, 257, 13, 0],
      ["热机", 318, 129, 12, 87],
      ["相平衡", 286, 88, 9, 12],
      ["热容", 318, 177, 11, -90],
      ["涨落", 297, 126, 12, -10],
      ["温标", 303, 38, 10, 10],
      ["气体", 269, 252, 9, -83],
      ["压强", 397, 252, 11, -3],
      ["汽化", 315, 254, 9, 84],
      ["热量", 357, 302, 9, -7],
      ["$pV", 427, 244, 11, 0],
      ["焓", 425, 288, 9, 68],
      ["$Cₚ", 377, 254, 9, -7],
      ["$η", 278, 100, 15, 27],
    ],
  },
  {
    glyph: "W", gap: 30,
    words: [
      ["麦克斯韦方程组", 639, 155, 21, 71, "ink", -8],
      ["Gauss", 684, 252, 35, -65, "ink"],
      ["$∮", 733, 132, 33, -16, "accent"],
      ["电场", 760, 78, 29, 8, "ink"],
      ["电磁感应", 777, 178, 21, 73, "ink", 10],
      ["flux", 813, 263, 35, 20, "ink"],
      ["磁通量", 881, 135, 24, -66, "ink"],
      ["Faraday", 648, 108, 12, 75],
      ["位移电流", 736, 180, 12, -73],
      ["高斯定理", 616, 66, 13, 21],
      ["边界条件", 820, 235, 12, 22],
      ["库仑定律", 640, 233, 12, 78],
      ["极化强度", 790, 142, 12, 75],
      ["霍尔效应", 877, 83, 11, -75],
      ["静电屏蔽", 920, 83, 12, -66],
      ["束缚电荷", 808, 291, 13, 20],
      ["泊松方程", 855, 187, 11, 24],
      ["Maxwell", 616, 150, 11, 72],
      ["偶极子", 904, 82, 12, -63],
      ["镜像法", 850, 201, 13, 24],
      ["电介质", 715, 184, 13, -69],
      ["电位移", 897, 153, 11, -66],
      ["电磁波", 660, 149, 11, 75],
      ["dipole", 857, 239, 11, -63],
      ["charge", 836, 226, 9, 30],
      ["高斯面", 624, 54, 9, 21],
      ["电势差", 799, 183, 9, 75],
      ["磁场", 753, 109, 13, -78],
      ["环流", 761, 51, 15, 5],
      ["散度", 728, 101, 14, 0],
      ["场强", 709, 154, 13, -21],
      ["极化", 696, 186, 11, -66],
      ["导体", 917, 45, 11, 30],
      ["回路", 768, 119, 11, -90],
      ["电势", 787, 109, 11, 0],
      ["电容", 675, 193, 13, 70],
      ["电荷", 895, 55, 12, 45],
      ["电阻", 845, 215, 11, 23],
      ["field", 628, 189, 9, 72],
      ["curl", 865, 119, 13, -67],
      ["EMF", 860, 174, 12, 27],
      ["旋度", 769, 223, 9, 81],
      ["电路", 597, 75, 9, 12],
      ["涡旋", 883, 178, 9, -45],
      ["介质", 600, 41, 9, -18],
      ["$∇×𝐄", 907, 126, 11, -72],
      ["$∇·𝐄", 809, 209, 15, -90],
      ["$μ₀", 648, 266, 13, -81],
      ["$ε₀", 772, 241, 15, 78],
      ["$Φ", 711, 133, 18, 81],
    ],
  },
  {
    glyph: "i", gap: 33,
    words: [
      ["$λ", 1009, 63, 30, -9, "accent"],
      ["波长", 1034, 56, 12, -9, "body"],
      ["衍射", 1012, 194, 27, -58, "ink"],
      ["phase", 1012, 256, 19, 7, "ink"],
      ["干涉", 1038, 76, 13, -46],
      ["偏振", 1031, 228, 16, -90],
      ["光程", 1036, 146, 13, 87],
      ["双缝", 1005, 235, 13, 0],
      ["相位", 1006, 125, 11, -33],
      ["相干", 1014, 143, 11, 0],
      ["$Δφ", 1031, 280, 13, -74],
      ["$k", 1038, 167, 10, 0],
      ["测量", 994, 179, 9, -60],
      ["粒子", 1002, 285, 9, 0],
    ],
  },
  {
    glyph: "k", gap: 38,
    words: [
      ["量子态", 1127, 108, 23, -76, "ink"],
      ["$ℏ", 1129, 54, 32, 8, "ink"],
      ["波函数", 1199, 157, 27, -38, "ink", -9],
      ["$ψ", 1253, 124, 30, -7, "accent"],
      ["spin", 1226, 245, 36, 48, "ink"],
      ["时空", 1124, 266, 23, 7, "ink"],
      ["光电效应", 1108, 180, 11, -90],
      ["photon", 1141, 163, 11, 63],
      ["相对论", 1148, 236, 12, -90],
      ["固有时", 1153, 104, 12, -90],
      ["概率幅", 1133, 236, 11, 87],
      ["本征态", 1117, 232, 11, -87],
      ["Lorentz", 1153, 60, 11, 84],
      ["Planck", 1108, 56, 11, -90],
      ["晶格", 1233, 163, 12, -48],
      ["对称性", 1153, 139, 9, 90],
      ["归一化", 1122, 197, 9, -90],
      ["能带", 1125, 288, 15, 6],
      ["能级", 1136, 203, 13, -90],
      ["势垒", 1159, 201, 12, 5],
      ["算符", 1208, 190, 13, 51],
      ["跃迁", 1133, 30, 13, 6],
      ["光速", 1171, 216, 13, 0],
      ["波包", 1193, 203, 11, 21],
      ["散射", 1257, 292, 11, -21],
      ["定态", 1126, 169, 11, 75],
      ["自旋", 1110, 87, 11, -83],
      ["电子", 1264, 273, 10, -30],
      ["叠加", 1113, 151, 10, 0],
      ["原子", 1232, 289, 9, 45],
      ["orbital", 1104, 233, 9, -90],
      ["$hν", 1228, 112, 12, 27],
      ["$γ", 1249, 148, 13, -90],
      ["$c", 1152, 271, 11, -87],
    ],
  },
  {
    glyph: "i", gap: 0,
    words: [
      ["$σ", 1351, 59, 29, -12, "ink"],
      ["标准差", 1370, 75, 11, -4, "body"],
      ["Fourier", 1355, 172, 26, -73, "ink"],
      ["最小二乘", 1355, 234, 12, -11, "body"],
      ["拟合", 1355, 271, 23, 6, "ink"],
      ["校准", 1354, 292, 12, 5],
      ["采样", 1335, 152, 11, -90],
      ["噪声", 1375, 249, 10, 87],
      ["FFT", 1370, 88, 11, -12],
      ["$χ²", 1375, 216, 11, 0],
      ["SI", 1333, 224, 13, -5],
      ["$∫", 1331, 172, 10, 0],
      ["$∂", 1355, 43, 12, -95],
      ["势能", 1376, 51, 10, 15],
      ["轨迹", 1376, 193, 10, -90],
      ["周期", 1346, 123, 9, -30],
    ],
  },
];

const palettes = {
  "pl-wiki-word-cloud": {
    shape: "rgba(51, 57, 59, 0.05)", ink: "#23272b", accent: "#a13829", body: "#364045", quiet: "#596166",
  },
  "pl-wiki-word-cloud-dark": {
    shape: "rgba(197, 210, 222, 0.075)", ink: "#e9e7e0", accent: "#accbdf", body: "#cdd3d6", quiet: "#aab3ba",
  },
  "pl-wiki-word-cloud-mono": {
    singleInk: 0,
    shape: "rgba(0,0,0,0.045)", ink: "#000", accent: "#000", body: "rgba(0,0,0,0.82)", quiet: "rgba(0,0,0,0.65)",
  },
  "pl-wiki-word-cloud-mono-dark": {
    singleInk: 255,
    shape: "rgba(255,255,255,0.075)", ink: "#fff", accent: "#fff", body: "rgba(255,255,255,0.83)", quiet: "rgba(255,255,255,0.67)",
  },
};

// The browser measures, packs and paints the same fonts used for the export.
async function drawWordCloud({ width, height, rasterScale, letters, palettes }) {
  for (const [name, local, weight] of [
    ["PLW Outline", "Comic Sans MS Bold", "700"],
    ["PLW Sans", "Noto Sans SC", "100 900"],
    ["PLW Serif", "Noto Serif SC", "100 900"],
  ]) {
    const face = await new FontFace(name, 'local("' + local + '")', { weight }).load();
    document.fonts.add(face);
  }
  const radians = degrees => degrees * Math.PI / 180;
  function canvas(w, h, readOften = false) {
    const element = document.createElement("canvas");
    element.width = w;
    element.height = h;
    return element.getContext("2d", { willReadFrequently: readOften });
  }

  // Use the typeface's own contours, one baseline and a single optical weight.
  // Paint the silhouette opaquely here so a translucent tint covers it exactly once.

  const outlineFont = '700 320px "PLW Outline"';
  const spread = 8;
  const ctx = canvas(1, 1);
  ctx.font = outlineFont;
  const metrics = letters.map(letter => ctx.measureText(letter.glyph));
  const totalGap = letters.reduce((sum, letter) => sum + letter.gap, 0);
  const above = Math.max(...metrics.map(m => m.actualBoundingBoxAscent)) + spread;
  const below = Math.max(...metrics.map(m => m.actualBoundingBoxDescent)) + spread;
  const rawWidth = m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight + 2 * spread;
  const sy = (height - 32) / (above + below);
  const sx = (width - 58 - totalGap) / metrics.reduce((s, m) => s + rawWidth(m), 0);
  const baseline = 16 + sy * above;
  let left = 29;
  const frames = metrics.map((m, i) => {
    const frame = {
      glyph: letters[i].glyph, left,
      top: baseline - sy * (m.actualBoundingBoxAscent + spread),
      width: sx * rawWidth(m),
      height: sy * (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + 2 * spread),
      origin: left + sx * (m.actualBoundingBoxLeft + spread),
    };
    left += frame.width + letters[i].gap;
    return frame;
  });
  const stencil = canvas(width * rasterScale, height * rasterScale, true);
  stencil.scale(rasterScale, rasterScale);
  stencil.fillStyle = stencil.strokeStyle = "#fff";
  stencil.lineWidth = 2 * spread;
  stencil.lineJoin = "round";
  stencil.font = outlineFont;
  for (const frame of frames) {
    stencil.save();
    stencil.translate(frame.origin, baseline);
    stencil.scale(sx, sy);
    stencil.strokeText(frame.glyph, 0, 0);
    stencil.fillText(frame.glyph, 0, 0);
    stencil.restore();
  }

  const layoutMask = canvas(width, height, true);
  layoutMask.drawImage(stencil.canvas, 0, 0, width, height);
  const pixels = layoutMask.getImageData(0, 0, width, height).data;
  const distance = Float32Array.from({ length: width * height }, (_, i) => pixels[4 * i + 3] === 255 ? width : 0);
  // Chamfer distance from the outside of each letter, including its counters.
  for (const direction of [1, -1]) {
    const end = direction > 0 ? distance.length - width - 1 : width;
    const start = direction > 0 ? width + 1 : distance.length - width - 2;
    const row = width * direction;
    for (let i = start; direction > 0 ? i < end : i > end; i += direction) {
      if (!distance[i]) continue;
      distance[i] = Math.min(distance[i], distance[i - direction] + 1, distance[i - row] + 1,
        distance[i - row - 1] + Math.SQRT2, distance[i - row + 1] + Math.SQRT2);
    }
  }
  const interior = Uint8Array.from(distance, d => d >= 3.5);

  const measure = canvas(1, 1);
  function label(key, size, tone, bend = 0) {
    const kind = key.startsWith("$") ? "symbol" : /\p{Script=Han}/u.test(key) ? "chinese" : "english";
    const text = kind === "symbol" ? key.slice(1) : key;
    let font;
    if (kind === "symbol") {
      const operator = /[∫∮∇∂×·]/u.test(text);
      font = (operator ? "" : "italic ") + size + 'px Cambria, "Cambria Math", serif';
    } else if (kind === "english") {
      font = /^[A-Z]{2,}$/.test(text) || (size >= 25 && /^[A-Z]/.test(text))
        ? '470 ' + size + 'px "PLW Sans"'
        : 'italic ' + size + 'px Georgia, serif';
    } else {
      const face = tone === "accent" || size >= 37 ? '"PLW Serif"' : '"PLW Sans"';
      const weight = size >= 26 ? 525 : size >= 17 ? 465 : 405;
      font = weight + " " + size + "px " + face;
    }
    measure.font = font;
    const glyphs = bend ? [...text] : [text];
    const metrics = glyphs.map(glyph => measure.measureText(glyph));
    const advance = metrics.reduce((sum, m) => sum + m.width, 0);
    const radius = bend ? advance / radians(bend) : 0;
    let cursor = -advance / 2;
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    const parts = glyphs.map((glyph, i) => {
      const m = metrics[i];
      const angle = bend ? (cursor + m.width / 2) / radius : 0;
      cursor += m.width;
      const x = radius * Math.sin(angle), y = radius * (1 - Math.cos(angle));
      const w = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2;
      const h = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 2;
      const rx = Math.abs(Math.cos(angle)) * w + Math.abs(Math.sin(angle)) * h;
      const ry = Math.abs(Math.sin(angle)) * w + Math.abs(Math.cos(angle)) * h;
      left = Math.min(left, x - rx); right = Math.max(right, x + rx);
      top = Math.min(top, y - ry); bottom = Math.max(bottom, y + ry);
      return {
        text: glyph, x, y, angle, dx: (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
        dy: (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
      };
    });
    for (const part of parts) {
      part.x -= (left + right) / 2;
      part.y -= (top + bottom) / 2;
    }
    return { text, kind, font, size, tone, parts, width: right - left, height: bottom - top };
  }

  function paintWord(context, { word, x, y, angle }, color) {
    context.save();
    context.translate(x, y);
    context.rotate(radians(angle));
    context.font = word.font;
    context.fillStyle = color;
    for (const part of word.parts) {
      context.save();
      context.translate(part.x, part.y);
      context.rotate(part.angle);
      context.fillText(part.text, part.dx, part.dy);
      context.restore();
    }
    context.restore();
  }

  // Reserve the entire rotated word, including the spaces between its letters.
  function footprint(word, angle) {
    const gap = word.size >= 25 ? 2.7 : word.size >= 16 ? 1.75 : 1.15;
    const w = word.width / 2 + gap, h = word.height / 2 + gap;
    const c = Math.cos(radians(angle)), s = Math.sin(radians(angle));
    const corners = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => [c * x - s * y, s * x + c * y]);
    const extent = Math.abs(s) * w + Math.abs(c) * h;
    const spans = [];
    for (let row = Math.floor(-extent); row <= Math.ceil(extent); row++) {
      const y = row + 0.5;
      let left = Infinity, right = -Infinity;
      for (let i = 0; i < 4; i++) {
        const [ax, ay] = corners[i], [bx, by] = corners[(i + 1) % 4];
        if ((ay > y) === (by > y)) continue;
        const x = ax + (y - ay) * (bx - ax) / (by - ay);
        left = Math.min(left, x); right = Math.max(right, x);
      }
      if (left <= right) spans.push([row * width + Math.floor(left), row * width + Math.ceil(right)]);
    }
    return spans;
  }


  // Keep the approved layout for all four inks. Check padded word rectangles
  // against the inset silhouette rather than clipping a partially visible glyph.
  const placements = [];
  const seen = new Set();
  for (const [i, letter] of letters.entries()) {
    const frame = frames[i];
    for (const [key, x, y, size, angle, tone = size >= 16 ? "body" : "quiet", bend = 0] of letter.words) {
      if (seen.has(key)) throw new Error("词条重复：" + key);
      seen.add(key);
      if (x < frame.left || x > frame.left + frame.width || y < frame.top || y > frame.top + frame.height) {
        throw new Error("词条落在字母范围外：" + key);
      }
      const word = label(key, size, tone, bend);
      const center = y * width + x;
      const spans = footprint(word, angle);
      for (const [start, end] of spans) {
        if (center + start < 0 || center + end > interior.length ||
            interior.subarray(center + start, center + end).includes(0)) {
          throw new Error("词条超出字形内边距或相互重叠：" + key);
        }
      }
      for (const [start, end] of spans) interior.fill(0, center + start, center + end);
      placements.push({ word, x, y, angle });
    }
  }

  const images = {};
  for (const [name, palette] of Object.entries(palettes)) {
    const context = canvas(stencil.canvas.width, stencil.canvas.height);
    context.drawImage(stencil.canvas, 0, 0);
    context.globalCompositeOperation = "source-in";
    context.fillStyle = palette.shape;
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    context.globalCompositeOperation = "source-over";
    context.scale(rasterScale, rasterScale);
    for (const entry of placements) paintWord(context, entry, palette[entry.word.tone]);
    images[name] = context.canvas.toDataURL("image/png").split(",")[1];
  }
  return { images, count: placements.length };
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const { images, count } = await page.evaluate(drawWordCloud, { width, height, rasterScale, letters, palettes });
  const outputs = await Promise.all(Object.entries(images).map(async ([name, data]) => {
    const image = sharp(Buffer.from(data, "base64"))
      .resize(width * exportScale, height * exportScale, { kernel: sharp.kernel.linear });
    const ink = palettes[name].singleInk;
    // Keep antialiasing entirely in alpha, even after rounding at low opacity.
    if (ink !== undefined) image.linear([0, 0, 0, 1], [ink, ink, ink, 0]);
    return { name, webp: await image.webp({ lossless: true, effort: 6 }).toBuffer() };
  }));
  for (const { name, webp } of outputs) {
    await writeFile(new URL("../../docs/images/" + name + ".webp", import.meta.url), webp);
    console.log(name + ".webp", width * exportScale + " × " + height * exportScale, webp.length + " bytes", count + " terms");
  }
} finally {
  await browser.close();
}
