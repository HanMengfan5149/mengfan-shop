import { getAccount } from '../data/accounts'
import { isGameId } from '../data/games'

/** Shared mobile clearance for fixed summary / buy bars. */
export const MOBILE_BAR_CLEARANCE = 'pb-28 md:pb-0'

/** Routes that render a fixed mobile bar above the footer. */
export function hasMobileSummaryBar(pathname: string): boolean {
  if (pathname === '/') return true
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length !== 2) return false
  if (segments[0] === 'topup') return isGameId(segments[1])
  if (segments[0] === 'ids') return getAccount(segments[1]) !== undefined
  return false
}
