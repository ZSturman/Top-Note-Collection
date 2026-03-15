# The Lineage Behind Top Note

I have been trying to solve roughly the same problem for a long time, even when the projects did not look alike on the surface. Important notes would get buried, flashcards were useful in theory but easy to neglect in practice, and reminders became part of the background the moment they looked like a list I could postpone. I kept returning to the same question: how do I make useful information come back at the right moment without asking myself to manage one more crowded system.

This folder is the record of that. Some of these versions were broad post-it or note systems, some were queue experiments, some were widget-first iOS prototypes, some were web or desktop detours, and one of them became Top Note. Top Note is the furthest I took the idea. It is also the version that made the tradeoffs easiest to see. It shipped, it accumulated real features, and it also accumulated enough complexity and enough unfinished edges that I do not think it should be the final form.

My current view is pretty simple. Top Note proved the resurfacing idea, especially the one-card-at-a-time widget experience, but it also showed me that flashcards deserve a more dedicated app than the all-in-one shape I kept pushing toward. If I keep building in this direction, I expect the next step will be a more focused flashcard product, possibly with integrations to tools like Notion acting as the backend, while I keep working on the resurfacing and widget layer that mattered most from the beginning.

## How to read this archive

When I use these labels, I mean them pretty literally:

- `working version`: something I could actually use or meaningfully test, even if it was rough
- `prototype`: a version where the core idea existed, but a lot of the surrounding product was unfinished
- `scaffold`: mostly structure, packaging, or architectural setup, with light product behavior
- `internal refactor snapshot`: not really a separate product, but a meaningful branch in how I was reorganizing the system

For dates, I tried to stay disciplined. I used nested git history first, then file header dates such as `Created by Zachary Sturman on ...`, then file birth and modification timestamps, then dated post folders and media metadata. When a date range is uncertain, I say that directly instead of smoothing it over.

## Version comparison

| Version | Date Range | Platform / Stack | Core Idea | What Changed | Status |
| --- | --- | --- | --- | --- | --- |
| `Markov_postit_prisma_zod_tiptap_next_/postit` | April 6-9, 2024 | Next.js, Prisma, PostgreSQL, TipTap-adjacent web stack | Database-backed post-its and sheets | Moved from loose note handling toward structured items with persistence and list views | `prototype` |
| `Postit-v1` | April 25-28, 2024 for surviving git history, with a larger snapshot preserved here | Nx, Next.js, Expo / React Native, FastAPI, Firebase | Shared web and mobile post-it system | Added auth, tags, API separation, and a much broader app surface | `prototype` |
| `postits-monorepo` | April 28, 2024 | Nx web/mobile monorepo | Repackage the post-it idea into a cleaner shared workspace | Preserved the monorepo idea but slimmed the product behavior down in this snapshot | `scaffold` |
| `Markov-Notes/src` offshoot | Date uncertain in this archive; preserved alongside additional archived files | Next.js, Flask, markdown files, filesystem watcher | Markdown-backed notes plus batched edits | Returned to lightweight notes and file-backed storage | `prototype` |
| `Queue2` | August 23-26, 2024 | SwiftUI, SwiftData, WidgetKit | Simple resurfacing queue with priority and "see again" timing | First clear move away from broad post-it systems and toward one resurfacing queue | `prototype` |
| `NotePopper` | October 1-14, 2024 | SwiftUI, SwiftData, WidgetKit | Notes that can be skipped and resurfaced | First note-specific native version with a widget target | `prototype` |
| `PoppedNote` | October 14-17, 2024 | SwiftUI, SwiftData, WidgetKit | Richer queued notes with queue metrics, tags, categories, verbs | Deepened the queue model and added note metadata | `prototype` |
| `PoppedNotes-React` | October 7, 2024 for the Next.js branch, plus a July 28, 2025 desktop revisit preserved here | Next.js / React, Vite + Tauri desktop revisit | Web or desktop version of queued notes | Tested grouping, sorting, editing, and a July 2025 desktop packaging revisit outside iOS | `prototype` plus `scaffold` |
| `Note Queue` | October 17-19, 2024 | SwiftUI, SwiftData, WidgetKit | Time-based queue with archive and deleted states | Added scheduled resurfacing and a clearer queue model | `working version` |
| `Other Versions/TopNote` | October 20-21, 2024 | SwiftUI, SwiftData, WidgetKit | First version under the Top Note name | The widget-first identity started to become explicit | `prototype` |
| `TNote-check for good things. Potentially Delete` | March 13-16, 2025 | SwiftUI, SwiftData | Card / folder / tag manager rewrite | Reframed the app around cards rather than notes | `internal refactor snapshot` |
| `archive/top-note-shipping-line/top-note-app` | February 28, 2025 to January 18, 2026 in git history, with active local edits still present in this archive | SwiftUI, SwiftData, WidgetKit, TipKit, CloudKit, FoundationModels | One-card resurfacing for notes, flashcards, and to-dos | Became a real shipping app with folders, tags, policies, import/export, widget actions, image support, sync handling, and AI card generation | `working version`, still unfinished |

