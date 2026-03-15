//
//  TopOfQueue.swift
//  PoppedNote
//
//  Created by Zachary Sturman on 10/17/24.
//

import Foundation
import SwiftUI

struct TopOfQueue: View {
    @Bindable var note: PoppedNote
    

    var body: some View {
        VStack {
            Text(self.note.content)
                .font(.title)
                .padding()
            Spacer()
            
        }
    }
}

