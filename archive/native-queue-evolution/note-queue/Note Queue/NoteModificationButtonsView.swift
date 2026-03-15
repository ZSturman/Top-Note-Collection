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
            getInQueueStatusForButton()
            if (!note.inQueue) {
                Button(action: note.toggleNeedToUse) {
                    getNeedToUseStatusColor()
                }
            Button(action: note.updateSpacedTimeframe) {
                    getRepeatedPriorityValue()
                }
            }
        }
        Button(action: note.deleteNote) {
            getDeleteStatus()
        }
    }
    
    
    
    private func getRepeatedPriorityValue() -> Text {
        let grayStyle = Font.Weight.light
        let boldStyle = Font.Weight.bold

        let firstExclamation: Font.Weight
        let secondExclamation: Font.Weight
        let thirdExclamation: Font.Weight

        if note.repeatPriority > 39.0 {
            firstExclamation = grayStyle
            secondExclamation = grayStyle
            thirdExclamation = grayStyle
        } else if note.repeatPriority > 29.0 {
            firstExclamation = boldStyle
            secondExclamation = grayStyle
            thirdExclamation = grayStyle
        } else if note.repeatPriority > 14.0 {
            firstExclamation = boldStyle
            secondExclamation = boldStyle
            thirdExclamation = grayStyle
        } else {
            firstExclamation = boldStyle
            secondExclamation = boldStyle
            thirdExclamation = boldStyle
        }

        return Text(Image(systemName: "clock"))
            + Text(" !")
            .fontWeight(firstExclamation)
            .foregroundStyle(firstExclamation == boldStyle ? .white : .gray)
            + Text("!")
            .fontWeight(secondExclamation)
            .foregroundStyle(secondExclamation == boldStyle ? .white : .gray)
            + Text("!")
            .fontWeight(thirdExclamation)
            .foregroundStyle(thirdExclamation == boldStyle ? .white : .gray)
    }
    
    
    
    
    private func getNeedToUseStatusColor() -> some View {
        return note.needToUse ? Image(systemName: "rhombus.fill") : Image(systemName: "rhombus")
    }
    
    private func getDeleteStatus() -> some View {
        return note.deletedAt == nil ?  Image(systemName: "trash") :  Image(systemName: "arrow.uturn.backward")
    }
    
    private func getInQueueStatusForButton() -> some View {
        if (note.inQueue) {
            if (note.needToUse) {
                return Button(action: note.toggleInQueue) {
                    HStack {
                        Image(systemName: "arrow.2.circlepath.circle")
                        Text("\(note.skipCount)")
                    }
                }
            }
            else {
                return Button(action: note.toggleInQueue) {
                    HStack {
                        Image(systemName: "checkmark.circle")
                        Text("Done")
                    }
                }
            }
        } else {
            return Button(action: note.toggleInQueue) {
                HStack {
                    Image(systemName: "inset.filled.topthird.square")
                    Text("Queue")
                }}
        }
    }
}
