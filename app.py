from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')  # Must match the HTML filename exactly

@app.route('/check_bot', methods=['POST'])
def check_bot():
    data = request.json
    username = data.get('username', 'User')
    mouse_moves = data.get('mouseMoves', 0)
    typing_time = data.get('typingTime', 0)  # time in milliseconds
    page_time = data.get('pageTime', 0)      # time on page in milliseconds

    # Scoring system
    score = 0

    # Mouse movement check
    if mouse_moves >= 50:
        score += 3
    elif mouse_moves >= 10:
        score += 2
    else:
        score += 0  # suspicious

    # Typing speed check
    if typing_time >= 500:  # slow typing
        score += 3
    elif typing_time >= 100:
        score += 2
    else:
        score += 0  # suspicious

    # Time spent on page check
    if page_time >= 3000:
        score += 2
    elif page_time >= 1000:
        score += 1
    else:
        score += 0  # suspicious

    # Decide bot/human
    if score >= 6:
        message = f"Hello {username}! You are human."
    else:
        message = "Bot detected! Suspicious behavior."

    return jsonify({"message": message, "score": score})

if __name__ == '__main__':
    app.run(debug=True)





