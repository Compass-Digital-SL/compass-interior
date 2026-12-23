import type { PhotoName } from './photos';
import type { PlanId } from './plans';

// Every project here is an illustrative concept. Replace with real, permitted projects when available.
export interface Project {
  slug: string; title: string; filters: string[]; category: string; setting: string; size: string;
  summary: string; hero: PhotoName; shape: 'wide' | 'tall'; tone: 'light' | 'dark'; focus?: string; accent: string;
  brief: string; concept: [string, string]; planning: string; plan: PlanId; notes: [string, string, string];
  finishes: { code: string; name: string; where: string; hex: string }[];
  lighting: string; furniture: string; scope: string[]; gallery: PhotoName[]; related: string[];
}

export const filters = ['Residential', 'Commercial', 'Hospitality', 'Kitchens', 'Bedrooms', 'Offices', 'Retail'] as const;

export const projects: Project[] = [
  {
    slug: 'courtyard-house', title: 'Courtyard House', filters: ['Residential'], category: 'Residential', setting: 'Family house, city plot', size: 'Living, court and stair',
    summary: 'A living room that borrows its light, air and view from a small planted court.',
    hero: 'court-living', shape: 'wide', tone: 'dark', accent: '#8a4a34',
    brief: 'A family house on a tight plot, with neighbours close on both sides. The living room needed daylight and privacy at once, and somewhere to keep a great many books.',
    concept: ['Turn the house inward. The best view on the plot is a tree the family plants for themselves.', 'Shelving becomes the wall between living room and court. Where a solid wall would block the light, an open timber grid lets it through and still gives the sofa something to sit against.'],
    planning: 'The court sits in the middle, so the living room, hall and stair all look at the same tree.', plan: 'court',
    notes: ['Open shelving divides the living room from the court without closing it.', 'The planted court brings light to three spaces at once.', 'The stair climbs beside the court, so the walk upstairs has a view.'],
    finishes: [
      { code: 'T-01', name: 'Red-brown timber boards', where: 'Living room wall, shelving', hex: '#6f3b2c' },
      { code: 'S-01', name: 'Exposed brick', where: 'Court walls', hex: '#9a5a41' },
      { code: 'P-01', name: 'Polished cream tile', where: 'Floors', hex: '#e4dccb' },
      { code: 'C-01', name: 'Soft white paint', where: 'Columns, ceiling', hex: '#efede6' },
    ],
    lighting: 'A concealed strip washes down the timber wall in the evening. By day the court does the work.',
    furniture: 'One long white sofa keeps the room simple. The shelves carry the colour.',
    scope: ['Space planning', 'Material selection', 'Lighting positions', 'Furniture selection'],
    gallery: ['court-screen', 'court-garden', 'court-stair'], related: ['coast-house', 'walnut-apartment', 'moss-and-glass-office'],
  },
  {
    slug: 'coast-house', title: 'Coast House', filters: ['Residential'], category: 'Residential', setting: 'Holiday house near the sea', size: 'Living, bedroom and veranda',
    summary: 'Cane, linen and one very tall curtain, for a house that spends its days open to the breeze.',
    hero: 'coast-living', shape: 'tall', tone: 'dark', accent: '#3f5a4c',
    brief: 'A house used by one family most weekends and by guests the rest of the time. It had to feel relaxed, cope with sand and salt, and not lean on seashells to say it was by the sea.',
    concept: ['Let height be the luxury. A single sheer curtain runs the full height of the room and turns harsh light soft.', 'Everything below it stays low and light enough to move: cane chairs, a slatted bench, a table you can put wet glasses on.'],
    planning: 'Seating faces inward for conversation. The route from front door to veranda passes behind it, so nobody walks through a chat with wet feet.', plan: 'coast',
    notes: ['The path from door to veranda stays clear of the seating.', 'The curtain wall filters low sun across the whole room.', 'The veranda bar serves the pool and the kitchen.'],
    finishes: [
      { code: 'T-02', name: 'Oiled hardwood', where: 'Door, chairs, ceiling', hex: '#8b5230' },
      { code: 'F-01', name: 'Sheer white linen', where: 'Full-height curtains', hex: '#eceae6' },
      { code: 'F-02', name: 'Palm green cotton', where: 'Seat cushions', hex: '#3f5a4c' },
      { code: 'S-02', name: 'Sand-coloured cement', where: 'Floors', hex: '#b9a591' },
    ],
    lighting: 'Woven pendants hang in a loose cluster and throw a patterned glow after dark.',
    furniture: 'Cane backs let air through, which matters more here than deep upholstery.',
    scope: ['Space planning', 'Furniture and fabric selection', 'Lighting concept', 'Veranda layout'],
    gallery: ['coast-chairs', 'coast-lights', 'coast-table', 'coast-veranda', 'coast-bedroom', 'coast-door'], related: ['courtyard-house', 'quiet-bedroom', 'batten-cafe'],
  },
  {
    slug: 'walnut-apartment', title: 'Walnut Apartment', filters: ['Residential', 'Kitchens'], category: 'Residential', setting: 'Two-bedroom city apartment', size: 'Hall, kitchen, dining and living',
    summary: 'One open room asked to be four, held together by timber and a careful plan.',
    hero: 'walnut-living', shape: 'wide', tone: 'dark', accent: '#5f6136',
    brief: 'A couple who cook together most nights and work from home twice a week. They wanted an open plan without seeing the front door from the sofa or the washing-up from the table.',
    concept: ['Zones are made with objects rather than walls. A ribbed glass screen shields the hall, and the island and dining table join into one long piece.', 'Walnut runs through every zone, so the eye reads a single room even as its uses change.'],
    planning: 'Hall, table, kitchen and sofa sit in order from door to window. The noisiest activities stay nearest the door.', plan: 'walnut',
    notes: ['The ribbed glass screen hides the hall and passes its light on.', 'Island and table form one line, for cooking on one side and sitting on the other.', 'The sofa takes the window and turns its back on nothing.'],
    finishes: [
      { code: 'T-03', name: 'Walnut veneer', where: 'Base units, tall cupboards', hex: '#5d4032' },
      { code: 'T-04', name: 'Oak herringbone', where: 'Floors', hex: '#b48f68' },
      { code: 'S-03', name: 'Warm terrazzo', where: 'Worktop, island', hex: '#cfc4b2' },
      { code: 'F-03', name: 'Olive velvet', where: 'Sofa', hex: '#5f6136' },
    ],
    lighting: 'Three pleated pendants mark the table. An arched lamp does the same for the sofa, so each zone can be lit alone.',
    furniture: 'Black chairs are light enough to lift, and slim enough to see past.',
    scope: ['Space planning', 'Kitchen layout', 'Material selection', 'Furniture and lighting selection'],
    gallery: ['walnut-dining', 'walnut-kitchen', 'walnut-hall', 'walnut-counter', 'walnut-open', 'walnut-sofa'], related: ['dark-kitchen', 'quiet-bedroom', 'courtyard-house'],
  },
  {
    slug: 'dark-kitchen', title: 'Dark Kitchen', filters: ['Residential', 'Kitchens'], category: 'Kitchen', setting: 'Family house, garden side', size: 'Kitchen and breakfast bar',
    summary: 'A black kitchen that stays bright, because the black is only where the work happens.',
    hero: 'dark-room', shape: 'wide', tone: 'dark', focus: '50% 40%', accent: '#c79a63',
    brief: 'The owner wanted a black kitchen and had been told it would feel like a cave. The room faces the garden and gets strong afternoon sun.',
    concept: ['Keep the shell pale and set the black inside it, like a drawer lined in dark felt.', 'An oak frame surrounds the working wall and marks where the kitchen stops and the room begins.'],
    planning: 'Cooking, washing and serving sit within a few steps. The island takes guests on the garden side, out of the cook’s way.', plan: 'kitchen',
    notes: ['The working wall is recessed inside an oak frame.', 'The aisle is wide enough for two people to pass with an oven open.', 'Stools face the cook, with the garden to one side.'],
    finishes: [
      { code: 'T-05', name: 'Natural oak', where: 'Tall cupboards, frame', hex: '#c79a63' },
      { code: 'S-04', name: 'Black flecked stone', where: 'Worktops', hex: '#24221f' },
      { code: 'C-02', name: 'Matt black lacquer', where: 'Cabinet fronts', hex: '#2c2a28' },
      { code: 'S-05', name: 'Pale stone tile', where: 'Floor', hex: '#d6cbb9' },
    ],
    lighting: 'One slim bar of light over the island. Slatted blinds manage the afternoon sun.',
    furniture: 'Tan stools warm the black and stop the island looking like a monolith.',
    scope: ['Kitchen layout', 'Material selection', 'Lighting positions'],
    gallery: ['dark-island', 'dark-sink', 'dark-top', 'dark-stone'], related: ['walnut-apartment', 'quiet-bedroom', 'batten-cafe'],
  },
  {
    slug: 'quiet-bedroom', title: 'Quiet Bedroom', filters: ['Residential', 'Bedrooms'], category: 'Bedroom', setting: 'Apartment, street side', size: 'Bedroom and dressing corner',
    summary: 'A room tuned for the first and last ten minutes of the day.',
    hero: 'bed-front', shape: 'tall', tone: 'dark', accent: '#6b6348',
    brief: 'A bedroom on a street that wakes early. The owners asked for quiet, better reading light and a place to get ready that was not the edge of the bed.',
    concept: ['Soft things do the acoustic work: a padded bed, a large rug and curtains that run wall to wall.', 'The window becomes the dressing corner, because daylight is the best mirror light there is.'],
    planning: 'The bed takes the wall furthest from the street. Both sides have a shelf, a switch and a lamp of their own.', plan: 'bedroom',
    notes: ['The bed sits on the quietest wall.', 'The dressing table uses the window for light.', 'Curtains cover the whole wall, so the room goes properly dark.'],
    finishes: [
      { code: 'F-04', name: 'Oatmeal weave', where: 'Bed and headboard', hex: '#c9bfb0' },
      { code: 'F-05', name: 'Olive blackout curtain', where: 'Window wall', hex: '#5a5440' },
      { code: 'T-03', name: 'Walnut veneer', where: 'Bedside shelves, desk', hex: '#5d4032' },
      { code: 'W-01', name: 'Combed plaster', where: 'Bed wall', hex: '#d8d0c4' },
    ],
    lighting: 'Three layers: a hidden strip at the curtain, a globe at each side and a small lamp that points only at the page.',
    furniture: 'Shelves hang from the wall, which leaves the floor clear and the room feeling wider.',
    scope: ['Space planning', 'Fabric selection', 'Lighting concept', 'Furniture selection'],
    gallery: ['bed-shelf', 'bed-dressing', 'bed-side', 'bed-art'], related: ['walnut-apartment', 'coast-house', 'dark-kitchen'],
  },
  {
    slug: 'moss-and-glass-office', title: 'Moss and Glass Office', filters: ['Commercial', 'Offices'], category: 'Office', setting: 'Single floor, open shell', size: 'Lounge, desks and meeting rooms',
    summary: 'An office with places to be loud, places to be quiet and a clear line between them.',
    hero: 'office-moss', shape: 'wide', tone: 'light', accent: '#b5604f',
    brief: 'A growing team in an open concrete floor. Calls were taken in corridors and visitors were met at somebody’s desk. The new layout needed private rooms without losing daylight.',
    concept: ['Meeting rooms are glass boxes set in from the windows, so daylight passes through them to the desks.', 'A planted stone wall gives visitors something to arrive at and softens the sound of a hard room.'],
    planning: 'Public, shared and quiet areas run in that order from the entrance. You can tell how to behave by how far in you are.', plan: 'office',
    notes: ['Visitors are met at the planted wall, away from the desks.', 'Meeting rooms stand between the lounge and the desks and block sound.', 'Desks take the long window side.'],
    finishes: [
      { code: 'S-06', name: 'Veined grey stone', where: 'Planted wall', hex: '#8f8b84' },
      { code: 'G-01', name: 'Framed clear glass', where: 'Meeting rooms', hex: '#a9b1b0' },
      { code: 'T-06', name: 'Pale oak panels', where: 'Shelving, booths', hex: '#ae9474' },
      { code: 'F-06', name: 'Coral wool', where: 'Lounge seating', hex: '#b5604f' },
    ],
    lighting: 'Linear fittings follow the desks. Ring pendants signal the lounge from across the floor.',
    furniture: 'Curved seats in one strong colour make the lounge easy to find and hard to mistake for a workstation.',
    scope: ['Space planning', 'Zoning', 'Material selection', 'Furniture selection'],
    gallery: ['office-desks', 'office-lounge', 'office-meeting', 'office-board'], related: ['cream-boutique', 'batten-cafe', 'courtyard-house'],
  },
  {
    slug: 'batten-cafe', title: 'Batten Café', filters: ['Commercial', 'Hospitality'], category: 'Hospitality', setting: 'Street-front café', size: 'Seating area',
    summary: 'One long wall does everything: backrest, lamp, acoustic panel and the picture people take.',
    hero: 'cafe-wall', shape: 'wide', tone: 'light', accent: '#b98552',
    brief: 'A narrow café with a modest budget and hard, noisy surfaces. The seating had to work for one person with a laptop at nine and two couples at seven.',
    concept: ['Spend on one wall and keep the rest dark and simple.', 'Timber battens break up sound, and light grazing down them gives the room its mood without a single picture.'],
    planning: 'A continuous bench fits more people than loose chairs, and small round tables can be pushed together in seconds.', plan: 'cafe',
    notes: ['The bench runs the full length of the feature wall.', 'Round tables leave no corners to squeeze past.', 'A clear path runs from the door to the counter.'],
    finishes: [
      { code: 'T-07', name: 'Oak battens', where: 'Feature wall', hex: '#b98552' },
      { code: 'F-07', name: 'Dark brown leather', where: 'Bench', hex: '#3a2a22' },
      { code: 'C-03', name: 'Bottle green paint', where: 'Ceiling, side walls', hex: '#1f2b27' },
      { code: 'T-08', name: 'Stained ash', where: 'Tables, chairs', hex: '#8a5636' },
    ],
    lighting: 'Spotlights set close to the wall make scallops of light down the timber. Tables stay dim enough for evening.',
    furniture: 'Chairs are plain timber and easy to repair, which is what a café needs from a chair.',
    scope: ['Seating layout', 'Material selection', 'Lighting concept'],
    gallery: ['cafe-bench'], related: ['cream-boutique', 'dark-kitchen', 'moss-and-glass-office'],
  },
  {
    slug: 'cream-boutique', title: 'Cream Boutique', filters: ['Commercial', 'Retail'], category: 'Retail', setting: 'Ground-floor shop unit', size: 'Shop floor',
    summary: 'A small shop that lets the clothes be the only colour in the room.',
    hero: 'shop-rail', shape: 'tall', tone: 'dark', accent: '#8d8579',
    brief: 'A clothing label opening its first shop, in a unit with a concrete column in the worst possible place. Stock changes monthly, so the display had to change with it.',
    concept: ['Leave the column raw and hang glass shelves around it. The obstacle becomes the display people walk to first.', 'Everything else is cream, so each new collection resets the look of the shop.'],
    planning: 'Rails follow the walls and the centre stays open. There is a soft seat near the counter, for the person who came along.', plan: 'shop',
    notes: ['The concrete column carries glass shelves for small pieces.', 'Rails line the walls and leave the middle free.', 'Seating by the counter keeps companions comfortable.'],
    finishes: [
      { code: 'S-07', name: 'Raw concrete', where: 'Existing column', hex: '#a39a8d' },
      { code: 'C-04', name: 'Warm cream paint', where: 'Walls, joinery', hex: '#efe6da' },
      { code: 'G-02', name: 'Clear glass', where: 'Column shelves', hex: '#c9d3d0' },
      { code: 'F-08', name: 'Brown wool bouclé', where: 'Armchairs', hex: '#7d6a58' },
    ],
    lighting: 'Large globes give an even, flattering light, which matters most near a mirror.',
    furniture: 'Rounded plinths and chairs offset the straight lines of the rails.',
    scope: ['Shop layout', 'Display planning', 'Material selection'],
    gallery: ['shop-counter', 'shop-shelves'], related: ['batten-cafe', 'moss-and-glass-office', 'walnut-apartment'],
  },
];

export const number = (p: Project) => String(projects.indexOf(p) + 1).padStart(2, '0');
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