## Chronological narrative

The cleanest way to read the archive is to follow the idea as it narrows: broad post-it systems first, then queue experiments, then widget-first note prototypes, and finally the card-based Top Note line.

## April 2024: broad post-it systems before the queue idea had narrowed

### `Markov_postit_prisma_zod_tiptap_next_/postit` (`prototype`)

Primary evidence: nested git history in `Markov-Notes/Markov_postit_prisma_zod_tiptap_next_/postit/.git`, `Markov-Notes/Markov_postit_prisma_zod_tiptap_next_/postit/prisma/schema.prisma`, `Markov-Notes/Markov_postit_prisma_zod_tiptap_next_/postit/app/page.tsx`, and `Markov-Notes/Markov_postit_prisma_zod_tiptap_next_/postit/app/postits/page.tsx`.

**What I built:** This was an early web version of the idea in a more structured form. The Prisma schema gave me `Postit` and `Sheet` models, with fields for content, timestamps, skip count, deleted state, queue state, and sheet relationships. The main pages already point toward a product shape: add a post-it, list it, sort it, separate deleted items, and eventually attach post-its to larger containers.

**What changed from before:** The biggest shift here was that I was no longer just thinking in terms of loose notes. I was trying to formalize small pieces of information into objects with state, lifecycle, and eventually queue behavior. That matters because it is very close to the card model that shows up later in Top Note.

**What became clearer:** I could see pretty early that I cared about small reusable units more than long-form documents. A short item with metadata was easier to resurface, easier to sort, and easier to move through a system than a traditional note.

**What still felt awkward:** In this snapshot the product still feels caught between a note app, a post-it board, and a queue tool. The database model is more mature than the actual UI flow, and the page structure suggests a bigger system than the implementation had really earned yet.

**Why the next version seems to have happened:** I think this branch made the data model more concrete, but it did not reduce friction enough. It still lived in the web app mindset. The August through October 2024 native branches keep trying to simplify the interaction itself, not just the data underneath it.

### `Postit-v1` (`prototype`)

Primary evidence: nested git history in `Other Versions/Postit-v1/client/.git` and `Other Versions/Postit-v1/server/.git`, `Other Versions/Postit-v1/client/apps/web/app/page.tsx`, `Other Versions/Postit-v1/client/apps/mobile/src/app/App.tsx`, `Other Versions/Postit-v1/server/app/main.py`, `Other Versions/Postit-v1/server/app/routers/postits.py`, and the preserved client/server/shared folders.

**What I built:** This is the most ambitious early web/mobile attempt in the archive. It has a separate Python backend, an Nx client workspace, shared packages, a web app, a mobile app, Firebase auth setup, tags, quick-note ideas, a dashboard concept, and enough structure to suggest I was trying to build a real multi-platform product rather than a small experiment.

**What changed from the April 6-9 build:** The scope expanded hard. Instead of just proving the idea of post-its and sheets, I was trying to prove shared packages, auth, multiple clients, API boundaries, and a fuller product surface all at once.

**What became clearer:** This version taught me that the problem was real enough to justify serious architecture work. I was not casually poking at the idea anymore. I was trying to decide whether it should exist as a proper ecosystem with web and mobile clients.

