/* Add new games here. Each game has an id, title, category, icon, description and start(ctx) function. */
window.GAMES = [
  {
    id: "tap",
    title: "Neon Tap",
    category: "Arcade",
    icon: "⚡",
    color: "linear-gradient(135deg,#164e63,#0e7490)",
    description: "Tap the glowing target as many times as you can in 20 seconds.",
    start: Games.tap
  },
  {
    id: "snake",
    title: "Classic Snake",
    category: "Arcade",
    icon: "🐍",
    color: "linear-gradient(135deg,#14532d,#166534)",
    description: "Eat the dots, grow longer and avoid the walls.",
    start: Games.snake
  },
  {
    id: "memory",
    title: "Memory Match",
    category: "Puzzle",
    icon: "🧠",
    color: "linear-gradient(135deg,#4c1d95,#6d28d9)",
    description: "Find all matching pairs by remembering the cards.",
    start: Games.memory
  },
  {
    id: "breakout",
    title: "Brick Breaker",
    category: "Arcade",
    icon: "🧱",
    color: "linear-gradient(135deg,#7c2d12,#c2410c)",
    description: "Bounce the ball and clear every brick.",
    start: Games.breakout
  },
  {
    id: "dodge",
    title: "Meteor Dodge",
    category: "Action",
    icon: "☄️",
    color: "linear-gradient(135deg,#7f1d1d,#be123c)",
    description: "Move left and right to avoid falling meteors.",
    start: Games.dodge
  },
  {
    id: "click",
    title: "Quick Click",
    category: "Arcade",
    icon: "🎯",
    color: "linear-gradient(135deg,#713f12,#a16207)",
    description: "Hit the moving target before the timer ends.",
    start: Games.click
  },
  {
    id: "pong",
    title: "Mini Pong",
    category: "Sports",
    icon: "🏓",
    color: "linear-gradient(135deg,#164e63,#155e75)",
    description: "Play against a simple computer opponent.",
    start: Games.pong
  },
  {
    id: "math",
    title: "Number Rush",
    category: "Puzzle",
    icon: "🔢",
    color: "linear-gradient(135deg,#312e81,#4338ca)",
    description: "Solve quick addition questions to build your score.",
    start: Games.math
  },
  {
    id: "runner",
    title: "Pixel Jumper",
    category: "Action",
    icon: "🏃",
    color: "linear-gradient(135deg,#365314,#4d7c0f)",
    description: "Jump over obstacles and survive for as long as you can.",
    start: Games.runner
  },
  {
    id: "tictac",
    title: "Tic-Tac-Toe",
    category: "Sports",
    icon: "❎",
    color: "linear-gradient(135deg,#831843,#be185d)",
    description: "A classic two-player game on the same device.",
    start: Games.tictac
  }
];
