// This file reads the text configuration and provides it to the app

export const textConfig = {
  greeting: {
    name: "Huii, KuchuPuchu",
    message: "A Gift For You"
  },

  letter: {
    title: "Read My Letter",
    subtitle: "Click to see your special letter",
    recipient: "To My KuchuPuchu",
    paragraphs: [
      "No grand occasion, no dramatic reason—just my heart whispering your name a little louder today. You’re the melody in my chaos, the calm in my storm, and the spark that makes every moment glow.",

      "Your laugh is my favorite sound, your smile my favorite sight, and your love… my favorite feeling. I don’t need a calendar to remind me how lucky I am—it’s written in every hug, every late-night chat, every little “I’m here” you give me."
    ],
  // include a small pet name above the actual signature so it displays
  signature: "Pretty princess(💕Hargun💕)\nYours (......),\nHariom 💕"
  },

  gallery: {
    title: "Some Special Moments",
    subtitle: "Swipe to see more ✨",
    photos: [
      { src: "./images/pic1.gif", caption: "Thanks for making me smile 💕" },
      { src: "./images/pic2.gif", caption: "I’m so lucky to have you by my side 😊" },
      { src: "./images/pic3.jpg", caption: "the most amazing person in my life ✨" }
    ],
    scrollIndicators: 3, // number of dots
    dividerIcon: "📷"
  },

  game: {
    title: "Play a Game!",
    subtitle: "Catch some hearts to unlock a special message",
    completionMessage: "You've completed the game! ✨ But you can play again if you want!",
    winMessage: "You caught my heart! Just like how you've captured my real heart forever..."
  },

  ui: {
    envelopeHint: "Click to open",
    envelopePreview: "💌 A letter for you..."
  },


};
