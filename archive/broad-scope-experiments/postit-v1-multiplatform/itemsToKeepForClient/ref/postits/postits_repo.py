import os
import json
import glob

class PostitsRepository:
    def __init__(self, directory, postits_dir="postits", postits_json='postits.json'):
        self.directory = directory
        os.makedirs(self.directory, exist_ok=True)
        
        self.postits_json = os.path.join(self.directory, postits_dir, postits_json)
        os.makedirs(os.path.join(self.directory, postits_dir), exist_ok=True)
        
        self.postits_files = os.path.join(self.directory, postits_dir)
        os.makedirs(self.postits_files, exist_ok=True)

    def read_postits(self):
        if os.path.exists(self.postits_json):
            with open(self.postits_json, 'r') as file:
                return json.load(file)
        return {}

    def write_postits(self, data):
        with open(self.postits_json, 'w') as file:
            json.dump(data, file)

    def find_md_files(self):
        return glob.glob(os.path.join(self.postits_files, '*.md'))

   