//
//  PoppedNoteDetailView.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/14/24.
//

import Foundation
import SwiftUI
import SwiftData

struct PoppedNoteDetailView: View {
    @Environment(\.modelContext) private var modelContext
    @Query var categories: [Category]
    @Query var verbs: [Verb]
    //@Query private var tags: [Tag]
    @Bindable var note: PoppedNote
    //@State var temporaryTagName: String?

    var body: some View {
        VStack(alignment: .leading) {
            if (note.isInQueue()) {
                Button(action: note.removeFromQueue) {
                    Text("Remove from Queue")
                }

            } else {
                Button(action: note.addToQueue) {
                    Text("Add to Queue")
                }

                }

            TextEditor(text: $note.content)
                .padding(16)
                .font(.body)
                .onChange(of: note.content) {
                    // checkTag(oldValue: oldValue.last, newValue: newValue.last)
                    note.modifiedAt = Date.now
                }

            Spacer()
            VStack {
                HStack{
                    Text("Added: ")
                    Text(note.addedAt, style: .date)
                        .font(.caption)
                        .foregroundColor(.gray)
                    Text("Modified: ")
                    Text(note.modifiedAt, style: .date)
                        .font(.caption)
                        .foregroundColor(.gray)
                    Text("Time on Top: ")
                        .font(.caption)
                        .foregroundColor(.gray)
                    
                }
                HStack{
                    Text("Skips: \(note.skipCount)")
                        .font(.caption)
                        .foregroundColor(.gray)
                    Text("Seen: \(note.seenCount)")
                        .font(.caption)
                        .foregroundColor(.gray)
                    Text("Need to use? \(note.needToUse ? "Yes" : "No")")
                        .font(.caption)
                        .foregroundColor(.gray)
                    Text("Spaced timeframe: \(note.spacedTimeframe)")
                        .font(.caption)
                    
                }
            }
        }
        .navigationTitle(Text(note.makeTitle()))
        .toolbar {
            // Dropdown containing the list of Categories
            
            // Dropdown for the list of verbs
            
            
            Button("Delete") {
                note.deleteNote()
            }
        }
    }
    
//    func checkTag(oldValue: String?, newValue: String) {
//        if (oldValue != nil) && oldValue == " " && newValue == "#" {
//            self.temporaryTagName = ""
//        }
//    }
    
//    func addTag(oldValue: String, newValue: String) {
//        if (temporaryTagName != nil) {
//            if newValue.isEmpty {
//                let tag = Tag(name: temporaryTagName!)
//                note.addTag(tag)
//                temporaryTagName = nil
//            }
//        }
//    }
    



}

// Custom date formatter for brevity
extension DateFormatter {
    static var shortDateFormatter: DateFormatter {
        let formatter = DateFormatter()
        formatter.dateStyle = .short
        return formatter
    }
}
