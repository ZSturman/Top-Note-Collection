//
//  Item.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/14/24.
//

import Foundation
import SwiftData
import SwiftUI

@Model class PoppedNote {
    @Attribute(.unique) var id: UUID = UUID()  // Unique identifier
    var content: String
    @Attribute(.preserveValueOnDeletion) var addedAt: Date = Date.now
    @Attribute(.preserveValueOnDeletion) var modifiedAt: Date = Date.now
    var deletedAt: Date?
    var skipCount: Int = 0
    var seenCount: Int = 0
    var addedToQueueAt: Date = Date.distantPast
    var removedFromQueueAt: Date
    var onTop: Date?
    var timeOnTop: TimeInterval = 0
    var timeInQueue: TimeInterval = 0
    var needToUse: Bool = false
    var spacedTimeframe: TimeInterval
    var verb: [Verb]
    var category: [Category]
    var tags: [Tag]


    init(content: String, addedAt: Date = Date.now, modifiedAt: Date = Date.now, skipCount: Int = 0, seenCount: Int = 0, timeOnTop: TimeInterval = 0, timeInQueue: TimeInterval = 0, needToUse: Bool = false, spacedTimeframe: TimeInterval = Double.random(in: 1.0...50.0), addedToQueueAt: Date = Date.distantPast, removedFromQueueAt: Date = Date.now, verb: [Verb] = [], category: [Category] = [], tags: [Tag] = []) {
        self.content = content
        self.addedAt = addedAt
        self.modifiedAt = modifiedAt
        self.skipCount = skipCount
        self.seenCount = seenCount
        // Time on the top of Queue
        self.timeOnTop = timeOnTop
        self.timeInQueue = timeInQueue
        // If the item should have something done with it
        self.needToUse = needToUse
        // Timenterval for how often to see
        self.spacedTimeframe = spacedTimeframe
        self.addedToQueueAt = addedToQueueAt
        self.removedFromQueueAt = removedFromQueueAt
        // Create, Do, Reformat, etc.
        self.verb = verb
        // Project, App, Not Sure, addition to Project, etc.
        self.category = category
        self.tags = tags
    }
    
    // function to generate a random Timeinterval between 1 day and 40 days
    func randomTimeInterval() -> TimeInterval {
        let min = 1.0
        let max = 40.0
        return Double.random(in: min...max)
    }
    
    func addToQueue() {
        self.addedToQueueAt = Date.now
        self.seenCount += 1
    }
    
    func toggleNeedToUse() {
        self.needToUse.toggle()
    }
    
    func updateSpacedTimeframe(_ timeframe: TimeInterval) {
        self.spacedTimeframe = timeframe
    }
    
    func skip() {
        self.skipCount += 1
        self.removeFromQueue() 
        self.updateTimeOnTop()
    }
    
    

    
    //
    // QUEUE
    //
    
    func isInQueue() -> Bool {
        if (self.addedToQueueAt.timeIntervalSinceNow < self.removedFromQueueAt.timeIntervalSinceNow) {
            return true
        } else {
            return false
        }
    }
    
    func getCurrentTimeInQueue() -> TimeInterval {
        if (self.isInQueue()) {
            return self.addedToQueueAt.timeIntervalSinceNow
        } else {
            return 0
        }
    }
    
    func getCurrentTimeOnTop() -> TimeInterval {
        if (self.isInQueue()) && (self.onTop != nil)  {
            return self.onTop?.timeIntervalSinceNow ?? 0
        } else {
             return 0
        }
    }
    
    func removeFromQueue() {
        self.removedFromQueueAt = Date.now
        self.updateTimeOnTop()
        self.onTop = nil
    }
    
    
    
    // On Top
    func toggleOnTop() {
        self.onTop = Date.now
    }
    
    func updateTimeOnTop() {
        if self.isInQueue() && (self.onTop != nil) {
            self.timeOnTop += getCurrentTimeOnTop()
        }
    }

    
    
    
    
    func addVerb(_ verb: Verb) {
        self.verb.append(verb)
        self.modifiedAt = Date.now
    }
    
    func addCategory(_ category: Category) {
        self.category.append(category)
        self.modifiedAt = Date.now
    }
    
    func addTag(_ tag: Tag) {
        self.tags.append(tag)
        self.modifiedAt = Date.now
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
        self.deletedAt = Date.now
    }
    
}
