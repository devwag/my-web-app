from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Store visitors (in-memory, will reset when app restarts)
visitors = []

@app.route('/')
def home():
    """Home page"""
    return render_template('index.html', visitor_count=len(visitors))

@app.route('/about')
def about():
    """About page"""
    return render_template('about.html')

@app.route('/api/visit', methods=['POST'])
def add_visitor():
    """API endpoint to add a visitor"""
    data = request.get_json()
    name = data.get('name', 'Anonymous')
    visitors.append(name)
    return jsonify({
        'status': 'success',
        'message': f'Welcome, {name}!',
        'total_visitors': len(visitors)
    })

@app.route('/api/visitors', methods=['GET'])
def get_visitors():
    """API endpoint to get all visitors"""
    return jsonify({
        'visitors': visitors,
        'count': len(visitors)
    })

if __name__ == '__main__':
    print("\n" + "="*50)
    print("🚀 Flask Web App Starting...")
    print("="*50)
    print("📍 Open your browser and go to: http://127.0.0.1:5000")
    print("🛑 Press CTRL+C to stop the server")
    print("="*50 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
