# Decisions

Why things are the way they are. Read this before reopening a decision.
Newest first. One entry per decision; do not rewrite old entries, add a new
one that replaces them.

## Entry format

## YYYY-MM-DD: short title

- Decision: what was decided, in one sentence.
- Why: the reason, and what it costs.
- Rejected: the alternatives considered and why they lost.

## Entries

## 2026-12-16: Pastor statistics cards

- Decision: Temporarily remove the four static statistic cards from the pastor dashboard without replacement, superseding the earlier requirement to display those values.
- Why: The figures do not update when dashboard data changes and could misrepresent current counts; the trade-off is that the dashboard has no statistics overview until dynamic values are implemented.
- Rejected: Keeping the static cards or replacing them with other content, because the user requested no cards or substitute content for now.

## 2026-12-16: Date-specific pastor verses

- Decision: The daily-verse component manages at most one manually entered verse per selected date, supports add, edit, and delete, and persists entries in localStorage; this replaces the daily-verse behavior in “Pastor departments and verse” while leaving its department decision unchanged.
- Why: Verses can be prepared for a chosen day and remain available after relogging; the trade-off is browser-local storage and manual entry.
- Rejected: Keeping one static, visually selectable verse in configuration, because it does not support a verse for each date.

## 2026-12-16: Pastor departments and verse

- Decision: The pastor dashboard's department list supports add, edit, and delete in localStorage, while the daily verse is configurable content with visual-only selection.
- Why: This keeps department management consistent with the existing lists and makes the verse easy to replace; the trade-off is browser-local storage and no automatic verse rotation.
- Rejected: Display-only departments and an editable verse UI, because the first is inconsistent with the other lists and the second adds unrequested administration.

## 2026-12-16: Pastor list persistence

- Decision: The pastor dashboard's event, recent-activity, and member lists support add, edit, and delete operations and persist in the current browser's localStorage.
- Why: This keeps requested changes after leaving and reopening the dashboard; the trade-off is no cross-device synchronization or real-authentication protection.
- Rejected: Reloading the static demo lists on every visit, because it would discard the requested changes.

## 2026-12-16: Pastor profile name

- Decision: The pastor dashboard displays “Pop Daniel” as the fictional profile name instead of “Pastor Daniel”.
- Why: The user requested a fictional name to replace “Pastor Daniel”; no material cost was identified.
- Rejected: Keeping “Pastor Daniel”, because it did not meet the requested name replacement.

## 2026-12-16: Member header navigation row

- Decision: At desktop widths of 1024 px and above, all six member-dashboard navigation buttons remain on one row.
- Why: This follows the requested alignment and prevents “Contact” from wrapping; the cost is tighter spacing and smaller navigation text.
- Rejected: Allowing “Contact” to wrap onto another row, because the user requested a single row.

## 2026-12-16: Member button selected state

- Decision: Member-dashboard buttons start unselected and retain a brown outlined selected state after click, moving selection to the most recently clicked button; “Vezi toate evenimentele” only selects and does not navigate.
- Why: This mirrors the requested selected appearance of “Panou principal” and communicates which button was clicked; the cost is that selection is visual only where no action was specified.
- Rejected: The previous transient hover/pressed color, because it disappears on release and does not show a persistent selection.

## 2026-12-16: Visitor button feedback

- Decision: Acasă and Contact keep a persistent brown selected state, close any open dropdown without opening one, and Vezi programul gets hover and pressed feedback without navigation.
- Why: This matches the selected state of other navigation buttons while avoiding extra dropdown frames; the program button should visibly respond without redirecting visitors. The cost is that it provides feedback without a destination.
- Rejected: Opening dropdowns for Acasă and Contact or navigating from Vezi programul, because the user requested no extra frames and no redirection. Layout-only responsiveness for Vezi programul was not chosen; the user selected interaction feedback.

## 2026-12-16: User selection page styling

- Decision: The user-selection page uses the supplied church photo across the full viewport, Times New Roman Bold for visible text, and square corners on the three role-choice buttons.
- Why: This is an aesthetic choice to match the requested page appearance; no cost was identified.
- Rejected: No alternatives were considered.

## 2026-12-16: Docker dependency isolation

- Decision: The Docker development environment keeps dependencies in a persistent `/app/node_modules` volume, separate from host dependencies, writable by the application user (UID 1000).
- Why: Isolation prevents native binding incompatibilities between macOS and the Linux container and avoids dependency installation permission errors; the trade-off is that dependencies are installed separately in the container and are not available on the host through that volume.
- Rejected: No alternatives were evaluated.
