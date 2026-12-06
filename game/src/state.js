// Game state for Toll of the Paper-Ferry: one screen, one story.
// Every flag here is a fact the Ferryman remembers; the ending reads them.
export function createGameState() {
  return {
    // Courier position and movement along the pier baseline.
    courierX: 355,
    courierTargetX: 355,
    courierFacing: 1,
    courierWalking: false,
    courierLean: 0, // 0..1 lean while inspecting the lantern
    // What the player is doing right now: null, or a queued hotspot id.
    pendingAction: null,
    // Dialogue currently on screen, or null. queue holds lines waiting.
    dialogue: null,
    dialogueQueue: [],
    // Which inventory item is selected, 'coin' | 'letter' | null.
    selectedItem: null,
    // Story flags the Ferryman remembers.
    memory: {
      metFerryman: false,
      mailPostRead: false,
      mailPostPage: 0,
      blankLetterOffered: false,
      letterRevealed: false,
      coinTried: false,
      solved: false,
      ending: null, // 'honest' | 'bitter' | null
    },
    // Transient scene beats: scale tilt, lantern flare, coin bounce.
    scaleTilt: 0, // -1..1, pans tilt
    scaleGlow: 0,
    lanternFlare: 0,
    coinBounce: 0,
    embers: [],
    // Ending walk: courier boards the skiff.
    boarding: false,
    boardProgress: 0,
    // Staged screenshot states freeze their transient beats in place.
    frozen: false,
    time: 0,
    started: false,
  };
}

export function resetGameState(state) {
  const fresh = createGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
  state.memory = fresh.memory;
}
