/**
 * Lubricant display name mapping
 * Maps lubricant keys to human-readable names
 */
export const LUBRICANT_DISPLAY_NAMES: Record<string, string> = {
  moly_paste: 'Moly Paste',
  anti_seize: 'Anti-Seize',
  copper_anti_seize: 'Copper Anti-Seize',
  nickel_anti_seize: 'Nickel Anti-Seize',
  copper_graphite_anti_seize: 'Copper-Graphite Anti-Seize',
  api_sa2: 'API SA-2',
  machine_oil: 'Machine Oil',
  dry_steel_on_steel: 'Dry Steel on Steel',
};

/**
 * Get display name for a lubricant key
 * @param key - Lubricant key
 * @returns Display name or formatted key if not found
 */
export function getLubricantDisplayName(key: string): string {
  return (
    LUBRICANT_DISPLAY_NAMES[key] ||
    key.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
  );
}
