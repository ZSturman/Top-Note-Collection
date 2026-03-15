//
//  Card+Extensions.swift
//  TopNote
//
//  Created by Zachary Sturman on 3/4/25.
//

import Foundation
import WidgetKit

extension PlainCard {
    // MARK: - Card Classification
    /// Updates the card type.
    func updateCardType(cardType: CardType) async throws {
        self.cardType = cardType
    }
    
    // MARK: - Flags
    /// Toggles whether the card is marked as essential.
    func toggleIsEssential() async throws {
        self.isEssential.toggle()
    }
    
    /// Toggle is archived feature
    func putCardInArchive() async throws {
        self.isArchived = Date()
    }
    /// Toggle is archived feature
    func removedCardFromArchive() async throws {
        self.isArchived = nil
    }
    
    func deleteCard() async throws {
        self.isDeleted = Date()
    }
    
    func unDeleteCard() async throws {
        self.isDeleted = nil
    }
    
    ///  Toggles the dynamic timeframe feature.
    func toggleIsDynamic() async throws {
        self.isDynamic.toggle()
    }
    
    /// Updates the priority value of the card.
    func updatePriorityValue(priority: CardPriority) async throws {
        self.priority = priority
    }
    
    // MARK: - Spaced Repetition Settings
    /// Adjusts the spaced timeframe using a multiplier.
    func updateSpacedTimeframeProgramatically(multiplier: Double) async throws {
        let newTimeframe: Int = Int(Double(self.spacedTimeFrame) * multiplier)
        
        if newTimeframe < 1 {
            self.spacedTimeFrame = 1
        } else if newTimeframe > 8760 {
            self.spacedTimeFrame = 8760
        } else {
            self.spacedTimeFrame = newTimeframe
        }
    }
    
//    /// Manually updates the spaced timeframe and adjusts the next queue date if applicable.
//    func manuallyUpdateSpacedTimeFrame(newValue: Int) async throws {
//        self.spacedTimeFrame = newValue
//        
//        if self.isEnqueue(currentDate: Date()) { return }
//        if let newNextDate = Calendar.current.date(byAdding: .hour, value: newValue, to: self.lastRemovedFromQueue ?? self.createdAt) {
//            self.nextTimeInQueue = newNextDate
//        }
//        WidgetCenter.shared.reloadAllTimelines()
//    }
//    
//    /// Adds the card to the queue.
//    func addCardToQueue(currentDate: Date) async throws {
//        self.nextTimeInQueue = currentDate
//    }
//    
//    /// Updates the next queue date based on the current date.
//    func updateNextInQueueDate(at currentDate: Date) async throws {
//        if let newNextDate = Calendar.current.date(byAdding: .hour, value: self.spacedTimeFrame, to: currentDate) {
//            self.nextTimeInQueue = newNextDate
//        }
//    }
//    
//
//    /// Returns the time interval until the card is next queued.
//    func timeUntilNextInQueue(currentDate: Date) -> TimeInterval {
//        return self.nextTimeInQueue.timeIntervalSince(currentDate)
//    }
//    
//    /// Returns the number of hours until the card is queued.
//    func hoursUntilQueued(currentDate: Date) -> Int {
//        return Calendar.current.dateComponents([.hour], from: currentDate, to: nextTimeInQueue).hour ?? 0
//    }
    
    // MARK: - Relationships
    // add tags
    
    // remove tags
    
    /// Moves the card to a specified folder.
    func moveToFolder(folder: Folder?) async throws {
        self.folder = folder
    }
    

//    // MARK: Queue Functions
//    /// Determines if the card is due to be enqueued.
//    func isEnqueue(currentDate: Date) -> Bool {
//        return currentDate >= nextTimeInQueue
//    }
    
    
    /// Removes the card from the queue and optionally archives it.
//    func removePlainCardFromQueue(at removalDate: Date, isSkip: Bool, toArchive: Bool = false) async throws {
//        if toArchive {
//            self.nextTimeInQueue = .distantFuture
//        } else if isSkip {
//            self.skipCount += 1
//            try await updateSpacedTimeframeProgramatically(multiplier: 0.5)
//        }
//        
//        // Record removal and reset relevant properties.
//        self.lastRemovedFromQueue = removalDate
//        if toArchive == true {
//            self.isArchived = Date()
//        } else {
//            try await updateNextInQueueDate(at: removalDate)
//        }
//    }
//    
//    
    
    
    // MARK: Flash Card
    
    // toggle beenFlipped
    func toggleBeenFlipped() async throws {
        self.beenFlipped.toggle()
    }
    
//    /// Submits a flashcard rating and, if enabled, dynamically adjusts the spaced timeframe.
//    func addFlashcardRating(currentDate: Date, rating: CardRating) async throws {
//        if self.isDynamic {
//            switch rating {
//            case .easy:
//                try await updateSpacedTimeframeProgramatically(multiplier: 1.5)
//            case .medium:
//                try await updateSpacedTimeframeProgramatically(multiplier: 1)
//            case .hard:
//                try await updateSpacedTimeframeProgramatically(multiplier: 0.5)
//            }
//        }
//        self.rating.append(contentsOf: [rating])
//    }
//    
//    /// Removes the card from the queue and optionally archives it.
//    func removeFlashCardFromQueue(at removalDate: Date, isSkip: Bool, toArchive: Bool = false) async throws {
//
//        self.beenFlipped = false
//        try await removePlainCardFromQueue(at: removalDate, isSkip: isSkip, toArchive: toArchive)
//
//    }
    

}

