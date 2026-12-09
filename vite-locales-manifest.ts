// Serves /locales.json in development and emits it into the production build.
import type { Plugin } from "vite";
import { localeManifest } from "./src/i18n/locales";

export function localesManifest(): Plugin {
  const body = () => JSON.stringify(localeManifest(), null, 2) + "\n";
  return {
    name: "demo-locales-manifest",
    configureServer(server) {
      server.middlewares.use("/locales.json", (_req, res) => {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.end(body());
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "locales.json", source: body() });
    },
  };
}
