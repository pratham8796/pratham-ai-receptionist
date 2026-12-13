import { describe, expect, it } from "vitest";
import { isChatWebhookConfigured } from "@/lib/chat-config";

describe("chat webhook configuration", () => {
  it("does not send visitors' messages to the supplied service homepage", () => {
    expect(isChatWebhookConfigured("https://n8n.cloud")).toBe(false);
  });
  it("accepts a full secure production webhook", () => {
    expect(isChatWebhookConfigured("https://agency.app.n8n.cloud/webhook/abc/chat")).toBe(true);
  });
  it("rejects incomplete, insecure and editor-test addresses", () => {
    for (const url of ["invalid", "http://agency.app.n8n.cloud/webhook/abc/chat", "https://agency.app.n8n.cloud/webhook/", "https://agency.app.n8n.cloud/webhook-test/abc/chat"]) {
      expect(isChatWebhookConfigured(url)).toBe(false);
    }
  });
});