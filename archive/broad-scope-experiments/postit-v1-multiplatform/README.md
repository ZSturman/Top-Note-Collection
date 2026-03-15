# Postit-v1

Premise: an ambitious attempt to turn the idea into a real multi-platform product with shared code, authentication, a Python backend, and both web and mobile clients.

- Date range: April 25-28, 2024 in the surviving git history, with a larger snapshot preserved here
- Status: `prototype`
- Stack: Nx, Next.js, Expo or React Native, FastAPI, Firebase
- Role in the archive: the most expansive early attempt, and the clearest proof that scope outran clarity

## Why This Exists

This folder is what happens when the idea starts to feel serious enough to deserve real architecture. It pushes toward a full ecosystem instead of a small experiment.

## What Changed Here

Compared with the earlier Markov branches, this version adds auth, shared packages, separate client and server surfaces, and a much larger product frame. It is not just about notes anymore. It is about whether the note idea should become a whole platform.

## What Is Inside

- [client](client) contains the Nx client workspace and most of the UI-facing code.
- [server](server) contains the FastAPI backend.
- [schemas](schemas), [itemsToKeepForClient](itemsToKeepForClient), [SHAREDRef](SHAREDRef), and [WEBRef](WEBRef) preserve related implementation material and references from this phase.

## Technical Notes

This is the broadest architectural bet in the archive before the work narrows to native queue experiments. Its value is partly technical and partly cautionary: good structure cannot compensate for an unresolved core interaction.

## How To Read This Folder

Read this as an archive of ambition. It shows how seriously the problem was already being taken, even before the queue model made the product easier to explain.

## Related Entries

- Previous broad experiment: [../markov-postit-web](../markov-postit-web)
- Architectural reset: [../postits-monorepo-reset](../postits-monorepo-reset)
- Later simplification: [../../native-queue-evolution/queue2-first-resurfacing](../../native-queue-evolution/queue2-first-resurfacing)