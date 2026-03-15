//
//  QueueView.swift
//  TNote
//
//  Created by Zachary Sturman on 3/16/25.
//

import Foundation
import SwiftUI

struct QueueView: View {
    @EnvironmentObject var folderManager: FolderManager
    
    var body: some View {
        Text("\(folderManager.selectedFolder.name)")
    }
}
