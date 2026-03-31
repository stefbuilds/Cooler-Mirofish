# Deliberate

Deliberate is a jury simulation platform for trial lawyers. Counsel upload a case brief, define the deliberation question, and watch simulated jurors deliberate before trial.

Deliberate is designed to answer questions such as:

- Will the jury convict on Count 1?
- Which argument creates reasonable doubt first?
- Which jurors become holdouts, and why?
- How does jury sentiment shift after new evidence is introduced?

## What Deliberate Does

- Ingests a case brief and builds a case map from the submitted materials.
- Spawns simulated jurors with distinct backgrounds, professions, predispositions, and memory anchors.
- Runs live deliberation across the `Jury Room` and the `Court Record`.
- Produces a verdict report that explains what moved the panel, where doubt formed, and how the likely verdict evolved.
- Supports deeper counsel review through juror interviews, bench-view analysis, and follow-up questioning.

## Architecture

Deliberate is a separate product layer built on top of the existing MiroFish engine.

`[Deliberate Frontend] -> [Deliberate Backend / API Layer] -> [MiroFish engine, untouched]`

This repository should follow these rules at all times:

- Do not modify MiroFish core engine code.
- Treat MiroFish as an untouchable black box that receives inputs and returns outputs.
- Build all Deliberate-specific functionality in a wrapper layer around that engine.
- Keep Deliberate branding, legal UX, and product logic separate from the underlying engine internals.

## Deliberate-Specific Layers

The Deliberate layer may include:

- Juror persona libraries
- Demographic and bias modeling
- Jurisdiction tuning logic
- Case brief intake UX
- Bench view and verdict report UX
- Deliberation scoring and argument movement analysis
- Verdict formatting
- Prompting that frames generic agents as juror personas
- Authentication, billing, and user management

The Deliberate layer must not include direct modifications to MiroFish engine internals.

## Quick Start

### Prerequisites

- `Node.js` 18+
- `Python` 3.11 or 3.12
- `uv`

### Install

```bash
cp .env.example .env
npm run setup:all
```

### Run

```bash
npm run dev
```

Default local URLs:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5001`

### Individual Services

```bash
npm run backend
npm run frontend
```

## Product Language

Deliberate uses a legal-product vocabulary throughout the interface:

- `Case brief`
- `Deliberation question`
- `Jurors`
- `Deliberation`
- `Jury sentiment`
- `Verdict report`
- `VerdictAgent`
- `Bench view`
- `Jury Room`
- `Court Record`
- `Case map`
- `Collective deliberation`
- `Jury dynamics`

## Licensing And Credits

The underlying MiroFish engine remains licensed under `AGPL-3.0`. That notice is intentionally preserved in this repository.

- See [LICENSE](./LICENSE)
- See [CREDITS.md](./CREDITS.md)

Deliberate branding and wrapper behavior should be implemented around the engine, not inside it.
