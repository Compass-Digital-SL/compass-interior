// Add real people here. While `name` is null the About page shows an open role, never an invented person.
export const team: { role: string; focus: string; name: string | null; bio?: string; qualifications?: string }[] = [
  { role: 'Design lead', focus: 'Concept, layout and overall direction', name: null },
  { role: 'Interior designer', focus: 'Furniture, lighting and detailed drawings', name: null },
  { role: 'Materials and finishes', focus: 'Samples, schedules and suppliers', name: null },
];

// Add genuine client words here, with permission. The section stays hidden while this list is empty.
export const testimonials: { quote: string; name: string | null; project: string }[] = [];
