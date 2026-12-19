import { afterEach, describe, expect, it, vi } from "vitest";
import { calculateRoi, formatInr } from "@/lib/roi";
import { paymentPayload, paymentSchema } from "@/lib/payment";
import { deliverPayment } from "@/lib/contact.server";
import { plans, UPI_LINK, UPI_QR_URL } from "@/lib/plans";

afterEach(() => vi.unstubAllGlobals());

describe("savings calculator", () => {
  it("turns daily missed calls and customer value into monthly revenue and hours saved", () => {
    expect(calculateRoi(10, 500)).toEqual({ callsPerMonth: 300, monthlyRevenue: 30000, hoursSaved: 15 });
    expect(calculateRoi(200, 50000)).toEqual({ callsPerMonth: 6000, monthlyRevenue: 60000000, hoursSaved: 300 });
  });
  it("keeps inputs inside 10–200 calls and ₹500–₹50,000", () => {
    expect(calculateRoi(5, 100)).toEqual(calculateRoi(10, 500));
    expect(calculateRoi(999, 999999)).toEqual(calculateRoi(200, 50000));
  });
  it("formats rupees the Indian way", () => expect(formatInr(6000000)).toBe("₹60,00,000"));
});

describe("pricing and UPI payment", () => {
  it("lists the three plans at the stated prices", () => {
    expect(plans.map((p) => [p.name, p.usd, p.inr])).toEqual([["Starter", "$149", "₹4,999"], ["Growth", "$399", "₹14,999"], ["Enterprise", "Custom", "Custom"]]);
  });
  it("uses the owner's UPI link in the app button and the QR code", () => {
    expect(UPI_LINK).toBe("upi://pay?pa=8796302334@ybl&pn=Pratham%20AI&cu=INR");
    expect(new URL(UPI_QR_URL).searchParams.get("data")).toBe(UPI_LINK);
  });
  const input = { name: "Test Visitor", phone: "+91 8796302334", plan: "Growth" as const, utr: "412345678901" };
  it("sends the UTR to the lead webhook with the usual three fields", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await deliverPayment(input)).toEqual({ ok: true });
    expect(paymentPayload(input)).toEqual({ name: "Test Visitor", phone: "+91 8796302334", requirement: "Payment confirmation\nPlan: Growth (₹14,999)\nUTR: 412345678901" });
    expect(fetchMock).toHaveBeenCalledWith("https://prathami2026.app.n8n.cloud/webhook/ab5d8136-2740-4750-a472-bb4f5be35a31", expect.objectContaining({ body: JSON.stringify(paymentPayload(input)) }));
  });
  it("rejects a missing or malformed UTR and never reports success on a webhook failure", async () => {
    for (const utr of ["", "12345", "abc def 123456"]) expect(paymentSchema.safeParse({ ...input, utr }).success).toBe(false);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("no", { status: 500 })));
    expect((await deliverPayment(input)).ok).toBe(false);
  });
});
