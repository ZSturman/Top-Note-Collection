# Markov Post-it Web

Premise: a database-backed post-it and sheet system that tried to make small notes feel like structured, persistent objects instead of loose scraps.

- Date range: April 6-9, 2024
- Status: `prototype`
- Stack: Next.js, Prisma, PostgreSQL, TipTap-adjacent content tooling
- Role in the archive: the earliest preserved version where the data model starts to look serious

## Why This Exists

This folder captures an early moment when the work was still framed as a post-it system rather than a resurfacing queue. The important shift is not the UI polish. It is the decision to treat each small note as something with state, lifecycle, timestamps, skip behavior, and relationships to larger containers.

## What Changed Here

Compared with looser note sketches, this version introduces a stronger model. The code points toward post-its, sheets, deleted states, and list views, which later makes the move to cards and queue behavior feel much less accidental.

## What Is Inside

- [postit](postit) is the main application folder.
- The existing [postit/README.md](postit/README.md) is preserved as part of the original project scaffold.
- Prisma schema and app routes document the product shape more clearly than the surviving README text does.

## Technical Notes

The important technical artifact here is the structured persistence layer. Even at this stage, the archive shows a preference for short, reusable information units rather than long documents.

## How To Read This Folder

Read this as an early data-model story. The later queue versions are simpler on the surface, but they inherit the same instinct that small items should carry state.

## Related Entries

- Nearby: [../markov-notes-file-backed-offshoot](../markov-notes-file-backed-offshoot)
- Next broader attempt: [../postit-v1-multiplatform](../postit-v1-multiplatform)
- Long narrative: [../../../docs/top-note-lineage.md](../../../docs/top-note-lineage.md)