"use client";

import { useEffect, useRef } from "react";
import { useOrganization } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

// The dashboard page is a Server Component that reads the active org via
// auth(). Clerk's OrganizationSwitcher only updates client-side session
// state on selection — it doesn't by itself force Next.js to re-fetch the
// server component, especially when staying on the same URL. This watches
// the active org client-side and triggers that refetch when it changes.
export function OrgChangeRefresher() {
  const { organization } = useOrganization();
  const router = useRouter();
  const previousOrgId = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    if (previousOrgId.current !== undefined && previousOrgId.current !== organization?.id) {
      router.refresh();
    }
    previousOrgId.current = organization?.id ?? null;
  }, [organization?.id, router]);

  return null;
}
