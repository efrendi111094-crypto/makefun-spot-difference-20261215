// paint.js — every brush in the atelier: seeded randomness, storybook
// sprite painters and the layered scene backgrounds. All art is drawn
// live on canvas; there are no image files in this game at all.

export const W = 560;
export const H = 420;

// Deterministic little RNG so both panels share identical filler detail.
export function makeRng(seed) {
  let s = (seed * 2654435761) >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function shadow(ctx, x, y, rx) {
  ellipse(ctx, x, y, rx, rx * 0.22, 'rgba(30,18,60,0.20)');
}

// ---------------------------------------------------------------- sprites
// Each painter takes (ctx, sprite) where sprite = {x, y, s, c, d, flip, v}:
// centre-ish anchor, scale, main colour, accent colour, mirror, variant.

function paintSun(ctx, p) {
  const r = 26 * p.s;
  const glow = ctx.createRadialGradient(p.x, p.y, r * 0.4, p.x, p.y, r * 2.5);
  glow.addColorStop(0, 'rgba(255,214,110,0.75)');
  glow.addColorStop(1, 'rgba(255,214,110,0)');
  circle(ctx, p.x, p.y, r * 2.5, glow);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, p.x + Math.cos(a) * r * 1.18, p.y + Math.sin(a) * r * 1.18,
      p.x + Math.cos(a) * r * 1.48, p.y + Math.sin(a) * r * 1.48, p.d, 4 * p.s);
  }
  circle(ctx, p.x, p.y, r, p.c);
  circle(ctx, p.x - r * 0.34, p.y - r * 0.12, r * 0.1, '#7a4a12');
  circle(ctx, p.x + r * 0.34, p.y - r * 0.12, r * 0.1, '#7a4a12');
  ctx.beginPath();
  ctx.arc(p.x, p.y + r * 0.12, r * 0.42, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = '#7a4a12';
  ctx.lineWidth = 3 * p.s;
  ctx.stroke();
  ellipse(ctx, p.x - r * 0.58, p.y + r * 0.3, r * 0.2, r * 0.12, 'rgba(255,120,110,0.55)');
  ellipse(ctx, p.x + r * 0.58, p.y + r * 0.3, r * 0.2, r * 0.12, 'rgba(255,120,110,0.55)');
}

function paintMoon(ctx, p) {
  const r = 24 * p.s;
  const glow = ctx.createRadialGradient(p.x, p.y, r * 0.4, p.x, p.y, r * 2.4);
  glow.addColorStop(0, 'rgba(240,240,200,0.5)');
  glow.addColorStop(1, 'rgba(240,240,200,0)');
  circle(ctx, p.x, p.y, r * 2.4, glow);
  circle(ctx, p.x, p.y, r, p.c);
  circle(ctx, p.x + r * 0.45, p.y - r * 0.28, r * 0.86, p.d);
  circle(ctx, p.x - r * 0.5, p.y + r * 0.42, r * 0.14, 'rgba(180,170,130,0.6)');
  circle(ctx, p.x - r * 0.72, p.y - r * 0.05, r * 0.1, 'rgba(180,170,130,0.6)');
}

function paintCloud(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x, p.y + 8 * s, 42 * s, 15 * s, 'rgba(90,70,140,0.18)');
  ellipse(ctx, p.x - 26 * s, p.y + 4 * s, 24 * s, 15 * s, p.c);
  ellipse(ctx, p.x + 26 * s, p.y + 5 * s, 26 * s, 14 * s, p.c);
  ellipse(ctx, p.x, p.y - 6 * s, 30 * s, 20 * s, p.c);
  ellipse(ctx, p.x - 8 * s, p.y - 12 * s, 18 * s, 12 * s, 'rgba(255,255,255,0.65)');
}

function paintStar(ctx, p) {
  const r = 11 * p.s;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    const px = p.x + Math.cos(a) * rr;
    const py = p.y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  circle(ctx, p.x, p.y, r * 0.22, '#fff8dc');
}

function paintBird(ctx, p) {
  const s = p.s * (p.flip ? -1 : 1);
  const y = p.y;
  ellipse(ctx, p.x, y, 17 * Math.abs(s), 11 * p.s, p.c);
  circle(ctx, p.x + 15 * s, y - 8 * p.s, 9 * p.s, p.c);
  tri(ctx, p.x + 22 * s, y - 9 * p.s, p.x + 33 * s, y - 5 * p.s, p.x + 22 * s, y - 2 * p.s, '#ffb340');
  circle(ctx, p.x + 17 * s, y - 10 * p.s, 2.4 * p.s, '#241a3d');
  ctx.beginPath();
  ctx.ellipse(p.x - 3 * s, y - 1 * p.s, 11 * p.s, 6.5 * p.s, -0.5 * Math.sign(s), 0, Math.PI * 2);
  ctx.fillStyle = p.d;
  ctx.fill();
  tri(ctx, p.x - 15 * s, y - 2 * p.s, p.x - 28 * s, y - 10 * p.s, p.x - 26 * s, y + 5 * p.s, p.d);
  ellipse(ctx, p.x + 3 * s, y + 5 * p.s, 9 * p.s, 5 * p.s, 'rgba(255,255,255,0.75)');
  if (p.v) { // crest feather
    line(ctx, p.x + 13 * s, y - 16 * p.s, p.x + 8 * s, y - 26 * p.s, p.d, 3.4 * p.s);
    circle(ctx, p.x + 8 * s, y - 27 * p.s, 3.6 * p.s, p.d);
  }
}

