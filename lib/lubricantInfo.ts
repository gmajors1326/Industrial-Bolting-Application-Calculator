import { Lubricant } from './schema';

/**
 * Get temperature limit display string for a lubricant
 * @param lubricant - Lubricant object
 * @returns Formatted temperature limit string or null
 */
export function getTemperatureLimit(lubricant: Lubricant | null): string | null {
  if (!lubricant || !lubricant.tempLimitF) {
    return null;
  }
  return `${lubricant.tempLimitF.toLocaleString()}°F`;
}

/**
 * Get full lubricant description with temperature limit
 * @param lubricant - Lubricant object
 * @returns Full description string
 */
export function getLubricantDescription(lubricant: Lubricant | null): string | null {
  if (!lubricant) {
    return null;
  }
  
  if (lubricant.description) {
    return lubricant.description;
  }
  
  if (lubricant.tempLimitF) {
    return `Temperature limit: ${lubricant.tempLimitF.toLocaleString()}°F`;
  }
  
  return null;
}
