from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

# File to store high scores
SCORES_FILE = 'high_scores.json'

def load_scores():
    """Load high scores from file"""
    if os.path.exists(SCORES_FILE):
        try:
            with open(SCORES_FILE, 'r') as f:
                return json.load(f)
        except:
            return {'high_score': 0}
    return {'high_score': 0}

def save_scores(scores):
    """Save high scores to file"""
    with open(SCORES_FILE, 'w') as f:
        json.dump(scores, f)

@app.route('/api/highscore', methods=['GET'])
def get_high_score():
    """Get the current high score"""
    scores = load_scores()
    return jsonify({'high_score': scores.get('high_score', 0)})

@app.route('/api/highscore', methods=['POST'])
def update_high_score():
    """Update the high score if the new score is higher"""
    try:
        data = request.get_json()
        new_score = data.get('score', 0)
        
        scores = load_scores()
        current_high = scores.get('high_score', 0)
        
        if new_score > current_high:
            scores['high_score'] = new_score
            save_scores(scores)
            return jsonify({
                'success': True,
                'high_score': new_score,
                'message': 'New high score!'
            })
        else:
            return jsonify({
                'success': True,
                'high_score': current_high,
                'message': 'Score saved'
            })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/scores', methods=['GET'])
def get_all_scores():
    """Get all stored scores (for future features)"""
    scores = load_scores()
    return jsonify(scores)

@app.route('/')
def index():
    """Simple status endpoint"""
    return jsonify({
        'status': 'Snake Game Backend Running',
        'endpoints': {
            'GET /api/highscore': 'Get current high score',
            'POST /api/highscore': 'Update high score',
            'GET /api/scores': 'Get all scores'
        }
    })

if __name__ == '__main__':
    print("Snake Game Backend Starting...")
    print("Available endpoints:")
    print("  GET  /api/highscore - Get current high score")
    print("  POST /api/highscore - Update high score")
    print("  GET  /api/scores    - Get all scores")
    print("\nServer running on http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000) 