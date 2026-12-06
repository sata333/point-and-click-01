// The two figures, drawn as bold silhouettes so they read at any size.
// Courier: wide straw sedge hat, fluttering scarf, small against the river.
// Ferryman Kurohane: impossibly tall black cloak, white crane-beak mask,
// standing in his moored reed-skiff behind the pier.

export function drawCourier(ctx, t, state) {
  const x = state.courierX;
  const y = SCENE_WALK_Y;
  const walking = state.courierWalking;
  const bob = walking ? Math.sin(t * 0.02) * 2 : Math.sin(t * 0.002) * 1;
  const lean = state.courierLean * 10;
  const dir = state.courierFacing;

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(dir, 1);

  // Shadow on the planks.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 34, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  const step = walking ? Math.sin(t * 0.02) * 8 : 0;
  // Legs: dark trousers, mid-stride.
  ctx.strokeStyle = '#23202a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, -52); ctx.lineTo(-10 + step, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4, -52); ctx.lineTo(10 - step, 0); ctx.stroke();
  // Coat: deep indigo, flared at the hem.
  ctx.fillStyle = '#2e3a5e';
  ctx.beginPath();
  ctx.moveTo(-16, -108);
  ctx.quadraticCurveTo(-20, -70, -18, -50);
  ctx.lineTo(18, -50);
  ctx.quadraticCurveTo(20, -70, 16, -108);
  ctx.closePath();
  ctx.fill();
  // Coat hem band and belt.
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(-17, -58, 34, 4);
  // Scarf: vermilion, fluttering behind.
  ctx.fillStyle = '#b3372a';
  ctx.beginPath();
  ctx.moveTo(-8, -104);
  ctx.quadraticCurveTo(-34 - lean, -112 + Math.sin(t * 0.004) * 4, -44 - lean, -96 + Math.sin(t * 0.003) * 6);
  ctx.quadraticCurveTo(-28, -92, -10, -96);
  ctx.closePath();
  ctx.fill();
  // Head under the hat: warm skin, small.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath(); ctx.arc(2, -116, 11, 0, Math.PI * 2); ctx.fill();
  // The wide sedge hat: pale straw cone, the courier's signature shape.
  ctx.fillStyle = '#d9c08a';
  ctx.beginPath();
  ctx.moveTo(-34, -122);
  ctx.quadraticCurveTo(0, -152, 34, -122);
  ctx.quadraticCurveTo(0, -112, -34, -122);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a98f56';
  ctx.beginPath();
  ctx.ellipse(0, -124, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // A small satchel at the hip, the courier's trade.
  ctx.fillStyle = '#6b4a26';
  ctx.fillRect(-24, -72, 14, 18);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(-24, -72, 14, 3);

  ctx.restore();
}

export const SCENE_WALK_Y = 548;

// The Ferryman's reed-skiff, moored behind the pier, and the Ferryman himself.
// mood: 'grand' | 'guarded' | 'wary' | 'reverent' | 'reluctant'
export function drawFerryman(ctx, t, state, mood) {
  const x = 805;
  const baseY = 500;
  const sway = Math.sin(t * 0.001) * 3;
  const guardTilt = mood === 'guarded' || mood === 'reluctant' ? -0.06 : 0;
  const bow = mood === 'reverent' ? 0.1 : 0;

  ctx.save();
  ctx.translate(x + sway, baseY);
  ctx.rotate(guardTilt + bow);

  // The skiff: a low reed boat, dark hull with a pale rim.
  ctx.fillStyle = '#1c1710';
  ctx.beginPath();
  ctx.moveTo(-78, -8);
  ctx.quadraticCurveTo(0, 26, 78, -8);
  ctx.quadraticCurveTo(60, -22, 0, -20);
  ctx.quadraticCurveTo(-60, -22, -78, -8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6f3f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-78, -8);
  ctx.quadraticCurveTo(0, 26, 78, -8);
  ctx.stroke();
  // Reeds bundled along the gunwale.
  ctx.strokeStyle = '#3d4a2a';
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 26, -16);
    ctx.lineTo(i * 26 + 6, -44 - Math.abs(i) * 4);
    ctx.stroke();
  }

  // The cloak: one tall black sweep, widest at the hem.
  ctx.fillStyle = '#0b0b10';
  ctx.beginPath();
  ctx.moveTo(-26, -196);
  ctx.quadraticCurveTo(-34, -120, -52, -14);
  ctx.lineTo(52, -14);
  ctx.quadraticCurveTo(34, -120, 26, -196);
  ctx.closePath();
  ctx.fill();
  // A pale moonlit rim on the cloak's left edge.
  ctx.strokeStyle = 'rgba(243, 231, 195, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-26, -196);
  ctx.quadraticCurveTo(-34, -120, -52, -14);
  ctx.stroke();
  // Wide sleeves holding the pole.
  ctx.fillStyle = '#0b0b10';
  ctx.beginPath();
  ctx.ellipse(-30, -128, 12, 30, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // The pole, with a small hanging lantern at its top.
  ctx.strokeStyle = '#4a3820';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(34, -140);
  ctx.lineTo(52, -236);
  ctx.stroke();
  const lampGlow = ctx.createRadialGradient(52, -244, 2, 52, -244, 26);
  lampGlow.addColorStop(0, 'rgba(240, 190, 110, 0.8)');
  lampGlow.addColorStop(1, 'rgba(240, 190, 110, 0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(22, -274, 60, 60);
  ctx.fillStyle = '#e8b45e';
  ctx.beginPath();
  ctx.moveTo(44, -252); ctx.lineTo(60, -252); ctx.lineTo(56, -236); ctx.lineTo(48, -236);
  ctx.closePath();
  ctx.fill();

  // The crane mask: stark white, long beak pointing right — big enough to
  // read as a bird at a glance, never as a blank face.
  ctx.fillStyle = '#f2ede0';
  ctx.beginPath();
  ctx.moveTo(-18, -230);
  ctx.quadraticCurveTo(0, -244, 20, -228);
  ctx.quadraticCurveTo(18, -206, 0, -204);
  ctx.quadraticCurveTo(-18, -206, -18, -230);
  ctx.closePath();
  ctx.fill();
  // Long beak, exaggerated and sharp.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(15, -228);
  ctx.lineTo(62, -218);
  ctx.lineTo(15, -210);
  ctx.closePath();
  ctx.fill();
  // Dark eye slit.
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.ellipse(2, -220, 6, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  // A vermilion crest feather behind the mask.
  ctx.strokeStyle = '#b3372a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -236);
  ctx.quadraticCurveTo(-26, -258, -18, -276);
  ctx.stroke();

  ctx.restore();
}
