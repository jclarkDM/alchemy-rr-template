import { createRequestHandler, RouterContextProvider } from "react-router";
import { CloudflareContext } from "~/context/cloudflare";
import { RouterArgsStorage } from "~/context/router-args";

declare module "react-router" {
  export interface AppLoadContext {
    cloudflare: {
      env: Env;
      ctx: ExecutionContext;
    };
  }
}

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const contextProvider = new RouterContextProvider(new Map);
    contextProvider.set(CloudflareContext, { ctx, env });

    return RouterArgsStorage.run(contextProvider, () => requestHandler(request, contextProvider));
  }
}