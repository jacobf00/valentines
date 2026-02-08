// MESSAGES - Easy to customize!
// All text content is centralized here for easy editing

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
  // Mention Egypt in creative ways!
  guiltTrip: [
    {
      message: "Egypt is watching... and she's already judging you.",
      subtext: "Are you really going to break her little heart?",
    },
    {
      message: "Even Egypt knows this is a bad decision.",
      subtext: "Look at those eyes... she's disappointed in you.",
    },
    {
      message: "Egypt just whispered: 'Say yes, human. Say yes.'",
      subtext: "The cat has spoken. Resistance is futile.",
    },
    {
      message: "Egypt is planning revenge as we speak...",
      subtext: "3am zoomies will be the least of your worries.",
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
  footerNote: "P.S. Egypt helped me pick the perfect rose 🌹",
} as const;
