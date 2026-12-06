// The inventory strip along the bottom: two slots for the oil can and the
// matches. Click a slot (or press 1 / 2) to select an item, then click the
// lamp to use it. Empty slots show a faint outline and a label.
import { VIEW } from './scene.js';

export const STRIP = { x: 0, y: 648, height: 72 };
const SLOT = 64;

export function inventorySlots() {
  const cx = VIEW.width / 2;
  return [
    { item: 'oil', label: 'Oil can', x: cx - SLOT - 8, y: STRIP.y + 4 },
    { item: 'matches', label: 'Matches', x: cx + 8, y: STRIP.y + 4 },
  ];
}

export function slotAt(x, y) {
  for (const slot of inventorySlots()) {
    if (x >= slot.x && x <= slot.x + SLOT && y >= slot.y && y <= slot.y + SLOT) return slot;
  }
  return null;
}

export function drawInventory(ctx, state) {
  ctx.save();
  // Strip background.
  ctx.fillStyle = 'rgba(16, 10, 28, 0.92)';
  ctx.fillRect(STRIP.x, STRIP.y, VIEW.width, STRIP.height);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(STRIP.x, STRIP.y, VIEW.width, 3);
  ctx.fillStyle = '#cbb98a';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 24, STRIP.y + 30);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#9d8fb0';
  ctx.fillText('Click an item, then click the lamp.  Keys: 1 / 2 select, Tab hops between spots.', 24, STRIP.y + 52);
  for (const slot of inventorySlots()) {
    const held = state.inventory.includes(slot.item);
    const selected = state.selected === slot.item;
    ctx.fillStyle = selected ? '#3d2c12' : 'rgba(255,255,255,0.06)';
    ctx.strokeStyle = selected ? '#ffd782' : '#6b5a80';
    ctx.lineWidth = selected ? 3 : 1.5;
    roundRect(ctx, slot.x, slot.y, SLOT, SLOT, 8);
    ctx.fill();
    ctx.stroke();
    if (held) {
      drawItemIcon(ctx, slot.item, slot.x + SLOT / 2, slot.y + 30);
      ctx.fillStyle = selected ? '#ffd782' : '#e8dcc0';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(slot.label, slot.x + SLOT / 2, slot.y + 58);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#5a4a6e';
      ctx.font = '12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('— empty —', slot.x + SLOT / 2, slot.y + 36);
      ctx.textAlign = 'left';
    }
  }
  ctx.restore();
}

/** The little item pictures: a brass oil can and a red matchbox. */
export function drawItemIcon(ctx, item, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (item === 'oil') {
    ctx.fillStyle = '#c9a13a';
    ctx.beginPath();
    ctx.moveTo(-16, -4); ctx.lineTo(16, -4); ctx.lineTo(13, 10); ctx.lineTo(-13, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-4, -16, 8, 14);
    ctx.strokeStyle = '#c9a13a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(14, 0); ctx.quadraticCurveTo(28, -4, 26, -14);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#b02a30';
    ctx.fillRect(-14, -8, 28, 16);
    ctx.fillStyle = '#e8d9b0';
    ctx.fillRect(-14, -8, 28, 6);
    ctx.fillStyle = '#1c1426';
    ctx.font = 'bold 7px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MATCHES', 0, 5);
    ctx.textAlign = 'left';
  }
  ctx.restore();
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