**What still felt awkward:** The ambition ran ahead of the experience. In this preserved snapshot, the backend routes are still mostly placeholders, parts of the UI are still stubs, and the product language has not narrowed enough. It is a lot of app around an interaction model that still seems unresolved.

**Why the next version seems to have happened:** I read this version as proof that the broad "post-it platform" direction was too heavy too early. The August through October 2024 native queue versions feel like a correction. They stop trying to solve everything and start focusing on resurfacing one item well.

### `postits-monorepo` (`scaffold`)

Primary evidence: nested git history in `Other Versions/postits-monorepo/.git`, `Other Versions/postits-monorepo/apps/web/app/page.tsx`, `Other Versions/postits-monorepo/apps/mobile/src/app/App.tsx`, `Other Versions/postits-monorepo/mobile/ui/src/HomeScreen.tsx`, and the shared package folders.

**What I built:** This looks like a reset of the same family of ideas into a cleaner Nx workspace. The structure is there for shared web and mobile development, but the surviving implementation is much lighter than `Postit-v1`. The web home screen is still a welcome screen, and the mobile side is mostly navigation shell.

**What changed from `Postit-v1`:** The shift here seems architectural more than product-facing. I was still interested in a shared multi-platform codebase, but I was pulling back from the more feature-heavy snapshot and re-establishing the workspace.

**What became clearer:** I cared about code organization and reusability, but structure by itself was not solving the actual product question. This version is useful because it makes that limit obvious.

**What still felt awkward:** It is mostly scaffolding. The monorepo is clear, but the resurfacing behavior that eventually matters so much in Top Note is not yet visible in the product itself.

**Why the next version seems to have happened:** I think this kind of reset made it easier to admit that the core challenge was not monorepo shape or client sharing. It was still the interaction model.

### `Markov-Notes/src` offshoot (`prototype`, date uncertain)

Primary evidence: `Markov-Notes/src/client/app/dashboard/page.tsx`, `Markov-Notes/src/client/app/appDataManager/appDataManager.ts`, `Markov-Notes/src/server/app/main.py`, and `Markov-Notes/src/server/run.py`.

**What I built:** Inside the larger `Markov-Notes` folder there is also a different notes experiment built around a Next.js client and a small Flask server that writes markdown files to disk. There is a dashboard route, a batch operation manager, and a filesystem watcher that reacts to markdown changes.

**What changed:** This seems like a swing back toward lightweight notes, file-backed storage, and batch editing, which is interesting because it sits somewhere between the database-heavy post-it branches and the August through October 2024 queue-first iOS branches.

**What became clearer:** Even when I changed stacks, I kept returning to the same two instincts: short units of information and some kind of resurfacing or deferred action model.

**What still felt awkward:** I cannot date this branch as cleanly from the copy I have here, and it does not read like a single stable product version. I see it more as supporting evidence that I was still circling the same core problem from another angle.

**Why I still count it:** It belongs in the lineage because it shows that I did not abandon the idea when one architecture cooled off. I kept re-asking the question in different technical forms.

## August 2024: the first clean native queue

### `Queue2` (`prototype`)

Primary evidence: file birth dates for `Other Versions/Queue2/Queue/ContentView.swift` on August 23, 2024, `Other Versions/Queue2/Queue/QueueItem.swift` on August 26, 2024, `Other Versions/Queue2/QueueWidget/QueueWidget.swift`, and the model in `Other Versions/Queue2/Queue/QueueItem.swift`.

**What I built:** This is the earliest version in the archive where the resurfacing mechanic is the main event. `QueueItem` has text, priority, a `whenToSeeAgain` interval, archive state, and skip count. The app lets me create items, assign a timing window, browse saved items, and show a simple widget with queued content.

**What changed from the web/post-it line:** The scope narrowed a lot. Instead of solving post-its, sheets, auth, and multiple clients, I was trying to solve one smaller behavior: capture something, assign when it should come back, and surface it again.

**What became clearer:** This is where the queue-first philosophy that stays visible through January 2026 really starts to feel clear. The key unit is not a page or a board. It is a single item with a reason to return.

**What still felt awkward:** The queue model is still simple, the widget fetch is stubbed, and the product does not yet distinguish between notes, reminders, or flashcards. It is a queue, but not yet a full resurfacing system.

