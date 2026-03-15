# Top Note App

Premise: the full shipping version of the idea, rebuilt around cards so notes, flashcards, and to-dos could all resurface through one widget-first flow.

- Date range: February 28, 2025 to January 18, 2026 in the preserved git history, with local edits also present in this archive snapshot
- Status: `working version`
- Stack: SwiftUI, SwiftData, WidgetKit, TipKit, CloudKit, FoundationModels
- Role in the archive: the clearest and most complete expression of the resurfacing idea

## Why This Exists

This folder is the center of the archive. It is where the earlier prototypes become a real product with real user-facing choices and real maintenance cost.

## What Changed Here

Compared with the October 2024 TopNote prototype, the key shift is the card model. Notes, flashcards, and to-dos stop being separate product ideas and become different kinds of one resurfacing object. That makes the widget-first experience much more coherent, but it also increases the cost of the app over time.

## What Is Inside

- [TopNote](TopNote) contains the main app code.
- [TopNoteWidget](TopNoteWidget) contains the widget target.
- [TopNote.xcodeproj](TopNote.xcodeproj) preserves the Xcode project and version history settings.
- App Store listing: https://apps.apple.com/us/app/top-note/id6742725271

## Technical Notes

This branch accumulates a lot of real product complexity: folders, tags, import and export, image support, CloudKit sync handling, migration error handling, widget actions, and later on-device AI generation. That is part of why it matters. It proves the resurfacing idea works, and it also shows what became expensive about keeping everything inside one app.

## How To Read This Folder

Read this as a shipping case study rather than a neat final answer. It is the strongest version in the archive, but it is preserved with unfinished edges intact because those edges are part of the story.

## Related Entries

- Earlier product identity: [../../native-queue-evolution/topnote-widget-prototype](../../native-queue-evolution/topnote-widget-prototype)
- Internal architecture branch: [../tnote-refactor-snapshot](../tnote-refactor-snapshot)
- Supporting assets and posts: [../top-note-assets-and-writing](../top-note-assets-and-writing)
- Full essay: [../../../docs/top-note-lineage.md](../../../docs/top-note-lineage.md)
