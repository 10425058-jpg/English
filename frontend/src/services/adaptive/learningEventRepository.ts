import type { LearningEvent } from '@english-quest/shared';
import { STORAGE_CONFIG } from './config';

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined';
}

function readMirrorEvents(): LearningEvent[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CONFIG.eventMirrorKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as LearningEvent[]) : [];
  } catch {
    return [];
  }
}

function writeMirrorEvents(events: LearningEvent[]): void {
  try {
    const slice = events.slice(-STORAGE_CONFIG.maxMirrorEventsInLocalStorage);
    window.localStorage.setItem(STORAGE_CONFIG.eventMirrorKey, JSON.stringify(slice));
  } catch {
    // Ignore localStorage quota failure gracefully
  }
}

async function openEventDb(): Promise<IDBDatabase | null> {
  if (!hasIndexedDb()) return null;
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(STORAGE_CONFIG.idbName, STORAGE_CONFIG.idbVersion);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORAGE_CONFIG.eventStoreName)) {
          const store = db.createObjectStore(STORAGE_CONFIG.eventStoreName, { keyPath: 'id' });
          store.createIndex('timestamp', 'timestamp', { unique: false });
          store.createIndex('contentId', 'contentId', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Local-first, duplicate-safe, privacy-minimized repository for LearningEvents.
 * Persists recent summary history synchronously in a compact ring buffer and overflows safely to IndexedDB.
 */
class LearningEventRepository {
  private memoryEvents: LearningEvent[] = [];
  private seenIdempotencyKeys = new Set<string>();
  private hydrated = false;

  private ensureMemoryHydrated(): void {
    if (this.hydrated) return;
    if (typeof window !== 'undefined') {
      const mirrored = readMirrorEvents();
      this.memoryEvents = mirrored;
      for (const ev of mirrored) {
        if (ev.idempotencyKey) this.seenIdempotencyKeys.add(ev.idempotencyKey);
      }
    }
    this.hydrated = true;
  }

  hasIdempotencyKey(key: string | undefined): boolean {
    if (!key) return false;
    this.ensureMemoryHydrated();
    return this.seenIdempotencyKeys.has(key);
  }

  getEventsSync(): LearningEvent[] {
    this.ensureMemoryHydrated();
    return this.memoryEvents;
  }

  async hydrateFromIndexedDb(): Promise<LearningEvent[]> {
    this.ensureMemoryHydrated();
    const db = await openEventDb();
    if (!db) return this.memoryEvents;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORAGE_CONFIG.eventStoreName, 'readonly');
        const store = tx.objectStore(STORAGE_CONFIG.eventStoreName);
        const req = store.getAll();
        req.onsuccess = () => {
          const rows = (Array.isArray(req.result) ? req.result : []) as LearningEvent[];
          rows.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
          const merged = new Map<string, LearningEvent>();
          for (const ev of [...rows, ...this.memoryEvents]) {
            merged.set(ev.id, ev);
            if (ev.idempotencyKey) this.seenIdempotencyKeys.add(ev.idempotencyKey);
          }
          const sorted = Array.from(merged.values())
            .sort((a, b) => a.timestamp.localeCompare(b.timestamp))
            .slice(-STORAGE_CONFIG.maxPersistedEvents);
          this.memoryEvents = sorted;
          resolve(sorted);
        };
        req.onerror = () => resolve(this.memoryEvents);
      } catch {
        resolve(this.memoryEvents);
      }
    });
  }

  appendEvent(event: LearningEvent): { inserted: boolean; duplicateIgnored: boolean } {
    this.ensureMemoryHydrated();
    if (event.idempotencyKey && this.seenIdempotencyKeys.has(event.idempotencyKey)) {
      return { inserted: false, duplicateIgnored: true };
    }
    if (event.idempotencyKey) {
      this.seenIdempotencyKeys.add(event.idempotencyKey);
    }

    this.memoryEvents = [...this.memoryEvents, event].slice(-STORAGE_CONFIG.maxPersistedEvents);
    if (typeof window !== 'undefined') {
      writeMirrorEvents(this.memoryEvents);
    }

    // Fire-and-forget asynchronous persistence into IndexedDB when available
    if (hasIndexedDb()) {
      void openEventDb().then((db) => {
        if (!db) return;
        try {
          const tx = db.transaction(STORAGE_CONFIG.eventStoreName, 'readwrite');
          tx.objectStore(STORAGE_CONFIG.eventStoreName).put(event);
        } catch {
          // Non-fatal fallback: memory + localStorage mirror remain intact
        }
      });
    }

    return { inserted: true, duplicateIgnored: false };
  }

  exportEvents(): LearningEvent[] {
    this.ensureMemoryHydrated();
    return [...this.memoryEvents];
  }

  importEvents(events: LearningEvent[]): number {
    this.ensureMemoryHydrated();
    let added = 0;
    for (const ev of events) {
      const res = this.appendEvent(ev);
      if (res.inserted) added += 1;
    }
    return added;
  }

  clearAllEvents(): void {
    this.memoryEvents = [];
    this.seenIdempotencyKeys.clear();
    this.hydrated = true;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_CONFIG.eventMirrorKey);
      } catch {
        // ignore
      }
      if (hasIndexedDb()) {
        void openEventDb().then((db) => {
          if (!db) return;
          try {
            const tx = db.transaction(STORAGE_CONFIG.eventStoreName, 'readwrite');
            tx.objectStore(STORAGE_CONFIG.eventStoreName).clear();
          } catch {
            // ignore
          }
        });
      }
    }
  }
}

export const learningEventRepository = new LearningEventRepository();
