# Channel Style Guide

Working name: **Vega's Laws**. A video essay channel. Every video covers current
events, written with an esoteric undertone and a strategist's eye, voiced and
edited by the host.

## Tone

- **Esoteric, not occult.** History rhyming with itself, recurring places, dates
  and symbols, the sense that events have structure. Let the coincidence sit
  there. Don't explain it, and never claim it *means* something.
- **Game theory as lens, never as lecture.** Ban the textbook names from the
  script: no "prisoner's dilemma", "Nash equilibrium", "zero-sum", "4D chess".
  Talk instead in moves, signals, costs, threats, bluffs, who blinks and who
  benefits. The viewer should feel the strategy without being taught it.
- **Calm and precise.** No hype, no outrage bait. Short declarative lines read
  better aloud. Let silence and pauses do work. Mark them `[beat]`.

## Recurring devices (use sparingly, max 2–3 per video)

- **The board:** describe actors' positions spatially (who is boxed in, who has
  room to move), without ever saying "chess".
- **The echo:** one historical parallel that mirrors the present event, with
  the place, date or object matching.
- **The question left open:** end on a move that hasn't been played yet.

## Connecting dots, honestly

Every claim in a script is tagged in `factcheck.md` as one of:

| Tag | Meaning | How it's voiced |
|---|---|---|
| **FACT** | Reported by 2+ reliable outlets or a primary source | Stated plainly |
| **CLAIM** | One side's assertion, unverified | "Washington says…", "Havana claims…" |
| **INFERENCE** | Our reading of facts | "Consider what that signals…" |
| **ECHO** | Historical or symbolic parallel | Presented as pattern, never as cause |

The dot-connecting is the channel's edge. The labels keep it from turning into
misinformation, which also protects the channel from strikes and demonetisation.

## Script format

- VO lines in plain text, one sentence per line.
- `[B-ROLL: …]`, `[TEXT: …]`, `[MAP: …]`, `[ARCHIVE: …]`, `[beat]` cues inline.
- Target ~140 words per spoken minute.

## Workflow per video

`videos/NNN-slug/` holds: `brief.md` → `research/sources.md` → `notes.md` →
`outline.md` → `script.md` → `factcheck.md` → `publish.md`.

Division of labour: see the host/Claude split agreed in session. In short, the
host owns angle, taste, watching video/audio, paywalled sources, final fact
spot-checks, voice-over and edit. Claude owns research, structure, drafts,
claim ledger and publishing copy.
