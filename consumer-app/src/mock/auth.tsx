/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Demo auth. Aliased in (see vite.config). The provider just renders its
 * children (no client, no token storage); `useAuthActions().signIn` flips the
 * shared auth store so the onboarding/sign-up flow transitions into the
 * signed-in shell exactly like the real thing — no network, no credentials.
 */
import { type ReactNode } from "react";
import { setAuthed } from "./authStore";

export function DemoAuthProvider({ children }: { children: ReactNode; client?: unknown }) {
  return children as any;
}

export function useAuthActions() {
  return {
    // Real signature is signIn(provider, params?) → { signingIn, … }. In the
    // demo any sign-in / sign-up / social tap succeeds immediately.
    signIn: async (_provider?: string, _params?: any) => {
      setAuthed(true);
      return { signingIn: true };
    },
    signOut: async () => {
      setAuthed(false);
    },
  };
}
