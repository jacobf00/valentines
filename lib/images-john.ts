// LOCAL IMAGES FOR JOHN
// Images stored in public/images/

export const images = {
  // Main dog image - shown on the first screen
  mainCat: '/images/CC139C1E-A5C6-4493-99B0-291EE1DE447B.jpg',

  // Guilt trip images - shown when user tries to click "No"
  guiltTrip: [
    '/images/IMG_3217.jpg',
    '/images/CC139C1E-A5C6-4493-99B0-291EE1DE447B.jpg',
    '/images/IMG_3217.jpg',
  ],

  // Success celebration images
  celebration: [
    '/images/CC139C1E-A5C6-4493-99B0-291EE1DE447B.jpg',
    '/images/IMG_3217.jpg',
  ],
} as const;

// Alt text for accessibility
export const imageAlts = {
  mainCat: 'A cute English Cream Retriever',
  guiltTrip: [
    'Ryker looking disappointed',
    'A sad pleading retriever',
    'The saddest puppy dog eyes begging you to say yes',
  ],
  celebration: [
    'Happy celebrating dogs',
    'Love and joy',
  ],
} as const;
