//
//  Card.swift
//  TopNote
//
//  Created by Zachary Sturman on 2/17/25.
//


import Foundation
import SwiftData
import WidgetKit

@Model
@DebugDescription
class PlainCard {
    // MARK: - Properties
    
    /// Unique identifier for the card.
    var id: UUID = UUID()
    
    /// Timestamp for when the card was created.
    var createdAt: Date = Date()
    
    /// Constructs a deep link URL for the card.
    @Transient
    var url: URL {
        guard let url = URL(string: "topnote://card/\(id)") else {
            fatalError("Failed to construct URL")
        }
        return url
    }
    
    // MARK: - Card Content and Classification
    var content: String
    var cardType: CardType
    
    // MARK: - Flags
    
    var isEssential: Bool = false
    var isArchived: Date? = nil
    var isDeleted: Date? = nil
    var isDynamic: Bool = false
    var priority: CardPriority

    
    // MARK: - Usage Metrics
    
    var skipCount: Int = 0
    var seenCount: Int = 0
    var enqueueAt: Date?
    var dequeuedAt: Date?
    
    // MARK: - Spaced Repetition Settings
    
    /// The time interval (in hours) used for scheduling.
    var spacedTimeFrame: Int = 240
    
    // MARK: - Relationships
    
    /// Many-to-many relationship with tags.
    @Relationship var tags: [CardTag]?
    
    /// Unwraps the tags, providing an empty array if nil.
    var unwrappedTags: [CardTag] {
        tags ?? []
    }
    
    /// Optional relationship to a folder.
    @Relationship(deleteRule: .nullify)
    var folder: Folder?
    
    // MARK: Flashcard Specific
    var beenFlipped: Bool = false
    // The relationship for ratings.
    @Relationship(deleteRule: .cascade)
    var ratings: [CardRating] = []
    var back: String? = nil
    
    init(
        id: UUID = UUID(),
        createdAt: Date = Date.now,
        content: String = "",
        cardType: CardType = .plain,
        isEssential: Bool = true,
        isArchived: Date? = nil,
        isDeleted: Date? = nil,
        isDynamic: Bool = true,
        priority: CardPriority = .none,
        skipCount: Int = 0,
        seenCount: Int = 0,
        spacedTimeFrame: Int = 240,
        enqueueAt: Date =  Calendar.current.date(byAdding: .hour, value: 240, to: .now) ?? Date.now,
        dequeuedAt: Date? = nil,
        tags: [CardTag]? = nil,
        folder: Folder? = nil,
        beenFlipped: Bool = false,
        ratings: [CardRating] = [],
        back: String? = nil
    ) {
        self.id = id
        self.createdAt = createdAt
        self.content = content
        self.cardType = cardType
        self.isEssential = isEssential
        self.isArchived = isArchived
        self.isDeleted = isDeleted
        self.isDynamic = isDynamic
        self.priority = priority
        self.skipCount = skipCount
        self.seenCount = seenCount
        self.spacedTimeFrame = spacedTimeFrame
        self.dequeuedAt = dequeuedAt
        self.tags = tags
        self.folder = folder
        self.beenFlipped = beenFlipped
        self.ratings = ratings
        self.back = back
    }
    
    
    var debugDescription: String {
        "\(content) - \(cardType.rawValue)"
    }
    
}





extension PlainCard {
    /// Removes the card from the queue and processes it based on the given action.
    func removeFromQueue(at removalDate: Date, action: RemovalAction) async throws {
        self.dequeuedAt = removalDate
        
        // First, handle archiving or deletion.
        switch action {
        case .archive:
            self.isArchived = removalDate
            
        case .delete:
            self.isDeleted = removalDate
            
        case .skip:
            self.skipCount += 1
            if self.isEssential && self.isDynamic {
                updateSpacedTimeframe()
            }
            calculateEnqueueDate(removalDate)
            
        case .next:
            calculateEnqueueDate(removalDate)
            
        case .flip(let rating):
            self.ratings.append(rating)
            if self.isEssential && self.isDynamic {
                updateSpacedTimeframe(rating)
            }
            calculateEnqueueDate(removalDate)
        }
        
    }
    
    private func updateSpacedTimeframe(_ rating: CardRating? = nil) {
        let originalDouble = Double(self.spacedTimeFrame)
        var newTimeFrame: Double = originalDouble
        if rating != nil {
            switch rating {
            case .easy:
                // Adjust based on priority when the rating is easy.
                switch priority {
                case .high:
                    newTimeFrame = originalDouble * 1.1
                case .medium:
                    newTimeFrame = originalDouble * 1.2
                case .low:
                    newTimeFrame = originalDouble * 1.3
                case .none:
                    newTimeFrame = originalDouble * 1.4
                }
                
            case .hard:
                // Adjust based on priority when the rating is hard.
                switch priority {
                case .high:
                    newTimeFrame = originalDouble - originalDouble * 0.3
                case .medium:
                    newTimeFrame = originalDouble - originalDouble * 0.2
                case .low:
                    newTimeFrame = originalDouble - originalDouble * 0.15
                case .none:
                    newTimeFrame = originalDouble - originalDouble * 0.1
                }
                
            case .medium:
                // If medium, no change is made.
                newTimeFrame = originalDouble
            case .none:
                switch priority {
                case .none:
                    newTimeFrame = originalDouble - originalDouble * 0.1
                case .low:
                    newTimeFrame = originalDouble - originalDouble * 0.15
                case .medium:
                    newTimeFrame = originalDouble - originalDouble * 0.2
                case .high:
                    newTimeFrame = originalDouble - originalDouble * 0.3
                }
            }
        }
        
        self.spacedTimeFrame = Int(newTimeFrame)
    }
    
    private func calculateEnqueueDate(_ currenDate: Date = .now) {
        self.enqueueAt = Calendar.current.date(byAdding: .hour, value: self.spacedTimeFrame, to: currenDate)
    }
}
