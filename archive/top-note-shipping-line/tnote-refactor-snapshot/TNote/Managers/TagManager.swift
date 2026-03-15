//
//  TagManager.swift
//  TNote
//
//  Created by Zachary Sturman on 3/13/25.
//
import Foundation
import SwiftData
import SwiftUI

enum TagSelectionState {
    case selected, deselected, neutral
}

final class TagManager: ObservableObject {
    @Published var allTags: [CardTag] = []
    // Maps a tag's UUID to its selection state.
    @Published var tagSelectionStates: [UUID: TagSelectionState] = [:]
    let context: ModelContext
    
    init(context: ModelContext) {
        self.context = context
    }
    
    func addTag(with name: String) throws {
        let newTag = CardTag(name: name)
        context.insert(newTag)
        try context.save()
        allTags.append(newTag)
    }
    
    // Update the selection state for a specific tag.
    func updateSelection(for tag: CardTag, to newState: TagSelectionState) {
        tagSelectionStates[tag.id] = newState
    }
    
    // Toggle the selection state for a given tag.
    func toggleTagSelection(for tag: CardTag) {
        let currentState = tagSelectionStates[tag.id] ?? .neutral
        switch currentState {
        case .neutral:
            tagSelectionStates[tag.id] = .selected
        case .selected:
            tagSelectionStates[tag.id] = .deselected
        case .deselected:
            tagSelectionStates[tag.id] = .neutral
        }
    }
    
    // Reset all tag selections to neutral.
    func resetTagSelections() {
        for tag in allTags {
            tagSelectionStates[tag.id] = .neutral
        }
    }
    
    // Delete a given tag.
    func deleteTag(_ tag: CardTag) {
        if let index = allTags.firstIndex(where: { $0.id == tag.id }) {
            allTags.remove(at: index)
            tagSelectionStates[tag.id] = nil
            context.delete(tag)
            try? context.save()
        }
    }
}
