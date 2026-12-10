# Contact Queue documentation assets

Captured on 10 December 2026 from the user’s already-open Eazybe session in Chrome profile `ffe`.

## Sources and scope

- Docs follow `authoring/helpdoc-authoring-prompt.md`.
- Product behavior checked against frontend `src/components/dialer/CreateQueueDialog.tsx`, `queueFile.ts`, and `src/modules/team-inbox-v2/components/calling-queue/`.
- Queue access, limits and calling behavior checked against backend `docs/dialer.md` and the dialer-queues module.
- Only the docs repository was edited. No frontend or backend edits, publishing, queue saves, contact additions or calls were performed for this documentation update.

## Captures

Original Chrome captures are in `images/contact-queue/originals/`:

- `queue-list.jpg`: Contact queues and Create queue in Marketing → Dialer.
- `create-queue.jpg`: queue name, visibility and upload controls.
- `upload-preview.jpg`: the uploaded demo file, with two valid contacts, no invalid contacts and no duplicates. The dialog is scrollable; the save button is below this captured preview.
- `inbox-select.jpg`: selected conversation and Calling queue action.
- `inbox-existing.jpg`: existing queue selection and Add to queue.
- `inbox-new.jpg`: new queue name, visibility and Create & add contacts.

The CSV was attached through Chrome’s file chooser after the user enabled file access. It contains fictional reserved example numbers +12025550123 and +12025550124. The upload preview was inspected, then closed without saving. The Team Inbox dialogs were inspected without submitting selected contacts.

## Annotated and translated assets

Final PNGs use language prefixes `en`, `es`, `pt`, `tr`. Blue outlines and underlines identify controls without covering their labels. Translated screenshots are editorial translations, not a claim that every label matches a particular deployed app locale. The guides retain English control names to help users locate them.

The built-in image generation/editing tool was used for high-resolution annotation and text localization of these real captures. Exact prompts and source/output mappings are recorded in `contact-queue-image-prompts.json`. Original captures remain available for comparison. No fictional success screen was created.

## Checks

- All twelve new localized pages returned HTTP 200 in the Mintlify local preview.
- Every Step has one image; new internal page links and navigation entries were checked.
- Full Mintlify build validation passed. All 24 final PNG links and the demo CSV returned HTTP 200.
