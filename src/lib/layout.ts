/** Shared mobile clearance for TopUpFlow's fixed summary bar. */
export const MOBILE_BAR_CLEARANCE = 'pb-28 md:pb-0'

/** Routes that render TopUpFlow's fixed mobile summary bar. */
export function hasMobileSummaryBar(pathname: string): boolean {
  // Extend with the game top-up route when Task 6 mounts TopUpFlow there.
  return pathname === '/'
}
