// Seconds from first black at 24 fps. This treatment is distinct from the 34-second proof.
type Chapter = {
  title: string;
  intention: string;
  shots: [start: number, picture: string, sound: string][];
};

export const runtime = 156;
export const chapters: Chapter[] = [
  {
    title: 'The Unknown',
    intention: 'Let the eye find its own way through the dark.',
    shots: [
      [0, 'Black. Wait three seconds before offering the eye a place to rest.', 'Silence.'],
      [3, 'Let a single speck emerge at 57% across and 29% down. A tiny reduction of the last Earth exposure. Hold it still.', 'One plucked harmonic, its decay close enough to touch.'],
      [9, 'Open to a real Milky Way time-lapse above low, unlit mountains. The sky turns. The ground barely registers.', 'Air and a low bowed D, moving almost imperceptibly apart.'],
      [16, 'A long exposure reveals threads of glowing gas left by an exploded star. Follow one bright fork out of shadow.', 'A single A high above the bass.'],
      [21, 'Cut along the thread to the dust lane in a spiral arm. Find the bright nucleus just left of center. Hold back the last part of the curve.', 'Two distant strings come into tune.'],
    ],
  },
  {
    title: 'Creation',
    intention: 'The light that carves out a mountain also catches on the skin of a bubble.',
    shots: [
      [27, 'An opaque bank of dust in a stellar nursery. Let the first field of stars emerge through the veil as the exposure opens.', 'Celli enter an octave apart.'],
      [33, 'A loop of solar plasma hangs above the limb. Hold on the actual change in its shape through several hours of observations.', 'A long bowed swell, then a little room around it.'],
      [39, 'Carry the arc to the Moon. As the terminator crosses a crater, the rim lights before the floor.', 'One glassy overtone.'],
      [44, 'A thin band of dawn filmed from orbit. Cut on the first break in the clouds to sunlight crossing a ridge of snow.', 'The first third of the chord arrives with the ridge.'],
      [49, 'Mist rolls down a valley. Cut along the moving edge into a wave breaking over the camera.', 'Wind turns into water. The orchestra dulls as the lens submerges.'],
      [52, 'One bubble separates from the wash. Follow its bright rim against the dark below.', 'A muffled pulse under the foam.'],
    ],
  },
  {
    title: 'Life',
    intention: 'Stay long enough for a nearly invisible movement to become an act of survival.',
    shots: [
      [54, 'Match the rim to a cell membrane. Hold. A current becomes visible inside the boundary. Track a single ciliate changing course.', 'A close D–A–E figure. A second voice enters at the turn.'],
      [61, 'Time-lapse of division, through the last fine bridge between two cells. Give the daughter cells a beat to move independently.', 'A bowed note splits between two desks.'],
      [67, 'Pass through the twist of a DNA helix in a brief, reviewed molecular rendering. Cut to the wave of cilia moving across a living surface.', 'A ripple travels from violas to winds.'],
      [71, 'A medusa pulses in the deep ocean. Follow its contraction and wait for the trailing filaments to settle.', 'Leave just the breath in a flute above the submerged bass.'],
      [77, 'Look down on the spiral of a shell. Return to the nucleus of the earlier galaxy. Water shifts over the chambers and changes their color.', 'The high A from the opening returns.'],
      [81, 'Follow a tendril turning toward a gap in the canopy. Match its curl to a fern lifting in time-lapse.', 'A small wooden pulse, once a second.'],
      [86, 'In the shadow beneath the frond, an insect folds its transparent wing. Change the scale on its last flicker.', 'Keep the wing sound very close.'],
      [90, 'A shoal banks and throws a sheet of silver across the frame. A flock continues the turn past an exposed mountain saddle.', 'The pulse divides. The same phrase passes between winds and strings.'],
      [95, 'A migrating animal pauses at water. Wait through the stillness until a nostril ripples the reflected sky.', 'String harmonics fall away. One breath.'],
      [100, 'A forest seen through moving fog. Cut down through the canopy to rain settling in the growth rings of a fallen trunk.', 'Low strings gather under the rain, one drop distinct.'],
      [104, 'Follow three ridges across the frame as the last drop disappears into the grain.', 'Let the pulse disappear.'],
    ],
  },
  {
    title: 'Consciousness',
    intention: 'A brief interval in which a living thing looks outward.',
    shots: [
      [106, 'Match the three ridges to a fingertip on glass. Let pressure spread the ridges. Keep the frame too close to identify a person.', 'A faint dry release.'],
      [108, 'Return to the luminous fork of the remnant, now in a microscopy stack of branching neurons. Follow a change of focus alone.', 'A solo bow carries over the cut.'],
      [111, 'Hold on a ring of ejected gas. The dark center of the Helix Nebula remains fixed.', 'The harmonic thins and holds.'],
      [113, 'Hard cut to an iris. A reflected window crosses it as the gaze shifts. Cut before the rest of the face comes into view.', 'One intake of breath.'],
      [116, 'Carry the window to an empty vaulted room. A patch of daylight climbs the stone. A distant silhouette crosses its edge.', 'Let the room ring with an untexted vowel.'],
      [119, 'A slit of sky opens between two shutters in an observatory. A telescope moves past the opening.', 'The sound of the mechanism catches the first beat of the rising score.'],
    ],
  },
  {
    title: 'Beyond',
    intention: 'Follow the impulse to travel farther. Leave the last distance to silence.',
    shots: [
      [122, 'A probe separates. Hold the newly empty space between two moving bodies. Use mission imagery with a visible change of scale.', 'Horns enter on the open fifth. Settle into 120 BPM.'],
      [124, 'Sunlight races down a storm front, seen from orbit.', 'Basses and one low drum.'],
      [125, 'The wind lifts a sheet of rain from the forest.', 'Strings rise.'],
      [126, 'A flock disappears over a ridge. Continue its direction into the arm of a galaxy.', 'One beat of air before the five pairs.'],
      [127, 'Galaxy, spiral nucleus fixed.', 'Bowed strings.'],
      [127.5, 'Shell, same center and sweep.', 'Harp.'],
      [128, 'Tree rings, side-lit.', 'Soft low drum.'],
      [128.5, 'Fingerprint, three ridges aligned.', 'A dry brush.'],
      [129, 'A bubble rises out of shadow.', 'A single flute attack.'],
      [129.5, 'Cell, same bright rim.', 'Violas answer.'],
      [130, 'Cosmic gas filaments, fork to the left.', 'High strings.'],
      [130.5, 'Neuron branches, same junction.', 'Voices open.'],
      [131, 'Helix Nebula, center still.', 'Glass harmonic.'],
      [131.5, 'Iris, light crossing the pupil.', 'High E over D.'],
      [132, 'Cut past the eye to a field of stars above water. The reflection breaks. Hold through one complete swell.', 'Release percussion. Widen the chord until a sudden stop.'],
      [137, 'Black. Leave the image absent for three full seconds.', 'Cut every tail. Silence continues through the end.'],
      [140, 'Earth suspended over the lunar horizon. Give the terrain time to register. No lights added to the sky.', 'Silence.'],
      [148, 'Cut to a more distant observation of Earth. The globe is now a point at the exact opening coordinates.', 'Silence.'],
      [154, 'Ease to black over one second. Hold the last second empty.', 'Silence.'],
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
