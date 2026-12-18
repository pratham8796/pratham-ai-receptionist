import { contactPayload, type ContactInput } from "./contact";
import { paymentPayload, type PaymentInput } from "./payment";

const CONTACT_WEBHOOK_URL = "https://prathami2026.app.n8n.cloud/webhook/ab5d8136-2740-4750-a472-bb4f5be35a31";

async function postLead(payload: { name: string; phone: string; requirement: string }, what: string) {
  try {
    const response = await fetch(CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      console.error(`Contact webhook rejected submission [${response.status}]`);
      return { ok: false as const, error: `Your ${what} couldn't be sent. Please try again or contact us directly.` };
    }
    return { ok: true as const };
  } catch {
    return { ok: false as const, error: "We couldn't confirm delivery. Please contact us directly or try again shortly." };
  }
}

export const deliverContact = (input: ContactInput) => postLead(contactPayload(input), "request");
export const deliverPayment = (input: PaymentInput) => postLead(paymentPayload(input), "payment details");
