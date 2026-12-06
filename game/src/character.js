// Paints the people of Gull Rock: Mira the keeper, and Brine her one-eyed cat.
// Both are drawn from simple shapes with a clear silhouette — yellow oilskin
// and a red scarf for Mira, a round ginger cat for Brine.
import { VIEW } from './scene.js';

export function drawMira(ctx, state) {
  const x = 330, ground = 640;
  const bob = Math.sin(state.time * 1.2) * 2;
  ctx.save();
  ctx.translate(x, ground + bob);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 62, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Boots.
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(-26, -34, 20, 34);
  ctx.fillRect(8, -34, 20, 34);
  // Yellow oilskin coat.
  ctx.fillStyle = '#e8b73a';
  ctx.beginPath();
  ctx.moveTo(-46, -30);
  ctx.quadraticCurveTo(-52, -140, -30, -168);
  ctx.lineTo(30, -168);
  ctx.quadraticCurveTo(52, -140, 46, -30);
  ctx.closePath();
  ctx.fill();
  // Coat buttons and belt.
  ctx.fillStyle = '#7a5a10';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(0, -140 + i * 32, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(-48, -72, 96, 10);
  // Arms: one resting, one pointing at the sea.
  ctx.strokeStyle = '#e8b73a';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-38, -150); ctx.lineTo(-58, -84);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(38, -150); ctx.lineTo(96, -176);
  ctx.stroke();
  // Hand.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(100, -178, 9, 0, Math.PI * 2);
  ctx.fill();
  // Head with hair and sou'wester hat.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -196, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2c14';
  ctx.beginPath();
  ctx.arc(-8, -200, 24, Math.PI * 0.9, Math.PI * 1.9);
  ctx.fill();
  ctx.fillStyle = '#e8b73a';
  ctx.beginPath();
  ctx.arc(0, -208, 30, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-32, -214, 64, 10);
  // Red scarf, fluttering.
  ctx.fillStyle = '#b02a30';
  ctx.fillRect(-24, -172, 48, 12);
  const flutter = Math.sin(state.time * 2.2) * 6;
  ctx.beginPath();
  ctx.moveTo(-20, -168);
  ctx.lineTo(-62, -150 + flutter);
  ctx.lineTo(-56, -132);
  ctx.lineTo(-14, -160);
  ctx.closePath();
  ctx.fill();
  // Eyes looking out to sea.
  ctx.fillStyle = '#1c1426';
  ctx.beginPath();
  ctx.arc(10, -198, 3, 0, Math.PI * 2);
  ctx.arc(22, -198, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCat(ctx, state) {
  const x = 640, y = 540;
  const asleep = !state.catPetted || state.lampLit;
  const breathe = Math.sin(state.time * (asleep ? 1.1 : 2.4)) * 2;
  ctx.save();
  ctx.translate(x, y);
  // Tail, curling.
  ctx.strokeStyle = '#c96a2e';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-52, 0);
  ctx.quadraticCurveTo(-84, -10, -70, -34 + breathe);
  ctx.stroke();
  // Body.
  ctx.fillStyle = '#d97b33';
  ctx.beginPath();
  ctx.ellipse(0, -6 + breathe * 0.4, 56, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#a34d16';
  ctx.lineWidth = 4;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * 18, -30);
    ctx.lineTo(i * 18, -12);
    ctx.stroke();
  }
  // Head.
  ctx.beginPath();
  ctx.arc(52, -18, 22, 0, Math.PI * 2);
  ctx.fill();
  // Ears, one folded (he lost the tip of the other years ago).
  ctx.beginPath();
  ctx.moveTo(38, -34); ctx.lineTo(34, -52); ctx.lineTo(48, -38);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(58, -36); ctx.lineTo(62, -50); ctx.lineTo(70, -34);
  ctx.closePath();
  ctx.fill();
  // One eye open, one a scar.
  if (asleep) {
    ctx.strokeStyle = '#1c1426';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(58, -20, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#1c1426';
    ctx.beginPath();
    ctx.arc(60, -20, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#1c1426';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(44, -26); ctx.lineTo(52, -20);
  ctx.stroke();
  // Whiskers.
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(66, -14); ctx.lineTo(84, -18);
  ctx.moveTo(66, -10); ctx.lineTo(84, -8);
  ctx.stroke();
  ctx.restore();
}
