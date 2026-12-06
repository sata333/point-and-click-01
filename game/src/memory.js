// The Ferryman's memory: five flags, each one a thing he will not forget.
// The ending is chosen by what the player did, not by a menu.
export const MEMORY_FLAGS = [
  'metFerryman',
  'mailPostRead',
  'blankLetterOffered',
  'letterRevealed',
  'coinTried',
];

// How the Ferryman stands: open and theatrical, or guarded and angled away.
export function ferrymanMood(memory) {
  if (memory.solved) return memory.coinTried ? 'reluctant' : 'reverent';
  if (memory.coinTried) return 'guarded';
  if (memory.letterRevealed) return 'wary';
  return 'grand';
}

// What he says when spoken to, given everything that has happened so far.
// Returns a list of dialogue lines; the dialogue module plays them in order.
export function ferrymanLines(memory) {
  if (memory.solved) {
    return memory.coinTried
      ? [
          { speaker: 'Kurohane', text: 'First lead dressed as gold — and now my own buried name as ransom?' },
          { speaker: 'Kurohane', text: 'The law grants passage, trickster. Board quickly, before I tilt the skiff.' },
        ]
      : [
          { speaker: 'Kurohane', text: '...That hand. You carried my forgotten promise across the reeds.' },
          { speaker: 'Kurohane', text: 'The scale is true. Step aboard, honest courier — the far shore is yours.' },
        ];
  }
  if (!memory.metFerryman) {
    return [
      { speaker: 'Kurohane', text: 'The tide turns, courier. Pay the scale, or wait until the reeds rot.' },
    ];
  }
  if (memory.letterRevealed) {
    return [{ speaker: 'Kurohane', text: 'Why does your paper smell of lantern smoke and winter ink?' }];
  }
  if (memory.coinTried) {
    return [{ speaker: 'Kurohane', text: 'Still hunting for a cheaper toll, courier?' }];
  }
  if (memory.blankLetterOffered) {
    return [{ speaker: 'Kurohane', text: 'Even a vow needs light before the brass can judge it.' }];
  }
  if (memory.mailPostRead) {
    return [{ speaker: 'Kurohane', text: 'You read the law. Yet your hands still hold nothing of weight.' }];
  }
  return [{ speaker: 'Kurohane', text: 'The scale waits, courier. It has waited a hundred years.' }];
}
