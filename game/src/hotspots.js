// The interactive subjects of the scene: three hotspots and the Ferryman.
// Each one knows its hitbox, where the courier stands to use it, and what
// verb the hover pill shows — with or without an inventory item in hand.
import { SCENE } from './scene.js';

export const HOTSPOTS = [
  {
    id: 'mailPost',
    label: 'Mail Post',
    verb: 'Read',
    // Weathered shrine on the pier, left.
    hit: { x: 100, y: 250, w: 150, h: 280 },
    standX: 278,
  },
  {
    id: 'tollBowl',
    label: 'Toll-Bowl',
    verb: 'Inspect',
    // Hanging brass balance scale, centre.
    hit: { x: 455, y: 250, w: 190, h: 230 },
    standX: 548,
  },
  {
    id: 'ferryman',
    label: 'Ferryman',
    verb: 'Speak to',
    // The tall figure in the skiff, centre-right.
    hit: { x: 728, y: 190, w: 160, h: 310 },
    standX: 700,
  },
  {
    id: 'lantern',
    label: 'Paper Lantern',
    verb: 'Inspect',
    // Glowing origami boat on the water, right of the pier nose.
    hit: { x: 962, y: 410, w: 200, h: 150 },
    standX: 890,
  },
];

export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.hit.x && x <= h.hit.x + h.hit.w && y >= h.hit.y && y <= h.hit.y + h.hit.h) return h;
  }
  return null;
}

// The verb-noun pill for a hotspot, rewritten when an item is selected.
export function hotspotLabel(hotspot, selectedItem) {
  if (selectedItem === 'coin') {
    if (hotspot.id === 'tollBowl') return 'Offer Gilded Coin to Toll-Bowl';
    if (hotspot.id === 'ferryman') return 'Show Gilded Coin to Ferryman';
    if (hotspot.id === 'lantern') return 'Hold Gilded Coin to Lantern';
    return 'Use Gilded Coin here';
  }
  if (selectedItem === 'letter') {
    if (hotspot.id === 'tollBowl') return 'Offer Swallow Letter to Toll-Bowl';
    if (hotspot.id === 'ferryman') return 'Show Swallow Letter to Ferryman';
    if (hotspot.id === 'lantern') return 'Hold Swallow Letter to Lantern';
    return 'Use Swallow Letter here';
  }
  return `${hotspot.verb} ${hotspot.label}`;
}

// ---- Painting the three landmarks (the Ferryman is painted in characters.js) ----

