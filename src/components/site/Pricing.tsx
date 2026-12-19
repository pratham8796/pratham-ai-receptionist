import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { submitPayment } from "@/lib/contact.functions";
import { paymentSchema } from "@/lib/payment";
import { plans, UPI_LINK, UPI_MERCHANT, UPI_NUMBER, UPI_QR_URL, type Currency, type PlanName } from "@/lib/plans";

const inputClass = "mt-2 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-foreground outline-hidden focus:border-primary";

function PaymentForm({ plan, onDone }: { plan: PlanName; onDone: () => void }) {
  const [error, setError] = useState("");
  const send = useServerFn(submitPayment);
  const mutation = useMutation({ mutationFn: send, retry: false });
  return (
    <form className="grid gap-3 border-t border-border pt-5" onSubmit={async (e) => {
      e.preventDefault();
      if (mutation.isPending) return;
      const f = new FormData(e.currentTarget);
      const parsed = paymentSchema.safeParse({ name: f.get("name"), phone: f.get("phone"), utr: f.get("utr"), plan });
      setError("");
      if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please check your details."); return; }
      const failed = "Your payment details couldn't be sent. Please try again or contact us directly.";
      try {
        const result = await mutation.mutateAsync({ data: parsed.data });
        if (!result.ok) { setError(result.error); return; }
        toast.success("Thank you! We've received your UTR and will confirm your payment shortly.", { duration: 6000 });
        onDone();
      } catch { setError(failed); }
    }}>
      <h3 className="font-display text-lg font-semibold">Confirm Payment &amp; Submit UTR</h3>
      <fieldset disabled={mutation.isPending} className="contents">
        <label className="text-sm text-muted-foreground">Your name<input name="name" required maxLength={100} className={inputClass} /></label>
        <label className="text-sm text-muted-foreground">Phone<input name="phone" type="tel" required maxLength={30} className={inputClass} /></label>
        <label className="text-sm text-muted-foreground">UTR / Transaction ID<input name="utr" required maxLength={22} placeholder="12-digit number from your UPI app" className={inputClass} /></label>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <button className="rounded-full bg-glow px-6 py-3 font-semibold text-primary-foreground disabled:cursor-wait disabled:opacity-60">{mutation.isPending ? "Submitting…" : "Submit UTR"}</button>
      </fieldset>
    </form>
  );
}

export function Pricing() {
  const [plan, setPlan] = useState<PlanName | null>(null);
  const [currency, setCurrency] = useState<Currency>("usd");
  const selected = plans.find((p) => p.name === plan);
  const copyNumber = async () => {
    try { await navigator.clipboard.writeText(UPI_NUMBER); toast.success("Number copied"); }
    catch { toast.error(`Couldn't copy. The number is ${UPI_NUMBER}.`); }
  };
  return (
    <section id="pricing" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <p className="text-center text-sm uppercase tracking-[0.2em] text-accent">Pricing &amp; Instant Booking</p>
      <h2 className="mt-4 text-center font-display text-4xl font-bold tracking-tight md:text-5xl">Start Your <span className="text-glow">AI Setup</span></h2>
      <div role="group" aria-label="Currency" className="glass mx-auto mt-8 flex w-fit gap-1 rounded-full p-1">
        {([["usd", "USD ($)"], ["inr", "INR (₹)"]] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={currency === id} onClick={() => setCurrency(id)} className={`rounded-full px-5 py-2 text-sm font-semibold outline-hidden transition focus-visible:ring-3 focus-visible:ring-ring ${currency === id ? "bg-glow text-primary-foreground shadow-[0_0_30px_-8px_var(--primary)]" : "text-muted-foreground hover:text-foreground"}`}>{label}</button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.name} className={`glass relative flex flex-col rounded-3xl p-8 ${p.featured ? "border-primary/60 shadow-[0_0_80px_-25px_var(--primary)]" : ""}`}>
            {p.featured && <span className="absolute -top-3 left-8 rounded-full bg-glow px-3 py-1 text-xs font-semibold text-primary-foreground">Most popular</span>}
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <div data-testid={`price-${p.name}`} className="mt-4 font-display text-4xl font-bold">{p[currency]}{p[currency] !== "Custom" && <span className="text-base font-medium text-muted-foreground">/mo</span>}</div>
            <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {p.features.map((f) => <li key={f} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2"><span className="text-accent">✓</span><span>{f}</span></li>)}
            </ul>
            <button type="button" onClick={() => setPlan(p.name)} aria-label={`Pay via UPI / QR — ${p.name}`} className={`mt-8 rounded-full px-6 py-3.5 font-semibold transition hover:scale-[1.02] ${p.featured ? "bg-glow text-primary-foreground" : "border border-border hover:bg-muted"}`}>Pay via UPI / QR</button>
          </div>
        ))}
      </div>

      <Dialog open={plan !== null} onOpenChange={(open) => { if (!open) setPlan(null); }}>
        <DialogContent className="max-h-[92dvh] overflow-y-auto rounded-3xl border-primary/40 bg-background shadow-[0_0_80px_-20px_var(--primary)] sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Pay for {selected?.name} — {selected?.inr}</DialogTitle>
            <DialogDescription>Scan the QR code or pay to the number below with any UPI app, then submit your UTR. UPI payments are in Indian Rupees.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 text-sm">
            <div className="glass rounded-2xl p-4">
              <div className="text-xs text-muted-foreground">Official merchant name</div>
              <div className="font-semibold">{UPI_MERCHANT}</div>
              <div className="mt-3 text-xs text-muted-foreground">UPI / phone number</div>
              <div className="mt-1 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <span className="font-display text-xl font-bold tracking-wider">{UPI_NUMBER}</span>
                <button type="button" onClick={() => void copyNumber()} className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-muted">Copy Number</button>
              </div>
            </div>
            <div className="mx-auto rounded-2xl bg-foreground p-3">
              <img src={UPI_QR_URL} alt="UPI QR code for Pratham AI" width={220} height={220} className="h-[220px] w-[220px]" />
            </div>
            <a href={UPI_LINK} className="rounded-full border border-accent px-6 py-3 text-center font-semibold text-accent md:hidden">Open UPI App</a>
            {plan && <PaymentForm key={plan} plan={plan} onDone={() => setPlan(null)} />}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
