import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { campaigns, formatINR, ngos } from "@/lib/data";
import { CheckCircle2, CreditCard, Smartphone, Wallet, Sparkles, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useNotifications } from "@/lib/notifications";

export const Route = createFileRoute("/donate")({
  validateSearch: (s: Record<string, unknown>) => ({
    campaign: typeof s.campaign === "string" ? s.campaign : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Donate — DonateChain" },
      { name: "description", content: "Choose an impact project and donate securely. Track every rupee to the ground." },
    ],
  }),
  component: DonatePage,
});

const presets = [500, 1000, 2500, 5000, 10000];

function impactFor(amount: number) {
  if (amount >= 10000) return "Full water pump for a village of 50 families";
  if (amount >= 5000) return "Solar panel + battery for one classroom";
  if (amount >= 2500) return "One month of school meals for 12 children";
  if (amount >= 1000) return "50 saplings planted and monitored for 3 years";
  if (amount >= 500) return "Food for 3 families for a week";
  return "A meaningful contribution to the collective";
}

function DonatePage() {
  const { campaign: campaignId } = Route.useSearch();
  const [selectedCampaign, setSelectedCampaign] = useState<string>(campaignId ?? campaigns[0].id);
  const [selectedNGO, setSelectedNGO] = useState<string>("auto");
  const [amount, setAmount] = useState<number>(1000);
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState<"UPI" | "Credit Card" | "Crypto">("UPI");
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { add } = useNotifications();

  const campaign = useMemo(() => campaigns.find((c) => c.id === selectedCampaign) ?? campaigns[0], [selectedCampaign]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!amount || amount < 100) errs.amount = "Minimum donation is ₹100";
    if (amount > 10_00_000) errs.amount = "Please contact us for donations above ₹10,00,000";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fix the errors and try again.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setConfirmOpen(true);
      toast.success("Donation successful", { description: `${formatINR(amount)} to ${campaign.title}` });
      add({ type: "success", title: "Donation Successful", body: `${formatINR(amount)} to ${campaign.title}.` });
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Make a donation</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Fund the change you want to see</h1>
        <p className="mt-3 text-muted-foreground">100% of your contribution reaches the project. DonateChain absorbs the platform fee.</p>
      </header>

      <form onSubmit={submit} className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Section title="Donation amount" step="01">
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setAmount(p)}
                  className={"rounded-full border px-5 py-2.5 text-sm font-semibold transition " + (amount === p ? "border-primary bg-primary text-primary-foreground shadow-soft" : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted")}
                >{formatINR(p)}</button>
              ))}
            </div>
            <div className="mt-4">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Or enter custom amount</label>
              <div className="mt-1.5 flex items-center overflow-hidden rounded-2xl border border-border bg-background focus-within:border-primary">
                <span className="pl-4 text-lg font-semibold text-muted-foreground">₹</span>
                <input
                  type="number"
                  min={100}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-transparent px-2 py-3 text-lg font-bold text-foreground outline-none"
                />
              </div>
              {errors.amount && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.amount}</p>}
            </div>
          </Section>

          <Section title="Choose a campaign" step="02">
            <div className="grid gap-3 sm:grid-cols-2">
              {campaigns.map((c) => (
                <label key={c.id} className={"flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition " + (selectedCampaign === c.id ? "border-primary bg-primary/5" : "border-border bg-background hover:border-primary/30")}>
                  <input type="radio" name="campaign" value={c.id} checked={selectedCampaign === c.id} onChange={() => setSelectedCampaign(c.id)} className="mt-1 h-4 w-4 accent-primary" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{c.title}</p>
                    <p className="text-xs text-muted-foreground">{c.ngo}</p>
                  </div>
                </label>
              ))}
            </div>
          </Section>

          <Section title="NGO partner" step="03">
            <select value={selectedNGO} onChange={(e) => setSelectedNGO(e.target.value)} className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary">
              <option value="auto">Route automatically to {campaign.ngo} (recommended)</option>
              {ngos.map((n) => <option key={n.id} value={n.id}>{n.name} — {n.focus}</option>)}
            </select>
          </Section>

          <Section title="Add a message (optional)" step="04">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={200}
              rows={3}
              placeholder="A short note the field team will see on the receipt…"
              className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            />
            <p className="mt-1 text-right text-[11px] text-muted-foreground">{message.length}/200</p>
          </Section>

          <Section title="Payment method" step="05">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { id: "UPI", icon: Smartphone, label: "UPI", sub: "GPay, PhonePe, Paytm" },
                { id: "Credit Card", icon: CreditCard, label: "Credit / Debit Card", sub: "Visa, Mastercard, Rupay" },
                { id: "Crypto", icon: Wallet, label: "Crypto", sub: "USDC, ETH, MATIC" },
              ].map(({ id, icon: Icon, label, sub }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMethod(id as typeof method)}
                  className={"flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition " + (method === id ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-background hover:border-primary/30")}
                >
                  <Icon className={"h-5 w-5 " + (method === id ? "text-primary" : "text-muted-foreground")} />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground">{sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </Section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="border-b border-border p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Donation summary</p>
              <p className="mt-3 text-4xl font-extrabold text-foreground">{formatINR(amount || 0)}</p>
              <p className="mt-1 text-sm text-muted-foreground">to {campaign.title}</p>
            </div>
            <div className="grid gap-3 p-6 text-sm">
              <Row k="Campaign" v={campaign.title} />
              <Row k="NGO" v={campaign.ngo} />
              <Row k="Payment" v={method} />
              <Row k="Platform fee" v={<span className="text-primary">₹0 · absorbed by us</span>} />
              <Row k="80G tax deduction" v={<span className="text-primary">Eligible</span>} />
            </div>
            <div className="border-t border-dashed border-border bg-gradient-soft p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-secondary">Estimated impact</p>
              <div className="mt-2 flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <p className="text-sm font-semibold text-foreground">{impactFor(amount || 0)}</p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <button
                type="submit"
                disabled={loading}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-soft transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" /> Processing…</span>
                ) : (
                  <>Donate Securely</>
                )}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3 w-3" /> Encrypted end-to-end · Ledger-verified
              </p>
            </div>
          </div>
        </aside>
      </form>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <DialogTitle className="text-center text-xl">Thank you for your donation</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 rounded-2xl border border-border bg-background p-4 text-sm">
            <Row k="Amount" v={<span className="font-bold text-foreground">{formatINR(amount)}</span>} />
            <Row k="Campaign" v={campaign.title} />
            <Row k="Method" v={method} />
            <Row k="Reference" v={<span className="font-mono text-xs">DC-{Math.floor(10000 + Math.random() * 90000)}</span>} />
          </div>
          <p className="text-center text-xs text-muted-foreground">Your receipt and live tracking link are in your notifications.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={() => setConfirmOpen(false)} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted">Close</button>
            <a href="/track" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Track this donation</a>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Section({ title, step, children }: { title: string; step: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
      <div className="flex items-center gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">{step}</span>
        <h2 className="text-base font-bold text-foreground">{title}</h2>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{k}</span>
      <span className="max-w-[65%] truncate text-right text-foreground">{v}</span>
    </div>
  );
}