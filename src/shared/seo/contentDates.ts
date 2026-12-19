/**
 * Last change a visitor or crawler would notice, as YYYY-MM-DD.
 * Update the matching entry when that page's copy changes.
 * Do not use the build clock: a fresh date on every request makes lastmod useless.
 */
export const PAGE_LAST_MODIFIED = {
  "/": "2026-11-12",
  "/tours": "2026-11-12",
  "/destinations": "2026-12-19",
  "/kyrgyzstan-tours-from-singapore": "2026-12-19",
  "/about": "2026-11-12",
  "/team": "2026-11-12",
  "/contacts": "2026-12-19",
  "/privacy-policy": "2026-12-19",
  tour: "2026-11-12",
  destination: "2026-11-12",
} as const;

/**
 * Per-slug dates. A slug missing here falls back to `PAGE_LAST_MODIFIED.tour`
 * or `.destination`. Add a slug when only that page changes, so the other
 * pages keep their real date.
 */
export const TOUR_LAST_MODIFIED: Record<string, string> = {
  "kyrgyzstan-kazakhstan": "2026-12-13",
  "song-kul": "2026-12-13",
  "altyn-arashan": "2026-12-19",
  "4x4-off-road-adventure": "2026-12-19",
};

export const DESTINATION_LAST_MODIFIED: Record<string, string> = {
  "world-nomad-games": "2026-12-13",
  "song-kul": "2026-12-13",
  "issyk-kul": "2026-12-13",
  "kel-suu": "2026-12-13",
};

export function tourLastModified(slug: string) {
  return lastModifiedDate(TOUR_LAST_MODIFIED[slug] ?? PAGE_LAST_MODIFIED.tour);
}

export function destinationLastModified(slug: string) {
  return lastModifiedDate(
    DESTINATION_LAST_MODIFIED[slug] ?? PAGE_LAST_MODIFIED.destination,
  );
}

export function lastModifiedDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00.000Z`);
}
