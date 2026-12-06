// Dialogue: one line at a time in the top bar, click to advance.
// Lines are short on purpose — one line, one thought, always readable.
import { pluck } from './audio.js';

export function showLines(state, lines) {
  state.dialogueQueue.push(...lines);
  if (!state.dialogue) advanceDialogue(state);
}

// Show the next queued line, or clear the bar when the queue is empty.
// Returns true when a line was shown.
export function advanceDialogue(state) {
  const next = state.dialogueQueue.shift();
  if (!next) {
    state.dialogue = null;
    return false;
  }
  state.dialogue = next;
  pluck(state.dialogueQueue.length);
  return true;
}

// Fixed lines spoken by the scene itself (signs, objects, the courier).
export const MAIL_POST_LINES = [
  { speaker: 'Mail Post', text: 'River Law: coin sinks. Unfinished promises balance the scale.' },
  { speaker: 'Mail Post', text: 'Vow: here Kurohane shed his mortal name, to ferry the dead.' },
];

export const LANTERN_LINES = [
  { speaker: 'Courier', text: 'A paper boat, burning warm on black water — bright enough to read by.' },
];

export const LANTERN_REVEAL_LINES = [
  { speaker: 'Courier', text: "Warmth wakes faded ink: 'For Kurohane, when the snow melts.'" },
];

export const COIN_FAIL_LINES = [
  { speaker: 'Kurohane', text: 'Lead dressed in gold? The river remembers every cheat, courier.' },
];

export const COIN_ON_LANTERN_LINES = [
  { speaker: 'Courier', text: 'Lantern light only shows dull lead under cheap gold paint.' },
];

export const BLANK_LETTER_LINES = [
  { speaker: 'Courier', text: 'Too faded to read — the scale cannot weigh an unseen vow.' },
];

export const COIN_TO_FERRYMAN_LINES = [
  { speaker: 'Kurohane', text: 'Keep your metal off my cloak. The brass scale judges, not I.' },
];

export const LETTER_TO_FERRYMAN_LINES = [
  { speaker: 'Courier', text: 'He will not take it from my hand. The scale must weigh it.' },
];

export const SCALE_LINES = [
  { speaker: 'Courier', text: 'The brass scale hangs still, waiting for something that matters.' },
];

export const ENDING_BANNERS = {
  honest: 'Honest Passage',
  bitter: 'Bitter Passage',
};
export const ENDING_REPLAY = 'press R to walk it again';
