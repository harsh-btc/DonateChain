import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useNotifications } from "@/lib/notifications";
import { CheckCheck, CircleCheck, Info } from "lucide-react";

export function NotificationDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { items, unread, markRead, markAllRead } = useNotifications();
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg">Notifications</SheetTitle>
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/10 disabled:opacity-40"
              disabled={unread === 0}
            >
              <CheckCheck className="h-3.5 w-3.5" /> Mark all read
            </button>
          </div>
          <p className="text-left text-xs text-muted-foreground">{unread} unread</p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center p-8 text-center text-sm text-muted-foreground">
              You're all caught up.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => markRead(n.id)}
                    className="flex w-full items-start gap-3 p-4 text-left transition hover:bg-muted/50"
                  >
                    <div className={"mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full " + (n.type === "success" ? "bg-primary/10 text-primary" : "bg-secondary/15 text-secondary")}>
                      {n.type === "success" ? <CircleCheck className="h-4 w-4" /> : <Info className="h-4 w-4" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">{n.title}</p>
                        {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" aria-label="unread" />}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{n.body}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground/70">{n.time}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}