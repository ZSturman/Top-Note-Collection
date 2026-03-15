//
//  Enums.swift
//  TopNote
//
//  Created by Zachary Sturman on 3/4/25.
//

import Foundation

// MARK: - Card Type

enum CardType: String, Codable, CaseIterable {
    case plain = "Plain"
    case flash = "Flash"
}

enum CardPriority: Int, Codable, Identifiable, CaseIterable {
    case none, low, medium, high
    
    var id: Self {
        self
    }

    var description: String {
        switch self {
        case .none: return "None"
        case .low:  return "Low"
        case .medium: return "Medium"
        case .high: return "High"
        }
    }
}

enum CardRating: Int, Codable, Identifiable, CaseIterable {
    case easy, medium, hard

    var id: Self {
        self
    }
    
    var description: String {
        switch self {
        case .easy:   return "Easy"
        case .medium: return "Medium"
        case .hard:   return "Hard"
        }
    }
}

enum RemovalAction {
    case archive, delete, skip, next, flip(rating: CardRating)
}

enum RemovalError: Error {
    case missingRating
}
