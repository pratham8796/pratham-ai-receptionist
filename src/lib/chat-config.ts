// A service homepage is not a chat endpoint. Keep sending off until configured.
export const CHAT_WEBHOOK_URL = "https://n8n.cloud";

export function isChatWebhookConfigured(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.pathname.startsWith("/webhook/") && url.pathname.length > "/webhook/".length;
  } catch {
    return false;
  }
}