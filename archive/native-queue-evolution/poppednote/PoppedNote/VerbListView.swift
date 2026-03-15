//
//  VerbListView.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/17/24.
//


import Foundation
import SwiftUI
import SwiftData


struct VerbListView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \Verb.dateLastUsed, order: .reverse) var verbs: [Verb]
    var presetVerbs: [Verb] = Verb.presets
    var note: PoppedNote
    
    var body: some View {
   
            
    
            List {
                ForEach(presetVerbs) { verb in
                    HStack{
                    Button(action: {
                        note.addVerb(verb)
                    }) {
               
                            Text(verb.name)
                        
                        
                    }
                }

            }
     
        }
    }
    
    
    
    
}
