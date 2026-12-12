import { useEffect, useRef } from 'react';

interface AnimeIntroCanvasProps {
  onFinish: () => void;
}

const TOTAL_DURATION_MS = 15000;
const FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (t: number, start: number, end: number) =>
  clamp01((t - start) / Math.max(0.0001, end - start));

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const easeOutExpo = (x: number) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
const easeOutBack = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/** 透视星轨网格地平线（营造动漫高速前行立体纵深感） */
function drawPerspectiveGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  alpha: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const horizonY = h * 0.58;
  const cx = w / 2;

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.lineWidth = 1;

  // 透视放射线
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 24, horizonY);
    ctx.lineTo(cx + i * (w * 0.16), h);
    ctx.stroke();
  }

  // 向前推进的横向透视波纹线
  for (let i = 0; i < 9; i++) {
    const p = (i / 9 + t * 0.55) % 1;
    const py = horizonY + Math.pow(p, 2.1) * (h - horizonY);
    ctx.strokeStyle = `rgba(96, 165, 250, ${0.06 + p * 0.28})`;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(w, py);
    ctx.stroke();
  }
  ctx.restore();
}

/** 日漫径向速度线 */
function drawSpeedLines(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  maxR: number,
  tSec: number,
  alpha: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.36)';
  const count = 38;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.05;
    const phase = (tSec * (2.6 + (i % 5) * 0.35) + i * 0.37) % 1;
    const rStart = lerp(maxR * 0.22, maxR * 0.88, phase);
    const len = lerp(32, 105, (i % 4) / 3);
    ctx.lineWidth = i % 3 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rStart, cy + Math.sin(angle) * rStart);
    ctx.lineTo(cx + Math.cos(angle) * (rStart + len), cy + Math.sin(angle) * (rStart + len));
    ctx.stroke();
  }
  ctx.restore();
}

