"use client";

import { Archive, ArrowDown, ArrowUp, CheckCircle2, CircleAlert, Copy, GitBranch, Plus, Send, ShieldCheck, TestTubeDiagonal, Trash2, UsersRound } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { lessons as canonicalLessons } from "@/content/curriculum";
import { canonicalCurriculumPackage } from "@/content/curriculum-package";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { productConfig } from "@/config/product";
import {
  curriculumNodeTypes,
  curriculumEdgeTypes,
  curriculumVersionSchema,
  lessonBearingNodeTypes,
  skillIds,
  stageIds,
  type CurriculumNode,
  type CurriculumEdge,
  type CurriculumValidationIssue,
  type CurriculumVersion,
} from "@/domain/curriculum";
import { curriculumPackageSchema } from "@/domain/curriculum-package";
import type { AssessmentDefinition } from "@/domain/assessment";
import type { VersionedConversationScenario } from "@/domain/authored-content";
import type { LessonDefinition, LessonStep, LocalizedLessonContent, LocalizedLessonStepContent } from "@/domain/types";
import { lessonStepTypes } from "@/domain/lesson";
import { implementedContentInventory, validateCurriculumRelease } from "@/lib/curriculum/release-validation";
import { readApiErrorMessage } from "@/lib/http/client-error";

type StudioStatus = { tone: "neutral" | "success" | "danger"; message: string };
type StudioView = "json" | "node" | "lesson" | "edge" | "coverage" | "path";

const studioViews: Array<{ id: StudioView; label: string }> = [
  { id: "json", label: "Advanced JSON" },
  { id: "node", label: "Node editor" },
  { id: "lesson", label: "Lesson editor" },
  { id: "edge", label: "Edge editor" },
  { id: "coverage", label: "Coverage" },
  { id: "path", label: "Path simulator" },
];

