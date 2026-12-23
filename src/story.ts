// Seconds from first black, at 24 fps. Each cut ends at the next in-point.
type Chapter = {
  title: string;
  intention: string;
  shots: [start: number, picture: string, sound: string][];
};

export const runtime = 156;
export const chapters: Chapter[] = [
  {
    title: 'The Unknown',
    intention: 'Give the eye time to invent something in the dark.',
    shots: [
      [0, 'Full black. Wait until the viewer starts to look for an image.', 'Absolute silence.'],
      [3, 'One white point at 62% across, 44% down. As the exposure opens, a deep field resolves around it. Hold the camera still.', 'Air enters almost below hearing. A bowed D grows out of it.'],
      [11, 'Travel sideways through a reconstructed volume of cosmic filaments. Let a dim fork slip behind the bright thread at lower left.', 'A single high A. Leave its long decay exposed.'],
      [18, 'Let the thread lead into a spiral galaxy. Push down the lit arm until the core sits where the white point began. Cut just before reaching it.', 'Two close pitches drift into tune. No pulse yet.'],
    ],
  },
  {
    title: 'Creation',
    intention: 'Light acquires weight. For the first time there is somewhere to stand.',
    shots: [
      [26, 'Enter the dark edge of a stellar nursery. Move between two pillars of dust toward a pinhole of light.', 'A low open fifth, then the first audible intake of air.'],
      [32, 'Cut on the pinhole to the Sun. A loop of plasma lifts from the limb in real solar imagery. Ride its outer edge.', 'Let the upper strings bend with the loop.'],
      [37, 'Cut the arc to a sliver of Moon. Track along the terminator as craters separate from shadow.', 'Strings thin to a glass harmonic.'],
      [41, 'Follow the curve onto the blue limb of Earth. The Sun breaks through a band of haze. Tilt down into a weather system.', 'Bass arrives under the first hint of a third.'],
      [47, 'Match the white weather front to foam folded over by an ocean swell. Drop with it and pass below the surface.', 'First location sound. Let the wave swallow the strings.'],
      [51, 'One bubble hangs in the backwash. Follow its bright edge until the sea goes dark.', 'A muffled pulse every second beneath the water.'],
    ],
  },
  {
    title: 'Life',
    intention: 'Move from a membrane barely holding together to an entire forest breathing.',
    shots: [
      [54, 'Match the bubble to a translucent cell. Hold on cytoplasm moving inside its boundary. A ciliate crosses the field against the current.', 'The first clear D–A–E phrase, played very close.'],
      [60, 'Follow the pinch of a dividing cell. Cut through the gap into a brief molecular rendering of DNA turning past the lens.', 'Divided violas pass the pulse between desks.'],
      [65, 'On a twist, cut to the chambered curve of a shell under moving water. Revisit the galaxy’s center and handedness. A living tentacle curls into frame.', 'Bring back the high A from the first sky.'],
      [70, 'Pick up the curl on an unfurling fern. Time accelerates. A frond lifts us into shafts of forest light.', 'Woodwinds enter with a trace of key noise.'],
      [75, 'Sweep out of the canopy toward a mountain ridge. A flock folds across the saddle. Cut on the downstroke to a school of fish banking as one.', 'The pulse divides in two. Wind carries across the cut underwater.'],
      [81, 'A fin clears the lens to reveal the rings of an old cut trunk in rain. Creep along one ridge to a dark knot.', 'Drop the bass. One heavy drop lands close to the microphone.'],
      [85, 'Cut from wet wood to the ridges of a fingertip pressed against glass. The pad lifts, leaving a faint whorl.', 'Skin releases with a small dry sound.'],
    ],
  },
  {
    title: 'Humanity',
    intention: 'A hand makes a mark. Another hand answers.',
    shots: [
      [88, 'Return to the fork from the cosmic web, now a real neuron in a microscopy stack. Rack focus along one branch.', 'A single player draws the opening interval in one bow.'],
      [91, 'A ring nebula held on the axis of the opening point. Its dark center stays fixed as the outer edge grows.', 'Sustain the harmonic through the change of scale.'],
      [94, 'Hard cut to an iris of the same diameter. A reflected window moves as an older woman looks offscreen. Stay for the blink.', 'Close breath. Pull the orchestra down to make room.'],
      [99, 'Reverse to a younger adult at a worktable. The woman steadies their wrist as they draw an uncertain arc in charcoal. She lets go before it closes.', 'Charcoal on paper sets the pace. A second instrument answers.'],
      [105, 'Carry the arc into the rib of a vaulted ceiling. Tilt down through light to two people sitting quietly together. No cutaway to an emblem.', 'Let the room reverberate. Wordless voices on an open vowel.'],
      [110, 'Dusk. A city fills with small lit windows. Match a circular window to a telescope mirror being polished by hand.', 'Pulse gathers into groups of four. Low strings in motion.'],
      [115, 'From inside the observatory, the roof opens. Cut on moving metal to a launch arm releasing. Hold on the empty gap.', 'A bowed-metal scrape becomes a rising brass chord.'],
      [120, 'At the rail, the younger hand opens, palm up. A launch is reflected in the older woman’s eye.', 'The orchestra takes one beat of air before ignition.'],
    ],
  },
  {
    title: 'Beyond',
    intention: 'Spend the whole crescendo on the wish to go. Spend the silence on who stays with us.',
    shots: [
      [124, 'Engine ignition. Stay close enough to lose the scale of the exhaust.', 'Full ensemble on D. Begin the 120 BPM grid.'],
      [125, 'A breaking wave rolls in the same direction as the exhaust.', 'Low drum and basses.'],
      [126, 'A flock wheels left across the Sun.', 'High strings climb.'],
      [127, 'A telescope turns left in silhouette.', 'Horns take up the fifth.'],
      [128, 'Spiral galaxy, core on the original point.', 'One beat of bowed strings.'],
      [128.5, 'Shell, same winding direction.', 'One beat of woodwind.'],
      [129, 'Tree rings in rain.', 'Dry brush on skin drum.'],
      [129.5, 'The fingertip lifts.', 'One beat of air.'],
      [130, 'Neuron fork, bright branch left.', 'One beat of strings.'],
      [130.5, 'Cosmic web, same fork.', 'One beat of voices.'],
      [131, 'Ring nebula.', 'A single glass attack.'],
      [131.5, 'Iris. This time it stays open.', 'Crest on E above D.'],
      [132, 'The vehicle clears the atmosphere in a wide shot. Hold as it becomes almost too small to follow.', 'Cut all percussion. Let the chord spread, then sever it.'],
      [137, 'Black, long enough to wonder if the film has ended.', 'True silence. No reverb tail.'],
      [140, 'Return to the two hands resting on the rail in starlight. The younger one slides across the gap. The older hand turns to meet it.', 'Only cloth moving and a shared exhale.'],
      [146, 'Cut on contact to a distant Earth at the exact position of the first point. Ease farther away. Keep the breath close as more of the sky enters.', 'A solitary high E answers the low D from the opening. Leave the suspension unresolved.'],
      [154, 'Fade the point away. Reach black at 02:35 and leave one second untouched.', 'Sound reaches zero with the light.'],
    ],
  },
];

export function clock(seconds: number) {
  return [Math.floor(seconds/60), Math.floor(seconds%60)]
    .map(value => String(value).padStart(2, '0')).join(':') + (seconds%1 ? '.5' : '');
}

export function outPoint(chapter: number) {
  return chapters[chapter+1]?.shots[0][0] ?? runtime;
}
