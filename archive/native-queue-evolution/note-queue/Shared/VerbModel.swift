//
//  VerbModel.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftData
import SwiftUI


@Model class Verb {
    @Attribute(.unique) var id: UUID = UUID()
    var name: String
    var dateLastUsed: Date?
    var dateCreated: Date

    init(name: String, dateCreated: Date = Date.now) {
        self.name = name
        self.dateCreated = dateCreated
    }

}

// Preset Verb list
extension Verb {
    static var presets: [Verb] {
        [
            .init(name: "Do"),
            .init(name: "Share"),
            .init(name: "Update"),
            .init(name: "Create"),
            .init(name: "Revist"),
            .init(name: "Reformat"),
            .init(name: "Delete"),
            ]
        }
}
