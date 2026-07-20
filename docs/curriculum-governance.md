# Curriculum governance

## Graph model

Node types include concept, lesson, exercise, review, scenario, checkpoint, assessment, human evaluation, remediation, branch, and certification. Edges express requires, unlocks, recommended-after, remediation, alternatives, and mastery skips.

The canonical version contains more than 100 nodes across A0–C2. Fifty-six syllabus modules form the shared progression; travel, daily life, JLPT, business, academic, and media paths add distinct electives without duplicating the shared concepts.

## Publication workflow

1. An authorized author clones a published version.
2. The author opens a saved version and edits graph, path, localization, and structured lesson content in `/studio`.
3. Local validation reports schema and graph issues immediately.
4. Server validation repeats all gates under authenticated authority.
5. A publisher publishes one immutable, content-hashed graph-plus-lesson package.
6. Existing learners remain on their pinned version.
7. A migration requires explicit source and target nodes that both exist.

Publication is rejected for duplicate entities, missing references, unreachable required nodes, prerequisite cycles, invalid lesson node/stage/step identity, missing required locales, missing stage scenarios or assessments, invalid path nodes, or unsafe migration targets.

## Changing the learning curve

- Change thresholds and pace options in `config/product.ts`.
- Add or revise reusable syllabus modules in `content/syllabus.ts`.
- Change paths, graph edges, required locales, or migration targets in a cloned curriculum version.
- Add and edit localized lesson records and structured steps without changing the graph id; every content change returns that lesson to draft review.
- Validate, simulate representative learner states, preview, and publish.

Never edit a published database record in place. Create a new semantic version and maintain a reversible mapping.
