import type { Campaign } from "@/lib/data";
import { formatINR } from "@/lib/data";
import { MapPin, Users, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function CampaignCard({ c }: { c: Campaign }) {
  const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={c.image}
          alt={c.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-card">
          <ShieldCheck className="h-3 w-3" /> Verified
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-secondary/95 px-2.5 py-1 text-[11px] font-semibold text-secondary-foreground shadow-card">
          {c.category}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-xs font-medium text-muted-foreground">{c.ngo}</p>
          <h3 className="mt-1 line-clamp-2 text-base font-semibold text-foreground">{c.title}</h3>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{c.description}</p>

        <div className="mt-1">
          <div className="flex items-baseline justify-between">
            <p className="text-lg font-bold text-foreground">{formatINR(c.raised)}</p>
            <p className="text-xs text-muted-foreground">of {formatINR(c.goal)}</p>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-gradient-hero transition-all duration-700" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {c.donors.toLocaleString("en-IN")} donors</span>
            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {c.location}</span>
          </div>
        </div>

        <Link
          to="/donate"
          search={{ campaign: c.id }}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Donate to this campaign
        </Link>
      </div>
    </article>
  );
}