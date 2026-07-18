"use client";

import { Archive, CheckCircle2, CircleAlert, Copy, GitBranch, Send, ShieldCheck, TestTubeDiagonal, UsersRound } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { productConfig } from "@/config/product";
import { curriculumVersionSchema, type CurriculumValidationIssue, type CurriculumVersion } from "@/domain/curriculum";
import { validateCurriculum } from "@/lib/curriculum/validate";

type StudioStatus = { tone: "neutral" | "success" | "danger"; message: string };

export function CurriculumStudio({ authorName }: { authorName: string }) {
  const [source, setSource] = useState(() => JSON.stringify({ ...canonicalCurriculum, status: "draft" }, null, 2));
  const [status, setStatus] = useState<StudioStatus>({ tone: "neutral", message: "Draft changes remain private until validation and publication." });
  const [migrationSourceVersionId, setMigrationSourceVersionId] = useState("");
  const parsed = useMemo(() => parseCurriculum(source), [source]);
  const issues = parsed.curriculum ? validateCurriculum(parsed.curriculum) : parsed.issues;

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
    const response = await fetch("/api/curriculum", {
      method: "POST",
      headers: { "content-type": "application/json", "x-correlation-id": crypto.randomUUID() },
      body: JSON.stringify({
        action,
        curriculum: parsed.curriculum,
        nextVersion: incrementMinor(parsed.curriculum.version),
        sourceVersionId: migrationSourceVersionId || undefined,
        batchSize: productConfig.curriculumPolicy.defaultMigrationBatchSize,
      }),
    });
    const result = await response.json() as { error?: string; id?: string; learnerCount?: number; hasMore?: boolean };
    if (!response.ok) {
      setStatus({ tone: "danger", message: result.error ?? "The authoring action failed." });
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
      <section className="studio-workspace">
        <div className="studio-editor"><label htmlFor="curriculum-json">Curriculum version JSON</label><textarea id="curriculum-json" spellCheck="false" value={source} onChange={(event) => setSource(event.target.value)} /></div>
        <aside className="studio-validation"><h2>Publication gates</h2>{issues.length === 0 ? <div className="studio-valid"><CheckCircle2 aria-hidden="true" /><p>All graph, localization, scenario, assessment, path, and migration gates pass.</p></div> : <IssueList issues={issues} />}<div className="studio-actions"><button className="secondary-button" type="button" onClick={() => void runAction("validate")}><ShieldCheck aria-hidden="true" />Validate</button><button className="secondary-button" type="button" onClick={() => void runAction("clone")}><Copy aria-hidden="true" />Clone draft</button><button className="primary-button" type="button" onClick={() => void runAction("publish")} disabled={issues.length > 0}><Send aria-hidden="true" />Publish</button><button className="secondary-button" type="button" onClick={() => void runAction("retire")} disabled={parsed.curriculum?.status !== "published"}><Archive aria-hidden="true" />Retire version</button></div><div className="studio-migration"><h3><UsersRound aria-hidden="true" />Learner migration</h3><label htmlFor="migration-source-version">Source version ID</label><input id="migration-source-version" value={migrationSourceVersionId} onChange={(event) => setMigrationSourceVersionId(event.target.value)} placeholder="Published source version" /><small>Runs in batches of at most {productConfig.curriculumPolicy.defaultMigrationBatchSize}. Every execution stores its reverse map in the audit log.</small><div><button className="secondary-button" type="button" onClick={() => void runAction("simulate-migration")} disabled={!migrationSourceVersionId || parsed.curriculum?.status !== "published"}><TestTubeDiagonal aria-hidden="true" />Dry run</button><button className="primary-button" type="button" onClick={() => void runAction("migrate")} disabled={!migrationSourceVersionId || parsed.curriculum?.status !== "published"}><UsersRound aria-hidden="true" />Migrate batch</button></div></div><p className="studio-status" data-tone={status.tone} role="status">{status.message}</p></aside>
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
  return <ul className="studio-issues">{issues.map((issue, index) => <li key={`${issue.code}-${issue.entityId ?? index}`}><CircleAlert aria-hidden="true" /><span><strong>{issue.code}</strong>{issue.message}</span></li>)}</ul>;
}
