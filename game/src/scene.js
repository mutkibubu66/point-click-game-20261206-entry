// Paints the cottage scene: dusk sky, the sea and the approaching ship Gull,
// the rocks, the round window, the stone walls, the table and the shelf. All
// hand-drawn with canvas 2D — no images, no files, no network.
export const VIEW = { width: 1280, height: 720 };

const DUSK_TOP = '#2b1d4e';
const DUSK_MID = '#7a3b5e';
const DUSK_LOW = '#e07840';

function sky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 430);
  g.addColorStop(0, DUSK_TOP);
  g.addColorStop(0.55, DUSK_MID);
  g.addColorStop(1, DUSK_LOW);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, 430);
  // Low sun, sinking — inside the round window.
  const sunX = 770, sunY = 295;
  const sg = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 130);
  sg.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
  sg.addColorStop(0.35, 'rgba(255, 170, 90, 0.55)');
  sg.addColorStop(1, 'rgba(255, 140, 60, 0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sunX - 140, sunY - 140, 280, 280);
  ctx.fillStyle = '#ffd782';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
  ctx.fill();
  // A few early stars.
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  const stars = [[80, 60], [300, 40], [520, 80], [700, 45], [1150, 70], [200, 130]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Slow clouds.
  ctx.fillStyle = 'rgba(60, 30, 70, 0.55)';
  for (let i = 0; i < 3; i += 1) {
    const cx = ((i * 430 + t * 6) % 1500) - 120;
    const cy = 70 + i * 46;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 150, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 90, cy + 8, 110, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function sea(ctx, t, shipProgress) {
  const g = ctx.createLinearGradient(0, 330, 0, 470);
  g.addColorStop(0, '#c96a4a');
  g.addColorStop(0.5, '#5a3a6e');
  g.addColorStop(1, '#241a44');
  ctx.fillStyle = g;
  ctx.fillRect(0, 330, VIEW.width, 140);
  // Sun glitter on the water.
  ctx.fillStyle = 'rgba(255, 200, 110, 0.35)';
  for (let i = 0; i < 14; i += 1) {
    const y = 340 + i * 9;
    const w = 60 + ((i * 37) % 90);
    ctx.fillRect(770 - w / 2 + Math.sin(t * 0.7 + i) * 8, y, w, 3);
  }
  // Rolling wave lines.
  ctx.strokeStyle = 'rgba(255, 220, 180, 0.25)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    ctx.beginPath();
    for (let x = 0; x <= VIEW.width; x += 16) {
      const y = 352 + row * 28 + Math.sin(x * 0.02 + t * 1.4 + row * 1.7) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  drawShip(ctx, shipProgress);
  // The black rocks, with foam.
  ctx.fillStyle = '#191224';
  ctx.beginPath();
  ctx.moveTo(60, 470);
  ctx.lineTo(150, 400);
  ctx.lineTo(230, 470);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1120, 470);
  ctx.lineTo(1190, 410);
  ctx.lineTo(1260, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 6; i += 1) {
    const fx = 120 + i * 22 + Math.sin(t * 2 + i) * 4;
    ctx.beginPath();
    ctx.ellipse(fx, 466, 12, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The ship Gull sails from the horizon toward the rocks as the night goes on.
function drawShip(ctx, progress) {
  const x = 480 + progress * 300;
  const y = 355 + progress * 45;
  const s = 1 - progress * 0.25;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Hull.
  ctx.fillStyle = '#1c1426';
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.lineTo(58, 0);
  ctx.lineTo(44, 16);
  ctx.lineTo(-44, 16);
  ctx.closePath();
  ctx.fill();
  // Mast and sails.
  ctx.fillStyle = '#241a33';
  ctx.fillRect(-2, -72, 4, 72);
  ctx.fillStyle = '#f3e2c2';
  ctx.beginPath();
  ctx.moveTo(4, -70);
  ctx.lineTo(4, -18);
  ctx.lineTo(48, -18);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-4, -66);
  ctx.lineTo(-4, -22);
  ctx.lineTo(-40, -22);
  ctx.closePath();
  ctx.fill();
  // Her little lanterns.
  ctx.fillStyle = '#ffd782';
  ctx.beginPath();
  ctx.arc(30, -6, 3, 0, Math.PI * 2);
  ctx.arc(-34, -6, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function cottage(ctx, t, state) {
  // Stone walls around the window view.
  ctx.fillStyle = '#4a3a52';
  ctx.fillRect(0, 0, 250, 470);
  ctx.fillRect(1030, 0, 250, 470);
  ctx.fillStyle = '#3c2f44';
  ctx.fillRect(0, 0, 250, 40);
  ctx.fillRect(1030, 0, 250, 40);
  // Stone seams.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 90; y < 470; y += 76) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(250, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1030, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // Round window frame over the view.
  ctx.strokeStyle = '#6b4a2f';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(640, 235, 205, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#8a6136';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(640, 30); ctx.lineTo(640, 440);
  ctx.moveTo(435, 235); ctx.lineTo(845, 235);
  ctx.stroke();
  // Wooden floor.
  ctx.fillStyle = '#5a3d26';
  ctx.fillRect(0, 470, VIEW.width, 250);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  for (let y = 520; y < 720; y += 50) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // Rug under the cat, in the open floor band above the dialogue bar.
  ctx.fillStyle = '#7a2e3d';
  ctx.beginPath();
  ctx.ellipse(640, 552, 190, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(640, 552, 168, 22, 0, 0, Math.PI * 2);
  ctx.stroke();
  // The shelf with the oil can (left wall).
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(28, 300, 190, 14);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(28, 314, 10, 26);
  ctx.fillRect(198, 314, 10, 26);
  // The table (right side) holding the lamp and the matchbox.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(920, 520, 330, 16);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(940, 536, 14, 130);
  ctx.fillRect(1216, 536, 14, 130);
  // A chart pinned to the wall, for flavour.
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(1075, 90, 120, 90);
  ctx.strokeStyle = '#8a6136';
  ctx.lineWidth = 3;
  ctx.strokeRect(1075, 90, 120, 90);
  ctx.strokeStyle = '#5a3a6e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1085, 160); ctx.lineTo(1185, 110);
  ctx.moveTo(1085, 130); ctx.lineTo(1160, 165);
  ctx.stroke();
  ctx.fillStyle = '#5a3a6e';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('GULL ROCK', 1092, 108);
}

export function paintScene(ctx, state) {
  sky(ctx, state.time);
  sea(ctx, state.time, state.shipProgress);
  cottage(ctx, state.time, state);
  // The lamp's beam, sweeping the sea once it is lit.
  if (state.lampLit) {
    const angle = Math.sin(state.time * 0.5) * 0.5 - 0.2;
    ctx.save();
    ctx.translate(1085, 500);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, -700, 0);
    beam.addColorStop(0, 'rgba(255, 230, 150, 0.55)');
    beam.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(-700, -120);
    ctx.lineTo(-700, 90);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
