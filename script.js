class SnakeGame {
    constructor() {
        this.gridSize = 30;
        this.grid = document.getElementById('game-grid');
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('high-score');
        this.finalScoreElement = document.getElementById('final-score');
        this.gameOverElement = document.getElementById('game-over');
        this.restartBtn = document.getElementById('restart-btn');
        
        this.snake = [];
        this.food = {};
        this.direction = 'right';
        this.nextDirection = 'right';
        this.score = 0;
        this.highScore = 0;
        this.gameInterval = null;
        this.speed = 200;
        this.isGameRunning = false;
        
        this.init();
    }
    
    init() {
        this.createGrid();
        this.loadHighScore();
        this.setupEventListeners();
        this.startGame();
    }
    
    createGrid() {
        this.grid.innerHTML = '';
        for (let i = 0; i < this.gridSize * this.gridSize; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${i}`;
            this.grid.appendChild(cell);
        }
    }
    
    getCellIndex(x, y) {
        return y * this.gridSize + x;
    }
    
    getRandomPosition() {
        return {
            x: Math.floor(Math.random() * this.gridSize),
            y: Math.floor(Math.random() * this.gridSize)
        };
    }
    
    isPositionOccupied(x, y) {
        return this.snake.some(segment => segment.x === x && segment.y === y);
    }
    
    generateFood() {
        let position;
        do {
            position = this.getRandomPosition();
        } while (this.isPositionOccupied(position.x, position.y));
        
        this.food = position;
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score.toString().padStart(4, '0');
        this.highScoreElement.textContent = this.highScore.toString().padStart(4, '0');
    }
    
    saveHighScore() {
        localStorage.setItem('snakeHighScore', this.highScore.toString());
    }
    
    loadHighScore() {
        const saved = localStorage.getItem('snakeHighScore');
        this.highScore = saved ? parseInt(saved) : 0;
        this.updateScore();
    }
    
    draw() {
        // Clear all cells
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.className = 'cell';
        });
        
        // Draw snake
        this.snake.forEach((segment, index) => {
            const cellIndex = this.getCellIndex(segment.x, segment.y);
            const cell = document.getElementById(`cell-${cellIndex}`);
            if (index === 0) {
                cell.classList.add('snake', 'snake-head');
            } else {
                cell.classList.add('snake');
            }
        });
        
        // Draw food
        const foodIndex = this.getCellIndex(this.food.x, this.food.y);
        const foodCell = document.getElementById(`cell-${foodIndex}`);
        foodCell.classList.add('food');
    }
    
    moveSnake() {
        this.direction = this.nextDirection;
        
        const head = { ...this.snake[0] };
        
        switch (this.direction) {
            case 'up':
                head.y--;
                break;
            case 'down':
                head.y++;
                break;
            case 'left':
                head.x--;
                break;
            case 'right':
                head.x++;
                break;
        }
        
        // Check wall collision
        if (head.x < 0 || head.x >= this.gridSize || head.y < 0 || head.y >= this.gridSize) {
            this.gameOver();
            return;
        }
        
        // Check self collision
        if (this.isPositionOccupied(head.x, head.y)) {
            this.gameOver();
            return;
        }
        
        this.snake.unshift(head);
        
        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            if (this.score > this.highScore) {
                this.highScore = this.score;
                this.saveHighScore();
            }
            this.updateScore();
            this.generateFood();
            
            // Increase speed
            this.speed = Math.max(50, this.speed - 10);
            this.updateGameSpeed();
        } else {
            this.snake.pop();
        }
        
        this.draw();
    }
    
    updateGameSpeed() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
            this.gameInterval = setInterval(() => this.moveSnake(), this.speed);
        }
    }
    
    gameOver() {
        this.isGameRunning = false;
        clearInterval(this.gameInterval);
        
        this.finalScoreElement.textContent = this.score.toString().padStart(4, '0');
        this.gameOverElement.classList.remove('hidden');
    }
    
    startGame() {
        this.snake = [
            { x: 15, y: 15 },
            { x: 14, y: 15 }
        ];
        this.direction = 'right';
        this.nextDirection = 'right';
        this.score = 0;
        this.speed = 200;
        this.isGameRunning = true;
        
        this.generateFood();
        this.updateScore();
        this.draw();
        
        this.gameOverElement.classList.add('hidden');
        
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }
        this.gameInterval = setInterval(() => this.moveSnake(), this.speed);
    }
    
    handleKeyPress(event) {
        if (!this.isGameRunning) return;
        
        const key = event.key.toLowerCase();
        
        switch (key) {
            case 'arrowup':
            case 'w':
                if (this.direction !== 'down') {
                    this.nextDirection = 'up';
                }
                break;
            case 'arrowdown':
            case 's':
                if (this.direction !== 'up') {
                    this.nextDirection = 'down';
                }
                break;
            case 'arrowleft':
            case 'a':
                if (this.direction !== 'right') {
                    this.nextDirection = 'left';
                }
                break;
            case 'arrowright':
            case 'd':
                if (this.direction !== 'left') {
                    this.nextDirection = 'right';
                }
                break;
        }
    }
    
    handleTouchControl(direction) {
        if (!this.isGameRunning) return;
        
        switch (direction) {
            case 'up':
                if (this.direction !== 'down') {
                    this.nextDirection = 'up';
                }
                break;
            case 'down':
                if (this.direction !== 'up') {
                    this.nextDirection = 'down';
                }
                break;
            case 'left':
                if (this.direction !== 'right') {
                    this.nextDirection = 'left';
                }
                break;
            case 'right':
                if (this.direction !== 'left') {
                    this.nextDirection = 'right';
                }
                break;
        }
    }
    
    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Touch controls
        const touchButtons = {
            'up': document.getElementById('up'),
            'down': document.getElementById('down'),
            'left': document.getElementById('left'),
            'right': document.getElementById('right')
        };
        
        Object.entries(touchButtons).forEach(([direction, button]) => {
            button.addEventListener('click', () => this.handleTouchControl(direction));
            button.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.handleTouchControl(direction);
            });
        });
        
        // Restart button
        this.restartBtn.addEventListener('click', () => this.startGame());
        
        // Prevent context menu on long press
        this.grid.addEventListener('contextmenu', (e) => e.preventDefault());
        
        // Handle window resize
        window.addEventListener('resize', () => {
            // Adjust grid size if needed
            const gridWidth = this.grid.offsetWidth;
            this.grid.style.height = `${gridWidth}px`;
        });
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
}); 