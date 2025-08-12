/* Address utilities */

/**
 * Validates if an object is a valid address.
 * @param address - The address object.
 * @returns - True if valid, false otherwise.
 */
export function isValidAddress(address: { street: string; city: string; postalCode: string; country: string; }): boolean {
  return Boolean(address.street && address.city && address.postalCode && address.country);
}

/**
 * Formats an address object to a string.
 * @param address - The address object.
 * @returns - The formatted address string.
 */
export function formatAddress(address: { street: string; city: string; postalCode: string; country: string; }): string {
  return `${address.street}, ${address.city}, ${address.postalCode}, ${address.country}`;
}
