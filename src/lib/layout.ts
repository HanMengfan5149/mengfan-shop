import { isGameId } from '../data/games'

/** Shared mobile clearance for TopUpFlow's fixed summary bar. */
export const MOBILE_BAR_CLEARANCE = 'pb-28 md:pb-0'

/** Routes that render TopUpFlow's fixed mobile summary bar. */
export function hasMobileSummaryBar(pathname: string): boolean {
  if (pathname === '/') return true
  const segments = pathname.split('/').filter(Boolean)
  return segments.length === 2 && segments[0] === 'topup' && isGameId(segments[1])
}
