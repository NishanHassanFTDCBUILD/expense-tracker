/**
 * @fileoverview Helper functions for showing money and dates nicely.
 */

/**
 * Formats a number as Indian Rupees, e.g. 1500 -> "₹1,500.00".
 * @param {number} amount The amount of money.
 * @return {string} The formatted amount.
 */
export function formatMoney(amount) {
  // Intl.NumberFormat is built into JavaScript and knows each country's
  // money format. "en-IN" = English as used in India.
  return new Intl.NumberFormat('en-IN', {
    // Show it as money (with the ₹ symbol).
    style: 'currency',
    currency: 'INR',
    // At most 2 digits after the decimal point.
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formats a date like "2026-12-01" as "1 Dec 2026".
 * @param {string} dateString A date in YYYY-MM-DD format.
 * @return {string} The formatted date.
 */
export function formatDate(dateString) {
  // Adding "T00:00:00" makes JavaScript read the date in LOCAL time, so
  // the day does not shift by one in some time zones.
  return new Date(dateString + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Gives today's date as text in YYYY-MM-DD format (what a date input
 * expects), e.g. "2026-12-02".
 * @return {string} Today's date.
 */
export function todayString() {
  // A Date object for right now.
  const d = new Date();
  // getMonth() counts from 0 (January = 0), so add 1.
  // padStart(2, '0') turns "5" into "05".
  const month = String(d.getMonth() + 1).padStart(2, '0');
  // getDate() is the day of the month (1-31).
  const day = String(d.getDate()).padStart(2, '0');
  // Join the parts with dashes using a template string (`...${}...`).
  return `${d.getFullYear()}-${month}-${day}`;
}
