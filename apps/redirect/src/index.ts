export interface Env {
  LINKS: KVNamespace;
  API_URL: string;
  API_INTERNAL_TOKEN: string;
}

interface LinkRecord {
  linkId: string;
  tenantId: string;
  destinationUrl: string;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const slug = new URL(request.url).pathname.replace(/^\//, "");
    if (!slug) {
      return new Response("Not found", { status: 404 });
    }

    const record = await env.LINKS.get<LinkRecord>(slug, "json");
    if (!record) {
      return new Response("Link not found", { status: 404 });
    }

    // Click logging is best-effort and must never block or fail the redirect.
    ctx.waitUntil(recordClick(record, request, env));

    return Response.redirect(record.destinationUrl, 302);
  },
};

async function recordClick(record: LinkRecord, request: Request, env: Env): Promise<void> {
  try {
    await fetch(`${env.API_URL}/clicks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.API_INTERNAL_TOKEN}`,
      },
      body: JSON.stringify({
        linkId: record.linkId,
        tenantId: record.tenantId,
        country: (request as { cf?: { country?: string } }).cf?.country ?? null,
        userAgent: request.headers.get("user-agent"),
      }),
    });
  } catch {
    // swallow — a failed click log should never surface to the visitor
  }
}
