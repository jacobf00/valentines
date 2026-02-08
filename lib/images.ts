// STOCK IMAGES - Easy to replace with your own!
// Just replace the URLs below with your own image links

export const images = {
  // Main cat with rose image - shown on the first screen
  // REPLACE: Put your own funny cat with rose image here
  mainCat: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=600&fit=crop',
  
  // Guilt trip images - shown when user tries to click "No"
  // These should be progressively sadder cats
  // REPLACE: Add your own images of Egypt or other cute cats
  guiltTrip: [
    'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=400&fit=crop',
  ],
  
  // Success celebration images
  // REPLACE: Add happy cat images for the success page
  celebration: [
    'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400&h=400&fit=crop',
  ],
} as const;

// Alt text for accessibility
export const imageAlts = {
  mainCat: 'A cute cat holding a rose',
  guiltTrip: [
    'Egypt looking disappointed',
    'A sad pleading cat',
    'The saddest cat eyes begging you to say yes',
  ],
  celebration: [
    'Happy celebrating cats',
    'Love and joy',
  ],
} as const;
