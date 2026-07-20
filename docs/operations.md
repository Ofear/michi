# Operations runbook

## Release gate

Run these commands from a clean release checkout:

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm audit --omit=dev
```

Confirm the canonical curriculum validator returns zero issues, migrations are present in `dist/.openai/drizzle`, no candidate model was promoted without the full Japanese evaluation suite, and the production environment contains no unresolved critical advisory.

## Deployment

The Sites build emits `dist/client`, `dist/server`, `.openai/hosting.json`, and immutable Drizzle migrations. D1 is bound as `DB`; R2 is bound as `MEDIA`. `wrangler.jsonc` configures the daily 03:00 UTC audio-retention Cron Trigger. LiveKit values are optional server secrets and must never use a public client prefix.

Deploy a build artifact once, run migrations once, perform a learner smoke test with deterministic voice, then enable live voice traffic gradually. Do not publish a new curriculum as part of an infrastructure deploy unless both changes were independently approved.

After deployment, invoke `/cdn-cgi/handler/scheduled?format=json` in an isolated or local environment and verify an `ok` outcome. In production, verify Cron Trigger history plus `audio.retention-delete` audit events; do not use a synthetic expired learner recording outside an approved test tenant.

## Backup

Before schema migration or curriculum migration:

1. Export D1 to encrypted, access-controlled storage.
2. Record the deployed artifact id, curriculum version ids, and model champion ids.
3. Verify R2 object inventory and retention metadata counts agree.
4. Restore the export to an isolated environment and run integrity queries.

A backup is not considered valid until an isolated restore succeeds.

The latest local isolated evidence is recorded in `docs/restore-rollback-drill-2026-07-19.md`: D1 schema/migration/count parity, R2 SHA-256 parity, cleanup, and model rollback validation all passed without learner data.

## Restore

1. Stop mutating jobs and place affected write endpoints in maintenance mode.
2. Restore D1 into a new database rather than overwriting the only copy.
3. Bind a canary deployment to the restored database and existing read-only media bucket.
4. Validate profile counts, event idempotency uniqueness, curriculum hashes, review due indexes, audio metadata, and audit continuity.
5. Switch bindings after approval; retain the previous database for the defined rollback window.

## Rollback

- **Application:** redeploy the previous immutable artifact.
- **Database:** use a forward corrective migration when possible; otherwise switch to the validated restored D1 binding.
- **Curriculum:** stop new assignments and point new enrollment to the prior published version. Existing pinned learners require an explicit reverse migration map.
- **Model:** mark the failing entry retired and restore its recorded rollback model. Preserve evaluation and incident evidence.
- **Voice:** disable live session issuance; deterministic conversation remains available.

## Incident triage

Start with the correlation id. Follow browser event → API request → learner or audit event → background job or LiveKit room → provider attempt. Confirm whether the learner received a durable local/offline acknowledgment before retrying. Never repair by deleting append-only evidence; append a corrective event and retain the audit trail.
