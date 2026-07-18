import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/db";
import { authorizationGrants } from "@/db/schema";

export type ProductRole = "curriculum-author" | "curriculum-publisher" | "assessor" | "operator";

export async function hasProductRole(identityKey: string, allowedRoles: ProductRole[]): Promise<boolean> {
  const db = getDb();
  for (const role of allowedRoles) {
    const grant = await db.select({ id: authorizationGrants.id }).from(authorizationGrants).where(
      and(
        eq(authorizationGrants.identityKey, identityKey.toLowerCase()),
        eq(authorizationGrants.role, role),
        isNull(authorizationGrants.revokedAt),
      ),
    ).limit(1);
    if (grant.length > 0) return true;
  }
  return false;
}

