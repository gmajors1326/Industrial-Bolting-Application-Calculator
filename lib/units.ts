/**
 * Unit conversion utilities for torque values
 * 
 * Conversion factors:
 * 1 ft-lb = 1.3558179483314004 N·m
 * 1 N·m = 0.7375621492772654 ft-lb
 */

const FT_LB_TO_NM = 1.3558179483314004;
const NM_TO_FT_LB = 0.7375621492772654;

/**
 * Convert torque from ft-lbs to N·m
 * @param ftLbs - Torque value in foot-pounds
 * @param decimals - Number of decimal places (default: 1)
 * @returns Torque value in Newton-meters, rounded
 */
export function ftLbsToNm(ftLbs: number, decimals: number = 1): number {
  if (isNaN(ftLbs) || !isFinite(ftLbs)) {
    return 0;
  }
  const nm = ftLbs * FT_LB_TO_NM;
  return roundToDecimals(nm, decimals);
}

/**
 * Convert torque from N·m to ft-lbs
 * @param nm - Torque value in Newton-meters
 * @param decimals - Number of decimal places (default: 1)
 * @returns Torque value in foot-pounds, rounded
 */
export function nmToFtLbs(nm: number, decimals: number = 1): number {
  if (isNaN(nm) || !isFinite(nm)) {
    return 0;
  }
  const ftLbs = nm * NM_TO_FT_LB;
  return roundToDecimals(ftLbs, decimals);
}

/**
 * Round a number to specified decimal places
 * @param value - Number to round
 * @param decimals - Number of decimal places
 * @returns Rounded number
 */
function roundToDecimals(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
