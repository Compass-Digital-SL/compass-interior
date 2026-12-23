// Column spans (of 12) for a run of wide and tall photographs. Opposite shapes share a row; the rest get their own.
export function spans(shapes: ('wide' | 'tall')[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < shapes.length; i++) {
    const a = shapes[i], b = shapes[i + 1];
    if (b && a !== b) { out.push(a === 'wide' ? 7 : 5, b === 'wide' ? 7 : 5); i++; }
    else if (a === 'tall' && b === 'tall') { out.push(6, 6); i++; }
    else out.push(a === 'wide' ? 12 : 6);
  }
  return out;
}
