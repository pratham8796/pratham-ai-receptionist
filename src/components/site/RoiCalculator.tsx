import { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { calculateRoi, formatInr, ROI_LIMITS, CONVERSION_RATE, MINUTES_PER_CALL } from "@/lib/roi";
import { NeuralBackdrop } from "./HeroVisual";

function Range({ label, display, value, onChange, limits }: { label: string; display: string; value: number; onChange: (n: number) => void; limits: { min: number; max: number; step: number } }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="font-display text-2xl font-bold">{display}</span>
      </div>
      <Slider.Root value={[value]} onValueChange={(v) => onChange(v[0] ?? value)} {...limits} className="relative mt-4 flex h-6 w-full touch-none select-none items-center">
        <Slider.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-muted"><Slider.Range className="absolute h-full bg-glow" /></Slider.Track>
        <Slider.Thumb aria-label={label} className="block h-6 w-6 rounded-full border-2 border-accent bg-background shadow-[0_0_20px_-2px_var(--accent)] outline-hidden focus-visible:ring-3 focus-visible:ring-ring" />
      </Slider.Root>
    </div>
  );
}

export function RoiCalculator() {
  const [calls, setCalls] = useState(40);
  const [value, setValue] = useState(5000);
  const roi = calculateRoi(calls, value);
  return (
    <section id="roi" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <p className="text-center text-sm uppercase tracking-[0.2em] text-accent">ROI &amp; Savings Calculator</p>
      <h2 className="mt-4 text-center font-display text-4xl font-bold tracking-tight md:text-5xl">See what missed calls <span className="text-glow">cost you.</span></h2>
      <div className="glass relative mt-14 grid gap-10 overflow-hidden rounded-3xl p-8 md:grid-cols-2 md:p-12">
        <NeuralBackdrop className="-right-10 -top-6 w-96" />
        <div className="relative space-y-10">
          <Range label="Missed calls per day" display={String(calls)} value={calls} onChange={setCalls} limits={ROI_LIMITS.calls} />
          <Range label="Average customer value" display={formatInr(value)} value={value} onChange={setValue} limits={ROI_LIMITS.value} />
          <p className="text-xs text-muted-foreground">Estimate assumes {CONVERSION_RATE * 100}% of recovered calls become customers and {MINUTES_PER_CALL} minutes of staff time per call.</p>
        </div>
        <div className="relative grid gap-4" aria-live="polite">
          <div className="rounded-2xl border border-primary/40 bg-primary/10 p-6 shadow-[0_0_60px_-20px_var(--primary)]">
            <div className="text-sm text-muted-foreground">Extra revenue per month</div>
            <div data-testid="roi-revenue" className="text-glow mt-2 font-display text-4xl font-bold md:text-5xl">{formatInr(roi.monthlyRevenue)}</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border bg-background/40 p-6"><div className="text-sm text-muted-foreground">Hours saved / month</div><div data-testid="roi-hours" className="mt-2 font-display text-3xl font-bold">{roi.hoursSaved}</div></div>
            <div className="rounded-2xl border border-border bg-background/40 p-6"><div className="text-sm text-muted-foreground">Calls answered / month</div><div className="mt-2 font-display text-3xl font-bold">{roi.callsPerMonth.toLocaleString("en-IN")}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
