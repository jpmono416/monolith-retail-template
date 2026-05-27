export const businessInfo = {
  name: 'The Enchanted Labyrinth',
  tagline: 'Spells, crystals and gifts in the heart of Shrewsbury',
  description:
    'The Enchanted Labyrinth is an independent mystical gift shop on St Alkmond\'s Place. Browse crystals, jewellery, incense, aromatherapy oils, dreamcatchers and handmade local crafts — with a divination department, secret library, and welcoming in-store atmosphere.',
  addressLine1: "3 St Alkmond's Place",
  addressLine2: 'Shrewsbury, SY1 1UJ',
  phone: '01743 588878',
  email: 'hello@enchanted-labyrinth.example',
  mapEmbedUrl:
    "https://www.google.com/maps?q=3+St+Alkmond's+Place,+Shrewsbury+SY1+1UJ&output=embed",
} as const;

export const openingHours = [
  { day: 'Monday', hours: '10:00 - 17:00' },
  { day: 'Tuesday', hours: '10:00 - 17:00' },
  { day: 'Wednesday', hours: '10:00 - 17:00' },
  { day: 'Thursday', hours: '10:00 - 17:00' },
  { day: 'Friday', hours: '10:00 - 17:00' },
  { day: 'Saturday', hours: '10:00 - 17:00' },
  { day: 'Sunday', hours: '10:30 - 16:00' },
] as const;
