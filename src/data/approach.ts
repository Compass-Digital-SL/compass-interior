import type { PhotoName } from './photos';
export const principles: { name: string; line: string; text: string; photo: PhotoName }[] = [
  { name: 'Purpose', line: 'Understand the space and the people who use it.', text: 'Before we talk about colour we ask what happens in the room on an ordinary Tuesday. A window seat is only a good idea if somebody will sit in it.', photo: 'window-seat' },
  { name: 'Proportion', line: 'Balance furniture, architecture and the way people move.', text: 'A room feels settled when the gaps are as considered as the objects. We draw furniture to scale and leave clear paths around it.', photo: 'stair' },
  { name: 'Material', line: 'Choose finishes for how they look and how they behave.', text: 'Heat, humidity, salt air and turmeric all have opinions about a finish. We ask them early.', photo: 'niche' },
  { name: 'Light', line: 'Treat daylight and lamplight as part of the plan.', text: 'We note where the sun enters and when. Shade, sheer curtains and lamps are then placed for the hours the room is used.', photo: 'palms-chair' },
  { name: 'Detail', line: 'Look after the small decisions that make a room feel complete.', text: 'The height of a switch. The line where two floors meet. The handle you touch ten times a day.', photo: 'knob' },
];

export const process: { name: string; text: string; you: string }[] = [
  { name: 'Consultation', text: 'We listen, look at the space or its plan, and agree what the design has to solve, including the budget.', you: 'A shared written brief' },
  { name: 'Concept', text: 'Mood boards, colour direction and rough zones. This is the stage for changing your mind.', you: 'One agreed direction' },
  { name: 'Planning', text: 'Layouts drawn to scale, furniture placed, and materials and lighting selected.', you: 'Plans and a finishes schedule' },
  { name: 'Visualisation', text: 'Colours, samples and views brought together so you can judge the whole. 3D previews depend on the confirmed scope.', you: 'A complete proposal' },
  { name: 'Delivery', text: 'Design support while others build, install and hand over, as far as the agreed scope allows.', you: 'Answers while work is under way' },
];
