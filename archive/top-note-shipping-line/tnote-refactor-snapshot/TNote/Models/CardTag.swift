//
//  Tag.swift
//  TopNote
//
//  Created by Zachary Sturman on 2/27/25.
// 

import Foundation
import SwiftData



@Model
final class CardTag {
    var id: UUID = UUID()
    var name: String = ""
    @Relationship(deleteRule: .cascade, inverse: \PlainCard.tags)
    var cards: [PlainCard]?
    
    var unwrappedCards: [PlainCard] {
        cards ?? []
    }
    
    init(name: String) {
        self.id = UUID()
        self.name = name
    }
    
}
