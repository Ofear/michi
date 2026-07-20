import vinext from "vinext";
import { serwist } from "@serwist/vite";
import { defineConfig } from "vite";
import { sites } from "./build/sites-vite-plugin";

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= "false";
  process.env.WRANGLER_LOG_PATH ??= ".wrangler/logs";
  process.env.MINIFLARE_REGISTRY_PATH ??= ".wrangler/registry";

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: (moduleId: string) => {
                  const stage = moduleId.match(/[\\/]content[\\/]lessons[\\/](a0|a1|a2|b1|b2|c1|c2)(?:-|[\\/])/i)?.[1];
                  return stage ? `lesson-content-${stage.toLowerCase()}` : "lesson-content-shared";
                },
                test: /[\\/]content[\\/]lessons[\\/]/,
                maxSize: 180 * 1024,
                priority: 20,
              },
            ],
          },
        },
      },
    },
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      vinext(),
      sites(),
      serwist({
        swSrc: "app/sw.ts",
        swDest: "client/sw.js",
        globDirectory: "dist/client",
        globPatterns: ["**/*.{js,css,svg,png,woff2}"],
        globIgnores: ["**/.vite/**", "sw.js"],
        injectionPoint: "self.__SW_MANIFEST",
        rollupFormat: "iife",
        integration: { closeBundleOrder: "post" },
      }),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
      }),
    ],
  };
});
