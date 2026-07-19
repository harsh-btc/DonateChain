import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { timelineTemplate, formatINR } from "@/lib/data";
import { Wallet, CircleCheck, Building2, Hammer, ReceiptText, Heart, ChevronDown, MapPin, Image as ImageIcon, FileText, ShieldCheck, Copy } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Donation — DonateChain" },
      { name: "description", content: "Follow every donation across six transparent stages from payment to on-ground impact." },
    ],
  }),
  component: TrackPage,
});

const iconMap: Record<string, React.ElementType> = {
  wallet: Wallet, check: CircleCheck, building: Building2, hammer: Hammer, receipt: ReceiptText, heart: Heart,
};

function TrackPage() {
  const [ref, setRef] = useState("DC-10231");
  const [open, setOpen] = useState<Record<string, boolean>>({ delivered: true, utilized: true });

  const toggle = (k: string) => setOpen((o) => ({ ...o, [k]: !o[k] }));
  const currentStep = 5; // funds utilized in progress

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Track a donation</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Follow your rupee</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Every donation moves through six independently verified stages. Nothing is hidden.</p>
      </header>

      <div className="mt-8 grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-card sm:grid-cols-[1fr_auto]">
        <div className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <input
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            placeholder="Donation reference (e.g. DC-10231)"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button onClick={() => { navigator.clipboard?.writeText(ref); toast.success("Reference copied"); }} className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-muted"><Copy className="h-3.5 w-3.5" /></button>
        </div>
        <button onClick={() => toast.success("Loaded donation timeline", { description: ref })} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Track</button>
      </div>

      {/* Header card */}
      <section className="mt-6 grid gap-4 rounded-3xl border border-border bg-gradient-soft p-6 shadow-card md:grid-cols-3">
        <HeaderStat k="Donation" v={formatINR(5000)} sub={ref} />
        <HeaderStat k="Campaign" v="Clean Water for Rural Rajasthan" sub="WaterAid India" />
        <HeaderStat k="Overall progress" v={`Step ${currentStep} of ${timelineTemplate.length}`} sub="Impact delivered · 612 people" />
      </section>

      {/* Progress bar */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-card">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          <span>Impact progress</span><span className="text-primary">{Math.round((currentStep / timelineTemplate.length) * 100)}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-gradient-hero transition-all duration-1000" style={{ width: `${(currentStep / timelineTemplate.length) * 100}%` }} />
        </div>
      </div>

      {/* Timeline */}
      <ol className="relative mt-10 space-y-4 border-l-2 border-dashed border-border pl-6 sm:pl-10">
        {timelineTemplate.map((s, idx) => {
          const Icon = iconMap[s.icon] ?? CircleCheck;
          const complete = idx < currentStep;
          const active = idx === currentStep;
          const isOpen = open[s.key] ?? complete;
          return (
            <li key={s.key} className="relative">
              <span className={"absolute -left-[35px] top-3 grid h-8 w-8 place-items-center rounded-full ring-4 ring-background sm:-left-[51px] " + (complete ? "bg-primary text-primary-foreground" : active ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground")}>
                <Icon className="h-4 w-4" />
              </span>
              <button
                onClick={() => toggle(s.key)}
                className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-left shadow-card transition hover:shadow-soft"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-foreground">{s.title}</h3>
                    {complete && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary">Verified</span>}
                    {active && <span className="rounded-full bg-secondary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-secondary">In progress</span>}
                  </div>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{s.date}</p>
                </div>
                <ChevronDown className={"h-4 w-4 shrink-0 text-muted-foreground transition-transform " + (isOpen ? "rotate-180" : "")} />
              </button>

              {isOpen && (
                <div className="mt-2 rounded-2xl border border-dashed border-border bg-background p-5 animate-count-up">
                  <p className="text-sm text-foreground">{s.detail}</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {s.meta.map((m) => (
                      <div key={m.label} className="flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2 text-xs">
                        <span className="text-muted-foreground">{m.label}</span>
                        <span className="font-mono font-semibold text-foreground">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  {s.key === "utilized" && <ExpenseBreakdown />}
                  {s.key === "delivered" && <ImpactDetail />}
                  {(s.key === "started" || s.key === "utilized" || s.key === "delivered") && <PhotoStrip />}
                  {(s.key === "confirmed" || s.key === "utilized") && <DocumentsStrip />}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <VerificationBadge />
    </div>
  );
}

function HeaderStat({ k, v, sub }: { k: string; v: string; sub: string }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{k}</p>
      <p className="mt-1 text-lg font-extrabold text-foreground">{v}</p>
      <p className="text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

function ExpenseBreakdown() {
  const items = [
    { label: "Solar water pumps (3 units)", amount: 285000, pct: 68 },
    { label: "Installation & labour", amount: 78000, pct: 19 },
    { label: "Transport & logistics", amount: 32000, pct: 8 },
    { label: "Community training", amount: 25000, pct: 5 },
  ];
  return (
    <div className="mt-5 rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Expense breakdown</p>
      <ul className="mt-3 space-y-3">
        {items.map((it) => (
          <li key={it.label}>
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground">{it.label}</span>
              <span className="font-semibold text-foreground">{formatINR(it.amount)}</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary/70" style={{ width: `${it.pct}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ImpactDetail() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-3">
      <ImpactMini value="612" label="Beneficiaries" />
      <ImpactMini value="3" label="Villages reached" />
      <ImpactMini value="24×7" label="Water availability" />
      <div className="rounded-2xl border border-border bg-card p-4 sm:col-span-3">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Verified GPS location</p>
        <div className="mt-2 flex items-center gap-2 text-sm font-medium text-foreground"><MapPin className="h-4 w-4 text-primary" /> 25.4922° N, 71.0392° E · Chohtan block, Barmer</div>
        <div className="mt-3 aspect-[16/6] w-full overflow-hidden rounded-xl bg-[linear-gradient(120deg,#dbeafe_0%,#fef3c7_100%)]">
          <div className="grid h-full place-items-center text-xs font-semibold text-muted-foreground">Map preview (dummy)</div>
        </div>
      </div>
    </div>
  );
}
function ImpactMini({ value, label }: { value: string; label: string }) {
  return <div className="rounded-2xl border border-border bg-card p-4 text-center"><p className="text-2xl font-extrabold text-foreground">{value}</p><p className="mt-0.5 text-xs text-muted-foreground">{label}</p></div>;
}
function PhotoStrip() {
  const photos = [
    "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=400&q=60",
  ];
  return (
    <div className="mt-4">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground"><ImageIcon className="h-3.5 w-3.5" /> Field photos</p>
      <div className="grid grid-cols-3 gap-2">
        {photos.map((p) => <div key={p} className="aspect-[4/3] overflow-hidden rounded-xl bg-muted"><img src={p} alt="Field" loading="lazy" className="h-full w-full object-cover" /></div>)}
      </div>
    </div>
  );
}
function DocumentsStrip() {
  const docs = ["Invoice — Solar Pumps #4821.pdf", "Site survey report.pdf", "Beneficiary list (redacted).csv"];
  return (
    <div className="mt-4">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground"><FileText className="h-3.5 w-3.5" /> Documents</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {docs.map((d) => (
          <li key={d}>
            <button onClick={() => toast.success("Downloaded", { description: d })} className="flex w-full items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-left text-xs font-medium text-foreground transition hover:bg-muted">
              <FileText className="h-3.5 w-3.5 text-primary" /> <span className="truncate">{d}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
function VerificationBadge() {
  return (
    <div className="mt-12 flex items-center justify-between gap-4 rounded-2xl border border-border bg-gradient-soft p-5 shadow-card">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><ShieldCheck className="h-5 w-5" /></div>
        <div>
          <p className="text-sm font-bold text-foreground">Blockchain-verified</p>
          <p className="text-xs text-muted-foreground">Immutable audit trail · Ledger height 4,821,340</p>
        </div>
      </div>
      <button onClick={() => toast.success("Verification proof copied")} className="rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold hover:bg-muted">Copy proof</button>
    </div>
  );
}