//
//  ContentView.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import SwiftUI
import SwiftData

struct ContentView: View {
    @Environment(\.modelContext) private var modelContext
    @State var selectedNote: Note?
    
    var body: some View {
        NavigationSplitView {
            NoteListView(selectedNote: selectedNote)
            
        }
        detail: {
            if let selectedNote = selectedNote {
                NoteDetailView(note: selectedNote)
            } else {
                Text("Select an item")
            }
        }
        #if os(macOS)
        .navigationSplitViewColumnWidth(min: 180, ideal: 200)
#endif
        .toolbar {
                Button(action: addNote) {
                    Label("Add", systemImage: "plus")
                }
            
        }

        
#if os(iOS)
        .toolbar {
            ToolbarItem(placement: .bottomBar){
                Button(action: addNote) {
                    Label("Add", systemImage: "plus")
                }
            }
        }
        #endif

        
        
    }
    
    func addNote() {
        withAnimation {
            let newNote = Note(content: "")
            modelContext.insert(newNote)
            selectedNote = newNote
            
        }
    }

}

#Preview {
    ContentView()
        .modelContainer(for: Note.self, inMemory: true)
}