**Why the next version seems to have happened:** Once the queue idea existed, the next obvious question was what kind of item should live inside it. The October branches are basically different answers to that.

## October 2024: fast iteration on native note and widget prototypes

### `NotePopper` (`prototype`)

Primary evidence: `Other Versions/NotePopper/NotePopper/PoppedNote/NotePopperApp.swift` dated October 1, 2024, `Other Versions/NotePopper/NotePopper/Shared/Models.swift` dated October 7, 2024, `Other Versions/NotePopper/NotePopper/PoppedNote/ContentView.swift`, and `Other Versions/NotePopper/NotePopperWidget/NotePopperWidget.swift` dated October 14, 2024.

**What I built:** `NotePopper` took the queue idea and focused it on notes. The model is simple: content, added and modified dates, and skip count. The app can create notes, search them, select them, edit them, and skip them. It also has a widget target, although that widget still shows placeholder timeline content and an emoji-based intent instead of the actual notes.

**What changed from `Queue2`:** The model got more specific. I was no longer dealing with generic queue items. I was trying to see whether ordinary notes could be resurfaced the same way.

**What became clearer:** Short notes fit the resurfacing idea well. They are easy to skim, easy to skip, and easy to recognize out of context.

**What still felt awkward:** The widget, which becomes the center of the product in the February 2025 Top Note line, is still mostly a shell here. The note model is also too thin to support the richer workflows I kept wanting.

**Why the next version seems to have happened:** I do not think the note-only model was expressive enough. Very quickly I started adding queue metrics, metadata, and richer states in the next branch.

### `PoppedNote` (`prototype`)

Primary evidence: `Other Versions/PoppedNote/PoppedNote/ContentView.swift`, `Other Versions/PoppedNote/Shared/PoppedNote.swift`, `Other Versions/PoppedNote/PoppedNote/QueueView.swift`, `Other Versions/PoppedNote/PoppedNote/TopOfQueue.swift`, and the widget files dated October 14-17, 2024.

**What I built:** `PoppedNote` is where the note model starts to look much more serious. The `PoppedNote` model tracks content, added and modified dates, deleted state, skip count, seen count, queue entry and removal times, time on top, time in queue, whether something needs to be acted on, a spaced timeframe, and arrays for verbs, categories, and tags.

**What changed from `NotePopper`:** This is a deeper queue system, not just a note list with a skip button. I was trying to understand queue behavior as a first-class thing: what got surfaced, how long it stayed there, how often it was seen, and what kind of action it required.

**What became clearer:** I was no longer just building a note app. I was building a behavior system around notes. That distinction matters because Top Note eventually becomes exactly that.

**What still felt awkward:** The scope was growing again. Verbs, categories, tags, queue timing, need-to-use state, and widget targets all make sense individually, but together they were making the product heavier before I had simplified the core interaction enough.

**Why the next version seems to have happened:** The answer seems to have been simplification through better structure, not less ambition. `Note Queue` keeps the queue logic but organizes it more cleanly.

### `PoppedNotes-React` (`prototype` plus `scaffold`)

Primary evidence: nested git history in `Other Versions/PoppedNotes-React/popped-notes_a/.git` with an initial commit on October 7, 2024, `Other Versions/PoppedNotes-React/popped-notes_a/app/page.tsx`, `dummyData.ts`, `components/Header.tsx`, `components/Sidebar.tsx`, `components/NoteTextbox.tsx`, and the `Other Versions/PoppedNotes-React/popped-notes_1` Tauri branch preserved here with files modified on July 28, 2025.

**What I built:** The October 2024 Next.js branch is a real prototype. It has dummy note data, add-note behavior, sorting by updated date, created date, and skip count, grouped sidebar sections, a selected note editor, and placeholder settings. A separate `popped-notes_1` branch, preserved here with files modified on July 28, 2025, revisits the same family with Vite and Tauri, but that branch is mostly packaging scaffold with an empty React `App` and a default Rust greet command.

**What changed from the native branches:** I was testing whether the idea still made sense outside iOS and outside widgets. The React prototype keeps the concepts of sorting, grouping, and editing, but without the native queue mechanics being the center of gravity yet.

