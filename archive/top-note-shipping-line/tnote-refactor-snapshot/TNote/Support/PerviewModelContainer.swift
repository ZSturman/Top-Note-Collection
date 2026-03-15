//
//  Support:PerviewModelContainer.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//

import Foundation
import SwiftData
import SwiftUI

@MainActor
struct PreviewData {
    static let shared: PreviewData = {
        let schema = Schema([
            PlainCard.self, Folder.self, CardTag.self
        ])
        let configuration = ModelConfiguration(schema: schema, isStoredInMemoryOnly: true)

        do {
            let container = try ModelContainer(for: schema, configurations: [configuration])
            let context = container.mainContext

            // Insert sample data
            let sampleFolder = Folder(name: "Sample Folder")
            context.insert(sampleFolder)

            let sampleTag = CardTag(name: "Sample Tag")
            context.insert(sampleTag)

            let sampleCard = PlainCard(content: "Sample Card", tags: [sampleTag], folder: sampleFolder)
            context.insert(sampleCard)

            // Initialize managers with the context
            let folderManager = FolderManager(context: context)
            let cardManager = CardManager(context: context)
            let tagManager = TagManager(context: context)

            return PreviewData(
                container: container,
                folderManager: folderManager,
                cardManager: cardManager,
                tagManager: tagManager
            )
        } catch {
            fatalError("Failed to create preview ModelContainer: \(error)")
        }
    }()

    let container: ModelContainer
    let folderManager: FolderManager
    let cardManager: CardManager
    let tagManager: TagManager
}

extension View {
    func applyPreviewData() -> some View {
        let preview = PreviewData.shared
        return self
            .modelContainer(preview.container)
            .environmentObject(preview.folderManager)
            .environmentObject(preview.cardManager)
            .environmentObject(preview.tagManager)
    }
}
