import { Room, RoomEvent, type RemoteParticipant, type TranscriptionSegment } from "livekit-client";
import type { VoiceSessionDescriptor } from "@/domain/voice";
import { traceOperation } from "@/lib/observability/telemetry";

export type ConnectedVoiceRoom = {
  room: Room;
  disconnect: () => Promise<void>;
};

export async function requestVoiceSession(scenarioId: string, consentVersion: string): Promise<VoiceSessionDescriptor> {
  const correlationId = crypto.randomUUID();
  return traceOperation("voice.session.request", { "voice.stage": "session", "provider": "livekit", "correlation.id": correlationId }, async () => {
    const response = await fetch("/api/voice/session", {
      method: "POST",
      headers: { "content-type": "application/json", "x-correlation-id": correlationId },
      body: JSON.stringify({ scenarioId, consentVersion }),
    });
    if (!response.ok) return { mode: "deterministic-fallback", reason: `session-http-${response.status}`, correlationId };
    return response.json() as Promise<VoiceSessionDescriptor>;
  });
}

export async function connectLiveKitSession(
  descriptor: Extract<VoiceSessionDescriptor, { mode: "livekit" }>,
  callbacks: {
    onParticipant?: (participant: RemoteParticipant) => void;
    onTranscript?: (segments: TranscriptionSegment[]) => void;
  } = {},
): Promise<ConnectedVoiceRoom> {
  const room = new Room({ adaptiveStream: true, dynacast: true, disconnectOnPageLeave: true });
  if (callbacks.onParticipant) room.on(RoomEvent.ParticipantConnected, callbacks.onParticipant);
  if (callbacks.onTranscript) room.on(RoomEvent.TranscriptionReceived, (segments) => callbacks.onTranscript?.(segments));
  await traceOperation("voice.transport.connect", { "voice.stage": "transport", "provider": "livekit", "correlation.id": descriptor.correlationId }, () => room.connect(descriptor.url, descriptor.token));
  await traceOperation("voice.microphone.enable", { "voice.stage": "microphone", "provider": "livekit", "correlation.id": descriptor.correlationId }, () => room.localParticipant.setMicrophoneEnabled(true));
  return {
    room,
    disconnect: async () => {
      await traceOperation("voice.transport.disconnect", { "voice.stage": "disconnect", "provider": "livekit", "correlation.id": descriptor.correlationId }, async () => {
        await room.localParticipant.setMicrophoneEnabled(false);
        room.disconnect();
      });
    },
  };
}
