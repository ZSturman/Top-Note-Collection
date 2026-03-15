import datetime

class TagsManager:
    def __init__(self, repository):
        self.repository = repository
        self.tags = self.load_or_initialize_tags()

    def load_or_initialize_tags(self):
        tags = self.repository.read_tags()
        if not tags:
            # Initialize tags if necessary or just start with an empty dictionary
            self.repository.write_tags({})
        return tags

    def add_tag(self, tag_id, tag_name):
        if not self.repository.tag_exists(tag_id):
            self.tags[tag_id] = {
                'name': tag_name,
                'last_used': str(datetime.date.today()),
                'count': 1  # Starting the count at 1 for a new tag
            }
            self.repository.write_tags(self.tags)
        else:
            self.update_tag_usage(tag_id)

    def update_tag_usage(self, tag_id):
        if tag_id in self.tags:
            self.tags[tag_id]['last_used'] = str(datetime.date.today())
            self.tags[tag_id]['count'] += 1
            self.repository.write_tags(self.tags)

    def get_tags(self):
        return self.tags
