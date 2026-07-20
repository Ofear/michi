import { z } from "zod";

const apiErrorKindSchema = z.enum([
  "auth",
  "invalid",
  "forbidden",
  "notFound",
  "conflict",
  "validation",
  "consent",
  "unsupported",
  "tooLarge",
  "server",
]);

const apiErrorPayloadSchema = z.object({
  code: z.string().min(1),
  kind: apiErrorKindSchema,
  error: z.string().min(1),
});

export async function readApiErrorKey(response: Response, fallbackKey: string): Promise<string> {
  const parsed = await parseApiError(response);
  return parsed ? `errors.${parsed.kind}` : fallbackKey;
}

export async function readApiErrorMessage(response: Response, fallbackMessage: string): Promise<string> {
  const parsed = await parseApiError(response);
  return parsed?.error ?? fallbackMessage;
}

async function parseApiError(response: Response) {
  try {
    const parsed = apiErrorPayloadSchema.safeParse(await response.json());
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
