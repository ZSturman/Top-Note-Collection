import os
import json
from utils.general_utilities import generate_id, current_dt

class PostitsManager:
    def __init__(self, repository, tags_manager, postits_dir='data/postits'):
        self.repository = repository
        self.tags_manager = tags_manager
        self.postits_dir = postits_dir
        os.makedirs(self.postits_dir, exist_ok=True)
        self.initialize_postits()

    def initialize_postits(self):
        existing_metadata = self.repository.read_postits()
        if not existing_metadata:
            self.create_postits()

    def create_postits(self):
        metadata = {}
        for md_file in os.listdir(self.postits_dir):
            if md_file.endswith('.md'):
                filepath = os.path.join(self.postits_dir, md_file)
                with open(filepath, 'r') as file:
                    metadata[filepath] = self.extract_metadata(file)
        self.repository.write_postits(metadata)

    def add_postit_with_tags(self, title, content, tags):
        id = generate_id()
        filepath = os.path.join(self.postits_dir, f"{id}.md")
        if os.path.exists(filepath):
            return {'error': 'Post-it already exists'}

        validated_content = self.validate_content(content)
        if not validated_content:
            return {'error': 'Content validation failed'}

        metadata = self.create_metadata(id, tags, title, filepath)
        self.create_markdown_file(filepath, validated_content, metadata)
        self.repository.update_postits(metadata)
        return {'success': 'Post-it created', 'id': id}

    def validate_content(self, content):
        if not content.strip():
            return None
        return content

    def create_metadata(self, id, tags, title, filepath):
        current_dt_str = current_dt()
        tags_info = self.tags_manager.validate_and_update_tags(tags)
        return {
            'id': id,
            'title': title,
            'createdAt': current_dt_str,
            'updatedAt': current_dt_str,
            'tags': tags_info,
            'path': filepath
        }

    def create_markdown_file(self, filepath, content, metadata):
        with open(filepath, 'w', encoding='utf-8') as file:
            yaml_front_matter = '---\n' + ''.join(f"{key}: {value}\n" for key, value in metadata.items()) + '---\n\n'
            file.write(yaml_front_matter + content)

    def extract_metadata(self, file):
        # Placeholder for actual metadata extraction logic
        return {}

    def edit_postit(self, id, new_content):
        filepath = os.path.join(self.postits_dir, f"{id}.md")
        if not os.path.exists(filepath):
            return {'error': 'Post-it does not exist'}
        with open(filepath, 'a', encoding='utf-8') as file:
            file.write('\n' + new_content)
        return {'success': 'Post-it updated'}

    def delete_postit(self, id):
        filepath = os.path.join(self.postits_dir, f"{id}.md")
        if os.path.exists(filepath):
            os.remove(filepath)
            return {'success': 'Post-it deleted'}
        return {'error': 'Post-it does not exist'}

    def list_postits(self):
        files = [f for f in os.listdir(self.postits_dir) if f.endswith('.md')]
        return {'files': files}
