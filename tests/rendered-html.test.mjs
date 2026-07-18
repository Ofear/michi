import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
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
});

test("keeps product metadata, navigation, and content outside presentation branches", async () => {
  const [layout, page, productConfig, appComponent, packageJson, hostingConfig] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../config/product.ts", import.meta.url), "utf8"),
    readFile(new URL("../components/michi-app.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /Michi — Japanese for real life/);
  assert.match(page, /<MichiApp \/>/);
  assert.match(productConfig, /productConfigSchema\.parse/);
  assert.match(appComponent, /productConfig\.navigation\.map/);
  assert.match(hostingConfig, /"d1": "DB"/);
  assert.match(hostingConfig, /"r2": "MEDIA"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(appComponent, /_sites-preview|codex-preview/);
});
