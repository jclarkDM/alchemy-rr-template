import alchemy from "alchemy";
import { ReactRouter } from "alchemy/cloudflare";

const APP_NAME = "app-name";

const app = await alchemy(APP_NAME);

export const worker = await ReactRouter("app", {
  dev: {
    command: "bun react-router dev"
  }
});

await app.finalize();
