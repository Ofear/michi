import {
  Rating,
  createEmptyCard,
  fsrs,
  generatorParameters,
  type Card,
  type CardInput,
  type Grade,
  type RecordLogItem,
} from "ts-fsrs";

export type ReviewRating = "again" | "hard" | "good" | "easy";

const ratingMap: Record<ReviewRating, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

export function createReviewCard(now = new Date()): Card {
  return createEmptyCard(now);
}

export function scheduleReview(
  card: Card | CardInput,
  rating: ReviewRating,
  reviewedAt: Date,
  retentionTarget: number,
): RecordLogItem {
  const scheduler = fsrs(generatorParameters({ request_retention: retentionTarget }));
  return scheduler.next(card, reviewedAt, ratingMap[rating]);
}

export function getDueCards<T extends { card: Card }>(records: T[], at: Date): T[] {
  return records
    .filter((record) => new Date(record.card.due).getTime() <= at.getTime())
    .sort((left, right) => new Date(left.card.due).getTime() - new Date(right.card.due).getTime());
}
