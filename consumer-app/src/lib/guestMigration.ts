import type { DemoClient } from "@/mock/dataClient";
import { api } from "@/generated/api";

/**
 * Guest → account migration, client side.
 * Profile (guest) stores a one-time token before signing out; once the
 * user is signed in with a REAL account, `claimPendingMigration` moves
 * everything over and clears the token. Safe to call on every auth
 * transition — it's a no-op without a pending token.
 */
export const MIGRATION_TOKEN_KEY = "dogid.migrationToken";

export async function claimPendingMigration(client: DemoClient) {
  const token = localStorage.getItem(MIGRATION_TOKEN_KEY);
  if (!token) return;
  try {
    await client.mutation(api.migration.claim, { token });
  } catch {
    /* expired/invalid token — nothing to recover */
  } finally {
    localStorage.removeItem(MIGRATION_TOKEN_KEY);
  }
}
