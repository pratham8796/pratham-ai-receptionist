import { afterEach, describe, expect, it, vi } from "vitest";
import { contactPayload, contactSchema } from "@/lib/contact";
import { deliverContact } from "@/lib/contact.server";

const input = { name: " Test Visitor ", phone: "+91 8796302334", email: "test@example.com", company: "Test Company", message: "Please discuss AI automation." };

afterEach(() => vi.unstubAllGlobals());

describe("strategy-call submissions", () => {
  it("combines email, company and message in requirement and sends only the requested keys", () => {
    expect(contactPayload(input)).toEqual({
      name: "Test Visitor", phone: "+91 8796302334",
      requirement: "Email: test@example.com\nCompany: Test Company\nMessage: Please discuss AI automation.",
    });
  });
  it("rejects missing names, invalid emails, invalid phones and oversized messages", () => {
    for (const change of [{ name: " " }, { email: "invalid" }, { phone: "" }, { phone: "call me please" }, { message: "a".repeat(2001) }]) {
      expect(contactSchema.safeParse({ ...input, ...change }).success).toBe(false);
    }
  });
  it("POSTs JSON to the supplied webhook and accepts an empty successful response", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await deliverContact(input)).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith("https://prathami2026.app.n8n.cloud/webhook/ab5d8136-2740-4750-a472-bb4f5be35a31", expect.objectContaining({
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(contactPayload(input)),
    }));
  });
  it("never reports success when n8n rejects the request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Not active", { status: 404 })));
    expect((await deliverContact(input)).ok).toBe(false);
  });
  it("never reports success when delivery cannot be confirmed", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));
    expect((await deliverContact(input)).ok).toBe(false);
  });
});