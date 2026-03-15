//
//  ContentView.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/14/24.
//

import SwiftUI
import SwiftData

struct ContentView: View {
    @Environment(\.modelContext) private var modelContext
    @Query private var poppedNotes: [PoppedNote]
    

    var body: some View {
        NavigationSplitView {
            //QueueView(notes: poppedNotes)
            //QueueView()
            List {
                ForEach(poppedNotes) { note in
                    NavigationLink(
                        destination: PoppedNoteDetailView(note: note)
                    ) {
                        PoppedNoteRow(note: note)
                    }
                }
                .onDelete(perform: deleteItems)
            }
            .navigationSplitViewColumnWidth(min: 180, ideal: 200)
            .toolbar {
                ToolbarItem {
                    Button(action: addItem) {
                        Label("Add", systemImage: "plus")
                    }
                }
            }
        } detail: {
            Text("Select an item")
        }
    }
    

    private func addItem() {
        withAnimation {
            let newItem = PoppedNote(content: "")
            modelContext.insert(newItem)
        }
    }

    private func deleteItems(offsets: IndexSet) {
        withAnimation {
            for index in offsets {
                modelContext.delete(poppedNotes[index])
            }
        }
    }
    
    func fetchQueuedNotes() -> [PoppedNote] {
        
        poppedNotes.sorted(by: { $0.addedAt < $1.addedAt })
        
    }
    
}

#Preview {
    ContentView()
        .modelContainer(for: PoppedNote.self, inMemory: true)
}
