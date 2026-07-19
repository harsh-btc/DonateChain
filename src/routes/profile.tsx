import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { badges, ngos, formatINR, donations } from "@/lib/data";
import { useTheme } from "@/lib/theme";
import { Award, Bell, Download, Globe, LogOut, Lock, Moon, Sun, Monitor, HelpCircle, Trash2, ShieldCheck, Bookmark } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — DonateChain" },
      { name: "description", content: "Your giving profile, badges, saved NGOs and preferences." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const [tab, setTab] = useState<"overview" | "badges" | "saved" | "settings">("overview");
  const totalGiven = donations.filter((d) => d.status === "Completed").reduce((s, d) => s + d.amount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <ProfileCard totalGiven={totalGiven} />
        <div>
          <nav className="flex flex-wrap gap-2 border-b border-border">
            {[
              { id: "overview", label: "Overview" },
              { id: "badges", label: "Badges & Certificates" },
              { id: "saved", label: "Saved NGOs" },
              { id: "settings", label: "Settings" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id as typeof tab)}
                className={"relative px-4 py-3 text-sm font-semibold transition " + (tab === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground")}
              >
                {t.label}
                {tab === t.id && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" />}
              </button>
            ))}
          </nav>

          <div className="mt-8">
            {tab === "overview" && <Overview totalGiven={totalGiven} />}
            {tab === "badges" && <Badges />}
            {tab === "saved" && <Saved />}
            {tab === "settings" && <Settings />}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileCard({ totalGiven }: { totalGiven: number }) {
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        <div className="h-24 bg-gradient-hero" />
        <div className="-mt-12 px-6 pb-6">
          <div className="grid h-24 w-24 place-items-center rounded-full border-4 border-card bg-gradient-hero text-3xl font-black text-white shadow-soft">AS</div>
          <h2 className="mt-4 text-xl font-extrabold text-foreground">Ananya Sharma</h2>
          <p className="text-sm text-muted-foreground">Donor since March 2023 · Bengaluru</p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
            <ShieldCheck className="h-3 w-3" /> KYC verified · 80G enabled
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-background p-3 text-center">
            <Mini k="Given" v={formatINR(totalGiven).replace("₹", "₹")} />
            <Mini k="Projects" v="14" />
            <Mini k="Impact" v="1,204" sub="lives" />
          </div>
          <button onClick={() => toast.success("Certificate ready", { description: "Annual Giving Certificate 2026" })} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <Download className="h-4 w-4" /> Download 2026 certificate
          </button>
        </div>
      </div>
    </aside>
  );
}
function Mini({ k, v, sub }: { k: string; v: string; sub?: string }) {
  return <div><p className="text-sm font-extrabold text-foreground">{v}</p><p className="text-[10px] uppercase tracking-widest text-muted-foreground">{k}{sub ? ` (${sub})` : ""}</p></div>;
}

function Overview({ totalGiven }: { totalGiven: number }) {
  const cats = [
    { label: "Water & Sanitation", pct: 34, color: "bg-primary" },
    { label: "Education", pct: 26, color: "bg-secondary" },
    { label: "Healthcare", pct: 22, color: "bg-[oklch(0.72_0.14_230)]" },
    { label: "Environment", pct: 18, color: "bg-[oklch(0.62_0.19_20)]" },
  ];
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard k="Total given" v={formatINR(totalGiven)} sub="Lifetime" />
        <StatCard k="This year" v={formatINR(48000)} sub="+18% vs last year" />
        <StatCard k="Consistency" v="12 mo" sub="streak" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-foreground">Giving by category</h3>
          <span className="text-xs text-muted-foreground">Last 12 months</span>
        </div>
        <div className="mt-5 space-y-4">
          {cats.map((c) => (
            <div key={c.label}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-foreground">{c.label}</span>
                <span className="font-semibold text-muted-foreground">{c.pct}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className={"h-full rounded-full transition-all duration-700 " + c.color} style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <h3 className="text-base font-bold text-foreground">Recent activity</h3>
        <ul className="mt-4 divide-y divide-border">
          {donations.slice(0, 5).map((d) => (
            <li key={d.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{d.campaign}</p>
                <p className="text-xs text-muted-foreground">{d.date} · {d.ngo}</p>
              </div>
              <span className="text-sm font-bold text-foreground">{formatINR(d.amount)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StatCard({ k, v, sub }: { k: string; v: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{k}</p>
      <p className="mt-2 text-2xl font-extrabold text-foreground">{v}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Badges() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => (
          <div key={b.name} className={"rounded-2xl border p-5 shadow-card transition " + (b.unlocked ? "border-border bg-card" : "border-dashed border-border bg-muted/20 opacity-70")}>
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-soft text-3xl">{b.icon}</div>
            <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-foreground">{b.name} {b.unlocked && <Award className="h-3.5 w-3.5 text-secondary" />}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{b.desc}</p>
            <p className={"mt-3 text-[10px] font-bold uppercase tracking-widest " + (b.unlocked ? "text-primary" : "text-muted-foreground")}>{b.unlocked ? "Unlocked" : "Locked"}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <div className="border-b border-border p-5">
          <h3 className="text-base font-bold text-foreground">Donation certificate preview</h3>
          <p className="text-xs text-muted-foreground">A shareable PDF is generated at the end of every quarter.</p>
        </div>
        <div className="relative m-5 overflow-hidden rounded-2xl border border-border bg-gradient-soft p-8">
          <div className="absolute right-4 top-4 rounded-full bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">Certificate 2026</div>
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">DonateChain hereby certifies</p>
          <p className="mt-2 text-2xl font-extrabold text-foreground">Ananya Sharma</p>
          <p className="mt-2 text-sm text-muted-foreground">for contributing <span className="font-bold text-foreground">{formatINR(48000)}</span> across <span className="font-bold text-foreground">14 verified projects</span> in the year 2026, benefiting <span className="font-bold text-foreground">1,204 lives</span>.</p>
          <div className="mt-6 flex items-center justify-between text-xs">
            <span className="font-mono text-muted-foreground">Cert #DC-CERT-2026-00842</span>
            <button onClick={() => toast.success("Certificate downloaded")} className="rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground hover:bg-primary/90"><Download className="mr-1 inline h-3 w-3" /> Download PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Saved() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {ngos.map((n) => (
        <div key={n.id} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-soft text-lg font-black text-primary">{n.name[0]}</div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-sm font-bold text-foreground">{n.name}</p>
              {n.verified && <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" />}
            </div>
            <p className="text-xs text-muted-foreground">{n.focus} · {n.location}</p>
            <p className="mt-2 text-xs text-muted-foreground">Total raised · <span className="font-semibold text-foreground">{formatINR(n.raised)}</span> across {n.projects} projects</p>
          </div>
          <button onClick={() => toast.success("Removed from saved")} title="Unsave" className="text-muted-foreground hover:text-destructive"><Bookmark className="h-4 w-4 fill-current" /></button>
        </div>
      ))}
    </div>
  );
}

function Settings() {
  const { theme, setTheme } = useTheme();
  const [notif, setNotif] = useState({ donations: true, progress: true, newsletter: false });
  const [lang, setLang] = useState("English");

  return (
    <div className="grid gap-6">
      <Panel title="Appearance" desc="Choose how DonateChain looks on this device.">
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "light", label: "Light", icon: Sun },
            { id: "dark", label: "Dark", icon: Moon },
            { id: "system", label: "System", icon: Monitor },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setTheme(id as "light" | "dark" | "system"); toast.success(`Theme set to ${label}`); }}
              className={"flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-semibold transition " + (theme === id ? "border-primary bg-primary/5 text-primary" : "border-border bg-background text-foreground hover:bg-muted")}
            >
              <Icon className="h-5 w-5" /> {label}
            </button>
          ))}
        </div>
      </Panel>

      <Panel title="Notifications" desc="What we ping you about, and how.">
        {[
          { k: "donations", label: "Donation confirmations", desc: "Receipts and payment status." },
          { k: "progress", label: "NGO progress updates", desc: "New photos, milestones and reports." },
          { k: "newsletter", label: "Monthly newsletter", desc: "The best impact stories, once a month." },
        ].map((n) => (
          <Toggle
            key={n.k}
            label={n.label}
            desc={n.desc}
            checked={notif[n.k as keyof typeof notif]}
            onChange={(v) => { setNotif((s) => ({ ...s, [n.k]: v })); toast.success(`${n.label}: ${v ? "on" : "off"}`); }}
            icon={Bell}
          />
        ))}
      </Panel>

      <Panel title="Privacy" desc="Control what other donors can see.">
        <Toggle label="Show my name on public leaderboards" desc="Turn off for fully anonymous giving." checked={false} onChange={(v) => toast.success(`Public profile ${v ? "on" : "off"}`)} icon={Lock} />
        <Toggle label="Allow NGOs to send thank-you notes" desc="They'll only see your first name." checked={true} onChange={(v) => toast.success(`Thank-you notes ${v ? "on" : "off"}`)} icon={Lock} />
      </Panel>

      <Panel title="Language" desc="Preferred language for receipts and communication.">
        <select value={lang} onChange={(e) => { setLang(e.target.value); toast.success(`Language: ${e.target.value}`); }} className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium outline-none focus:border-primary">
          {["English", "हिन्दी", "தமிழ்", "বাংলা", "मराठी", "ગુજરાતી"].map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </Panel>

      <Panel title="Support" desc="We usually reply within a few hours.">
        <div className="grid gap-3 sm:grid-cols-2">
          <SupportBtn icon={HelpCircle} label="Help center" onClick={() => toast.success("Opening help center…")} />
          <SupportBtn icon={Globe} label="Contact us" onClick={() => toast.success("Contact form opened")} />
        </div>
      </Panel>

      <Panel title="Account" desc="Sensitive actions live here.">
        <div className="grid gap-3 sm:grid-cols-2">
          <button onClick={() => toast.info("Signed out (dummy)")} className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground hover:bg-muted">
            <LogOut className="h-4 w-4" /> Log out
          </button>
          <button onClick={() => toast.error("This would delete your account")} className="flex items-center justify-center gap-2 rounded-2xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm font-semibold text-destructive hover:bg-destructive/10">
            <Trash2 className="h-4 w-4" /> Delete account
          </button>
        </div>
      </Panel>
    </div>
  );
}

function Panel({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
      <header className="mb-4">
        <h3 className="text-base font-bold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </header>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
function Toggle({ label, desc, checked, onChange, icon: Icon }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void; icon: React.ElementType }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-background px-4 py-3">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <button role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={"relative h-6 w-11 shrink-0 rounded-full transition " + (checked ? "bg-primary" : "bg-muted")}>
        <span className={"absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all " + (checked ? "left-[calc(100%-1.375rem)]" : "left-0.5")} />
      </button>
    </div>
  );
}
function SupportBtn({ icon: Icon, label, onClick }: { icon: React.ElementType; label: string; onClick: () => void }) {
  return <button onClick={onClick} className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground hover:bg-muted"><Icon className="h-4 w-4" /> {label}</button>;
}