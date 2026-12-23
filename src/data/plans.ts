// Plan drawings in centimetres. Schematic and drawn for each concept; they are not surveys of the rooms photographed.
export type Fill = 'oak' | 'walnut' | 'sage' | 'stone' | 'dark' | 'green' | 'rug' | 'none';
export type Item =
  | { t: 'rect' | 'cab' | 'glass' | 'stair' | 'screen' | 'rug'; x: number; y: number; w: number; h: number; f?: Fill; r?: number }
  | { t: 'sofa' | 'bed'; x: number; y: number; w: number; h: number; d: 'n' | 's' | 'e' | 'w'; f?: Fill }
  | { t: 'circle' | 'plant'; x: number; y: number; r: number; f?: Fill }
  | { t: 'chair'; x: number; y: number; d: 'n' | 's' | 'e' | 'w'; s?: number; f?: Fill };
export interface Plan {
  label: string; w: number; h: number; walls: [number, number, number, number][]; windows: [number, number, number, number][];
  /** x, y of the hinge, opening size, direction along the wall, swing direction */
  doors: { x: number; y: number; along: [number, number]; swing: [number, number] }[];
  items: Item[]; route: string; notes: [number, number][]; zones?: { x: number; y: number; rx: number; ry: number; name: string }[];
}
const box = (w: number, h: number): Plan['walls'] => [[0, 0, w, 0], [w, 0, w, h], [w, h, 0, h], [0, h, 0, 0]];

