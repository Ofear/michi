# Isolated restore and rollback drill — 2026-07-19

## Verdict

**PASS for the local isolated drill.** No learner recording, identity, or secret was used. The production runbook remains the authority for a hosted recovery event.

## D1 export and isolated restore

1. Applied all four immutable migrations to the local source D1 binding.
2. Exported the source with `wrangler d1 export DB --local`.
3. Imported the SQL export into a distinct persistence root with `wrangler d1 execute DB --local --persist-to work/restore-drill-state-20260719`.
4. The import executed 27 SQL commands successfully.
5. The restored database contained all nine application tables and all four migration records.
6. Source and restored counts matched for learner profiles, learner events, assessment submissions, audio assets, and audit events. The test database was intentionally empty of learner data.

D1 blocks `PRAGMA integrity_check` through this API with `SQLITE_AUTH`; the drill therefore used schema inventory, migration inventory, successful import status, and explicit source/restored row-count parity as its supported integrity evidence.

## R2 object restore

1. Uploaded a non-sensitive text fixture to the local source bucket.
2. Downloaded it as the backup artifact.
3. Uploaded that artifact to a distinct isolated R2 persistence root.
4. Downloaded the restored object and compared SHA-256 values.

Source, backup, and restored SHA-256 were identical:

`DB8520E28FC21662824D3157AE920BAEDA51DFFB1A6D263B6DCD9535D9E87FE4`

The fixture object was deleted from both local buckets after verification.

## Model rollback

`createModelRollbackPlan` now validates an explicit rollback id, target existence, fallback state, capability, and language compatibility. Tests prove that it creates the expected retirement/fallback plan and rejects missing or incompatible targets. It does not mutate the registry or silently promote a candidate.

## Evidence commands

- `npm run db:migrate:local`
- `npx wrangler d1 export DB --local --output work/restore-drill-source-20260719.sql --skip-confirmation`
- `npx wrangler d1 execute DB --local --persist-to work/restore-drill-state-20260719 --file work/restore-drill-source-20260719.sql --yes`
- Isolated D1 table, migration, and row-count queries: pass.
- Local/isolated R2 put, get, SHA-256 comparison, and cleanup: pass.
- `npx vitest run tests/model-rollback.test.ts tests/audio-retention.test.ts`: 4 tests pass.
