//
//  SelectedNoteDetails.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftUI
import SwiftData

struct NoteDetailViewIOS: View {
    @Environment(\.modelContext) private var modelContext
    
    @Bindable var note: Note
    var isNew: Bool
    @State private var contentCopy: String
    @State private var noteID: UUID
    
    
    init(note: Note, isNew: Bool = false) {
        self.note = note
        self.isNew = isNew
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

            ToolbarItem(placement: .bottomBar) {
                NoteModificationButtonsView(note: note)
            }

        }
        .onChange(of: note.id) {
            noteID = note.id
            contentCopy = note.content
        }
        .onAppear {
            if isNew == true {
                withAnimation {
                    modelContext.insert(note)
                    
                }
            }
        }
    }
    
    
    
        
}

