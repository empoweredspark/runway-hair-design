import type { Stylist } from "@/types";
import { stylists as initialStylists } from "@/lib/data/stylists";

// Storage keys
const LIVE_OVERRIDES_KEY = "runway_live_stylist_overrides";
const PENDING_CHANGES_KEY = "runway_pending_stylist_changes";

// Types
export type StylistChanges = Partial<Omit<Stylist, "id" | "slug">> & {
  instagram?: string;
};

function loadFromStorage<T>(key: string): T {
  if (typeof window === "undefined") return {} as T;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : ({} as T);
  } catch {
    return {} as T;
  }
}

function saveToStorage(key: string, data: unknown) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save to localStorage", e);
  }
}

// Get effective stylist (initial + live overrides)
export function getEffectiveStylist(slug: string): Stylist | undefined {
  const initial = initialStylists.find((s) => s.slug === slug);
  if (!initial) return undefined;

  const overrides = loadFromStorage<Record<string, StylistChanges>>(LIVE_OVERRIDES_KEY);
  const live = overrides[slug] || {};

  return {
    ...initial,
    ...live,
    specialties: live.specialties || initial.specialties,
    galleryUrls: live.galleryUrls || initial.galleryUrls,
  } as Stylist;
}

// Get all effective stylists
export function getAllEffectiveStylists(): Stylist[] {
  return initialStylists.map((s) => getEffectiveStylist(s.slug)!).filter(Boolean);
}

// For public pages - client side
export function useEffectiveStylists() {
  return getAllEffectiveStylists();
}

// Stylist saves changes -> pending
export function savePendingChanges(slug: string, changes: StylistChanges) {
  const pending = loadFromStorage<Record<string, StylistChanges>>(PENDING_CHANGES_KEY);
  pending[slug] = {
    ...pending[slug],
    ...changes,
  };
  saveToStorage(PENDING_CHANGES_KEY, pending);
}

export function getPendingChanges(slug?: string): Record<string, StylistChanges> | StylistChanges | undefined {
  const pending = loadFromStorage<Record<string, StylistChanges>>(PENDING_CHANGES_KEY);
  if (slug) return pending[slug];
  return pending;
}

export function getAllPending(): Record<string, StylistChanges> {
  return loadFromStorage<Record<string, StylistChanges>>(PENDING_CHANGES_KEY);
}

// Admin approves -> move to live
export function approveChanges(slug: string) {
  const pending = loadFromStorage<Record<string, StylistChanges>>(PENDING_CHANGES_KEY);
  const live = loadFromStorage<Record<string, StylistChanges>>(LIVE_OVERRIDES_KEY);

  if (pending[slug]) {
    live[slug] = {
      ...live[slug],
      ...pending[slug],
    };
    delete pending[slug];

    saveToStorage(LIVE_OVERRIDES_KEY, live);
    saveToStorage(PENDING_CHANGES_KEY, pending);
  }
}

export function rejectChanges(slug: string) {
  const pending = loadFromStorage<Record<string, StylistChanges>>(PENDING_CHANGES_KEY);
  delete pending[slug];
  saveToStorage(PENDING_CHANGES_KEY, pending);
}

// Admin direct edit -> save straight to live
export function saveDirectChanges(slug: string, changes: StylistChanges) {
  const live = loadFromStorage<Record<string, StylistChanges>>(LIVE_OVERRIDES_KEY);
  live[slug] = {
    ...live[slug],
    ...changes,
  };
  saveToStorage(LIVE_OVERRIDES_KEY, live);
}

export function clearAllPending() {
  saveToStorage(PENDING_CHANGES_KEY, {});
}

// Helper to get current status for a stylist
export function getStylistStatus(slug: string): "live" | "pending" {
  const pending = getPendingChanges(slug);
  return pending && Object.keys(pending).length > 0 ? "pending" : "live";
}

// For the dashboard to load current editable data (live + pending preview for stylists)
export function getEditableStylist(slug: string): Stylist | undefined {
  const effective = getEffectiveStylist(slug);
  const pending = getPendingChanges(slug) as StylistChanges | undefined;

  if (!effective) return undefined;

  if (pending) {
    return {
      ...effective,
      ...pending,
      specialties: pending.specialties || effective.specialties,
      galleryUrls: pending.galleryUrls || effective.galleryUrls,
    } as Stylist;
  }
  return effective;
}

// For file uploads (demo uses data URLs)
export async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ============================================
// Dynamic Secret Code Management (editable by admin)
// ============================================

const STYLIST_CODES_KEY = "runway_stylist_codes";

const DEFAULT_CODES: Record<string, string> = {
  "ksenija-sajkunovic": "RWC-1111",
  "mario-sajkunovic": "RWC-2222",
  "magdalena-sajkunovic": "RWC-3333",
  "hailey-hoyle": "RWC-4444",
  "laura-valle": "RWC-5555",
  "andrea-tempro": "RWC-6666",
  "hope-matthews": "RWC-7777",
  "brandi-romeo": "RWS-4444",
  "faith-connelly": "RWS-5555",
  "danika-belanger": "RWS-6666",
};

function getCurrentCodes(): Record<string, string> {
  const custom = loadFromStorage<Record<string, string>>(STYLIST_CODES_KEY) || {};
  return { ...DEFAULT_CODES, ...custom };
}

export function getStylistSlugFromCode(code: string): string | null {
  const codes = getCurrentCodes();
  const normalized = code.trim().toUpperCase();
  for (const [slug, c] of Object.entries(codes)) {
    if (c.toUpperCase() === normalized) return slug;
  }
  return null;
}

export function getCodeForSlug(slug: string): string {
  const codes = getCurrentCodes();
  return codes[slug] || "";
}

export function updateStylistCode(slug: string, newCode: string) {
  const custom = loadFromStorage<Record<string, string>>(STYLIST_CODES_KEY) || {};
  custom[slug] = newCode.trim().toUpperCase();
  saveToStorage(STYLIST_CODES_KEY, custom);
}

export function isValidAdminCode(code: string): boolean {
  return code.trim().toUpperCase() === "ADMIN-RUNWAY-2026";
}
