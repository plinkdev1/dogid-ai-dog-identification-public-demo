/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Demo data layer. This file is aliased in (see vite.config) so every page in
 * the app keeps its real `useQuery(api.x.y, ...)` calls UNCHANGED — they just
 * resolve to bundled sample data here instead of a live service. No network,
 * no services: the UI runs standalone for the demo/showcase.
 */
import { type ReactNode, useSyncExternalStore } from "react";
import { resolveFixture } from "./fixtures";
import { isAuthed, subscribe } from "./authStore";

const nameOf = (ref: any): string =>
  typeof ref === "string" ? ref : (ref?.__name ?? String(ref ?? ""));

// ---------------------------------------------------------------- mutations
// A sentinel upload URL: the scan flow POSTs the photo to whatever
// `generateUploadUrl` returns, so we hand back a URL our patched fetch (below)
// recognises and answers with a fake storage id — no real upload happens.
const UPLOAD_SENTINEL = "https://demo.dogid.local/upload";

function mockMutation(name: string, _args?: any): Promise<any> {
  if (name.endsWith("generateUploadUrl")) return Promise.resolve(UPLOAD_SENTINEL);
  // Give the "Analyzing…" screen a beat so the scan feels real, then return
  // the id our `scans.get` fixture answers as a finished, demo-flagged result.
  if (name === "scans.create") {
    return new Promise((r) => setTimeout(() => r("scan_live"), 1600));
  }
  if (name.endsWith("prepare") || name.endsWith("prepareMigration")) {
    return Promise.resolve("demo-token");
  }
  // Everything else (likes, tasks, saves, accept…) succeeds as a no-op; the
  // canned queries don't change, which is fine for a showcase.
  return Promise.resolve(null);
}

function mockAction(name: string, _args?: any): Promise<any> {
  if (name.endsWith("verify")) return Promise.resolve({ ok: true, enabled: false });
  if (name.endsWith("createCheckout")) return Promise.resolve({ url: null });
  return Promise.resolve(null);
}

// ---------------------------------------------------------- fake client
export class DemoClient {
  constructor(_url?: string) {}
  query(ref: any, args?: any) {
    return Promise.resolve(resolveFixture(nameOf(ref), args));
  }
  mutation(ref: any, args?: any) {
    return Promise.resolve(mockMutation(nameOf(ref), args));
  }
  action(ref: any, args?: any) {
    return Promise.resolve(mockAction(nameOf(ref), args));
  }
  setAuth() {}
  clearAuth() {}
  watchQuery() {
    return { localQueryResult: () => undefined, onUpdate: () => () => {} };
  }
  close() {
    return Promise.resolve();
  }
}

const fakeClient = new DemoClient();

// ---------------------------------------------------------------- hooks
export function useQuery(ref: any, args?: any) {
  if (args === "skip") return undefined;
  return resolveFixture(nameOf(ref), args);
}

export function useMutation(ref: any) {
  const name = nameOf(ref);
  return (args?: any) => mockMutation(name, args);
}

export function useAction(ref: any) {
  const name = nameOf(ref);
  return (args?: any) => mockAction(name, args);
}

export function useDataClient() {
  return fakeClient;
}

export function useAuthState() {
  const authed = useSyncExternalStore(subscribe, isAuthed, () => false);
  return { isLoading: false, isAuthenticated: authed };
}

// ---------------------------------------------------------- provider + gates
export function DemoProvider({ children }: { children: ReactNode }) {
  return children as any;
}
export function Authenticated({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuthState();
  return (isAuthenticated ? children : null) as any;
}
export function Unauthenticated({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuthState();
  return (isAuthenticated ? null : children) as any;
}
export function AuthLoading({ children: _children }: { children: ReactNode }) {
  return null;
}

// ------------------------------------------------ patch fetch for scan upload
// The scan flow does `fetch(uploadUrl, { method: "POST", body: blob })`. We
// answer the sentinel URL locally with a fake `{ storageId }` so no real
// network call is made; all other fetches pass through untouched.
if (typeof window !== "undefined" && !(window as any).__dogidMockFetch) {
  (window as any).__dogidMockFetch = true;
  const realFetch = window.fetch.bind(window);
  window.fetch = ((input: any, init?: any) => {
    const url = typeof input === "string" ? input : (input?.url ?? "");
    if (typeof url === "string" && url.startsWith(UPLOAD_SENTINEL)) {
      return Promise.resolve(
        new Response(JSON.stringify({ storageId: "demo_storage" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );
    }
    return realFetch(input, init);
  }) as typeof window.fetch;
}
