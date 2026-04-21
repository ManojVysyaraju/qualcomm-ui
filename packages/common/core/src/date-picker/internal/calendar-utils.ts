// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

/**
 * TODO: Migrate to @internationalized/date for:
 * - Timezone safety (ZonedDateTime)
 * - Non-Gregorian calendar support (createCalendar)
 * - DST-correct date arithmetic
 * - Week numbering
 *
 * Current implementation uses native Date with known limitations:
 * - Dates are interpreted in local timezone
 * - Only Gregorian calendar supported
 * - DST transitions may cause incorrect date arithmetic
 */

/**
 * Get the start of a month
 */
export function getMonthStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

/**
 * Get the end of a month
 */
export function getMonthEnd(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

/**
 * Get the start of a week
 * @param date - The date to get the week start for
 * @param locale - Optional locale for determining first day of week (defaults to 'en-US')
 */
export function getWeekStart(date: Date, locale = "en-US"): Date {
  const firstDayOfWeek = getFirstDayOfWeek(locale)
  const day = date.getDay()
  const diff = (day - firstDayOfWeek + 7) % 7
  const weekStart = new Date(date)
  weekStart.setDate(date.getDate() - diff)
  return weekStart
}

/**
 * Get the end of a week
 * @param date - The date to get the week end for
 * @param locale - Optional locale for determining first day of week (defaults to 'en-US')
 */
export function getWeekEnd(date: Date, locale = "en-US"): Date {
  const weekStart = getWeekStart(date, locale)
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 6)
  return weekEnd
}

/**
 * Get the first day of the week for a given locale
 * Uses Intl.Locale.prototype.getWeekInfo() when available, falls back to Sunday (0) for en-US
 */
function getFirstDayOfWeek(locale: string): number {
  try {
    const localeObj = new Intl.Locale(locale)
    // getWeekInfo is not yet in all TypeScript definitions
    if ("getWeekInfo" in localeObj && typeof (localeObj as any).getWeekInfo === "function") {
      const weekInfo = (localeObj as any).getWeekInfo()
      return weekInfo.firstDay === 7 ? 0 : weekInfo.firstDay
    }
  } catch {
    // Fallback if locale is invalid or getWeekInfo not supported
  }

  // Default: Sunday for en-US, Monday for most other locales
  return locale.startsWith("en") ? 0 : 1
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/**
 * Add months to a date
 */
export function addMonths(date: Date, months: number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() + months)
  return result
}

/**
 * Add years to a date
 */
export function addYears(date: Date, years: number): Date {
  const result = new Date(date)
  result.setFullYear(result.getFullYear() + years)
  return result
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date | null, date2: Date | null): boolean {
  if (!date1 || !date2) return false
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  )
}

/**
 * Check if a date is today
 */
export function isToday(date: Date): boolean {
  return isSameDay(date, new Date())
}

/**
 * Check if a date is before another date (day precision)
 */
export function isBefore(date: Date, compareDate: Date): boolean {
  const d1 = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const d2 = new Date(compareDate.getFullYear(), compareDate.getMonth(), compareDate.getDate())
  return d1.getTime() < d2.getTime()
}

/**
 * Check if a date is after another date (day precision)
 */
export function isAfter(date: Date, compareDate: Date): boolean {
  const d1 = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const d2 = new Date(compareDate.getFullYear(), compareDate.getMonth(), compareDate.getDate())
  return d1.getTime() > d2.getTime()
}

/**
 * Check if a date is within a range (inclusive)
 */
export function isInRange(
  date: Date,
  min: Date | undefined,
  max: Date | undefined,
): boolean {
  if (min && isBefore(date, min)) return false
  if (max && isAfter(date, max)) return false
  return true
}

/**
 * Format a date using Intl.DateTimeFormat
 * @param date - The date to format
 * @param format - Format string (simplified subset: 'MM/DD/YYYY', 'YYYY-MM-DD', 'MMMM D, YYYY')
 * @param locale - Optional locale (defaults to 'en-US')
 */
export function formatDate(
  date: Date | null,
  format: string,
  locale = "en-US",
): string {
  if (!date) return ""

  // Handle common format patterns
  if (format === "YYYY-MM-DD") {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  if (format === "MM/DD/YYYY") {
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    const year = date.getFullYear()
    return `${month}/${day}/${year}`
  }

  if (format === "MMMM D, YYYY") {
    const formatter = new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    return formatter.format(date)
  }

  // Default: use Intl.DateTimeFormat with medium date style
  const formatter = new Intl.DateTimeFormat(locale, {dateStyle: "medium"})
  return formatter.format(date)
}

/**
 * Parse a date string
 * @param dateString - The date string to parse
 * @param format - Format string (simplified subset: 'MM/DD/YYYY', 'YYYY-MM-DD')
 * @param _locale - Optional locale (not used in current implementation)
 */
export function parseDate(
  dateString: string,
  format: string,
  _locale?: string,
): Date | null {
  if (!dateString) return null

  try {
    if (format === "YYYY-MM-DD") {
      const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})$/)
      if (match) {
        const [, year, month, day] = match
        const date = new Date(Number(year), Number(month) - 1, Number(day))
        return isValidDate(date) ? date : null
      }
    }

    if (format === "MM/DD/YYYY") {
      const match = dateString.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
      if (match) {
        const [, month, day, year] = match
        const date = new Date(Number(year), Number(month) - 1, Number(day))
        return isValidDate(date) ? date : null
      }
    }

    // Fallback: try native Date parsing
    const date = new Date(dateString)
    return isValidDate(date) ? date : null
  } catch {
    return null
  }
}

/**
 * Check if a Date object is valid
 */
function isValidDate(date: Date): boolean {
  return date instanceof Date && !isNaN(date.getTime())
}

/**
 * Get all dates to display in a calendar view for a given month
 * Includes dates from previous and next months to fill the grid
 * @param date - The date representing the month to display
 * @param locale - Optional locale for determining first day of week (defaults to 'en-US')
 */
export function getCalendarDates(date: Date, locale = "en-US"): Date[] {
  const monthStart = getMonthStart(date)
  const monthEnd = getMonthEnd(date)
  const calendarStart = getWeekStart(monthStart, locale)
  const calendarEnd = getWeekEnd(monthEnd, locale)

  const dates: Date[] = []
  let current = calendarStart

  while (!isAfter(current, calendarEnd)) {
    dates.push(current)
    current = addDays(current, 1)
  }

  return dates
}

/**
 * Check if a date is in the current viewing month
 */
export function isInMonth(date: Date, viewingMonth: Date): boolean {
  return (
    date.getFullYear() === viewingMonth.getFullYear() &&
    date.getMonth() === viewingMonth.getMonth()
  )
}

/**
 * Get a unique string representation of a date for use as an ID
 */
export function getDateId(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

/**
 * Get the current date (today)
 */
export function getToday(): Date {
  return new Date()
}

/**
 * Get month name using Intl.DateTimeFormat
 * @param date - The date to get the month name from
 * @param locale - Optional locale (defaults to 'en-US')
 */
export function getMonthName(date: Date, locale = "en-US"): string {
  const formatter = new Intl.DateTimeFormat(locale, {month: "long"})
  return formatter.format(date)
}

/**
 * Get year
 */
export function getYear(date: Date): number {
  return date.getFullYear()
}

/**
 * Get day of month
 */
export function getDayOfMonth(date: Date): number {
  return date.getDate()
}
