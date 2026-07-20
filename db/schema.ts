import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const timestamps = {
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
};

export const learnerProfiles = sqliteTable("learner_profiles", {
  id: text("id").primaryKey(),
  identityKey: text("identity_key").notNull().unique(),
  interfaceLocale: text("interface_locale").notNull().default("en"),
  explanationLocale: text("explanation_locale").notNull().default("en"),
  activePathId: text("active_path_id").notNull().default("daily-life"),
  placementStageId: text("placement_stage_id").notNull().default("a0"),
  curriculumVersionId: text("curriculum_version_id").notNull(),
  dailyMinutes: integer("daily_minutes").notNull().default(20),
  preferencesJson: text("preferences_json", { mode: "json" }).notNull().$type<Record<string, unknown>>().default({}),
  ...timestamps,
});

export const authorizationGrants = sqliteTable(
  "authorization_grants",
  {
    id: text("id").primaryKey(),
    identityKey: text("identity_key").notNull(),
    role: text("role").notNull(),
    grantedByIdentityKey: text("granted_by_identity_key").notNull(),
    revokedAt: text("revoked_at"),
    ...timestamps,
  },
  (table) => [uniqueIndex("authorization_grants_identity_role_unique").on(table.identityKey, table.role)],
);

export const learnerEvents = sqliteTable(
  "learner_events",
  {
    id: text("id").primaryKey(),
    learnerId: text("learner_id").notNull().references(() => learnerProfiles.id),
    idempotencyKey: text("idempotency_key").notNull(),
    eventType: text("event_type").notNull(),
    curriculumVersionId: text("curriculum_version_id").notNull(),
    nodeId: text("node_id"),
    occurredAt: text("occurred_at").notNull(),
    payloadJson: text("payload_json", { mode: "json" }).notNull().$type<Record<string, unknown>>().default({}),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("learner_events_learner_idempotency_unique").on(table.learnerId, table.idempotencyKey),
    index("learner_events_learner_occurred_idx").on(table.learnerId, table.occurredAt),
  ],
);

export const curriculumVersions = sqliteTable("curriculum_versions", {
  id: text("id").primaryKey(),
  semanticVersion: text("semantic_version").notNull(),
  status: text("status").notNull(),
  contentJson: text("content_json", { mode: "json" }).notNull().$type<Record<string, unknown>>(),
  contentHash: text("content_hash").notNull(),
  publishedAt: text("published_at"),
  retiredAt: text("retired_at"),
  ...timestamps,
});

export const reviewCards = sqliteTable(
  "review_cards",
  {
    id: text("id").primaryKey(),
    learnerId: text("learner_id").notNull().references(() => learnerProfiles.id),
    contentId: text("content_id").notNull(),
    cardJson: text("card_json", { mode: "json" }).notNull().$type<Record<string, unknown>>(),
    dueAt: text("due_at").notNull(),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("review_cards_learner_content_unique").on(table.learnerId, table.contentId),
    index("review_cards_due_idx").on(table.learnerId, table.dueAt),
  ],
);

export const assessmentSubmissions = sqliteTable(
  "assessment_submissions",
  {
    id: text("id").primaryKey(),
    learnerId: text("learner_id").notNull().references(() => learnerProfiles.id),
    assessmentId: text("assessment_id").notNull(),
    curriculumVersionId: text("curriculum_version_id").notNull(),
    status: text("status").notNull().default("draft"),
    evidenceJson: text("evidence_json", { mode: "json" }).notNull().$type<Record<string, { audioAssetId?: string; transcript?: string }>>().default({}),
    decisionJson: text("decision_json", { mode: "json" }).$type<Record<string, unknown>>(),
    reviewerIdentityKey: text("reviewer_identity_key"),
    submittedAt: text("submitted_at"),
    decidedAt: text("decided_at"),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("assessment_submissions_learner_assessment_unique").on(table.learnerId, table.assessmentId, table.curriculumVersionId),
    index("assessment_submissions_status_idx").on(table.status, table.submittedAt),
  ],
);

export const modelRegistry = sqliteTable("model_registry", {
  id: text("id").primaryKey(),
  capability: text("capability").notNull(),
  provider: text("provider").notNull(),
  modelVersion: text("model_version").notNull(),
  language: text("language").notNull(),
  state: text("state").notNull(),
  qualityScore: integer("quality_score").notNull(),
  latencyP95Ms: integer("latency_p95_ms").notNull(),
  costMicros: integer("cost_micros").notNull(),
  license: text("license").notNull(),
  privacyClass: text("privacy_class").notNull(),
  region: text("region").notNull(),
  rollbackModelId: text("rollback_model_id"),
  evaluationJson: text("evaluation_json", { mode: "json" }).notNull().$type<Record<string, unknown>>().default({}),
  ...timestamps,
});

export const audioAssets = sqliteTable("audio_assets", {
  id: text("id").primaryKey(),
  learnerId: text("learner_id").notNull().references(() => learnerProfiles.id),
  objectKey: text("object_key").notNull().unique(),
  consentVersion: text("consent_version").notNull(),
  retentionUntil: text("retention_until").notNull(),
  checksum: text("checksum").notNull(),
  status: text("status").notNull().default("active"),
  derivedObjectKeysJson: text("derived_object_keys_json", { mode: "json" }).notNull().$type<string[]>().default([]),
  deletedAt: text("deleted_at"),
  ...timestamps,
});

export const auditEvents = sqliteTable(
  "audit_events",
  {
    id: text("id").primaryKey(),
    actorIdentityKey: text("actor_identity_key").notNull(),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id").notNull(),
    correlationId: text("correlation_id").notNull(),
    detailJson: text("detail_json", { mode: "json" }).notNull().$type<Record<string, unknown>>().default({}),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [index("audit_events_entity_idx").on(table.entityType, table.entityId)],
);
