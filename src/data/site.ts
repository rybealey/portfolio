export const site = {
  name: 'Ry Bealey',
  url: 'https://ryanbealey.com',
  lane: 'AI systems and implementation',
  location: 'Austin, TX',
  timeZone: 'America/Chicago',
  coordinates: '30.27°N 97.74°W',
  description:
    'Ry Bealey turns web, infrastructure and payments problems into specs, data models and working software, with AI as the build partner.',
  email: 'hello@ryanbealey.com',
  linkedin: 'https://www.linkedin.com/in/ryanbealey',
  // Set once known. Null hides the link rather than shipping a placeholder.
  github: 'https://github.com/rybealey' as string | null,
  resumePdf: null as string | null,
  // The contact form (ContactModal + POST /api/contact). Off while it's being abused;
  // email links fall back to the visitor's mail app and the endpoint answers 503.
  contactFormEnabled: false as boolean,
};

export const nav = [
  // The home page is the work index, so Work is current there and under /work/.
  { label: 'Work', href: '/', match: ['/', '/work'] },
  { label: 'About', href: '/about' },
  { label: 'Writing', href: '/writing' },
] as const;
