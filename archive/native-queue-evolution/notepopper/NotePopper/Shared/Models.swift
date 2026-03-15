//
//  Models.swift
//  NotePopper
//
//  Created by Zachary Sturman on 10/7/24.
//

import Foundation
import SwiftData

@Model class PoppedNoteOld {
    @Attribute(.unique) var id: UUID = UUID()  // Unique identifier
    var content: String
    @Attribute(.preserveValueOnDeletion) var dateAdded: Date = Date.now  // Use Date.now explicitly
    @Attribute(.preserveValueOnDeletion) var dateModified: Date = Date.now  // Use Date.now explicitly
    var skipCount: Int = 0  // Tracks how many times the note has been skipped

    init(content: String, dateAdded: Date = Date.now, dateModified: Date = Date.now, skipCount: Int = 0) {  // Use Date.now here too
        self.content = content
        self.dateAdded = dateAdded
        self.dateModified = dateModified
        self.skipCount = skipCount
    }

    // Function to handle skipping the note, increments the skip count
    func skip() {
        self.skipCount += 1
        self.dateModified = Date.now  // Use Date.now explicitly
    }
}
