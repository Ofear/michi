"use client";

import { CheckCircle2, ClipboardCheck, RefreshCw, ShieldCheck, UserRoundCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { productConfig } from "@/config/product";
import { getAssessmentById, getAssessmentLocalization } from "@/content/assessments";
import type { AssessmentDefinition } from "@/domain/assessment";
import {
  assessmentDecisionResponseSchema,
  assessmentQueueResponseSchema,
  type AssessmentQueueItem,
} from "@/lib/assessment/client-contract";
import { readApiErrorMessage } from "@/lib/http/client-error";

type WorkspaceStatus = { tone: "neutral" | "success" | "danger"; message: string };
type RubricDimension = AssessmentDefinition["rubricDimensions"][number];
type ScoreState = Record<string, Partial<Record<RubricDimension, string>>>;

export function AssessorWorkspace({
  assessorName,
  initialSubmissions,
}: {
  assessorName: string;
  initialSubmissions: AssessmentQueueItem[];
}) {
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState<WorkspaceStatus>({
    tone: "neutral",
    message: "Every outcome is calculated from the configured rubric and recorded as a human decision.",
  });

  const refreshQueue = async () => {
    setRefreshing(true);
    try {
      const response = await fetch("/api/assessment?scope=queue", { headers: { accept: "application/json" } });
      if (!response.ok) {
        setStatus({ tone: "danger", message: await readApiErrorMessage(response, "The review queue could not be refreshed. Retry when the service is reachable.") });
        return;
      }
      const parsed = assessmentQueueResponseSchema.safeParse(await response.json());
      if (!parsed?.success) {
        setStatus({ tone: "danger", message: "The review queue returned an invalid response. Reload the workspace before reviewing evidence." });
        return;
      }
      setSubmissions(parsed.data.submissions);
      setStatus({ tone: "success", message: `Queue refreshed: ${parsed.data.submissions.length} submission${parsed.data.submissions.length === 1 ? "" : "s"} awaiting review.` });
    } catch {
      setStatus({ tone: "danger", message: "The review queue could not be refreshed. Check the connection and retry; the current queue remains unchanged." });
    } finally {
      setRefreshing(false);
    }
  };

  const recordDecision = (submissionId: string, decision: "pass" | "not-yet") => {
    setSubmissions((current) => current.filter((submission) => submission.id !== submissionId));
    setStatus({
      tone: "success",
      message: decision === "pass"
        ? "Pass recorded. The learner’s stage-completion evidence is now authoritative."
        : "Not-yet decision recorded. The submission has left the active review queue.",
    });
  };

  return (
    <main className="assessor-shell">
      <header className="assessor-header">
        <div>
          <span className="eyebrow">Michi assessment</span>
          <h1>Human review queue</h1>
          <p>Signed in as {assessorName}. Review the learner evidence, score every configured rubric dimension, and let the server apply the published threshold.</p>
        </div>
        <div className="assessor-header__actions">
          <Link className="secondary-button" href="/">Learner app</Link>
          <button className="secondary-button" type="button" onClick={() => void refreshQueue()} disabled={refreshing}>
            <RefreshCw aria-hidden="true" />{refreshing ? "Refreshing…" : "Refresh queue"}
          </button>
        </div>
      </header>

      <section className="assessor-metrics" aria-label="Assessment queue summary">
        <article><ClipboardCheck aria-hidden="true" /><strong>{submissions.length}</strong><span>awaiting review</span></article>
        <article><ShieldCheck aria-hidden="true" /><strong>Human only</strong><span>final decision authority</span></article>
        <article><UserRoundCheck aria-hidden="true" /><strong>{productConfig.assessmentPolicy.assessorQueuePageSize}</strong><span>maximum visible queue</span></article>
      </section>

      <p className="assessor-status" data-tone={status.tone} role="status">{status.message}</p>

      <section className="assessor-queue" aria-label="Submissions awaiting human review">
        {submissions.length === 0 ? (
          <div className="assessor-empty"><CheckCircle2 aria-hidden="true" /><h2>The queue is clear</h2><p>No learner evidence is currently awaiting a human decision.</p></div>
        ) : submissions.map((submission) => (
          <AssessmentReviewCard key={submission.id} submission={submission} onDecision={recordDecision} />
        ))}
      </section>
    </main>
  );
}

function AssessmentReviewCard({
  submission,
  onDecision,
}: {
  submission: AssessmentQueueItem;
  onDecision: (submissionId: string, decision: "pass" | "not-yet") => void;
}) {
  const assessment = getAssessmentById(submission.assessmentId);
  const [scores, setScores] = useState<ScoreState>({});
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");

  if (!assessment) {
    return <article className="assessor-review-card"><h2>Unavailable assessment definition</h2><p>Submission {submission.id} references {submission.assessmentId}, which is not present in this deployed curriculum package.</p></article>;
  }

  const content = getAssessmentLocalization(assessment, "en");
  const isComplete = assessment.tasks.every((task) => assessment.rubricDimensions.every((dimension) => scores[task.id]?.[dimension] !== undefined));

  const setScore = (taskId: string, dimension: RubricDimension, value: string) => {
    setScores((current) => ({
      ...current,
      [taskId]: { ...current[taskId], [dimension]: value },
    }));
  };

  const submitDecision = async () => {
    if (!isComplete) {
      setFeedback("Score every task and rubric dimension before recording a decision.");
      return;
    }
    const taskScores = Object.fromEntries(assessment.tasks.map((task) => [
      task.id,
      Object.fromEntries(assessment.rubricDimensions.map((dimension) => [dimension, Number(scores[task.id]?.[dimension])])),
    ]));
    setBusy(true);
    setFeedback("Recording the human decision…");
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "content-type": "application/json", "x-correlation-id": crypto.randomUUID() },
        body: JSON.stringify({ action: "decide", submissionId: submission.id, taskScores }),
      });
      if (!response.ok) {
        setFeedback(await readApiErrorMessage(response, "The decision was not accepted. Refresh the queue and verify every score."));
        return;
      }
      const parsed = assessmentDecisionResponseSchema.safeParse(await response.json());
      if (!parsed?.success || parsed.data.decision.status === "awaiting-human-review") {
        setFeedback("The decision was not accepted. Refresh the queue and verify every score.");
        return;
      }
      onDecision(submission.id, parsed.data.decision.status);
    } catch {
      setFeedback("The decision could not be recorded. No local result was applied.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className="assessor-review-card">
      <header>
        <div><span className="eyebrow">{assessment.stageId.toUpperCase()} evidence</span><h2>{content.title}</h2><p>{content.description}</p></div>
        <dl>
          <div><dt>Learner reference</dt><dd>{submission.learnerId}</dd></div>
          <div><dt>Submitted</dt><dd>{formatDate(submission.submittedAt)}</dd></div>
          <div><dt>Pass threshold</dt><dd>{formatPercent(assessment.threshold)}</dd></div>
          <div><dt>Dimension floor</dt><dd>{formatPercent(assessment.minimumDimensionScore)}</dd></div>
        </dl>
      </header>

      <div className="assessor-task-list">
        {assessment.tasks.map((task, taskIndex) => {
          const taskContent = content.tasks[task.id];
          const evidence = submission.evidenceJson[task.id];
          return (
            <fieldset className="assessor-task" key={task.id} disabled={busy}>
              <legend>Task {taskIndex + 1}: {taskContent?.categoryLabel ?? task.category}</legend>
              <p>{taskContent?.scenario}</p>
              <div className="assessor-evidence">
                <section><h3>Transcript</h3>{evidence?.transcript ? <blockquote>{evidence.transcript}</blockquote> : <p>No transcript attached.</p>}</section>
                <section><h3>Audio</h3>{evidence?.audioAssetId ? <audio controls preload="none" src={`/api/media/audio?id=${encodeURIComponent(evidence.audioAssetId)}`}>Audio playback is unavailable in this browser.</audio> : <p>No audio attached.</p>}</section>
              </div>
              <div className="assessor-rubric">
                {assessment.rubricDimensions.map((dimension) => {
                  const inputId = `${submission.id}-${task.id}-${dimension}`;
                  return <label htmlFor={inputId} key={dimension}><span>{formatDimension(dimension)}</span><select id={inputId} value={scores[task.id]?.[dimension] ?? ""} onChange={(event) => setScore(task.id, dimension, event.target.value)}><option value="">Not scored</option>{productConfig.assessmentPolicy.rubricScoreOptions.map((score) => <option key={score} value={score}>{formatPercent(score)}</option>)}</select></label>;
                })}
              </div>
            </fieldset>
          );
        })}
      </div>
      <footer><p role="status">{feedback || "The server calculates pass or not-yet from the complete rubric; the reviewer cannot bypass configured floors."}</p><button className="primary-button" type="button" disabled={busy || !isComplete} onClick={() => void submitDecision()}>{busy ? "Recording…" : "Record rubric decision"}</button></footer>
    </article>
  );
}

function formatDimension(dimension: string): string {
  return dimension.split("-").map((part) => `${part[0]?.toUpperCase() ?? ""}${part.slice(1)}`).join(" ");
}

function formatPercent(value: number): string {
  return new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 0 }).format(value);
}

function formatDate(value: string | null): string {
  if (!value) return "Submission time unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Submission time unavailable" : new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(date);
}
