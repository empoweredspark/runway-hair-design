// Secret code based auth for stylists (demo)
// Codes are now dynamic and managed in stylist-data.ts (editable by admin)

import { getStylistSlugFromCode as getSlugFromCode, isValidAdminCode as checkAdminCode } from "./stylist-data";

export const ADMIN_CODE = "ADMIN-RUNWAY-2026";

export function getStylistSlugFromCode(code: string): string | null {
  return getSlugFromCode(code);
}

export function isValidAdminCode(code: string): boolean {
  return checkAdminCode(code);
}
