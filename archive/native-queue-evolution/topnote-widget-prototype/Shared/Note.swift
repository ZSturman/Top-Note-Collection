//
//  NoteModel.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import SwiftData
import SwiftUI

@Model
final class Note {
    @Attribute(.unique) var id: UUID = UUID()
    var content: String
    @Attribute(.preserveValueOnDeletion) var addedAt: Date = Date.now
    @Attribute(.preserveValueOnDeletion) var modifiedAt: Date = Date.now
    var deletedAt: Date?
    var archivedAt: Date?
    var skipCount: Int = 0
    var seenCount: Int = 0
    var addedToQueueAt: Date?
    var removedFromQueueAt: Date?
    var onTop: Date?
    var timeOnTop: TimeInterval = 0
    var timeInQueue: TimeInterval = 0
    var needToUse: Bool = false
    var spacedTimeframe: TimeInterval
    var inQueue: Bool = false
    var dateNextInQueue: Date
    var repeatPriority: Double = 40.0


    init(content: String, addedAt: Date = Date.now, modifiedAt: Date = Date.now, skipCount: Int = 0, seenCount: Int = 0, timeOnTop: TimeInterval = 0, timeInQueue: TimeInterval = 0, repeatPriority: Double = 40.0, dateNextInQueue: Date = Date() + ((TimeInterval.random(in: 1.0...50.0) * 60 * 60)),   needToUse: Bool = false, inQueue: Bool = false, spacedTimeframe: TimeInterval = Double.random(in: 1.0...50.0)) {
        self.content = content
        self.addedAt = addedAt
        self.modifiedAt = modifiedAt
        self.skipCount = skipCount
        self.seenCount = seenCount
        // Time on the top of Queue
        self.timeOnTop = timeOnTop
        self.timeInQueue = timeInQueue
        self.repeatPriority = repeatPriority
        // If the item should have something done with it
        self.needToUse = needToUse
        // Timenterval for how often to see
        self.spacedTimeframe = spacedTimeframe
        self.dateNextInQueue = dateNextInQueue
        self.inQueue = inQueue
    }

    
    func randomTimeInterval(repeatPriority: Double) -> TimeInterval {
        let hoursMax = repeatPriority * 60 * 60
        let hoursMin = (hoursMax/5).rounded()
        return TimeInterval.random(in: hoursMin...hoursMax)
    }
    
    func checkAndToggleInQueue() {

        if Date.now >= self.dateNextInQueue && !self.inQueue {
            toggleInQueue()  // Move it to the queue
        }
    }
    
    func toggleNeedToUse() {
        self.needToUse.toggle()
    }
    
    func updateSpacedTimeframe() {
        if (self.repeatPriority > 39.0) {
            self.repeatPriority = 30.0
        } else if (self.repeatPriority > 29.0) {
            self.repeatPriority = 15.0
        } else if (self.repeatPriority > 14.0) {
            self.repeatPriority = 5.0
        } else {
            self.repeatPriority = 40.0
        }
        self.spacedTimeframe = randomTimeInterval(repeatPriority: self.repeatPriority)
        self.dateNextInQueue = Date.now.addingTimeInterval(self.spacedTimeframe)
    }
    
    func timeUntilInQueue() -> TimeInterval {
        return abs(self.spacedTimeframe + self.getTimeSinceRemovedFromQueue())
    }

    
    

    
    //
    // QUEUE
    //
    
    func toggleInQueue() {
        self.inQueue.toggle()
        self.modifiedAt = Date.now
        if (self.inQueue) {
            self.addedToQueueAt = Date.now
            self.seenCount += 1
            self.dateNextInQueue = Date.now
        } else {
            self.removedFromQueueAt = Date.now
            self.updateTimeOnTop()
            self.onTop = nil
            self.addedToQueueAt = nil
            if self.needToUse {
                self.skipCount += 1
            }
            self.spacedTimeframe = randomTimeInterval(repeatPriority: self.repeatPriority)
            self.dateNextInQueue = Date.now.addingTimeInterval(self.spacedTimeframe)
        }
    }
    
    
    
