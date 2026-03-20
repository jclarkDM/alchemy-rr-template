import { AsyncLocalStorage } from "node:async_hooks";

export interface CloudflareContext {
  env: Env,
  ctx: ExecutionContext
}

export const CloudflareContext = new AsyncLocalStorage<CloudflareContext>();

export function getCloudflare() {
  const cf = CloudflareContext.getStore();
  if(!cf) throw new Error("Could not get Cloudflare context");

  return cf;
}