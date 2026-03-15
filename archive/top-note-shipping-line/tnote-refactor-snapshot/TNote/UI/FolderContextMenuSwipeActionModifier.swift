//
//  FolderContextMenuSwipeActionModifier.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//


import SwiftUI

struct FolderContextMenuSwipeActionsModifier: ViewModifier {
    var folder: Folder
    @EnvironmentObject var folderManager: FolderManager
    
    

    func body(content: Content) -> some View {
        content
            .contextMenu {
                Button {
                    folderManager.showFolderRenameForm.toggle()
                } label: {
                    Label("Edit", systemImage: "pencil")
                }
                Button(role: .destructive) {
                    do {
                        try folderManager.deleteFolder(folder)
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
                        try folderManager.deleteFolder(folder)
                    } catch {
                        print("Error Deleting Card")
                    }
                } label: {
                    Label("Delete", systemImage: "trash")
                }
            }
    }
}
