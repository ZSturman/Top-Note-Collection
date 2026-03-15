//
//  ViewExtension.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//

import SwiftUI
import SwiftData

extension View {
    func cardContextMenuAndSwipeActions(for card: PlainCard) -> some View {
        self.modifier(CardContextMenuSwipeActionsModifier(card: card))
    }
    
    func folderContextMenuAndSwipeActions(for folder: Folder) -> some View {
        self.modifier(FolderContextMenuSwipeActionsModifier(folder: folder))
    }
}
