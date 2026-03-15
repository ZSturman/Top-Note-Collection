//
//  NewFolderView.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//

import SwiftUI
import SwiftData

struct NewFolderView: View {
    @EnvironmentObject var folderManager: FolderManager
    @Environment(\.dismiss) var dismiss
    @State private var folderName: String = ""
    
    @Query var folders: [Folder]
    
    var body: some View {
        NavigationStack {
            Form {
                TextField("Folder name", text: $folderName)
                
                if !folderName.isEmpty && !isUnique {
                    Text("Folder name must be unique.")
                        .foregroundColor(.red)
                        .font(.footnote)
                }
                HStack {
                    
                    Button("Cancel") {
                        dismiss()
                    }
                    Button("Create") {
                        do {
                            try folderManager.addFolder(with: folderName)
                        } catch {
                            print("Error creating new folder: \(error.localizedDescription)")
                        }
                        dismiss()
                    }
                    .disabled(folderName.isEmpty || !isUnique)
                }
                .navigationTitle(Text("New Folder"))
#if os(iOS)
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .topBarLeading) {
                        Button("Cancel") {
                            dismiss()
                        }
                    }
                }
#endif
            }
            .padding()
        }
    }
    
    /// Computed property to check folder name uniqueness.
    private var isUnique: Bool {
        !folders.contains(where: { $0.name == folderName })
    }
}

#Preview {
    NewFolderView()
}
