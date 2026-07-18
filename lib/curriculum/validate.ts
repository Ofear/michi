import type {
  CurriculumEdge,
  CurriculumValidationIssue,
  CurriculumVersion,
} from "@/domain/curriculum";

const progressionEdges = new Set<CurriculumEdge["type"]>(["requires", "unlocks"]);

export function validateCurriculum(curriculum: CurriculumVersion): CurriculumValidationIssue[] {
  const issues: CurriculumValidationIssue[] = [];
  const nodeIds = new Set<string>();
  const edgeIds = new Set<string>();

  for (const node of curriculum.nodes) {
    if (nodeIds.has(node.id)) issues.push(issue("duplicate-node", `Node ${node.id} is duplicated.`, node.id));
    nodeIds.add(node.id);
    for (const locale of curriculum.requiredLocales) {
      if (!node.localizations[locale]) {
        issues.push(issue("missing-localization", `Node ${node.id} is missing ${locale}.`, node.id));
      }
    }
  }

  for (const edge of curriculum.edges) {
    if (edgeIds.has(edge.id)) issues.push(issue("duplicate-edge", `Edge ${edge.id} is duplicated.`, edge.id));
    edgeIds.add(edge.id);
    if (!nodeIds.has(edge.sourceId) || !nodeIds.has(edge.targetId)) {
      issues.push(issue("missing-node", `Edge ${edge.id} references a missing node.`, edge.id));
    }
  }

  const adjacency = createAdjacency(curriculum);
  const reachable = walk(curriculum.entryNodeIds, adjacency);
  for (const node of curriculum.nodes) {
    if (node.required && !reachable.has(node.id)) {
      issues.push(issue("unreachable-required-node", `Required node ${node.id} is unreachable.`, node.id));
    }
  }

  for (const cycleNode of findCycleNodes(adjacency)) {
    issues.push(issue("prerequisite-cycle", `Progression cycle includes ${cycleNode}.`, cycleNode));
  }

  for (const stageId of new Set(curriculum.nodes.map((node) => node.stageId))) {
    const stageNodes = curriculum.nodes.filter((node) => node.stageId === stageId);
    if (!stageNodes.some((node) => node.type === "scenario")) {
      issues.push(issue("missing-stage-scenario", `Stage ${stageId} has no scenario.`, stageId));
    }
    if (!stageNodes.some((node) => ["assessment", "human-evaluation", "certification"].includes(node.type))) {
      issues.push(issue("missing-stage-assessment", `Stage ${stageId} has no assessment.`, stageId));
    }
  }

  for (const path of curriculum.paths) {
    for (const nodeId of path.nodeIds) {
      if (!nodeIds.has(nodeId)) issues.push(issue("invalid-path-node", `Path ${path.id} references ${nodeId}.`, path.id));
    }
  }

  for (const [sourceId, targetId] of Object.entries(curriculum.migrationTargets)) {
    if (!nodeIds.has(targetId)) {
      issues.push(issue("invalid-migration-target", `Migration ${sourceId} → ${targetId} is unsafe.`, sourceId));
    }
  }

  return deduplicateIssues(issues);
}

function createAdjacency(curriculum: CurriculumVersion): Map<string, string[]> {
  const adjacency = new Map(curriculum.nodes.map((node) => [node.id, [] as string[]]));
  for (const edge of curriculum.edges) {
    if (progressionEdges.has(edge.type) && adjacency.has(edge.sourceId) && adjacency.has(edge.targetId)) {
      adjacency.get(edge.sourceId)?.push(edge.targetId);
    }
  }
  return adjacency;
}

function walk(entryNodeIds: string[], adjacency: Map<string, string[]>): Set<string> {
  const visited = new Set<string>();
  const queue = [...entryNodeIds];
  while (queue.length) {
    const nodeId = queue.shift();
    if (!nodeId || visited.has(nodeId)) continue;
    visited.add(nodeId);
    queue.push(...(adjacency.get(nodeId) ?? []));
  }
  return visited;
}

function findCycleNodes(adjacency: Map<string, string[]>): Set<string> {
  const visited = new Set<string>();
  const active = new Set<string>();
  const cycleNodes = new Set<string>();

  function visit(nodeId: string) {
    if (active.has(nodeId)) {
      cycleNodes.add(nodeId);
      return;
    }
    if (visited.has(nodeId)) return;
    visited.add(nodeId);
    active.add(nodeId);
    for (const target of adjacency.get(nodeId) ?? []) visit(target);
    active.delete(nodeId);
  }

  for (const nodeId of adjacency.keys()) visit(nodeId);
  return cycleNodes;
}

function issue(code: CurriculumValidationIssue["code"], message: string, entityId?: string): CurriculumValidationIssue {
  return { code, message, entityId };
}

function deduplicateIssues(issues: CurriculumValidationIssue[]): CurriculumValidationIssue[] {
  return [...new Map(issues.map((candidate) => [`${candidate.code}:${candidate.entityId ?? candidate.message}`, candidate])).values()];
}
