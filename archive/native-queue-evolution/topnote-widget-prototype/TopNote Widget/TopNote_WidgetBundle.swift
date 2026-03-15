//
//  TopNote_WidgetBundle.swift
//  TopNote Widget
//
//  Created by Zachary Sturman on 10/21/24.
//

import WidgetKit
import SwiftUI

@main
struct TopNote_WidgetBundle: WidgetBundle {
    var body: some Widget {
        TopNote_Widget()
        TopNote_WidgetControl()
    }
}
