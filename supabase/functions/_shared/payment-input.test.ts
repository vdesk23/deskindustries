import { describe, expect, it } from "vitest";
import { checkoutMetadata, isAllowedPortalReturnUrl } from "./payment-input";

describe("checkout metadata", () => {
  it("has no caller-controlled metadata map or anonymous metadata", () => {
    expect(checkoutMetadata(null, null, null, null)).toEqual({});
    expect(checkoutMetadata(null, "site", "ticket", "basic")).toEqual({});
  });
  it("emits only explicitly verified fields", () => {
    expect(checkoutMetadata("verified-user", "owned-site", "owned-ticket", "basic")).toEqual({
      userId: "verified-user", folliaSiteId: "owned-site",
      folliaTicketId: "owned-ticket", folliaPlan: "basic",
    });
  });
  it("does not emit unsupported plans or a plan without a site", () => {
    expect(checkoutMetadata("user", "site", null, "admin")).toEqual({userId: "user", folliaSiteId: "site"});
    expect(checkoutMetadata("user", null, null, "basic")).toEqual({userId: "user"});
  });
});

describe("portal return destinations", () => {
  it.each([
    "https://www.deskindustries.com/account",
    "https://deskindustries.com/account",
    "https://deskinc.app/account",
    "https://www.deskinc.app/account",
    "https://deskindustries.lovable.app/account",
    "https://id-preview--665af6d8-e1ef-4a8b-9a76-5fea17beea52.lovable.app/account",
  ])("allows the exact project origin: %s", (url) => {
    expect(isAllowedPortalReturnUrl(url)).toBe(true);
  });
  it.each([
    "https://attacker.lovable.app/account", "http://www.deskindustries.com/account",
    "ftp://www.deskindustries.com/account", "javascript:alert(1)",
    "https://www.deskindustries.com.evil.example/account",
    "https://www.deskindustries.com@evil.example/account",
    "https://evil@www.deskindustries.com/account",
    "https://www.deskindustries.com:8443/account", "http://localhost:8080/account",
    "//www.deskindustries.com/account", null, {},
  ])("rejects unapproved destinations: %s", (url) => {
    expect(isAllowedPortalReturnUrl(url)).toBe(false);
  });
});