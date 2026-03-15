//
//  QueueView.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftUI
import SwiftData


struct WidgetQueueView: View {
    var notes: [PoppedNote]
    
    // Logic to determine which item is at the top of the Queue
    var topItem: PoppedNote {
        return notes.first ?? defaultPoppedNote
    }
    
    var defaultPoppedNote: PoppedNote {
        return PoppedNote(content: "", addedAt: Date(), modifiedAt: Date(), skipCount: 0, seenCount: 0, timeOnTop: 0, needToUse: false, spacedTimeframe: 0, verb: [], category: [], tags: [])
    }
    

    var body: some View {
        VStack {
            Text("Queue")
                .font(.headline)
            Text("\(topItem.content)")
            
        }
    }
}
