export const directions = [
  'right',
  'ene',
  'upright',
  'nne',
  'up',
  'nnw',
  'upleft',
  'wnw',
  'left',
  'wsw',
  'downleft',
  'ssw',
  'down',
  'sse',
  'downright',
  'ese',
] as const
export const colors = ['pink', 'blue', 'blonde'] as const
export const frames = [
  'closed',
  'half',
  'rest',
  ...directions,
  'winkl',
  'winkr',
  'cross',
  'hearts',
  'grin',
  'shock',
  'ouch',
  'scared',
  'angry',
  'scrunch',
  'dizzy',
  'cry',
  'puff',
  'laugh',
  'wind',
  'sick',
  'deadpan',
  ...colors,
  'sneeze1',
  'sneeze2',
  'raised',
  'smug',
  'yawn1',
  'yawn2',
  'yawn',
  'yawn4',
  'gum2',
  'gum3',
  'gumpop',
  'snore',
  'stars',
] as const
export type Face = (typeof frames)[number]
export type Point = [number, number]
type Extras = {
  lean?: Point
  jolt?: [number, number, number, number, number]
  fly?: Point
  hand?: Point
  grip?: boolean
}
export type Step = [Face, number, number, Extras?]
export function gaze(dx: number, dy: number): Face {
  if (Math.hypot(dx, dy) < 0.13) return 'rest'
  const sector = Math.round((Math.atan2(-dy, dx) * 8) / Math.PI)
  return directions[(sector + 16) % 16]
}

export function zoneAt(x: number, y: number) {
  // The portrait tilts upwards to the viewer's right.
  const v = y + (x - 0.5) * 0.1
  if (v < 0.287 || (v < 0.425 && Math.abs(x - 0.5) > 0.184)) return 'hair'
  if (v < 0.395) return 'brow'
  if (v < 0.48 && x > 0.338 && x < 0.46) return 'eyeL'
  if (v < 0.48 && x > 0.54 && x < 0.662) return 'eyeR'
  if (Math.abs(x - 0.5) < 0.058 && v < 0.565) return 'nose'
  if (Math.abs(x - 0.5) < 0.105 && v > 0.57 && v < 0.675) return 'mouth'
  return v > 0.67 ? 'chin' : 'cheek'
}
export type Zone = ReturnType<typeof zoneAt>
export const hover: Partial<Record<Zone, Face>> = {
  eyeL: 'winkl',
  eyeR: 'winkr',
  nose: 'cross',
  mouth: 'grin',
}
export const tap = {
  brow: 'angry',
  eyeL: 'ouch',
  eyeR: 'ouch',
  mouth: 'laugh',
  cheek: 'puff',
  chin: 'laugh',
} as const

export const rotation = [
  'yawn',
  'shifty',
  'gum',
  'fly',
  'roll',
  'sneeze',
  'hair',
  'tug',
  'cross',
  'doze',
  'cheeky',
  'wow',
  'sad',
] as const

function hop(x: number, y: number, ms: number): Step {
  return [gaze(x - 0.5, y - 0.44), 40, ms, { fly: [x, y] }]
}
function grip(x: number, y: number, ms: number, face: Face, hold: boolean): Step {
  return [face, 70, ms, { hand: [x, y], grip: hold }]
}

export const acts: Record<(typeof rotation)[number], Step[]> = {
  yawn: [
    ['yawn1', 70, 240],
    ['yawn2', 70, 200],
    ['yawn', 70, 900],
    ['yawn2', 70, 130],
    ['yawn4', 70, 700],
  ],
  shifty: [
    ['left', 60, 520],
    ['right', 60, 600],
    ['left', 60, 400],
    ['rest', 60, 260],
  ],
  roll: [
    ['left', 70, 200],
    ['wnw', 50, 55],
    ['upleft', 50, 55],
    ['nnw', 50, 60],
    ['up', 50, 140],
    ['nne', 50, 60],
    ['upright', 50, 55],
    ['ene', 50, 55],
    ['right', 50, 240],
    ['rest', 70, 200],
    ['deadpan', 70, 700],
  ],
  sneeze: [
    ['sneeze1', 70, 380],
    ['half', 70, 120],
    ['sneeze1', 70, 560],
    ['sneeze2', 50, 300, { jolt: [0.5, 0.6, 0, 1.5, 0.34], lean: [0, 0.03] }],
    ['dizzy', 70, 620],
    ['rest', 70, 650],
  ],
  gum: [
    ['gum2', 70, 460],
    ['gum3', 70, 760],
    ['gumpop', 40, 1300, { jolt: [0.5, 0.63, 0, -1.1, 0.3] }],
    ['deadpan', 70, 700],
    ['laugh', 70, 700],
  ],
  doze: [
    ['half', 70, 700, { lean: [0.006, 0.006] }],
    ['closed', 70, 500, { lean: [0.012, 0.012] }],
    ['half', 70, 340],
    ['closed', 70, 1100, { lean: [0.02, 0.02] }],
    ['snore', 70, 3400, { lean: [0.03, 0.03] }],
    ['shock', 50, 650, { jolt: [0.5, 0.5, 0, -0.9, 0.3] }],
  ],
  cheeky: [
    ['winkl', 70, 340],
    ['grin', 70, 620],
  ],
  cross: [
    ['cross', 70, 800],
    ['puff', 70, 700, { jolt: [0.5, 0.6, 0, -0.25, 0.3] }],
    ['laugh', 70, 800],
  ],
  sad: [
    ['raised', 70, 500],
    ['cry', 70, 1500],
    ['rest', 70, 520],
  ],
  wow: [
    ['stars', 70, 1000],
    ['grin', 70, 640],
  ],
  hair: [
    ['pink', 70, 950],
    ['blue', 70, 850],
    ['blonde', 70, 950],
    ['rest', 70, 200],
  ],
  fly: [
    hop(0.92, 0.2, 620),
    hop(0.1, 0.32, 680),
    hop(0.9, 0.66, 640),
    hop(0.16, 0.62, 600),
    hop(0.5, 0.52, 520),
    ['cross', 70, 950, { fly: [0.5, 0.52], jolt: [0.5, 0.52, 0, 0.28, 0.05] }],
    ['up', 70, 340, { fly: [0.5, 0.3] }],
    ['deadpan', 70, 480, { fly: [0.5, 0.52] }],
    ['cross', 70, 560, { fly: [0.5, 0.52], jolt: [0.5, 0.52, 0, 0.28, 0.05] }],
    ['puff', 70, 620, { fly: [1.5, -0.35] }],
    ['smug', 70, 600],
  ],
  tug: [
    grip(0.65, 0.56, 760, 'downright', false),
    grip(0.65, 0.56, 240, 'shock', true),
    grip(0.95, 0.5, 620, 'ouch', true),
    grip(0.86, 0.56, 240, 'ouch', true),
    grip(0.98, 0.48, 240, 'ouch', true),
    grip(0.9, 0.52, 260, 'ouch', true),
    grip(1.4, 0.22, 1000, 'dizzy', false),
    ['angry', 70, 620],
  ],
}
