//
//  NoteModificationButtonsView.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/18/24.
//

import Foundation
import SwiftUI


public struct NoteModificationButtonsView: View {
    
    var note: Note
    
    public var body: some View {
        if (note.deletedAt == nil) {
                note.getInQueueStatusForButton()
                if (!note.inQueue) {
                    Button(action: note.toggleNeedToUse) {
                        note.getNeedToUseStatusColor()
                    }
                    Button(action: note.updateSpacedTimeframe) {
                        note.getRepeatedPriorityValue()
                    }
                }
            
            Button(action: note.toggleArchived) {
                if (note.archivedAt == nil) {
                    Text(Image(systemName: "archivebox"))
                } else {
                    Text(Image(systemName: "archivebox.fill"))
                }
            }
            
        }
        Button(action: note.deleteNote) {
            note.getDeleteStatus()
        }
    }
}