export const plans = {
  court: {
    label: 'Plan of a living room and stair either side of a planted court', w: 1100, h: 760,
    walls: [...box(1100, 760), [560, 0, 560, 110], [560, 640, 560, 760], [820, 0, 820, 500]],
    windows: [[0, 240, 0, 560], [140, 760, 420, 760]],
    doors: [{ x: 1010, y: 760, along: [-100, 0], swing: [0, -100] }],
    items: [
      { t: 'rug', x: 110, y: 130, w: 340, h: 260 }, { t: 'sofa', x: 120, y: 40, w: 320, h: 100, d: 'n', f: 'stone' }, { t: 'rect', x: 200, y: 215, w: 160, h: 80, f: 'oak' },
      { t: 'chair', x: 160, y: 350, d: 's', s: 70, f: 'sage' }, { t: 'chair', x: 330, y: 350, d: 's', s: 70, f: 'sage' },
      { t: 'cab', x: 14, y: 20, w: 36, h: 200, f: 'walnut' }, { t: 'screen', x: 545, y: 110, w: 30, h: 530, f: 'walnut' },
      { t: 'plant', x: 690, y: 210, r: 92, f: 'green' }, { t: 'plant', x: 630, y: 420, r: 34, f: 'green' }, { t: 'plant', x: 765, y: 400, r: 42, f: 'green' }, { t: 'glass', x: 575, y: 492, w: 240, h: 12 },
      { t: 'stair', x: 890, y: 40, w: 170, h: 400, f: 'stone' }, { t: 'rect', x: 80, y: 620, w: 220, h: 80, f: 'oak' }, { t: 'chair', x: 115, y: 565, d: 'n', s: 48 }, { t: 'chair', x: 215, y: 565, d: 'n', s: 48 },
    ],
    route: 'M960 740C950 640 880 590 760 580S600 560 500 540 420 480 400 440', notes: [[560, 330], [690, 210], [975, 240]],
  },
  coast: {
    label: 'Plan of a double-height living room opening to a veranda', w: 1100, h: 760,
    walls: [[0, 0, 780, 0], [780, 0, 780, 760], [780, 760, 0, 760], [0, 760, 0, 0]], windows: [[60, 0, 700, 0], [780, 200, 780, 620]],
    doors: [{ x: 0, y: 700, along: [0, -120], swing: [120, 0] }],
    items: [
      { t: 'rug', x: 150, y: 90, w: 470, h: 380 }, { t: 'sofa', x: 500, y: 130, w: 105, h: 300, d: 'e', f: 'stone' }, { t: 'rect', x: 330, y: 200, w: 120, h: 150, f: 'none' }, { t: 'circle', x: 280, y: 180, r: 45, f: 'oak' },
      { t: 'chair', x: 175, y: 200, d: 'w', s: 75, f: 'green' }, { t: 'chair', x: 175, y: 300, d: 'w', s: 75, f: 'green' }, { t: 'rect', x: 290, y: 400, w: 190, h: 50, f: 'oak' }, { t: 'plant', x: 560, y: 90, r: 34, f: 'green' },
      { t: 'rect', x: 860, y: 250, w: 70, h: 300, f: 'stone' }, { t: 'chair', x: 945, y: 270, d: 'e', s: 44 }, { t: 'chair', x: 945, y: 345, d: 'e', s: 44 }, { t: 'chair', x: 945, y: 420, d: 'e', s: 44 }, { t: 'chair', x: 945, y: 495, d: 'e', s: 44 },
      { t: 'screen', x: 790, y: 12, w: 290, h: 26, f: 'oak' }, { t: 'screen', x: 790, y: 722, w: 290, h: 26, f: 'oak' }, { t: 'plant', x: 1040, y: 130, r: 60, f: 'green' }, { t: 'plant', x: 1050, y: 660, r: 52, f: 'green' },
    ],
    route: 'M40 640C240 590 460 560 640 550S800 600 900 620', notes: [[420, 570], [380, 0], [895, 400]],
  },
  walnut: {
    label: 'Plan of an open apartment: hall, kitchen, dining and living in one line', w: 1100, h: 700,
    walls: [...box(1100, 700), [250, 0, 250, 90]], windows: [[1100, 90, 1100, 610], [760, 700, 980, 700]],
    doors: [{ x: 0, y: 260, along: [0, 100], swing: [100, 0] }],
    items: [
      { t: 'rect', x: 14, y: 14, w: 222, h: 60, f: 'walnut' }, { t: 'glass', x: 244, y: 90, w: 12, h: 330 }, { t: 'rect', x: 60, y: 440, w: 130, h: 42, f: 'oak' },
      { t: 'rect', x: 270, y: 14, w: 430, h: 62, f: 'walnut' }, { t: 'cab', x: 700, y: 14, w: 130, h: 70, f: 'walnut' }, { t: 'rect', x: 610, y: 190, w: 90, h: 180, f: 'stone' }, { t: 'rect', x: 400, y: 230, w: 210, h: 100, f: 'oak' },
      { t: 'chair', x: 420, y: 172, d: 'n', s: 48, f: 'dark' }, { t: 'chair', x: 510, y: 172, d: 'n', s: 48, f: 'dark' }, { t: 'chair', x: 420, y: 340, d: 's', s: 48, f: 'dark' }, { t: 'chair', x: 510, y: 340, d: 's', s: 48, f: 'dark' },
      { t: 'rug', x: 720, y: 400, w: 330, h: 220 }, { t: 'sofa', x: 700, y: 580, w: 330, h: 100, d: 's', f: 'green' }, { t: 'sofa', x: 940, y: 440, w: 100, h: 150, d: 'e', f: 'green' }, { t: 'circle', x: 830, y: 505, r: 42, f: 'dark' },
    ],
    route: 'M60 310C160 340 200 520 330 520S600 470 690 460', notes: [[250, 270], [610, 280], [860, 630]],
    zones: [{ x: 130, y: 350, rx: 105, ry: 270, name: 'Arrive' }, { x: 520, y: 210, rx: 250, ry: 175, name: 'Cook and eat' }, { x: 870, y: 510, rx: 200, ry: 160, name: 'Rest' }],
  },
  kitchen: {
    label: 'Plan of a kitchen with a recessed working wall and an island', w: 900, h: 700,
    walls: [...box(900, 700), [900, 130, 780, 130], [900, 590, 780, 590]], windows: [[0, 60, 0, 640]],
    doors: [{ x: 420, y: 700, along: [110, 0], swing: [0, -110] }],
    items: [
      { t: 'rect', x: 800, y: 142, w: 88, h: 436, f: 'dark' }, { t: 'rect', x: 820, y: 330, w: 50, h: 70, f: 'none' }, { t: 'cab', x: 780, y: 14, w: 108, h: 104, f: 'oak' }, { t: 'cab', x: 780, y: 602, w: 108, h: 86, f: 'oak' },
      { t: 'rect', x: 450, y: 170, w: 130, h: 340, f: 'dark' }, { t: 'chair', x: 380, y: 200, d: 'w', s: 52, f: 'oak' }, { t: 'chair', x: 380, y: 310, d: 'w', s: 52, f: 'oak' }, { t: 'chair', x: 380, y: 420, d: 'w', s: 52, f: 'oak' },
      { t: 'rect', x: 80, y: 230, w: 110, h: 220, f: 'oak' }, { t: 'chair', x: 110, y: 170, d: 'n', s: 48 }, { t: 'chair', x: 110, y: 462, d: 's', s: 48 }, { t: 'chair', x: 200, y: 270, d: 'e', s: 48 }, { t: 'chair', x: 200, y: 360, d: 'e', s: 48 },
    ],
    route: 'M480 670C520 610 640 600 690 520S690 260 690 180', notes: [[845, 250], [690, 340], [406, 330]],
  },
  bedroom: {
    label: 'Plan of a bedroom with a dressing table at the window', w: 860, h: 660,
    walls: box(860, 660), windows: [[860, 90, 860, 570]], doors: [{ x: 100, y: 660, along: [95, 0], swing: [0, -95] }],
    items: [
      { t: 'rug', x: 130, y: 190, w: 420, h: 330 }, { t: 'bed', x: 240, y: 16, w: 200, h: 240, d: 'n', f: 'stone' }, { t: 'rect', x: 170, y: 20, w: 60, h: 42, f: 'walnut' }, { t: 'rect', x: 450, y: 20, w: 60, h: 42, f: 'walnut' },
      { t: 'rect', x: 780, y: 240, w: 55, h: 150, f: 'walnut' }, { t: 'circle', x: 735, y: 315, r: 26, f: 'stone' }, { t: 'cab', x: 14, y: 140, w: 62, h: 330, f: 'oak' }, { t: 'screen', x: 832, y: 20, w: 14, h: 60, f: 'sage' }, { t: 'screen', x: 832, y: 580, w: 14, h: 60, f: 'sage' },
      { t: 'chair', x: 640, y: 540, d: 's', s: 74, f: 'sage' },
    ],
    route: 'M150 630C170 540 200 480 160 380S150 260 170 160', notes: [[340, 130], [805, 440], [846, 110]],
  },
  office: {
    label: 'Plan of an office floor with lounge, glass meeting rooms and desks', w: 1200, h: 720,
    walls: box(1200, 720), windows: [[520, 720, 1150, 720], [1200, 80, 1200, 640]], doors: [{ x: 0, y: 420, along: [0, 120], swing: [120, 0] }],
    items: [
      { t: 'rect', x: 14, y: 12, w: 380, h: 36, f: 'green' }, { t: 'sofa', x: 90, y: 90, w: 230, h: 90, d: 'n', f: 'walnut' }, { t: 'circle', x: 200, y: 240, r: 38, f: 'stone' }, { t: 'chair', x: 300, y: 240, d: 'e', s: 74, f: 'walnut' },
      { t: 'glass', x: 470, y: 12, w: 12, h: 300 }, { t: 'glass', x: 470, y: 300, w: 330, h: 12 }, { t: 'glass', x: 790, y: 12, w: 12, h: 300 }, { t: 'rect', x: 550, y: 100, w: 170, h: 100, f: 'oak', r: 50 },
      ...[560, 620, 680].flatMap((x) => [{ t: 'chair', x: x - 10, y: 46, d: 'n', s: 42 } as Item, { t: 'chair', x: x - 10, y: 210, d: 's', s: 42 } as Item]),
      { t: 'glass', x: 1080, y: 12, w: 12, h: 300 }, { t: 'glass', x: 800, y: 300, w: 290, h: 12 }, { t: 'rect', x: 860, y: 100, w: 160, h: 90, f: 'oak' }, { t: 'chair', x: 885, y: 50, d: 'n', s: 42 }, { t: 'chair', x: 950, y: 50, d: 'n', s: 42 }, { t: 'chair', x: 885, y: 200, d: 's', s: 42 }, { t: 'chair', x: 950, y: 200, d: 's', s: 42 },
      ...[540, 700, 860, 1020].flatMap((x) => [{ t: 'rect', x, y: 500, w: 140, h: 70, f: 'oak' } as Item, { t: 'rect', x, y: 570, w: 140, h: 70, f: 'oak' } as Item, { t: 'chair', x: x + 48, y: 450, d: 'n', s: 44, f: 'dark' } as Item, { t: 'chair', x: x + 48, y: 646, d: 's', s: 44, f: 'dark' } as Item]),
    ],
    route: 'M50 480C160 470 220 420 220 330M120 480C260 480 360 400 480 400S900 400 1120 390', notes: [[240, 30], [636, 306], [840, 536]],
  },
  cafe: {
    label: 'Plan of a narrow café with a bench along one wall', w: 1200, h: 560,
    walls: box(1200, 560), windows: [[1200, 60, 1200, 330], [900, 560, 1140, 560]], doors: [{ x: 1200, y: 500, along: [0, -110], swing: [-110, 0] }],
    items: [
      { t: 'screen', x: 200, y: 12, w: 900, h: 14, f: 'oak' }, { t: 'sofa', x: 200, y: 28, w: 900, h: 66, d: 'n', f: 'dark' },
      ...[260, 400, 540, 680, 820, 960].flatMap((x) => [{ t: 'circle', x: x + 30, y: 145, r: 36, f: 'oak' } as Item, { t: 'chair', x: x + 7, y: 192, d: 's', s: 46, f: 'oak' } as Item]),
      { t: 'rect', x: 20, y: 60, w: 70, h: 400, f: 'walnut' }, { t: 'rect', x: 130, y: 330, w: 60, h: 200, f: 'stone' }, { t: 'rect', x: 480, y: 486, w: 330, h: 48, f: 'oak' },
      ...[500, 580, 660, 740].map((x) => ({ t: 'chair', x, y: 434, d: 'n', s: 44 } as Item)),
    ],
    route: 'M1150 440C1000 350 800 330 600 330S320 330 215 420', notes: [[420, 62], [710, 145], [560, 330]],
  },
  shop: {
    label: 'Plan of a small shop with rails on the walls and a central column', w: 900, h: 680,
    walls: box(900, 680), windows: [[60, 680, 330, 680], [560, 680, 840, 680]], doors: [{ x: 395, y: 680, along: [105, 0], swing: [0, -105] }],
    items: [
      { t: 'screen', x: 24, y: 80, w: 44, h: 460, f: 'oak' }, { t: 'screen', x: 120, y: 24, w: 360, h: 44, f: 'oak' }, { t: 'rect', x: 330, y: 260, w: 76, h: 76, f: 'dark' }, { t: 'glass', x: 260, y: 294, w: 70, h: 10 }, { t: 'glass', x: 406, y: 294, w: 70, h: 10 }, { t: 'glass', x: 363, y: 190, w: 10, h: 70 },
      { t: 'rect', x: 640, y: 90, w: 80, h: 260, f: 'stone' }, { t: 'cab', x: 830, y: 60, w: 56, h: 330, f: 'none' }, { t: 'chair', x: 600, y: 430, d: 'w', s: 84, f: 'walnut' }, { t: 'chair', x: 730, y: 470, d: 'e', s: 84, f: 'walnut' }, { t: 'circle', x: 700, y: 440, r: 24, f: 'oak' }, { t: 'circle', x: 180, y: 560, r: 44, f: 'none' },
    ],
    route: 'M445 640C440 560 480 480 500 400S480 160 340 140 180 300 200 440', notes: [[368, 298], [46, 300], [690, 505]],
  },
} satisfies Record<string, Plan>;
export type PlanId = keyof typeof plans;
