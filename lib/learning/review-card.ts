import { State, type Card, type CardInput } from "ts-fsrs";
import { z } from "zod";
import type { SerializedReviewCard } from "@/domain/types";

export const serializedReviewCardSchema: z.ZodType<SerializedReviewCard> = z.object({
  due: z.iso.datetime(),
  stability: z.number().nonnegative(),
  difficulty: z.number().nonnegative(),
  elapsed_days: z.number().nonnegative(),
  scheduled_days: z.number().nonnegative(),
  learning_steps: z.number().int().nonnegative(),
  reps: z.number().int().nonnegative(),
  lapses: z.number().int().nonnegative(),
  state: z.number().int(),
  last_review: z.iso.datetime().nullable().optional(),
});

export const reviewProjectionSchema = z.object({
  reviewItemId: z.string().min(1),
  rating: z.enum(["again", "hard", "good", "easy"]),
  dueAt: z.iso.datetime(),
  card: serializedReviewCardSchema,
});

export function serializeReviewCard(card: Card): SerializedReviewCard {
  return {
    due: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review?.toISOString() ?? null,
  };
}

export function deserializeReviewCard(value: unknown): CardInput | null {
  const parsed = serializedReviewCardSchema.safeParse(value);
  if (!parsed.success) return null;
  const state = parseState(parsed.data.state);
  if (state === null) return null;
  return { ...parsed.data, state };
}

function parseState(value: number): State | null {
  if (value === State.New) return State.New;
  if (value === State.Learning) return State.Learning;
  if (value === State.Review) return State.Review;
  if (value === State.Relearning) return State.Relearning;
  return null;
}

