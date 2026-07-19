import { Link } from "@tanstack/react-router";
import { Bell, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useNotifications } from "@/lib/notifications";
import { NotificationDrawer } from "./NotificationDrawer";

const links = [
  { to: "/", label: "Home" },
  { to: "/donate", label: "Donate" },
  { to: "/history", label: "History" },
  { to: "/track", label: "Track" },
  { to: "/profile", label: "Profile" },
] as const;

export function Navbar() {
  const { unread } = useNotifications();
  const [open, setOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0"><Logo /></Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[status=active]:bg-primary/10 data-[status=active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDrawer(true)}
            aria-label="Notifications"
            className="relative grid h-10 w-10 place-items-center rounded-full text-foreground transition hover:bg-muted"
          >
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-secondary px-1 text-[10px] font-bold text-secondary-foreground">
                {unread}
              </span>
            )}
          </button>
          <Link to="/donate" className="hidden sm:block">
            <Button className="rounded-full bg-primary px-5 shadow-soft hover:bg-primary/90">Donate</Button>
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full text-foreground transition hover:bg-muted md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted data-[status=active]:bg-primary/10 data-[status=active]:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <NotificationDrawer open={drawer} onOpenChange={setDrawer} />
    </header>
  );
}