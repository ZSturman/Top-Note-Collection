//
//  MetadataView.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/18/24.
//

import Foundation
import SwiftUI
import SwiftData

struct MetadataView: View {
    
    var note: Note
    
    private func showSeenAndSkipCount() -> Text {
        return note.needToUse ? Text("Seen: \(note.seenCount)") + Text("Skips: \(note.skipCount)") :  Text("Seen: \(note.seenCount)")
    }

    
    var body: some View {
            HStack {
                showSeenAndSkipCount()
                    .font(.caption)
                    .foregroundColor(.gray)
                
                Spacer()
                
                formatDaysAndHours()
                    .foregroundColor(.gray)
                    .font(.caption)


            }
            .padding(.horizontal, 10)
            .padding(.vertical, 5)
    }
    
    private func formatDaysAndHours() -> Text {
        let timeInterval = note.dateNextInQueue.timeIntervalSince(Date.now)
        let days = Int(timeInterval / (60 * 60 * 24))
        let hours = Int(timeInterval / (60 * 60)) % 24

        var daysText = ""
        var hoursText = ""

        if days > 0 {
            if days == 1 {
                daysText = "1 day"
            } else {
                daysText = "\(days) days"
            }
        }

        if hours > 0 {
            if hours == 1 {
                hoursText = "1 hour"
            } else {
                hoursText = "\(hours) hours"
            }
        }

        if !daysText.isEmpty && !hoursText.isEmpty {
            return Text("\(daysText), \(hoursText)")
        } else if !daysText.isEmpty {
            return Text(daysText)
        } else if !hoursText.isEmpty {
            return Text(hoursText)
        } else {
            return Text("Less than 1 hour")
        }
    }
    
}

