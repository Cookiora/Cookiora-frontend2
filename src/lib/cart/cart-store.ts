import { getProduct } from "@/lib/menu";

// The cart lives in localStorage so it survives a refresh. It is read through
// useSyncExternalStore: the server and the first client render see an empty cart,
// then React switches to the saved one, so hydration never mismatches.

export type Quantities = Readonly<Record<string, number>>;

const STORAGE_KEY = "cookiora-cart";
const MAX_QTY = 99;
const EMPTY: Quantities = Object.freeze({});

let state: Quantities = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

/** Keeps only items still on the menu, with whole quantities from 1 to 99. */
function sanitize(raw: unknown): Quantities {
  if (typeof raw !== "object" || raw === null) return EMPTY;
  const clean: Record<string, number> = {};
  for (const [id, qty] of Object.entries(raw)) {
    if (!getProduct(id) || typeof qty !== "number" || !Number.isFinite(qty)) continue;
    const whole = Math.min(Math.floor(qty), MAX_QTY);
    if (whole > 0) clean[id] = whole;
  }
  return clean;
}

function readStorage(): Quantities {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? sanitize(JSON.parse(saved)) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function writeStorage(next: Quantities) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked or full: the cart still works for this visit.
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the cart.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    state = readStorage();
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getSnapshot(): Quantities {
  if (!loaded) {
    loaded = true;
    state = readStorage();
  }
  return state;
}

export function getServerSnapshot(): Quantities {
  return EMPTY;
}

function update(change: (prev: Quantities) => Quantities) {
  state = change(getSnapshot());
  writeStorage(state);
  emit();
}

export function setQty(id: string, qty: number) {
  update((prev) => {
    const next = { ...prev };
    if (qty <= 0) delete next[id];
    else next[id] = Math.min(Math.floor(qty), MAX_QTY);
    return next;
  });
}

export function add(id: string) {
  update((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + 1, MAX_QTY) }));
}

export function clear() {
  update(() => EMPTY);
}
