//
//  QueueView.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftUI
import SwiftData


struct QueueView: View {
    @Environment(\.modelContext) private var modelContext
    @Query() var notes: [PoppedNote]
    
    

    var body: some View {
        VStack {
            Text("Queue")
                .font(.headline)
            Text("The next thing to do here is make sure the notes are filtered by addedToQueueAt != nil and deletedAt != nil")
            Text("Then sort the notes so needToUse is on top")
            if (notes.isEmpty) {
                Text("No notes in queue")
            }  else {
                List {
                    ForEach(filteredNotes) { note in
                        Text(note.makeTitle())
                        Text("\(note.getCurrentTimeInQueue())")
                    }
                   
            
                }
                
            
                
                TopOfQueue(note: notes.first!)
            }
            
        }
    }
    
    var filteredNotes: [PoppedNote] {
        if notes.isEmpty {
            return []
        } else {
            return notes.filter { $0.getCurrentTimeInQueue() > 0 }
        }
    }
    

}

