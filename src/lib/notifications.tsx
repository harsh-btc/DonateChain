import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { notificationsSeed } from "./data";

export interface Notification {
  id: number;
  type: "success" | "info";
  title: string;
  body: string;
  time: string;
  read: boolean;
}

interface Ctx {
  items: Notification[];
  unread: number;
  markRead: (id: number) => void;
  markAllRead: () => void;
  add: (n: Omit<Notification, "id" | "read" | "time">) => void;
}

const NotifCtx = createContext<Ctx | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Notification[]>(notificationsSeed);

  useEffect(() => {
    const saved = localStorage.getItem("donatechain-notif");
    if (saved) {
      try { setItems(JSON.parse(saved)); } catch { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("donatechain-notif", JSON.stringify(items));
  }, [items]);

  const markRead = (id: number) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, read: true } : x)));
  const markAllRead = () => setItems((xs) => xs.map((x) => ({ ...x, read: true })));
  const add: Ctx["add"] = (n) =>
    setItems((xs) => [{ id: Date.now(), read: false, time: "Just now", ...n }, ...xs]);

  const unread = items.filter((x) => !x.read).length;
  return <NotifCtx.Provider value={{ items, unread, markRead, markAllRead, add }}>{children}</NotifCtx.Provider>;
}

export function useNotifications() {
  const ctx = useContext(NotifCtx);
  if (!ctx) throw new Error("useNotifications must be used inside NotificationsProvider");
  return ctx;
}