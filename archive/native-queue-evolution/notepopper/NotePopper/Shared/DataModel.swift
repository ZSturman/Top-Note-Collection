//
//  DataModel.swift
//  NotePopper
//
//  Created by Zachary Sturman on 10/13/24.
//

import SwiftUI
import SwiftData

actor DataModel {
    struct TransactionAuthor {
        static let widget = "widget"
    }

    static let shared = DataModel()
    private init() {}

    nonisolated lazy var modelContainer: ModelContainer = {
        let modelContainer: ModelContainer
        do {
            modelContainer = try ModelContainer(for: PoppedNoteOld.self)
        } catch let error {
            print("Error initializing ModelContainer: \(error.localizedDescription)")
            fatalError("Failed to create the model container: \(error)")
        }
        return modelContainer
    }()
}



extension DataModel {
    struct UserDefaultsKey {
        static let unreadNoteIdentifiers = "unreadNoteIdentifiers"
        static let historyToken = "historyToken"
    }

    var unreadNoteIdentifiersInUserDefaults: [PersistentIdentifier] {
        guard let data = UserDefaults.standard.data(forKey: UserDefaultsKey.unreadNoteIdentifiers) else {
            return []
        }
        let noteIdentifiers = try? JSONDecoder().decode([PersistentIdentifier].self, from: data)
        return noteIdentifiers ?? []
    }

    func setUnreadNoteIdentifiersInUserDefaults(_ newValue: [PersistentIdentifier]) {
        let data = try? JSONEncoder().encode(newValue)
        UserDefaults.standard.set(data, forKey: UserDefaultsKey.unreadNoteIdentifiers)
    }

    func findUnreadNoteIdentifiers() -> [PersistentIdentifier] {
        let unreadNotes = findUnreadNotes()
        return Array(unreadNotes).map { $0.persistentModelID }
    }

    private func findUnreadNotes() -> Set<PoppedNoteOld> {
        // Similar logic to fetch transactions and handle notes
        // based on historyToken and process changes in notes.
        return Set<PoppedNoteOld>()
    }
}
