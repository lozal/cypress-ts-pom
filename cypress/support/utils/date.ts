/**
 * Pads number with leading zero if < 10
 */
function twoDigits(n: number): string {
  return (n < 10 ? '0' : '') + n;
}

/**
 * OrangeHRM format: YYYY-DD-MM (year, day, month)
 */
export function toYDM(date: Date): string {
  return `${date.getFullYear()}-${twoDigits(date.getDate())}-${twoDigits(date.getMonth() + 1)}`;
}

/**
 * Standard ISO format: YYYY-MM-DD
 */
export function toYMD(date: Date): string {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}

/**
 * Returns today's date in OrangeHRM format
 */
export function todayYDM(): string {
  return toYDM(new Date());
}

/**
 * Returns today's date in ISO format
 */
export function todayYMD(): string {
  return toYMD(new Date());
}

/**
 * Adds or subtracts days from a date
 * @param days - positive or negative integer
 * @param format - 'YDM' for OrangeHRM, 'YMD' for ISO
 */
export function addDays(days: number, format: 'YDM' | 'YMD' = 'YDM'): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return format === 'YDM' ? toYDM(d) : toYMD(d);
}

/**
 * Returns date range object { from, to }
 * Offsets are relative to today
 */
export function rangeFromToday(
  fromOffset: number,
  toOffset: number,
  format: 'YDM' | 'YMD' = 'YDM'
): { from: string; to: string } {
  return {
    from: addDays(fromOffset, format),
    to: addDays(toOffset, format),
  };
}

/**
 * Returns difference in days between two dates (date2 - date1)
 */
export function diffInDays(date1: Date, date2: Date): number {
  const diffMs = date2.getTime() - date1.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}