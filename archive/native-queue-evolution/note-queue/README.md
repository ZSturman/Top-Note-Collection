# Note Queue

Premise: the first version that feels fully readable as a queue product rather than a sketch, with explicit due dates and clearer queue states.

- Date range: October 17-19, 2024
- Status: `working version`
- Stack: SwiftUI, SwiftData, WidgetKit
- Role in the archive: the first structurally calm and clearly usable queue system

## Why This Exists

This folder matters because it turns the idea into something that feels testable in daily life. It is still note-centric, but the states are cleaner and the resurfacing logic is easier to reason about.

## What Changed Here

Compared with `PoppedNote`, this version is more explicit about queue membership and when an item should return. The system feels less like a rich note tracker and more like a working resurfacing loop.

## What Is Inside

- [Note Queue](Note%20Queue) contains the app target.
- [Shared](Shared) contains the queue-oriented note model.
- [Note Queue Widget](Note%20Queue%20Widget) preserves the widget target.
- [Note Queue.xcodeproj](Note%20Queue.xcodeproj) preserves the project setup.

## Technical Notes

This is one of the best folders for understanding the transition from note app thinking to queue system thinking. The model has enough state to work, but not so much that the concept becomes buried.

## How To Read This Folder

If you want the shortest narrative arc inside the October branches, read `Queue2`, then `Note Queue`, then the October `TopNote` prototype.

## Related Entries

- Earlier queue branch: [../queue2-first-resurfacing](../queue2-first-resurfacing)
- Previous branch: [../poppednote](../poppednote)
- Next branch: [../topnote-widget-prototype](../topnote-widget-prototype)