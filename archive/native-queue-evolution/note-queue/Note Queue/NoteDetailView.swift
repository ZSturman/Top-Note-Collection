//
//  SelectedNoteDetails.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftUI
import SwiftData

struct NoteDetailView: View {
    @Bindable var note: Note
    @State private var contentCopy: String
    @State private var noteID: UUID
    
    init(note: Note) {
        self.note = note
        _noteID = State(initialValue: note.id)
        _contentCopy = State(initialValue: note.content)
    }
    
    var body: some View {
        VStack(alignment: .leading) {
            TextEditor(text: $contentCopy)
                .padding(16)
                .lineSpacing(5)
                .onChange(of: contentCopy) {
                    if contentCopy != note.content && noteID == note.id {
                        note.content = contentCopy
                        note.modifiedAt = Date.now 
                    }
                }
            Spacer()
            MetadataView(note: note)
        }
 
        .navigationTitle(Text(note.makeTitle()))

        .toolbar {
            #if os(iOS)
            ToolbarItem(placement: .bottomBar) {
                NoteModificationButtonsView(note: note)
            }
            #else
          
                NoteModificationButtonsView(note: note)
            
            #endif
        }
        .onChange(of: note.id) {
            noteID = note.id
            contentCopy = note.content
        }
    }
}

