// Tiny auth store shared by the two mock modules (the data + auth shims) so a
// mocked sign-in flips the whole app from the onboarding/auth screens into the
// signed-in shell — exactly like the real auth state, but with no service.
//
// Persisted to localStorage so a page refresh keeps you signed in (real auth
// stores its token the same way). Clear it to replay first-run.

const KEY = "dogid.demo.authed";

const read = (): boolean => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

let authed = read();
const listeners = new Set<() => void>();

export function isAuthed(): boolean {
  return authed;
}

export function setAuthed(value: boolean): void {
  if (authed === value) return;
  authed = value;
  try {
    localStorage.setItem(KEY, value ? "1" : "0");
  } catch {
    /* private mode / no storage — in-memory only */
  }
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
