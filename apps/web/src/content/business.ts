/** Shrewsbury town centre — example coordinates for the map embed. */
const mapCoordinates = { lat: 52.707933, lng: -2.752406 } as const;

export const businessInfo = {
  name: 'Your local shop',
  tagline: 'Carefully selected pieces in the heart of Shrewsbury',
  heroTagline:
    'Independent, welcoming and proudly local — thoughtful service and quality products in the heart of Shrewsbury.',
  heroImageSrc: '/images/store-front.png',
  addressLine1: 'In the heart of Shrewsbury',
  addressLine2: 'Shrewsbury',
  phone: '01234 567890',
  email: 'hello@yourbusiness.com',
  mapCoordinates,
  mapEmbedUrl: `https://www.google.com/maps?q=${mapCoordinates.lat},${mapCoordinates.lng}&hl=en&z=17&output=embed`,
} as const;

export const openingHoursSummary = {
  weekdaysLabel: 'Monday – Saturday',
  weekdaysHours: '10:00 – 17:00',
  sundayLabel: 'Sunday',
  sundayHours: '10:30 – 16:00',
} as const;
