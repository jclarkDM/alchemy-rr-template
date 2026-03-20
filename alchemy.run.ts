import alchemy from "alchemy";
import { ReactRouter, WranglerJson } from "alchemy/cloudflare";
import { CloudflareStateStore } from "alchemy/state";

const APP_NAME = "app-name";

const app = await alchemy(APP_NAME, {
  stateStore: process.env.NODE_ENV === "production"
    ? scope => new CloudflareStateStore(scope)
    : undefined
});

export const worker = await ReactRouter("app", {
  bindings: {
  },
  dev: {
    command: "bun react-router dev"
  }
});

await WranglerJson({ worker });

await app.finalize();
