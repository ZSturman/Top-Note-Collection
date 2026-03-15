//
//  NoteListView.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/19/24.
//

import Foundation
import SwiftUI
import SwiftData

struct NoteListView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var timer: Timer?
    var selectedNote: Note?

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
            predicate: #Predicate { $0.archivedAt != nil },
            sortBy: [
                .init(\.archivedAt)
            ]
        )
        return descriptor
    }
    
    static var inQueueFetchDescriptor: FetchDescriptor<Note> {
        let descriptor = FetchDescriptor<Note>(
            predicate: #Predicate { $0.inQueue && $0.deletedAt == nil },
            sortBy: [
                .init(\.addedToQueueAt)
            ]
        )
        return descriptor
    }
    
    static var idleNotesFetchDescriptor: FetchDescriptor<Note> {
        let descriptor = FetchDescriptor<Note>(
            predicate: #Predicate { !$0.inQueue && $0.deletedAt == nil },
            sortBy: [
                .init(\.modifiedAt)
            ]
        )
        return descriptor
    }
    
    @Query(NoteListView.deletedNotesFetchDescriptor) private var deletedNotes: [Note]
    @Query(NoteListView.archivedNotesFetchDescriptor) private var archivedNotes: [Note]
    @Query(NoteListView.inQueueFetchDescriptor) private var inQueue: [Note]
    @Query(NoteListView.idleNotesFetchDescriptor) private var idleNotes: [Note]


    
    var body: some View {
        VStack {
            List {
                Section{
                    ForEach(inQueue) { note in
                        NavigationLink(destination: NoteDetailView(note: note)) {
                            QueueNoteRow(note: note)
                        }
                    }
                    .onDelete(perform: deleteQueuedNote)
                } header: {
                    Text("Queue")
                }
                Section {
                    ForEach(idleNotes) { note in
                        NavigationLink(destination: NoteDetailView(note: note)) {
                            IdleNoteRow(note: note)
                        }
                    }
                    .onDelete(perform: deleteIdleNote)
                } header: {
                    Text("Idle")
                }
                Section {
                    ForEach(archivedNotes) { note in
                        NavigationLink(destination: NoteDetailView(note: note)) {
                            DeletedNoteRow(note: note)
                        }
                    }
                } header: {
                    Text("Archived")
                }
                Section {
                    ForEach(deletedNotes) { note in
                        NavigationLink(destination: NoteDetailView(note: note)) {
                            DeletedNoteRow(note: note)
                        }
                    }
                } header: {
                    Text("Deleted")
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
        for note in idleNotes {
            note.checkAndToggleInQueue()
        }
        for note in inQueue {
            note.checkAndToggleInQueue()
        }
    }
    
    private func stopQueueCheckTimer() {
        timer?.invalidate()
    }



    
    private func deleteQueuedNote(offsets: IndexSet) {
        withAnimation {
            for index in offsets {
                inQueue[index].deleteNote()
            }
        }
    }
    private func deleteIdleNote(offsets: IndexSet) {
        withAnimation {
            for index in offsets {
                idleNotes[index].deleteNote()
            }
        }
    }
    
}