    func getTimeSinceAddedToQueue() -> TimeInterval {
        return abs(self.addedToQueueAt?.timeIntervalSinceNow ?? 0)
    }
    
    func getTimeSinceRemovedFromQueue() -> TimeInterval {
        return abs(self.removedFromQueueAt?.timeIntervalSinceNow ?? 0)
    }
    
    func getCurrentTimeOnTop() -> TimeInterval {
        if (self.inQueue) && (self.onTop != nil)  {
            return abs(self.onTop?.timeIntervalSinceNow ?? 0)
        } else {
             return 0
        }
    }
    
    func toggleArchived() {
        if (self.archivedAt == nil) {
            self.archivedAt = Date.now
        } else {
            self.archivedAt = nil
        }
    }
    
    
    
    // On Top
    func toggleOnTop() {
        self.onTop = Date.now
    }
    
    func updateTimeOnTop() {
        if self.inQueue && (self.onTop != nil) {
            self.timeOnTop += getCurrentTimeOnTop()
        }
    }
    
    func updateModifiedAt() {
        if (self.hasChanges) {
            self.modifiedAt = Date.now
        }
    }

    
    func makeTitle() -> String {
        if self.content.isEmpty {
            return "Untitled"
        } else {
            let prefix = content.prefix(20)
            return prefix + (content.count > 20 ? "..." : "")
        }
    }
    

    func deleteNote() {
        if self.deletedAt == nil {
            self.deletedAt = Date.now
        } else {
            self.deletedAt = nil
        }
    }
    
}


extension Note {
    func getRepeatedPriorityValue() -> Text {
        let grayStyle = Font.Weight.light
        let boldStyle = Font.Weight.bold

        let firstExclamation: Font.Weight
        let secondExclamation: Font.Weight
        let thirdExclamation: Font.Weight

        if self.repeatPriority > 39.0 {
            firstExclamation = grayStyle
            secondExclamation = grayStyle
            thirdExclamation = grayStyle
        } else if self.repeatPriority > 29.0 {
            firstExclamation = boldStyle
            secondExclamation = grayStyle
            thirdExclamation = grayStyle
        } else if self.repeatPriority > 14.0 {
            firstExclamation = boldStyle
            secondExclamation = boldStyle
            thirdExclamation = grayStyle
        } else {
            firstExclamation = boldStyle
            secondExclamation = boldStyle
            thirdExclamation = boldStyle
        }

        return Text(" !")
            .fontWeight(firstExclamation)
            .foregroundStyle(firstExclamation == boldStyle ? .blue : .gray)
            + Text("!")
            .fontWeight(secondExclamation)
            .foregroundStyle(secondExclamation == boldStyle ? .blue : .gray)
            + Text("!")
            .fontWeight(thirdExclamation)
            .foregroundStyle(thirdExclamation == boldStyle ? .blue : .gray)
    }
    
    func getNeedToUseStatusColor() -> some View {
        return self.needToUse ? Image(systemName: "exclamationmark.shield.fill") : Image(systemName: "exclamationmark.shield")
    }
    
    func getDeleteStatus() -> some View {
        return self.deletedAt == nil ?  Image(systemName: "trash") :  Image(systemName: "trash.slash.fill")
    }
    
    func getInQueueStatusForButton() -> some View {
        if (self.inQueue) {
            if (self.needToUse) {
                return Button(action: self.toggleInQueue) {
                    HStack {
                        Image(systemName: "arrow.2.circlepath.circle")
                        Text("\(self.skipCount)")
                    }
                }
            }
            else {
                return Button(action: self.toggleInQueue) {
                    HStack {
                        Image(systemName: "checkmark.circle")
                        Text("Done")
                    }
                }
            }
        } else {
            return Button(action: self.toggleInQueue) {
                HStack {
                    Image(systemName: "inset.filled.topthird.square")
                    Text("")
                }}
        }
    }
}
