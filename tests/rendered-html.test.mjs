import assert from "node:assert/strict";
import { access, readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";

test("build emits the Michi Cloudflare application and offline worker", async () => {
  const [serverBundle, serviceWorker, clientManifest] = await Promise.all([
    readFile(new URL("../dist/server/index.js", import.meta.url), "utf8"),
    readFile(new URL("../dist/client/sw.js", import.meta.url), "utf8"),
    readFile(new URL("../dist/client/.vite/manifest.json", import.meta.url), "utf8"),
  ]);

  assert.match(serverBundle, /api\/learning-events|Michi/);
  assert.match(serviceWorker, /precache|Serwist|clientsClaim/i);
  assert.doesNotMatch(serviceWorker, /Codex is working|react-loading-skeleton/);
  assert.match(clientManifest, /michi-app|pwa-register/);
  await access(new URL("../dist/.openai/hosting.json", import.meta.url));
  await access(new URL("../dist/.openai/drizzle/0000_aromatic_abomination.sql", import.meta.url));
  await access(new URL("../dist/.openai/drizzle/0003_oval_hedge_knight.sql", import.meta.url));
});

test("keeps product metadata, navigation, and content outside presentation branches", async () => {
  const [layout, page, productConfig, appComponent, packageJson, hostingConfig, curriculumRoute, worker, wranglerConfig] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../config/product.ts", import.meta.url), "utf8"),
    readFile(new URL("../components/michi-app.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
    readFile(new URL("../app/api/curriculum/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /Michi — Japanese for real life/);
  assert.match(page, /initialLearnerState/);
  assert.match(productConfig, /productConfigSchema\.parse/);
  assert.match(appComponent, /productConfig\.navigation\.map/);
  assert.match(hostingConfig, /"d1": "DB"/);
  assert.match(hostingConfig, /"r2": "MEDIA"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(appComponent, /_sites-preview|codex-preview/);
  assert.match(curriculumRoute, /curriculum\.\$\{parsed\.data\.action\}\.requested/);
  assert.match(worker, /scheduled\(controller: ScheduledController/);
  assert.match(worker, /enforceAudioRetention/);
  assert.match(wranglerConfig, /"crons": \["0 3 \* \* \*"\]/);
});

test("keeps every emitted client JavaScript chunk below the production warning budget", async () => {
  const assetsDirectory = new URL("../dist/client/assets/", import.meta.url);
  const assetNames = await readdir(assetsDirectory);
  const javascriptAssets = assetNames.filter((name) => name.endsWith(".js"));
  const sizes = await Promise.all(javascriptAssets.map(async (name) => ({
    name,
    bytes: (await stat(new URL(name, assetsDirectory))).size,
  })));

  assert.equal(sizes.filter(({ name }) => name.startsWith("lesson-content-")).length, 7);
  for (const asset of sizes) {
    assert.ok(asset.bytes <= 500 * 1024, `${asset.name} is ${asset.bytes} bytes`);
  }
});

test("keeps the full lesson corpus outside the static learner-shell dependency graph", async () => {
  const manifest = JSON.parse(await readFile(new URL("../dist/client/.vite/manifest.json", import.meta.url), "utf8"));
  const visited = new Set();
  const visit = (key) => {
    if (visited.has(key)) return;
    visited.add(key);
    for (const dependency of manifest[key]?.imports ?? []) visit(dependency);
  };
  visit("components/michi-app.tsx");

  const staticFiles = [...visited].map((key) => manifest[key]?.file).filter(Boolean);
  assert.equal(staticFiles.some((file) => file.includes("lesson-content-")), false);
  const staticBytes = (await Promise.all(staticFiles.map(async (file) =>
    (await stat(new URL(`../dist/client/${file}`, import.meta.url))).size,
  ))).reduce((total, bytes) => total + bytes, 0);
  assert.ok(staticBytes <= 750 * 1024, `static learner shell is ${staticBytes} bytes`);
});
