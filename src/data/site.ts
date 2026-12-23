// Business details. Anything set to null shows on the site as "To be added".
export const site = {
  name: 'Compass Interior',
  url: 'https://compass-interior.vercel.app',
  tagline: 'Spaces with purpose',
  description: 'Compass Interior is an interior design concept for homes and workplaces in Sri Lanka: considered layouts, honest materials and rooms that work.',
  region: 'Sri Lanka',
  email: null as string | null,
  phone: null as string | null,
  whatsapp: null as string | null,
  address: null as string | null,
  social: [
    { name: 'Instagram', url: null as string | null },
    { name: 'Facebook', url: null as string | null },
    { name: 'Pinterest', url: null as string | null },
  ],
};

export const nav = [
  ['Home', '/'], ['About', '/about/'], ['Services', '/services/'],
  ['Portfolio', '/portfolio/'], ['Design Approach', '/approach/'], ['Contact', '/contact/'],
] as const;