function paintTree(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 4 * s, 34 * s);
  roundRect(ctx, p.x - 5 * s, p.y - 44 * s, 10 * s, 46 * s, 4 * s, '#7a4a2b');
  line(ctx, p.x, p.y - 34 * s, p.x - 18 * s, p.y - 54 * s, '#7a4a2b', 6 * s);
  line(ctx, p.x, p.y - 38 * s, p.x + 17 * s, p.y - 58 * s, '#7a4a2b', 6 * s);
  circle(ctx, p.x - 24 * s, p.y - 62 * s, 24 * s, p.d);
  circle(ctx, p.x + 24 * s, p.y - 64 * s, 25 * s, p.d);
  circle(ctx, p.x, p.y - 86 * s, 31 * s, p.c);
  circle(ctx, p.x - 14 * s, p.y - 96 * s, 15 * s, 'rgba(255,255,255,0.22)');
  const rng = makeRng(Math.round(p.x * 7 + p.y));
  for (let i = 0; i < 7; i++) {
    circle(ctx, p.x + (rng() - 0.5) * 62 * s, p.y - (52 + rng() * 52) * s, 3.6 * s, p.v ? '#ffd166' : '#ff5d73');
  }
}

function paintPine(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 4 * s, 28 * s);
  roundRect(ctx, p.x - 4.5 * s, p.y - 26 * s, 9 * s, 28 * s, 3 * s, '#6b3f24');
  tri(ctx, p.x - 34 * s, p.y - 20 * s, p.x + 34 * s, p.y - 20 * s, p.x, p.y - 74 * s, p.d);
  tri(ctx, p.x - 27 * s, p.y - 48 * s, p.x + 27 * s, p.y - 48 * s, p.x, p.y - 96 * s, p.c);
  tri(ctx, p.x - 19 * s, p.y - 74 * s, p.x + 19 * s, p.y - 74 * s, p.x, p.y - 116 * s, p.c);
  if (p.v) { // snow caps
    tri(ctx, p.x - 10 * s, p.y - 100 * s, p.x + 10 * s, p.y - 100 * s, p.x, p.y - 116 * s, '#ffffff');
    ellipse(ctx, p.x - 16 * s, p.y - 52 * s, 11 * s, 4 * s, 'rgba(255,255,255,0.9)');
    ellipse(ctx, p.x + 15 * s, p.y - 26 * s, 12 * s, 4 * s, 'rgba(255,255,255,0.9)');
  }
}

function paintHouse(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 4 * s, 52 * s);
  roundRect(ctx, p.x - 42 * s, p.y - 62 * s, 84 * s, 64 * s, 5 * s, p.c);
  roundRect(ctx, p.x - 42 * s, p.y - 62 * s, 84 * s, 14 * s, 5 * s, 'rgba(255,255,255,0.28)');
  tri(ctx, p.x - 52 * s, p.y - 58 * s, p.x + 52 * s, p.y - 58 * s, p.x, p.y - 102 * s, p.d);
  tri(ctx, p.x - 52 * s, p.y - 58 * s, p.x, p.y - 102 * s, p.x, p.y - 58 * s, 'rgba(255,255,255,0.20)');
  roundRect(ctx, p.x + 24 * s, p.y - 96 * s, 13 * s, 26 * s, 3 * s, '#9a6a4a');
  // door
  roundRect(ctx, p.x - 11 * s, p.y - 38 * s, 22 * s, 40 * s, 9 * s, p.d);
  circle(ctx, p.x + 6 * s, p.y - 18 * s, 2.6 * s, '#ffd166');
  // windows with warm light and cross frames
  for (const wx of [-30, 30]) {
    roundRect(ctx, p.x + (wx - 10) * s, p.y - 50 * s, 20 * s, 20 * s, 4 * s, p.v ? '#ffe9a8' : '#bfe8ff');
    line(ctx, p.x + wx * s, p.y - 50 * s, p.x + wx * s, p.y - 30 * s, 'rgba(60,40,90,0.65)', 2.4 * s);
    line(ctx, p.x + (wx - 10) * s, p.y - 40 * s, p.x + (wx + 10) * s, p.y - 40 * s, 'rgba(60,40,90,0.65)', 2.4 * s);
    roundRect(ctx, p.x + (wx - 12) * s, p.y - 29 * s, 24 * s, 5 * s, 2 * s, '#7a4a2b');
    circle(ctx, p.x + (wx - 6) * s, p.y - 30 * s, 3.4 * s, '#ff5d73');
    circle(ctx, p.x + wx * s, p.y - 31 * s, 3.4 * s, '#ffd166');
    circle(ctx, p.x + (wx + 6) * s, p.y - 30 * s, 3.4 * s, '#ff8fab');
  }
}

function paintLamp(ctx, p) {
  const s = p.s;
  const glow = ctx.createRadialGradient(p.x, p.y - 66 * s, 4, p.x, p.y - 66 * s, 52 * s);
  glow.addColorStop(0, 'rgba(255,220,130,0.85)');
  glow.addColorStop(1, 'rgba(255,220,130,0)');
  circle(ctx, p.x, p.y - 66 * s, 52 * s, glow);
  shadow(ctx, p.x, p.y + 3 * s, 16 * s);
  roundRect(ctx, p.x - 3 * s, p.y - 58 * s, 6 * s, 60 * s, 3 * s, p.d);
  roundRect(ctx, p.x - 11 * s, p.y - 4 * s, 22 * s, 6 * s, 3 * s, p.d);
  roundRect(ctx, p.x - 12 * s, p.y - 80 * s, 24 * s, 26 * s, 7 * s, p.c);
  roundRect(ctx, p.x - 8 * s, p.y - 76 * s, 16 * s, 18 * s, 5 * s, '#fff3c4');
  tri(ctx, p.x - 16 * s, p.y - 79 * s, p.x + 16 * s, p.y - 79 * s, p.x, p.y - 94 * s, p.d);
  circle(ctx, p.x, p.y - 95 * s, 3.6 * s, p.d);
}

