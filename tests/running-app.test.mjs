import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

const workspace = new URL("../", import.meta.url);
const port = 31_000 + (process.pid % 700);
const origin = `http://localhost:${port}`;

test("running Cloudflare app serves learner, auth, security, and voice fallback boundaries", { timeout: 90_000 }, async (context) => {
  const vinextCli = fileURLToPath(new URL("../node_modules/vinext/dist/cli.js", import.meta.url));
  const child = spawn(process.execPath, [vinextCli, "dev", "--port", `${port}`], {
    cwd: workspace,
    detached: process.platform !== "win32",
    env: { ...process.env, WRANGLER_LOG_PATH: ".wrangler/e2e.log" },
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  let output = "";
  child.stdout.on("data", (chunk) => { output += chunk.toString(); });
  child.stderr.on("data", (chunk) => { output += chunk.toString(); });
  context.after(() => stopProcessTree(child));

  await waitForServer(child, () => output);

  const page = await fetch(origin, { redirect: "manual" });
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-type") ?? "", /^text\/html/);
  assert.match(page.headers.get("content-security-policy") ?? "", /default-src 'self'/);
  assert.match(page.headers.get("x-correlation-id") ?? "", /^[0-9a-f-]{36}$/);
  assert.match(await page.text(), /Michi|Japanese for real life/);

  const learner = await fetch(`${origin}/api/learner`, {
    headers: { "accept-language": "ja-JP" },
    redirect: "manual",
  });
  assert.equal(learner.status, 401);
  const learnerError = await learner.json();
  assert.equal(learnerError.code, "AUTHENTICATION_REQUIRED");

  const learningEvent = await fetch(`${origin}/api/learning-events`, {
    method: "POST",
    headers: { "content-type": "application/json", "accept-language": "he-IL" },
    body: "{}",
    redirect: "manual",
  });
  assert.equal(learningEvent.status, 401);
  const localizedError = await learningEvent.json();
  assert.equal(localizedError.code, "AUTHENTICATION_REQUIRED");
  assert.match(localizedError.error, /יש להתחבר/);

  const voice = await fetch(`${origin}/api/voice/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ scenarioId: "a0-first-meeting", consentVersion: "test" }),
  });
  assert.equal(voice.status, 200);
  assert.equal((await voice.json()).mode, "deterministic-fallback");

  const studio = await fetch(`${origin}/studio`, { redirect: "manual" });
  assert.ok([302, 303, 307, 308].includes(studio.status));
  assert.match(studio.headers.get("location") ?? "", /signin-with-chatgpt/);

  const assessments = await fetch(`${origin}/assessments`, { redirect: "manual" });
  assert.ok([302, 303, 307, 308].includes(assessments.status));
  assert.match(assessments.headers.get("location") ?? "", /signin-with-chatgpt/);
});

async function waitForServer(child, getOutput) {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`Dev server exited early.\n${getOutput()}`);
    try {
      const response = await fetch(origin);
      if (response.status < 500) return;
    } catch {
      // The process is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Dev server did not become ready.\n${getOutput()}`);
}

function stopProcessTree(child) {
  if (!child.pid || child.exitCode !== null) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/PID", `${child.pid}`, "/T", "/F"], { stdio: "ignore", windowsHide: true });
  } else {
    try { process.kill(-child.pid, "SIGTERM"); } catch { child.kill("SIGTERM"); }
  }
}
