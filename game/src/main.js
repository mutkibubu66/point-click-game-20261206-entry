// Entry point: boots the canvas, runs the loop, wires mouse and keyboard, and
// hands the ?shot= staging to shots.js so screenshots are deterministic.
import { VIEW, paintScene } from './scene.js';
import { drawMira, drawCat } from './character.js';
import { HOTSPOTS, hotspotAt, drawProps, drawHotspotMarkers } from './hotspots.js';
import { useHotspot, shipHitsRocks } from './actions.js';
import { drawHud, muteButtonAt } from './render.js';
import { slotAt } from './inventory.js';
import { freshState, SHIP_SECONDS } from './state.js';
import { lineFor } from './dialogue.js';
import { unlockAudio, playSound } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

let state = freshState();
let scale = 1;
let offsetX = 0;
let offsetY = 0;

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  scale = Math.min(canvas.width / VIEW.width, canvas.height / VIEW.height);
  offsetX = (canvas.width - VIEW.width * scale) / 2;
  offsetY = (canvas.height - VIEW.height * scale) / 2;
}
window.addEventListener('resize', resize);
resize();

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  const px = (event.clientX - rect.left) * (canvas.width / rect.width);
  const py = (event.clientY - rect.top) * (canvas.height / rect.height);
  return { x: (px - offsetX) / scale, y: (py - offsetY) / scale };
}

function describeState() {
  const picked = state.inventory.length === 0
    ? 'nothing yet'
    : state.inventory.join(' and ');
  status.textContent = `${state.line} Inventory: ${picked}.`;
}

function restart() {
  state = freshState();
  state.line = lineFor(state, 'restart');
  describeState();
}

canvas.addEventListener('mousemove', (event) => {
  const { x, y } = toGameCoords(event);
  const hit = hotspotAt(x, y);
  const slot = hit ? null : slotAt(x, y);
  state.hover = hit ? hit.id : null;
  canvas.style.cursor = hit || slot || muteButtonAt(x, y) ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  unlockAudio();
  const { x, y } = toGameCoords(event);
  if (state.phase !== 'playing') {
    restart();
    return;
  }
  if (muteButtonAt(x, y)) {
    state.muted = !state.muted;
    playSound('click');
    return;
  }
  const slot = slotAt(x, y);
  if (slot) {
    if (state.inventory.includes(slot.item)) {
      state.selected = state.selected === slot.item ? null : slot.item;
      playSound('click');
    }
    return;
  }
  const hit = hotspotAt(x, y);
  if (hit) {
    useHotspot(state, hit.id);
    describeState();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'r' || event.key === 'R') {
    restart();
    return;
  }
  if (state.phase !== 'playing') return;
  if (event.key === 'Tab') {
    event.preventDefault();
    const dir = event.shiftKey ? -1 : 1;
    state.focusIndex = (state.focusIndex + dir + HOTSPOTS.length) % HOTSPOTS.length;
    state.hover = HOTSPOTS[state.focusIndex].id;
    return;
  }
  if (event.key === 'Enter' || event.key === ' ') {
    if (state.focusIndex >= 0) {
      unlockAudio();
      useHotspot(state, HOTSPOTS[state.focusIndex].id);
      describeState();
    }
    return;
  }
  if (event.key === '1' || event.key === '2') {
    const item = event.key === '1' ? 'oil' : 'matches';
    if (state.inventory.includes(item)) {
      state.selected = state.selected === item ? null : item;
      playSound('click');
    }
  }
  if (event.key === 'm' || event.key === 'M') {
    state.muted = !state.muted;
  }
});

// A ?shot= query stages a fixed scene for screenshots (see shots.js).
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  stageShot(shot, state);
  describeState();
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) {
    state.time += dt;
    if (state.phase === 'playing') {
      state.shipProgress += dt / SHIP_SECONDS;
      if (state.shipProgress >= 1) {
        state.shipProgress = 1;
        shipHitsRocks(state);
        describeState();
      }
    }
  } else {
    // Staged shots still animate gently (waves, flame) but the ship holds still.
    state.time += dt;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#141021';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  paintScene(ctx, state);
  drawMira(ctx, state);
  drawProps(ctx, state);
  drawCat(ctx, state);
  drawHotspotMarkers(ctx, state);
  drawHud(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
describeState();
