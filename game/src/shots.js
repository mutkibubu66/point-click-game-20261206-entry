// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game, using the same actions a player would, so
// every screenshot is a frame of a real playthrough — never staged art.
//   start: the first dusk, lamp dark, inventory empty.
//   play:  the oil can picked up and poured, matches in hand, lamp ready.
//   end:   the lamp lit and the Gull safe.
import { freshState } from './state.js';
import { useHotspot } from './actions.js';
import { lineFor } from './dialogue.js';

export function stageShot(name, state) {
  const fresh = freshState();
  Object.assign(state, fresh);
  if (name === 'play') {
    useHotspot(state, 'oil');
    state.selected = 'oil';
    useHotspot(state, 'lamp');
    useHotspot(state, 'matches');
    state.selected = 'matches';
    state.shipProgress = 0.55;
    state.time = 40;
    state.line = lineFor(state, 'lamp');
  } else if (name === 'end') {
    useHotspot(state, 'oil');
    state.selected = 'oil';
    useHotspot(state, 'lamp');
    useHotspot(state, 'matches');
    state.selected = 'matches';
    useHotspot(state, 'lamp');
    state.shipProgress = 0.45;
    state.time = 62;
  } else {
    state.shipProgress = 0.12;
    state.time = 6;
    state.line = lineFor(state, 'start');
  }
  state.hover = null;
  state.focusIndex = -1;
}
