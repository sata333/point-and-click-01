// The painted scene: twilight sky, harvest moon, dark river, timber pier,
// reed curtains at both edges. Everything is drawn in code, no images.
// The palette is ink-wash: deep indigo sky, cream moon, vermilion accents,
// warm brass, dark teal water — light shapes against dark water so every
// silhouette separates even when the picture is shrunk small.

export const SCENE = {
  width: 1280,
  height: 720,
  skyBottom: 300,
  waterBottom: 595,
  pierTop: 495,
  pierBottom: 580,
  pierEndX: 940,
  walkY: 548,
  walkMinX: 120,
  walkMaxX: 895,
};

const MOON = { x: 1045, y: 132, r: 62 };

function paintSky(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, SCENE.skyBottom);
  sky.addColorStop(0, '#1b2340');
  sky.addColorStop(0.55, '#2c3355');
  sky.addColorStop(1, '#5a5470');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCENE.width, SCENE.skyBottom + 2);

  // Stars, faint and few, high in the sky.
  ctx.fillStyle = 'rgba(240, 235, 220, 0.75)';
  const stars = [
    [90, 60], [210, 34], [330, 78], [470, 40], [620, 66], [760, 30],
    [880, 58], [1150, 44], [1210, 96], [60, 140], [540, 110], [980, 200],
  ];
  for (const [x, y] of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * 0.001 + x);
    ctx.globalAlpha = 0.35 + 0.4 * tw;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;

  // The harvest moon: a big cream disc with a soft halo, upper right.
  const halo = ctx.createRadialGradient(MOON.x, MOON.y, MOON.r * 0.4, MOON.x, MOON.y, MOON.r * 2.6);
  halo.addColorStop(0, 'rgba(245, 232, 196, 0.35)');
  halo.addColorStop(1, 'rgba(245, 232, 196, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(MOON.x - MOON.r * 3, MOON.y - MOON.r * 3, MOON.r * 6, MOON.r * 6);
  ctx.fillStyle = '#f3e7c3';
  ctx.beginPath();
  ctx.arc(MOON.x, MOON.y, MOON.r, 0, Math.PI * 2);
  ctx.fill();
  // Ink-wash craters, faint.
  ctx.fillStyle = 'rgba(190, 170, 130, 0.5)';
  ctx.beginPath(); ctx.arc(MOON.x - 18, MOON.y - 10, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(MOON.x + 14, MOON.y + 16, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(MOON.x + 22, MOON.y - 22, 5, 0, Math.PI * 2); ctx.fill();

  // Distant hills along the horizon, one dark wash.
  ctx.fillStyle = '#232a44';
  ctx.beginPath();
  ctx.moveTo(0, SCENE.skyBottom);
  ctx.quadraticCurveTo(320, 258, 640, 292);
  ctx.quadraticCurveTo(960, 262, 1280, 296);
  ctx.lineTo(1280, SCENE.skyBottom);
  ctx.closePath();
  ctx.fill();
}

function paintRiver(ctx, t) {
  const water = ctx.createLinearGradient(0, SCENE.skyBottom, 0, SCENE.waterBottom);
  water.addColorStop(0, '#1d3038');
  water.addColorStop(0.5, '#14242c');
  water.addColorStop(1, '#0d181e');
  ctx.fillStyle = water;
  ctx.fillRect(0, SCENE.skyBottom, SCENE.width, SCENE.waterBottom - SCENE.skyBottom);

  // Moonlight path on the water: a shimmering vertical band under the moon.
  ctx.save();
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 9; i++) {
    const y = 318 + i * 30;
    const wob = Math.sin(t * 0.0016 + i * 1.7) * 14;
    const w = 90 - i * 5 + Math.sin(t * 0.001 + i) * 12;
    ctx.fillStyle = i % 2 ? 'rgba(243, 231, 195, 0.16)' : 'rgba(243, 231, 195, 0.09)';
    ctx.fillRect(MOON.x - w / 2 + wob, y, w, 5);
  }
  ctx.restore();

  // Slow ripples drifting across the water.
  ctx.strokeStyle = 'rgba(180, 210, 210, 0.14)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const y = 330 + i * 42;
    ctx.beginPath();
    for (let x = 0; x <= SCENE.width; x += 32) {
      const yy = y + Math.sin(x * 0.02 + t * 0.0012 + i * 2.1) * 3;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

function paintPier(ctx, t) {
  // Pier deck: warm timber planks running left to right.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(0, SCENE.pierTop, SCENE.pierEndX, SCENE.pierBottom - SCENE.pierTop);
  ctx.fillStyle = '#5d4128';
  for (let x = 0; x < SCENE.pierEndX; x += 94) {
    ctx.fillRect(x, SCENE.pierTop, 88, SCENE.pierBottom - SCENE.pierTop);
  }
  // Plank gaps and grain.
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.55)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= SCENE.pierEndX; x += 94) {
    ctx.beginPath(); ctx.moveTo(x, SCENE.pierTop); ctx.lineTo(x, SCENE.pierBottom); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.25)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    const y = SCENE.pierTop + 12 + i * 6;
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.bezierCurveTo(300, y + 3, 620, y - 3, 920, y + 2);
    ctx.stroke();
  }
  // Pier edge highlight where the moonlight catches it.
  ctx.fillStyle = 'rgba(243, 231, 195, 0.28)';
  ctx.fillRect(0, SCENE.pierTop, SCENE.pierEndX, 3);
  // Support posts under the pier, disappearing into the dark water.
  ctx.fillStyle = '#2e1f12';
  for (const x of [120, 360, 600, 840]) {
    ctx.fillRect(x, SCENE.pierBottom, 26, 22);
  }
  // The pier's rounded nose at the right end.
  ctx.fillStyle = '#5d4128';
  ctx.beginPath();
  ctx.ellipse(SCENE.pierEndX, (SCENE.pierTop + SCENE.pierBottom) / 2, 14, (SCENE.pierBottom - SCENE.pierTop) / 2, 0, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
}

function paintReeds(ctx, t) {
  // Tall reed curtains at both edges: near-black silhouettes with red tips.
  function curtain(x0, lean) {
    for (let i = 0; i < 14; i++) {
      const x = x0 + i * 7 + Math.sin(t * 0.0006 + i) * 2;
      const h = 210 + ((i * 37) % 90);
      const sway = Math.sin(t * 0.0009 + i * 0.8) * 4;
      ctx.strokeStyle = i % 3 === 0 ? '#0a1210' : '#101c16';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, SCENE.waterBottom);
      ctx.quadraticCurveTo(x + sway + lean, SCENE.waterBottom - h * 0.6, x + sway * 2 + lean * 2, SCENE.waterBottom - h);
      ctx.stroke();
      // A red autumn seed-head on every third reed.
      if (i % 3 === 0) {
        ctx.fillStyle = '#a33327';
        ctx.beginPath();
        ctx.ellipse(x + sway * 2 + lean * 2, SCENE.waterBottom - h, 4, 12, lean * 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  curtain(-6, 10);
  curtain(1200, -10);
}

function paintLeaves(ctx, t, state) {
  // Drifting red autumn leaves, a few at a time, slow and lazy.
  for (let i = 0; i < 7; i++) {
    const speed = 12 + (i % 3) * 6;
    const x = ((i * 211 + t * 0.001 * speed * 60) % 1400) - 60;
    const y = 90 + ((i * 97) % 380) + Math.sin(t * 0.001 + i * 2) * 14;
    const rot = t * 0.0008 + i;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = i % 2 ? 'rgba(163, 51, 39, 0.85)' : 'rgba(196, 90, 50, 0.8)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Golden embers rising when the scale is balanced.
  if (state.scaleGlow > 0.05) {
    for (const e of state.embers) {
      ctx.fillStyle = `rgba(240, 200, 110, ${Math.max(0, 1 - e.life)})`;
      ctx.beginPath();
      ctx.arc(e.x, e.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function paintScene(ctx, t, state) {
  paintSky(ctx, t);
  paintRiver(ctx, t);
  // A band of pale moonlit mist behind the pier and the skiff: it lifts the
  // dark silhouettes — the iron arch, the Ferryman's cloak, the courier —
  // off the dark water so they separate even when the picture is small.
  const mist = ctx.createLinearGradient(0, 250, 0, 520);
  mist.addColorStop(0, 'rgba(210, 205, 190, 0)');
  mist.addColorStop(0.45, 'rgba(210, 205, 190, 0.13)');
  mist.addColorStop(0.75, 'rgba(210, 205, 190, 0.10)');
  mist.addColorStop(1, 'rgba(210, 205, 190, 0)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 250, SCENE.width, 270);
  paintPier(ctx, t);
  paintReeds(ctx, t);
  paintLeaves(ctx, t, state);
}
