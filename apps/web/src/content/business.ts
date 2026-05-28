/** St Alkmond's Place — coordinates pin a single location (text search shows many area businesses). */
const mapCoordinates = { lat: 52.707933, lng: -2.752406 } as const;

export const businessInfo = {
  name: 'The Enchanted Labyrinth',
  tagline: 'Spells, crystals and gifts in the heart of Shrewsbury',
  heroTagline:
    'An independent mystical gift shop on St Alkmond\'s Place — crystals, incense, jewellery and curious treasures.',
  heroImageSrc: '/images/store-front.png',
  addressLine1: "3 St Alkmond's Place",
  addressLine2: 'Shrewsbury, SY1 1UJ',
  phone: '01743 588878',
  email: 'hello@enchanted-labyrinth.example',
  mapCoordinates,
  mapEmbedUrl: `https://www.google.com/maps?q=${mapCoordinates.lat},${mapCoordinates.lng}&hl=en&z=17&output=embed`,
} as const;

export const openingHoursSummary = {
  weekdaysLabel: 'Monday – Saturday',
  weekdaysHours: '10:00 – 17:00',
  sundayLabel: 'Sunday',
  sundayHours: '10:30 – 16:00',
} as const;
