//
//  NoteListView.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/19/24.
//

import Foundation
import SwiftUI
import SwiftData

struct NoteListViewIOS: View {

    @State private var timer: Timer?
    
    var inQueueAndIdle: [Note]
    var deletedNotes: [Note]
    var archivedNotes: [Note]

    
    var body: some View {
        VStack {
            HStack {
                EditButton()
            }
            List {
                Section{
                    ForEach(inQueueAndIdle) { note in
                        NavigationLink(destination: NoteDetailViewIOS(note: note)) {
                            if (note.inQueue) {
                                QueueNoteRow(note: note)
                            } else {
                                IdleNoteRow(note: note)
                            }
                        }
                    }
                    .onDelete(perform: deleteNote)
                } header: {
                    Text("Notes")
                }
                Section {
                    ForEach(archivedNotes) { note in
                        NavigationLink(destination: NoteDetailViewIOS(note: note)) {
                            DeletedNoteRow(note: note)
                        }
                    }
                } header: {
                    Text("Archived")
                }
                Section {
                    ForEach(deletedNotes) { note in
                        NavigationLink(destination: NoteDetailViewIOS(note: note)) {
                            DeletedNoteRow(note: note)
                        }
                    }
                } header: {
                    Text("Deleted")
                }
                
            }
            HStack {
                NavigationLink(destination:NewNoteTextEditorIOS()) {
                        Label("New", systemImage: "square.and.pencil")
                }
                
            }
            
        }
        .onAppear {
            startQueueCheckTimer()
        }
        .onDisappear {
            stopQueueCheckTimer()
        }
        
    }
    
    private func startQueueCheckTimer() {
        timer = Timer.scheduledTimer(withTimeInterval: 60.0, repeats: true) { _ in
            checkAllNotesInQueue()
        }
    }
    
    private func checkAllNotesInQueue() {
        for note in inQueueAndIdle {
            note.checkAndToggleInQueue()
        }
    }
    
    private func stopQueueCheckTimer() {
        timer?.invalidate()
    }
    

    
    
    private func deleteNote(offsets: IndexSet) {
        withAnimation {
            for index in offsets {
                inQueueAndIdle[index].deleteNote()
            }
        }
    }
    private func deleteArchivedNote(offsets: IndexSet) {
        withAnimation {
            for index in offsets {
                archivedNotes[index].deleteNote()
            }
        }
    }
    
}
