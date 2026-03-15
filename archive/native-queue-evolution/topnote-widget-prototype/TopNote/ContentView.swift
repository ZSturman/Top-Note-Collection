//
//  ContentView.swift
//  TopNote
//
//  Created by Zachary Sturman on 10/20/24.
//

import SwiftUI
import SwiftData

struct ContentView: View {
    @Environment(\.modelContext) private var modelContext
    @State var selectedNote: Note?
    
    static var deletedNotesFetchDescriptor: FetchDescriptor<Note> {
        let descriptor = FetchDescriptor<Note>(
            predicate: #Predicate { $0.deletedAt != nil },
            sortBy: [
                .init(\.deletedAt)
            ]
        )
        return descriptor
    }
    
    static var archivedNotesFetchDescriptor: FetchDescriptor<Note> {
        let descriptor = FetchDescriptor<Note>(
            predicate: #Predicate { $0.archivedAt != nil && $0.deletedAt == nil  },
            sortBy: [
                .init(\.archivedAt)
            ]
        )
        return descriptor
    }
    
    static var inQueueAndIdleNotesFetchDescriptor: FetchDescriptor<Note> {
        let descriptor = FetchDescriptor<Note>(
            predicate: #Predicate {$0.archivedAt == nil && $0.deletedAt == nil },
            sortBy: [
                .init(\.modifiedAt)
            ]
        )
        return descriptor
    }
    
    
    @Query(ContentView.deletedNotesFetchDescriptor) private var deletedNotes: [Note]
    @Query(ContentView.archivedNotesFetchDescriptor) private var archivedNotes: [Note]
    @Query(ContentView.inQueueAndIdleNotesFetchDescriptor) private var inQueueAndIdle: [Note]
    
    
    var body: some View {
#if os(iOS)
        
        NavigationStack {
            NoteListViewIOS(inQueueAndIdle: inQueueAndIdle, deletedNotes: deletedNotes, archivedNotes: archivedNotes )
        }
        
        
        
        
#endif
        
#if os(macOS)
        
        NavigationSplitView {
            NoteListViewIOS(inQueue: inQueue,idleNotes:idleNotes, deletedNotes: deletedNotes, archivedNotes: archivedNotes )
            
        } detail: {
            if let selectedNote = selectedNote {
                NoteDetailViewIOS(note: selectedNote)
            } else {
                Text("Select an item")
            }
            
            
        }
        
        
        .navigationSplitViewColumnWidth(min: 180, ideal: 200)
        
        .toolbar {
            ToolbarItem  {
                Button(action: addNote) {
                    Label("Add Item", systemImage: "plus")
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
