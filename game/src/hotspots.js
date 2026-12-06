// The clickable things in the scene. Each hotspot has a shape, a label, and a
// pulse marker so it looks usable even before the player hovers it. The lamp,
// the oil can and the matchbox are the puzzle; the window, Mira and Brine the
// cat carry the story.

export const HOTSPOTS = [
  { id: 'lamp', label: 'The great lamp', x: 1085, y: 470, r: 62, kind: 'circle' },
  { id: 'oil', label: 'Brass oil can', x: 120, y: 282, r: 44, kind: 'circle' },
  { id: 'matches', label: 'Matchbox', x: 960, y: 506, r: 30, kind: 'circle' },
  { id: 'window', label: 'Look at the sea', x: 640, y: 235, r: 150, kind: 'circle' },
  { id: 'mira', label: 'Mira, the keeper', x: 330, y: 500, r: 110, kind: 'circle' },
  { id: 'cat', label: 'Brine the cat', x: 640, y: 535, r: 58, kind: 'circle' },
];

export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const h = HOTSPOTS[i];
    const dx = x - h.x, dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

/** Draw the oil can on the shelf, the matchbox and the lamp on the table. */
export function drawProps(ctx, state) {
  // Oil can on the shelf (gone once taken).
  if (!state.oilTaken) {
    ctx.save();
    ctx.translate(120, 292);
    ctx.fillStyle = '#c9a13a';
    ctx.beginPath();
    ctx.moveTo(-26, -6); ctx.lineTo(26, -6); ctx.lineTo(22, 14); ctx.lineTo(-22, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-6, -26, 12, 22);
    ctx.beginPath();
    ctx.moveTo(22, 0); ctx.quadraticCurveTo(48, -8, 46, -26);
    ctx.strokeStyle = '#c9a13a';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.fillStyle = '#8a6d1e';
    ctx.fillRect(-26, 10, 48, 5);
    ctx.restore();
  }
  // Matchbox on the table (gone once taken).
  if (!state.matchesTaken) {
    ctx.save();
    ctx.translate(960, 512);
    ctx.fillStyle = '#b02a30';
    ctx.fillRect(-22, -10, 44, 20);
    ctx.fillStyle = '#e8d9b0';
    ctx.fillRect(-22, -10, 44, 8);
    ctx.fillStyle = '#1c1426';
    ctx.font = 'bold 9px Georgia, serif';
    ctx.fillText('MATCHES', -19, 6);
    ctx.restore();
  }
  drawLamp(ctx, state);
}

/** The great lamp itself: brass, with a wick that glows once it is lit. */
export function drawLamp(ctx, state) {
  ctx.save();
  ctx.translate(1085, 500);
  // Base and glass.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(-34, 0, 68, 10);
  ctx.fillStyle = '#c9a13a';
  ctx.beginPath();
  ctx.moveTo(-24, 0); ctx.lineTo(-18, -52); ctx.lineTo(18, -52); ctx.lineTo(24, 0);
  ctx.closePath();
  ctx.fill();
  // Glass chimney.
  ctx.fillStyle = state.lampLit ? 'rgba(255, 220, 130, 0.9)' : 'rgba(200, 220, 230, 0.35)';
  ctx.beginPath();
  ctx.moveTo(-14, -52); ctx.lineTo(-10, -92); ctx.lineTo(10, -92); ctx.lineTo(14, -52);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6d1e';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Wick and flame.
  ctx.fillStyle = '#1c1426';
  ctx.fillRect(-3, -58, 6, 8);
  if (state.lampLit) {
    const flick = Math.sin(state.time * 9) * 3;
    const g = ctx.createRadialGradient(0, -78 + flick, 2, 0, -78 + flick, 34);
    g.addColorStop(0, 'rgba(255, 240, 170, 0.95)');
    g.addColorStop(0.5, 'rgba(255, 180, 70, 0.5)');
    g.addColorStop(1, 'rgba(255, 150, 40, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, -78 + flick, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffdf7a';
    ctx.beginPath();
    ctx.ellipse(0, -76 + flick, 7, 13 + flick, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (state.lampOiled) {
    // A dark, wet wick: full of oil, waiting for a spark.
    ctx.fillStyle = '#2a1a08';
    ctx.fillRect(-4, -62, 8, 12);
  }
  ctx.restore();
}

/** The pulsing rings and labels that make every hotspot look usable. */
export function drawHotspotMarkers(ctx, state) {
  for (const h of HOTSPOTS) {
    // The window is scenery until hovered; the rest always show a marker.
    if (h.id === 'window' && state.hover !== 'window' && state.focusIndex !== indexOf(h)) continue;
    const active = state.hover === h.id || HOTSPOTS[state.focusIndex] === h;
    const pulse = 0.55 + Math.sin(state.time * 2.4 + h.x) * 0.2;
    ctx.save();
    ctx.strokeStyle = active ? '#ffd782' : `rgba(255, 215, 130, ${pulse})`;
    ctx.lineWidth = active ? 3.5 : 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * 0.82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small dot at the top of the ring.
    ctx.fillStyle = active ? '#ffd782' : `rgba(255, 215, 130, ${pulse})`;
    ctx.beginPath();
    ctx.arc(h.x, h.y - h.r * 0.82, 5, 0, Math.PI * 2);
    ctx.fill();
    if (active) {
      ctx.font = 'bold 17px Georgia, serif';
      const w = ctx.measureText(h.label).width + 22;
      ctx.fillStyle = 'rgba(20, 12, 32, 0.88)';
      roundRect(ctx, h.x - w / 2, h.y - h.r - 44, w, 30, 8);
      ctx.fill();
      ctx.fillStyle = '#ffd782';
      ctx.textAlign = 'center';
      ctx.fillText(h.label, h.x, h.y - h.r - 23);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }
}

function indexOf(h) {
  return HOTSPOTS.findIndex((item) => item.id === h.id);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
