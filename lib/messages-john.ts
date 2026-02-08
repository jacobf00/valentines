// MESSAGES FOR JOHN - Easy to customize!
// All text content is centralized here for easy editing
// This version features Riker the English Cream Retriever instead of Egypt the cat

export const messages = {
  // Main question
  title: 'Will You Be My Valentine?',
  subtitle: 'My love, I have a very important question to ask you...',

  // Button labels
  buttons: {
    yes: 'Yes!',
    no: 'No',
  },

  // Guilt trip messages - shown when user tries to click "No"
  // Each message gets progressively more dramatic
  // Mention Riker in creative ways!
  guiltTrip: [
    {
      message: "Riker is watching... and he's already judging you.",
      subtext: "Are you really going to break his little heart?",
    },
    {
      message: "Even Riker knows this is a bad decision.",
      subtext: "Look at those puppy eyes... he's disappointed in you.",
    },
    {
      message: "Riker just woofed: 'Say yes, human. Say yes.'",
      subtext: "The retriever has spoken. Resistance is futile.",
    },
    {
      message: "Riker is planning zoomies revenge as we speak...",
      subtext: "3am sock thievery will be the least of your worries.",
    },
  ],

  // Yes button growth messages (shown as it gets bigger)
  yesGrowth: [
    "Yes is looking pretty good, isn't it?",
    "Yes is getting bigger and more appealing...",
    "Yes is practically glowing now!",
    "YES IS UNSTOPPABLE!",
  ],

  // Success page
  success: {
    title: "You've Made Me the Happiest!",
    message: "My love, I knew you'd say yes! 💕",
    subtext: "Excellent decision :)",
    heartEmoji: "❤️",
  },

  // Footer message
  footerNote: "P.S. Riker helped me pick the perfect stick 🦴",
} as const;
