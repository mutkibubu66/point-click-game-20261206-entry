// Draws everything the scene does not: the title bar, the dialogue line, the
// toast, the win / lose endings and the mute button. The dialogue bar and the
// inventory strip are what make the screenshots read as a point and click game.
import { VIEW } from './scene.js';
import { drawInventory, STRIP } from './inventory.js';

const DIALOGUE = { y: 576, height: 72 };

export function drawHud(ctx, state) {
  // Title bar.
  ctx.save();
  ctx.fillStyle = 'rgba(16, 10, 28, 0.85)';
  ctx.fillRect(0, 0, VIEW.width, 40);
  ctx.fillStyle = '#ffd782';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LANTERN KEEPER\u2019S LAST NIGHT', VIEW.width / 2, 27);
  ctx.textAlign = 'left';
  // Ship timer: how close the Gull is to the rocks.
  const danger = state.shipProgress;
  ctx.fillStyle = '#9d8fb0';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('The Gull approaches the rocks:', 24, 27);
  const barX = 250, barW = 170;
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.fillRect(barX, 14, barW, 12);
  ctx.fillStyle = danger > 0.7 ? '#e05a4e' : '#d9a441';
  ctx.fillRect(barX, 14, barW * Math.min(1, danger), 12);
  ctx.strokeStyle = '#6b5a80';
  ctx.strokeRect(barX, 14, barW, 12);
  // Mute button (top right).
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.strokeStyle = '#6b5a80';
  ctx.beginPath();
  ctx.arc(VIEW.width - 28, 20, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.muted ? '\u2715' : '\u266A', VIEW.width - 28, 25);
  ctx.textAlign = 'left';
  ctx.restore();

  drawDialogue(ctx, state);
  drawInventory(ctx, state);

  // Toast above the dialogue bar.
  if (state.toast && state.time < state.toastUntil) {
    ctx.save();
    ctx.font = 'bold 16px Georgia, serif';
    const w = ctx.measureText(state.toast).width + 28;
    ctx.fillStyle = 'rgba(20, 12, 32, 0.9)';
    ctx.strokeStyle = '#ffd782';
    ctx.beginPath();
    ctx.roundRect((VIEW.width - w) / 2, DIALOGUE.y - 40, w, 30, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffd782';
    ctx.textAlign = 'center';
    ctx.fillText(state.toast, VIEW.width / 2, DIALOGUE.y - 19);
    ctx.textAlign = 'left';
    ctx.restore();
  }

  if (state.phase === 'won') drawEnding(ctx, state, true);
  if (state.phase === 'lost') drawEnding(ctx, state, false);
}

function drawDialogue(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(16, 10, 28, 0.92)';
  ctx.fillRect(0, DIALOGUE.y, VIEW.width, DIALOGUE.height);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, DIALOGUE.y, VIEW.width, 3);
  ctx.fillStyle = '#ffd782';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('MIRA', 24, DIALOGUE.y + 22);
  ctx.fillStyle = '#f3ead2';
  ctx.font = '19px Georgia, serif';
  wrapLine(ctx, state.line, 24, DIALOGUE.y + 48, VIEW.width - 48, 24);
  ctx.restore();
}

function wrapLine(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, y + row * lineHeight);
      line = word;
      row += 1;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, y + row * lineHeight);
}

function drawEnding(ctx, state, won) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 20, 0.72)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = won ? '#ffd782' : '#e05a4e';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(won ? 'THE GULL IS SAFE!' : 'TOO LATE', VIEW.width / 2, 300);
  ctx.fillStyle = '#f3ead2';
  ctx.font = '22px Georgia, serif';
  const sub = won
    ? 'The lamp burns bright over Gull Rock, and the ship turns for open water.'
    : 'The Gull struck the rocks in the dark. The lamp should have been lit.';
  ctx.fillText(sub, VIEW.width / 2, 350);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#cbb98a';
  ctx.fillText('Press R or click here to play again', VIEW.width / 2, 400);
  ctx.textAlign = 'left';
  ctx.restore();
}

// The mute button's hit circle, shared with main.js.
export function muteButtonAt(x, y) {
  const dx = x - (VIEW.width - 28), dy = y - 20;
  return dx * dx + dy * dy <= 16 * 16;
}
