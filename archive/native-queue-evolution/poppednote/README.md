# PoppedNote

Premise: a richer queue model that adds tags, categories, verbs, and queue metrics to understand not just what resurfaces, but how it behaves over time.

- Date range: October 14-17, 2024
- Status: `prototype`
- Stack: SwiftUI, SwiftData, WidgetKit
- Role in the archive: the metadata-heavy branch that deepens the queue idea

## Why This Exists

`NotePopper` proved that notes could live in the queue. `PoppedNote` asks how much more context and measurement the system should carry.

## What Changed Here

The model gets deeper fast: queue times, skip counts, seen counts, tags, categories, verbs, and action framing. The app is still experimental, but it is thinking like a system now rather than a simple note list.

## What Is Inside

- [PoppedNote](PoppedNote) contains the app views and queue-focused UI.
- [Shared](Shared) contains the richer `PoppedNote` model.
- [PoppedNoteWidget](PoppedNoteWidget) preserves the widget target for this branch.

## Technical Notes

This version is valuable because it shows both growth and risk. The richer metadata explains where the later card system comes from, but it also shows how quickly the product could become heavy again.

## How To Read This Folder

Read this as the branch where the queue starts acting like a behavior engine. The next version is notable partly because it regains clarity.

## Related Entries

- Previous version: [../notepopper](../notepopper)
- Next version: [../note-queue](../note-queue)
- Later descendant: [../../top-note-shipping-line/top-note-app](../../top-note-shipping-line/top-note-app)