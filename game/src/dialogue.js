// Every line Mira says, chosen from the story state. The cat, the lamp and the
// ship all remember what the player has already done, so the lines change as
// the night goes on instead of repeating.

export function lineFor(state, topic) {
  switch (topic) {
    case 'start':
      return "Dusk over Gull Rock. The ship Gull is coming in — and the great lamp is dark.";
    case 'oil':
      if (state.oilTaken) return "The shelf is bare now. The oil can is in my pocket.";
      return "The brass oil can, full to the brim. The lamp drinks a lot on a storm night.";
    case 'matches':
      if (state.matchesTaken) return "Nothing left in the matchbox but one bent match. I took the good ones.";
      return "Dry matches, thank the tide. One spark is all the lamp needs.";
    case 'lamp':
      if (state.lampLit) return "The lamp burns bright and steady. Gull Rock is awake again.";
      if (state.lampOiled) return "The lamp is full of oil. Now it only wants a spark.";
      return "The great lamp, cold and dark. Its wick is dry as old rope — it needs oil first, then a match.";
    case 'lampOil':
      return "Glug, glug. The lamp is full of oil now — it only wants a spark.";
    case 'lampAlreadyOiled':
      return "The lamp is already full. Oil on the floor helps no one.";
    case 'lampDryMatch':
      return "The match hisses and dies. A dry wick burns nothing — the lamp needs oil first.";
    case 'lampLit':
      return "The wick catches! Light pours out over the water — the Gull will see us!";
    case 'lampHint':
      return "The lamp needs oil, then a match. The oil can is on the shelf; the matches are on the table.";
    case 'window':
      if (state.shipProgress > 0.6) return "The Gull is close now — I can see her lanterns. Hurry, Mira. Hurry.";
      if (state.shipWarned) return "The Gull is still coming. The rocks do not forgive a dark lighthouse.";
      return "There she is — the Gull, sails full, heading straight for the rocks. She cannot see us in the dark.";
    case 'cat':
      if (state.lampLit) return "Brine curls up by the warm lamp and purrs like a kettle. He knew we would do it.";
      if (state.catPetted) return "Brine headbutts my hand again. He is no help at all, and all the help I need.";
      return "Brine, my one-eyed cat, asleep on the rug. He has kept this lighthouse nine years and never once lit the lamp.";
    case 'mira':
      if (state.lampLit) return "Mira, keeper of Gull Rock, third of her name. Tonight she did her job.";
      return "Me — Mira, keeper of Gull Rock. One lamp, one cat, one ship to save before dark.";
    case 'win':
      return "THE GULL IS SAFE! Her lanterns dip twice — a sailor's thank-you — and she turns for open water.";
    case 'lose':
      return "Too late. The Gull strikes the rocks in the dark... The lamp should have been lit. Try again, keeper.";
    case 'restart':
      return "A new dusk, a new ship. The lamp is dark again — but now I know the way.";
    default:
      return "The wind rattles the shutters. Something out there needs doing.";
  }
}
