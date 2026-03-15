//
//  NotePopperApp.swift
//  NotePopper
//
//  Created by Zachary Sturman on 10/1/24.
//

import SwiftUI
import SwiftData


@main
struct NotePopperApp: App {
    var sharedModelContainer: ModelContainer = {
        let schema = Schema([
            PoppedNoteOld.self,
        ])
        let modelConfiguration = ModelConfiguration(schema: schema, isStoredInMemoryOnly: false)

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