function paintCat(ctx, p) {
  const s = p.s * (p.flip ? -1 : 1);
  const a = Math.abs(s);
  shadow(ctx, p.x, p.y + 3 * a, 24 * a);
  // tail curling up
  ctx.beginPath();
  ctx.arc(p.x - 17 * s, p.y - 14 * a, 13 * a, Math.PI * 0.4, Math.PI * 1.55);
  ctx.strokeStyle = p.c;
  ctx.lineWidth = 7 * a;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, p.x - 26 * s, p.y - 25 * a, 4.6 * a, p.d);
  ellipse(ctx, p.x, p.y - 13 * a, 19 * a, 15 * a, p.c);
  ellipse(ctx, p.x + 4 * s, p.y - 8 * a, 11 * a, 9 * a, 'rgba(255,255,255,0.75)');
  circle(ctx, p.x + 15 * s, p.y - 30 * a, 13.5 * a, p.c);
  tri(ctx, p.x + 5 * s, p.y - 39 * a, p.x + 8 * s, p.y - 52 * a, p.x + 15 * s, p.y - 41 * a, p.c);
  tri(ctx, p.x + 17 * s, p.y - 41 * a, p.x + 24 * s, p.y - 52 * a, p.x + 27 * s, p.y - 38 * a, p.c);
  tri(ctx, p.x + 8 * s, p.y - 41 * a, p.x + 9.5 * s, p.y - 48 * a, p.x + 13 * s, p.y - 41 * a, '#ffb3c1');
  circle(ctx, p.x + 11 * s, p.y - 31 * a, 2.2 * a, '#241a3d');
  circle(ctx, p.x + 20 * s, p.y - 31 * a, 2.2 * a, '#241a3d');
  tri(ctx, p.x + 14 * s, p.y - 26 * a, p.x + 18 * s, p.y - 26 * a, p.x + 16 * s, p.y - 23 * a, '#ff5d73');
  // stripes
  for (let i = 0; i < 3; i++) {
    line(ctx, p.x + (-8 + i * 7) * s, p.y - 26 * a, p.x + (-6 + i * 7) * s, p.y - 18 * a, p.d, 3 * a);
  }
  ellipse(ctx, p.x + 13 * s, p.y - 2 * a, 8 * a, 4.5 * a, p.c);
  ellipse(ctx, p.x - 9 * s, p.y - 2 * a, 8 * a, 4.5 * a, p.c);
  if (p.v) { // bow tie
    tri(ctx, p.x + 15 * s, p.y - 17 * a, p.x + 5 * s, p.y - 22 * a, p.x + 5 * s, p.y - 12 * a, '#ff5d73');
    tri(ctx, p.x + 15 * s, p.y - 17 * a, p.x + 25 * s, p.y - 22 * a, p.x + 25 * s, p.y - 12 * a, '#ff5d73');
    circle(ctx, p.x + 15 * s, p.y - 17 * a, 3 * a, '#d6336c');
  }
}

function paintCharacter(ctx, p) {
  const s = p.s * (p.flip ? -1 : 1);
  const a = Math.abs(s);
  shadow(ctx, p.x, p.y + 3 * a, 22 * a);
  // legs + shoes
  roundRect(ctx, p.x - 11 * a, p.y - 26 * a, 8 * a, 24 * a, 3 * a, '#3d348b');
  roundRect(ctx, p.x + 3 * a, p.y - 26 * a, 8 * a, 24 * a, 3 * a, '#3d348b');
  ellipse(ctx, p.x - 8 * a, p.y - 1 * a, 8 * a, 4 * a, '#241a3d');
  ellipse(ctx, p.x + 8 * a, p.y - 1 * a, 8 * a, 4 * a, '#241a3d');
  // coat body
  roundRect(ctx, p.x - 16 * a, p.y - 62 * a, 32 * a, 40 * a, 11 * a, p.c);
  roundRect(ctx, p.x - 16 * a, p.y - 62 * a, 32 * a, 12 * a, 6 * a, 'rgba(255,255,255,0.25)');
  circle(ctx, p.x, p.y - 46 * a, 2.8 * a, '#fff6e8');
  circle(ctx, p.x, p.y - 36 * a, 2.8 * a, '#fff6e8');
  // arms: one waving
  line(ctx, p.x - 15 * s, p.y - 54 * a, p.x - 26 * s, p.y - 36 * a, p.c, 9 * a);
  line(ctx, p.x + 15 * s, p.y - 54 * a, p.x + 28 * s, p.y - 72 * a, p.c, 9 * a);
  circle(ctx, p.x - 27 * s, p.y - 34 * a, 5 * a, '#ffd9b3');
  circle(ctx, p.x + 29 * s, p.y - 74 * a, 5 * a, '#ffd9b3');
  // scarf
  roundRect(ctx, p.x - 13 * a, p.y - 68 * a, 26 * a, 9 * a, 4 * a, p.d);
  roundRect(ctx, p.x + 6 * s, p.y - 62 * a, 8 * a, 20 * a, 3 * a, p.d);
  // head + hair + hat
  circle(ctx, p.x, p.y - 82 * a, 15 * a, '#ffd9b3');
  ctx.beginPath();
  ctx.arc(p.x, p.y - 86 * a, 15 * a, Math.PI * 1.02, Math.PI * 1.98);
  ctx.fillStyle = '#5b3a29';
  ctx.fill();
  ellipse(ctx, p.x, p.y - 93 * a, 19 * a, 5.5 * a, p.d);
  roundRect(ctx, p.x - 12 * a, p.y - 108 * a, 24 * a, 16 * a, 6 * a, p.d);
  circle(ctx, p.x - 5.5 * a, p.y - 82 * a, 2.2 * a, '#241a3d');
  circle(ctx, p.x + 5.5 * a, p.y - 82 * a, 2.2 * a, '#241a3d');
  ctx.beginPath();
  ctx.arc(p.x, p.y - 77 * a, 6 * a, 0.3, Math.PI - 0.3);
  ctx.strokeStyle = '#a35b3f';
  ctx.lineWidth = 2.4 * a;
  ctx.stroke();
  ellipse(ctx, p.x - 10 * a, p.y - 76 * a, 4 * a, 2.6 * a, 'rgba(255,120,110,0.6)');
  ellipse(ctx, p.x + 10 * a, p.y - 76 * a, 4 * a, 2.6 * a, 'rgba(255,120,110,0.6)');
}

