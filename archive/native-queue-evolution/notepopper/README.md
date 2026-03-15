# NotePopper

Premise: the first clearly note-specific native resurfacing experiment, built to test whether ordinary notes could live inside the queue idea.

- Date range: October 1-14, 2024
- Status: `prototype`
- Stack: SwiftUI, SwiftData, WidgetKit
- Role in the archive: the first note-focused branch after `Queue2`

## Why This Exists

Once the queue itself made sense, the next question was what kind of thing should live in it. `NotePopper` answers that question with plain notes.

## What Changed Here

Compared with `Queue2`, the model is no longer a generic queue item. It is a note with content, timestamps, and skip behavior. The widget target is present, but still early.

## What Is Inside

- [NotePopper](NotePopper) contains the app target and the note model.
- [NotePopperWidget](NotePopperWidget) preserves the first widget branch for this idea.
- [NotePopper.xcodeproj](NotePopper.xcodeproj) preserves the project structure.

## Technical Notes

This version is still lean, which makes it a useful bridge between the generic queue and the richer note-and-card systems that follow.

## How To Read This Folder

Read this as the moment when the archive asks whether a resurfacing system should be specifically about notes rather than generic items.

## Related Entries

- Previous version: [../queue2-first-resurfacing](../queue2-first-resurfacing)
- Next version: [../poppednote](../poppednote)
- Category overview: [../README.md](../README.md)