//
//  PoppedNoteApp.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/14/24.
//

import SwiftUI
import SwiftData

@main
struct PoppedNoteApp: App {
    var sharedModelContainer: ModelContainer = {
        let schema = Schema([
            PoppedNote.self
        ])
        let modelConfiguration = ModelConfiguration(schema: schema)

        do {
            return try ModelContainer(for: schema, configurations: [modelConfiguration])
        } catch {
            fatalError("Could not create ModelContainer: \(error)")
        }
    }()

    var body: some Scene {
        WindowGroup {
            ContentView()
        }
        .modelContainer(sharedModelContainer)
    }
}
