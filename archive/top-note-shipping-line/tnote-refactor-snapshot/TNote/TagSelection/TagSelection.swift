//
//  TagSelection.swift
//  TNote
//
//  Created by Zachary Sturman on 3/13/25.

import SwiftUI
import SwiftData

struct FlowLayout: Layout {
    var spacing: CGFloat = 8
    
    func sizeThatFits(proposal: ProposedViewSize,
                      subviews: Subviews,
                      cache: inout ()) -> CGSize {
        let maxWidth = proposal.width ?? .infinity
        var width: CGFloat = 0
        var height: CGFloat = 0
        
        var currentRowWidth: CGFloat = 0
        var currentRowHeight: CGFloat = 0
        
        for subview in subviews {
            let subviewSize = subview.sizeThatFits(.unspecified)
            
            if currentRowWidth + subviewSize.width > maxWidth {
                width = max(width, currentRowWidth)
                height += currentRowHeight + spacing
                currentRowWidth = subviewSize.width
                currentRowHeight = subviewSize.height
            } else {
                currentRowWidth += subviewSize.width + spacing
                currentRowHeight = max(currentRowHeight, subviewSize.height)
            }
        }
        
        width = max(width, currentRowWidth)
        height += currentRowHeight
        
        return CGSize(width: width, height: height)
    }
    
    func placeSubviews(in bounds: CGRect,
                       proposal: ProposedViewSize,
                       subviews: Subviews,
                       cache: inout ()) {
        let maxWidth = bounds.width
        var x = bounds.minX
        var y = bounds.minY
        var currentRowHeight: CGFloat = 0
        
        for subview in subviews {
            let subviewSize = subview.sizeThatFits(.unspecified)
            
            if x + subviewSize.width > maxWidth {
                x = bounds.minX
                y += currentRowHeight + spacing
                currentRowHeight = 0
            }
            
            subview.place(at: CGPoint(x: x, y: y),
                          proposal: .unspecified)
            
            x += subviewSize.width + spacing
            currentRowHeight = max(currentRowHeight, subviewSize.height)
        }
    }
}

struct TagButton: View {
    let tag: CardTag
    let selectionState: TagSelectionState
    let onTap: () -> Void
    
    var body: some View {
        Button(action: onTap) {
            Text(tag.name)
                .padding(.horizontal, 12)
                .padding(.vertical, 6)
                .font(.subheadline)
                .foregroundColor(foregroundColor)
                .background(backgroundColor)
                .cornerRadius(8)
        }
    }
    
    private var backgroundColor: Color {
        switch selectionState {
        case .neutral:
            return Color.gray.opacity(0.2)
        case .selected:
            return Color.green.opacity(0.2)
        case .deselected:
            return Color.red.opacity(0.2)
        }
    }
    
    private var foregroundColor: Color {
        switch selectionState {
        case .neutral:
            return .gray
        case .selected:
            return .green
        case .deselected:
            return .red
        }
    }
}

struct TagsSection: View {
    @EnvironmentObject var tagManager: TagManager
    
    var body: some View {
        
        ScrollView(.vertical) {
            FlowLayout(spacing: 8) {
                ForEach(tagManager.allTags.sorted { $0.name < $1.name }) { tag in
                    let currentState = tagManager.tagSelectionStates[tag.id] ?? .neutral
                    TagButton(tag: tag, selectionState: currentState) {
                        tagManager.toggleTagSelection(for: tag)
                    }
                    .contextMenu {
                        Button(role: .destructive) {
                            tagManager.deleteTag(tag)
                        } label: {
                            Label("Delete", systemImage: "trash")
                        }
                    }
                }
            }
            .padding(.vertical, 8)
        }
        .frame(maxHeight: 200)
        
    }
}
