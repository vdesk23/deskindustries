// Call only with identities and ownership already verified by the handler.
export function checkoutMetadata(
  userId: string | null,
  siteId: string | null,
  ticketId: string | null,
  plan: string | null,
): Record<string, string> {
  const metadata: Record<string, string> = {};
  if (userId) metadata.userId = userId;
  if (siteId && userId) {
    metadata.folliaSiteId = siteId;
    if (plan === "basic" || plan === "with_setup") metadata.folliaPlan = plan;
  }
  if (ticketId && userId) metadata.folliaTicketId = ticketId;
  return metadata;
}

const PORTAL_RETURN_ORIGINS = new Set([
  "https://deskindustries.com", "https://www.deskindustries.com",
  "https://deskinc.app", "https://www.deskinc.app",
  "https://deskindustries.lovable.app",
  "https://id-preview--665af6d8-e1ef-4a8b-9a76-5fea17beea52.lovable.app",
]);

export function isAllowedPortalReturnUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password &&
      PORTAL_RETURN_ORIGINS.has(url.origin);
  } catch {
    return false;
  }
}