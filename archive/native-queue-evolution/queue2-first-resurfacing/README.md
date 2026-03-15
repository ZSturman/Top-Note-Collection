# Queue2

Premise: the first native version where the resurfacing queue itself becomes the product instead of one feature inside a larger note system.

- Date range: August 23-26, 2024
- Status: `prototype`
- Stack: SwiftUI, SwiftData, WidgetKit
- Role in the archive: the first clean statement of the core interaction

## Why This Exists

This is the turning point. The earlier web and monorepo work was broad. `Queue2` narrows the idea to a single item with timing, priority, skip behavior, and the expectation that it will return.

## What Changed Here

The scope drops dramatically. Instead of solving post-its, documents, auth, and shared clients, this version tries to solve one resurfacing loop well enough to feel real.

## What Is Inside

- [Queue](Queue) contains the SwiftUI app and the `QueueItem` model.
- [QueueWidget](QueueWidget) contains the early widget target.
- [Queue.xcodeproj](Queue.xcodeproj) preserves the Xcode project configuration.

## Technical Notes

The important technical move here is not complexity. It is restraint. `QueueItem` is simple enough that the interaction becomes obvious.

## How To Read This Folder

If you only read one early prototype before jumping to the later Top Note branch, read this one. It is the shortest path to the central idea.

## Related Entries

- Previous phase: [../../broad-scope-experiments/README.md](../../broad-scope-experiments/README.md)
- Next experiment: [../notepopper](../notepopper)
- Longer essay: [../../../docs/top-note-lineage.md](../../../docs/top-note-lineage.md)
