/**
 * Creates a UTC date for the first day of the specified month/year
 * This ensures consistent behavior across timezones for monthly features
 */
export function createFeaturedMonthDate(year: number, month: number): Date {
  // month is 1-based (1 = January, 12 = December)
  return new Date(Date.UTC(year, month - 1, 1));
}

/**
 * Gets the current month's date range for featured book queries
 * Uses UTC to avoid timezone issues
 */
export function getCurrentMonthRange() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // getMonth() is 0-based
  
  const firstOfMonth = createFeaturedMonthDate(currentYear, currentMonth);
  const lastOfMonth = new Date(Date.UTC(currentYear, now.getMonth() + 1, 0)); // Last day of current month
  
  return { firstOfMonth, lastOfMonth };
}

/**
 * Formats a featured month date for display
 */
export function formatFeaturedMonth(date: Date): string {
  return date.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric',
    timeZone: 'UTC' 
  });
}