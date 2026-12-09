// Draws one carousel slide (1080 x 1350, the 4:5 feed size) onto a canvas.
export const W = 1080, H = 1350;
const C = { navy: "#124184", deep: "#0b2a59", blue: "#3f97ff", sky: "#e0eeff", pink: "#e91e63", ink: "#0f1f3a", gray: "#5f6b7a", white: "#ffffff" };
const F = '"Inter Display", "Segoe UI", Arial, sans-serif';

function wrap(ctx, text, maxW) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}
// Largest size (down to min) at which the text fits in maxLines.
function fit(ctx, text, weight, size, min, maxW, maxLines) {
  for (let s = size; s >= min; s -= 2) {
    ctx.font = `${weight} ${s}px ${F}`;
    const l = wrap(ctx, text, maxW);
    if (l.length <= maxLines) return { size: s, lines: l };
  }
  ctx.font = `${weight} ${min}px ${F}`;
  return { size: min, lines: wrap(ctx, text, maxW).slice(0, maxLines) };
}
function lines(ctx, ls, x, y, lh) { ls.forEach((l, i) => ctx.fillText(l, x, y + i * lh)); return y + ls.length * lh; }
function tracked(ctx, text, x, y, spacing) {
  if ("letterSpacing" in ctx) { ctx.letterSpacing = `${spacing}px`; ctx.fillText(text, x, y); ctx.letterSpacing = "0px"; return; }
  ctx.fillText(text, x, y);
}

function frame(ctx, i, n, dark) {
  ctx.fillStyle = dark ? "rgba(255,255,255,.92)" : C.navy;
  ctx.font = `700 44px ${F}`;
  ctx.fillText("peakflo", 90, H - 90);
  ctx.font = `500 26px ${F}`;
  ctx.fillStyle = dark ? "rgba(255,255,255,.55)" : C.gray;
  ctx.textAlign = "right";
  ctx.fillText(`${i + 1} / ${n}`, W - 90, H - 96);
  ctx.font = `400 20px ${F}`;
  ctx.fillText("Draft by Dhruv Paleja · not published by Peakflo", W - 90, H - 62);
  ctx.textAlign = "left";
}

export function draw(ctx, slide, i, n) {
  ctx.clearRect(0, 0, W, H);
  ctx.textBaseline = "alphabetic";
  const pad = 90, maxW = W - pad * 2;

  if (slide.kind === "hook") {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, C.navy); g.addColorStop(1, C.deep);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r = ctx.createRadialGradient(W * 0.85, H * 0.18, 10, W * 0.85, H * 0.18, 620);
    r.addColorStop(0, "rgba(63,151,255,.55)"); r.addColorStop(1, "rgba(63,151,255,0)");
    ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.pink; ctx.fillRect(pad, 150, 120, 12);
    ctx.fillStyle = "#9cc9ff"; ctx.font = `600 34px ${F}`; tracked(ctx, slide.kicker.toUpperCase(), pad, 240, 4);
    const big = fit(ctx, slide.big, 700, 330, 150, maxW, 1);
    ctx.fillStyle = C.white; if ("letterSpacing" in ctx) ctx.letterSpacing = `${-big.size * 0.05}px`;
    ctx.fillText(big.lines[0], pad - 8, 240 + big.size * 0.98 + 40);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    const l = fit(ctx, slide.line, 600, 72, 48, maxW, 3);
    ctx.fillStyle = "rgba(255,255,255,.9)";
    lines(ctx, l.lines, pad, 240 + big.size + 150, l.size * 1.18);
    frame(ctx, i, n, true);
  }

  if (slide.kind === "head") {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, C.sky); g.addColorStop(0.55, C.white);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.pink; ctx.font = `700 32px ${F}`; tracked(ctx, slide.kicker.toUpperCase(), pad, 230, 4);
    const t = fit(ctx, slide.text, 700, 92, 56, maxW, 7);
    ctx.fillStyle = C.navy; if ("letterSpacing" in ctx) ctx.letterSpacing = `${-t.size * 0.03}px`;
    lines(ctx, t.lines, pad, 230 + t.size * 1.6, t.size * 1.12);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    frame(ctx, i, n, false);
  }

  if (slide.kind === "stats") {
    ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.pink; ctx.font = `700 32px ${F}`; tracked(ctx, slide.kicker.toUpperCase(), pad, 200, 4);
    const items = slide.items;
    const cols = items.length > 1 ? 2 : 1, rows = Math.ceil(items.length / cols);
    const gap = 30, cw = (maxW - gap * (cols - 1)) / cols, top = 260, ch = Math.min(420, (H - top - 230 - gap * (rows - 1)) / rows);
    items.forEach((it, k) => {
      const x = pad + (k % cols) * (cw + gap), y = top + Math.floor(k / cols) * (ch + gap);
      ctx.fillStyle = C.white; ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 28); ctx.fill();
      const v = fit(ctx, it.value, 700, 132, 70, cw - 70, 1);
      ctx.fillStyle = C.navy; ctx.fillText(v.lines[0], x + 36, y + 40 + v.size);
      const lb = fit(ctx, it.label, 500, 34, 24, cw - 72, 4);
      ctx.fillStyle = C.gray; lines(ctx, lb.lines, x + 36, y + 40 + v.size + 56, lb.size * 1.25);
    });
    frame(ctx, i, n, false);
  }

  if (slide.kind === "quote") {
    ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#9cc9ff"; ctx.font = `600 32px ${F}`; tracked(ctx, slide.kicker.toUpperCase(), pad, 170, 4);
    ctx.fillStyle = C.pink; ctx.font = `700 300px Georgia, serif`; ctx.fillText("“", pad - 14, 470);
    const q = fit(ctx, slide.text, 600, 60, 38, maxW, 8);
    ctx.fillStyle = C.white;
    const end = lines(ctx, q.lines, pad, 540, q.size * 1.3);
    ctx.fillStyle = C.white; ctx.font = `700 38px ${F}`; ctx.fillText(slide.who, pad, end + 70);
    const r = fit(ctx, slide.role, 400, 30, 22, maxW, 2);
    ctx.fillStyle = "rgba(255,255,255,.65)"; lines(ctx, r.lines, pad, end + 116, r.size * 1.3);
    frame(ctx, i, n, true);
  }

  if (slide.kind === "cta") {
    ctx.fillStyle = C.pink; ctx.fillRect(0, 0, W, H);
    const r = ctx.createRadialGradient(W * 0.1, H * 0.95, 10, W * 0.1, H * 0.95, 700);
    r.addColorStop(0, "rgba(18,65,132,.45)"); r.addColorStop(1, "rgba(18,65,132,0)");
    ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.font = `700 32px ${F}`; tracked(ctx, slide.kicker.toUpperCase(), pad, 260, 4);
    const t = fit(ctx, slide.text, 700, 104, 64, maxW, 4);
    ctx.fillStyle = C.white; if ("letterSpacing" in ctx) ctx.letterSpacing = `${-t.size * 0.04}px`;
    const end = lines(ctx, t.lines, pad, 260 + t.size * 1.5, t.size * 1.08);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    const u = fit(ctx, slide.url, 500, 30, 20, maxW, 2);
    ctx.fillStyle = "rgba(255,255,255,.9)"; lines(ctx, u.lines, pad, end + 70, u.size * 1.3);
    frame(ctx, i, n, true);
  }
}

export async function render(slide, i, n) {
  if (document.fonts?.ready) await document.fonts.ready;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  draw(c.getContext("2d"), slide, i, n);
  return c.toDataURL("image/png");
}
