import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            DonateChain is a transparency layer for giving. Every rupee is tracked from donation to on-ground impact.
          </p>
          <div className="mt-5 flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground w-fit">
            <span className="h-2 w-2 rounded-full bg-primary" /> Verified on ledger · Updated 2 min ago
          </div>
        </div>

        <FooterCol title="Platform" items={[
          { label: "Donate", to: "/donate" },
          { label: "Track a donation", to: "/track" },
          { label: "History", to: "/history" },
          { label: "Profile", to: "/profile" },
        ]} />
        <FooterCol title="Organization" items={[
          { label: "About", to: "/" },
          { label: "Partner NGOs", to: "/" },
          { label: "Impact reports", to: "/" },
          { label: "Press", to: "/" },
        ]} />
        <FooterCol title="Support" items={[
          { label: "Help center", to: "/" },
          { label: "Contact", to: "/" },
          { label: "Privacy", to: "/" },
          { label: "Terms", to: "/" },
        ]} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© 2026 DonateChain · A transparency case study</p>
          <p>Made with intention · Bengaluru, India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-widest text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link to={i.to} className="text-sm text-muted-foreground transition hover:text-foreground">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}