**What became clearer:** The product idea was portable, but the friction problem was not solved equally well everywhere. On the web or desktop, the system starts to look more like an editor or organizer. On iOS, especially in a widget, it looks more like a resurfacing tool.

**What still felt awkward:** The Next.js branch is clearly a UI prototype, not a finished app. The Tauri branch is even earlier. It is valuable evidence, but it is not where the idea really matured.

**Why I still count it:** These React branches show that I was not just attached to Swift. I was actively checking whether the product belonged on the web, desktop, or somewhere else. That matters for understanding the choices I eventually made.

### `Note Queue` (`working version`)

Primary evidence: `Other Versions/Note Queue/Note Queue/ContentView.swift`, `Other Versions/Note Queue/Shared/NoteModel.swift`, `Other Versions/Note Queue/Note Queue/NoteListView.swift`, and widget files dated October 17-19, 2024.

**What I built:** `Note Queue` is the first version in the archive that feels like a usable queue system rather than just a sketch. The `Note` model tracks queue membership, deleted and archived state, `dateNextInQueue`, `repeatPriority`, `spacedTimeframe`, and supporting metadata like verbs, categories, and tags. The list view separates queue, idle, archived, and deleted items, and a timer checks when notes should move back into the queue.

**What changed from `PoppedNote`:** The model became more explicit about due dates and queue membership. Instead of just storing activity, it stores when the item should come back and whether it is currently in the queue.

**What became clearer:** This is very close to the conceptual spine of Top Note. The system is calmer when it has a queue, a due date, and a small number of visible states. That structure is much easier to reason about than a generic note list.

**What still felt awkward:** The widget is still basically placeholder content. The app is also still note-centric rather than truly card-centric, so flashcards and to-dos are implied by the structure more than fully expressed.

**Why the next version seems to have happened:** At this point the queue idea was solid enough that the naming and product identity could catch up. The next branch is where the name `TopNote` appears and the widget starts to feel more central.

### `Other Versions/TopNote` (`working prototype`)

Primary evidence: `Other Versions/TopNote/TopNote/TopNoteApp.swift` dated October 20, 2024, `Other Versions/TopNote/TopNote/ContentView.swift`, `Other Versions/TopNote/Shared/Note.swift`, and `Other Versions/TopNote/TopNote Widget/TopNote_Widget.swift` dated October 21, 2024.

**What I built:** This is the first preserved branch where the Top Note name is attached to the queue idea. The app still uses a `Note` model inherited from `Note Queue`, but the widget now fetches queued notes from a model container and displays the first one. It also tries to toggle queue state and reload timelines, which is an important step toward the widget-first behavior seen in the February 2025 Top Note line.

**What changed from `Note Queue`:** The product identity got sharper. The name change matters because it marks the moment where this stops feeling like an internal utility and starts feeling like a product direction.

**What became clearer:** The widget was not just a companion. It was becoming the main surface. That turns out to be the decisive idea behind Top Note.

**What still felt awkward:** The model was still note-based, and the widget behavior was early. The identity was stronger than the implementation in some places.

**Why the next version seems to have happened:** Once the widget-first framing became the point, the natural next step was to rebuild the model around cards, not notes. That is what the 2025 Top Note line does.

## February 2025 to January 2026: Top Note becomes a real product

### `archive/top-note-shipping-line/top-note-app` (`working version`, still unfinished)

Primary evidence: the preserved git history before flattening, `../archive/top-note-shipping-line/top-note-app/TopNote/App/TopNoteApp.swift`, `../archive/top-note-shipping-line/top-note-app/TopNote/Models/Card.swift`, `../archive/top-note-shipping-line/top-note-app/TopNoteWidget/Provider/TopNoteWidgetProvider.swift`, `../archive/top-note-shipping-line/top-note-app/TopNote/Cards/Details/AICardGeneratorSheet.swift`, `../archive/top-note-shipping-line/top-note-app/TopNote/Persistence/CloudKitSyncHandler.swift`, `../archive/top-note-shipping-line/top-note-app/TopNote.xcodeproj/project.pbxproj`, and the dated post and media folders under `../archive/top-note-shipping-line/top-note-assets-and-writing/`.

