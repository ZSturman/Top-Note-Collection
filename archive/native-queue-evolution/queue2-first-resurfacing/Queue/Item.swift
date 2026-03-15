////
////  Item.swift
////  Queue
////
////  Created by Zachary Sturman on 8/24/24.
////
//
//import Foundation
//import SwiftData
//
//
//@Model
//final class Item {
//    var id: UUID
//    var created: Date
//    var modified: Date
//    var title: String
//    var content: String
//    var skipCount: Int
//    var priority: Priority
//    var whenToSeeAgain: Int // in minutes
//    
//    init(id: UUID = UUID(),
//         created: Date = Date(),
//         modified: Date = Date(),
//         title: String,
//         content: String,
//         skipCount: Int = 0,
//         priority: Priority,
//         whenToSeeAgain: Int = 0) {
//        self.id = id
//        self.created = created
//        self.modified = modified
//        self.title = title
//        self.content = content
//        self.skipCount = skipCount
//        self.priority = priority
//        self.whenToSeeAgain = whenToSeeAgain
//    }
//}
//
//
//enum Priority: String, Codable, CaseIterable {
//    case none = "None"
//    case low = "Low"
//    case medium = "Medium"
//    case high = "High"
//}
