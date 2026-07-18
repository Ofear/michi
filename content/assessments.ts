import type { AssessmentDefinition } from "@/domain/assessment";

export const japanInteractionReadyAssessment: AssessmentDefinition = {
  id: "japan-interaction-ready-v1",
  stageId: "b1",
  title: "Japan Interaction Ready",
  certification: "japan-interaction-ready",
  threshold: 0.72,
  minimumDimensionScore: 0.6,
  requiresHumanReview: true,
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "jir-food", category: "food", scenario: "Order, clarify an ingredient, and resolve an incorrect dish politely.", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "jir-transport", category: "transport", scenario: "Recover from a missed connection and confirm the revised route.", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "jir-social", category: "social", scenario: "Join a small social exchange, respond to an invitation, and close naturally.", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "jir-problem", category: "problem-resolution", scenario: "Explain a service problem, negotiate a practical solution, and verify it.", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
};

