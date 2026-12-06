// The whole game state: story flags, inventory, the ship's approach, and the
// win / lose endings. One fresh object per game; reset() starts a new night.
export const SHIP_SECONDS = 150;

export function freshState() {
  return {
    // Story flags.
    oilTaken: false,
    matchesTaken: false,
    lampOiled: false,
    lampLit: false,
    catPetted: false,
    shipWarned: false,
    // Inventory: 'oil' and 'matches' appear here once picked up.
    inventory: [],
    selected: null,
    // The ship sails closer while the lamp is dark; 1 means it hit the rocks.
    shipProgress: 0,
    // 'playing' | 'won' | 'lost'
    phase: 'playing',
    // The dialogue line currently shown under the scene.
    line: "Dusk over Gull Rock. The ship Gull is coming in — and the great lamp is dark.",
    // Hovered / keyboard-focused hotspot id, for the highlight and the cursor.
    hover: null,
    focusIndex: -1,
    // Seconds since the game started; drives the waves, the lamp flicker and the cat.
    time: 0,
    muted: false,
    // A short-lived toast above the dialogue bar ("Picked up the oil can").
    toast: '',
    toastUntil: 0,
  };
}
