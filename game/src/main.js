// Toll of the Paper-Ferry — game loop, input routing and rendering.
// One canvas, one scene, no network: every pixel is painted by this code.
import { createGameState, resetGameState } from './state.js';
import { paintScene, SCENE } from './scene.js';
import { drawCourier, drawFerryman } from './characters.js';
import {
  HOTSPOTS,
  hotspotAt,
  hotspotLabel,
  paintHoverLabel,
  paintLantern,
  paintMailPost,
  paintTollBowl,
} from './hotspots.js';
import { itemAt, paintInventoryStrip } from './inventory.js';
import { advanceDialogue, ENDING_BANNERS, ENDING_REPLAY, showLines } from './dialogue.js';
import { ferrymanMood } from './memory.js';
import { actOnHotspot, startBoarding, talkToFerryman, tickPuzzle } from './puzzles.js';
import { footstep, unlockAudio } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createGameState();

const mouse = { x: -1, y: -1, inside: false };
let hoveredHotspot = null;
let lastTime = performance.now();
let stepAccumulator = 0;

// ---- Staged states for the maker's screenshots ---------------------------
// ?shot=1 opening tableau · ?shot=2 the failed coin, then the law
// ?shot=3 the reveal · ?shot=4 the balanced finale. Each one is the game's
// own code rendering a real state; nothing is drawn outside the game to
// fake a screenshot.
function applyShotPreset() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (!shot) return;
  state.started = true;
  state.frozen = true;
  state.memory.metFerryman = true;
  state.memory.mailPostPage = 2;
  if (shot === '1') {
    state.courierX = 430;
    state.dialogue = { speaker: 'Kurohane', text: 'The tide turns, courier. Pay the scale, or wait until the reeds rot.' };
  } else if (shot === '2') {
    // The player tried the coin first, failed, and came to read the law:
    // the tilted scale, the dulled coin in the tray, and the Mail Post's
    // line all in one honest frame.
    state.memory.mailPostRead = true;
    state.courierX = 278;
    state.memory.coinTried = true;
    state.scaleTilt = -1;
    state.coinBounce = 0.6;
    state.dialogue = { speaker: 'Mail Post', text: 'River Law: coin sinks. Unfinished promises balance the scale.' };
  } else if (shot === '3') {
    state.memory.mailPostRead = true;
    state.courierX = 890;
    state.courierLean = 1;
    state.memory.letterRevealed = true;
    state.lanternFlare = 1;
    state.selectedItem = 'letter';
    state.dialogue = { speaker: 'Courier', text: "Warmth wakes faded ink: 'For Kurohane, when the snow melts.'" };
  } else if (shot === '4') {
    state.memory.mailPostRead = true;
    state.courierX = 760;
    state.memory.letterRevealed = true;
    state.memory.solved = true;
    state.memory.ending = 'honest';
    state.scaleGlow = 1;
    state.boarding = true;
    state.boardProgress = 0.45;
    state.dialogue = { speaker: 'Kurohane', text: 'The scale is true. Step aboard, honest courier — the far shore is yours.' };
  }
}

// ---- Input ----------------------------------------------------------------

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE.width,
    y: ((event.clientY - rect.top) / rect.height) * SCENE.height,
  };
}

function walkTo(x) {
  state.courierTargetX = Math.max(SCENE.walkMinX, Math.min(SCENE.walkMaxX, x));
  state.courierWalking = true;
}

function arriveAndAct() {
  const target = state.pendingAction;
  state.pendingAction = null;
  if (target) actOnHotspot(state, target);
}

canvas.addEventListener('mousemove', (event) => {
  const p = canvasPoint(event);
  mouse.x = p.x;
  mouse.y = p.y;
  mouse.inside = true;
  hoveredHotspot = hotspotAt(p.x, p.y);
  canvas.style.cursor = hoveredHotspot ? 'pointer' : 'default';
});

canvas.addEventListener('mouseleave', () => {
  mouse.inside = false;
  hoveredHotspot = null;
});

canvas.addEventListener('click', (event) => {
  unlockAudio();
  const p = canvasPoint(event);
  // A click while dialogue is showing advances it first.
  if (state.dialogue) {
    if (!advanceDialogue(state)) {
      // Queue empty and the ending is waiting: board the skiff.
      if (state.memory.solved && !state.boarding) startBoarding(state);
    }
    return;
  }
  // Inventory first: clicking a card selects it.
  const item = itemAt(p.x, p.y);
  if (item) {
    state.selectedItem = state.selectedItem === item.id ? null : item.id;
    return;
  }
  // Hotspot: walk there, then act. Close enough and the act is instant.
  const hotspot = hotspotAt(p.x, p.y);
  if (hotspot) {
    if (Math.abs(state.courierX - hotspot.standX) < 115) {
      actOnHotspot(state, hotspot);
    } else {
      state.pendingAction = hotspot;
      walkTo(hotspot.standX);
    }
    return;
  }
  // Empty pier: just walk.
  if (p.y > SCENE.pierTop && p.y < SCENE.pierBottom + 30) {
    state.pendingAction = null;
    walkTo(p.x);
  }
});