**What I built:** This is the version where the idea became a full card system. `TopNoteApp.swift` and `Card.swift` are both dated February 17, 2025, and the nested git history starts on February 28, 2025. The app is no longer just a note queue. It is a widget-first card app for notes, flashcards, and to-dos, with folders, tags, repeat intervals, repeat policies, deep links, selection state management, import/export, share configuration, TipKit onboarding, soft delete and recovery, app badges, widget actions, and eventually CloudKit cleanup and on-device AI card generation.

**What changed from the October 2024 Top Note prototype:** The biggest change is that the product finally became card-based instead of note-based. That made it possible to support different item types cleanly. It also moved the queue logic from a narrow note workflow into a general resurfacing model that could handle flashcards, reminders, and ordinary notes inside one system.

**What became clearer:** A lot became clearer here. First, the one-card-at-a-time idea was strong enough to carry a full app. Second, the widget really was the right front door. Third, flashcards, notes, and to-dos could live in one model, but that did not necessarily mean they should stay together forever.

**What still felt awkward:** This is also where the cost of the idea became obvious. The git history from late 2025 into January 2026 is full of performance fixes, scroll fixes, selection-state fixes, persistence fixes, and UI cleanup. There are comments in the code where automatic delete behavior was disabled because cards were being deleted unexpectedly. There is a migration error view, dedicated logging, CloudKit deduplication cleanup, and uncommitted local changes still sitting in the archive. That is not failure, but it is evidence that the app became complicated enough to fight back.

**Why the next version seems likely to be different:** Top Note proved the resurfacing model and the widget interaction model. It also proved that packing notes, to-dos, flashcards, sync, media handling, and AI into one container is expensive to maintain. I do not read that as a reason to abandon the idea. I read it as a reason to split it more intelligently next time.

#### Top Note in phases

I do not think of the 2025-2026 branch as one flat block. It evolved in visible phases.

**February to March 2025:** The initial git history shows the card model landing fast. The first commits on February 28 and March 1, 2025 mention the initial commit, manual spaced repetition updates, URL detection fixes, content view cleanup, and widget UI cleanup. This feels like the period where I was getting the basic card architecture and widget framing into place.

**March 13-16, 2025: `TNote-check for good things. Potentially Delete` (`internal refactor snapshot`):** The internal snapshot now preserved under `../archive/top-note-shipping-line/tnote-refactor-snapshot/` was created on March 13, 2025. It uses managers like `CardManager`, `FolderManager`, and `TagManager`, a `PlainCard` model, and a multi-pane folder/tag/card architecture. I do not treat it as a separate product. I treat it as evidence that I was actively rethinking the architecture while the main app was still taking shape. The folder name itself says a lot. I was deciding what to keep.

**July to August 2025:** File headers show a big expansion phase. `CardListView.swift` and `FolderList.swift` are dated July 28, 2025. `SharedModel.swift` is dated August 4, 2025. `CardDetailView.swift`, `AddNewTagSheet.swift`, and folder views land on August 6, 2025. This is the period where Top Note stopped being a minimal queue and turned into a fuller card organizer with real detail views, foldering, and stronger persistence infrastructure.

**November to December 2025:** The repository gets much more product-like. The November 17, 2025 commit explicitly mentions typing lag and widget UX feedback. November 30 fixes new-card persistence. December 10 fixes lag with larger card lists. December 14 adds widget image support. December 21-22 adds Foundation Models based card generation through `AICardGeneratorSheet.swift` and `GeneratedCard.swift`. This is also when the public-facing posts and media in this folder become more confident and coherent.

**January 2026:** This phase looks like stabilization under pressure. January 3 adds UI and responsiveness changes, CloudKit sync handling, migration error handling, export/import work, and stronger tag management. January 4 adjusts card row UI. January 6 fixes a bug where content could be written over when jumping between cards. January 18 continues UI updates. As preserved here, `../archive/top-note-shipping-line/top-note-app/TopNote.xcodeproj/project.pbxproj` shows app marketing version `1.10.3` and widget marketing version `1.10.0`.

### The public version of the idea, in its own words

I like that the folder preserves not just code, but what I was saying about the product when I had to explain it clearly.

