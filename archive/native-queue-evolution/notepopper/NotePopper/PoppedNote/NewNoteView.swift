//
//  NewNoteView.swift
//  NotePopper
//
//  Created by Zachary Sturman on 10/13/24.
//

import SwiftUI
import SwiftData

struct NewNoteView: View {
    @Environment(\.dismiss) private var dismiss  // For dismissing the sheet
    @Environment(\.modelContext) private var modelContext  // To access the model context
    @State private var noteContent: String = ""  // State to hold the new note's content

    var body: some View {
        NavigationView {
            Form {
                Section(header: Text("Note Content")) {
                    TextField("Enter note content...", text: $noteContent)  // TextField to input note content
                }
            }
            .navigationTitle("New Note")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") {
                        dismiss()  // Dismiss the sheet without saving
                    }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") {
                        addNote()  // Add the new note
                        dismiss()  // Dismiss the sheet after saving
                    }
                    .disabled(noteContent.isEmpty)  // Disable save button if content is empty
                }
            }
        }
    }

    private func addNote() {
        withAnimation {
            let newNote = PoppedNoteOld(content: noteContent)
            modelContext.insert(newNote)  // Insert the new note into the context
        }
    }
}
