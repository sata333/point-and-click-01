// Puzzle logic: every use of an item on a hotspot, every conversation.
// There is no combine-everything matrix — each pairing is one story beat,
// and the wrong pairings answer with a line that teaches the next step.
import { chime, clunk, pluck, rustle } from './audio.js';
import {
  advanceDialogue,
  BLANK_LETTER_LINES,
  COIN_FAIL_LINES,
  COIN_ON_LANTERN_LINES,
  COIN_TO_FERRYMAN_LINES,
  LANTERN_LINES,
  LANTERN_REVEAL_LINES,
  LETTER_TO_FERRYMAN_LINES,
  MAIL_POST_LINES,
  SCALE_LINES,
  showLines,
} from './dialogue.js';
import { ferrymanLines } from './memory.js';

export { advanceDialogue };

// The courier walks first, then the action runs on arrival.
export function actOnHotspot(state, hotspot) {
  const item = state.selectedItem;
  if (item) {
    useItemOn(state, item, hotspot);
    state.selectedItem = null;
    return;
  }
  switch (hotspot.id) {
    case 'mailPost':
      readMailPost(state);
      break;
    case 'tollBowl':
      inspectScale(state);
      break;
    case 'ferryman':
      talkToFerryman(state);
      break;
    case 'lantern':
      inspectLantern(state);
      break;
  }
}

function readMailPost(state) {
  state.memory.mailPostPage += 1;
  showLines(state, MAIL_POST_LINES);
  if (!state.memory.mailPostRead) {
    state.memory.mailPostRead = true;
    pluck(2);
  }
}

function inspectScale(state) {
  showLines(state, SCALE_LINES);
}

function inspectLantern(state) {
  showLines(state, LANTERN_LINES);
  state.lanternFlare = Math.min(1, state.lanternFlare + 0.4);
}

export function talkToFerryman(state) {
  const lines = ferrymanLines(state.memory);
  showLines(state, lines);
  state.memory.metFerryman = true;
  if (state.memory.solved && !state.boarding) startBoarding(state);
}

function useItemOn(state, item, hotspot) {
  if (item === 'coin') useCoinOn(state, hotspot);
  else useLetterOn(state, hotspot);
}

function useCoinOn(state, hotspot) {
  switch (hotspot.id) {
    case 'tollBowl': {
      // The temptation: the coin is lead under gold paint. It fails loudly,
      // the Ferryman remembers it, and the coin comes back dulled.
      state.memory.coinTried = true;
      state.scaleTilt = -1;
      state.coinBounce = 1;
      clunk();
      showLines(state, COIN_FAIL_LINES);
      break;
    }
    case 'ferryman':
      showLines(state, COIN_TO_FERRYMAN_LINES);
      break;
    case 'lantern':
      showLines(state, COIN_ON_LANTERN_LINES);
      break;
    default:
      showLines(state, [{ speaker: 'Courier', text: 'The coin buys nothing here.' }]);
      break;
  }
}

function useLetterOn(state, hotspot) {
  switch (hotspot.id) {
    case 'lantern': {
      if (state.memory.letterRevealed) {
        showLines(state, [{ speaker: 'Courier', text: 'The ink already glows. Its name is Kurohane.' }]);
      } else {
        // The turning point: lantern warmth wakes the faded ink.
        state.memory.letterRevealed = true;
        state.lanternFlare = 1;
        state.courierLean = 1;
        rustle();
        pluck(4);
        showLines(state, LANTERN_REVEAL_LINES);
      }
      break;
    }
    case 'tollBowl': {
      if (state.memory.solved) {
        showLines(state, [{ speaker: 'Kurohane', text: 'The scale has spoken. Board, courier.' }]);
        break;
      }
      if (!state.memory.letterRevealed) {
        state.memory.blankLetterOffered = true;
        showLines(state, BLANK_LETTER_LINES);
        break;
      }
      // The weighing: a paper promise outweighs gold. The scale balances.
      state.memory.solved = true;
      state.memory.ending = state.memory.coinTried ? 'bitter' : 'honest';
      state.scaleTilt = 0;
      state.scaleGlow = 1;
      spawnEmbers(state);
      chime();
      const lines = ferrymanLines(state.memory);
      showLines(state, lines);
      break;
    }
    case 'ferryman':
      showLines(state, LETTER_TO_FERRYMAN_LINES);
      break;
    default:
      showLines(state, [{ speaker: 'Courier', text: 'The letter is for the scale, not for this.' }]);
      break;
  }
}

function spawnEmbers(state) {
  state.embers = [];
  for (let i = 0; i < 26; i++) {
    state.embers.push({
      x: 470 + Math.random() * 160,
      y: 300 + Math.random() * 120,
      vy: 12 + Math.random() * 22,
      life: 0,
    });
  }
}

function startBoarding(state) {
  state.boarding = true;
  state.boardProgress = 0;
}

export { startBoarding };

// Called every frame: embers rise, the scale settles, the courier boards.
// Staged screenshot states freeze their transient beats in place.
export function tickPuzzle(state, dt) {
  if (state.frozen) return;
  if (state.scaleTilt < 0 && state.memory.coinTried && !state.memory.solved) {
    state.scaleTilt = Math.min(0, state.scaleTilt + dt * 0.25);
  }
  if (state.coinBounce > 0) state.coinBounce = Math.max(0, state.coinBounce - dt * 1.5);
  if (state.lanternFlare > 0 && !state.memory.letterRevealed) {
    state.lanternFlare = Math.max(0, state.lanternFlare - dt * 0.3);
  }
  if (state.courierLean > 0) state.courierLean = Math.max(0, state.courierLean - dt * 0.2);
  if (state.scaleGlow > 0) state.scaleGlow = Math.max(0, state.scaleGlow - dt * 0.12);
  for (const e of state.embers) {
    e.y -= e.vy * dt;
    e.life += dt * 0.35;
  }
  state.embers = state.embers.filter((e) => e.life < 1 && e.y > 180);
  if (state.boarding) {
    state.boardProgress = Math.min(1, state.boardProgress + dt * 0.25);
    // The courier drifts from the pier toward the skiff.
    state.courierX += (805 - state.courierX) * dt * 0.8;
  }
}
