export const businessInfo = {
  name: 'The Enchanted Labyrinth',
  tagline: 'A magical gaming and tabletop treasure cave',
  description:
    'The Enchanted Labyrinth is a local independent shop for tabletop adventures, fantasy miniatures, and roleplaying essentials. We focus on friendly guidance, community atmosphere, and hand-picked products that make game nights memorable.',
  addressLine1: '17 Moonstone Arcade',
  addressLine2: 'Witchford, WF2 8EL',
  phone: '+44 20 7946 0143',
  email: 'hello@enchanted-labyrinth.example',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Covent+Garden+London&output=embed',
} as const;

export const openingHours = [
  { day: 'Monday', hours: 'Closed' },
  { day: 'Tuesday', hours: '10:00 - 18:00' },
  { day: 'Wednesday', hours: '10:00 - 18:00' },
  { day: 'Thursday', hours: '10:00 - 20:00' },
  { day: 'Friday', hours: '10:00 - 20:00' },
  { day: 'Saturday', hours: '09:30 - 18:00' },
  { day: 'Sunday', hours: '11:00 - 16:00' },
] as const;