On December 1, 2025, the post in `../archive/top-note-shipping-line/top-note-assets-and-writing/Post 1 - 2025_12_01/Top note post #1/Top note post #1.md` described Top Note as a widget-first app that shows a single card and lets me act on it, archive it, or skip it and let it resurface later using dynamic timing. That is very close to the core idea that had been forming since April 2024.

On December 4, 2025, the second post in `../archive/top-note-shipping-line/top-note-assets-and-writing/Post 2 - 2025_12_04/Top note post 2/Top note post 2.md` gets even closer to the underlying motivation: notes get buried, flashcards are effective but easy to neglect, and a widget felt like the best way to bring the right item back without needing to search for it inside an app. That statement lines up with almost the entire archive.

## Selected media from the archive

These are not meant to be a complete gallery. They are the clearest visual checkpoints I found for how the idea changed over time.

### Early widget experiments

![Old Top Note widget experiments](../archive/top-note-shipping-line/top-note-assets-and-writing/FolioAssets/Collections/Assets/Old_Version_-_widgets/A932DA7B-99D7-4E74-976B-09BA07E597D2.bin)

This image shows an older home screen with several Top Note widgets at once: note cards, a flashcard-in-queue state, an empty-state widget for no selected card types, and a larger widget layout. Text version: this was the stage where I was still testing what the widget should look like before the visual system had fully settled, but the core idea of multiple widget modes was already there.

### Early in-app queue and flashcard view

![Old in-app Top Note queue view](../archive/top-note-shipping-line/top-note-assets-and-writing/FolioAssets/Collections/Assets/Old_Version_-_in_app/64151973-2C2A-40D7-9085-6F1A36078C55.bin)

This screenshot captures an older in-app queue screen centered on a flashcard, with options such as rating and dequeuing or archiving, a visible "Show Answer" action, due date, seen count, skip count, and card-type styling. Text version: by this point I had already moved beyond plain notes and was trying to make the in-app experience match the resurfacing logic that the widget needed.

### How I imagined everyday use

![How I use Top Note graphic](../archive/top-note-shipping-line/top-note-assets-and-writing/FolioAssets/Collections/Assets/How_I_use_Top_Note/9A64A5BD-7D30-4D90-AE67-E0F0C67F8E1C.bin)

This portfolio graphic shows three stacked widgets on an iPhone mockup and labels the intended roles clearly: notes for quotes, jokes, and general things to revisit, flashcards for learning, and to-dos for action. Text version: this is the clearest summary of how I saw the product in daily life, not as one giant organizer, but as a small resurfacing layer for a few different kinds of useful information.

### Flashcards as the clearest use case

![Top Note flashcards graphic](../archive/top-note-shipping-line/top-note-assets-and-writing/FolioAssets/Collections/Assets/Flashcards/4A72607E-DC58-4B3F-AB24-62AEDFDF4B3B.bin)

This graphic explains the flashcard mode directly: spaced repetition like Anki, but in a widget. Text version: the flashcard use case may be the cleanest expression of the whole project because it combines low-friction review, resurfacing by timing, and very short units of content.

### Later polished marketing screenshots

![Focused not busy screenshot](../archive/top-note-shipping-line/top-note-assets-and-writing/Top%20Note%20Screenshots/iPhone/FOCUSED.png)

This App Store style screenshot emphasizes the emotional side of the design direction in a very direct way: focused, not busy. Text version: by the time I made this, I knew the real product argument was not just utility. It was that reducing visible options could make the next action easier.

![No more scrolling screenshot](../archive/top-note-shipping-line/top-note-assets-and-writing/Top%20Note%20Screenshots/iPhone/SCROLLING.png)

This screenshot shows stacked cards inside a phone frame under the line "no more SCROLLING" and the sentence "Spaced repetition keeps what matters in view." Text version: this captures the practical point of the app better than almost anything else in the folder. The problem was not storing more information. The problem was keeping the right information visible without hunting for it.

### Video references with text versions

[`Top Note` demo video from December 1, 2025](../archive/top-note-shipping-line/top-note-assets-and-writing/Post%201%20-%202025_12_01/Top%20note%20post%20%231/Attachments/D3E58A83-5C22-41A7-8470-9C95127FB414.mp4)

