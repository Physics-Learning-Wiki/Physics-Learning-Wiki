/**
 * Shared contracts for PLW interactive labs.
 *
 * A lab is a self-contained interactive widget that lives inside one
 * `[data-plw-interactive]` host. Labs receive a scoped storage adapter and the
 * page-level abort signal, so they can be mounted on every page without
 * leaking listeners or animation frames.
 */

export interface LabStorage {
  /** True when writes survive a reload. False means memory-only fallback. */
  readonly persistent: boolean;
  read<T>(fallback: T): T;
  write<T>(value: T): boolean;
  clear(): void;
}

export interface LabContext {
  signal: AbortSignal;
  storage: LabStorage;
}

export interface LabDefinition {
  readonly id: string;
  readonly title: string;
  mount(host: HTMLElement, context: LabContext): void | (() => void);
}
