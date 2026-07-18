import { env } from "cloudflare:workers";

export function getMediaBucket(): R2Bucket {
  const bindings = env as unknown as { MEDIA?: R2Bucket };
  if (!bindings.MEDIA) throw new Error("Cloudflare R2 binding `MEDIA` is unavailable.");
  return bindings.MEDIA;
}

