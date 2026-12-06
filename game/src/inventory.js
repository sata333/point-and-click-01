// The inventory strip: two objects, drawn large in the bottom tray with
// a clear caption under each, a gold frame when selected, and a visible
// change of state when the letter is lit or the coin is exposed as lead.
import { SCENE } from './scene.js';

export const INVENTORY = [
  {
    id: 'coin',
    name: 'Gilded Coin',
    tarnishedName: 'False Coin',
    key: '1',
    // Card rect in canvas coordinates.
    rect: { x: 470, y: 612, w: 118, h: 92 },
  },
  {
    id: 'letter',
    name: 'Swallow Letter',
    litName: 'Kurohane’s Vow',
    key: '2',
    rect: { x: 612, y: 612, w: 118, h: 92 },
  },
];

export function itemById(id) {
  return INVENTORY.find((item) => item.id === id) || null;
}

export function itemAt(x, y) {
  return INVENTORY.find((item) => {
    const r = item.rect;
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  }) || null;
}

export function itemName(item, state) {
  if (item.id === 'coin' && state.memory.coinTried) return item.tarnishedName;
  if (item.id === 'letter' && state.memory.letterRevealed) return item.litName;
  return item.name;
}

function drawCoinIcon(ctx, cx, cy, state) {
  const tarnished = state.memory.coinTried;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = tarnished ? '#6a5f42' : '#e8c25e';
  ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = tarnished ? '#4a4028' : '#a8843a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
  if (!tarnished) {
    // A bright gold sheen, hiding the lead inside.
    ctx.fillStyle = 'rgba(255, 244, 200, 0.7)';
    ctx.beginPath(); ctx.ellipse(-8, -9, 10, 5, -0.6, 0, Math.PI * 2); ctx.fill();
  } else {
    // A dull grey patch where the gold paint wore off.
    ctx.fillStyle = '#8a8a86';
    ctx.beginPath(); ctx.arc(8, 6, 9, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawLetterIcon(ctx, cx, cy, state) {
  const lit = state.memory.letterRevealed;
  ctx.save();
  ctx.translate(cx, cy);
  if (lit) {
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 44);
    glow.addColorStop(0, 'rgba(240, 200, 110, 0.55)');
    glow.addColorStop(1, 'rgba(240, 200, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-44, -44, 88, 88);
  }
  // Folded paper: cream rectangle with a swallow seal.
  ctx.fillStyle = lit ? '#f6e8c0' : '#e8dcc0';
  ctx.fillRect(-24, -18, 48, 36);
  ctx.strokeStyle = '#b09a6a';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-24, -18, 48, 36);
  // The fold line.
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke();
  if (lit) {
    // Faded crimson calligraphy, now readable.
    ctx.strokeStyle = 'rgba(163, 51, 39, 0.85)';
    ctx.beginPath(); ctx.moveTo(-16, -10); ctx.lineTo(14, -10); ctx.moveTo(-16, -4); ctx.lineTo(8, -4); ctx.stroke();
  }
  // Vermilion swallow seal.
  ctx.fillStyle = '#b3372a';
  ctx.beginPath();
  ctx.moveTo(-4, 8); ctx.quadraticCurveTo(6, 2, 12, 8); ctx.quadraticCurveTo(4, 10, -4, 8);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12, 10); ctx.quadraticCurveTo(-2, 6, 4, 12); ctx.quadraticCurveTo(-4, 14, -12, 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function paintInventoryStrip(ctx, state) {
  // The lacquer tray.
  ctx.fillStyle = '#17121a';
  ctx.fillRect(0, SCENE.waterBottom, SCENE.width, SCENE.height - SCENE.waterBottom);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(0, SCENE.waterBottom, SCENE.width, 2);

  // Title on the left.
  ctx.fillStyle = '#8a7a5a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('COURIER’S SATCHEL', 28, 640);
  ctx.fillStyle = '#5a4a3a';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click an item, then click the scene.', 28, 668);
  ctx.fillText('Keys 1 / 2 select · Esc clears · Tab looks around', 28, 692);

  for (const item of INVENTORY) {
    const r = item.rect;
    const selected = state.selectedItem === item.id;
    // Card.
    ctx.fillStyle = selected ? '#2a2118' : '#241d22';
    ctx.strokeStyle = selected ? '#e8c25e' : '#6a5a42';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.stroke();
    // Icon.
    if (item.id === 'coin') drawCoinIcon(ctx, r.x + r.w / 2, r.y + 34, state);
    else drawLetterIcon(ctx, r.x + r.w / 2, r.y + 34, state);
    // Caption, shrinking to fit so no name ever breaks out of its card.
    const caption = itemName(item, state);
    ctx.fillStyle = selected ? '#f3e7c3' : '#cbbf9a';
    ctx.font = `bold ${caption.length > 14 ? 13 : 15}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.fillText(caption, r.x + r.w / 2, r.y + 78);
    // Key hint.
    ctx.fillStyle = '#8a7a5a';
    ctx.font = '12px Georgia, serif';
    ctx.fillText(`[${item.key}]`, r.x + r.w - 16, r.y + 16);
  }

  // Status line on the right: what the player should do next.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#cbbf9a';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText(nextHint(state), 780, 640);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('The Ferryman waits at the pier. The scale judges, not he.', 780, 668);
}

function nextHint(state) {
  const m = state.memory;
  if (m.solved) return m.ending === 'honest' ? 'The far shore is yours.' : 'The law grants passage — board quickly.';
  if (m.letterRevealed) return 'The letter is lit. Weigh it on the Toll-Bowl.';
  if (m.blankLetterOffered) return 'The ink is too faded. Find warm light to read it.';
  if (m.mailPostRead) return 'The law is read. Now look at what you carry.';
  return 'The scale waits. The Mail Post knows the law.';
}
