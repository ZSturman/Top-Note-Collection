//
//  NoteRow.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftUI
import SwiftData

struct QueueNoteRow: View {
    @Bindable var note: Note
    
    var timeInQueue: [Int] {
        var hours = Int(note.getTimeSinceAddedToQueue() / (60 * 60))
        let days = Int(hours / 24)
        
        if days > 0 {
            hours -= days * 24
        }
        
        return [days, hours]
    }
    
    func getTimeSinceAddedToQueue() -> Text {
        let days = timeInQueue[0]
        let hours = timeInQueue[1]
        
        if (days > 0) {
            if (days == 1) {
                if (hours > 0) {
                    return Text("1 day, \(hours) hours")
                } else {
                    return Text("1 day")
                }
            }
        }else {
            if (hours > 0) {
                if (hours == 1) {
                    return Text("1 hour")
                } else {
                    return Text("\(hours) hours")
                }
            }
        }
        return Text("")
    }
    
    func getRequiredValue() -> Image {
        if note.needToUse {
            return Image(systemName: "checkmark.shield.fill")
        } else {
            return Image(systemName: "checkmark.shield")
        }
    }
    
    var body: some View {
 
            HStack {
                VStack(alignment: .leading) {
                    Text(note.makeTitle())
                        .lineLimit(1)
                        .bold()
                    Text(note.addedAt, style: .date)
                        .font(.caption)
                        .foregroundColor(.gray)
                }
                VStack {
                    getTimeSinceAddedToQueue()
                }
    
                    
                Spacer()
            
        }
    }
}

struct IdleNoteRow: View {
    @Bindable var note: Note

    
    var body: some View {

            HStack {
                VStack(alignment: .leading) {
                    Text(note.makeTitle())
                        .lineLimit(1)
                    Text(note.addedAt, style: .date)
                        .font(.caption)
                        .foregroundColor(.gray)

                }
            }

    }
}


struct DeletedNoteRow: View {
    @Bindable var note: Note
    
    var body: some View {

            HStack {
                VStack(alignment: .leading) {
                    Text(note.makeTitle())
                        .lineLimit(1)
                        .foregroundColor(.gray)
                    Text(note.addedAt, style: .date)
                        .font(.caption)
                        .foregroundColor(.gray)
                }
            }
        
    }
}


