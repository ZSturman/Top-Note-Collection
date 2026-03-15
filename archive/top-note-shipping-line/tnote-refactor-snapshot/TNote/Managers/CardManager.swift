//
//  CardDataManager.swift
//  TNote
//
//  Created by Zachary Sturman on 3/13/25.
//

import Foundation
import SwiftData
import SwiftUI

final class CardManager: ObservableObject {
    @Published var selectedCard: PlainCard?
    let context: ModelContext
    
    init(context: ModelContext) {
        self.context = context
    }
    
    func addCard(with content: String,
                 folder: Folder? = nil,
                 tagSelection: [UUID: TagSelectionState] = [:],
                 availableTags: [CardTag] = []) throws {
        let newCard = PlainCard(content: content)
        
        // Assign the selected folder
        newCard.folder = folder
        
        // Determine which tags are selected.
        let selectedTagIDs = tagSelection.filter { $0.value == .selected }.map { $0.key }
        let selectedTags = availableTags.filter { selectedTagIDs.contains($0.id) }
        newCard.tags = selectedTags
        
        context.insert(newCard)
        try context.save()
        selectedCard = newCard
    }
    
    func fetchCards(sortedBy sortDescriptors: [SortDescriptor<PlainCard>] = []) throws -> [PlainCard] {
        let descriptor = FetchDescriptor<PlainCard>(sortBy: sortDescriptors)
        return try context.fetch(descriptor)
    }
    
    func editCard(_ card: PlainCard) {
        selectedCard = card
    }
    
    /// Deletes a given card.
    func deleteCard(_ card: PlainCard) throws {
        context.delete(card)
        if selectedCard === card {
            selectedCard = nil
        }
        try context.save()
    }
    
    
    
    /// Deletes multiple cards at once
    func deleteCards(_ cards: [PlainCard]) throws {
        for card in cards {
            context.delete(card)
        }
        try context.save()
    }
    
    func cleanupEmptyCards() throws {
        let fetchDescriptor = FetchDescriptor<PlainCard>()
        let cards = try context.fetch(fetchDescriptor)
        for card in cards {
            let trimmedContent = card.content.trimmingCharacters(in: .whitespacesAndNewlines)
            if card !== selectedCard {
                if trimmedContent.isEmpty {
                    context.delete(card)
                } else if card.cardType == .flash {
                    if card.back == nil || card.back!.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                        card.back = "No back content set"
                    }
                }
            }
        }
        try context.save()
    }

}