export function paintMailPost(ctx, t, hovered) {
  const x = 175;
  const sway = Math.sin(t * 0.0012) * 2;
  ctx.save();
  ctx.translate(x, 0);
  // Two posts and a dark shrine roof.
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(-58, 330, 14, 200);
  ctx.fillRect(44, 330, 14, 200);
  ctx.fillStyle = '#241a10';
  ctx.beginPath();
  ctx.moveTo(-84, 336);
  ctx.lineTo(0, 268);
  ctx.lineTo(84, 336);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6f3f';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-84, 336); ctx.lineTo(0, 268); ctx.lineTo(84, 336); ctx.stroke();
  // Hanging paper vows, swaying gently, catching the moonlight.
  for (let i = 0; i < 4; i++) {
    const vx = -52 + i * 34;
    const vy = 348 + ((i * 13) % 22);
    ctx.save();
    ctx.translate(vx, vy);
    ctx.rotate(Math.sin(t * 0.0015 + i * 1.3) * 0.05 + sway * 0.01);
    ctx.fillStyle = i === 1 ? '#e8dcc0' : '#d9cba8';
    ctx.fillRect(-11, 0, 22, 34);
    ctx.strokeStyle = 'rgba(120, 40, 30, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(6, 10); ctx.moveTo(-6, 18); ctx.lineTo(2, 18); ctx.stroke();
    ctx.fillStyle = '#a33327';
    ctx.beginPath(); ctx.arc(0, 28, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // A small vermilion swallow crest pinned to the roof beam.
  ctx.fillStyle = '#b3372a';
  ctx.beginPath();
  ctx.moveTo(-8, 322); ctx.quadraticCurveTo(0, 306, 8, 322); ctx.quadraticCurveTo(0, 316, -8, 322);
  ctx.closePath();
  ctx.fill();
  if (hovered) paintHoverGlow(ctx, -75, 250, 150, 280);
  ctx.restore();
}

export function paintTollBowl(ctx, t, state, hovered) {
  const cx = 548;
  const tilt = state.scaleTilt * 0.35;
  const bob = Math.sin(t * 0.0011) * 2;
  ctx.save();
  ctx.translate(cx, 0);
  // The iron arch arm the scale hangs from.
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-78, 470);
  ctx.quadraticCurveTo(-78, 262, 0, 262);
  ctx.quadraticCurveTo(78, 262, 78, 470);
  ctx.stroke();
  // The beam, tilting with the scale's state.
  ctx.save();
  ctx.translate(0, 300 + bob);
  ctx.rotate(tilt);
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(72, 0); ctx.stroke();
  // Centre pin and finial.
  ctx.fillStyle = '#e8c25e';
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-5, -6); ctx.lineTo(0, -22); ctx.lineTo(5, -6); ctx.closePath(); ctx.fill();
  // Chains and pans.
  for (const side of [-1, 1]) {
    const px = side * 72;
    ctx.strokeStyle = '#a8843a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px - 18, 44); ctx.moveTo(px, 0); ctx.lineTo(px + 18, 44); ctx.stroke();
    ctx.fillStyle = '#d9b45e';
    ctx.beginPath();
    ctx.ellipse(px, 52, 30, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#a8843a';
    ctx.beginPath(); ctx.ellipse(px, 50, 30, 8, 0, Math.PI, 0); ctx.fill();
  }
  // What sits on the pans right now. The failed coin bounces back to the
  // tray, so it is only drawn while it is still in the air above the pan.
  if (state.coinBounce > 0) {
    ctx.fillStyle = '#7a6a45';
    ctx.beginPath();
    ctx.arc(-72, 42 - state.coinBounce * 64, 11, 0, Math.PI * 2);
    ctx.fill();
  }
  if (state.memory.solved) {
    // The lit letter, weightless on the right pan, glowing faintly.
    const glow = ctx.createRadialGradient(72, 40, 2, 72, 40, 40);
    glow.addColorStop(0, 'rgba(240, 200, 110, 0.5)');
    glow.addColorStop(1, 'rgba(240, 200, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(28, -4, 88, 88);
    ctx.fillStyle = '#f0e2c0';
    ctx.save();
    ctx.translate(72, 40);
    ctx.rotate(-0.15);
    ctx.fillRect(-16, -11, 32, 22);
    ctx.fillStyle = '#a33327';
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, -6); ctx.lineTo(10, 6); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  if (hovered) paintHoverGlow(ctx, 455 - cx, 250, 190, 230);
  ctx.restore();
}

export function paintLantern(ctx, t, state, hovered) {
  const cx = 1060;
  const cy = 490;
  const bob = Math.sin(t * 0.0013) * 4;
  const flare = state.lanternFlare;
  ctx.save();
  ctx.translate(cx, cy + bob);
  // Warm halo on the black water.
  const haloR = 90 + flare * 60;
  const halo = ctx.createRadialGradient(0, 0, 6, 0, 0, haloR);
  halo.addColorStop(0, `rgba(240, 180, 90, ${0.55 + flare * 0.3})`);
  halo.addColorStop(1, 'rgba(240, 180, 90, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(-haloR, -haloR, haloR * 2, haloR * 2);
  // Reflection pool under the boat.
  ctx.fillStyle = `rgba(230, 170, 80, ${0.25 + flare * 0.2})`;
  ctx.beginPath();
  ctx.ellipse(0, 34, 66, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // The origami paper boat: warm amber hull, folded prow.
  ctx.fillStyle = '#e8a54e';
  ctx.beginPath();
  ctx.moveTo(-58, -6);
  ctx.lineTo(58, -6);
  ctx.lineTo(34, 22);
  ctx.lineTo(-34, 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2c078';
  ctx.beginPath();
  ctx.moveTo(-58, -6);
  ctx.lineTo(0, -34);
  ctx.lineTo(58, -6);
  ctx.closePath();
  ctx.fill();
  // Fold lines.
  ctx.strokeStyle = 'rgba(120, 70, 20, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-58, -6); ctx.lineTo(58, -6); ctx.stroke();
  // The flame inside: a small bright teardrop.
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.ellipse(0, -14, 7, 12 + Math.sin(t * 0.01) * 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3c8';
  ctx.beginPath();
  ctx.ellipse(0, -10, 3.5, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  if (hovered) paintHoverGlow(ctx, 962 - cx, 410 - (cy + bob), 200, 150);
  ctx.restore();
}

// A soft warm rim around whatever the mouse is over — a glow, never a box.
export function paintHoverGlow(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = 'rgba(232, 194, 94, 0.9)';
  ctx.shadowBlur = 18;
  ctx.strokeStyle = 'rgba(232, 194, 94, 0.9)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x + 6, y + 6, w - 12, h - 12, 14);
  ctx.stroke();
  ctx.restore();
}

// The floating verb pill above the hovered hotspot.
export function paintHoverLabel(ctx, hotspot, label, mouseX, mouseY) {
  ctx.save();
  ctx.font = 'bold 19px Georgia, serif';
  const pad = 12;
  const w = ctx.measureText(label).width + pad * 2;
  let x = mouseX + 16;
  let y = mouseY - 44;
  if (x + w > SCENE.width - 8) x = SCENE.width - 8 - w;
  if (y < 96) y = mouseY + 24;
  ctx.fillStyle = 'rgba(16, 14, 20, 0.88)';
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 30, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f3e7c3';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + pad, y + 16);
  ctx.restore();
}
