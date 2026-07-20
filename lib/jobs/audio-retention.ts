import { productConfig } from "@/config/product";

type RetentionBindings = {
  DB: D1Database;
  MEDIA: R2Bucket;
};

type ExpiredAudioRow = {
  id: string;
  object_key: string;
  derived_object_keys_json: string | string[];
};

export type AudioRetentionResult = {
  selected: number;
  deleted: number;
};

export async function enforceAudioRetention(
  bindings: RetentionBindings,
  scheduledAt: Date,
): Promise<AudioRetentionResult> {
  const now = scheduledAt.toISOString();
  const expired = await bindings.DB.prepare(`
    SELECT id, object_key, derived_object_keys_json
    FROM audio_assets
    WHERE status = 'active' AND retention_until <= ?
    ORDER BY retention_until, id
    LIMIT ?
  `).bind(now, productConfig.operations.audioRetentionBatchSize).all<ExpiredAudioRow>();
  const rows = expired.results ?? [];
  let deleted = 0;

  for (const asset of rows) {
    const derivedKeys = parseDerivedObjectKeys(asset.derived_object_keys_json);
    await bindings.MEDIA.delete([asset.object_key, ...derivedKeys]);
    const correlationId = crypto.randomUUID();
    await bindings.DB.batch([
      bindings.DB.prepare(`
        UPDATE audio_assets
        SET status = 'deleted', deleted_at = ?, updated_at = ?
        WHERE id = ? AND status = 'active'
      `).bind(now, now, asset.id),
      bindings.DB.prepare(`
        INSERT INTO audit_events (
          id, actor_identity_key, action, entity_type, entity_id, correlation_id, detail_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).bind(
        crypto.randomUUID(),
        "system:audio-retention",
        "audio.retention-delete",
        "audio-asset",
        asset.id,
        correlationId,
        JSON.stringify({ derivedAssetCount: derivedKeys.length, scheduledAt: now }),
      ),
    ]);
    deleted += 1;
  }

  return { selected: rows.length, deleted };
}

function parseDerivedObjectKeys(value: string | string[]): string[] {
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string" && item.length > 0);
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string" && item.length > 0) : [];
  } catch {
    return [];
  }
}
