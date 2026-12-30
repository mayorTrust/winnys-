/**
 * WINNYS Centralized Business Configuration & Editable Placeholders.
 *
 * IMPORTANT: Do not fabricate unverified phone numbers, opening hours,
 * company history, or social links. Management can supply official details
 * via client/.env (see .env.example) or directly edit this configuration file.
 */

const env = import.meta.env || {};

export const BUSINESS_INFO = {
  brandName: 'WINNYS',
  divisions: {
    mart: {
      name: 'Winnys Mart',
      tagline: 'Everything You Need, All in One Place.',
      description:
        'Everyday groceries, fresh produce, beverages, snacks, household essentials, personal care, and frozen foods.',
    },
    meals: {
      name: "Winny's Meals",
      tagline: 'Good Food. Memorable Moments.',
      description:
        'African cuisine, Chinese cuisine, breakfast, snacks, pastries, dine-in, takeaway, delivery, and event catering.',
    },
  },
  location: {
    plaza: 'Winnys Plaza',
    landmark: 'Magbon Bus Stop',
    axis: 'Agunmo / Oko-Afo Axis',
    cityState: 'Lagos, Nigeria',
    fullAddress: 'Winnys Plaza, Magbon Bus Stop, Agunmo / Oko-Afo Axis, Lagos, Nigeria',
    // Provisional Magbon axis coordinates — verify exact GPS pin before production launch
    lat: Number(env.VITE_MAP_LAT) || 6.473,
    lng: Number(env.VITE_MAP_LNG) || 3.109,
    pinVerified: Boolean(env.VITE_MAP_LAT && env.VITE_MAP_LNG),
  },
  contacts: {
    martPhone: env.VITE_OFFICIAL_PHONE_MART || '',
    mealsPhone: env.VITE_OFFICIAL_PHONE_MEALS || '',
    email: env.VITE_OFFICIAL_EMAIL || '',
    whatsappMart: (env.VITE_WHATSAPP_MART_NUMBER || '').replace(/[^\d]/g, ''),
    whatsappMeals: (env.VITE_WHATSAPP_MEALS_NUMBER || '').replace(/[^\d]/g, ''),
    whatsappCatering: (env.VITE_WHATSAPP_CATERING_NUMBER || '').replace(/[^\d]/g, ''),
    hoursMart: env.VITE_BUSINESS_HOURS_MART || 'Official hours pending management confirmation',
    hoursMeals: env.VITE_BUSINESS_HOURS_MEALS || 'Official hours pending management confirmation',
  },
  socials: {
    instagram: env.VITE_INSTAGRAM_URL || '',
    facebook: env.VITE_FACEBOOK_URL || '',
    twitter: env.VITE_TWITTER_URL || '',
  },
  deliveryFeeMagbon: 1500,
};

export const MART_CATEGORIES = [
  'All',
  'Groceries',
  'Beverages',
  'Snacks',
  'Household Essentials',
  'Personal Care',
  'Frozen Foods',
];

export const MEALS_CATEGORIES = [
  'All',
  'African Cuisine',
  'Chinese Cuisine',
  'Breakfast',
  'Snacks',
  'Pastries',
  'Drinks',
];
