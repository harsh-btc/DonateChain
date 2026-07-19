import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { donations, formatINR, campaigns, ngos } from "@/lib/data";
import type { Donation, Status } from "@/lib/data";
import { ArrowUpDown, Download, Eye, Search, SlidersHorizontal, ChevronLeft, ChevronRight, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Donation History — DonateChain" },
      { name: "description", content: "Search, filter and download every donation and 80G receipt." },
    ],
  }),
  component: HistoryPage,
});

const PAGE_SIZE = 8;
type SortKey = "date" | "amount" | "campaign";

function HistoryPage() {
  const [q, setQ] = useState("");
  const [ngo, setNgo] = useState("all");
  const [campaign, setCampaign] = useState("all");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [dateRange, setDateRange] = useState<"all" | "30" | "90" | "365">("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "date", dir: "desc" });
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<Donation | null>(null);

  const filtered = useMemo(() => {
    const now = new Date("2026-07-19");
    return donations
      .filter((d) => {
        if (q && !(`${d.id} ${d.campaign} ${d.ngo}`.toLowerCase().includes(q.toLowerCase()))) return false;
        if (ngo !== "all" && d.ngo !== ngo) return false;
        if (campaign !== "all" && d.campaign !== campaign) return false;
        if (status !== "all" && d.status !== status) return false;
        if (dateRange !== "all") {
          const days = (now.getTime() - new Date(d.date).getTime()) / 86400000;
          if (days > Number(dateRange)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const dir = sort.dir === "asc" ? 1 : -1;
        if (sort.key === "amount") return (a.amount - b.amount) * dir;
        if (sort.key === "campaign") return a.campaign.localeCompare(b.campaign) * dir;
        return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir;
      });
  }, [q, ngo, campaign, status, dateRange, sort]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const rows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const totalAmount = filtered.reduce((s, d) => s + d.amount, 0);

  const toggleSort = (key: SortKey) => {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" }));
  };

  const clearFilters = () => {
    setQ(""); setNgo("all"); setCampaign("all"); setStatus("all"); setDateRange("all"); setPage(1);
  };

  const active = q || ngo !== "all" || campaign !== "all" || status !== "all" || dateRange !== "all";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Your giving</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Donation History</h1>
          <p className="mt-2 text-muted-foreground">Every donation, receipt and status — in one place.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <MiniStat label="Donations" value={String(total)} />
          <MiniStat label="Total given" value={formatINR(totalAmount)} />
          <MiniStat label="Receipts" value={String(filtered.filter((d) => d.status === "Completed").length)} />
        </div>
      </header>

      <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search by campaign, NGO or reference…"
              className="w-full rounded-full border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Select value={dateRange} onChange={(v) => { setDateRange(v as typeof dateRange); setPage(1); }} options={[
              { v: "all", l: "All time" }, { v: "30", l: "Last 30 days" }, { v: "90", l: "Last 90 days" }, { v: "365", l: "Last year" },
            ]} />
            <Select value={campaign} onChange={(v) => { setCampaign(v); setPage(1); }} options={[
              { v: "all", l: "All campaigns" }, ...campaigns.map((c) => ({ v: c.title, l: c.title })),
            ]} />
            <Select value={ngo} onChange={(v) => { setNgo(v); setPage(1); }} options={[
              { v: "all", l: "All NGOs" }, ...ngos.map((n) => ({ v: n.name, l: n.name })),
            ]} />
            <Select value={status} onChange={(v) => { setStatus(v as typeof status); setPage(1); }} options={[
              { v: "all", l: "Any status" }, { v: "Completed", l: "Completed" }, { v: "In Progress", l: "In Progress" }, { v: "Pending", l: "Pending" }, { v: "Failed", l: "Failed" },
            ]} />
          </div>
          {active && (
            <button onClick={clearFilters} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted">
              <X className="h-3 w-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Desktop table */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-border bg-card shadow-card lg:block">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3"><SortBtn label="Date" active={sort.key === "date"} dir={sort.dir} onClick={() => toggleSort("date")} /></th>
              <th className="px-5 py-3"><SortBtn label="Campaign" active={sort.key === "campaign"} dir={sort.dir} onClick={() => toggleSort("campaign")} /></th>
              <th className="px-5 py-3">NGO</th>
              <th className="px-5 py-3 text-right"><SortBtn label="Amount" active={sort.key === "amount"} dir={sort.dir} onClick={() => toggleSort("amount")} /></th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.length === 0 ? (
              <tr><td colSpan={6}><EmptyState onReset={clearFilters} /></td></tr>
            ) : rows.map((d) => (
              <tr key={d.id} className="transition hover:bg-muted/30">
                <td className="px-5 py-4 text-foreground">{d.date}<div className="text-[11px] text-muted-foreground">{d.id}</div></td>
                <td className="px-5 py-4 font-medium text-foreground">{d.campaign}</td>
                <td className="px-5 py-4 text-muted-foreground">{d.ngo}</td>
                <td className="px-5 py-4 text-right font-bold text-foreground">{formatINR(d.amount)}</td>
                <td className="px-5 py-4"><StatusPill status={d.status} /></td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-1">
                    <IconAction onClick={() => setDetail(d)} icon={Eye} label="View" />
                    <IconAction onClick={() => toast.success("Receipt downloaded", { description: d.id })} icon={Download} label="Receipt" disabled={d.status !== "Completed"} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mt-6 grid gap-3 lg:hidden">
        {rows.length === 0 ? <EmptyState onReset={clearFilters} /> : rows.map((d) => (
          <div key={d.id} className="rounded-2xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{d.date} · {d.id}</p>
                <p className="mt-1 truncate text-sm font-semibold text-foreground">{d.campaign}</p>
                <p className="truncate text-xs text-muted-foreground">{d.ngo}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-bold text-foreground">{formatINR(d.amount)}</p>
                <StatusPill status={d.status} />
              </div>
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button onClick={() => setDetail(d)} className="rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">View</button>
              <button onClick={() => toast.success("Receipt downloaded", { description: d.id })} disabled={d.status !== "Completed"} className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground disabled:opacity-50">Receipt</button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {total > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, total)} of {total}</p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background disabled:opacity-40"><ChevronLeft className="h-4 w-4" /></button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setPage(p)} className={"h-9 min-w-9 rounded-full px-3 text-xs font-semibold transition " + (p === currentPage ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground hover:bg-muted")}>{p}</button>
            ))}
            <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={currentPage === pages} className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="sm:max-w-lg">
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle>Donation {detail.id}</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3 rounded-2xl border border-border bg-background p-4 text-sm">
                <DetailRow k="Date" v={detail.date} />
                <DetailRow k="Campaign" v={detail.campaign} />
                <DetailRow k="NGO" v={detail.ngo} />
                <DetailRow k="Amount" v={<span className="font-bold">{formatINR(detail.amount)}</span>} />
                <DetailRow k="Method" v={detail.method} />
                <DetailRow k="Status" v={<StatusPill status={detail.status} />} />
                <DetailRow k="Tx hash" v={<span className="font-mono text-xs">{detail.txHash}</span>} />
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => toast.success("Receipt downloaded", { description: detail.id })} disabled={detail.status !== "Completed"} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50">
                  <Download className="h-4 w-4" /> Download receipt
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) {
  return (
    <div className="relative">
      <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full appearance-none rounded-full border border-border bg-background py-2 pl-8 pr-6 text-xs font-medium text-foreground outline-none focus:border-primary">
        {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
  );
}
function SortBtn({ label, active, dir, onClick }: { label: string; active: boolean; dir: "asc" | "desc"; onClick: () => void }) {
  return (
    <button onClick={onClick} className={"inline-flex items-center gap-1 transition " + (active ? "text-primary" : "hover:text-foreground")}>
      {label} <ArrowUpDown className={"h-3 w-3 " + (active && dir === "asc" ? "rotate-180" : "")} />
    </button>
  );
}
function StatusPill({ status }: { status: Status }) {
  const map: Record<Status, string> = {
    Completed: "bg-primary/10 text-primary",
    "In Progress": "bg-secondary/15 text-secondary",
    Pending: "bg-muted text-muted-foreground",
    Failed: "bg-destructive/10 text-destructive",
  };
  return <span className={"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold " + map[status]}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>;
}
function IconAction({ icon: Icon, label, onClick, disabled }: { icon: React.ElementType; label: string; onClick?: () => void; disabled?: boolean }) {
  return <button onClick={onClick} disabled={disabled} title={label} aria-label={label} className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-40"><Icon className="h-4 w-4" /></button>;
}
function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-card">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-base font-bold text-foreground">{value}</p>
    </div>
  );
}
function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="p-14 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-muted text-muted-foreground"><Search className="h-6 w-6" /></div>
      <p className="mt-4 text-sm font-semibold text-foreground">No donations match your filters</p>
      <p className="mt-1 text-xs text-muted-foreground">Try broadening the search or clearing filters.</p>
      <button onClick={onReset} className="mt-4 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium hover:bg-muted">Clear filters</button>
    </div>
  );
}
function DetailRow({ k, v }: { k: string; v: React.ReactNode }) {
  return <div className="flex items-center justify-between gap-3"><span className="text-muted-foreground">{k}</span><span className="max-w-[65%] text-right text-foreground">{v}</span></div>;
}