export function CurriculumStudio({ authorName }: { authorName: string }) {
  const [source, setSource] = useState(() => JSON.stringify({ ...canonicalCurriculum, status: "draft" }, null, 2));
  const [lessonDefinitions, setLessonDefinitions] = useState<LessonDefinition[]>(canonicalLessons);
  const [scenarioDefinitions, setScenarioDefinitions] = useState<VersionedConversationScenario[]>(canonicalCurriculumPackage.scenarios);
  const [assessmentDefinitions, setAssessmentDefinitions] = useState<AssessmentDefinition[]>(canonicalCurriculumPackage.assessments);
  const [status, setStatus] = useState<StudioStatus>({ tone: "neutral", message: "Draft changes remain private until validation and publication." });
  const [migrationSourceVersionId, setMigrationSourceVersionId] = useState("");
  const [loadVersionId, setLoadVersionId] = useState("");
  const [view, setView] = useState<StudioView>("json");
  const [selectedNodeId, setSelectedNodeId] = useState(canonicalCurriculum.nodes[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState(canonicalLessons[0].id);
  const [selectedPathId, setSelectedPathId] = useState(canonicalCurriculum.paths[0].id);
  const parsed = useMemo(() => parseCurriculum(source), [source]);
  const issues = parsed.curriculum ? validateCurriculumRelease(parsed.curriculum, {
    ...implementedContentInventory,
    lessonDefinitions,
    scenarioDefinitions,
    assessmentDefinitions,
  }) : parsed.issues;
  const selectedNode = parsed.curriculum?.nodes.find((node) => node.id === selectedNodeId) ?? parsed.curriculum?.nodes[0];
  const selectedLesson = lessonDefinitions.find((lesson) => lesson.id === selectedLessonId) ?? lessonDefinitions[0];
  const selectedPath = parsed.curriculum?.paths.find((path) => path.id === selectedPathId) ?? parsed.curriculum?.paths[0];

  const replaceCurriculum = (curriculum: CurriculumVersion) => setSource(JSON.stringify(curriculum, null, 2));
  const updateNode = (nodeId: string, update: (node: CurriculumNode) => CurriculumNode) => {
    if (!parsed.curriculum) return;
    replaceCurriculum({ ...parsed.curriculum, nodes: parsed.curriculum.nodes.map((node) => node.id === nodeId ? update(node) : node) });
  };
  const updateLocalization = (node: CurriculumNode, locale: string, field: "title" | "outcome", value: string) => {
    const current = node.localizations[locale] ?? { title: "", outcome: "" };
    updateNode(node.id, (candidate) => ({
      ...candidate,
      localizations: { ...candidate.localizations, [locale]: { ...current, [field]: value } },
    }));
  };
  const toggleSkill = (node: CurriculumNode, skillId: (typeof skillIds)[number], checked: boolean) => {
    const nextSkillIds = checked ? [...new Set([...node.skillIds, skillId])] : node.skillIds.filter((candidate) => candidate !== skillId);
    if (nextSkillIds.length > 0) updateNode(node.id, (candidate) => ({ ...candidate, skillIds: nextSkillIds }));
  };
  const updatePathLabel = (pathId: string, label: string) => {
    if (!parsed.curriculum) return;
    replaceCurriculum({ ...parsed.curriculum, paths: parsed.curriculum.paths.map((path) => path.id === pathId ? { ...path, label } : path) });
  };
  const updatePathNodes = (pathId: string, nodeIds: string[]) => {
    if (!parsed.curriculum || nodeIds.length === 0) return;
    replaceCurriculum({ ...parsed.curriculum, paths: parsed.curriculum.paths.map((path) => path.id === pathId ? { ...path, nodeIds } : path) });
  };
  const addEdge = (edge: CurriculumEdge) => {
    if (!parsed.curriculum) return;
    replaceCurriculum({ ...parsed.curriculum, edges: [...parsed.curriculum.edges, edge] });
  };
  const removeEdge = (edgeId: string) => {
    if (!parsed.curriculum) return;
    replaceCurriculum({ ...parsed.curriculum, edges: parsed.curriculum.edges.filter((edge) => edge.id !== edgeId) });
  };
  const updateLesson = (lessonId: string, update: (lesson: LessonDefinition) => LessonDefinition) => {
    setLessonDefinitions((current) => current.map((lesson) => lesson.id === lessonId
      ? { ...update(lesson), reviewStatus: "draft" }
      : lesson));
  };
  const createLesson = (nodeId: string) => {
    if (!parsed.curriculum) return;
    const node = parsed.curriculum.nodes.find((candidate) => candidate.id === nodeId);
    if (!node) return;
    const lesson = createDraftLesson(node, parsed.curriculum.requiredLocales);
    setLessonDefinitions((current) => [...current, lesson]);
    setSelectedLessonId(lesson.id);
    setStatus({ tone: "success", message: "Created a private draft lesson. Complete its content and run validation before publication." });
  };
  const loadVersion = async () => {
    if (!loadVersionId.trim()) return;
    setStatus({ tone: "neutral", message: "Loading the persisted curriculum package…" });
    try {
      const response = await fetch(`/api/curriculum?id=${encodeURIComponent(loadVersionId.trim())}`, { headers: { accept: "application/json" } });
      if (!response.ok) {
        setStatus({ tone: "danger", message: await readApiErrorMessage(response, "The saved curriculum version could not be loaded.") });
        return;
      }
      const result = curriculumPackageSchema.safeParse(await response.json());
      if (!result.success) {
        setStatus({ tone: "danger", message: "The saved curriculum package failed schema validation and was not opened." });
        return;
      }
      setSource(JSON.stringify(result.data.curriculum, null, 2));
      setLessonDefinitions(result.data.lessons);
      setScenarioDefinitions(result.data.scenarios);
      setAssessmentDefinitions(result.data.assessments);
      setSelectedNodeId(result.data.curriculum.nodes[0].id);
      setSelectedLessonId(result.data.lessons[0].id);
      setSelectedPathId(result.data.curriculum.paths[0].id);
      setStatus({ tone: "success", message: `Loaded curriculum ${result.data.curriculum.version} as an editable local working copy.` });
    } catch {
      setStatus({ tone: "danger", message: "The authoring service could not be reached. The current draft remains open." });
    }
  };

  const runAction = async (action: "validate" | "publish" | "clone" | "retire" | "simulate-migration" | "migrate") => {
    if (!parsed.curriculum) {
      setStatus({ tone: "danger", message: "Fix the JSON schema errors before continuing." });
      return;
    }
    if (action === "validate") {
      setStatus(issues.length === 0
        ? { tone: "success", message: "The graph is reachable, localized, covered by assessments, and ready for preview." }
        : { tone: "danger", message: `${issues.length} publication issue${issues.length === 1 ? "" : "s"} must be resolved.` });
      return;
    }
    const pendingMessages = {
      publish: "Publishing validated curriculum…",
      clone: "Cloning an independent draft…",
      retire: "Retiring this version for new assignments…",
      "simulate-migration": "Simulating the next bounded learner migration batch…",
      migrate: "Migrating the validated learner batch…",
    } as const;
    setStatus({ tone: "neutral", message: pendingMessages[action] });
    let result: { id?: string; learnerCount?: number; hasMore?: boolean };
    try {
      const response = await fetch("/api/curriculum", {
        method: "POST",
        headers: { "content-type": "application/json", "x-correlation-id": crypto.randomUUID() },
        body: JSON.stringify({
          action,
          curriculum: parsed.curriculum,
          lessons: lessonDefinitions,
          scenarios: scenarioDefinitions,
          assessments: assessmentDefinitions,
          nextVersion: incrementMinor(parsed.curriculum.version),
          sourceVersionId: migrationSourceVersionId || undefined,
          batchSize: productConfig.curriculumPolicy.defaultMigrationBatchSize,
        }),
      });
      if (!response.ok) {
        setStatus({ tone: "danger", message: await readApiErrorMessage(response, "The authoring action failed. Keep the draft open and retry.") });
        return;
      }
      result = await response.json() as { id?: string; learnerCount?: number; hasMore?: boolean };
    } catch {
      setStatus({ tone: "danger", message: "The authoring service could not be reached. The draft remains in this browser; reconnect and retry." });
      return;
    }
    if (action === "publish" || action === "retire") setSource(JSON.stringify({ ...parsed.curriculum, status: action === "publish" ? "published" : "retired" }, null, 2));
    if (action === "clone" && result.id) setSource(JSON.stringify({ ...parsed.curriculum, id: result.id, version: incrementMinor(parsed.curriculum.version), status: "draft" }, null, 2));
    const successMessages = {
      publish: "Published as an immutable learner version.",
      clone: `Draft clone created: ${result.id}`,
      retire: "Version retired. Existing pinned learners remain unchanged.",
      "simulate-migration": `Dry run found ${result.learnerCount ?? 0} learners in this batch${result.hasMore ? "; more batches remain" : ""}.`,
      migrate: `Migrated ${result.learnerCount ?? 0} learners with an audited reverse map${result.hasMore ? "; run the next batch when ready" : ""}.`,
    } as const;
    setStatus({ tone: "success", message: successMessages[action] });
  };

  const stageCount = new Set(parsed.curriculum?.nodes.map((node) => node.stageId) ?? []).size;
  return (
    <main className="studio-shell">
      <header className="studio-header"><div><span className="eyebrow">Michi authoring</span><h1>Curriculum studio</h1><p>Signed in as {authorName}. Edit a versioned graph, validate every publication gate, then publish without shipping code.</p></div><Link className="secondary-button" href="/">Learner preview</Link></header>
      <section className="studio-metrics" aria-label="Curriculum summary">
        <StudioMetric icon={<GitBranch aria-hidden="true" />} value={`${stageCount}`} label="A0–C2 stages" />
        <StudioMetric icon={<ShieldCheck aria-hidden="true" />} value={`${parsed.curriculum?.nodes.length ?? 0}`} label="learning nodes" />
        <StudioMetric icon={issues.length === 0 ? <CheckCircle2 aria-hidden="true" /> : <CircleAlert aria-hidden="true" />} value={`${issues.length}`} label="publication issues" />
      </section>
      <nav className="studio-view-tabs" aria-label="Authoring views" role="tablist">
        {studioViews.map((candidate) => <button aria-controls={`studio-panel-${candidate.id}`} aria-selected={view === candidate.id} className="secondary-button" id={`studio-tab-${candidate.id}`} key={candidate.id} onClick={() => setView(candidate.id)} role="tab" type="button">{candidate.label}</button>)}
      </nav>
      <section className="studio-workspace">
        <div aria-labelledby={`studio-tab-${view}`} className="studio-editor" id={`studio-panel-${view}`} role="tabpanel">
          {view === "json" ? <><label htmlFor="curriculum-json">Curriculum version JSON</label><textarea id="curriculum-json" spellCheck="false" value={source} onChange={(event) => setSource(event.target.value)} /></> : null}
          {view === "node" && parsed.curriculum && selectedNode ? (
            <div className="studio-guided-editor">
              <label htmlFor="studio-node-select">Learning node</label>
              <select id="studio-node-select" value={selectedNode.id} onChange={(event) => setSelectedNodeId(event.target.value)}>{parsed.curriculum.nodes.map((node) => <option key={node.id} value={node.id}>{node.stageId.toUpperCase()} · {node.localizations[productConfig.defaultLocale]?.title ?? node.id}</option>)}</select>
              <div className="studio-field-grid">
                <label htmlFor="studio-node-id"><span>Stable ID</span><input id="studio-node-id" readOnly value={selectedNode.id} /></label>
                <label htmlFor="studio-node-duration"><span>Planned minutes</span><input id="studio-node-duration" min="1" type="number" value={selectedNode.durationMinutes} onChange={(event) => updateNode(selectedNode.id, (node) => ({ ...node, durationMinutes: Math.max(1, Number.parseInt(event.target.value, 10) || 1) }))} /></label>
                <label htmlFor="studio-node-stage"><span>Stage</span><select id="studio-node-stage" value={selectedNode.stageId} onChange={(event) => updateNode(selectedNode.id, (node) => ({ ...node, stageId: event.target.value as CurriculumNode["stageId"] }))}>{stageIds.map((stageId) => <option key={stageId} value={stageId}>{stageId.toUpperCase()}</option>)}</select></label>
                <label htmlFor="studio-node-type"><span>Node type</span><select id="studio-node-type" value={selectedNode.type} onChange={(event) => updateNode(selectedNode.id, (node) => ({ ...node, type: event.target.value as CurriculumNode["type"] }))}>{curriculumNodeTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
              </div>
              <label className="studio-checkbox"><input checked={selectedNode.required} onChange={(event) => updateNode(selectedNode.id, (node) => ({ ...node, required: event.target.checked }))} type="checkbox" /><span>Required on the shared foundation path</span></label>
              <fieldset className="studio-skill-editor"><legend>Skill evidence</legend>{skillIds.map((skillId) => <label key={skillId}><input checked={selectedNode.skillIds.includes(skillId)} onChange={(event) => toggleSkill(selectedNode, skillId, event.target.checked)} type="checkbox" /><span>{skillId}</span></label>)}</fieldset>
              <div className="studio-localizations">
                <h2>Required localization</h2>
                {parsed.curriculum.requiredLocales.map((locale) => <fieldset key={locale}><legend>{locale}</legend><label htmlFor={`studio-title-${locale}`}><span>Title</span><input id={`studio-title-${locale}`} value={selectedNode.localizations[locale]?.title ?? ""} onChange={(event) => updateLocalization(selectedNode, locale, "title", event.target.value)} /></label><label htmlFor={`studio-outcome-${locale}`}><span>Can-do outcome</span><textarea id={`studio-outcome-${locale}`} value={selectedNode.localizations[locale]?.outcome ?? ""} onChange={(event) => updateLocalization(selectedNode, locale, "outcome", event.target.value)} /></label></fieldset>)}
              </div>
              <NodePreview node={selectedNode} />
            </div>
          ) : null}
          {view === "coverage" && parsed.curriculum ? <CoverageInspector curriculum={parsed.curriculum} issues={issues} /> : null}
          {view === "lesson" && parsed.curriculum && selectedLesson ? <LessonEditor curriculum={parsed.curriculum} lesson={selectedLesson} lessons={lessonDefinitions} onCreate={createLesson} onLessonChange={setSelectedLessonId} onUpdate={updateLesson} /> : null}
          {view === "edge" && parsed.curriculum ? <EdgeEditor curriculum={parsed.curriculum} onAdd={addEdge} onRemove={removeEdge} onStatus={setStatus} /> : null}
          {view === "path" && parsed.curriculum && selectedPath ? <PathSimulator curriculum={parsed.curriculum} pathId={selectedPath.id} onPathChange={setSelectedPathId} onPathLabelChange={updatePathLabel} onPathNodesChange={updatePathNodes} /> : null}
          {view !== "json" && !parsed.curriculum ? <div className="studio-invalid"><CircleAlert aria-hidden="true" /><p>Guided views are unavailable until the advanced JSON matches the curriculum schema.</p></div> : null}
        </div>
        <aside className="studio-validation"><h2>Publication gates</h2><div className="studio-version-loader"><h3>Open saved version</h3><label htmlFor="studio-load-version">Curriculum version ID</label><input id="studio-load-version" value={loadVersionId} onChange={(event) => setLoadVersionId(event.target.value)} placeholder="Persisted version ID" /><button className="secondary-button" disabled={!loadVersionId.trim()} type="button" onClick={() => void loadVersion()}>Load package</button></div>{issues.length === 0 ? <div className="studio-valid"><CheckCircle2 aria-hidden="true" /><p>All graph, localization, lesson, scenario, assessment, path, and migration gates pass.</p></div> : <IssueList issues={issues} />}<div className="studio-actions"><button className="secondary-button" type="button" onClick={() => void runAction("validate")}><ShieldCheck aria-hidden="true" />Validate</button><button className="secondary-button" type="button" onClick={() => void runAction("clone")}><Copy aria-hidden="true" />Clone draft</button><button className="primary-button" type="button" onClick={() => void runAction("publish")} disabled={issues.length > 0}><Send aria-hidden="true" />Publish</button><button className="secondary-button" type="button" onClick={() => void runAction("retire")} disabled={parsed.curriculum?.status !== "published"}><Archive aria-hidden="true" />Retire version</button></div><div className="studio-migration"><h3><UsersRound aria-hidden="true" />Learner migration</h3><label htmlFor="migration-source-version">Source version ID</label><input id="migration-source-version" value={migrationSourceVersionId} onChange={(event) => setMigrationSourceVersionId(event.target.value)} placeholder="Published source version" /><small>Runs in batches of at most {productConfig.curriculumPolicy.defaultMigrationBatchSize}. Every execution stores its reverse map in the audit log.</small><div><button className="secondary-button" type="button" onClick={() => void runAction("simulate-migration")} disabled={!migrationSourceVersionId || parsed.curriculum?.status !== "published"}><TestTubeDiagonal aria-hidden="true" />Dry run</button><button className="primary-button" type="button" onClick={() => void runAction("migrate")} disabled={!migrationSourceVersionId || parsed.curriculum?.status !== "published"}><UsersRound aria-hidden="true" />Migrate batch</button></div></div><p className="studio-status" data-tone={status.tone} role="status">{status.message}</p></aside>
      </section>
    </main>
  );
}

function parseCurriculum(source: string): { curriculum?: CurriculumVersion; issues: CurriculumValidationIssue[] } {
  try {
    const result = curriculumVersionSchema.safeParse(JSON.parse(source));
    if (result.success) return { curriculum: result.data, issues: [] };
    return { issues: [{ code: "missing-node", message: result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ") }] };
  } catch {
    return { issues: [{ code: "missing-node", message: "The document is not valid JSON." }] };
  }
}

function incrementMinor(version: string): string {
  const [major, minor] = version.split(".").map(Number);
  return `${major}.${minor + 1}.0`;
}

function StudioMetric({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return <article>{icon}<strong>{value}</strong><span>{label}</span></article>;
}

function IssueList({ issues }: { issues: CurriculumValidationIssue[] }) {
  const visibleIssues = issues.slice(0, productConfig.curriculumPolicy.studioIssuePreviewLimit);
  const remainingCount = issues.length - visibleIssues.length;
  return <><ul className="studio-issues">{visibleIssues.map((issue, index) => <li key={`${issue.code}-${issue.entityId ?? index}`}><CircleAlert aria-hidden="true" /><span><strong>{issue.code}</strong>{issue.message}</span></li>)}</ul>{remainingCount > 0 ? <p className="studio-issue-summary" role="status">Showing {visibleIssues.length} of {issues.length} issues. {remainingCount} additional issues remain in the complete validation result.</p> : null}</>;
}

function NodePreview({ node }: { node: CurriculumNode }) {
  const localization = node.localizations[productConfig.defaultLocale] ?? Object.values(node.localizations)[0];
  return <article className="studio-node-preview"><span className="eyebrow">Draft learner preview</span><div><strong>{node.stageId.toUpperCase()} · {node.type}</strong><span>{node.durationMinutes} minutes</span></div><h2>{localization?.title ?? node.id}</h2><p>{localization?.outcome ?? "Missing localized outcome"}</p><ul>{node.skillIds.map((skillId) => <li key={skillId}>{skillId}</li>)}</ul></article>;
}

function LessonEditor({
  curriculum,
  lesson,
  lessons,
  onCreate,
  onLessonChange,
  onUpdate,
}: {
  curriculum: CurriculumVersion;
  lesson: LessonDefinition;
  lessons: LessonDefinition[];
  onCreate: (nodeId: string) => void;
  onLessonChange: (lessonId: string) => void;
  onUpdate: (lessonId: string, update: (lesson: LessonDefinition) => LessonDefinition) => void;
}) {
  const lessonNodes = curriculum.nodes.filter((node) => lessonBearingNodeTypes.some((type) => type === node.type));
  const [newLessonNodeId, setNewLessonNodeId] = useState(lessonNodes[0]?.id ?? "");
  const localeIds = [...new Set([...curriculum.requiredLocales, ...Object.keys(lesson.localizations)])];
  const [selectedLocale, setSelectedLocale] = useState(localeIds[0] ?? productConfig.defaultLocale);
  const locale = localeIds.includes(selectedLocale) ? selectedLocale : localeIds[0] ?? productConfig.defaultLocale;
  const node = curriculum.nodes.find((candidate) => candidate.id === lesson.curriculumNodeId) ?? lessonNodes[0];
  const localization = lesson.localizations[locale] ?? createLessonLocalizationSeed(node, locale, lesson.steps);

  const updateLocalization = (update: (content: LocalizedLessonContent) => LocalizedLessonContent) => {
    onUpdate(lesson.id, (candidate) => ({
      ...candidate,
      localizations: {
        ...candidate.localizations,
        [locale]: update(candidate.localizations[locale] ?? createLessonLocalizationSeed(node, locale, candidate.steps)),
      },
    }));
  };
  const updateStep = (stepId: string, update: (step: LessonStep) => LessonStep) => {
    onUpdate(lesson.id, (candidate) => ({
      ...candidate,
      steps: candidate.steps.map((step) => step.id === stepId ? update(step) : step),
    }));
  };
  const changeNode = (nodeId: string) => {
    const nextNode = curriculum.nodes.find((candidate) => candidate.id === nodeId);
    if (!nextNode) return;
    onUpdate(lesson.id, (candidate) => ({
      ...candidate,
      curriculumNodeId: nextNode.id,
      stageId: nextNode.stageId,
      skillIds: [...nextNode.skillIds],
    }));
  };
  const addStep = () => {
    const stepId = `step-${crypto.randomUUID()}`;
    onUpdate(lesson.id, (candidate) => ({
      ...candidate,
      steps: [...candidate.steps, { id: stepId, type: "explanation" }],
      localizations: Object.fromEntries(localeIds.map((localeId) => {
        const content = candidate.localizations[localeId] ?? createLessonLocalizationSeed(node, localeId, candidate.steps);
        return [localeId, {
          ...content,
          steps: { ...content.steps, [stepId]: createStepLocalizationSeed(node, localeId) },
        }];
      })),
    }));
  };
  const removeStep = (stepId: string) => {
    if (lesson.steps.length <= 1) return;
    onUpdate(lesson.id, (candidate) => ({
      ...candidate,
      steps: candidate.steps.filter((step) => step.id !== stepId),
      localizations: Object.fromEntries(Object.entries(candidate.localizations).map(([localeId, content]) => [
        localeId,
        { ...content, steps: Object.fromEntries(Object.entries(content.steps).filter(([candidateId]) => candidateId !== stepId)) },
      ])),
    }));
  };
  const moveStep = (stepId: string, offset: -1 | 1) => {
    onUpdate(lesson.id, (candidate) => {
      const index = candidate.steps.findIndex((step) => step.id === stepId);
      const destination = index + offset;
      if (index < 0 || destination < 0 || destination >= candidate.steps.length) return candidate;
      const steps = [...candidate.steps];
      [steps[index], steps[destination]] = [steps[destination], steps[index]];
      return { ...candidate, steps };
    });
  };

  return <div className="studio-lesson-editor">
    <header><span className="eyebrow">Versioned lesson production</span><h2>Structured lesson body</h2><p>Author target-language material and localized explanations in the same version package. Every content edit returns the lesson to draft review.</p></header>
    <div className="studio-lesson-create"><label htmlFor="studio-new-lesson-node"><span>New lesson node</span><select id="studio-new-lesson-node" value={newLessonNodeId} onChange={(event) => setNewLessonNodeId(event.target.value)}>{lessonNodes.map((candidate) => <option key={candidate.id} value={candidate.id}>{nodeLabel(candidate)}</option>)}</select></label><button className="secondary-button" disabled={!newLessonNodeId} type="button" onClick={() => onCreate(newLessonNodeId)}><Plus aria-hidden="true" />New draft lesson</button></div>
    <label htmlFor="studio-lesson-select"><span>Lesson</span><select id="studio-lesson-select" value={lesson.id} onChange={(event) => onLessonChange(event.target.value)}>{lessons.map((candidate) => <option key={candidate.id} value={candidate.id}>{candidate.stageId.toUpperCase()} · {lessonLabel(candidate)}</option>)}</select></label>
    <div className="studio-field-grid">
      <label htmlFor="studio-lesson-id"><span>Stable ID</span><input id="studio-lesson-id" readOnly value={lesson.id} /></label>
      <label htmlFor="studio-lesson-node"><span>Curriculum node</span><select id="studio-lesson-node" value={lesson.curriculumNodeId} onChange={(event) => changeNode(event.target.value)}>{lessonNodes.map((candidate) => <option key={candidate.id} value={candidate.id}>{nodeLabel(candidate)}</option>)}</select></label>
      <label htmlFor="studio-lesson-duration"><span>Runnable minutes</span><input id="studio-lesson-duration" min="1" type="number" value={lesson.durationMinutes} onChange={(event) => onUpdate(lesson.id, (candidate) => ({ ...candidate, durationMinutes: Math.max(1, Number.parseInt(event.target.value, 10) || 1) }))} /></label>
      <div className="studio-review-state"><span>Review state</span><strong>{lesson.reviewStatus}</strong><small>Only a qualified review workflow can approve Japanese content.</small></div>
    </div>
    <section className="studio-lesson-localization"><div><h3>Localized lesson copy</h3><label htmlFor="studio-lesson-locale"><span>Explanation locale</span><select id="studio-lesson-locale" value={locale} onChange={(event) => setSelectedLocale(event.target.value)}>{localeIds.map((localeId) => <option key={localeId} value={localeId}>{localeId}</option>)}</select></label></div><div className="studio-field-grid"><label htmlFor="studio-lesson-title"><span>Title</span><input id="studio-lesson-title" value={localization.title} onChange={(event) => updateLocalization((content) => ({ ...content, title: event.target.value }))} /></label><label htmlFor="studio-lesson-description"><span>Description</span><textarea id="studio-lesson-description" value={localization.description} onChange={(event) => updateLocalization((content) => ({ ...content, description: event.target.value }))} /></label><label htmlFor="studio-lesson-completed"><span>Completion message</span><textarea id="studio-lesson-completed" value={localization.completedBody} onChange={(event) => updateLocalization((content) => ({ ...content, completedBody: event.target.value }))} /></label></div></section>
    <section className="studio-step-editor"><div className="studio-step-editor__heading"><div><h3>Lesson sequence</h3><p>Reorder, change, add, or remove structured steps. Stable step IDs keep localized records aligned.</p></div><button className="secondary-button" type="button" onClick={addStep}><Plus aria-hidden="true" />Add step</button></div><ol>{lesson.steps.map((step, index) => <LessonStepEditor index={index} key={step.id} lesson={lesson} locale={locale} localization={localization.steps[step.id] ?? createStepLocalizationSeed(node, locale)} onLocalizationChange={(update) => updateLocalization((content) => ({ ...content, steps: { ...content.steps, [step.id]: update(content.steps[step.id] ?? createStepLocalizationSeed(node, locale)) } }))} onMove={(offset) => moveStep(step.id, offset)} onRemove={() => removeStep(step.id)} onStepChange={(update) => updateStep(step.id, update)} step={step} />)}</ol></section>
    <LessonContentPreview lesson={lesson} locale={locale} />
  </div>;
}

function LessonStepEditor({ index, lesson, locale, localization, onLocalizationChange, onMove, onRemove, onStepChange, step }: {
  index: number;
  lesson: LessonDefinition;
  locale: string;
  localization: LocalizedLessonStepContent;
  onLocalizationChange: (update: (content: LocalizedLessonStepContent) => LocalizedLessonStepContent) => void;
  onMove: (offset: -1 | 1) => void;
  onRemove: () => void;
  onStepChange: (update: (step: LessonStep) => LessonStep) => void;
  step: LessonStep;
}) {
  const changeType = (type: LessonStep["type"]) => onStepChange((candidate) => normalizeLessonStep(candidate, type));
  return <li className="studio-step-card"><div className="studio-step-card__heading"><div><span>Step {index + 1}</span><code>{step.id}</code></div><div><button aria-label={`Move ${step.id} earlier`} className="text-button" disabled={index === 0} type="button" onClick={() => onMove(-1)}><ArrowUp aria-hidden="true" />Earlier</button><button aria-label={`Move ${step.id} later`} className="text-button" disabled={index === lesson.steps.length - 1} type="button" onClick={() => onMove(1)}><ArrowDown aria-hidden="true" />Later</button><button aria-label={`Remove ${step.id}`} className="text-button" disabled={lesson.steps.length === 1} type="button" onClick={onRemove}><Trash2 aria-hidden="true" />Remove</button></div></div><div className="studio-field-grid"><label htmlFor={`studio-step-type-${step.id}`}><span>Step type</span><select id={`studio-step-type-${step.id}`} value={step.type} onChange={(event) => changeType(event.target.value as LessonStep["type"])}>{lessonStepTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>{step.type === "explanation" || step.type === "reflection" ? <><label htmlFor={`studio-step-japanese-${step.id}`}><span>Japanese target</span><textarea id={`studio-step-japanese-${step.id}`} lang="ja" value={step.japanese ?? ""} onChange={(event) => onStepChange((candidate) => ({ ...candidate, japanese: optionalText(event.target.value) }))} /></label><label htmlFor={`studio-step-reading-${step.id}`}><span>Reading or transcript</span><textarea id={`studio-step-reading-${step.id}`} value={step.reading ?? ""} onChange={(event) => onStepChange((candidate) => ({ ...candidate, reading: optionalText(event.target.value) }))} /></label></> : null}{step.type === "production" ? <label htmlFor={`studio-step-answer-${step.id}`}><span>Model answer</span><textarea id={`studio-step-answer-${step.id}`} lang="ja" value={step.modelAnswer ?? ""} onChange={(event) => onStepChange((candidate) => ({ ...candidate, modelAnswer: optionalText(event.target.value) }))} /></label> : null}</div>{step.type === "choice" ? <ChoiceOptionEditor onStepChange={onStepChange} step={step} /> : null}<fieldset className="studio-step-localization"><legend>{locale} learner-facing copy</legend><label htmlFor={`studio-step-eyebrow-${step.id}`}><span>Eyebrow</span><input id={`studio-step-eyebrow-${step.id}`} value={localization.eyebrow} onChange={(event) => onLocalizationChange((content) => ({ ...content, eyebrow: event.target.value }))} /></label><label htmlFor={`studio-step-title-${step.id}`}><span>Prompt title</span><input id={`studio-step-title-${step.id}`} value={localization.title} onChange={(event) => onLocalizationChange((content) => ({ ...content, title: event.target.value }))} /></label><label htmlFor={`studio-step-body-${step.id}`}><span>Explanation or instruction</span><textarea id={`studio-step-body-${step.id}`} value={localization.body} onChange={(event) => onLocalizationChange((content) => ({ ...content, body: event.target.value }))} /></label>{step.type === "choice" ? <><label htmlFor={`studio-step-correct-${step.id}`}><span>Correct feedback</span><textarea id={`studio-step-correct-${step.id}`} value={localization.correctFeedback ?? ""} onChange={(event) => onLocalizationChange((content) => ({ ...content, correctFeedback: optionalText(event.target.value) }))} /></label><label htmlFor={`studio-step-incorrect-${step.id}`}><span>Retry feedback</span><textarea id={`studio-step-incorrect-${step.id}`} value={localization.incorrectFeedback ?? ""} onChange={(event) => onLocalizationChange((content) => ({ ...content, incorrectFeedback: optionalText(event.target.value) }))} /></label></> : null}</fieldset></li>;
}

function ChoiceOptionEditor({ onStepChange, step }: { onStepChange: (update: (step: LessonStep) => LessonStep) => void; step: LessonStep }) {
  const options = step.options ?? [];
  const addOption = () => onStepChange((candidate) => ({ ...candidate, options: [...(candidate.options ?? []), { id: `option-${crypto.randomUUID()}`, label: "New option" }] }));
  const removeOption = (optionId: string) => onStepChange((candidate) => {
    const nextOptions = (candidate.options ?? []).filter((option) => option.id !== optionId);
    return { ...candidate, options: nextOptions, correctOptionId: candidate.correctOptionId === optionId ? nextOptions[0]?.id : candidate.correctOptionId };
  });
  return <fieldset className="studio-choice-options"><legend>Choice options</legend>{options.map((option, index) => <div key={option.id}><label htmlFor={`studio-option-${step.id}-${option.id}`}><span>Option {index + 1}</span><input id={`studio-option-${step.id}-${option.id}`} lang="ja" value={option.label} onChange={(event) => onStepChange((candidate) => ({ ...candidate, options: (candidate.options ?? []).map((item) => item.id === option.id ? { ...item, label: event.target.value } : item) }))} /></label><label className="studio-checkbox"><input checked={step.correctOptionId === option.id} name={`correct-${step.id}`} type="radio" onChange={() => onStepChange((candidate) => ({ ...candidate, correctOptionId: option.id }))} /><span>Correct answer</span></label><button aria-label={`Remove option ${index + 1}`} className="text-button" disabled={options.length <= 2} type="button" onClick={() => removeOption(option.id)}><Trash2 aria-hidden="true" />Remove</button></div>)}<button className="secondary-button" type="button" onClick={addOption}><Plus aria-hidden="true" />Add option</button></fieldset>;
}

function LessonContentPreview({ lesson, locale }: { lesson: LessonDefinition; locale: string }) {
  const localization = lesson.localizations[locale] ?? Object.values(lesson.localizations)[0];
  if (!localization) return null;
  return <article className="studio-lesson-preview"><span className="eyebrow">Draft learner preview</span><div><strong>{lesson.stageId.toUpperCase()}</strong><span>{lesson.durationMinutes} minutes · {lesson.steps.length} steps</span></div><h2>{localization.title}</h2><p>{localization.description}</p><ol>{lesson.steps.map((step) => <li key={step.id}><span>{step.type}</span><strong>{localization.steps[step.id]?.title ?? step.id}</strong><p>{localization.steps[step.id]?.body ?? "Missing localized step content"}</p></li>)}</ol></article>;
}

function createDraftLesson(node: CurriculumNode, requiredLocales: string[]): LessonDefinition {
  const step: LessonStep = { id: "input", type: "explanation" };
  return {
    id: `lesson-${crypto.randomUUID()}`,
    curriculumNodeId: node.id,
    stageId: node.stageId,
    reviewStatus: "draft",
    localizations: Object.fromEntries(requiredLocales.map((locale) => [locale, createLessonLocalizationSeed(node, locale, [step])])),
    durationMinutes: node.durationMinutes,
    skillIds: [...node.skillIds],
    steps: [step],
  };
}

function createLessonLocalizationSeed(node: CurriculumNode | undefined, locale: string, steps: LessonStep[]): LocalizedLessonContent {
  const source = node?.localizations[locale] ?? (node ? Object.values(node.localizations)[0] : undefined);
  const title = source?.title ?? node?.id ?? "Draft lesson";
  const outcome = source?.outcome ?? title;
  return {
    title,
    description: outcome,
    completedBody: outcome,
    steps: Object.fromEntries(steps.map((step) => [step.id, createStepLocalizationSeed(node, locale)])),
  };
}

function createStepLocalizationSeed(node: CurriculumNode | undefined, locale: string): LocalizedLessonStepContent {
  const source = node?.localizations[locale] ?? (node ? Object.values(node.localizations)[0] : undefined);
  return { eyebrow: source?.title ?? "Draft step", title: source?.title ?? "Draft step", body: source?.outcome ?? "Complete this learning step." };
}

function normalizeLessonStep(step: LessonStep, type: LessonStep["type"]): LessonStep {
  if (type === "choice") return { id: step.id, type, options: [{ id: "option-1", label: "Option 1" }, { id: "option-2", label: "Option 2" }], correctOptionId: "option-1" };
  if (type === "production") return { id: step.id, type, modelAnswer: step.modelAnswer ?? "Draft model answer" };
  return { id: step.id, type, japanese: step.japanese, reading: step.reading };
}

function optionalText(value: string): string | undefined {
  return value.trim().length > 0 ? value : undefined;
}

function lessonLabel(lesson: LessonDefinition): string {
  return lesson.localizations[productConfig.defaultLocale]?.title ?? Object.values(lesson.localizations)[0]?.title ?? lesson.id;
}

function EdgeEditor({
  curriculum,
  onAdd,
  onRemove,
  onStatus,
}: {
  curriculum: CurriculumVersion;
  onAdd: (edge: CurriculumEdge) => void;
  onRemove: (edgeId: string) => void;
  onStatus: (status: StudioStatus) => void;
}) {
  const [sourceId, setSourceId] = useState(curriculum.nodes[0]?.id ?? "");
  const [targetId, setTargetId] = useState(curriculum.nodes[1]?.id ?? curriculum.nodes[0]?.id ?? "");
  const [edgeType, setEdgeType] = useState<CurriculumEdge["type"]>(curriculumEdgeTypes[0]);
  const selectedSourceId = curriculum.nodes.some((node) => node.id === sourceId) ? sourceId : curriculum.nodes[0]?.id ?? "";
  const selectedTargetId = curriculum.nodes.some((node) => node.id === targetId) ? targetId : curriculum.nodes[1]?.id ?? selectedSourceId;
  const relevantEdges = curriculum.edges.filter((edge) => edge.sourceId === selectedSourceId || edge.targetId === selectedSourceId);

  const addSelectedEdge = () => {
    if (!selectedSourceId || !selectedTargetId || selectedSourceId === selectedTargetId) {
      onStatus({ tone: "danger", message: "Choose two different existing nodes before adding an edge." });
      return;
    }
    if (curriculum.edges.some((edge) => edge.sourceId === selectedSourceId && edge.targetId === selectedTargetId && edge.type === edgeType)) {
      onStatus({ tone: "danger", message: "That typed edge already exists in this draft." });
      return;
    }
    const edge = {
      id: `edge-${selectedSourceId}-${edgeType}-${selectedTargetId}`,
      sourceId: selectedSourceId,
      targetId: selectedTargetId,
      type: edgeType,
    } satisfies CurriculumEdge;
    onAdd(edge);
    onStatus({ tone: "success", message: `Added ${edgeType} edge. Run validation before publication.` });
  };

  return <div className="studio-edge-editor"><header><span className="eyebrow">Graph connection editor</span><h2>Typed curriculum edges</h2><p>Add or remove prerequisite, unlock, remediation, recommendation, alternative, and mastery-skip relationships in the canonical draft.</p></header><div className="studio-edge-controls"><label htmlFor="studio-edge-source"><span>Source node</span><select id="studio-edge-source" value={selectedSourceId} onChange={(event) => setSourceId(event.target.value)}>{curriculum.nodes.map((node) => <option key={node.id} value={node.id}>{nodeLabel(node)}</option>)}</select></label><label htmlFor="studio-edge-type"><span>Relationship</span><select id="studio-edge-type" value={edgeType} onChange={(event) => setEdgeType(event.target.value as CurriculumEdge["type"])}>{curriculumEdgeTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label><label htmlFor="studio-edge-target"><span>Target node</span><select id="studio-edge-target" value={selectedTargetId} onChange={(event) => setTargetId(event.target.value)}>{curriculum.nodes.map((node) => <option key={node.id} value={node.id}>{nodeLabel(node)}</option>)}</select></label><button className="primary-button" type="button" onClick={addSelectedEdge}><Plus aria-hidden="true" />Add edge</button></div><section className="studio-edge-list"><h3>Connections touching the selected source</h3>{relevantEdges.length === 0 ? <p>No incoming or outgoing edges touch this node.</p> : <ul>{relevantEdges.map((edge) => <li key={edge.id}><div><strong>{edge.type}</strong><span>{edge.sourceId} → {edge.targetId}</span></div><button className="text-button" type="button" aria-label={`Remove ${edge.type} edge from ${edge.sourceId} to ${edge.targetId}`} onClick={() => onRemove(edge.id)}><Trash2 aria-hidden="true" />Remove</button></li>)}</ul>}</section></div>;
}

function CoverageInspector({ curriculum, issues }: { curriculum: CurriculumVersion; issues: CurriculumValidationIssue[] }) {
  const issueCounts = [...issues.reduce((counts, issue) => counts.set(issue.code, (counts.get(issue.code) ?? 0) + 1), new Map<string, number>())];
  return <div className="studio-coverage"><header><span className="eyebrow">Release inspection</span><h2>Coverage by stage</h2><p>Graph scope and publication blockers are computed from the current draft, including registered lessons, scenarios, assessments, localization, and review status.</p></header><div className="studio-coverage__stages">{stageIds.map((stageId) => { const nodes = curriculum.nodes.filter((node) => node.stageId === stageId); return <article key={stageId}><strong>{stageId.toUpperCase()}</strong><span>{nodes.length} nodes</span><span>{nodes.reduce((sum, node) => sum + node.durationMinutes, 0)} graph minutes</span><span>{nodes.filter((node) => node.required).length} required</span></article>; })}</div><section><h3>Publication issue categories</h3>{issueCounts.length === 0 ? <div className="studio-valid"><CheckCircle2 aria-hidden="true" /><p>No release issues remain in this draft.</p></div> : <table><thead><tr><th scope="col">Gate</th><th scope="col">Count</th></tr></thead><tbody>{issueCounts.map(([code, count]) => <tr key={code}><th scope="row">{code}</th><td>{count}</td></tr>)}</tbody><tfoot><tr><th scope="row">Total</th><td>{issues.length}</td></tr></tfoot></table>}</section></div>;
}

function PathSimulator({
  curriculum,
  pathId,
  onPathChange,
  onPathLabelChange,
  onPathNodesChange,
}: {
  curriculum: CurriculumVersion;
  pathId: string;
  onPathChange: (pathId: string) => void;
  onPathLabelChange: (pathId: string, label: string) => void;
  onPathNodesChange: (pathId: string, nodeIds: string[]) => void;
}) {
  const [memberNodeId, setMemberNodeId] = useState("");
  const [candidateNodeId, setCandidateNodeId] = useState("");
  const path = curriculum.paths.find((candidate) => candidate.id === pathId) ?? curriculum.paths[0];
  const nodes = path.nodeIds.map((nodeId) => curriculum.nodes.find((node) => node.id === nodeId)).filter((node): node is CurriculumNode => Boolean(node));
  const selectedMemberId = path.nodeIds.includes(memberNodeId) ? memberNodeId : path.nodeIds[0];
  const selectedMemberIndex = path.nodeIds.indexOf(selectedMemberId);
  const availableNodes = curriculum.nodes.filter((node) => !path.nodeIds.includes(node.id));
  const selectedCandidateId = availableNodes.some((node) => node.id === candidateNodeId)
    ? candidateNodeId
    : availableNodes[0]?.id ?? "";

  const moveMember = (offset: -1 | 1) => {
    const targetIndex = selectedMemberIndex + offset;
    if (selectedMemberIndex < 0 || targetIndex < 0 || targetIndex >= path.nodeIds.length) return;
    const nodeIds = [...path.nodeIds];
    [nodeIds[selectedMemberIndex], nodeIds[targetIndex]] = [nodeIds[targetIndex], nodeIds[selectedMemberIndex]];
    onPathNodesChange(path.id, nodeIds);
  };
  const removeMember = () => {
    if (path.nodeIds.length <= 1 || selectedMemberIndex < 0) return;
    const nodeIds = path.nodeIds.filter((nodeId) => nodeId !== selectedMemberId);
    setMemberNodeId(nodeIds[Math.min(selectedMemberIndex, nodeIds.length - 1)]);
    onPathNodesChange(path.id, nodeIds);
  };
  const addCandidate = () => {
    if (!selectedCandidateId) return;
    onPathNodesChange(path.id, [...path.nodeIds, selectedCandidateId]);
    setMemberNodeId(selectedCandidateId);
  };

  return <div className="studio-path-simulator"><header><span className="eyebrow">Deterministic path simulation</span><h2>Ordered learner path</h2><p>Inspect and edit the exact configured node order, stage transitions, shared foundation, and electives before publication.</p></header><div className="studio-path-controls"><label htmlFor="studio-path-select"><span>Goal path</span><select id="studio-path-select" value={path.id} onChange={(event) => { onPathChange(event.target.value); setMemberNodeId(""); setCandidateNodeId(""); }}>{curriculum.paths.map((candidate) => <option key={candidate.id} value={candidate.id}>{candidate.label}</option>)}</select></label><label htmlFor="studio-path-label"><span>Path label</span><input id="studio-path-label" value={path.label} onChange={(event) => onPathLabelChange(path.id, event.target.value)} /></label></div><section className="studio-path-membership" aria-labelledby="studio-path-membership-title"><h3 id="studio-path-membership-title">Path membership and order</h3><div><label htmlFor="studio-path-member"><span>Current path node</span><select id="studio-path-member" value={selectedMemberId} onChange={(event) => setMemberNodeId(event.target.value)}>{nodes.map((node) => <option key={node.id} value={node.id}>{nodeLabel(node)}</option>)}</select></label><div className="studio-path-member-actions"><button className="secondary-button" type="button" disabled={selectedMemberIndex <= 0} onClick={() => moveMember(-1)}><ArrowUp aria-hidden="true" />Move earlier</button><button className="secondary-button" type="button" disabled={selectedMemberIndex < 0 || selectedMemberIndex >= path.nodeIds.length - 1} onClick={() => moveMember(1)}><ArrowDown aria-hidden="true" />Move later</button><button className="text-button" type="button" disabled={path.nodeIds.length <= 1} onClick={removeMember}><Trash2 aria-hidden="true" />Remove from path</button></div></div><div><label htmlFor="studio-path-candidate"><span>Add a node</span><select id="studio-path-candidate" value={selectedCandidateId} disabled={availableNodes.length === 0} onChange={(event) => setCandidateNodeId(event.target.value)}>{availableNodes.map((node) => <option key={node.id} value={node.id}>{nodeLabel(node)}</option>)}</select></label><button className="primary-button" type="button" disabled={!selectedCandidateId} onClick={addCandidate}><Plus aria-hidden="true" />Add to path end</button></div></section><div className="studio-path-summary"><strong>{nodes.length}</strong><span>resolved nodes</span><strong>{nodes.reduce((sum, node) => sum + node.durationMinutes, 0)}</strong><span>graph minutes</span></div><ol>{nodes.map((node, index) => { const localization = node.localizations[productConfig.defaultLocale] ?? Object.values(node.localizations)[0]; return <li key={`${node.id}-${index}`}><span>{index + 1}</span><div><strong>{localization?.title ?? node.id}</strong><small>{node.stageId.toUpperCase()} · {node.type} · {node.durationMinutes} min</small><p>{localization?.outcome}</p></div></li>; })}</ol></div>;
}

function nodeLabel(node: CurriculumNode): string {
  return `${node.stageId.toUpperCase()} · ${node.localizations[productConfig.defaultLocale]?.title ?? node.id}`;
}
