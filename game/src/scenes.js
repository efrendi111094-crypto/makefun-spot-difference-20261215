// scenes.js — the twelve paintings of the Twinlight Atelier and the
// differences hidden in each twin. A scene is a list of sprites over a
// layered backdrop; a difference is one fair, visible mutation of one
// sprite (hidden, recoloured, resized, moved, flipped, re-lettered)
// or one extra sprite that only the twin has. 90 differences in all.

const S = (t, x, y, s, c, d, extra = {}) => ({ t, x, y, s, c, d, ...extra });
const hide = (i, label) => ({ i, k: 'hide', label });
const recolor = (i, c, d, label) => ({ i, k: 'color', c, d, label });
const resize = (i, f, label) => ({ i, k: 'size', f, label });
const move = (i, dx, dy, label) => ({ i, k: 'move', dx, dy, label });
const flip = (i, label) => ({ i, k: 'flip', label });
const variant = (i, label) => ({ i, k: 'variant', label });
const reletter = (i, v, label) => ({ i, k: 'letter', v, label });
const extra = (sprite, label) => ({ k: 'extra', sprite, label });

export const SCENES = [
  {
    name: 'Harbor Dawn', sub: 'Fishing boats wake under a peach sky', tier: 'Gentle',
    seed: 11, sky: ['#ffd9a0', '#ffb59e', '#ff9d9d'], back: 'hills',
    backCol: '#8a6bb8', backCol2: '#6b4f9e', groundY: 292,
    ground: ['#2e9db8', '#1668a0'], groundKind: 'water',
    sprites: [
      S('sun', 452, 84, 1.05, '#ffd166', '#ff9a3d', { z: 0 }),
      S('cloud', 110, 66, 1.0, '#fff3e2', '#fff3e2', { z: 1 }),
      S('cloud', 300, 44, 0.75, '#ffe9d6', '#ffe9d6', { z: 1 }),
      S('bird', 196, 118, 0.95, '#4a6fd8', '#2c4390', { z: 2 }),
      S('bird', 262, 92, 0.7, '#ff8fab', '#d6336c', { z: 2, flip: true }),
      S('house', 84, 296, 0.95, '#fff1d6', '#e4572e', { z: 3, v: 1 }),
      S('lamp', 168, 300, 0.9, '#ffb340', '#3d348b', { z: 4 }),
      S('boat', 300, 332, 1.05, '#e4572e', '#fff6e8', { z: 4 }),
      S('boat', 468, 356, 0.8, '#18b7a6', '#ffd166', { z: 5, flip: true }),
      S('cat', 196, 352, 1.0, '#f4a259', '#c96f2e', { z: 6 }),
      S('sign', 96, 384, 0.95, '#fff6e8', '#1668a0', { z: 6, v: '9' }),
      S('fish', 392, 392, 0.95, '#ffd166', '#ff8a3d', { z: 6 }),
      S('balloon', 512, 150, 0.8, '#ff5d73', '#ffd166', { z: 2 }),
    ],
    diffs: [
      hide(4, 'the pink gull vanished'),
      recolor(7, '#6c4bd8', '#fff6e8', 'the big boat turned violet'),
      variant(9, 'the harbor cat gained a bow tie'),
      reletter(10, '6', 'the dock sign now reads 6'),
      flip(11, 'the fish is swimming the other way'),
    ],
  },
  {
    name: 'Market Morning', sub: 'Striped awnings and the first shoppers', tier: 'Gentle',
    seed: 23, sky: ['#aee3ff', '#d8f3ff', '#fff3d6'], back: 'city',
    backCol: '#b8a6dd', backCol2: '#9a86c8', groundY: 306,
    ground: ['#f2d5a0', '#dfae72'], groundKind: 'path',
    sprites: [
      S('sun', 74, 72, 0.95, '#ffd166', '#ff9a3d', { z: 0 }),
      S('cloud', 268, 56, 0.9, '#ffffff', '#ffffff', { z: 1 }),
      S('cloud', 462, 88, 0.7, '#ffffff', '#ffffff', { z: 1 }),
      S('stall', 104, 330, 1.05, '#ff5d73', '#ffb340', { z: 4 }),
      S('stall', 292, 322, 0.95, '#18b7a6', '#ff8fab', { z: 4 }),
      S('stall', 470, 334, 1.0, '#6c4bd8', '#ffd166', { z: 4 }),
      S('kid', 196, 392, 0.95, '#ff8a3d', '#18b7a6', { z: 6 }),
      S('cat', 386, 398, 0.9, '#8d99ae', '#5c677d', { z: 6, flip: true }),
      S('balloon', 356, 150, 0.85, '#6c9bff', '#ff5d73', { z: 2 }),
      S('bird', 168, 128, 0.8, '#ffd166', '#e07f13', { z: 2, v: 1 }),
      S('sign', 512, 262, 0.8, '#fff6e8', '#d6336c', { z: 5, v: '★' }),
      S('flower', 44, 404, 1.0, '#ff8fab', '#ffd166', { z: 7 }),
      S('flower', 528, 408, 0.9, '#b388ff', '#fff6e8', { z: 7 }),
    ],
    diffs: [
      recolor(3, '#18b7a6', '#ffb340', 'the left awning turned teal'),
      hide(8, 'the blue balloon floated away'),
      variant(9, 'the little bird lost its crest'),
      reletter(10, '♥', 'the market sign shows a heart'),
      resize(11, 1.55, 'one flower grew much taller'),
      flip(6, 'the shopper waves with the other hand'),
    ],
  },
  {
    name: 'Forest Camp', sub: 'A tent, fireflies and somebody’s cat', tier: 'Gentle',
    seed: 37, sky: ['#2b3a7a', '#4a5aa8', '#7a6bb8'], back: 'mountains',
    backCol: '#3d348b', backCol2: '#2e5e4e', groundY: 302, night: true, fireflies: true,
    ground: ['#2e7d5b', '#1c5c40'], groundKind: 'grass',
    sprites: [
      S('moon', 478, 76, 1.0, '#fdf6d8', '#4a5aa8', { z: 0 }),
      S('star', 96, 70, 1.0, '#ffe9a8', '#ffe9a8', { z: 1 }),
      S('star', 210, 44, 0.75, '#fff6e8', '#fff6e8', { z: 1 }),
      S('pine', 62, 330, 1.05, '#1c7a54', '#145c3e', { z: 3 }),
      S('pine', 508, 336, 1.15, '#1c7a54', '#145c3e', { z: 3 }),
      S('tree', 150, 322, 0.95, '#2e9e63', '#1f7a4a', { z: 3 }),
      S('tent', 300, 356, 1.15, '#ff8a3d', '#e4572e', { z: 5 }),
      S('lantern', 412, 300, 0.95, '#ff5d73', '#8a2b3d', { z: 5 }),
      S('mushroom', 196, 398, 1.0, '#ff5d73', '#d6336c', { z: 7 }),
      S('mushroom', 452, 404, 0.75, '#b388ff', '#6c4bd8', { z: 7 }),
      S('cat', 356, 404, 0.95, '#3d348b', '#241a3d', { z: 7 }),
      S('bird', 268, 110, 0.75, '#b388ff', '#6c4bd8', { z: 2 }),
      S('flower', 96, 408, 0.9, '#ffd166', '#ff8a3d', { z: 7 }),
    ],
    diffs: [
      hide(1, 'a bright star went out'),
      recolor(6, '#18b7a6', '#0e8f80', 'the tent turned teal'),
      resize(8, 1.5, 'the red mushroom grew'),
      move(7, -34, 14, 'the lantern drifted left and down'),
      flip(11, 'the night bird turned around'),
      extra(S('butterfly', 176, 176, 0.9, '#ffd166', '#ff8fab', { z: 6 }), 'a moth joined the camp'),
    ],
  },
  {
    name: 'Rooftop Cats', sub: 'The city sleeps; the cats hold court', tier: 'Tricky',
    seed: 41, sky: ['#1c1445', '#33246e', '#57448f'], back: 'city',
    backCol: '#2c2150', backCol2: '#241a45', groundY: 330, night: true,
    ground: ['#4a3a7a', '#33245e'], groundKind: 'path',
    sprites: [
      S('moon', 84, 78, 1.1, '#fdf6d8', '#33246e', { z: 0 }),
      S('star', 210, 58, 0.9, '#ffe9a8', '#ffe9a8', { z: 1 }),
      S('star', 486, 52, 1.05, '#fff6e8', '#fff6e8', { z: 1 }),
      S('house', 128, 352, 1.1, '#8a6bb8', '#57448f', { z: 4, v: 1 }),
      S('house', 330, 362, 1.25, '#b388ff', '#6c4bd8', { z: 4, v: 1 }),
      S('house', 500, 348, 0.95, '#6c9bff', '#3d348b', { z: 4, v: 1 }),
      S('cat', 128, 252, 1.0, '#f4a259', '#c96f2e', { z: 6 }),
      S('cat', 330, 238, 1.1, '#e9e4f5', '#9a8fb8', { z: 6, flip: true, v: 1 }),
      S('cat', 470, 398, 0.95, '#3d348b', '#1c1445', { z: 7 }),
      S('lamp', 224, 404, 0.95, '#ffb340', '#241a3d', { z: 7 }),
      S('bird', 392, 118, 0.8, '#b8a6dd', '#6c4bd8', { z: 2 }),
      S('sign', 60, 404, 0.85, '#2c2150', '#ffd166', { z: 7, v: '☾' }),
      S('balloon', 268, 150, 0.7, '#ff8fab', '#ffd166', { z: 2 }),
    ],
    diffs: [
      variant(7, 'the white cat lost its bow tie'),
      recolor(8, '#f4a259', '#c96f2e', 'the street cat turned ginger'),
      hide(12, 'the pink balloon is gone'),
      move(9, 40, 0, 'the street lamp slid right'),
      flip(10, 'the rooftop bird faces the moon now'),
      reletter(11, '★', 'the sign shows a star instead of a moon'),
      resize(2, 1.7, 'one star shines much bigger'),
    ],
  },
  {
    name: 'Beach Picnic', sub: 'Salt air, striped shade and a brave crab', tier: 'Tricky',
    seed: 53, sky: ['#7fd4ff', '#bfefff', '#fff3d6'], back: 'hills',
    backCol: '#5ec8b8', backCol2: '#3aa892', groundY: 262,
    ground: ['#ffe3a3', '#f7c873'], groundKind: 'sand',
    sprites: [
      S('sun', 492, 70, 1.0, '#ffd166', '#ff9a3d', { z: 0 }),
      S('cloud', 130, 62, 0.95, '#ffffff', '#ffffff', { z: 1 }),
      S('cloud', 330, 42, 0.7, '#ffffff', '#ffffff', { z: 1 }),
      S('boat', 150, 252, 0.85, '#ff5d73', '#fff6e8', { z: 3 }),
      S('umbrella', 300, 300, 1.15, '#ff5d73', '#fff6e8', { z: 5 }),
      S('cake', 392, 396, 0.95, '#ff8fab', '#fff1d6', { z: 7 }),
      S('kid', 212, 402, 0.95, '#18b7a6', '#ffd166', { z: 7 }),
      S('cat', 486, 404, 0.9, '#ffffff', '#d8cbb2', { z: 7, flip: true }),
      S('balloon', 452, 168, 0.8, '#ffd166', '#ff5d73', { z: 2 }),
      S('bird', 238, 116, 0.85, '#ffffff', '#b8c8dd', { z: 2, v: 1 }),
      S('fish', 84, 330, 0.8, '#ff8a3d', '#e4572e', { z: 6 }),
      S('flower', 536, 330, 0.9, '#ff5d73', '#ffd166', { z: 6 }),
      S('sign', 60, 408, 0.8, '#fff6e8', '#0e8f80', { z: 7, v: '3' }),
    ],
    diffs: [
      recolor(4, '#18b7a6', '#fff6e8', 'the umbrella stripes turned teal'),
      hide(9, 'the gull left the picnic'),
      flip(3, 'the sailboat sails the other way'),
      resize(5, 0.68, 'the picnic cake shrank'),
      reletter(12, '8', 'the beach sign now reads 8'),
      move(8, -36, 22, 'the balloon sank toward the sand'),
      variant(7, 'the beach cat found a bow tie'),
    ],
  },
  {
    name: 'Snow Village', sub: 'First snow over the little square', tier: 'Tricky',
    seed: 67, sky: ['#8fb8dd', '#c4dcf2', '#eef6ff'], back: 'mountains',
    backCol: '#7a9cc4', backCol2: '#a8c4e0', groundY: 308, snowfall: true,
    ground: ['#ffffff', '#dcecf8'], groundKind: 'snow',
    sprites: [
      S('cloud', 120, 60, 1.0, '#ffffff', '#ffffff', { z: 1 }),
      S('cloud', 420, 46, 0.8, '#f4f9ff', '#f4f9ff', { z: 1 }),
      S('house', 106, 330, 1.05, '#fff1d6', '#c0392b', { z: 4, v: 1 }),
      S('house', 452, 336, 1.0, '#d6ecff', '#3d348b', { z: 4, v: 1 }),
      S('pine', 232, 342, 1.1, '#1c7a54', '#145c3e', { z: 4, v: 1 }),
      S('pine', 352, 330, 0.9, '#1c7a54', '#145c3e', { z: 4, v: 1 }),
      S('snowman', 292, 404, 1.05, '#ff5d73', '#241a3d', { z: 7 }),
      S('kid', 168, 402, 0.9, '#6c4bd8', '#ffd166', { z: 7 }),
      S('lamp', 396, 402, 0.95, '#ffb340', '#3d348b', { z: 7 }),
      S('cat', 496, 404, 0.9, '#3d348b', '#1c1445', { z: 7 }),
      S('bird', 300, 104, 0.8, '#ff5d73', '#c0392b', { z: 2, v: 1 }),
      S('sign', 52, 406, 0.8, '#fff6e8', '#c0392b', { z: 7, v: '✿' }),
    ],
    diffs: [
      recolor(6, '#18b7a6', '#241a3d', 'the snowman’s scarf turned teal'),
      variant(4, 'the tall pine lost its snow'),
      hide(10, 'the robin flew off'),
      flip(7, 'the child waves with the other hand'),
      move(8, -38, 0, 'the lamp moved toward the snowman'),
      recolor(3, '#ffe3ec', '#d6336c', 'the blue house turned pink'),
      resize(9, 1.45, 'the village cat grew bold'),
      reletter(11, '❄', 'the sign shows a snowflake now'),
    ],
  },
  {
    name: 'Night Fair', sub: 'Ferris lights and spun sugar', tier: 'Expert',
    seed: 71, sky: ['#241447', '#472a7a', '#7a3a7a'], back: 'city',
    backCol: '#33245e', backCol2: '#2c1c50', groundY: 336, night: true,
    ground: ['#5e3a7a', '#40265e'], groundKind: 'path',
    sprites: [
      S('moon', 510, 64, 0.85, '#fdf6d8', '#472a7a', { z: 0 }),
      S('ferris', 196, 368, 1.12, '#ff8fab', '#ffd166', { z: 3 }),
      S('stall', 448, 356, 1.05, '#ffd166', '#ff5d73', { z: 5 }),
      S('lantern', 356, 168, 0.9, '#ffd166', '#b06a00', { z: 4 }),
      S('lantern', 428, 128, 0.75, '#18b7a6', '#0e6b5e', { z: 4 }),
      S('lantern', 92, 140, 0.8, '#ff5d73', '#8a2b3d', { z: 4 }),
      S('kid', 356, 406, 0.95, '#ff5d73', '#ffd166', { z: 7 }),
      S('cat', 120, 406, 0.95, '#f4a259', '#c96f2e', { z: 7, v: 1 }),
      S('balloon', 300, 96, 0.75, '#b388ff', '#ffd166', { z: 2 }),
      S('star', 150, 52, 0.85, '#ffe9a8', '#ffe9a8', { z: 1 }),
      S('sign', 516, 258, 0.8, '#2c2150', '#ffd166', { z: 6, v: '7' }),
      S('cake', 512, 404, 0.8, '#b388ff', '#fff1d6', { z: 7 }),
    ],
    diffs: [
      hide(4, 'the teal lantern went dark'),
      recolor(2, '#18b7a6', '#ff5d73', 'the fair stall turned teal'),
      move(8, 34, 30, 'the violet balloon drifted down'),
      variant(7, 'the fair cat lost its bow tie'),
      reletter(10, '4', 'the fair sign now reads 4'),
      resize(11, 1.4, 'the prize cake grew'),
      flip(6, 'the child waves with the other hand'),
      extra(S('star', 392, 62, 0.9, '#ffe9a8', '#ffe9a8', { z: 1 }), 'a new star over the fair'),
    ],
  },
  {
    name: 'Garden Tea', sub: 'Butterflies inspect the tea party', tier: 'Expert',
    seed: 83, sky: ['#b8ecff', '#e2f7ff', '#fff8dc'], back: 'hills',
    backCol: '#8fd0a0', backCol2: '#5eb87a', groundY: 300,
    ground: ['#7ed491', '#3f9e5f'], groundKind: 'grass',
    sprites: [
      S('sun', 80, 74, 0.95, '#ffd166', '#ff9a3d', { z: 0 }),
      S('cloud', 300, 54, 0.85, '#ffffff', '#ffffff', { z: 1 }),
      S('tree', 96, 336, 1.1, '#2e9e63', '#1f7a4a', { z: 3 }),
      S('tree', 478, 330, 1.0, '#57b86b', '#2e8b57', { z: 3, v: 1 }),
      S('umbrella', 286, 296, 1.05, '#b388ff', '#fff6e8', { z: 5 }),
      S('cake', 286, 402, 1.0, '#ff8fab', '#fff1d6', { z: 7 }),
      S('cat', 392, 404, 0.95, '#ffffff', '#d8cbb2', { z: 7, v: 1 }),
      S('kid', 178, 404, 0.9, '#ffd166', '#ff5d73', { z: 7 }),
      S('butterfly', 196, 168, 1.0, '#ff8fab', '#b388ff', { z: 6 }),
      S('butterfly', 398, 132, 0.8, '#6c9bff', '#ffd166', { z: 6 }),
      S('flower', 44, 406, 1.05, '#ff5d73', '#ffd166', { z: 7 }),
      S('flower', 520, 408, 1.0, '#ffd166', '#ff8a3d', { z: 7 }),
      S('bird', 452, 84, 0.75, '#6c9bff', '#3d348b', { z: 2 }),
      S('mushroom', 486, 404, 0.8, '#ff8a3d', '#e4572e', { z: 7 }),
    ],
    diffs: [
      recolor(8, '#18b7a6', '#ffd166', 'one butterfly turned teal'),
      hide(9, 'the blue butterfly fluttered off'),
      variant(3, 'the right tree’s fruit turned gold'),
      move(10, 30, -6, 'the red flower stepped right'),
      flip(12, 'the garden bird turned around'),
      resize(13, 1.55, 'the little mushroom grew up'),
      recolor(4, '#ff5d73', '#fff6e8', 'the parasol turned coral'),
      variant(6, 'the tea cat lost its bow tie'),
    ],
  },
  {
    name: 'Space Dock', sub: 'One rocket, ready for the evening launch', tier: 'Expert',
    seed: 89, sky: ['#0d1030', '#1c2158', '#33246e'], back: 'mountains',
    backCol: '#2c2150', backCol2: '#3d348b', groundY: 330, night: true,
    ground: ['#57448f', '#33245e'], groundKind: 'path',
    sprites: [
      S('moon', 86, 80, 1.05, '#fdf6d8', '#1c2158', { z: 0 }),
      S('star', 226, 56, 1.0, '#ffe9a8', '#ffe9a8', { z: 1 }),
      S('star', 452, 66, 0.85, '#fff6e8', '#fff6e8', { z: 1 }),
      S('star', 356, 130, 0.7, '#bfe8ff', '#bfe8ff', { z: 1 }),
      S('rocket', 300, 300, 1.35, '#f2f0fa', '#ff5d73', { z: 5 }),
      S('balloon', 468, 196, 1.05, '#6c9bff', '#3d348b', { z: 3 }),
      S('kid', 168, 404, 0.95, '#f2f0fa', '#ff8a3d', { z: 7 }),
      S('cat', 420, 404, 0.9, '#b388ff', '#6c4bd8', { z: 7 }),
      S('sign', 76, 396, 0.9, '#1c2158', '#7fe07a', { z: 7, v: '5' }),
      S('lamp', 512, 404, 0.9, '#7fe07a', '#241a3d', { z: 7 }),
      S('mushroom', 108, 404, 0.85, '#18b7a6', '#0e6b5e', { z: 7 }),
      S('bird', 168, 140, 0.75, '#bfe8ff', '#6c9bff', { z: 2 }),
    ],
    diffs: [
      recolor(4, '#ffe3ec', '#18b7a6', 'the rocket’s fins turned teal'),
      hide(3, 'a small star winked out'),
      resize(5, 0.7, 'the planet shrank'),
      reletter(8, '9', 'the dock sign now reads 9'),
      flip(11, 'the space bird turned around'),
      move(9, -36, 0, 'the dock lamp slid left'),
      variant(7, 'the space cat gained a bow tie'),
      extra(S('butterfly', 140, 238, 0.85, '#7fe07a', '#ffd166', { z: 6 }), 'a stowaway moth appeared'),
    ],
  },
  {
    name: 'Autumn Park', sub: 'Copper leaves and a very serious bench cat', tier: 'Master',
    seed: 97, sky: ['#ffd9a0', '#ffe9c4', '#fff3dc'], back: 'hills',
    backCol: '#d98a5e', backCol2: '#b86a44', groundY: 302,
    ground: ['#e0a35e', '#b87a3d'], groundKind: 'path',
    sprites: [
      S('sun', 486, 72, 0.9, '#ffb340', '#e07f13', { z: 0 }),
      S('cloud', 150, 58, 0.9, '#fff8ec', '#fff8ec', { z: 1 }),
      S('tree', 88, 340, 1.15, '#e07f13', '#c25e1e', { z: 3, v: 1 }),
      S('tree', 470, 336, 1.05, '#d6336c', '#a61e4d', { z: 3 }),
      S('tree', 288, 322, 0.9, '#f4a259', '#d97b36', { z: 3 }),
      S('lamp', 196, 398, 1.0, '#ffb340', '#5b3a29', { z: 6 }),
      S('cat', 330, 402, 1.0, '#8d5a2b', '#5b3a29', { z: 7 }),
      S('kid', 420, 404, 0.92, '#c0392b', '#ffd166', { z: 7 }),
      S('bird', 206, 122, 0.85, '#c0392b', '#7a1f16', { z: 2, v: 1 }),
      S('bird', 330, 92, 0.7, '#e07f13', '#a3540e', { z: 2, flip: true }),
      S('mushroom', 140, 406, 0.95, '#e4572e', '#a63d1e', { z: 7 }),
      S('flower', 520, 406, 0.95, '#ffd166', '#e07f13', { z: 7 }),
      S('sign', 52, 404, 0.8, '#fff6e8', '#a3540e', { z: 7, v: '2' }),
      S('balloon', 386, 156, 0.75, '#e4572e', '#ffd166', { z: 2 }),
    ],
    diffs: [
      variant(2, 'the copper tree’s fruit turned red'),
      hide(9, 'the small autumn bird left'),
      flip(8, 'the crested bird turned around'),
      move(5, 38, 0, 'the park lamp moved right'),
      recolor(13, '#6c4bd8', '#ffd166', 'the balloon turned violet'),
      resize(10, 0.66, 'the toadstool shrank'),
      reletter(12, '7', 'the park sign now reads 7'),
      variant(6, 'the bench cat gained a bow tie'),
      extra(S('butterfly', 250, 196, 0.85, '#e07f13', '#ffd166', { z: 6 }), 'a late butterfly arrived'),
    ],
  },
  {
    name: 'Rainy Street', sub: 'Puddles, lamplight and one dry cat', tier: 'Master',
    seed: 103, sky: ['#5e7aa8', '#8aa8c8', '#b8cfe4'], back: 'city',
    backCol: '#6b84a8', backCol2: '#546e92', groundY: 322, rain: true,
    ground: ['#7a94b8', '#546e92'], groundKind: 'water',
    sprites: [
      S('cloud', 130, 62, 1.15, '#e8eef6', '#e8eef6', { z: 1 }),
      S('cloud', 400, 48, 0.95, '#dbe6f2', '#dbe6f2', { z: 1 }),
      S('house', 104, 348, 1.05, '#ffe3ec', '#8a4a6b', { z: 4, v: 1 }),
      S('house', 456, 352, 1.1, '#d6ecff', '#3d5a80', { z: 4, v: 1 }),
      S('umbrella', 280, 286, 1.1, '#ffd166', '#fff6e8', { z: 6 }),
      S('kid', 280, 404, 0.95, '#ff5d73', '#3d348b', { z: 7 }),
      S('lamp', 176, 402, 1.0, '#ffb340', '#2c3e57', { z: 7 }),
      S('lamp', 392, 402, 1.0, '#ffb340', '#2c3e57', { z: 7 }),
      S('cat', 96, 404, 0.95, '#3d348b', '#1c1445', { z: 7 }),
      S('fish', 478, 398, 0.85, '#6c9bff', '#3d348b', { z: 7 }),
      S('bird', 330, 118, 0.8, '#546e92', '#33455e', { z: 2 }),
      S('sign', 512, 272, 0.8, '#fff6e8', '#3d5a80', { z: 6, v: '☂' }),
      S('flower', 44, 406, 0.9, '#b388ff', '#fff6e8', { z: 7 }),
    ],
    diffs: [
      recolor(4, '#18b7a6', '#fff6e8', 'the umbrella turned teal'),
      hide(10, 'the rain bird sheltered elsewhere'),
      flip(9, 'the puddle fish swims the other way'),
      move(6, -34, 0, 'the left lamp slid toward the house'),
      reletter(11, '☀', 'the sign promises sunshine now'),
      resize(12, 1.5, 'the street flower grew in the rain'),
      variant(8, 'the dry cat gained a bow tie'),
      recolor(3, '#ffe9c4', '#b06a00', 'the blue house turned honey'),
      extra(S('balloon', 196, 168, 0.7, '#ff5d73', '#ffd166', { z: 3 }), 'a runaway balloon in the rain'),
    ],
  },
  {
    name: 'Festival Finale', sub: 'Every lantern lit for the last dance', tier: 'Master',
    seed: 109, sky: ['#2b1454', '#5e2a7a', '#a83a6b'], back: 'city',
    backCol: '#3d2166', backCol2: '#331a57', groundY: 330, night: true, fireflies: true,
    ground: ['#6b3a7a', '#47265e'], groundKind: 'path',
    sprites: [
      S('moon', 70, 70, 0.95, '#fdf6d8', '#5e2a7a', { z: 0 }),
      S('lantern', 150, 120, 0.95, '#ff5d73', '#8a2b3d', { z: 4 }),
      S('lantern', 262, 92, 0.85, '#ffd166', '#b06a00', { z: 4 }),
      S('lantern', 374, 120, 0.95, '#18b7a6', '#0e6b5e', { z: 4 }),
      S('lantern', 478, 88, 0.8, '#b388ff', '#5e3a9e', { z: 4 }),
      S('house', 104, 360, 1.0, '#ffe3ec', '#a83a6b', { z: 4, v: 1 }),
      S('house', 456, 364, 1.05, '#fff1d6', '#c25e1e', { z: 4, v: 1 }),
      S('kid', 238, 404, 1.0, '#ffd166', '#ff5d73', { z: 7 }),
      S('kid', 330, 404, 0.95, '#18b7a6', '#ffd166', { z: 7, flip: true }),
      S('cat', 168, 406, 0.95, '#ffffff', '#d8cbb2', { z: 7, v: 1 }),
      S('cake', 420, 404, 0.9, '#ff8fab', '#fff1d6', { z: 7 }),
      S('balloon', 196, 196, 0.8, '#ffd166', '#ff5d73', { z: 3 }),
      S('star', 330, 52, 0.95, '#ffe9a8', '#ffe9a8', { z: 1 }),
      S('sign', 52, 404, 0.8, '#2c2150', '#ffd166', { z: 7, v: '12' }),
      S('butterfly', 448, 212, 0.9, '#ffd166', '#ff8fab', { z: 6 }),
    ],
    diffs: [
      hide(2, 'the gold lantern went out'),
      recolor(3, '#ff8a3d', '#a3540e', 'the teal lantern turned orange'),
      flip(8, 'one dancer waves the other way'),
      variant(9, 'the festival cat lost its bow tie'),
      resize(10, 0.7, 'the festival cake shrank'),
      move(11, 36, 26, 'the gold balloon sank lower'),
      reletter(13, '21', 'the festival sign now reads 21'),
      hide(14, 'the night butterfly vanished'),
      recolor(7, '#6c4bd8', '#ff5d73', 'one dancer’s coat turned violet'),
      extra(S('star', 452, 150, 0.85, '#ffe9a8', '#ffe9a8', { z: 1 }), 'a finale star appeared'),
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

// Build the twin's sprite list by applying every difference, and report
// where each difference lives so clicks and markers can find it.
const RADII = {
  sun: 40, moon: 36, cloud: 52, star: 24, bird: 34, tree: 56, pine: 52,
  house: 62, lamp: 46, cat: 36, kid: 52, balloon: 40, flower: 34, boat: 60,
  sign: 44, lantern: 40, mushroom: 38, butterfly: 34, fish: 38,
  umbrella: 62, rocket: 62, tent: 64, snowman: 52, stall: 62, ferris: 96, cake: 52,
};
const CENTRE_LIFT = {
  tree: 58, pine: 58, house: 52, lamp: 48, kid: 58, sign: 52, stall: 58,
  ferris: 104, snowman: 56, tent: 38, umbrella: 22, flower: 24, mushroom: 26,
  cake: 40, cat: 24, boat: 26, rocket: 6, lantern: 0,
};

export function buildTwin(scene) {
  const sprites = scene.sprites.map((s) => ({ ...s }));
  const spots = scene.diffs.map((diff) => {
    if (diff.k === 'extra') {
      sprites.push({ ...diff.sprite });
      const sp = diff.sprite;
      return { x: sp.x, y: sp.y - (CENTRE_LIFT[sp.t] || 0) * sp.s, r: (RADII[sp.t] || 36) * sp.s, label: diff.label };
    }
    const target = sprites[diff.i];
    const base = scene.sprites[diff.i];
    if (diff.k === 'hide') target.hidden = true;
    if (diff.k === 'color') { target.c = diff.c; if (diff.d) target.d = diff.d; }
    if (diff.k === 'size') target.s = base.s * diff.f;
    if (diff.k === 'move') { target.x = base.x + diff.dx; target.y = base.y + diff.dy; }
    if (diff.k === 'flip') target.flip = !base.flip;
    if (diff.k === 'variant') target.v = base.v ? 0 : 1;
    if (diff.k === 'letter') target.v = diff.v;
    const cx = diff.k === 'move' ? base.x + diff.dx / 2 : base.x;
    const cy = (diff.k === 'move' ? base.y + diff.dy / 2 : base.y) - (CENTRE_LIFT[base.t] || 0) * base.s;
    return { x: cx, y: cy, r: Math.max(30, (RADII[base.t] || 36) * base.s * 0.82), label: diff.label };
  });
  return { sprites: sprites.filter((s) => !s.hidden), spots };
}