/** 定制品牌棱镜矢量图标 */
function drawBrandPrism(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  drawProgress = 1
) {
  ctx.save();
  const half = size / 2;
  const r = size * 0.28;

  ctx.shadowColor = 'rgba(0, 113, 227, 0.75)';
  ctx.shadowBlur = size * 0.5;
  const grad = ctx.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
  grad.addColorStop(0, '#0A84FF');
  grad.addColorStop(0.55, '#0071E3');
  grad.addColorStop(1, '#6366F1');
  ctx.fillStyle = grad;
  roundRectPath(ctx, cx - half, cy - half, size, size, r);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const s = size / 32;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(2, 2.5 * s);

  const p0 = { x: cx + (6 - 16) * s, y: cy + (24.5 - 16) * s };
  const p1 = { x: cx + (13.5 - 16) * s, y: cy + (17 - 16) * s };
  const p2 = { x: cx + (17.5 - 16) * s, y: cy + (20.5 - 16) * s };
  const p3 = { x: cx + (25.5 - 16) * s, y: cy + (9.5 - 16) * s };

  if (drawProgress > 0) {
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    const t1 = clamp01(drawProgress * 3);
    ctx.lineTo(lerp(p0.x, p1.x, t1), lerp(p0.y, p1.y, t1));
    if (drawProgress > 0.33) {
      const t2 = clamp01((drawProgress - 0.33) * 3);
      ctx.lineTo(lerp(p1.x, p2.x, t2), lerp(p1.y, p2.y, t2));
    }
    if (drawProgress > 0.66) {
      const t3 = clamp01((drawProgress - 0.66) * 3);
      ctx.lineTo(lerp(p2.x, p3.x, t3), lerp(p2.y, p3.y, t3));
    }
    ctx.stroke();
  }

  if (drawProgress > 0.72) {
    const arrowT = clamp01((drawProgress - 0.72) / 0.28);
    const ax = cx + (19.5 - 16) * s;
    const ay = cy + (9 - 16) * s;
    const bx = cx + (26 - 16) * s;
    const by = cy + (9 - 16) * s;
    const cy2 = cy + (15.5 - 16) * s;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(lerp(ax, bx, Math.min(1, arrowT * 2)), by);
    if (arrowT > 0.5) {
      ctx.lineTo(bx, lerp(by, cy2, (arrowT - 0.5) * 2));
    }
    ctx.stroke();
  }

  if (drawProgress > 0.4) {
    ctx.fillStyle = '#93C5FD';
    ctx.beginPath();
    ctx.arc(cx + (9.5 - 16) * s, cy + (9.5 - 16) * s, Math.max(2, 2.3 * s), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** 电影同步字幕区 */
function drawSubtitle(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  isMobile: boolean,
  badge: string,
  mainText: string,
  subText: string,
  alpha: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const cx = w / 2;
  const baseY = h - (isMobile ? 124 : 114);

  ctx.font = `600 ${isMobile ? 11 : 12}px ${FONT_STACK}`;
  const badgeW = ctx.measureText(badge).width + 24;
  ctx.fillStyle = 'rgba(0, 113, 227, 0.25)';
  roundRectPath(ctx, cx - badgeW / 2, baseY - 38, badgeW, 24, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#BAE6FD';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badge, cx, baseY - 26);

  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${isMobile ? 19 : 30}px ${FONT_STACK}`;
  ctx.fillText(mainText, cx, baseY + 12, w - 44);

  ctx.shadowBlur = 8;
  ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
  ctx.font = `400 ${isMobile ? 11.5 : 15}px ${FONT_STACK}`;
  ctx.fillText(subText, cx, baseY + (isMobile ? 38 : 46), w - 48);
  ctx.restore();
}

/** 镜头 1 (0.0s - 3.0s)：流星双轨划破夜空，透视地平线疾驰，点亮职路指南 PRO 导航星 */
function drawScene1Awakening(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  isMobile: boolean
) {
  const localT = seg(t, 0, 3.0);
  if (localT <= 0 || t > 3.2) return;
  const fadeOut = 1 - seg(t, 2.55, 3.0);
  const cx = w / 2;
  const cy = h * 0.42;
  const s = isMobile ? Math.min(w / 375, 1) : Math.min(w / 820, 1.15);

  drawPerspectiveGrid(ctx, w, h, t, easeOutCubic(seg(t, 0, 0.6)) * fadeOut);

  ctx.save();
  ctx.globalAlpha = fadeOut;

  // 双道对向流星光束划入中心汇合
  const meteorP = easeOutExpo(seg(t, 0.05, 0.85));
  if (meteorP < 0.98) {
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lerp(-60, cx, meteorP), lerp(cy - 120 * s, cy, meteorP));
    ctx.lineTo(lerp(-140, cx - 20, meteorP), lerp(cy - 160 * s, cy - 10, meteorP));
    ctx.stroke();

    ctx.strokeStyle = '#818CF8';
    ctx.beginPath();
    ctx.moveTo(lerp(w + 60, cx, meteorP), lerp(cy + 80 * s, cy, meteorP));
    ctx.lineTo(lerp(w + 140, cx + 20, meteorP), lerp(cy + 120 * s, cy + 10, meteorP));
    ctx.stroke();
  }

  // 汇合能量星环绽放
  const burst = seg(t, 0.65, 1.55);
  if (burst > 0) {
    ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - burst) * 0.75})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy - 12 * s, burst * 180 * s, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 品牌棱镜高光亮相
  const logoZoom = easeOutBack(seg(t, 0.55, 1.35));
  drawBrandPrism(ctx, cx, cy - 18 * s, 74 * s * logoZoom, seg(t, 0.65, 1.75));

  // 品牌名脉冲闪耀
  const titleP = easeOutCubic(seg(t, 1.1, 1.7));
  if (titleP > 0) {
    ctx.save();
    ctx.globalAlpha = titleP * fadeOut;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${Math.round((isMobile ? 22 : 28) * s)}px ${FONT_STACK}`;
    ctx.fillText('职路指南  PRO', cx, cy + 54 * s);
    ctx.restore();
  }

  ctx.restore();

  drawSubtitle(
    ctx,
    w,
    h,
    isMobile,
    '网站定位 · 大学生与毕业 2 年内新人',
    '为你导航 2026 互联网高潜赛道',
    '一个让求职从“盲选瞎投”变成“看清真相再出手”的实战网站',
    easeOutCubic(seg(t, 0.35, 0.8)) * fadeOut
  );
}

/** 镜头 2 (2.8s - 6.2s)：横向穿越公司业务全链路 4 大浮空生态模块 */
function drawScene2Ecosystem(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  isMobile: boolean
) {
  const localT = seg(t, 2.8, 6.2);
  if (localT <= 0 || t > 6.4) return;
  const alpha = easeOutCubic(seg(t, 2.8, 3.25)) * (1 - seg(t, 5.75, 6.25));
  const cx = w / 2;
  const cy = h * 0.42;

  drawSpeedLines(ctx, cx, cy, Math.max(w, h) * 0.72, t, alpha * 0.8);

  ctx.save();
  ctx.globalAlpha = alpha;
  const s = isMobile ? Math.min(w / 375, 1) : Math.min(w / 820, 1.15);

  // 4 座浮空霓虹业务岛（微浮动起伏）
  const nodes = [
    { no: '01', name: '产研设计', tag: '做产品', pay: '12k–22k', delay: 3.1 },
    { no: '02', name: '增长获客', tag: '买流量 ★', pay: '10k–18k', delay: 3.55 },
    { no: '03', name: '运营转化', tag: '留用户 ★', pay: '8k–16k', delay: 4.0 },
    { no: '04', name: '商业变现', tag: '拿大单 ★', pay: '10k+提成', delay: 4.45 },
  ];

  const trackW = isMobile ? 310 * s : 630 * s;
  const startX = cx - trackW / 2;
  const baseLineY = cy + 6 * s;

  // 光脉连线自左向右点亮
  const lineProg = easeOutExpo(seg(t, 3.05, 4.9));
  const lineGrad = ctx.createLinearGradient(startX, baseLineY, startX + trackW, baseLineY);
  lineGrad.addColorStop(0, '#0A84FF');
  lineGrad.addColorStop(0.5, '#38BDF8');
  lineGrad.addColorStop(1, '#34D399');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(startX + 40 * s, baseLineY);
  ctx.lineTo(lerp(startX + 40 * s, startX + trackW - 40 * s, lineProg), baseLineY);
  ctx.stroke();

  nodes.forEach((n, idx) => {
    const p = easeOutBack(seg(t, n.delay, n.delay + 0.45));
    if (p <= 0) return;
    const floatY = Math.sin(t * 3 + idx * 1.1) * 4 * s;
    const x = isMobile
      ? startX + (idx % 2 === 0 ? trackW * 0.25 : trackW * 0.75)
      : lerp(startX + 70 * s, startX + trackW - 70 * s, idx / 3);
    const y = (isMobile ? (idx < 2 ? cy - 42 * s : cy + 48 * s) : baseLineY) + floatY;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(p, p);
    const cw = (isMobile ? 142 : 134) * s;
    const ch = (isMobile ? 72 : 100) * s;

    // 先铺不透明深空底色，避免背后的能量光线穿过透明卡片压住文字
    ctx.fillStyle = '#0D152C';
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 18 * s);
    ctx.fill();

    ctx.fillStyle = idx > 0 ? 'rgba(0, 113, 227, 0.24)' : 'rgba(255, 255, 255, 0.1)';
    ctx.strokeStyle = idx > 0 ? '#60A5FA' : 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 18 * s);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#93C5FD';
    ctx.font = `700 ${Math.round(10 * s)}px ${FONT_STACK}`;
    ctx.fillText(`${n.no} · ${n.tag}`, 0, -ch * 0.27);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${Math.round((isMobile ? 14 : 15) * s)}px ${FONT_STACK}`;
    ctx.fillText(n.name, 0, 2 * s);

    ctx.fillStyle = '#34D399';
    ctx.font = `700 ${Math.round(11 * s)}px ${FONT_STACK}`;
    ctx.fillText(n.pay, 0, ch * 0.29);
    ctx.restore();
  });

  ctx.restore();

  drawSubtitle(
    ctx,
    w,
    h,
    isMobile,
    '功能 01 · 18 岗全链路真相百科',
    '按「产研→增长→运营→变现」看透岗位',
    '工作日常、一二线真实薪资阶梯、真实劝退坑点与面试 10 题全收录',
    alpha
  );
}

/** 镜头 3 (6.0s - 9.4s)：全息星象定位罗盘旋转扫描 -> 锁定最佳适配岗 */
function drawScene3CompassScan(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  isMobile: boolean
) {
  const localT = seg(t, 6.0, 9.4);
  if (localT <= 0 || t > 9.6) return;
  const alpha = easeOutCubic(seg(t, 6.0, 6.45)) * (1 - seg(t, 8.95, 9.45));

  ctx.save();
  ctx.globalAlpha = alpha;
  const cx = w / 2;
  const cy = h * 0.42;
  const s = isMobile ? Math.min(w / 375, 1) : Math.min(w / 820, 1.15);

  const rx = isMobile ? cx : cx - 135 * s;
  const ry = isMobile ? cy - 30 * s : cy;
  const rad = (isMobile ? 76 : 98) * s;

  // 双层反向旋转星象罗盘环
  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(t * 0.9);
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.35)';
  ctx.setLineDash([8, 6]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(-t * 1.4);
  ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
  ctx.setLineDash([4, 8]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, rad * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 扫描光扇
  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(t * 4.2);
  const sweep = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
  sweep.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
  sweep.addColorStop(1, 'transparent');
  ctx.fillStyle = sweep;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, rad, 0, Math.PI / 2.8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 4 维能力能量多边形扩展成形
  const grow = easeOutExpo(seg(t, 6.2, 7.5));
  const dims = [
    { a: -Math.PI / 2, v: 0.94, txt: '数据分析' },
    { a: 0, v: 0.9, txt: '外语红利' },
    { a: Math.PI / 2, v: 0.85, txt: '商业执行' },
    { a: Math.PI, v: 0.88, txt: '沟通协同' },
  ];
  ctx.beginPath();
  dims.forEach((d, idx) => {
    const px = rx + Math.cos(d.a) * rad * d.v * grow;
    const py = ry + Math.sin(d.a) * rad * d.v * grow;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 113, 227, 0.35)';
  ctx.fill();
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = `600 ${Math.round(10 * s)}px ${FONT_STACK}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  dims.forEach((d) => {
    ctx.fillText(
      d.txt,
      rx + Math.cos(d.a) * (rad + 20 * s),
      ry + Math.sin(d.a) * (rad + 16 * s)
    );
  });

  // 右侧（或下方）星环匹配结果数值锁定
  const mx = isMobile ? cx : cx + 145 * s;
  const my = isMobile ? cy + 92 * s : cy;
  const pct = Math.round(94 * easeOutExpo(seg(t, 6.4, 8.1)));

  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
  ctx.lineWidth = 1.5;
  const cw = (isMobile ? 276 : 230) * s;
  const ch = (isMobile ? 68 : 136) * s;
  roundRectPath(ctx, mx - cw / 2, my - ch / 2, cw, ch, 20 * s);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.font = `700 ${Math.round((isMobile ? 28 : 44) * s)}px ${FONT_STACK}`;
  ctx.fillText(`${pct}%`, isMobile ? mx - 70 * s : mx, isMobile ? my - 2 * s : my - 18 * s);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 ${Math.round(13 * s)}px ${FONT_STACK}`;
  ctx.fillText(
    '已锁定最佳匹配赛道',
    isMobile ? mx + 44 * s : mx,
    isMobile ? my + 4 * s : my + 26 * s
  );

  ctx.restore();

  drawSubtitle(
    ctx,
    w,
    h,
    isMobile,
    '功能 02 · 30 秒智能定位测岗',
    '不盲猜方向，5 题快测 & 30 题 MBTI',
    '快速诊断性格优势与技能起跑线，直连高匹配度岗位与入行攻略',
    alpha
  );
}

/** 镜头 4 (9.2s - 12.4s)：装备蜕变 — 简历发光升级 + 3 份免费备考资料展开 */
function drawScene4Forge(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  isMobile: boolean
) {
  const localT = seg(t, 9.2, 12.4);
  if (localT <= 0 || t > 12.6) return;
  const alpha = easeOutCubic(seg(t, 9.2, 9.6)) * (1 - seg(t, 11.95, 12.45));

  ctx.save();
  ctx.globalAlpha = alpha;
  const cx = w / 2;
  const cy = h * 0.41;
  const s = isMobile ? Math.min(w / 375, 1) : Math.min(w / 820, 1.15);

  // 3 张立体错落悬浮的“免费资料 & STAR 简历卡”呈扇形弹开
  const docs = [
    { angle: -0.22, dx: -115, title: '面试高频 30 题', tag: '免费 PDF', accent: '#38BDF8', delay: 9.45 },
    { angle: 0.22, dx: 115, title: '投递复盘记录表', tag: '免费 CSV', accent: '#34D399', delay: 9.65 },
    { angle: 0, dx: 0, title: 'STAR 简历高分版', tag: '精修 / 模板', accent: '#0A84FF', delay: 9.25 },
  ];

  docs.forEach((doc, idx) => {
    const p = easeOutBack(seg(t, doc.delay, doc.delay + 0.55));
    if (p <= 0) return;
    const isCenter = idx === 2;
    const x = cx + doc.dx * s * (isMobile ? 0.72 : 1) * p;
    const y = cy + (isCenter ? -14 * s : 10 * s) + Math.sin(t * 2.8 + idx) * 4 * s;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(doc.angle * p);
    ctx.scale(p, p);

    const cw = (isCenter ? (isMobile ? 164 : 196) : (isMobile ? 118 : 146)) * s;
    const ch = (isCenter ? (isMobile ? 186 : 218) : (isMobile ? 148 : 176)) * s;

    ctx.shadowColor = isCenter ? 'rgba(0, 113, 227, 0.45)' : 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = isCenter ? 28 : 16;
    ctx.fillStyle = isCenter ? '#FFFFFF' : 'rgba(255, 255, 255, 0.12)';
    ctx.strokeStyle = isCenter ? '#60A5FA' : 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = isCenter ? 2 : 1.2;
    roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 18 * s);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // 卡片内部排版线条演绎
    ctx.fillStyle = doc.accent;
    roundRectPath(ctx, -cw * 0.36, -ch * 0.36, cw * 0.55, 18 * s, 9 * s);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${Math.round(9 * s)}px ${FONT_STACK}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(doc.tag, -cw * 0.085, -ch * 0.36 + 9 * s);

    ctx.fillStyle = isCenter ? '#1D1D1F' : '#FFFFFF';
    ctx.font = `700 ${Math.round((isCenter ? 13 : 11) * s)}px ${FONT_STACK}`;
    ctx.fillText(doc.title, 0, -ch * 0.12);

    // 模拟简历/文档内高亮条纹
    [0.06, 0.2, 0.32].forEach((rowY, rIdx) => {
      ctx.fillStyle =
        isCenter && rIdx === 1
          ? 'rgba(0, 113, 227, 0.18)'
          : isCenter
            ? '#E2E8F0'
            : 'rgba(255, 255, 255, 0.22)';
      roundRectPath(ctx, -cw * 0.36, ch * rowY, cw * (rIdx === 2 ? 0.52 : 0.72), 10 * s, 5 * s);
      ctx.fill();
    });

    ctx.restore();
  });

  // 向上绽放的升级星光粒子
  for (let i = 0; i < 8; i++) {
    const sp = ((t * 1.4 + i * 0.23) % 1);
    ctx.fillStyle = `rgba(96, 165, 250, ${(1 - sp) * 0.8})`;
    ctx.beginPath();
    ctx.arc(
      cx + Math.sin(i * 2.1) * 140 * s,
      cy + 80 * s - sp * 180 * s,
      2.5 * s,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  ctx.restore();

  drawSubtitle(
    ctx,
    w,
    h,
    isMobile,
    '功能 03 · 免费资料 × 简历蜕变',
    '先领备考资料，再把简历焕然一新',
    '免登录下载面试题库、单栏模板与复盘表，可选 ¥99.9 1v1 简历深度精修',
    alpha
  );
}

/** 镜头 5 (12.2s - 15.0s)：破云晴空 + 青年迈步迎向高楼天际线拿 Offer */
function drawScene5Horizon(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  isMobile: boolean
) {
  const localT = seg(t, 12.2, 15.0);
  if (localT <= 0) return;
  const alpha = easeOutCubic(seg(t, 12.2, 12.6));

  ctx.save();
  ctx.globalAlpha = alpha;
  const cx = w / 2;
  const cy = h * 0.42;
  const s = isMobile ? Math.min(w / 375, 1) : Math.min(w / 820, 1.15);

  // 破晓暖青极光晖映
  const glow = ctx.createRadialGradient(cx, cy - 10 * s, 10, cx, cy, 320 * s);
  glow.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
  glow.addColorStop(0.45, 'rgba(52, 211, 153, 0.18)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // 现代玻璃写字楼天际线拔地而起 + 发光窗格星海
  const rise = easeOutExpo(seg(t, 12.25, 13.35));
  [-136, -86, -42, 42, 86, 136].forEach((bx, idx) => {
    const bw = 34 * s;
    const bh = (82 + ((idx * 37) % 72)) * rise * s;
    const tx = cx + bx * s - bw / 2;
    const ty = cy + 68 * s - bh;
    const bGrad = ctx.createLinearGradient(tx, ty, tx, cy + 68 * s);
    bGrad.addColorStop(0, 'rgba(96, 165, 250, 0.24)');
    bGrad.addColorStop(1, 'rgba(15, 23, 42, 0.05)');
    ctx.fillStyle = bGrad;
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.22)';
    ctx.lineWidth = 1;
    roundRectPath(ctx, tx, ty, bw, bh, 5 * s);
    ctx.fill();
    ctx.stroke();

    // 写字楼内部星光窗格
    if (bh > 30 * s) {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
      for (let wy = ty + 10 * s; wy < cy + 54 * s; wy += 12 * s) {
        ctx.fillRect(tx + 7 * s, wy, 5 * s, 4 * s);
        ctx.fillRect(tx + 18 * s, wy, 8 * s, 4 * s);
      }
    }
  });

  // 向上冲破云霄的流光束 + 日漫星环扩散
  drawSpeedLines(ctx, cx, cy - 28 * s, Math.max(w, h) * 0.55, t, alpha * 0.65);

  const ringP = ((t - 12.2) * 0.7) % 1;
  ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - ringP) * 0.55})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy - 36 * s, (38 + ringP * 95) * s, 0, Math.PI * 2);
  ctx.stroke();

  // 中央品牌徽标 + 绿色 Offer 光章弹出
  const logoZoom = easeOutBack(seg(t, 12.35, 13.05));
  drawBrandPrism(ctx, cx, cy - 36 * s, 72 * s * logoZoom, 1);

  const offerP = easeOutBack(seg(t, 12.85, 13.45));
  if (offerP > 0) {
    ctx.save();
    ctx.translate(cx, cy + 74 * s);
    ctx.scale(offerP, offerP);
    ctx.fillStyle = '#059669';
    ctx.shadowColor = 'rgba(16, 185, 129, 0.5)';
    ctx.shadowBlur = 18;
    roundRectPath(ctx, -118 * s, -18 * s, 236 * s, 36 * s, 18 * s);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${Math.round(13 * s)}px ${FONT_STACK}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('1v1 陪跑护航 · 拿下理想 Offer ✓', 0, 0);
    ctx.restore();
  }

  ctx.restore();

  drawSubtitle(
    ctx,
    w,
    h,
    isMobile,
    '职路指南 PRO · 陪你拿下真结果',
    '在读 ¥699 实习 · 全职发薪再结尾款',
    '马上进入网站：看岗位百科、30 秒测岗、领资料或加微聊聊',
    alpha
  );
}

/**
 * 15 秒原创 60fps 动漫 MG 开场短片（透视星轨地平线、浮空业务岛、旋转星象罗盘、扇形卡片升级变身与破晓天际线）
 */
export function AnimeIntroCanvas({ onFinish }: AnimeIntroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const startTs = performance.now();
    let ended = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const frame = (now: number) => {
      const elapsedMs = now - startTs;
      const t = elapsedMs / 1000;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w < 640;

      // 深邃星空渐变幕布
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#070B16');
      sky.addColorStop(0.55, '#0B1328');
      sky.addColorStop(1, '#070910');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // 柔和极光团
      const aurora = ctx.createRadialGradient(w / 2, h * 0.4, 20, w / 2, h * 0.4, Math.max(w, h) * 0.72);
      aurora.addColorStop(0, 'rgba(10, 132, 255, 0.2)');
      aurora.addColorStop(0.5, 'rgba(99, 102, 241, 0.1)');
      aurora.addColorStop(1, 'transparent');
      ctx.fillStyle = aurora;
      ctx.fillRect(0, 0, w, h);

      // 飘浮星尘光点
      ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
      for (let i = 0; i < 28; i++) {
        const px = (i * 197 + t * 8) % w;
        const py = (i * 109 + t * (14 + (i % 5) * 4)) % h;
        ctx.beginPath();
        ctx.arc(px, py, (i % 2) + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5 个明快高燃动漫分镜依次连续衔接
      drawScene1Awakening(ctx, w, h, t, isMobile);
      drawScene2Ecosystem(ctx, w, h, t, isMobile);
      drawScene3CompassScan(ctx, w, h, t, isMobile);
      drawScene4Forge(ctx, w, h, t, isMobile);
      drawScene5Horizon(ctx, w, h, t, isMobile);

      // 底部 15 秒进度轨道
      const barW = Math.min(460, w - 48);
      const barX = (w - barW) / 2;
      const barY = h - 34;
      const prog = clamp01(elapsedMs / TOTAL_DURATION_MS);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      roundRectPath(ctx, barX, barY, barW, 3, 1.5);
      ctx.fill();

      const progGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      progGrad.addColorStop(0, '#0A84FF');
      progGrad.addColorStop(0.55, '#38BDF8');
      progGrad.addColorStop(1, '#34D399');
      ctx.fillStyle = progGrad;
      roundRectPath(ctx, barX, barY, Math.max(4, barW * prog), 3, 1.5);
      ctx.fill();

      [0, 0.19, 0.4, 0.62, 0.81].forEach((mark) => {
        ctx.fillStyle = prog >= mark ? '#93C5FD' : 'rgba(255,255,255,0.28)';
        ctx.beginPath();
        ctx.arc(barX + barW * mark, barY + 1.5, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      const secLeft = Math.max(1, Math.ceil((TOTAL_DURATION_MS - elapsedMs) / 1000));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.font = `500 11px ${FONT_STACK}`;
      ctx.textAlign = 'center';
      ctx.fillText(`职路指南 PRO 导览短片（${secLeft}s）· 点击右上角可随时跳过`, w / 2, barY + 17);

      // 14.35s ~ 15.0s 白光溶入网站浅色主页
      if (t >= 14.35) {
        const endFade = clamp01((t - 14.35) / 0.65);
        ctx.fillStyle = `rgba(245, 245, 247, ${endFade})`;
        ctx.fillRect(0, 0, w, h);
      }

      if (elapsedMs >= TOTAL_DURATION_MS) {
        if (!ended) {
          ended = true;
          onFinish();
        }
        return;
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [onFinish]);

  return <canvas ref={canvasRef} className="block w-full h-full" />;
}
