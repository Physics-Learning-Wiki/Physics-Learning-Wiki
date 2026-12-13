import type { LabStorage } from "./types.js";

const STORAGE_PREFIX = "plw:interactive-lab:";

/**
 * Versioned, failure-tolerant localStorage wrapper.
 *
 * Browsers can reject localStorage in private mode, embedded frames, or when
 * quota is exhausted. The adapter never throws: it silently falls back to an
 * in-memory value so the widget keeps working for the current page visit.
 */
export function createLabStorage(labId: string, version = 1): LabStorage {
  const key = `${STORAGE_PREFIX}${labId}:v${version}`;
  let memory: string | undefined;
  let persistent = true;

  try {
    const probe = `${key}:probe`;
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
  } catch {
    persistent = false;
  }

  const readRaw = (): string | undefined => {
    if (!persistent) return memory;
    try {
      return window.localStorage.getItem(key) ?? undefined;
    } catch {
      persistent = false;
      return memory;
    }
  };

  return {
    get persistent() {
      return persistent;
    },
    read<T>(fallback: T): T {
      const raw = readRaw();
      if (!raw) return fallback;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return fallback;
      }
    },
    write<T>(value: T): boolean {
      const raw = JSON.stringify(value);
      memory = raw;
      if (!persistent) return false;
      try {
        window.localStorage.setItem(key, raw);
        return true;
      } catch {
        persistent = false;
        return false;
      }
    },
    clear(): void {
      memory = undefined;
      if (!persistent) return;
      try {
        window.localStorage.removeItem(key);
      } catch {
        persistent = false;
      }
    }
  };
}
