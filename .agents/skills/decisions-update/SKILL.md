---
name: decisions-update
description: Records project decisions in docs/decisions.md using its newest-first entry format. Use when a human approves, changes or reopens a project decision.
---

# Updating project decisions

**Update docs/decisions.md directly; do not create a separate draft.**

Copy this checklist into your reply and tick it as you go:

- [ ] 1. Read docs/decisions.md and the relevant spec or existing entry.
     Follow the format and newest-first rule in that file.
- [ ] 2. Determine the exact decision, the reason and costs, and the
     alternatives considered. If the human changed or reopened an older
     decision, identify what replaces it.
- [ ] 3. If the decision, reason or rejected alternatives are missing,
     stop and ask the human. Do not infer or invent them.
- [ ] 4. Add one new entry under `## Entries`, without rewriting or removing
     old entries. Put the newest entry first.
- [ ] 5. Use this exact structure:

     ## YYYY-MM-DD: short title

     - Decision: what was decided, in one sentence.
     - Why: the reason, and what it costs.
     - Rejected: the alternatives considered and why they lost.

- [ ] 6. Use today's date for the entry. Keep the title short and durable,
     and keep all three fields factual and concise.
- [ ] 7. When an entry replaces an older decision, say so in the new entry:
     name the old decision and explain what replaces it. Do not edit the old
     entry.
- [ ] 8. Run `git diff -- docs/decisions.md` and verify that only the intended
     new entry was added.
