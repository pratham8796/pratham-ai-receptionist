export const PLAN_NAMES = ["Starter", "Growth", "Enterprise"] as const;
export type PlanName = (typeof PLAN_NAMES)[number];

export type Currency = "usd" | "inr";

/** Monthly prices; "Custom" has no per-month figure. */
export const plans: { name: PlanName; usd: string; inr: string; tagline: string; features: string[]; featured?: true }[] = [
  { name: "Starter", usd: "$149", inr: "₹4,999", tagline: "Get your first AI assistant live.", features: ["AI website chatbot", "Lead capture to WhatsApp & email", "Trained on your business FAQs"] },
  { name: "Growth", usd: "$399", inr: "₹14,999", tagline: "Never miss a call or a lead again.", features: ["Everything in Starter", "Nova 24/7 voice agent in Hinglish", "Appointment booking", "Automated email follow-ups"], featured: true },
  { name: "Enterprise", usd: "Custom", inr: "Custom", tagline: "Built around your operations.", features: ["Everything in Growth", "Multiple locations & numbers", "Custom CRM integrations", "Priority support"] },
];

export const UPI_MERCHANT = "Pratham AI (Pratham)";
export const UPI_NUMBER = "8796302334";
export const UPI_LINK = `upi://pay?pa=${UPI_NUMBER}@ybl&pn=Pratham%20AI&cu=INR`;
export const UPI_QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(UPI_LINK)}`;
