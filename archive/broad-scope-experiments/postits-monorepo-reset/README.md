# Postits Monorepo

Premise: a cleaner monorepo reset that kept the shared-workspace architecture while exposing how little of the actual product had settled.

- Date range: April 28, 2024
- Status: `scaffold`
- Stack: Nx, shared web and mobile workspace, package-based structure
- Role in the archive: the point where architecture becomes clearer than the product

## Why This Exists

After the heavier `Postit-v1` push, this branch looks like an attempt to restart with a tidier shared workspace. It matters because it shows the discipline to reset the structure without pretending the core idea was already solved.

## What Changed Here

The monorepo is cleaner, but the product behavior is lighter. That contrast is the point. It reveals that architecture alone was not going to answer the underlying design question.

## What Is Inside

- [apps](apps) holds application entry points.
- [mobile](mobile), [shared](shared), [tools](tools), and [web](web) preserve the intended workspace shape.
- `nx.json`, `package.json`, and the workspace config files document how the project was being packaged at the time.

## Technical Notes

This folder is useful if you care about workspace design and package boundaries. It is less useful as a finished product artifact, which is why it is labeled as a scaffold rather than a working version.

## How To Read This Folder

Read this after `Postit-v1` to see the reset. Then move forward to the native queue branch to see where the work finally narrows enough to gain momentum.

## Related Entries

- Previous attempt: [../postit-v1-multiplatform](../postit-v1-multiplatform)
- Earlier data-model branch: [../markov-postit-web](../markov-postit-web)
- Next phase: [../../native-queue-evolution/queue2-first-resurfacing](../../native-queue-evolution/queue2-first-resurfacing)
