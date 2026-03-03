import { AsyncLocalStorage } from "node:async_hooks";
import type { RouterContextProvider } from "react-router";

export type RouterArgs = Readonly<RouterContextProvider>

export const RouterArgsStorage = new AsyncLocalStorage<RouterArgs>();

export function getRouterArgs() {
  const args = RouterArgsStorage.getStore();
  if(!args) throw new Error("Router Args not found from store.");

  return args;
}