from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
import time
import re

class MarkdownChangeHandler(FileSystemEventHandler):
    def on_modified(self, event):
        if event.src_path.endswith('.md'):
            print(f"Markdown file changed: {event.src_path}")

def start_watching(path):
    event_handler = MarkdownChangeHandler()
    observer = Observer()
    observer.schedule(event_handler, path, recursive=False)
    observer.start()
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
    observer.join()

    import re

def generate_slug(text):
    # Convert to lowercase
    text = text.lower()
    # Replace spaces with hyphens
    text = re.sub(r"\s+", "-", text)
    # Remove characters that are not alphanumeric or hyphens
    text = re.sub(r"[^\w-]", "", text)
    return text

# Example usage
title = "Abraham Lincoln and the Civil War"
slug = generate_slug(title)
print(slug)  # Outputs: abraham-lincoln-and-the-civil-war


# Example usage
if __name__ == "__main__":
    path_to_watch = "notes"
    print(f"Starting to watch {path_to_watch} for changes...")
    start_watching(path_to_watch)