canvas.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  state.selectedItem = null;
});

window.addEventListener('keydown', (event) => {
  unlockAudio();
  if (event.key === '1') state.selectedItem = state.selectedItem === 'coin' ? null : 'coin';
  else if (event.key === '2') state.selectedItem = state.selectedItem === 'letter' ? null : 'letter';
  else if (event.key === 'Escape') state.selectedItem = null;
  else if (event.key === 'ArrowLeft' || event.key === 'a') walkTo(state.courierX - 90);
  else if (event.key === 'ArrowRight' || event.key === 'd') walkTo(state.courierX + 90);
  else if (event.key === 'Tab') {
    event.preventDefault();
    cycleHotspot();
  } else if ((event.key === 'Enter' || event.key === ' ') && state.dialogue) {
    advanceDialogue(state);
  } else if (event.key === 'r' || event.key === 'R') {
    if (state.memory.solved) resetGameState(state);
  }
});

let tabIndex = -1;
function cycleHotspot() {
  tabIndex = (tabIndex + 1) % HOTSPOTS.length;
  const hotspot = HOTSPOTS[tabIndex];
  mouse.x = hotspot.hit.x + hotspot.hit.w / 2;
  mouse.y = hotspot.hit.y + hotspot.hit.h / 2;
  mouse.inside = true;
  hoveredHotspot = hotspot;
  if (Math.abs(state.courierX - hotspot.standX) < 115) actOnHotspot(state, hotspot);
  else {
    state.pendingAction = hotspot;
    walkTo(hotspot.standX);
  }
}

// ---- Update ----------------------------------------------------------------

function update(dt) {
  state.time += dt * 1000;
  // Walking: brisk, interruptible, with a footstep tick.
  if (state.courierWalking) {
    const dx = state.courierTargetX - state.courierX;
    const speed = 400;
    const step = speed * dt;
    state.courierFacing = dx >= 0 ? 1 : -1;
    if (Math.abs(dx) <= step) {
      state.courierX = state.courierTargetX;
      state.courierWalking = false;
      arriveAndAct();
    } else {
      state.courierX += Math.sign(dx) * step;
      stepAccumulator += step;
      if (stepAccumulator > 46) {
        stepAccumulator = 0;
        footstep();
      }
    }
  }
  tickPuzzle(state, dt);
}

// ---- Render ----------------------------------------------------------------

function paintDialogueBar() {
  if (!state.dialogue) return;
  const { speaker, text } = state.dialogue;
  ctx.save();
  ctx.fillStyle = 'rgba(14, 12, 18, 0.88)';
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(120, 16, 1040, 68, 10);
  ctx.fill();
  ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#e8c25e';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(`${speaker}:`, 146, 50);
  ctx.fillStyle = '#f3e7c3';
  ctx.font = '24px Georgia, serif';
  const nameW = ctx.measureText(`${speaker}:`).width;
  ctx.fillText(text, 146 + nameW + 14, 51);
  // "click to continue" hint.
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click ▸', 1136, 50);
  ctx.restore();
}

function paintEndingBanner() {
  if (!state.memory.solved) return;
  const banner = ENDING_BANNERS[state.memory.ending];
  ctx.save();
  ctx.font = 'bold 26px Georgia, serif';
  const w = ctx.measureText(banner).width + 56;
  ctx.fillStyle = 'rgba(14, 12, 18, 0.85)';
  ctx.strokeStyle = '#e8c25e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect((SCENE.width - w) / 2, 104, w, 64, 10);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f3e7c3';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(banner, SCENE.width / 2, 128);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '15px Georgia, serif';
  ctx.fillText(ENDING_REPLAY, SCENE.width / 2, 152);
  ctx.restore();
}

function render() {
  const t = state.time;
  paintScene(ctx, t, state);
  // Landmarks behind the walker, then the Ferryman, then the walker.
  paintMailPost(ctx, t, hoveredHotspot && hoveredHotspot.id === 'mailPost');
  paintTollBowl(ctx, t, state, hoveredHotspot && hoveredHotspot.id === 'tollBowl');
  drawFerryman(ctx, t, state, ferrymanMood(state.memory));
  paintLantern(ctx, t, state, hoveredHotspot && hoveredHotspot.id === 'lantern');
  drawCourier(ctx, t, state);
  paintInventoryStrip(ctx, state);
  paintDialogueBar();
  paintEndingBanner();
  // Hover pill last, on top of everything.
  if (mouse.inside && hoveredHotspot && !state.dialogue) {
    paintHoverLabel(ctx, hoveredHotspot, hotspotLabel(hoveredHotspot, state.selectedItem), mouse.x, mouse.y);
  }
}

// ---- Boot ------------------------------------------------------------------

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}

function boot() {
  applyShotPreset();
  // A small debug handle for the maker's own play-tests; it changes nothing.
  window.__paperFerry = { state };
  if (!state.started) {
    state.started = true;
    // The greeting arrives on its own: the scene opens already talking.
    setTimeout(() => {
      if (!state.memory.metFerryman) talkToFerryman(state);
    }, 600);
  }
  requestAnimationFrame(frame);
}

boot();
