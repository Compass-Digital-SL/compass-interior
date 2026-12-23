import type { PhotoName } from './photos';

// The scope below follows the project brief. Confirm each service before launch.
export interface Service { slug: string; name: string; photo: PhotoName; short: string; text: string; includes: string[]; suits: string; project: string }

export const services: Service[] = [
  {
    slug: 'residential', name: 'Residential interiors', photo: 'togo', project: 'courtyard-house',
    short: 'Houses, apartments and villas, designed as a whole or one room at a time.',
    text: 'We start with how a household actually runs: who is up first, where the school bags land, which room everyone drifts to in the evening. The layout, storage and finishes follow from that.',
    includes: ['Living and dining rooms', 'Kitchens', 'Bedrooms and dressing areas', 'Storage planning', 'Furniture, fabric and lighting selection'],
    suits: 'Homeowners building, moving in or tired of working around a room that never quite fits.',
  },
  {
    slug: 'commercial', name: 'Commercial interiors', photo: 'reception', project: 'moss-and-glass-office',
    short: 'Offices, shops, cafés and guest spaces that hold up to daily use.',
    text: 'A commercial room has to serve customers, staff and cleaners in the same day. We plan the movement first, then choose finishes that keep their looks under that traffic.',
    includes: ['Offices and studios', 'Shops and showrooms', 'Restaurants and cafés', 'Hotel and guest areas', 'Customer and staff circulation'],
    suits: 'Business owners opening, moving or refreshing a space that people visit or work in.',
  },
  {
    slug: 'space-planning', name: 'Design and space planning', photo: 'plans', project: 'walnut-apartment',
    short: 'The layout, settled on paper before anything is bought or built.',
    text: 'Most rooms that feel wrong have a planning problem, not a decorating one. We test where furniture sits, how doors open and what you see from each seat until the plan is calm.',
    includes: ['Layout options', 'Furniture placement to scale', 'Zoning for open rooms', 'Colour direction', 'Lighting positions'],
    suits: 'Anyone with a floor plan and a question, including people who only need the design stage.',
  },
  {
    slug: 'materials', name: 'Material and finish selection', photo: 'samples', project: 'dark-kitchen',
    short: 'Timber, stone, tile, fabric and paint, chosen to work together and to last.',
    text: 'Samples look different beside each other and different again in your light. We narrow the choices, view them together and record the result in a finishes schedule your contractor can follow.',
    includes: ['Floor and wall finishes', 'Worktops and cabinet fronts', 'Fabrics and curtains', 'Paint colours', 'A written finishes schedule'],
    suits: 'People midway through a build who are facing a hundred small decisions.',
  },
  {
    slug: 'renovation', name: 'Renovation and refurbishment design', photo: 'empty-room', project: 'quiet-bedroom',
    short: 'A new layout and new surfaces for a building you already have.',
    text: 'We look at what is worth keeping first. Good floors, old doors and well-placed windows are hard to replace. The design then spends money where the room needs it.',
    includes: ['Review of the existing space', 'Revised layouts', 'What to keep, repair or replace', 'New finishes and lighting', 'Design support while work is under way'],
    suits: 'Owners of older houses, dated apartments and business premises that need a second life.',
  },
];

// Not confirmed for this business, so the site asks visitors to check rather than promising them.
export const unconfirmed = ['3D visualisation', 'Custom furniture and joinery', 'Construction and fit-out'];
