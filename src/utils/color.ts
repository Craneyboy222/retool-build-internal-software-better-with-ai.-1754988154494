/* Color utilities */

/**
 * Converts a hex color to an RGB color.
 * @param hex - The hex color string.
 * @returns - The RGB color string.
 */
export function hexToRgb(hex: string): string | null {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return match ? `rgb(${parseInt(match[1], 16)}, ${parseInt(match[2], 16)}, ${parseInt(match[3], 16)})` : null;
}

/**
 * Validates if a string is a valid hex color.
 * @param hex - The hex color string.
 * @returns - True if valid, false otherwise.
 */
export function isValidHex(hex: string): boolean {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex);
}
