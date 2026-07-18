export type CurriculumMigrationPlan = {
  sourceVersionId: string;
  targetVersionId: string;
  forwardNodeMap: Record<string, string>;
  reverseNodeMap: Record<string, string>;
  learnerIds: string[];
  batchSize: number;
  hasMore: boolean;
};

export function createCurriculumMigrationPlan(input: {
  sourceVersionId: string;
  targetVersionId: string;
  nodeMap: Record<string, string>;
  eligibleLearnerIds: string[];
  batchSize: number;
}): CurriculumMigrationPlan {
  if (input.sourceVersionId === input.targetVersionId) {
    throw new Error("Source and target curriculum versions must differ.");
  }
  if (!Number.isInteger(input.batchSize) || input.batchSize < 1) {
    throw new Error("Migration batch size must be a positive integer.");
  }
  const reverseNodeMap: Record<string, string> = {};
  for (const [sourceNodeId, targetNodeId] of Object.entries(input.nodeMap)) {
    if (reverseNodeMap[targetNodeId]) {
      throw new Error(`Migration target ${targetNodeId} has more than one source and cannot be reversed safely.`);
    }
    reverseNodeMap[targetNodeId] = sourceNodeId;
  }
  return {
    sourceVersionId: input.sourceVersionId,
    targetVersionId: input.targetVersionId,
    forwardNodeMap: { ...input.nodeMap },
    reverseNodeMap,
    learnerIds: input.eligibleLearnerIds.slice(0, input.batchSize),
    batchSize: input.batchSize,
    hasMore: input.eligibleLearnerIds.length > input.batchSize,
  };
}
