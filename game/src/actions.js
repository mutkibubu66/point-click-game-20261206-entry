// What happens when the player clicks a hotspot: picking things up, using an
// inventory item on the lamp, talking to the cat, and the win / lose endings.
import { lineFor } from './dialogue.js';
import { playSound } from './audio.js';

function setLine(state, topic) {
  state.line = lineFor(state, topic);
}

function toast(state, text) {
  state.toast = text;
  state.toastUntil = state.time + 2.2;
}

export function useHotspot(state, id) {
  if (state.phase !== 'playing') return;
  switch (id) {
    case 'oil': {
      if (!state.oilTaken) {
        state.oilTaken = true;
        state.inventory.push('oil');
        setLine(state, 'oil');
        toast(state, 'Picked up the oil can');
        playSound('pickup');
      } else {
        setLine(state, 'oil');
        playSound('click');
      }
      break;
    }
    case 'matches': {
      if (!state.matchesTaken) {
        state.matchesTaken = true;
        state.inventory.push('matches');
        setLine(state, 'matches');
        toast(state, 'Picked up the matches');
        playSound('pickup');
      } else {
        setLine(state, 'matches');
        playSound('click');
      }
      break;
    }
    case 'lamp': {
      if (state.lampLit) {
        setLine(state, 'lamp');
        playSound('click');
      } else if (state.selected === 'oil' && !state.lampOiled) {
        state.lampOiled = true;
        state.inventory = state.inventory.filter((item) => item !== 'oil');
        state.selected = null;
        setLine(state, 'lampOil');
        toast(state, 'The lamp is full of oil');
        playSound('pour');
      } else if (state.selected === 'oil') {
        setLine(state, 'lampAlreadyOiled');
        playSound('click');
      } else if (state.selected === 'matches' && state.lampOiled) {
        state.lampLit = true;
        state.inventory = state.inventory.filter((item) => item !== 'matches');
        state.selected = null;
        state.phase = 'won';
        setLine(state, 'win');
        toast(state, 'The lamp is lit!');
        playSound('fanfare');
      } else if (state.selected === 'matches') {
        setLine(state, 'lampDryMatch');
        playSound('strike');
      } else {
        setLine(state, state.lampOiled ? 'lamp' : 'lampHint');
        playSound('click');
      }
      break;
    }
    case 'window': {
      state.shipWarned = true;
      setLine(state, 'window');
      playSound('click');
      break;
    }
    case 'cat': {
      state.catPetted = true;
      setLine(state, 'cat');
      toast(state, state.lampLit ? 'Brine purrs' : 'Brine meows');
      playSound('meow');
      break;
    }
    case 'mira': {
      setLine(state, 'mira');
      playSound('click');
      break;
    }
    default:
      break;
  }
}

/** The ship reaches the rocks: the sad ending, with a restart. */
export function shipHitsRocks(state) {
  if (state.phase !== 'playing') return;
  state.phase = 'lost';
  setLine(state, 'lose');
  playSound('sad');
}
