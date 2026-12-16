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
