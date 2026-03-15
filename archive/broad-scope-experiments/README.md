# Broad Scope Experiments

This branch of the archive holds the April 2024 versions that were still trying to solve the problem as a broad post-it or note platform. The ideas here are ambitious, sometimes impressively so, but they usually attack too many surfaces at once: web, mobile, backend, auth, shared packages, document structure, and only then the resurfacing behavior that later becomes the real center of gravity.

That is why these folders matter. They show the cost of starting wide before the interaction model has earned the architecture around it.

## What This Phase Was Testing

- Could small notes or post-its be given enough structure to behave like real objects with states, relationships, and persistence?
- Could the same idea justify a shared web/mobile/backend stack?
- Would stronger architecture clarify the product, or only postpone the harder design decision?

## Folders In This Branch

| Folder | Status | Why It Matters |
| --- | --- | --- |
| [markov-postit-web](markov-postit-web) | `prototype` | The earliest preserved web version with a real data model. |
| [markov-notes-file-backed-offshoot](markov-notes-file-backed-offshoot) | `prototype` | A lighter file-backed offshoot that shows the same question being asked in a smaller way. |
| [postit-v1-multiplatform](postit-v1-multiplatform) | `prototype` | The most ambitious early attempt: web, mobile, backend, auth, and shared packages. |
| [postits-monorepo-reset](postits-monorepo-reset) | `scaffold` | A reset that preserved the architecture but exposed how little of the product had really settled. |

## How To Read This Branch

Read these entries as early drafts with real lessons, not as failed versions of the final app. They are about scale, packaging, and system shape. The next branch of the archive narrows the problem down until the resurfacing queue itself becomes the product.

When you are ready for that shift, continue to [../native-queue-evolution](../native-queue-evolution).