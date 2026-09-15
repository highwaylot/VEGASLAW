# Vega's Laws

A live-code sandbox where you write the primitive laws an eternal force of
control uses to touch reality for the first time. Real JS runs continuously
against a small universe; bugs visibly corrupt what they touch, and fixing
them live is the core loop.

v1 scope, current status, and the full concept tree live in the design doc
(see `/docs` or ask for the artifact link). This slice wires up:

- **Editor** — Monaco, real JS, one Law at a time.
- **Domain** — a canvas view where vessels move under whatever Law is running.
- **Instability Log** — runtime errors surfaced in-fiction.
- **Codex** — the growing library of written Laws.

Player code executes in an isolated Web Worker (`src/engine/worker.ts`) on a
fixed tick, never on the main thread.

## Dev

```
npm install
npm run dev
```
