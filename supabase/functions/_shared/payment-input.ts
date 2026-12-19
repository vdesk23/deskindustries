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

// The account that owns a payment is the one verified at checkout and stored
// in the payment metadata. An email typed at checkout never selects an account.
export function paymentOwnerId(metadata: unknown): string | null {
  if (!metadata || typeof metadata !== "object") return null;
  const id = (metadata as Record<string, unknown>)["userId"];
  return typeof id === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ? id : null;
}

// A signed-in buyer always pays with their own account email.
export function checkoutEmail(verifiedEmail: string | null | undefined, requested: unknown): string | null {
  if (verifiedEmail) return verifiedEmail;
  return typeof requested === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requested) && requested.length <= 254
    ? requested : null;
}
