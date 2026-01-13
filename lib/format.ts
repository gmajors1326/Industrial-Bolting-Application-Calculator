/**
 * Formatting utilities for display
 */

/**
 * Format a number with specified decimal places
 * @param value - Number to format
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted string
 */
export function formatNumber(value: number, decimals: number = 1): string {
  if (isNaN(value) || !isFinite(value)) {
    return '—';
  }
  return value.toFixed(decimals);
}

/**
 * Format torque value with unit
 * @param value - Torque value
 * @param unit - Unit string (e.g., "ft-lbs" or "N·m")
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted string with unit
 */
export function formatTorque(value: number, unit: string, decimals: number = 1): string {
  const formatted = formatNumber(value, decimals);
  return `${formatted} ${unit}`;
}

/**
 * Format coefficient of friction
 * @param f - Coefficient of friction value
 * @returns Formatted string
 */
export function formatFrictionCoefficient(f: number): string {
  return formatNumber(f, 3);
}
