//
//  QueueItem.swift
//  Queue
//
//  Created by Zachary Sturman on 8/26/24.
//

import SwiftData
import Foundation

@Model
final class QueueItem {
    var id: UUID
    var created: Date
    var modified: Date
    var text: String
    var whenToSeeAgain: Int?
    var priority: Int
    var isArchived: Bool
    var skipCount: Int

    init(id: UUID = UUID(),          created: Date = Date(),
         modified: Date = Date(), text: String, whenToSeeAgain: Int, priority: Int = 0, isArchived: Bool = false, skipCount: Int = 0) {
        self.id = id
        self.created = created
        self.modified = modified
        self.text = text
        self.whenToSeeAgain = whenToSeeAgain
        self.priority = priority
        self.isArchived = isArchived
        self.skipCount = skipCount
    }
}
