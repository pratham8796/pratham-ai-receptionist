import * as Tabs from "@radix-ui/react-tabs";

const industries = [
  { id: "real-estate", label: "Real Estate", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85", alt: "Modern villa with a pool", headline: "Every property enquiry answered before your competitor picks up.",
    caller: "2BHK ka price kya hai? Site visit ho sakti hai?", nova: "Ji bilkul! 2BHK ₹68 lakh se start hai. Saturday 11 baje site visit book kar doon?",
    points: ["Answers buyer calls in Hinglish, day or night", "Books site visits straight into your calendar", "Emails brochures and follow-ups automatically"] },
  { id: "clinics", label: "Clinics & Hospitals", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85", alt: "Hospital reception desk", headline: "A front desk that never keeps a patient on hold.",
    caller: "Doctor sahab kal available hain kya?", nova: "Haan ji, kal shaam 5 baje ka slot khaali hai. Appointment confirm kar doon?",
    points: ["Answers patient calls in Hinglish 24/7", "Books and reschedules appointments", "Emails confirmations and reminders automatically"] },
  { id: "gyms", label: "Gyms & Salons", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85", alt: "Gym floor with rows of dumbbells", headline: "Fill every slot without picking up the phone.",
    caller: "Membership ka kya charge hai? Trial milega?", nova: "Zaroor! Monthly plan ₹1,499 hai. Aapka free trial kal subah 7 baje book kar doon?",
    points: ["Answers membership and pricing calls in Hinglish", "Books trials, classes and salon appointments", "Emails renewal reminders and offers automatically"] },
  { id: "ecommerce", label: "E-Commerce", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85", alt: "Customer paying at a shop counter", headline: "Order questions solved in seconds, not tickets.",
    caller: "Mera order kab tak aayega?", nova: "Aapka order kal shaam tak deliver ho jayega. Tracking link aapko email kar diya hai!",
    points: ["Answers order and return calls in Hinglish", "Books callbacks and delivery slots", "Emails tracking updates and abandoned-cart nudges"] },
];

export function IndustryTabs() {
  return (
    <section id="industries" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <p className="text-center text-sm uppercase tracking-[0.2em] text-accent">Industry Use Cases</p>
      <h2 className="mt-4 text-center font-display text-4xl font-bold tracking-tight md:text-5xl">Nova speaks <span className="text-glow">your industry.</span></h2>
      <Tabs.Root defaultValue="real-estate" className="mt-12">
        <Tabs.List aria-label="Industries" className="glass mx-auto flex max-w-full flex-wrap justify-center gap-2 rounded-3xl p-2 sm:w-fit sm:rounded-full">
          {industries.map((it) => (
            <Tabs.Trigger key={it.id} value={it.id} className="rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground outline-hidden transition hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-[0_0_30px_-8px_var(--primary)]">{it.label}</Tabs.Trigger>
          ))}
        </Tabs.List>
        {industries.map((it) => (
          <Tabs.Content key={it.id} value={it.id} className="mt-10 grid items-center gap-10 outline-hidden md:grid-cols-2">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-primary/40 shadow-[0_0_80px_-25px_var(--primary)]">
                <img src={it.image} alt={it.alt} width={1200} height={800} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                <div className="absolute inset-0 rounded-3xl bg-linear-to-t from-background/90 via-background/10 to-transparent" aria-hidden />
              </div>
              <div className="absolute inset-x-4 bottom-4 space-y-2 text-sm">
                <div className="flex justify-end"><div className="glass max-w-[85%] rounded-2xl px-4 py-2.5 text-muted-foreground">{it.caller}</div></div>
                <div className="flex justify-start"><div className="max-w-[85%] rounded-2xl border border-primary/40 bg-background/80 px-4 py-2.5 backdrop-blur-md"><span className="text-accent">Nova · </span>{it.nova}</div></div>
              </div>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold md:text-3xl">{it.headline}</h3>
              <ul className="mt-6 space-y-4">
                {it.points.map((p) => (
                  <li key={p} className="glass grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl px-5 py-4 text-sm"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-glow text-xs font-bold text-primary-foreground">✓</span><span>{p}</span></li>
                ))}
              </ul>
            </div>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  );
}
