# 🐍 Snake Game

A modern, responsive Snake game built with HTML, CSS, and JavaScript, with an optional Python Flask backend for high score management.

## 🎮 Features

- **25×25 Grid**: Classic snake game layout
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dual Controls**: Arrow keys/WASD for desktop, touch controls for mobile
- **Progressive Difficulty**: Speed increases as you eat more food
- **High Score System**: Persistent high scores with localStorage
- **Modern UI**: Beautiful gradients, animations, and smooth transitions
- **Optional Backend**: Python Flask API for server-side high score storage

## 🚀 Quick Start

### Frontend Only (Recommended for most users)

1. **Open the game**:
   - Simply open `index.html` in your web browser
   - Or use a local server: `python -m http.server 8000` then visit `http://localhost:8000`

2. **Start playing**:
   - Use **Arrow Keys** or **WASD** to control the snake
   - On mobile, use the **touch controls** at the bottom
   - Eat the red food to grow and score points
   - Avoid hitting walls or yourself!

### With Backend (Optional)

1. **Install Python dependencies**:
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Start the backend server**:
   ```bash
   python app.py
   ```

3. **Open the game**:
   - Open `index.html` in your browser
   - High scores will now be stored on the server

## 🎯 Game Rules

- **Objective**: Eat food to grow longer and score points
- **Scoring**: +10 points per food eaten
- **Speed**: Increases by 0.1s per food eaten
- **Game Over**: When snake hits wall or itself
- **Controls**: 
  - Desktop: Arrow keys or WASD
  - Mobile: Touch buttons

## 📁 Project Structure

```
snake game/
├── index.html          # Main game page
├── style.css           # Game styling and responsive design
├── script.js           # Game logic and controls
├── README.md           # This file
└── backend/            # Optional Python backend
    ├── app.py          # Flask server
    └── requirements.txt # Python dependencies
```

## 🔧 Technical Details

### Frontend
- **HTML5**: Semantic markup with modern structure
- **CSS3**: Grid layout, flexbox, gradients, animations
- **JavaScript ES6+**: Class-based game logic, event handling
- **Responsive**: Mobile-first design with breakpoints

### Backend (Optional)
- **Flask**: Lightweight Python web framework
- **CORS**: Cross-origin resource sharing enabled
- **JSON Storage**: Simple file-based high score persistence
- **REST API**: Clean endpoints for score management

## 🌐 API Endpoints (Backend)

- `GET /api/highscore` - Get current high score
- `POST /api/highscore` - Update high score
- `GET /api/scores` - Get all stored scores

## 🎨 Customization

### Colors and Styling
Edit `style.css` to customize:
- Background gradients
- Snake and food colors
- Button styles
- Animations

### Game Settings
Modify `script.js` to adjust:
- Grid size (change `gridSize` variable)
- Initial speed (change `speed` variable)
- Points per food (change score increment)
- Speed increase rate

## 📱 Mobile Support

The game is fully responsive and includes:
- Touch controls for mobile devices
- Responsive grid sizing
- Optimized UI for small screens
- Touch event handling

## 🔒 Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## 🐛 Troubleshooting

### Game not loading
- Check that all files are in the same directory
- Ensure JavaScript is enabled in your browser
- Try refreshing the page

### Backend issues
- Make sure Python 3.6+ is installed
- Check that all dependencies are installed: `pip install -r requirements.txt`
- Verify the server is running on port 5000

### Mobile controls not working
- Ensure you're using a touch-enabled device
- Try tapping the control buttons more firmly
- Check that the game is loaded in a mobile browser

## 🎉 Enjoy Playing!

The Snake Game is now ready to play! Challenge yourself to beat your high score and have fun!

---

**Built with ❤️ using HTML, CSS, JavaScript, and Python** 