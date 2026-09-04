// Převzato z KdeJeMetro.cz (lib/storage/safe-storage.ts) beze změny —
// obecná bezpečná localStorage/sessionStorage vrstva (private mode,
// zakázaný storage, quota nikdy appku nespadnou).
export type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
};

export function safeGet(storage: StorageLike | null | undefined, key: string): string | null {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(storage: StorageLike | null | undefined, key: string, value: string): void {
  if (!storage) return;
  try {
    storage.setItem(key, value);
  } catch {
    // Ignorováno — appka musí fungovat i bez perzistentního uložení preference.
  }
}

export function getBrowserLocalStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
