//
//  PoppedNoteRow.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/14/24.
//

import Foundation
import SwiftUI
import SwiftData

struct PoppedNoteRow: View {
    @Bindable var note: PoppedNote
    
    var body: some View {
        NavigationLink(value: note) {
            HStack {
                VStack(alignment: .leading) {
                    Text(note.makeTitle())
                        .lineLimit(1)
                    Text(note.addedAt, style: .date)
                        .font(.caption)
                        .foregroundColor(.gray)
                }
                Spacer()
            }
        }
    }
}
