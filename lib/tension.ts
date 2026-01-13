/**
 * Bolt tension/clamp load calculation utilities
 * 
 * Converts torque to bolt tension (clamp load) using standard engineering formulas.
 * Formula: T = K × D × F
 * Where:
 * - T = Torque (ft-lbs)
 * - K = Torque coefficient (depends on friction)
 * - D = Bolt diameter (inches)
 * - F = Clamp load (lbs)
 * 
 * Rearranged: F = T / (K × D)
 * 
 * K ≈ f / 12 (for imperial units, where f is coefficient of friction)
 * More accurately: K = (f × D_pitch) / (2 × D_nominal) + f_nut × D_nut / (2 × D_nominal)
 * Simplified for heavy hex: K ≈ f / 12
 */

/**
 * Convert stud size string to decimal inches
 * @param studSize - Stud size string (e.g., "1-1/4", "3/4")
 * @returns Decimal inches
 */
function studSizeToDecimal(studSize: string): number {
  // Handle fractions
  if (studSize.includes('/')) {
    const parts = studSize.split('-');
    if (parts.length === 1) {
      // Simple fraction like "3/4"
      const [num, den] = parts[0].split('/');
      return parseFloat(num) / parseFloat(den);
    } else {
      // Mixed fraction like "1-1/4"
      const whole = parseFloat(parts[0]);
      const [num, den] = parts[1].split('/');
      return whole + (parseFloat(num) / parseFloat(den));
    }
  }
  return parseFloat(studSize);
}

/**
 * Calculate torque coefficient K from friction coefficient f
 * Simplified formula for heavy hex nuts: K ≈ f / 12
 * @param f - Coefficient of friction
 * @returns Torque coefficient K
 */
function calculateK(f: number): number {
  // Simplified: K = f / 12 for heavy hex nuts
  // More accurate would account for thread pitch, but this is a good approximation
  return f / 12;
}

/**
 * Calculate bolt tension (clamp load) from torque
 * @param torqueFtLbs - Torque in foot-pounds
 * @param studSize - Stud size string (e.g., "1-1/4")
 * @param frictionCoeff - Coefficient of friction (f)
 * @returns Clamp load in pounds, or null if calculation fails
 */
export function calculateClampLoad(
  torqueFtLbs: number,
  studSize: string,
  frictionCoeff: number
): number | null {
  if (!torqueFtLbs || !studSize || !frictionCoeff || frictionCoeff <= 0) {
    return null;
  }

  try {
    const D = studSizeToDecimal(studSize);
    if (isNaN(D) || D <= 0) {
      return null;
    }

    const K = calculateK(frictionCoeff);
    const clampLoad = torqueFtLbs / (K * D);

    // Round to nearest integer
    return Math.round(clampLoad);
  } catch (error) {
    return null;
  }
}

/**
 * Format clamp load with appropriate units
 * @param clampLoad - Clamp load in pounds
 * @returns Formatted string
 */
export function formatClampLoad(clampLoad: number | null): string {
  if (clampLoad === null || isNaN(clampLoad)) {
    return '—';
  }

  if (clampLoad >= 1000000) {
    return `${(clampLoad / 1000000).toFixed(2)}M lbs`;
  } else if (clampLoad >= 1000) {
    return `${(clampLoad / 1000).toFixed(1)}k lbs`;
  } else {
    return `${clampLoad.toLocaleString()} lbs`;
  }
}