function paintBalloon(ctx, p) {
  const s = p.s;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + 34 * s);
  ctx.quadraticCurveTo(p.x + 12 * s, p.y + 58 * s, p.x - 4 * s, p.y + 84 * s);
  ctx.strokeStyle = 'rgba(60,45,90,0.75)';
  ctx.lineWidth = 2 * s;
  ctx.stroke();
  ellipse(ctx, p.x, p.y, 24 * s, 29 * s, p.c);
  ctx.beginPath();
  ctx.ellipse(p.x, p.y, 10 * s, 29 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = p.d;
  ctx.fill();
  ellipse(ctx, p.x - 10 * s, p.y - 13 * s, 6 * s, 11 * s, 'rgba(255,255,255,0.55)');
  tri(ctx, p.x - 5 * s, p.y + 28 * s, p.x + 5 * s, p.y + 28 * s, p.x, p.y + 37 * s, p.d);
}

function paintFlower(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y, p.x + 2 * s, p.y - 30 * s, '#2e8b57', 4 * s);
  ellipse(ctx, p.x - 8 * s, p.y - 14 * s, 9 * s, 4.5 * s, '#3cb371');
  ellipse(ctx, p.x + 9 * s, p.y - 20 * s, 9 * s, 4.5 * s, '#2e8b57');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, p.x + 2 * s + Math.cos(a) * 10 * s, p.y - 38 * s + Math.sin(a) * 10 * s, 8 * s, 8 * s, p.c);
  }
  circle(ctx, p.x + 2 * s, p.y - 38 * s, 7.5 * s, p.d);
  circle(ctx, p.x, p.y - 40 * s, 2 * s, 'rgba(255,255,255,0.8)');
}

function paintBoat(ctx, p) {
  const s = p.s * (p.flip ? -1 : 1);
  const a = Math.abs(s);
  ellipse(ctx, p.x, p.y + 16 * a, 52 * a, 7 * a, 'rgba(255,255,255,0.35)');
  line(ctx, p.x, p.y - 6 * a, p.x, p.y - 74 * a, '#7a4a2b', 5 * a);
  tri(ctx, p.x + 4 * s, p.y - 72 * a, p.x + 4 * s, p.y - 14 * a, p.x + 42 * s, p.y - 14 * a, p.d);
  tri(ctx, p.x - 4 * s, p.y - 64 * a, p.x - 4 * s, p.y - 14 * a, p.x - 32 * s, p.y - 14 * a, 'rgba(255,255,255,0.92)');
  tri(ctx, p.x, p.y - 74 * a, p.x + 20 * s, p.y - 68 * a, p.x, p.y - 61 * a, '#ff5d73');
  ctx.beginPath();
  ctx.moveTo(p.x - 52 * a, p.y - 8 * a);
  ctx.lineTo(p.x + 52 * a, p.y - 8 * a);
  ctx.lineTo(p.x + 36 * a, p.y + 14 * a);
  ctx.lineTo(p.x - 36 * a, p.y + 14 * a);
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  roundRect(ctx, p.x - 52 * a, p.y - 13 * a, 104 * a, 8 * a, 4 * a, '#7a4a2b');
  for (const px of [-28, 0, 28]) circle(ctx, p.x + px * a, p.y + 3 * a, 5 * a, '#ffe9a8');
}

