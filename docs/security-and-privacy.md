# Security and privacy

## Identity and authorization

The hosted application consumes verified identity headers from the platform auth boundary. Learner, author, publisher, assessor, and operator actions are authorized on the server. `authorization_grants` is the source of role authority; hidden buttons and client state are not.

## Data minimization

- Learning events contain curriculum ids, evidence, timing, and bounded task payloads.
- Provider credentials remain server-only.
- Voice telemetry records stage latency and failure category, not raw audio.
- Object keys contain random ids, not email addresses.
- Audio metadata records consent, retention, checksum, ownership, status, and derived keys.

## Browser controls

The worker adds content security, framing, MIME-sniffing, referrer, permissions, and HSTS headers. Microphone permission is limited to the same origin. Service worker caching excludes application APIs from authored precache patterns and the offline outbox retries idempotent writes.

## Dependency policy

Dependencies are pinned and audited. Release blocks on unresolved critical findings. High findings must be remediated or receive a time-bounded, documented exception with demonstrated non-exposure. Development-only and production findings are reviewed separately.

## Deletion and retention

Audio deletion is ownership-checked and covers original and derived objects. A scheduled retention job selects active assets whose retention date has elapsed and invokes the same deletion invariant. Audit records retain metadata necessary to prove the action without retaining the deleted speech.

