//
//  NewNoteTextEditorIOS.swift
//  TopNote
//
//  Created by Zachary Sturman on 10/21/24.
//

import Foundation
import SwiftUI
import SwiftData
import UIKit

struct NewNoteTextEditorIOS: View {
    @Environment(\.modelContext) private var modelContext
    
    // Bind directly to the note content
    @State private var tempNote: Note = Note(content: "")
    
    var body: some View {
        VStack {
            
            FocusableTextView(text: $tempNote.content, onFocus: true)
                .padding(16)
                .lineSpacing(5)
                .toolbar {
                    ToolbarItem(placement: .bottomBar) {
                        HStack {
                            if (tempNote.deletedAt == nil) {
                                tempNote.getInQueueStatusForButton()
                                if (!tempNote.inQueue) {
                                    Button(action: tempNote.toggleNeedToUse) {
                                        tempNote.getNeedToUseStatusColor()
                                    }
                                    Button(action: tempNote.updateSpacedTimeframe) {
                                        tempNote.getRepeatedPriorityValue()
                                    }
                                }
                                
                                Button(action: tempNote.toggleArchived) {
                                    if (tempNote.archivedAt == nil) {
                                        Text(Image(systemName: "archivebox"))
                                    } else {
                                        Text(Image(systemName: "archivebox.fill"))
                                    }
                                }
                                
                            }
                            Button(action: tempNote.deleteNote) {
                                tempNote.getDeleteStatus()
                            }
                        }
                    }
                }
            Spacer()
            
            
            
        }
        
        .onDisappear {
            modelContext.insert(tempNote)
            do {
                try modelContext.save()
            } catch {
                print("Failed to save note: \(error)")
            }
        }
    }
}





struct FocusableTextView: UIViewRepresentable {
    @Binding var text: String
    var onFocus: Bool
    
    func makeUIView(context: Context) -> UITextView {
        let textView = UITextView()
        textView.font = UIFont.systemFont(ofSize: 17)
        textView.isEditable = true
        textView.isSelectable = true
        textView.isUserInteractionEnabled = true
        textView.delegate = context.coordinator
        
        if onFocus {
            textView.becomeFirstResponder() // Automatically focus on load
        }
        
        return textView
    }
    
    func updateUIView(_ uiView: UITextView, context: Context) {
        uiView.text = text
    }
    
    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }
    
    class Coordinator: NSObject, UITextViewDelegate {
        var parent: FocusableTextView
        
        init(_ parent: FocusableTextView) {
            self.parent = parent
        }
        
        func textViewDidChange(_ textView: UITextView) {
            parent.text = textView.text
        }
    }
}
