// charts.js — hand-drawn canvas charts, no libraries.
// Two jobs: a spending donut by category and a six-month trend bar
// chart. Both draw with plain canvas paths so the first load stays tiny
// and the site needs no network at all.

import { MONTHLY_TREND } from './data.js';

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 320;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function legendDot(color) {
  return color;
}

export function drawDonut(canvas, slices) {
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas, 220);
  const cx = width / 2;
  const cy = height / 2;
  const outer = 92;
  const inner = 58;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  ctx.clearRect(0, 0, width, height);
  if (total <= 0) {
    ctx.fillStyle = '#8a8a7a';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = legendDot(slice.color);
    ctx.fill();
    angle += sweep;
  }
  // Punch the hole and label the middle.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#20312b';
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 2);
  ctx.fillStyle = '#6b6f66';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('spent in November', cx, cy + 18);
}

export function drawTrendBars(canvas) {
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas, 200);
  const padLeft = 8;
  const padRight = 8;
  const padTop = 26;
  const padBottom = 30;
  const maxValue = Math.max(...MONTHLY_TREND.map((m) => Math.max(m.income, m.spent)));
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const groupW = chartW / MONTHLY_TREND.length;
  const barW = Math.min(22, (groupW - 18) / 2);
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2e7d5b';
  ctx.fillText('■ Income', padLeft, 14);
  ctx.fillStyle = '#c26a2d';
  ctx.fillText('■ Spending', 92, 14);
  MONTHLY_TREND.forEach((m, i) => {
    const gx = padLeft + i * groupW + (groupW - barW * 2 - 6) / 2;
    const incomeH = (m.income / maxValue) * chartH;
    const spentH = (m.spent / maxValue) * chartH;
    ctx.fillStyle = '#2e7d5b';
    ctx.fillRect(gx, padTop + chartH - incomeH, barW, incomeH);
    ctx.fillStyle = '#c26a2d';
    ctx.fillRect(gx + barW + 6, padTop + chartH - spentH, barW, spentH);
    ctx.fillStyle = '#4a4f45';
    ctx.textAlign = 'center';
    ctx.fillText(m.month, gx + barW + 3, height - 10);
    ctx.font = '12px system-ui, sans-serif';
  });
  // Baseline
  ctx.strokeStyle = '#d8d5c8';
  ctx.beginPath();
  ctx.moveTo(padLeft, padTop + chartH);
  ctx.lineTo(width - padRight, padTop + chartH);
  ctx.stroke();
}
