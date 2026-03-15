# TNote Refactor Snapshot

Premise: a mid-development architectural rethink that reorganized the app around managers, folders, tags, and a `PlainCard` model to test whether the growing product needed a cleaner internal shape.

- Date range: March 13-16, 2025
- Status: `internal refactor snapshot`
- Stack: SwiftUI, SwiftData
- Role in the archive: the clearest preserved record of architectural uncertainty inside the shipping period

## Why This Exists

This folder is not a separate app in the same way the October prototypes are. It is evidence that the shipping Top Note line was still searching for the right internal structure even after the product direction was clear.

## What Changed Here

This snapshot leans harder on explicit manager objects such as `CardManager`, `FolderManager`, and `TagManager`. It reads like a branch taken to regain clarity as the app was becoming denser.

## What Is Inside

- `TNote.xcodeproj` preserves the project state for this branch.
- The app targets and supporting files capture the manager-driven architecture being tested at the time.

## Technical Notes

The value of this folder is interpretive. It helps explain why the final shipping app looks the way it does, even when the exact code in this snapshot did not become the final structure one-to-one.

## How To Read This Folder

Read this after the main Top Note app if you want to see where the architecture was straining and what kinds of structural fixes were being considered.

## Related Entries

- Main shipping line: [../top-note-app](../top-note-app)
- Public-facing materials: [../top-note-assets-and-writing](../top-note-assets-and-writing)
- Category overview: [../README.md](../README.md)