# Top Note Collection Archive

<p align="center">
	<img src="archive/top-note-shipping-line/top-note-assets-and-writing/FolioAssets/banner.png" alt="Top Note Collection banner" width="100%" />
</p>

<p align="center">
	A curated archive of resurfacing-note experiments from 2024 to 2026, ending in the shipped Top Note app.
	<br />
	<a href="https://apps.apple.com/us/app/top-note/id6742725271">App Store listing</a>
	·
	<a href="docs/top-note-lineage.md">Read the lineage essay</a>
</p>

This repository is an archive of related but mostly independent experiments about the same broad question: how can a useful note, reminder, or flashcard return at the right moment without turning into one more neglected list.

It is not organized like a single product repository with one clean upgrade path. It is closer to a shelf of short stories that share a theme. Some folders are early web systems, some are fast native queue experiments, some are detours, and one branch became the shipping Top Note app.

If you want the long narrative first, start with [docs/top-note-lineage.md](docs/top-note-lineage.md).

## How To Read The Archive

Every major folder in this repository uses the same documentation pattern:

1. The root README explains the map of the archive.
2. Each category README explains the question being tested in that phase.
3. Each version README explains what that specific project tried, what changed, its date range, its status, and where it sits in the larger story.

The status labels are literal:

- `working version` means it was usable enough to test in real life.
- `prototype` means the core idea existed, but the surrounding product was still rough.
- `scaffold` means the structure mattered more than the product behavior.
- `internal refactor snapshot` means it documents a meaningful architectural branch, not a separate finished product.

## Repository Layout

- [archive/broad-scope-experiments](archive/broad-scope-experiments) collects the early web and monorepo attempts from April 2024, when the idea was still broad and architecture-heavy.
- [archive/native-queue-evolution](archive/native-queue-evolution) collects the SwiftUI queue experiments from August to October 2024, where the resurfacing mechanic became clear.
- [archive/top-note-shipping-line](archive/top-note-shipping-line) collects the shipping Top Note line, the March 2025 refactor snapshot, and the assets and writing that explain the product from the inside and outside.
- [docs](docs) holds longer written context that helps the rest of the archive read as a story instead of a file dump.

## Archive Index

### Broad Scope Experiments

| Folder | Dates | Status | Premise |
| --- | --- | --- | --- |
| [markov-postit-web](archive/broad-scope-experiments/markov-postit-web) | April 6-9, 2024 | `prototype` | A database-backed post-it and sheet system in Next.js and Prisma. |
| [markov-notes-file-backed-offshoot](archive/broad-scope-experiments/markov-notes-file-backed-offshoot) | 2024, exact range uncertain | `prototype` | A lighter file-backed note experiment using Next.js and Flask. |
| [postit-v1-multiplatform](archive/broad-scope-experiments/postit-v1-multiplatform) | April 25-28, 2024 | `prototype` | A much larger web/mobile/backend attempt with Nx, Expo, FastAPI, and Firebase. |
| [postits-monorepo-reset](archive/broad-scope-experiments/postits-monorepo-reset) | April 28, 2024 | `scaffold` | A cleaner monorepo reset that preserved the architecture but not much of the product behavior. |

### Native Queue Evolution

| Folder | Dates | Status | Premise |
| --- | --- | --- | --- |
| [queue2-first-resurfacing](archive/native-queue-evolution/queue2-first-resurfacing) | August 23-26, 2024 | `prototype` | The first clean queue-first native version. |
| [notepopper](archive/native-queue-evolution/notepopper) | October 1-14, 2024 | `prototype` | A note-specific resurfacing app with an early widget target. |
| [poppednote](archive/native-queue-evolution/poppednote) | October 14-17, 2024 | `prototype` | A richer queue model with tags, categories, metrics, and verbs. |
| [note-queue](archive/native-queue-evolution/note-queue) | October 17-19, 2024 | `working version` | The first version that felt clearly usable as a queue system. |
| [topnote-widget-prototype](archive/native-queue-evolution/topnote-widget-prototype) | October 20-21, 2024 | `working prototype` | The first preserved branch that used the Top Note name and treated the widget as the main surface. |
| [poppednotes-react-web-and-desktop](archive/native-queue-evolution/poppednotes-react-web-and-desktop) | October 2024 and July 2025 | `prototype` plus `scaffold` | Web and desktop detours that tested whether the idea still worked away from iOS widgets. |

### Top Note Shipping Line

| Folder | Dates | Status | Premise |
| --- | --- | --- | --- |
| [top-note-app](archive/top-note-shipping-line/top-note-app) | February 2025 to January 2026 | `working version` | The full card-based Top Note app that shipped and revealed the limits of the all-in-one approach. |
| [tnote-refactor-snapshot](archive/top-note-shipping-line/tnote-refactor-snapshot) | March 13-16, 2025 | `internal refactor snapshot` | A manager-driven architectural rethink captured mid-development. |
| [top-note-assets-and-writing](archive/top-note-shipping-line/top-note-assets-and-writing) | Mostly 2025 | `archive support material` | Icons, screenshots, folio assets, references, and public posts that explain how the app was presented. |

## Notes On Provenance

Several of these projects originally carried their own nested git histories. Those histories were flattened so this collection can behave as one normal GitHub repository, but the README files preserve the main date ranges, statuses, and original role of each archive unit.

## Publishing Notes

- [CONTRIBUTING.md](CONTRIBUTING.md) explains how to treat this repository as an archive first and a codebase second.
- [LICENSE.md](LICENSE.md) documents the permissive reuse terms for the code and supporting archive material.
- [.gitignore](.gitignore) keeps generated files from the mixed Node, Python, Swift, Rust, and Xcode projects out of the published history.

## Suggested Reading Paths

1. Start with [docs/top-note-lineage.md](docs/top-note-lineage.md) if you want the full essay first.
2. Start with [archive/native-queue-evolution/queue2-first-resurfacing](archive/native-queue-evolution/queue2-first-resurfacing) if you want the shortest path to the core idea.
3. Start with [archive/top-note-shipping-line/top-note-app](archive/top-note-shipping-line/top-note-app) if you want the finished product before reading its prehistory.
