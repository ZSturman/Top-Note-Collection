# TopNote Prototype

Premise: the first preserved branch that uses the Top Note name and starts treating the widget as the main stage rather than a supporting surface.

- Date range: October 20-21, 2024
- Status: `working prototype`
- Stack: SwiftUI, SwiftData, WidgetKit
- Role in the archive: the moment the identity sharpens even before the later card model arrives

## Why This Exists

This version matters because naming changes how the project reads. What had been a queue utility starts feeling like a product direction.

## What Changed Here

Compared with `Note Queue`, the widget becomes more central and the product identity becomes easier to explain. The model is still note-based, but the future Top Note line is already visible.

## What Is Inside

- [TopNote](TopNote) contains the app target.
- [Shared](Shared) preserves the note model used in this stage.
- [TopNote Widget](TopNote%20Widget) contains the widget target.
- [TopNote.xcodeproj](TopNote.xcodeproj) preserves the project configuration.

## Technical Notes

The critical move here is conceptual more than architectural: the widget is no longer an add-on. It is becoming the product's front door.

## How To Read This Folder

Read this as the hinge between the October prototypes and the later shipping app. It is not yet the final card model, but it points directly at it.

## Related Entries

- Previous branch: [../note-queue](../note-queue)
- Later shipping line: [../../top-note-shipping-line/top-note-app](../../top-note-shipping-line/top-note-app)
- Supporting essay: [../../../docs/top-note-lineage.md](../../../docs/top-note-lineage.md)