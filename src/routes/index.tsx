import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { contactSchema } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import { useVapiCall } from "@/hooks/use-vapi-call";
import { HeroVisual } from "@/components/site/HeroVisual";
import { RoiCalculator } from "@/components/site/RoiCalculator";
import { IndustryTabs } from "@/components/site/IndustryTabs";
import { Pricing } from "@/components/site/Pricing";
import { FloatingContact } from "@/components/site/FloatingContact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pratham AI — Autonomous Voice AI & Business Automation Agency" },
      { name: "description", content: "Pratham AI builds autonomous voice AI agents, AI chatbots and business automation that answer every call, book appointments and capture leads 24/7 for businesses in India and worldwide." },
      { property: "og:title", content: "Pratham AI — Autonomous Voice AI & Business Automation Agency" },
      { property: "og:description", content: "Pratham AI builds autonomous voice AI agents, AI chatbots and business automation that answer every call, book appointments and capture leads 24/7 for businesses in India and worldwide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://pratham-ai-receptionist.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://pratham-ai-receptionist.lovable.app/" }],
  }),
  component: Index,
});

const PHONE = "+918796302334";
const PHONE_DISPLAY = "+91 8796302334";
const EMAIL = "prathamsinhg12345@gmail.com";
const CERTIFICATE_URL = "https://certificates.mooc.fi/validate/v8wxui0142d";
const ADDRESS = "Roza Jalalpur, Greater Noida, UP, India";
const WA = PHONE.replace(/\D/g, "");

const services = [
  { icon: "💬", title: "AI Website Chatbots", text: "Trained on your business, answering questions and qualifying visitors in real time — on brand, in any language." },
  { icon: "📞", title: "24/7 AI Voice Agents", text: "Human-sounding agents that answer calls, book appointments and never put a customer on hold. Ever." },
  { icon: "⚡", title: "Automated Lead Capture", text: "Every inquiry captured, enriched and routed to your CRM instantly, with follow-ups that run themselves." },
];

const testimonials = [
  { quote: "Our AI receptionist books 40% more appointments than our front desk did. It paid for itself in three weeks.", name: "Ananya Mehta", role: "Founder, Lumière Aesthetics" },
  { quote: "Pratham AI delivered the most polished automation we've seen. Leads now hit our CRM in seconds, not days.", name: "Daniel Brooks", role: "VP Growth, Northpeak Realty" },
  { quote: "We stopped missing after-hours calls entirely. Customers can't tell they're talking to an AI.", name: "Rohan Kapoor", role: "COO, UrbanFix Services" },
];


