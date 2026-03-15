//
//  TNoteTests.swift
//  TNoteTests
//
//  Created by Zachary Sturman on 3/13/25.
//

import Testing
import SwiftData
//import CoreTransferable
import SwiftUI

@Suite
struct CardTests {
    var container: ModelContainer
    var modelContext: ModelContext
    var cardManager: CardManager

    @MainActor
    init() async throws {
        let configuration = ModelConfiguration(isStoredInMemoryOnly: true)
        container = try ModelContainer(for: PlainCard.self, configurations: configuration)
        modelContext = container.mainContext
        cardManager = CardManager(context: modelContext)
    }
    
    @Test
    @MainActor
    func addCardTest() async throws {
        let initialCards = try cardManager.fetchCards()
        try cardManager.addCard(with: "Test card")
        let newCards = try cardManager.fetchCards()
        #expect(newCards.count == initialCards.count + 1)
    }

    
    @Test
    @MainActor
    func sortCardsTest() async throws {
        // Insert cards in unsorted order.
        try cardManager.addCard(with: "Banana")
        try cardManager.addCard(with: "Cherry")
        try cardManager.addCard(with: "Apple")
        
        // Verify ascending sort.
        let ascending = try cardManager.fetchCards(sortedBy: [SortDescriptor(\PlainCard.content, order: .forward)])
        #expect(ascending.map { $0.content } == ["Apple", "Banana", "Cherry"])
        
        // Verify descending sort.
        let descending = try cardManager.fetchCards(sortedBy: [SortDescriptor(\PlainCard.content, order: .reverse)])
        #expect(descending.map { $0.content } == ["Cherry", "Banana", "Apple"])
    }
    
    @Test
    @MainActor
    func testDeleteCardUpdatesSelection() async throws {
        try cardManager.addCard(with: "Card To Delete")
        guard let addedCard = cardManager.selectedCard else {
            fatalError("No card selected after addition")
        }
        try cardManager.deleteCard(addedCard)
        #expect(cardManager.selectedCard == nil)
    }
    
    @Test
    @MainActor
    func testCleanupEmptyCards() async throws {
        // Add a valid card and an empty card.
        try cardManager.addCard(with: "Valid Content")
        // Create an empty card manually (simulate trimmed empty content).
        let emptyCard = PlainCard()
        emptyCard.content = " "
        modelContext.insert(emptyCard)
        try modelContext.save()
        
        // Before cleanup, we expect two cards.
        var allCards = try modelContext.fetch(FetchDescriptor<PlainCard>())
        #expect(allCards.count == 2)
        
        // Cleanup should remove the empty card.
        try cardManager.cleanupEmptyCards()
        allCards = try modelContext.fetch(FetchDescriptor<PlainCard>())
        #expect(allCards.count == 1)
    }
    
    
    // Update to Flashcard, make sure it requires back to be input
}