function paintSign(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 3 * s, 20 * s);
  roundRect(ctx, p.x - 3.5 * s, p.y - 52 * s, 7 * s, 54 * s, 3 * s, '#7a4a2b');
  roundRect(ctx, p.x - 34 * s, p.y - 88 * s, 68 * s, 40 * s, 8 * s, p.c);
  roundRect(ctx, p.x - 34 * s, p.y - 88 * s, 68 * s, 40 * s, 8 * s, 'rgba(0,0,0,0)');
  ctx.strokeStyle = p.d;
  ctx.lineWidth = 3.5 * s;
  ctx.beginPath();
  ctx.roundRect(p.x - 29 * s, p.y - 83 * s, 58 * s, 30 * s, 6 * s);
  ctx.stroke();
  ctx.fillStyle = p.d;
  ctx.font = `bold ${26 * s}px "Trebuchet MS", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(p.v || '★', p.x, p.y - 67 * s);
}

function paintLantern(ctx, p) {
  const s = p.s;
  const glow = ctx.createRadialGradient(p.x, p.y, 3, p.x, p.y, 44 * s);
  glow.addColorStop(0, 'rgba(255,205,110,0.8)');
  glow.addColorStop(1, 'rgba(255,205,110,0)');
  circle(ctx, p.x, p.y, 44 * s, glow);
  line(ctx, p.x, p.y - 52 * s, p.x, p.y - 24 * s, 'rgba(40,28,70,0.8)', 2.4 * s);
  ellipse(ctx, p.x, p.y, 21 * s, 25 * s, p.c);
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, Math.abs(k) * 30 * s + 2, 25 * s, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(120,40,40,0.35)';
    ctx.lineWidth = 2 * s;
    ctx.stroke();
  }
  roundRect(ctx, p.x - 10 * s, p.y - 29 * s, 20 * s, 7 * s, 3 * s, p.d);
  roundRect(ctx, p.x - 10 * s, p.y + 22 * s, 20 * s, 7 * s, 3 * s, p.d);
  line(ctx, p.x, p.y + 29 * s, p.x, p.y + 44 * s, p.d, 3 * s);
  circle(ctx, p.x, p.y + 47 * s, 4 * s, p.d);
  ellipse(ctx, p.x - 7 * s, p.y - 9 * s, 5 * s, 9 * s, 'rgba(255,255,255,0.5)');
}

function paintMushroom(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 3 * s, 24 * s);
  roundRect(ctx, p.x - 10 * s, p.y - 30 * s, 20 * s, 32 * s, 8 * s, '#fff1d6');
  ctx.beginPath();
  ctx.arc(p.x, p.y - 28 * s, 30 * s, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  ellipse(ctx, p.x, p.y - 28 * s, 30 * s, 7 * s, p.d);
  circle(ctx, p.x - 15 * s, p.y - 42 * s, 6 * s, 'rgba(255,255,255,0.92)');
  circle(ctx, p.x + 8 * s, p.y - 50 * s, 7.5 * s, 'rgba(255,255,255,0.92)');
  circle(ctx, p.x + 20 * s, p.y - 36 * s, 4.6 * s, 'rgba(255,255,255,0.92)');
  circle(ctx, p.x - 4 * s, p.y - 16 * s, 2.4 * s, '#241a3d');
  circle(ctx, p.x + 5 * s, p.y - 16 * s, 2.4 * s, '#241a3d');
}

function paintButterfly(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x - 15 * s, p.y - 8 * s, 15 * s, 10 * s, p.c);
  ellipse(ctx, p.x + 15 * s, p.y - 8 * s, 15 * s, 10 * s, p.c);
  ellipse(ctx, p.x - 12 * s, p.y + 8 * s, 11 * s, 8 * s, p.d);
  ellipse(ctx, p.x + 12 * s, p.y + 8 * s, 11 * s, 8 * s, p.d);
  circle(ctx, p.x - 16 * s, p.y - 9 * s, 4 * s, 'rgba(255,255,255,0.85)');
  circle(ctx, p.x + 16 * s, p.y - 9 * s, 4 * s, 'rgba(255,255,255,0.85)');
  ellipse(ctx, p.x, p.y, 4.5 * s, 15 * s, '#3d348b');
  circle(ctx, p.x, p.y - 16 * s, 5.5 * s, '#3d348b');
  line(ctx, p.x - 2 * s, p.y - 20 * s, p.x - 11 * s, p.y - 30 * s, '#3d348b', 2.2 * s);
  line(ctx, p.x + 2 * s, p.y - 20 * s, p.x + 11 * s, p.y - 30 * s, '#3d348b', 2.2 * s);
  circle(ctx, p.x - 12 * s, p.y - 31 * s, 3 * s, p.c);
  circle(ctx, p.x + 12 * s, p.y - 31 * s, 3 * s, p.c);
}

function paintFish(ctx, p) {
  const s = p.s * (p.flip ? -1 : 1);
  const a = Math.abs(s);
  tri(ctx, p.x - 20 * s, p.y, p.x - 38 * s, p.y - 14 * a, p.x - 38 * s, p.y + 14 * a, p.d);
  ellipse(ctx, p.x, p.y, 26 * a, 15 * a, p.c);
  ctx.beginPath();
  ctx.arc(p.x + 8 * s, p.y, 13 * a, -1.1, 1.1);
  ctx.strokeStyle = p.d;
  ctx.lineWidth = 3.4 * a;
  ctx.stroke();
  tri(ctx, p.x - 4 * s, p.y - 12 * a, p.x + 8 * s, p.y - 22 * a, p.x + 12 * s, p.y - 10 * a, p.d);
  circle(ctx, p.x + 15 * s, p.y - 4 * a, 3.4 * a, '#241a3d');
  circle(ctx, p.x + 16 * s, p.y - 5 * a, 1.2 * a, '#fff');
  ellipse(ctx, p.x - 2 * s, p.y + 5 * a, 12 * a, 6 * a, 'rgba(255,255,255,0.45)');
  circle(ctx, p.x + 30 * s, p.y - 16 * a, 4 * a, 'rgba(255,255,255,0.65)');
  circle(ctx, p.x + 38 * s, p.y - 26 * a, 3 * a, 'rgba(255,255,255,0.55)');
}

function paintUmbrella(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y - 8 * s, p.x, p.y + 52 * s, '#5b3a29', 4.5 * s);
  ctx.beginPath();
  ctx.arc(p.x, p.y + 52 * s, 9 * s, 0, Math.PI, false);
  ctx.strokeStyle = '#5b3a29';
  ctx.lineWidth = 4.5 * s;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i * Math.PI) / 6;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - 8 * s);
    ctx.arc(p.x, p.y - 8 * s, 58 * s, a1, a2);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? p.c : p.d;
    ctx.fill();
  }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i * Math.PI) / 6;
    circle(ctx, p.x + Math.cos(a) * 58 * s, p.y - 8 * s + Math.sin(a) * 58 * s, 4.4 * s, i % 2 ? p.c : p.d);
  }
  line(ctx, p.x, p.y - 66 * s, p.x, p.y - 78 * s, '#5b3a29', 4 * s);
  circle(ctx, p.x, p.y - 80 * s, 5 * s, p.d);
}

function paintRocket(ctx, p) {
  const s = p.s;
  const glow = ctx.createRadialGradient(p.x, p.y + 62 * s, 2, p.x, p.y + 62 * s, 40 * s);
  glow.addColorStop(0, 'rgba(255,160,60,0.85)');
  glow.addColorStop(1, 'rgba(255,160,60,0)');
  circle(ctx, p.x, p.y + 62 * s, 40 * s, glow);
  tri(ctx, p.x - 9 * s, p.y + 40 * s, p.x + 9 * s, p.y + 40 * s, p.x, p.y + 72 * s, '#ff8a3d');
  tri(ctx, p.x - 5 * s, p.y + 40 * s, p.x + 5 * s, p.y + 40 * s, p.x, p.y + 60 * s, '#ffd166');
  tri(ctx, p.x - 18 * s, p.y + 16 * s, p.x - 38 * s, p.y + 46 * s, p.x - 16 * s, p.y + 44 * s, p.d);
  tri(ctx, p.x + 18 * s, p.y + 16 * s, p.x + 38 * s, p.y + 46 * s, p.x + 16 * s, p.y + 44 * s, p.d);
  ctx.beginPath();
  ctx.moveTo(p.x - 20 * s, p.y + 44 * s);
  ctx.quadraticCurveTo(p.x - 24 * s, p.y - 30 * s, p.x, p.y - 66 * s);
  ctx.quadraticCurveTo(p.x + 24 * s, p.y - 30 * s, p.x + 20 * s, p.y + 44 * s);
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(p.x - 13 * s, p.y - 38 * s);
  ctx.quadraticCurveTo(p.x, p.y - 66 * s, p.x + 13 * s, p.y - 38 * s);
  ctx.closePath();
  ctx.fillStyle = p.d;
  ctx.fill();
  circle(ctx, p.x, p.y - 12 * s, 12 * s, '#3d348b');
  circle(ctx, p.x, p.y - 12 * s, 9 * s, '#bfe8ff');
  ellipse(ctx, p.x - 3 * s, p.y - 16 * s, 3.6 * s, 5 * s, 'rgba(255,255,255,0.85)');
  roundRect(ctx, p.x - 20 * s, p.y + 26 * s, 40 * s, 9 * s, 4 * s, p.d);
}

function paintTent(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 4 * s, 56 * s);
  tri(ctx, p.x - 58 * s, p.y, p.x + 58 * s, p.y, p.x, p.y - 78 * s, p.c);
  tri(ctx, p.x, p.y - 78 * s, p.x + 58 * s, p.y, p.x, p.y, 'rgba(0,0,0,0.14)');
  tri(ctx, p.x - 20 * s, p.y, p.x + 20 * s, p.y, p.x, p.y - 52 * s, '#3d2b52');
  tri(ctx, p.x - 20 * s, p.y, p.x, p.y - 52 * s, p.x, p.y, p.d);
  line(ctx, p.x, p.y - 78 * s, p.x, p.y - 96 * s, '#7a4a2b', 3.6 * s);
  tri(ctx, p.x, p.y - 96 * s, p.x + 24 * s, p.y - 89 * s, p.x, p.y - 82 * s, '#ffd166');
  for (const gx of [-44, 44]) {
    line(ctx, p.x + gx * s, p.y - 18 * s, p.x + (gx + Math.sign(gx) * 14) * s, p.y + 2 * s, 'rgba(60,45,90,0.6)', 2.2 * s);
  }
}

function paintSnowman(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 4 * s, 34 * s);
  circle(ctx, p.x, p.y - 24 * s, 28 * s, '#ffffff');
  circle(ctx, p.x, p.y - 66 * s, 20 * s, '#ffffff');
  ellipse(ctx, p.x - 9 * s, p.y - 74 * s, 8 * s, 11 * s, 'rgba(180,210,240,0.5)');
  circle(ctx, p.x - 7 * s, p.y - 70 * s, 2.6 * s, '#241a3d');
  circle(ctx, p.x + 7 * s, p.y - 70 * s, 2.6 * s, '#241a3d');
  tri(ctx, p.x, p.y - 66 * s, p.x + 24 * s, p.y - 61 * s, p.x, p.y - 58 * s, '#ff8a3d');
  ctx.beginPath();
  ctx.arc(p.x, p.y - 60 * s, 9 * s, 0.4, Math.PI - 0.9);
  ctx.strokeStyle = '#7a6a9a';
  ctx.lineWidth = 2.4 * s;
  ctx.stroke();
  roundRect(ctx, p.x - 17 * s, p.y - 54 * s, 34 * s, 9 * s, 4 * s, p.c);
  roundRect(ctx, p.x + 8 * s, p.y - 48 * s, 9 * s, 22 * s, 3 * s, p.c);
  circle(ctx, p.x, p.y - 34 * s, 3.2 * s, '#241a3d');
  circle(ctx, p.x, p.y - 22 * s, 3.2 * s, '#241a3d');
  line(ctx, p.x - 24 * s, p.y - 34 * s, p.x - 46 * s, p.y - 52 * s, '#7a4a2b', 4.4 * s);
  line(ctx, p.x + 24 * s, p.y - 34 * s, p.x + 44 * s, p.y - 20 * s, '#7a4a2b', 4.4 * s);
  roundRect(ctx, p.x - 15 * s, p.y - 96 * s, 30 * s, 6 * s, 3 * s, p.d);
  roundRect(ctx, p.x - 11 * s, p.y - 114 * s, 22 * s, 19 * s, 3 * s, p.d);
  roundRect(ctx, p.x - 11 * s, p.y - 100 * s, 22 * s, 6 * s, 2 * s, p.c);
}

function paintStall(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 4 * s, 54 * s);
  roundRect(ctx, p.x - 46 * s, p.y - 46 * s, 92 * s, 48 * s, 5 * s, '#a9714b');
  roundRect(ctx, p.x - 46 * s, p.y - 46 * s, 92 * s, 10 * s, 4 * s, '#8a5636');
  for (const gx of [-30, -10, 10, 30]) {
    circle(ctx, p.x + gx * s, p.y - 30 * s, 8 * s, p.d);
    circle(ctx, p.x + (gx + 7) * s, p.y - 22 * s, 7 * s, p.c);
  }
  roundRect(ctx, p.x - 50 * s, p.y - 92 * s, 6 * s, 50 * s, 3 * s, '#7a4a2b');
  roundRect(ctx, p.x + 44 * s, p.y - 92 * s, 6 * s, 50 * s, 3 * s, '#7a4a2b');
  for (let i = 0; i < 6; i++) {
    const x0 = p.x + (-56 + i * 18.7) * s;
    ctx.beginPath();
    ctx.moveTo(x0, p.y - 88 * s);
    ctx.lineTo(x0 + 18.7 * s, p.y - 88 * s);
    ctx.lineTo(x0 + 13 * s, p.y - 112 * s);
    ctx.lineTo(x0 + 5.7 * s, p.y - 112 * s);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? p.c : '#fff6e8';
    ctx.fill();
    circle(ctx, x0 + 9.3 * s, p.y - 87 * s, 5 * s, i % 2 === 0 ? p.c : '#fff6e8');
  }
}

function paintFerris(ctx, p) {
  const s = p.s;
  const cy = p.y - 108 * s;
  line(ctx, p.x, cy, p.x - 52 * s, p.y, '#4a3a7a', 7 * s);
  line(ctx, p.x, cy, p.x + 52 * s, p.y, '#4a3a7a', 7 * s);
  ctx.beginPath();
  ctx.arc(p.x, cy, 86 * s, 0, Math.PI * 2);
  ctx.strokeStyle = p.c;
  ctx.lineWidth = 6 * s;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(p.x, cy, 62 * s, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,246,232,0.55)';
  ctx.lineWidth = 3 * s;
  ctx.stroke();
  const cabCols = ['#ff5d73', '#ffd166', '#18b7a6', '#6c9bff', '#ff8fab', '#7fe07a', '#ffb340', '#b388ff'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    const gx = p.x + Math.cos(a) * 86 * s;
    const gy = cy + Math.sin(a) * 86 * s;
    line(ctx, p.x, cy, gx, gy, 'rgba(255,246,232,0.6)', 2.6 * s);
    roundRect(ctx, gx - 13 * s, gy - 2 * s, 26 * s, 20 * s, 7 * s, cabCols[i]);
    roundRect(ctx, gx - 9 * s, gy + 2 * s, 18 * s, 9 * s, 4 * s, 'rgba(255,255,255,0.75)');
    circle(ctx, p.x + Math.cos(a + 0.39) * 86 * s, cy + Math.sin(a + 0.39) * 86 * s, 4 * s, '#ffe9a8');
  }
  circle(ctx, p.x, cy, 13 * s, p.d);
  circle(ctx, p.x, cy, 7 * s, '#ffe9a8');
}

function paintCake(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 4 * s, 44 * s);
  ellipse(ctx, p.x, p.y - 2 * s, 46 * s, 9 * s, '#d9d3f2');
  roundRect(ctx, p.x - 38 * s, p.y - 34 * s, 76 * s, 32 * s, 8 * s, p.c);
  roundRect(ctx, p.x - 29 * s, p.y - 58 * s, 58 * s, 27 * s, 8 * s, p.d);
  roundRect(ctx, p.x - 38 * s, p.y - 38 * s, 76 * s, 11 * s, 5 * s, 'rgba(255,255,255,0.92)');
  for (const dx of [-30, -14, 2, 18, 32]) {
    ellipse(ctx, p.x + dx * s, p.y - 25 * s, 5 * s, 8 * s, 'rgba(255,255,255,0.92)');
  }
  for (const cx of [-18, 0, 18]) {
    roundRect(ctx, p.x + (cx - 3) * s, p.y - 82 * s, 6 * s, 24 * s, 2 * s, '#fff6e8');
    ellipse(ctx, p.x + cx * s, p.y - 89 * s, 4.6 * s, 7.5 * s, '#ffb340');
    ellipse(ctx, p.x + cx * s, p.y - 88 * s, 2.2 * s, 4 * s, '#ffe9a8');
  }
  for (const bx of [-24, -6, 12, 26]) circle(ctx, p.x + bx * s, p.y - 60 * s, 5.4 * s, '#ff5d73');
}

const PAINTERS = {
  sun: paintSun, moon: paintMoon, cloud: paintCloud, star: paintStar,
  bird: paintBird, tree: paintTree, pine: paintPine, house: paintHouse,
  lamp: paintLamp, cat: paintCat, kid: paintCharacter, balloon: paintBalloon,
  flower: paintFlower, boat: paintBoat, sign: paintSign, lantern: paintLantern,
  mushroom: paintMushroom, butterfly: paintButterfly, fish: paintFish,
  umbrella: paintUmbrella, rocket: paintRocket, tent: paintTent,
  snowman: paintSnowman, stall: paintStall, ferris: paintFerris, cake: paintCake,
};

export function paintSprite(ctx, sprite) {
  const fn = PAINTERS[sprite.t];
  if (fn) fn(ctx, sprite);
}

// ------------------------------------------------------------- backgrounds
function paintSky(ctx, scene) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, scene.sky[0]);
  g.addColorStop(0.62, scene.sky[1]);
  g.addColorStop(1, scene.sky[2] || scene.sky[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function paintDistant(ctx, scene) {
  const rng = makeRng(scene.seed * 31 + 7);
  const base = scene.groundY;
  if (scene.back === 'city') {
    let x = -10;
    while (x < W + 20) {
      const bw = 44 + rng() * 52;
      const bh = 90 + rng() * 130;
      roundRect(ctx, x, base - bh, bw, bh + 6, 4, scene.backCol);
      for (let wy = base - bh + 14; wy < base - 16; wy += 21) {
        for (let wx = x + 8; wx < x + bw - 10; wx += 17) {
          if (rng() > 0.45) roundRect(ctx, wx, wy, 8, 11, 2, rng() > 0.4 ? 'rgba(255,220,140,0.95)' : 'rgba(190,220,255,0.8)');
        }
      }
      x += bw + 7;
    }
  } else if (scene.back === 'mountains') {
    for (let layer = 0; layer < 2; layer++) {
      ctx.beginPath();
      ctx.moveTo(0, base + 4);
      let x = 0;
      const amp = layer === 0 ? 150 : 96;
      while (x < W) {
        const peakX = x + 55 + rng() * 70;
        ctx.lineTo(peakX, base - amp + rng() * 46);
        ctx.lineTo(peakX + 55 + rng() * 70, base - 18 - rng() * 30);
        x = peakX + 110 + rng() * 60;
      }
      ctx.lineTo(W, base + 4);
      ctx.closePath();
      ctx.fillStyle = layer === 0 ? scene.backCol : scene.backCol2;
      ctx.globalAlpha = layer === 0 ? 0.55 : 0.85;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  } else { // rolling hills
    for (let layer = 0; layer < 2; layer++) {
      ctx.beginPath();
      ctx.moveTo(0, base + 4);
      const lift = layer === 0 ? 96 : 52;
      for (let x = 0; x <= W; x += 28) {
        ctx.lineTo(x, base - lift + Math.sin(x * 0.011 + scene.seed + layer * 2.4) * 26);
      }
      ctx.lineTo(W, base + 4);
      ctx.closePath();
      ctx.fillStyle = layer === 0 ? scene.backCol : scene.backCol2;
      ctx.globalAlpha = layer === 0 ? 0.6 : 0.9;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
}

function paintGround(ctx, scene) {
  const y = scene.groundY;
  const g = ctx.createLinearGradient(0, y, 0, H);
  g.addColorStop(0, scene.ground[0]);
  g.addColorStop(1, scene.ground[1]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, y);
  for (let x = 0; x <= W; x += 28) ctx.lineTo(x, y + Math.sin(x * 0.014 + scene.seed * 2) * 5);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  const rng = makeRng(scene.seed * 97 + 13);
  if (scene.groundKind === 'water') {
    for (let i = 0; i < 46; i++) {
      const wx = rng() * W;
      const wy = y + 12 + rng() * (H - y - 22);
      const len = 14 + rng() * 34;
      ctx.beginPath();
      ctx.arc(wx, wy, len / 2, Math.PI * 1.08, Math.PI * 1.92);
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
  } else {
    for (let i = 0; i < 130; i++) {
      const gx = rng() * W;
      const gy = y + 8 + rng() * (H - y - 14);
      if (scene.groundKind === 'snow') {
        circle(ctx, gx, gy, 1.8 + rng() * 2.6, 'rgba(255,255,255,0.85)');
      } else if (scene.groundKind === 'sand') {
        circle(ctx, gx, gy, 1.6 + rng() * 2.2, 'rgba(190,140,70,0.5)');
      } else {
        line(ctx, gx, gy, gx - 3, gy - 8 - rng() * 6, 'rgba(20,90,50,0.55)', 2);
        line(ctx, gx, gy, gx + 3, gy - 7 - rng() * 6, 'rgba(20,90,50,0.45)', 2);
      }
    }
    if (scene.groundKind === 'path') {
      ctx.beginPath();
      ctx.moveTo(W * 0.42, y + 2);
      ctx.lineTo(W * 0.58, y + 2);
      ctx.lineTo(W * 0.78, H);
      ctx.lineTo(W * 0.2, H);
      ctx.closePath();
      ctx.fillStyle = 'rgba(240,214,170,0.85)';
      ctx.fill();
      for (let i = 0; i < 26; i++) {
        ellipse(ctx, W * (0.3 + rng() * 0.42), y + 14 + rng() * (H - y - 24), 7 + rng() * 9, 3.4, 'rgba(200,165,115,0.8)');
      }
    }
  }
}

function paintSkyFiller(ctx, scene) {
  const rng = makeRng(scene.seed * 57 + 3);
  if (scene.night) {
    for (let i = 0; i < 90; i++) {
      const sx = rng() * W;
      const sy = rng() * scene.groundY * 0.92;
      circle(ctx, sx, sy, 0.9 + rng() * 1.9, `rgba(255,250,220,${0.45 + rng() * 0.55})`);
    }
  }
  if (scene.rain) {
    ctx.strokeStyle = 'rgba(200,225,255,0.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 90; i++) {
      const rx = rng() * W;
      const ry = rng() * H * 0.9;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 5, ry + 15);
      ctx.stroke();
    }
  }
  if (scene.snowfall) {
    for (let i = 0; i < 110; i++) {
      circle(ctx, rng() * W, rng() * H, 1.6 + rng() * 3, 'rgba(255,255,255,0.92)');
    }
  }
  if (scene.fireflies) {
    for (let i = 0; i < 34; i++) {
      const fx = rng() * W;
      const fy = 60 + rng() * (H - 110);
      circle(ctx, fx, fy, 5.5, 'rgba(255,240,160,0.25)');
      circle(ctx, fx, fy, 2.1, 'rgba(255,244,180,0.95)');
    }
  }
}

// Paint one whole panel: background layers, then sprites back-to-front.
export function paintScene(ctx, scene, sprites) {
  ctx.clearRect(0, 0, W, H);
  paintSky(ctx, scene);
  paintSkyFiller(ctx, scene);
  paintDistant(ctx, scene);
  paintGround(ctx, scene);
  const ordered = [...sprites].sort((a, b) => (a.z || 0) - (b.z || 0) || a.y - b.y);
  for (const sprite of ordered) paintSprite(ctx, sprite);
  // soft vignette so the painting feels framed, identical on both panels
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(26,14,54,0.20)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
