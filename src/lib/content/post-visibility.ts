/** Timezone that decides when a dated post goes live (same constant as the onboarding app). */
export const SITE_TZ = 'America/New_York' as const

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/

/** Today's calendar day in SITE_TZ as `YYYY-MM-DD`. */
export function todayInSiteTz(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: SITE_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/**
 * A post is live when its `date` is on or before today (SITE_TZ). A missing,
 * empty or non-`YYYY-MM-DD` date counts as live — bad data never hides a post.
 */
export function isPostLive(date: string | undefined, today: string = todayInSiteTz()): boolean {
  if (!date || !DAY_RE.test(date)) return true
  return date <= today
}
