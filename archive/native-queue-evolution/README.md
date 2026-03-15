# Native Queue Evolution

This branch is where the archive stops circling the problem and starts naming it. Between August and October 2024, the work moves from broad note systems to a much tighter question: what happens if one small item can return on a schedule, stay visible for a moment, and then get deferred, answered, archived, or skipped?

These folders are fast, sometimes rough, often only days apart, but together they form the clearest line in the whole archive. The queue becomes the point. The widget becomes the front door. The identity of Top Note starts to appear.

## What This Phase Was Testing

- Is a queue a better surface than a list?
- Should the unit be a generic item, a note, or a broader card?
- How much metadata helps before it starts making the interaction heavy again?
- Can the widget be the main experience instead of a companion surface?

## Folders In This Branch

| Folder | Status | Why It Matters |
| --- | --- | --- |
| [queue2-first-resurfacing](queue2-first-resurfacing) | `prototype` | The first clean queue-first model. |
| [notepopper](notepopper) | `prototype` | The first clearly note-specific native attempt. |
| [poppednote](poppednote) | `prototype` | The queue deepens with metrics, tags, categories, and action framing. |
| [note-queue](note-queue) | `working version` | The first version that feels structurally calm and usable. |
| [topnote-widget-prototype](topnote-widget-prototype) | `working prototype` | The Top Note name arrives and the widget becomes central. |
| [poppednotes-react-web-and-desktop](poppednotes-react-web-and-desktop) | `prototype` plus `scaffold` | Off-platform tests that help explain why iOS stayed the natural home. |

## How To Read This Branch

If you want the shortest route through the archive, start with [queue2-first-resurfacing](queue2-first-resurfacing), then move through [note-queue](note-queue), and end at [topnote-widget-prototype](topnote-widget-prototype). That path shows the queue hardening into a product idea.

For the later shipping form of that idea, continue to [../top-note-shipping-line](../top-note-shipping-line).