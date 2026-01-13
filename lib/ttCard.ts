import { TtCardData } from './schema';

/**
 * Get all available stud size keys from TT Card data
 * @param ttCardData - The TT Card data object
 * @returns Array of stud size keys (e.g., ["3/4\"", "2-1/2\""])
 */
export function getStudSizeKeys(ttCardData: TtCardData): string[] {
  return Object.keys(ttCardData.studSizes);
}

/**
 * Get stud size data for a specific stud size
 * @param ttCardData - The TT Card data object
 * @param studSize - Stud size key (e.g., "3/4\"")
 * @returns Stud size data or null if not found
 */
export function getStudData(
  ttCardData: TtCardData,
  studSize: string
): TtCardData['studSizes'][string] | null {
  return ttCardData.studSizes[studSize] || null;
}

/**
 * Get available lubricants for a stud size
 * @param studData - Stud size data
 * @returns Array of lubricant keys with their data, or empty array if no torque table
 */
export function getAvailableLubricants(studData: TtCardData['studSizes'][string] | null) {
  if (!studData || !studData.torquesByLubricant) {
    return [];
  }

  return Object.entries(studData.torquesByLubricant).map(([key, value]) => ({
    key,
    f: value.f,
    torqueFtLbs: value.torqueFtLbs,
  }));
}

/**
 * Get torque value for a specific stud size and lubricant
 * @param studData - Stud size data
 * @param lubricantKey - Lubricant key
 * @param yieldPercent - Yield percentage (defaults to 50, or uses studData.yieldPercent)
 * @returns Torque value in ft-lbs, or null if not found
 */
export function getTorqueForLubricant(
  studData: TtCardData['studSizes'][string] | null,
  lubricantKey: string,
  yieldPercent?: number
): number | null {
  if (!studData || !studData.torquesByLubricant) {
    return null;
  }

  const entry = studData.torquesByLubricant[lubricantKey];
  if (!entry) {
    return null;
  }

  // Base torque is for 50% yield (or the yieldPercent in studData if specified)
  const baseYield = studData.yieldPercent || 50;
  const targetYield = yieldPercent !== undefined ? yieldPercent : baseYield;

  // Scale torque based on yield percentage (linear relationship)
  const scaleFactor = targetYield / baseYield;
  const scaledTorque = entry.torqueFtLbs * scaleFactor;

  // Round to nearest integer
  return Math.round(scaledTorque);
}
