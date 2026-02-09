// STOCK IMAGES FOR JOHN - Easy to replace with your own!
// Just replace the URLs below with your own image links
// This version features Ryker the English Cream Retriever

export const images = {
  // Main dog image - shown on the first screen
  // REPLACE: Put your own English Cream Retriever image here
  mainCat: 'https://images.unsplash.com/photo-1509474194467-4e939d144f51?w=600&h=600&fit=crop',
  
  // Guilt trip images - shown when user tries to click "No"
  // These should be progressively sadder/pleading dogs
  // REPLACE: Add your own images of Ryker or other cute retrievers
  guiltTrip: [
    'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop',
  ],
  
  // Success celebration images
  // REPLACE: Add happy dog images for the success page
  celebration: [
    'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400&h=400&fit=crop',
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
