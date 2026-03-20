import { createRequestHandler, RouterContextProvider } from "react-router";
import { CloudflareContext } from "~/context/cloudflare";
import { RouterArgsStorage } from "~/context/router-args";

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const contextProvider = new RouterContextProvider(new Map);

    return RouterArgsStorage.run(
      contextProvider,
      () => CloudflareContext.run(
        { env, ctx },
        () => requestHandler(request, contextProvider)
      )
    );
  }
}