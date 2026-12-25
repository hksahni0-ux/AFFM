import { auth } from "@clerk/nextjs/server";
import { OrganizationSwitcher } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { NICHE_PRIORITY_WEIGHT, type Niche } from "@affm/shared";
import { OrgChangeRefresher } from "./org-change-refresher";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

interface Tenant {
  id: string;
  name: string;
}

interface Overview {
  offerCount: number;
  linkCount: number;
  clickCount: number;
  commissionsByStatus: { status: string; total: number }[];
}

async function resolveTenant(clerkOrgId: string): Promise<Tenant | null> {
  try {
    const res = await fetch(`${API_URL}/tenants/resolve?clerkOrgId=${clerkOrgId}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getOverview(tenantId: string): Promise<Overview | null> {
  try {
    const res = await fetch(`${API_URL}/stats/overview?tenantId=${tenantId}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  const { userId, orgId } = await auth();
  if (!userId) redirect("/sign-in");

  if (!orgId) {
    return (
      <main className="mx-auto max-w-5xl p-8">
        <h1 className="text-2xl font-semibold">AFFM Dashboard</h1>
        <p className="mt-6 text-sm text-gray-500">
          No active organization selected. Pick or create one below to continue.
        </p>
        <div className="mt-4">
          <OrganizationSwitcher hidePersonal />
        </div>
        <OrgChangeRefresher />
      </main>
    );
  }

  const tenant = await resolveTenant(orgId);
  const niches = Object.entries(NICHE_PRIORITY_WEIGHT) as [Niche, number][];
  const overview = tenant ? await getOverview(tenant.id) : null;

  return (
    <main className="mx-auto max-w-5xl p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">AFFM Dashboard</h1>
          {tenant && <p className="mt-1 text-sm text-gray-500">{tenant.name}</p>}
        </div>
        <OrganizationSwitcher hidePersonal />
      </div>
      <OrgChangeRefresher />

      <section className="mt-6 grid grid-cols-3 gap-4">
        <Stat label="Offers tracked" value={overview?.offerCount ?? "—"} />
        <Stat label="Active links" value={overview?.linkCount ?? "—"} />
        <Stat label="Clicks" value={overview?.clickCount ?? "—"} />
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium">Niche priority weights</h2>
        <ul className="mt-3 divide-y divide-gray-200">
          {niches
            .sort((a, b) => b[1] - a[1])
            .map(([niche, weight]) => (
              <li key={niche} className="flex justify-between py-2">
                <span>{niche.replaceAll("_", " ")}</span>
                <span className="font-mono">{weight}%</span>
              </li>
            ))}
        </ul>
      </section>

      {!tenant && (
        <p className="mt-10 text-sm text-gray-500">
          No tenant is linked to organization {orgId} yet.
        </p>
      )}
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}
