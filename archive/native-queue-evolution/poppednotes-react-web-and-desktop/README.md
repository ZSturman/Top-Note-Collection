# PoppedNotes React

Premise: a pair of off-platform experiments that tested whether the resurfacing idea still made sense on the web or desktop when the iOS widget was removed from the equation.

- Date range: October 2024 for the Next.js branch, July 2025 for the Tauri revisit
- Status: `prototype` plus `scaffold`
- Stack: Next.js and React in one branch, Vite and Tauri in the later revisit
- Role in the archive: the detour that helps explain why the project kept returning to iOS

## Why This Exists

This folder matters because it shows the idea being stress-tested outside its eventual home. It is not just a side project. It is a platform fit question.

## What Changed Here

The October branch explores grouped notes, editing, and sorting in a web UI. The July 2025 revisit tests desktop packaging more than product behavior. Together they suggest that the resurfacing idea works everywhere in theory, but feels most natural when a widget can stay in view.

## What Is Inside

- [popped-notes_a](popped-notes_a) preserves the October 2024 Next.js prototype.
- [popped-notes_1](popped-notes_1) preserves the July 2025 Tauri revisit.

## Technical Notes

This is the clearest branch for understanding platform tradeoffs. The core idea is portable, but the friction problem is not solved equally well on every surface.

## How To Read This Folder

Read this alongside the native queue branch rather than in strict chronology. It is a comparison piece that explains the eventual product bias toward iOS and widgets.

## Related Entries

- Core native line: [../queue2-first-resurfacing](../queue2-first-resurfacing)
- Native identity branch: [../topnote-widget-prototype](../topnote-widget-prototype)
- Shipping line: [../../top-note-shipping-line/top-note-app](../../top-note-shipping-line/top-note-app)