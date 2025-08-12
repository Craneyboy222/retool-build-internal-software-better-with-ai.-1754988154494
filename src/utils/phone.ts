/* Phone utilities */

/**
 * Validates if a string is a valid phone number.
 * @param phone - The phone number string.
 * @returns - True if valid, false otherwise.
 */
export function isValidPhoneNumber(phone: string): boolean {
  return /^\\+?[1-9]\d{1,14}$/.test(phone);
}

/**
 * Formats a phone number to international format.
 * @param phone - The phone number string.
 * @returns - The formatted phone number.
 */
export function formatPhoneNumber(phone: string): string {
  // Example implementation; a real implementation would use a library like libphonenumber-js
  return phone.replace(/\D/g, '').replace(/^0/, '+');
}
