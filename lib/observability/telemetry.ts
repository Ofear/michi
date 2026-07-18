import { SpanStatusCode, trace, type Attributes } from "@opentelemetry/api";

const allowedAttributeKeys = new Set([
  "correlation.id",
  "curriculum.version",
  "node.id",
  "event.type",
  "model.id",
  "provider",
  "voice.stage",
  "latency.ms",
  "status",
  "error.category",
]);

const tracer = trace.getTracer("michi-platform", "1.0.0");

export function safeTelemetryAttributes(attributes: Record<string, unknown>): Attributes {
  const safe: Attributes = {};
  for (const [key, value] of Object.entries(attributes)) {
    if (!allowedAttributeKeys.has(key)) continue;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") safe[key] = value;
  }
  return safe;
}

export async function traceOperation<T>(
  name: string,
  attributes: Record<string, unknown>,
  operation: () => Promise<T>,
): Promise<T> {
  return tracer.startActiveSpan(name, { attributes: safeTelemetryAttributes(attributes) }, async (span) => {
    const startedAt = performance.now();
    try {
      const result = await operation();
      span.setStatus({ code: SpanStatusCode.OK });
      return result;
    } catch (error) {
      span.setStatus({ code: SpanStatusCode.ERROR, message: error instanceof Error ? error.name : "unknown-error" });
      throw error;
    } finally {
      span.setAttribute("latency.ms", Math.max(0, performance.now() - startedAt));
      span.end();
    }
  });
}
