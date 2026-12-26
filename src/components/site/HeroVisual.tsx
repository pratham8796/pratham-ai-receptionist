/** Hero artwork: abstract technology photo with glowing interface cards floating over it. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-full bg-glow opacity-30 blur-[80px]" aria-hidden />
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 shadow-[0_0_80px_-20px_var(--primary)]">
        <img src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85" alt="Flowing blue and cyan abstract technology waves" width={1200} height={1200} fetchPriority="high" className="aspect-square w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" aria-hidden />
      </div>
      <div className="glass animate-float absolute -left-3 top-8 rounded-2xl px-4 py-3 text-left shadow-[0_0_40px_-12px_var(--accent)] sm:-left-8">
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="h-2 w-2 rounded-full bg-accent" /> Incoming call</div>
        <div className="mt-1 text-sm font-semibold">Nova answered in 0.8s</div>
      </div>
      <div className="glass animate-float absolute -right-3 top-1/2 rounded-2xl px-4 py-3 text-left shadow-[0_0_40px_-12px_var(--primary)] sm:-right-8" style={{ animationDelay: "-2s" }}>
        <div className="text-xs text-muted-foreground">Appointment booked</div>
        <div className="mt-1 text-sm font-semibold">Tomorrow · 4:30 PM</div>
      </div>
      <div className="glass absolute inset-x-6 bottom-6 rounded-2xl p-4 text-left">
        <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Lead captured → CRM</span><span className="text-accent">Live</span></div>
        <div className="mt-3 flex h-8 items-end gap-1" aria-hidden>
          {[40, 70, 55, 90, 65, 100, 75, 50, 85, 60, 95, 45].map((h, i) => <span key={i} className="flex-1 rounded-sm bg-glow" style={{ height: `${h}%` }} />)}
        </div>
      </div>
    </div>
  );
}

/** Decorative glowing node graph used behind sections. */
export function NeuralBackdrop({ className = "" }: { className?: string }) {
  const nodes: [number, number][] = [[40, 60], [160, 30], [280, 90], [100, 150], [230, 180], [350, 40], [370, 170], [20, 190]];
  const links: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [2, 5], [5, 6], [4, 6], [3, 7], [1, 3]];
  return (
    <svg viewBox="0 0 400 220" aria-hidden className={`pointer-events-none absolute text-primary opacity-40 ${className}`}>
      {links.map(([a, b]) => {
        const p = nodes[a], q = nodes[b];
        return p && q ? <line key={`${a}-${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="currentColor" strokeWidth="0.6" /> : null;
      })}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" className={i % 2 ? "fill-accent" : "fill-primary"} style={{ filter: "drop-shadow(0 0 6px currentColor)" }} />)}
    </svg>
  );
}
