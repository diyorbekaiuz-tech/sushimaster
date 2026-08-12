import { useCallback, useSyncExternalStore } from "react";
import type { Product } from "@/data/sushi";

export type CartLine = { id: string; name: string; price: number; image: string; qty: number };

const KEY = "sushi-master-cart-v1";
const empty: CartLine[] = [];

let lines: CartLine[] = empty;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* ignore */
  }
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        lines = parsed;
        emit();
      }
    }
  } catch {
    /* ignore */
  }
}

function subscribe(cb: () => void) {
  hydrate();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => lines,
    () => empty,
  );
}

function set(next: CartLine[]) {
  lines = next;
  persist();
  emit();
}

export const cart = {
  add(p: Product) {
    const found = lines.find((l) => l.id === p.id);
    set(
      found
        ? lines.map((l) => (l.id === p.id ? { ...l, qty: l.qty + 1 } : l))
        : [...lines, { id: p.id, name: p.name, price: p.price, image: p.image, qty: 1 }],
    );
  },
  inc(id: string) {
    set(lines.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  },
  dec(id: string) {
    set(lines.flatMap((l) => (l.id === id ? (l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []) : [l])));
  },
  remove(id: string) {
    set(lines.filter((l) => l.id !== id));
  },
  clear() {
    set([]);
  },
};

export function useCartTotals() {
  const items = useCart();
  const count = items.reduce((s, l) => s + l.qty, 0);
  const total = items.reduce((s, l) => s + l.qty * l.price, 0);
  return { items, count, total };
}

export function useCartApi() {
  return useCallback(() => cart, [])();
}
