import { createContext } from "react-router"
import { getRouterArgs } from "./router-args";

export interface CloudflareContext {
  env: Env,
  ctx: ExecutionContext
}

export const CloudflareContext = createContext<CloudflareContext>();

export function getCloudflare() {
  const args = getRouterArgs();

  return args.get(CloudflareContext);
}