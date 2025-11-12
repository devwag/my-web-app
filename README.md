# My Flask Web App 🌐

A simple, interactive web application built with Python Flask featuring a visitor guestbook.

## Features

- 🏠 Home page with visitor counter
- 📝 Interactive guestbook
- 👥 View all visitors
- 📱 Responsive design
- 🎨 Beautiful gradient UI
- ⚡ RESTful API endpoints

## Setup

### 1. Activate Virtual Environment

```bash
cd ~/my-web-app
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Run the Application

```bash
python app.py
```

The app will start on `http://127.0.0.1:5000`

## Usage

1. Open your browser and go to `http://127.0.0.1:5000`
2. Sign the guestbook with your name
3. Click "Load Visitors" to see all visitors
4. Navigate to the About page to learn more

## API Endpoints

- `GET /` - Home page
- `GET /about` - About page
- `POST /api/visit` - Add a visitor (JSON body: `{"name": "Your Name"}`)
- `GET /api/visitors` - Get all visitors

## Stop the Server

Press `CTRL+C` in the terminal

## Deactivate Environment

When done:
```bash
deactivate
```

## Project Structure

```
my-web-app/
├── venv/              # Virtual environment
├── app.py             # Flask application
├── requirements.txt   # Python dependencies
├── templates/         # HTML templates
│   ├── index.html
│   └── about.html
├── static/           # CSS and JavaScript
│   ├── style.css
│   └── script.js
└── README.md         # This file
```
