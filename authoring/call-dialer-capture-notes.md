# Call Dialer documentation refresh

Updated 2026-12-09. Scope: docs repository only; no product code changes or deployment.

## Source checks

Read-only references in workspace-frontend-nextjs:
- src/app/calls/dialer/page.tsx: Marketing navigation and three calling modes.
- src/components/dialer/ManualDialerPanel.tsx and CallScreen.tsx: manual entry and connected-call controls.
- src/components/dialer/AutoDialerPanel.tsx: gap limits, pause after call, pause on unanswered/failed calls, resume and stop.
- src/components/dialer/BurstCallingPanel.tsx: burst size, eligibility preview and cancellation.
- src/components/dialer/queueFile.ts and CreateQueueDialog.tsx: supported files, first worksheet, headers, preview, 5 MB and 10,000-contact limits.
- docs/dialer-frontend.md: queue/history workflows and Team Inbox entry point.

Read-only references in eazybe-nestjs-backend:
- docs/dialer.md: access, restoration, working hours, session exclusivity, call outcomes and burst billing.
- src/app/modules/virtual-number/dto/start-burst.dto.ts: burst size range.
- src/app/modules/virtual-number/virtual-number-call.service.ts: cancellation and queue-state updates.

## Screenshots

Captured the actual app.eazybe.com workspace through the user's connected Chrome profile:
- Dialer overview and keypad.
- Auto Dialer queue review.
- Burst Calling queue review.
- Connected manual test call showing On a call, elapsed time, Mute, Keypad and End call.

The authorized India test call connected and ended. No Auto Dialer or Burst session was started against the existing multi-contact queues.

Images under images/voice-number/call-dialer are edited help illustrations derived from those captures. The built-in image editing tool added blue arrows and masked phone numbers/personal names. Spanish, Portuguese and Turkish images translate visible UI text for the guides; they are not evidence that every translated label is currently available in the app. The app language menu observed during capture offered English, Spanish and Portuguese. Each translated guide states this distinction and includes English control names.

Original unredacted captures were not added to the repository. The live-call illustration uses the captured answered state, not a fabricated conversation.

### Image prompt set

English variants: preserve the screenshot's interface, layout, controls and English text; add blue #2563eb arrows at the documented controls; mask personal names and phone numbers; do not invent controls.

- dialer: mode selectors, outgoing-number selector, recipient field.
- auto: Calling from, Time gap between calls, Start auto dialer.
- burst: Contacts to call at once, Start burst.
- active: Mute, Keypad, End call; preserve On a call and the captured timer.

Localized variants: translate all visible interface labels into Spanish, Brazilian Portuguese or Turkish; preserve layout, controls, blue arrows, redactions, sample queue names, counts and timer. No new controls or revealed personal details.

## Navigation

The existing /{locale}/voice-number/dialer URL remains as the Call Dialer landing page. A nested navigation group contains that page plus manual-dialer, auto-dialer and burst-calling. Existing Auto Dialer URLs remain valid. Updated Voice Number overview pages link to the new organization. Locales: en, es, pt, tr.
