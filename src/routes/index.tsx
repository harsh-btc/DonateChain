import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Sparkles, Activity, HeartHandshake, ChevronDown } from "lucide-react";
import { campaigns, formatINR, impactStories, recentDonations, testimonials, faqs } from "@/lib/data";
import { CampaignCard } from "@/components/CampaignCard";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <FeaturedCampaigns />
      <ImpactStories />
      <RecentDonationsFeed />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-soft opacity-70" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[520px] w-[520px] rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-[-10%] -z-10 h-[420px] w-[420px] rounded-full bg-secondary/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-semibold text-foreground shadow-card backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-secondary" />
            Blockchain-inspired transparency for every donation
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Every Donation
            <br />
            <span className="bg-gradient-hero bg-clip-text text-transparent">Can Be Tracked.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Donate confidently by tracking every rupee from donation to final impact using blockchain-inspired transparency.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/donate"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
            >
              Donate Now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#featured"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
              Learn More
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> 80G tax-exempt receipts</div>
            <div className="flex items-center gap-2"><Activity className="h-4 w-4 text-primary" /> Live on-chain audit trail</div>
            <div className="flex items-center gap-2"><HeartHandshake className="h-4 w-4 text-primary" /> 240+ verified NGOs</div>
          </div>
        </div>

        <HeroCard />
      </div>
    </section>
  );
}

function HeroCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-hero opacity-30 blur-2xl" />
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="relative aspect-[5/4] w-full overflow-hidden bg-muted">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=70"
            alt="Community water project in rural India"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Live Campaign</p>
            <p className="text-lg font-bold">Clean Water for Rural Rajasthan</p>
          </div>
        </div>
        <div className="grid gap-4 p-6">
          <div>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold text-foreground">{formatINR(1247500)} raised</span>
              <span className="text-muted-foreground">62% of {formatINR(2000000)}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-gradient-hero" style={{ width: "62%" }} />
            </div>
          </div>
          <div className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-background/60 p-3 text-center">
            <div>
              <p className="text-lg font-bold text-foreground">1,842</p>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Donors</p>
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">40</p>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Villages</p>
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">A+</p>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Transparency</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stats() {
  const items = [
    { label: "Total Donations", value: 486_240_000, prefix: "₹" },
    { label: "Active NGOs", value: 247 },
    { label: "People Helped", value: 1_284_302 },
    { label: "Transparency Score", value: 98, suffix: "%" },
  ];
  return (
    <section className="border-y border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        {items.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-background p-5 shadow-card">
            <p className="text-3xl font-extrabold tracking-tight text-foreground">
              <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedCampaigns() {
  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Featured Campaigns</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Impact projects live right now</h2>
          <p className="mt-3 text-muted-foreground">Hand-picked, fully verified, and reporting on-ground progress every week.</p>
        </div>
        <Link to="/donate" className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline sm:inline-flex">
          Browse all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {campaigns.slice(0, 6).map((c) => <CampaignCard key={c.id} c={c} />)}
      </div>
    </section>
  );
}

function ImpactStories() {
  return (
    <section className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-secondary">Impact Stories</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Real people, verified outcomes</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {impactStories.map((s) => (
            <article key={s.id} className="overflow-hidden rounded-2xl border border-border bg-background shadow-card transition hover:-translate-y-1 hover:shadow-soft">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                <blockquote className="mt-3 border-l-2 border-secondary pl-4 text-sm italic text-muted-foreground">
                  “{s.quote}”
                </blockquote>
                <p className="mt-3 text-xs font-medium text-foreground">{s.author} <span className="font-normal text-muted-foreground">· {s.role}</span></p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecentDonationsFeed() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Recent Activity</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">The ledger, in real time</h2>
          <p className="mt-3 text-muted-foreground">Every donation is recorded and independently verifiable. Here's the last few.</p>
          <Link to="/track" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            See the full timeline <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <ul className="divide-y divide-border">
            {recentDonations.slice(0, 6).map((d) => (
              <li key={d.id} className="flex items-center gap-4 p-4 transition hover:bg-muted/40">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {d.donor.split(" ").map((x) => x[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-foreground">{d.donor} <span className="font-normal text-muted-foreground">donated to</span> {d.campaign}</p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">{d.ngo} · {d.method} · {d.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{formatINR(d.amount)}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">{d.txHash.slice(0, 10)}…</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  return (
    <section className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-secondary">Loved by givers</p>
        <blockquote className="mt-6 text-2xl font-medium leading-relaxed text-foreground sm:text-3xl">
          “{testimonials[i].text}”
        </blockquote>
        <p className="mt-6 text-sm font-semibold text-foreground">{testimonials[i].name}</p>
        <p className="text-xs text-muted-foreground">{testimonials[i].role}</p>
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Testimonial ${idx + 1}`}
              className={"h-2 rounded-full transition-all " + (idx === i ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">FAQ</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Answers, before you ask</h2>
      </div>
      <Accordion type="single" collapsible className="mt-10 rounded-2xl border border-border bg-card shadow-card">
        {faqs.map((f, i) => (
          <AccordionItem key={f.q} value={"q" + i} className="border-b border-border px-6 last:border-b-0">
            <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-6 flex justify-center text-xs text-muted-foreground">
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 shadow-soft sm:p-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_40%)]" />
        <div className="relative grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">Give once. See the impact for a lifetime.</h2>
            <p className="mt-3 max-w-xl text-white/85">Join 84,000+ donors who track their giving on DonateChain.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to="/donate" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-primary transition hover:bg-white/90">
              Donate Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/track" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
              Track a donation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
