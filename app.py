from flask import Flask, render_template, request, jsonify
import os
import sqlite3

app = Flask(__name__)
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'notes.db')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/notes', methods=['GET'])
def get_notes():
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM notes')
        notes = [dict(row) for row in cursor.fetchall()]
        return jsonify(notes)
    finally:
        conn.close()

@app.route('/notes', methods=['POST'])
def create_note():
    data = request.get_json(silent=True) or {}
    title = str(data.get('title') or '').strip()
    content = str(data.get('content') or '').strip()

    if not title or not content:
        return jsonify({'message': 'Please enter both title and content'}), 400

    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute('INSERT INTO notes (title, content) VALUES (?, ?)', (title, content))
        conn.commit()
        return jsonify({'message': 'Note created successfully'}), 201
    finally:
        conn.close()

@app.route('/notes/<int:note_id>', methods=['PUT'])
def update_note(note_id):
    data = request.get_json(silent=True) or {}
    title = str(data.get('title') or '').strip()
    content = str(data.get('content') or '').strip()

    if not title or not content:
        return jsonify({'message': 'Please enter both title and content'}), 400

    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute('UPDATE notes SET title = ?, content = ? WHERE id = ?', (title, content, note_id))
        conn.commit()
        if cursor.rowcount == 0:
            return jsonify({'message': 'Note not found'}), 404
        return jsonify({'message': 'Note updated successfully'})
    finally:
        conn.close()

@app.route('/notes/<int:note_id>', methods=['DELETE'])
def delete_note(note_id):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute('DELETE FROM notes WHERE id = ?', (note_id,))
        conn.commit()
        if cursor.rowcount == 0:
            return jsonify({'message': 'Note not found'}), 404
        return jsonify({'message': 'Note deleted successfully'})
    finally:
        conn.close()

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def create_table():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

create_table()

if __name__ == '__main__':
    app.run(debug=True) 

