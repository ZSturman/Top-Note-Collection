//
//  FolderManager.swift
//  TNote
//
//  Created by Zachary Sturman on 3/13/25.
//

import Foundation
import SwiftData
import SwiftUI

// A helper enum to represent folder selection state.
// Use .allFolders to represent no specific folder selected.
enum FolderSelection: Hashable, Identifiable {
    case allFolders
    case folder(Folder)
    
    var id: UUID? {
        switch self {
        case .allFolders:
            return nil
        case .folder(let folder):
            return folder.id
        }
    }
    
    var name: String {
        switch self {
        case .allFolders:
            return "All Folders"
        case .folder(let folder):
            return folder.name
        }
    }
}

final class FolderManager: ObservableObject {
    // By default, no specific folder is selected, meaning "all folders."
    @Published var selectedFolder: FolderSelection = .allFolders
    
    @Published var showFolderRenameForm: Bool = false

    
    let context: ModelContext

    init(context: ModelContext) {
        self.context = context
    }
    
    func addFolder(with name: String) throws {
        let newFolder = Folder(name: name)
        context.insert(newFolder)
        try context.save()
        // Optionally, update the selection to the new folder.
        selectedFolder = .folder(newFolder)
    }
    
    // A helper to update the folder selection.
    func selectFolder(_ selection: FolderSelection) {
        selectedFolder = selection
    }
    
    func deleteFolder(_ folder: Folder) throws {
        context.delete(folder)
        if selectedFolder == FolderSelection.folder(folder) {
            selectedFolder = .allFolders
        }
        try context.save()
    }
    
    func renameFolder(folder: Folder, newName: String) {
        print("NEED TO IMPLEMENT. New NAme: \(newName)")
        
    }
    
}