Text version: based on the inspected frame and file metadata, this is a launch-style promotional video created on December 1, 2025. The sampled frame shows the Top Note icon on a blue background with the text "Improved with New Features," the app name, and "Updated November 30, 2025," followed by an App Store badge. It reads as a public-facing update after a period of meaningful feature work and polish.

[`Dynamic Timing` demo video](../archive/top-note-shipping-line/top-note-assets-and-writing/Post%203%20-%20NOT%20POSTED/Dynamic%20Timing.mov)

Text version: based on the inspected frame and metadata created on December 4, 2025, this video presents the phrase "Dynamic Timing" above an iPhone screen that shows queue and upcoming sections, a searchable list, tag entry, and an add button. It appears to be demonstrating the scheduling logic behind resurfacing rather than just the visual design.

[`Top Note with AI` marketing video](../archive/top-note-shipping-line/top-note-assets-and-writing/Marketing%20Assets/Top%20Note%20with%20AI.mov)

Text version: based on the inspected frame and metadata created on December 22-23, 2025, this video shows a dark-mode queue list with many existing cards and a creation menu offering `Note`, `To-do`, `Flashcard`, and `Generate with AI`. It is the clearest media evidence that AI generation was added late in the project as a real product feature rather than just an idea in the code.

## Lessons I can see more clearly now

The main lesson is that resurfacing mattered more than storage. I kept starting with broad note or post-it systems, but the versions that taught me the most were the ones that narrowed the experience to what comes back next and why.

The second lesson is that widgets were not a side feature. They were the product advantage. A lot of the older versions become easier to understand once I say that plainly. I was chasing a lower-friction review surface, not just a prettier app.

The third lesson is that broad scope kept arriving too early. Web, mobile, desktop, backend separation, shared packages, sync, folders, tags, AI generation, and media support all made sense in isolation, but they often arrived before the core interaction model had fully stabilized. That was part of the work, but it also made the path longer.

Another lesson is that data richness has a cost. Tags, categories, folders, repeat policies, deleted-state recovery, sync deduplication, import/export, and widget state all solved real problems. None of them were fake features. But each one added state, and state always asks to be maintained.

I also learned that shipping clarifies faster than planning. The December 2025 posts are useful partly because they show what survived contact with real use: one card at a time, widget-first behavior, flashcards as a strong use case, and the value of useful information resurfacing instead of sitting in storage.

The last lesson is that a product can be successful as an experiment and still not be the right long-term container. Top Note succeeded in proving the idea to me. That does not automatically mean it is the app I should keep carrying forward in its current form.

## Where I am now

As of the state preserved in this archive, Top Note is both the strongest version and the version that most clearly shows its limits. It has real depth now. The codebase contains card types, foldering, tagging, repeat policies, import/export, widget actions, CloudKit sync handling, migration recovery, onboarding tips, image support, and AI-generated card creation. The app target is version `1.10.3` in `../archive/top-note-shipping-line/top-note-app/TopNote.xcodeproj/project.pbxproj`, which tells me this is no longer a small side prototype.

At the same time, the recent history is full of evidence that I have still been fighting complexity: typing lag, scroll-to bugs, selection-state bugs, persistence fixes, widget state cleanup, and UI rewrites. The current archive also still contains uncommitted edits in card sections, tips, localization, and widget button views, which fits the larger truth that I do not think of Top Note as finished.

So where I am now is not that I think the idea failed. It is that I think the idea succeeded in a narrower way than the app did. The strongest part of the project is the resurfacing model, especially for flashcards and short actionable items. The weaker part is trying to make every note, flashcard, reminder, widget behavior, sync behavior, and generation tool live inside one container forever.

That is why I expect to retire Top Note sometime between March 2026 and March 2027 instead of treating it as the final destination. If I continue this line of work, I expect a more dedicated flashcard app to make more sense, with a clearer scope and less product drag. I can also imagine using other systems such as Notion as the backend layer for storage and authoring, while I focus on the thing this whole archive kept circling back to: a lightweight surface, probably still widget-heavy, that brings the right piece of information back when it matters.

If I had to reduce everything in this folder to one throughline, it would be this: the work kept getting better whenever I stopped trying to make a bigger list and started trying to make the next useful thing easier to see.
