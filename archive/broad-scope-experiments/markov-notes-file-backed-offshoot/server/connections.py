# Use this for updates.
""" 
When adding a noteCard to a Note make sure to add an observer to the NoteCard and Note to listen for changes.
When a NoteCard is deleted, update the notes that reference the deleted NoteCard.
When a Note is deleted, remove the Note observer from the NoteCard


 """

class Connection:
    def __init__(self, fileSystem, network, snapshot):
        self.fileSystem = fileSystem
        self.network = network
        self.snapshot = snapshot
        self.register_observers()

    def register_observers(self):
        # Using a loop to avoid repetition
        for source in (self.fileSystem, self.network, self.snapshot):
            source.add_observer(self)

    def update(self, event):
        # Directing to the specific handler based on event type
        handler = self.get_event_handler(event)
        if handler:
            handler(event)
        else:
            print(f"Unknown event: {event}")

    def get_event_handler(self, event):
        # Mapping event types to their handlers
        event_mapping = {
            FileSystemEvent: self.handle_file_system_event,
            NetworkEvent: self.handle_network_event,
            SnapshotEvent: self.handle_snapshot_event,
            NoteCardEvent: self.handle_note_card_event,
            NoteEvent: self.handle_note_event
        }
        return event_mapping.get(type(event))

    # Event-specific handlers
    def handle_file_system_event(self, event):
        print(f"File system event: {event}")

    def handle_network_event(self, event):
        print(f"Network event: {event}")

    def handle_snapshot_event(self, event):
        print(f"Snapshot event: {event}")

    def handle_note_card_event(self, event):
        print(f"Handling NoteCard event: {event}")
        if event.action == "deleted":
            self.update_notes_for_deleted_note_card(event.noteCardId)

    def handle_note_event(self, event):
        print(f"Handling Note event: {event}")

    def update_notes_for_deleted_note_card(self, noteCardId):
        # Placeholder for logic to update notes referencing the deleted noteCard
        print(f"Updating notes for deleted NoteCard ID: {noteCardId}")



class FileSystem:
    def __init__(self):
        self.observers = []

    def add_observer(self, observer):
        self.observers.append(observer)

    def remove_observer(self, observer):
        self.observers.remove(observer)

    def notify_observers(self, event):
        for observer in self.observers:
            observer.update(event)

    def change(self, path):
        self.notify_observers(FileSystemEvent(path))

class Network:
    def __init__(self):
        self.observers = []

    def add_observer(self, observer):
        self.observers.append(observer)

    def remove_observer(self, observer):
        self.observers.remove(observer)

    def notify_observers(self, event):
        for observer in self.observers:
            observer.update(event)

    def change(self, path):
        self.notify_observers(NetworkEvent(path))

class Snapshot:
    def __init__(self):
        self.observers = []

    def add_observer(self, observer):
        self.observers.append(observer)

    def remove_observer(self, observer):
        self.observers.remove(observer)

    def notify_observers(self, event):
        for observer in self.observers:
            observer.update(event)

    def change(self, path):
        self.notify_observers(SnapshotEvent(path))

class Event:
    pass

class NoteCardEvent(Event):
    def __init__(self, noteCardId, action):
        self.noteCardId = noteCardId
        self.action = action  # e.g., "created", "updated", "deleted"

    def __str__(self):
        return f"NoteCard event - ID: {self.noteCardId}, Action: {self.action}"

class NoteEvent(Event):
    def __init__(self, noteId, action):
        self.noteId = noteId
        self.action = action  # e.g., "created", "updated"

    def __str__(self):
        return f"Note event - ID: {self.noteId}, Action: {self.action}"


class FileSystemEvent(Event):
    def __init__(self, path):
        self.path = path

    def __str__(self):
        return f"File system event: {self.path}"
    
class NetworkEvent(Event):
    def __init__(self, path):
        self.path = path

    def __str__(self):
        return f"Network event: {self.path}"
    
class SnapshotEvent(Event):
    def __init__(self, path):
        self.path = path

    def __str__(self):
        return f"Snapshot event: {self.path}"
    
# Example usage
fileSystem = FileSystem()
network = Network()
snapshot = Snapshot()
connection = Connection(fileSystem, network, snapshot)
fileSystem.change("file1.txt")
network.change("file2.txt")
snapshot.change("file3.txt")
noteCardId = "nc123"
fileSystem.change(NoteCardEvent(noteCardId, "deleted"))


# If there is a change notify the ContextProvider in Next JS

""" 
Server-Side Event Emission: 
Ensure your backend (Flask app) emits events in a way that the Next.js frontend can detect them. 
This could be via WebSockets, Server-Sent Events, or another real-time communication protocol.

React State Update: 
Upon receiving an event, update the React state accordingly. 
This might involve fetching updated data from the backend or directly updating the state based on the event details.

Context Provider Update:
Within your Next.js application, use a Context Provider to manage the global state of notes and noteCards. 
When the frontend receives an event about a change, update the context state, which will propagate the changes down to any consuming components. """