function Index() {
  const call = useVapiCall();
  const [formError, setFormError] = useState("");
  const sendContact = useServerFn(submitContact);
  const contactMutation = useMutation({ mutationFn: sendContact, retry: false });
  const live = call.status === "active";
  const callLabel = call.status === "connecting" ? "Connecting to Nova…" : call.status === "ending" ? "Ending call…" : live ? "Call Active - Click to End" : null;
  const callButtonClass = live ? "call-active-glow" : "";

  return (
    <div className="relative overflow-hidden bg-background font-sans text-foreground">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-glow opacity-25 blur-[140px]" />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">Pratham<span className="text-glow"> AI</span></a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#demo" className="hover:text-foreground">Demo</a>
          <a href="#roi" className="hover:text-foreground">Savings</a>
          <a href="#industries" className="hover:text-foreground">Industries</a>
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#pricing" className="hover:text-foreground">Pricing</a>
        </nav>
        <a href="#contact" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">Book a call</a>
      </header>

      <section id="top" className="relative z-10 mx-auto max-w-6xl px-6 pb-28 pt-16 md:pt-24">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="text-center lg:text-left">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> AI Automation Agency
        </span>
        <h1 className="mt-8 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl xl:text-7xl">
          Your business, <span className="text-glow">always on.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground lg:mx-0">
          We design AI voice agents and chatbots that answer every call, capture every lead and book every appointment — 24 hours a day.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
          <a href="#contact" className="rounded-full bg-glow px-8 py-4 font-semibold text-primary-foreground shadow-[0_0_40px_-5px_var(--primary)] transition hover:scale-105">Book a Free Strategy Call</a>
          <button type="button" onClick={() => { document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" }); void call.toggleCall(); }} disabled={call.isBusy} aria-pressed={live} className={`glass rounded-full px-8 py-4 font-semibold hover:bg-muted disabled:cursor-wait disabled:opacity-70 ${callButtonClass}`}>{callLabel ?? "Hear the live demo"}</button>
        </div>
        </div>
        <HeroVisual />
        </div>
        <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-6 border-t border-border pt-10">
          {[["24/7", "Always answering"], ["<1s", "Response time"], ["3.2×", "More booked leads"]].map(([n, l]) => (
            <div key={l}><div className="font-display text-3xl font-bold md:text-4xl">{n}</div><div className="mt-1 text-xs text-muted-foreground md:text-sm">{l}</div></div>
          ))}
        </div>
      </section>

      <section id="demo" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Live AI Receptionist Demo</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">Meet Nova, the receptionist who never sleeps.</h2>
            <p className="mt-6 text-muted-foreground">Talk to Nova live from your browser. Allow microphone access when asked, then speak naturally.</p>
            <button type="button" onClick={() => void call.toggleCall()} disabled={call.isBusy} aria-pressed={live} className={`mt-8 rounded-full bg-glow px-7 py-3.5 font-semibold text-primary-foreground transition hover:scale-105 disabled:cursor-wait disabled:opacity-70 ${callButtonClass}`}>
              {callLabel ?? "▶ Start demo call"}
            </button>
            {call.error && <p role="alert" className="mt-4 text-sm text-destructive">{call.error}</p>}
          </div>
          <div className="glass rounded-3xl p-6 shadow-[0_0_80px_-20px_var(--primary)]">
            <div className="flex items-center gap-4 border-b border-border pb-5">
              <div className="relative h-12 w-12 shrink-0">
                {live && <span className="animate-ring absolute inset-0 rounded-full bg-primary" />}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-glow font-display font-bold text-primary-foreground">N</div>
              </div>
              <div className="min-w-0 flex-1"><div className="font-semibold">Nova · AI Receptionist</div><div className="text-xs text-muted-foreground">{live ? (call.isAssistantSpeaking ? "Nova is speaking…" : "Listening…") : call.status === "connecting" ? "Requesting microphone…" : "Ready"}</div></div>
              <div className="flex h-8 items-center gap-1">
                {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`w-1 rounded-full bg-accent ${live && call.isAssistantSpeaking ? "animate-wave" : ""}`} style={{ height: "100%", animationDelay: `${i * 0.12}s`, transform: live && call.isAssistantSpeaking ? undefined : "scaleY(0.3)" }} />)}
              </div>
            </div>
            <div className="mt-5 min-h-[280px] space-y-3">
              {call.transcript.length === 0 && <p className="pt-24 text-center text-sm text-muted-foreground">{live ? "Say hello to Nova…" : "Press start to talk with Nova."}</p>}
              {call.transcript.map((m, i) => (
                <div key={i} className={`flex ${m.role === "assistant" ? "justify-start" : "justify-end"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.role === "assistant" ? "bg-primary/20 text-foreground" : "bg-muted text-muted-foreground"}`}>{m.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RoiCalculator />

      <IndustryTabs />

      <section id="services" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <p className="text-center text-sm uppercase tracking-[0.2em] text-accent">Services</p>
        <h2 className="mt-4 text-center font-display text-4xl font-bold tracking-tight md:text-5xl">Automation that pays for itself.</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="glass group rounded-3xl p-8 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_60px_-20px_var(--primary)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glow text-2xl">{s.icon}</div>
              <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="clients" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center font-display text-4xl font-bold tracking-tight md:text-5xl">Trusted by teams who <span className="text-glow">hate missed revenue.</span></h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="glass rounded-3xl p-8">
              <div className="text-gold">★★★★★</div>
              <blockquote className="mt-4 leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-sm"><div className="font-semibold">{t.name}</div><div className="text-muted-foreground">{t.role}</div></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Pricing />

      <section id="contact" className="relative z-10 mx-auto max-w-4xl px-6 py-24">
        <div className="glass relative overflow-hidden rounded-[2rem] p-8 md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-glow opacity-30 blur-[100px]" />
          <h2 className="relative font-display text-4xl font-bold tracking-tight md:text-5xl">Book a Free Strategy Call</h2>
          <p className="relative mt-4 text-muted-foreground">30 minutes. A custom automation roadmap for your business. No obligation.</p>
            <form className="relative mt-10 grid gap-4 md:grid-cols-2" onSubmit={async (e) => {
              e.preventDefault();
              if (contactMutation.isPending) return;
              const form = e.currentTarget;
              const f = new FormData(form);
              const parsed = contactSchema.safeParse({
                name: f.get("Full name"), email: f.get("Work email"),
                company: f.get("Company"), phone: f.get("Phone"), message: f.get("needs"),
              });
              setFormError("");
              if (!parsed.success) {
                setFormError(parsed.error.issues[0]?.message ?? "Please check your details.");
                return;
              }
              try {
                const result = await contactMutation.mutateAsync({ data: parsed.data });
                if (!result.ok) {
                  setFormError(result.error);
                  toast.error(result.error);
                  return;
                }
                form.reset();
                toast.success("Thank you! Pratham's team will call you shortly.", { duration: 6000 });
              } catch {
                const message = "Your request couldn't be sent. Please try again or contact us directly.";
                setFormError(message);
                toast.error(message);
              }
            }}>
              <fieldset disabled={contactMutation.isPending} className="contents">
              {[["Full name", "text"], ["Work email", "email"], ["Company", "text"], ["Phone", "tel"]].map(([l, t]) => (
                <label key={l} className="text-sm text-muted-foreground">{l}
                  <input name={l} required type={t} maxLength={l === "Full name" ? 100 : l === "Work email" ? 255 : l === "Company" ? 200 : 30} className="mt-2 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-foreground outline-hidden focus:border-primary" />
                </label>
              ))}
              <label className="text-sm text-muted-foreground md:col-span-2">What would you like to automate?
                <textarea name="needs" rows={3} maxLength={2000} className="mt-2 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-foreground outline-hidden focus:border-primary" />
              </label>
              {formError && <p role="alert" className="text-sm text-foreground md:col-span-2">{formError}</p>}
              <button disabled={contactMutation.isPending} className="rounded-full bg-glow px-8 py-4 font-semibold text-primary-foreground transition hover:scale-[1.02] disabled:cursor-wait disabled:opacity-60 md:col-span-2">{contactMutation.isPending ? "Sending request…" : "Book my free call"}</button>
              </fieldset>
            </form>
          <div className="relative mt-10 grid gap-3 border-t border-border pt-8 sm:grid-cols-3">
            <a href={`tel:${PHONE}`} className="glass rounded-2xl px-5 py-4 text-center font-semibold hover:bg-muted">📞 Call us</a>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="glass rounded-2xl px-5 py-4 text-center font-semibold hover:bg-muted">💬 WhatsApp</a>
            <a href={`mailto:${EMAIL}`} className="glass rounded-2xl px-5 py-4 text-center font-semibold hover:bg-muted">✉️ Email us</a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border px-6 pb-28 pt-14 text-sm text-muted-foreground md:pb-14">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <div className="font-display text-xl font-bold text-foreground">Pratham<span className="text-glow"> AI</span></div>
            <a href={CERTIFICATE_URL} target="_blank" rel="noreferrer" className="glass mt-5 inline-flex items-center gap-3 rounded-2xl px-4 py-3 text-foreground transition hover:border-primary/60 hover:shadow-[0_0_40px_-15px_var(--primary)]"><span className="text-gold">🎓</span> Certified AI Foundation — University of Helsinki (2 ECTS) <span aria-hidden className="text-accent">↗</span></a>
          </div>
          <address className="grid gap-3 not-italic">
            <a href={`mailto:${EMAIL}`} className="break-all hover:text-foreground">Email: {EMAIL}</a>
            <a href={`tel:${PHONE}`} className="hover:text-foreground">Phone: {PHONE_DISPLAY}</a>
            <span>Office: {ADDRESS}</span>
          </address>
        </div>
        <p className="mx-auto mt-10 max-w-6xl border-t border-border pt-6 text-center">© 2026 Pratham AI. All rights reserved.</p>
      </footer>
      <FloatingContact phone={PHONE} whatsapp={WA} />
    </div>
  );
}
