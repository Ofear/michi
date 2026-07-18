import { AccessToken } from "livekit-server-sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import type { VoiceSessionDescriptor } from "@/domain/voice";
import { apiError } from "@/lib/http/api-error";

const requestSchema = z.object({
  scenarioId: z.string().min(1),
  consentVersion: z.string().min(1),
});

export async function POST(request: Request) {
  const correlationId = request.headers.get("x-correlation-id") ?? crypto.randomUUID();
  const user = await getChatGPTUser();
  if (!user) return NextResponse.json({ mode: "deterministic-fallback", reason: "authentication-required", correlationId } satisfies VoiceSessionDescriptor);

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return apiError(request, "INVALID_VOICE_SESSION", "invalid", 400, { fields: parsed.error.flatten().fieldErrors });

  const url = process.env.LIVEKIT_URL;
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  if (!url || !apiKey || !apiSecret) {
    return NextResponse.json({ mode: "deterministic-fallback", reason: "live-voice-unavailable", correlationId } satisfies VoiceSessionDescriptor);
  }

  const roomName = `scenario-${parsed.data.scenarioId}-${crypto.randomUUID()}`;
  const token = new AccessToken(apiKey, apiSecret, {
    identity: user.email.toLowerCase(),
    name: user.displayName,
    ttl: "10m",
    metadata: JSON.stringify({ scenarioId: parsed.data.scenarioId, consentVersion: parsed.data.consentVersion, correlationId }),
  });
  token.addGrant({ room: roomName, roomJoin: true, canPublish: true, canSubscribe: true });
  return NextResponse.json({ mode: "livekit", url, token: await token.toJwt(), roomName, correlationId } satisfies VoiceSessionDescriptor);
}
