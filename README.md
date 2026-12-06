# Notekeeper

A single-page note-taking web application where users can write, save, view, edit, and delete notes on the same page using a Python (Flask) backend and SQLite database.

## Features

- **Single-Page Experience**: Create, view, update, and delete notes without full page reloads using the JavaScript `fetch` API.
- **Persistent Storage**: Notes are stored in a local SQLite database (`notes.db`, initialized automatically on startup).
- **CRUD Endpoints**: RESTful JSON endpoints for listing, creating, updating, and deleting notes.
- **Responsive Design**: Clean paper-and-ink UI with automatic light and dark mode support (`prefers-color-scheme`).

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Python, Flask
- **Database**: SQLite (`sqlite3`)

## Project Structure

```text
notekeeper/
├── app.py                 # Flask application and SQLite database routes
├── requirements.txt       # Python dependencies
├── .gitignore             # Excludes venv, cache files, and local database
├── templates/
│   └── index.html         # Single-page UI template
└── static/
    ├── style.css          # Light/dark theme and responsive layout styles
    └── script.js          # Fetch API request-response and DOM updates
```

## Setup & Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/padmanabans54385-maker/notekeeper.git
   cd notekeeper
   ```

2. **Create and activate a virtual environment**
   ```bash
   python3 -m venv venv
   source venv/bin/activate        # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application**
   ```bash
   python app.py
   ```

5. **Open in browser**
   Visit `http://127.0.0.1:5000`

## API Endpoints

| Method | Endpoint      | Description                |
| ------ | ------------- | -------------------------- |
| `GET`  | `/`           | Render the main page       |
| `GET`  | `/notes`      | Retrieve all saved notes   |
| `POST` | `/notes`      | Create a new note          |
| `PUT`  | `/notes/<id>` | Update an existing note    |
| `DELETE` | `/notes/<id>` | Delete a note by ID      |
