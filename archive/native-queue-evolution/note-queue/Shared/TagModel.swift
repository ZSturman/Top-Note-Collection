//
//  TagModel.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftData
import SwiftUI


@Model class Tag {
    @Attribute(.unique) var id: UUID = UUID()
    var name: String
    var dateLastUsed: Date?
    var dateCreated: Date

    init(name: String, dateCreated: Date = Date.now) {
        self.name = name
        self.dateCreated = dateCreated
    }

}

// Preset Tags list
extension Tag {
    static var presets: [Tag] {
        [
            .init(name: "Reminders"),
            .init(name: "Work"),
            .init(name: "Personal"),
            .init(name: "Finances"),
            .init(name: "Travel"),
            .init(name: "Health"),
            .init(name: "Other"),
            ]
    }
}
