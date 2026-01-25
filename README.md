# The KeyPush Game (Dumb-game)

A humorous web-based keyboard pressing game where the only goal is to destroy your keyboard to maximize your score! Test your finger speed and keyboard durability in this simple yet entertaining game.

## 📖 Overview

The KeyPush Game is a lightweight browser game that challenges players to press keyboard keys as rapidly as possible within a 10-second time limit. With its tongue-in-cheek humor and straightforward gameplay, it's perfect for quick breaks or friendly competitions.

## 🎮 Game Modes

### Solo Mode
- **Objective**: Press the spacebar as many times as possible in 10 seconds
- **Controls**: SPACEBAR
- **Features**: Real-time press counting with visual feedback

### Versus Mode
- **Objective**: Compete against another player to see who can press their key more times
- **Controls**:
  - Player 1: S key
  - Player 2: L key
- **Features**: Head-to-head competition with winner declaration and humorous result messages

## ✨ Features

- **Simple Interface**: Clean, centered design focused on gameplay
- **Visual Feedback**: Buttons animate when keys are pressed
- **Countdown Timer**: 3-2-1-Start! countdown before each game
- **Anti-Cheat Mechanism**: The "pseudolock" system prevents holding down keys - you must release and press again for each count
- **Responsive Design**: Uses Bootstrap grid system for various screen sizes
- **Humorous Results**: Playful victory/defeat messages at the end of each game

## 🚀 Getting Started

### Prerequisites

No installation required! Just a modern web browser with JavaScript enabled.

### Running the Game

1. Clone or download this repository
2. Open `random.html` in your web browser
3. Select your game mode (1 Player or 2 Players)
4. Click "Start" and begin pressing!

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the directory
cd Dumb-game

# Open in browser (example commands)
# On macOS:
open random.html
# On Linux:
xdg-open random.html
# On Windows:
start random.html
```

## 📁 Project Structure

```
Dumb-game/
├── random.html           # Main HTML file
├── script1.js            # Game logic and interaction handlers
├── css/
│   └── style.css        # Custom styling
├── bootstrap/           # Bootstrap framework files
└── README.md           # This file
```

## 🎯 How to Play

### Solo Mode
1. Click "1 Player" button
2. Click "Start"
3. Wait for the 3-2-1 countdown
4. Press SPACEBAR as rapidly as possible for 10 seconds
5. View your score and try to beat it!

### Versus Mode
1. Click "2 Players" button
2. Click "Start"
3. Wait for the 3-2-1 countdown
4. Player 1 presses "S", Player 2 presses "L" as rapidly as possible
5. After 10 seconds, the winner is declared!

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Page structure
- **CSS3**: Styling and animations
- **JavaScript (ES5)**: Game logic
- **jQuery 1.11.3**: DOM manipulation and event handling
- **Bootstrap 3.x**: Responsive grid and base styling
- **Google Fonts**: Actor and Raleway font families

### Key Mechanisms

**Pseudolock System**: Prevents counting held keys by tracking key state
- When a key is pressed down: count increments, lock engages
- Key must be released to reset the lock
- Next press increments the counter again

**Game Flow**:
1. Main menu → Mode selection
2. Mode UI setup → Start button appears
3. 3-2-1 countdown → "Start!" message
4. 10-second game session → Key press counting
5. "STOP!" message → Results display

## 📝 Code Documentation

All code files include comprehensive documentation:
- **script1.js**: JSDoc comments for all functions, inline comments for complex logic
- **random.html**: Section comments explaining each UI component
- **style.css**: Organized sections with detailed class descriptions

## 🤝 Contributing

Feel free to fork this project and add your own features! Some ideas:
- Different time limits
- Difficulty levels
- Sound effects
- Leaderboard system
- More player modes
- Different key combinations

## 📜 License

This is a fun, open-source project. Feel free to use and modify as you like!

## 🎉 Fun Fact

The original developer acknowledged in the code comments that parts of it are "badly coded" - embrace the charm of this delightfully simple game!

---

**Remember**: This game is meant to be fun and silly. Please don't actually destroy your keyboard! 😄
