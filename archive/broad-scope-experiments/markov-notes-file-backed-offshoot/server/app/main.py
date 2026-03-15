from flask import Flask, request, jsonify, send_from_directory
import os
from flask_cors import CORS
import markdown

app = Flask(__name__)
CORS(app, origins="*") 
NOTES_DIRECTORY = "notes"

@app.route('/api/notes', methods=['POST'])
def create_note():
        json_data = request.json
        title = json_data['title']
        content = json_data['content']
        with open(os.path.join(NOTES_DIRECTORY, f"{title}.md"), "w") as f:
            f.write(content)
        return jsonify({"success": True, "message": "Note created"}), 201


@app.route('/api/notes/<title>', methods=['GET'])
def get_note(title):
    try:
        filepath = os.path.join(NOTES_DIRECTORY, f"{title}.md")
        print(f"Attempting to read file: {filepath}")  # Added print

        with open(filepath, "r") as f:  
            content = f.read()
            print(f"File content: {content}")  # Added print
        return jsonify({"success": True, "title": title, "content": content}), 200

    except FileNotFoundError:
        print(f"Note with title '{title}' not found")  # Modified print
        return jsonify({"success": False, "message": "Note not found"}), 404

@app.route('/api/notes/<title>', methods=['PUT'])
def update_note(title):
    json_data = request.json
    content = json_data['content']
    with open(os.path.join(NOTES_DIRECTORY, f"{title}.md"), "w") as f:
        f.write(content)
    return jsonify({"success": True, "message": "Note updated"}), 200

if __name__ == '__main__':
    if not os.path.exists(NOTES_DIRECTORY):
        os.makedirs(NOTES_DIRECTORY)
    os.listdir(NOTES_DIRECTORY)
    app.run(debug=True, port=8080)
