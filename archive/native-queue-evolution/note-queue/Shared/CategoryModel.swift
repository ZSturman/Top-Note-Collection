//
//  CategoryModel.swift
//  Note Queue
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftData
import SwiftUI


@Model class Category {
    @Attribute(.unique) var id: UUID = UUID()
    var name: String
    var dateLastUsed: Date?
    var dateCreated: Date

    init(name: String, dateCreated: Date = Date.now) {
        self.name = name
        self.dateCreated = dateCreated
    }

}


// Preset Category list
extension Category {
    static var presets: [Category] {
        [
            .init(name: "Personal"),
            .init(name: "Work"),
            .init(name: "Family"),
            .init(name: "Finances"),
            .init(name: "Health"),
            .init(name: "Travel"),
            .init(name: "Other"),
        ]
    }
}
