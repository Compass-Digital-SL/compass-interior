import type { PhotoName } from './photos';
export const materials: { id: string; code: string; name: string; photo: PhotoName; feel: string; use: string }[] = [
  { id: 'timber', code: 'T', name: 'Natural timber', photo: 'mat-timber', feel: 'Warm underhand, and better with age.', use: 'Floors, wall panels, doors and cabinet fronts. In humid rooms the timber needs space to move and a finish that can be renewed.' },
  { id: 'stone', code: 'S', name: 'Stone', photo: 'mat-stone', feel: 'Cool, heavy and slightly uneven.', use: 'Entrance floors, bathrooms and verandas. A honed or tumbled face gives more grip than a polished one.' },
  { id: 'marble', code: 'M', name: 'Marble', photo: 'mat-marble', feel: 'Pale, veined and never the same twice.', use: 'Vanity tops, table tops and splashbacks. It marks with lime and turmeric, so we think carefully before using it on a kitchen worktop.' },
  { id: 'porcelain', code: 'P', name: 'Porcelain', photo: 'mat-porcelain', feel: 'Even, hard and easy to clean.', use: 'Busy floors, kitchens and wet areas. Large tiles mean fewer joints, and a matching grout keeps the floor quiet.' },
  { id: 'plaster', code: 'W', name: 'Textured finishes', photo: 'mat-plaster', feel: 'Soft shadows from the marks of a trowel.', use: 'Feature walls, niches and stairs. Best where light falls along the wall and hands do not.' },
  { id: 'glass', code: 'G', name: 'Glass', photo: 'mat-glass', feel: 'Lets light through and blurs the view.', use: 'Ribbed panels between a hall and a living room, office partitions and cabinet doors.' },
  { id: 'metal', code: 'B', name: 'Metal', photo: 'mat-metal', feel: 'A thin bright line in a quiet room.', use: 'Handles, trims, lamps and table legs. Near the sea, the grade and coating matter as much as the colour.' },
  { id: 'fabric', code: 'F', name: 'Fabrics', photo: 'mat-fabric', feel: 'Softens sound as well as shape.', use: 'Curtains, upholstery and cushions. We check for fading, washing and how it feels in the heat.' },
  { id: 'paint', code: 'C', name: 'Paint and wall finishes', photo: 'mat-paint', feel: 'Changes through the day as the sun moves.', use: 'Most of what you see. We test large patches on more than one wall before settling on a colour.' },
];
