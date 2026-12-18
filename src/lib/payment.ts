import { z } from "zod";
import { PLAN_NAMES, plans } from "./plans";

export const paymentSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  phone: z.string().trim().min(7, "Please enter your phone number.").max(30).regex(/^\+?[\d\s().-]+$/, "Please enter a valid phone number."),
  plan: z.enum(PLAN_NAMES),
  utr: z.string().trim().regex(/^[A-Za-z0-9]{12,22}$/, "Please enter the 12-digit UTR / transaction ID from your UPI app."),
});

export type PaymentInput = z.infer<typeof paymentSchema>;

/** Same keys as the strategy-call lead so the existing n8n workflow accepts it. */
export function paymentPayload(input: PaymentInput) {
  const data = paymentSchema.parse(input);
  const price = plans.find((p) => p.name === data.plan)?.price ?? "";
  return {
    name: data.name,
    phone: data.phone,
    requirement: `Payment confirmation\nPlan: ${data.plan} (${price})\nUTR: ${data.utr}`,
  };
}
