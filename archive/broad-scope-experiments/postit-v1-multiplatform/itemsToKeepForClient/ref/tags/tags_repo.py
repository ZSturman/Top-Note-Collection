import os
import json

class TagsRepository:
    def __init__(self, directory, tags_file='tags.json'):
        self.directory = os.path.join(directory, 'tags')
        self.tags_file = os.path.join(self.directory, tags_file)
        
        # Ensure the directory exists before attempting to write the file
        os.makedirs(self.directory, exist_ok=True)
        
        # Create the tags file if it does not exist
        if not os.path.exists(self.tags_file):
            with open(self.tags_file, 'w') as file:
                json.dump([], file)  # initializing with an empty list

    def read_tags(self):
        with open(self.tags_file, 'r', encoding='utf-8') as file:
            try:
                return json.load(file)
            except json.JSONDecodeError:
                return []

    def write_tags(self, tags):
        with open(self.tags_file, 'w') as file:
            json.dump(tags, file)

    def tag_exists(self, tag_id):
        tags = self.read_tags()
        return any(tag['id'] == tag_id for tag in tags)
