import SwiftUI
import SwiftData

struct ContentView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var selection: PoppedNote?
    @State private var searchText: String = ""

    var body: some View {
        NavigationSplitView {
            PoppedNoteListView(selection: $selection, searchText: searchText)
        } detail: {
            if let selectedNote = selection {
                PoppedNoteDetailView(note: selectedNote)
            } else {
                Text("Select a note")
                    .foregroundColor(.gray)
            }
        }
        .navigationTitle("Popped Notes")
        .toolbar {
            #if os(iOS)
            ToolbarItem(placement: .topBarTrailing) {
                Button(action: {
                    addNewNote()  // Call function to add new note
                }) {
                    Label("Add Note", systemImage: "plus")
                }
            }
            #else
            ToolbarItem(placement: .automatic) {
                Button(action: {
                    addNewNote()  // Call function to add new note
                }) {
                    Label("Add Note", systemImage: "plus")
                }
            }
            #endif
        }
    }

    private func addNewNote() {
        withAnimation {
            let newNote = PoppedNote(content: "New Note")  // Create a new note with default content
            modelContext.insert(newNote)  // Insert the new note into the context
            selection = newNote  // Automatically select the new note to edit
        }
    }
}

struct PoppedNoteListView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \PoppedNote.dateAdded, order: .reverse) var notes: [PoppedNote]
    @Binding var selection: PoppedNote?
    var searchText: String

    var body: some View {
        List(selection: $selection) {
            ForEach(filteredNotes, id: \.self) { note in
                PoppedNoteRow(note: note)
            }
            .onDelete(perform: deleteNotes(at:))
        }
        .navigationTitle("Notes")
        .searchable(text: .constant(searchText))
        .overlay {
            if notes.isEmpty {
                ContentUnavailableView {
                    Label("No Notes", systemImage: "note.text")
                } description: {
                    Text("New notes will appear here.")
                }
            }
        }
    }

    var filteredNotes: [PoppedNote] {
        if searchText.isEmpty {
            return notes
        } else {
            return notes.filter { $0.content.localizedCaseInsensitiveContains(searchText) }
        }
    }

    private func deleteNotes(at offsets: IndexSet) {
        withAnimation {
            for index in offsets {
                let noteToDelete = notes[index]
                modelContext.delete(noteToDelete)
            }
        }
    }
}

struct PoppedNoteRow: View {
    var note: PoppedNoteOld

    var body: some View {
        NavigationLink(value: note) {
            HStack {
                VStack(alignment: .leading) {
                    Text(note.content.prefix(30))  // Display first 30 characters of content
                        .lineLimit(1)
                    Text(note.dateAdded, style: .date)
                        .font(.caption)
                        .foregroundColor(.gray)
                }
                Spacer()
                Text("Skips: \(note.skipCount)")
                    .font(.caption)
                    .foregroundColor(.blue)
            }
        }
    }
}

struct PoppedNoteDetailView: View {
    @Bindable var note: PoppedNoteOld  // Bindable note to allow live editing

    var body: some View {
        VStack {
            TextEditor(text: $note.content)  // TextEditor to edit note content
                .padding()
                .border(Color.gray.opacity(0.5))
            HStack {
                Text("Added: \(note.dateAdded, formatter: DateFormatter())")
                Spacer()
                Text("Skips: \(note.skipCount)")
            }
            .font(.caption)
            .padding(.horizontal)
        }
        .navigationTitle(note.content.prefix(20) + "...")  // Show the first 20 characters as title
        .toolbar {
            Button("Skip") {
                note.skip()  // Call the skip method on the note
            }
        }
    }
}

#Preview {
    ContentView()
        .modelContainer(for: PoppedNoteOld.self, inMemory: true)
}
