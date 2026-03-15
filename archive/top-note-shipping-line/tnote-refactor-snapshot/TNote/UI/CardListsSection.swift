//
//  CardListsSection.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//

import SwiftUI

struct CardListsSection: View {
    
    var header: String
    var footer: String?
    var cards: [PlainCard]
    
    
    var body: some View {
        Section(header) {
            ForEach(cards) { card in
                CardRow(card: card)
                    .cardContextMenuAndSwipeActions(for: card)
            }
        }
        .listRowSeparator(.hidden)
    }
        
}

#Preview {
    var defaultCards = [
        PlainCard(),
        PlainCard(),
        PlainCard(),
    ]
    CardListsSection(header: "Enqueue", cards: defaultCards)
}
