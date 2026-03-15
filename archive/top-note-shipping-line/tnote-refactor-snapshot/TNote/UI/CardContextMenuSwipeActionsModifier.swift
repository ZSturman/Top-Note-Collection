//
//  Cards_ContextMenu+SwipeActions.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//

import SwiftUI

struct CardContextMenuSwipeActionsModifier: ViewModifier {
    var card: PlainCard
    @EnvironmentObject var cardManager: CardManager

    func body(content: Content) -> some View {
        content
            .contextMenu {
                Button {
                    // Edit action for the card.
                    // Implement your editing functionality.
                    cardManager.editCard(card)
                } label: {
                    Label("Edit", systemImage: "pencil")
                }
                Button(role: .destructive) {
                    do {
                        try cardManager.deleteCard(card)
                    } catch {
                        print("Error Deleting Card")
                    }
                } label: {
                    Label("Delete", systemImage: "trash")
                }
            }
            .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                Button(role: .destructive) {
                    do {
                        try cardManager.deleteCard(card)
                    } catch {
                        print("Error Deleting Card")
                    }
                } label: {
                    Label("Delete", systemImage: "trash")
                }
            }
    }
}
