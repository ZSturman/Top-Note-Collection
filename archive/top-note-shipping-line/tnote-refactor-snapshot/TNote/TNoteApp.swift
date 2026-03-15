//
//  TNoteApp.swift
//  TNote
//
//  Created by Zachary Sturman on 3/13/25.
//

import SwiftUI
import SwiftData

@main
struct TNoteApp: App {
    let sharedModelContainer: ModelContainer
    let folderManager: FolderManager
    let tagManager: TagManager
    let cardManager: CardManager
    
    /// Default initializer (for production)
    init() {
        print(URL.applicationSupportDirectory.path(percentEncoded: false))
        self.sharedModelContainer = Self.createModelContainer(isStoredInMemoryOnly: false)
        self.folderManager = FolderManager(context: sharedModelContainer.mainContext)
        self.cardManager = CardManager(context: sharedModelContainer.mainContext)
        self.tagManager = TagManager(context: sharedModelContainer.mainContext)
    }
    
    /// Custom initializer (for testing or previews)
    init(isStoredInMemoryOnly: Bool) {
        print(URL.applicationSupportDirectory.path(percentEncoded: false))
        self.sharedModelContainer = Self.createModelContainer(isStoredInMemoryOnly: isStoredInMemoryOnly)
        self.folderManager = FolderManager(context: sharedModelContainer.mainContext)
        self.cardManager = CardManager(context: sharedModelContainer.mainContext)
        self.tagManager = TagManager(context: sharedModelContainer.mainContext)
    }
    
    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(folderManager)
                .environmentObject(cardManager)
                .environmentObject(tagManager)
        }
        .modelContainer(sharedModelContainer)
    }
    
    /// Creates a ModelContainer, supporting both persistent and in-memory storage.
    private static func createModelContainer(isStoredInMemoryOnly: Bool) -> ModelContainer {
        let schema = Schema([
            PlainCard.self, Folder.self, CardTag.self
        ])
        let modelConfiguration = ModelConfiguration(schema: schema, isStoredInMemoryOnly: isStoredInMemoryOnly)
        
        do {
            return try ModelContainer(for: schema, configurations: [modelConfiguration])
        } catch {
            fatalError("Could not create ModelContainer: \(error)")
        }
    }
}
