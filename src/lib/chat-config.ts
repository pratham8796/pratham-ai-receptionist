// A service homepage is not a chat endpoint. Keep sending off until configured.
export const CHAT_WEBHOOK_URL = "https://prathami2026.app.n8n.cloud/webhook/ecc8e348-1df5-4132-8aad-af391c1d348e/chat";

export function isChatWebhookConfigured(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.pathname.startsWith("/webhook/") && url.pathname.length > "/webhook/".length;
  } catch {
    return false;
  }
}