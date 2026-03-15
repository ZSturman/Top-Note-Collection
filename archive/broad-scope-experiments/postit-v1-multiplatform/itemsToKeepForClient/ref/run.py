import os
from flask import Flask, request, jsonify
from tags.tags_manager import TagsManager
from tags.tags_repo import TagsRepository
from postits.postits_manager import PostitsManager
from postits.postits_repo import PostitsRepository

app = Flask(__name__)

class User:
    def __init__(self, data_directory=None):
        self.tags_repo = TagsRepository(data_directory)
        self.postits_repo = PostitsRepository(data_directory)
        self.tags_manager = TagsManager(self.tags_repo)
        self.postits_manager = PostitsManager(self.postits_repo, self.tags_manager)

@app.route('/')
def index():
    return "Welcome to the Flask App!"

@app.route('/add_tag', methods=['POST'])
def add_tag():
    if request.content_type != 'application/json':
        return jsonify({'error': 'Content type must be application/json'}), 415

    data = request.get_json()
    tag_id = data.get('tag_id')
    tag_name = data.get('tag_name')
    if tag_id and tag_name:
        user.tags_manager.add_tag(tag_id, tag_name)
        return jsonify({'message': 'Tag added successfully!'}), 200
    return jsonify({'error': 'Invalid input!'}), 400

@app.route('/add_postit', methods=['POST'])
def add_postit():
    if request.content_type != 'application/json':
        return jsonify({'error': 'Content type must be application/json'}), 415

    data = request.get_json()
    postit_data = data.get('postit_data')
    tag_ids = data.get('tag_ids', [])
    if postit_data and isinstance(tag_ids, list):
        user.postits_manager.add_postit_with_tags(postit_data, tag_ids)
        return jsonify({'message': 'Postit added successfully!'}), 200
    return jsonify({'error': 'Invalid input!'}), 400

if __name__ == "__main__":
    data_directory = 'data'
    global user
    user = User(data_directory)
    app.run(debug=True)
