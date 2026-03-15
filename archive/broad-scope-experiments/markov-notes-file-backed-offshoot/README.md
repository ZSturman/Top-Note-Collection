# Markov Notes Src Offshoot

Premise: a lighter note experiment that shifted from database-heavy structure toward file-backed notes and batch operations.

- Date range: 2024, exact range uncertain in this preserved copy
- Status: `prototype`
- Stack: Next.js client, Flask server, markdown files, filesystem watcher
- Role in the archive: the side path that proves the same problem kept returning in different technical forms

## Why This Exists

This version matters because it shows the idea being re-asked in a smaller, more local way. Instead of a broad multi-surface product, it leans toward markdown-backed notes, local file management, and batched edits.

## What Changed Here

The architecture is lighter than the Prisma and monorepo branches, but the motivation is familiar: short pieces of information, stateful handling, and a suspicion that ordinary notes need some stronger behavior around them.

## What Is Inside

- [client](client) contains the Next.js front end.
- [server](server) contains the Flask backend.
- [references](references) preserves supporting material tied to this offshoot.
- [NoteCardController.ts](NoteCardController.ts) hints at the recurring card-like abstraction before the later card model becomes explicit.

## Technical Notes

This is one of the clearest examples of the archive refusing to stay attached to a single stack. The product question survives even when the persistence model and app shape change.

## How To Read This Folder

Treat the date range carefully. This folder belongs in the broad-scope phase, but it survives as an offshoot rather than a perfectly bounded product version.

## Related Entries

- Nearby: [../markov-postit-web](../markov-postit-web)
- Nearby: [../postit-v1-multiplatform](../postit-v1-multiplatform)
- Category overview: [../README.md](../README.md)