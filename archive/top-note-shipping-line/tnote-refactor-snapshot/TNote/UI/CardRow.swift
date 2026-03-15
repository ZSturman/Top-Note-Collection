//
//  CardRow.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//

import SwiftUI
import SwiftData

struct CardRow: View {
    @EnvironmentObject var cardManager: CardManager
    var card: PlainCard

    var body: some View {
        Button(action: {
            cardManager.selectedCard = card
        }) {
            Text("Card \(card.content)")
        }
    
    }
}

#Preview {
    let defaultCard = PlainCard()
    CardRow(card: defaultCard)
}
