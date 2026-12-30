import React from 'react';

/**
 * Six original minimal geometric duotone SVG illustrations for WINNYS.
 * Clean Charcoal (#242424) outlines with subtle Red (#D92332) and Yellow (#FFC928) accents.
 */

export function GroceryShoppingIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="#FDF2F3" />
      <path
        d="M19 26H45L42.2 44.5C41.9 46.5 40.2 48 38.2 48H25.8C23.8 48 22.1 46.5 21.8 44.5L19 26Z"
        fill="#FFFFFF"
        stroke="#242424"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M24 26L28.5 16.5" stroke="#D92332" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M40 26L35.5 16.5" stroke="#D92332" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="16.5" y="23" width="31" height="5" rx="2.5" fill="#FFC928" stroke="#242424" strokeWidth="2" />
      <path d="M27 33V42M32 33V42M37 33V42" stroke="#242424" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function FreshProduceIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="#FFF9E6" />
      <circle cx="28" cy="37" r="11" fill="#D92332" fillOpacity="0.14" stroke="#242424" strokeWidth="2" />
      <circle cx="40" cy="39" r="8" fill="#FFC928" fillOpacity="0.45" stroke="#242424" strokeWidth="2" />
      <path
        d="M28 26C28 20.5 32.5 17 37.5 17C37.5 22.5 33.5 26 28 26Z"
        fill="#D92332"
        stroke="#242424"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M28 26V21" stroke="#242424" strokeWidth="2" strokeLinecap="round" />
      <path d="M23.5 35.5C24.5 33.2 26.2 32 28 32" stroke="#D92332" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function FoodDeliveryIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="#FDF2F3" />
      <rect x="17" y="21" width="16" height="14" rx="3" fill="#FFC928" stroke="#242424" strokeWidth="2" />
      <path
        d="M33 27H42.5L47 34V41H33V27Z"
        fill="#FFFFFF"
        stroke="#242424"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M17 35H33V41H17V35Z" fill="#D92332" fillOpacity="0.16" stroke="#242424" strokeWidth="2" />
      <circle cx="24" cy="43" r="4" fill="#FFFFFF" stroke="#242424" strokeWidth="2" />
      <circle cx="41" cy="43" r="4" fill="#FFFFFF" stroke="#242424" strokeWidth="2" />
      <path d="M13 25H15M12 29H15" stroke="#D92332" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function RestaurantDiningIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="#FFF9E6" />
      <path
        d="M17 40C17 31.7157 23.7157 25 32 25C40.2843 25 47 31.7157 47 40H17Z"
        fill="#FFFFFF"
        stroke="#242424"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="22" r="2.8" fill="#D92332" stroke="#242424" strokeWidth="1.8" />
      <rect x="14" y="40" width="36" height="4.5" rx="2.25" fill="#FFC928" stroke="#242424" strokeWidth="2" />
      <path d="M25 18C25 16 26.2 15 26.2 13.5M32 16.5C32 14.5 33.2 13.5 33.2 12M39 18C39 16 40.2 15 40.2 13.5" stroke="#D92332" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ShoppingConvenienceIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="#FDF2F3" />
      <rect x="19" y="21" width="26" height="27" rx="5" fill="#FFFFFF" stroke="#242424" strokeWidth="2" />
      <path d="M26 24V19C26 15.7 28.7 13 32 13C35.3 13 38 15.7 38 19V24" stroke="#242424" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="35" r="7.5" fill="#FFC928" fillOpacity="0.45" stroke="#D92332" strokeWidth="1.8" />
      <path d="M29 35L31.2 37.2L35.5 32.8" stroke="#242424" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CateringServicesIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="#FFF9E6" />
      <rect x="16" y="25" width="32" height="14" rx="4" fill="#FFFFFF" stroke="#242424" strokeWidth="2" />
      <path d="M18 25C18 20.5 24.3 17 32 17C39.7 17 46 20.5 46 25" fill="#D92332" fillOpacity="0.14" stroke="#242424" strokeWidth="2" />
      <path d="M29 17H35" stroke="#D92332" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M21 39V46M43 39V46M17 46H47" stroke="#242424" strokeWidth="2" strokeLinecap="round" />
      <rect x="27" y="42" width="10" height="4" rx="1.5" fill="#FFC928" stroke="#242424" strokeWidth="1.6" />
    </svg>
  );
}
