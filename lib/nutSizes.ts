/**
 * Nut size lookup for industrial heavy hex and regular hex nuts
 * Based on standard ASME B18.2.2 specifications
 */

export interface NutSizes {
  regularHex: string;
  heavyHex: string;
}

/**
 * Maps stud/bolt size to corresponding nut sizes (across flats)
 * Returns null if stud size is not found
 */
export function getNutSizes(studSize: string): NutSizes | null {
  // Map stud sizes (without quotes) to nut sizes
  const nutSizeMap: Record<string, NutSizes> = {
    '3/4': {
      regularHex: '1-1/8"',
      heavyHex: '1-1/4"',
    },
    '7/8': {
      regularHex: '1-5/16"',
      heavyHex: '1-7/16"',
    },
    '1': {
      regularHex: '1-1/2"',
      heavyHex: '1-5/8"',
    },
    '1-1/8': {
      regularHex: '1-11/16"',
      heavyHex: '1-13/16"',
    },
    '1-1/4': {
      regularHex: '1-7/8"',
      heavyHex: '2"',
    },
    '1-3/8': {
      regularHex: '2-1/16"',
      heavyHex: '2-1/4"',
    },
    '1-1/2': {
      regularHex: '2-1/4"',
      heavyHex: '2-1/2"',
    },
    '1-5/8': {
      regularHex: '2-7/16"',
      heavyHex: '2-3/4"',
    },
    '1-3/4': {
      regularHex: '2-5/8"',
      heavyHex: '3"',
    },
    '1-7/8': {
      regularHex: '2-13/16"',
      heavyHex: '3-1/8"',
    },
    '2': {
      regularHex: '3"',
      heavyHex: '3-1/4"',
    },
    '2-1/8': {
      regularHex: '3-3/16"',
      heavyHex: '3-7/16"',
    },
    '2-1/4': {
      regularHex: '3-3/8"',
      heavyHex: '3-5/8"',
    },
    '2-3/8': {
      regularHex: '3-9/16"',
      heavyHex: '3-13/16"',
    },
    '2-1/2': {
      regularHex: '3-3/4"',
      heavyHex: '4"',
    },
    '2-3/4': {
      regularHex: '4-1/8"',
      heavyHex: '4-3/8"',
    },
    '3': {
      regularHex: '4-1/2"',
      heavyHex: '4-7/8"',
    },
    '3-1/4': {
      regularHex: '4-7/8"',
      heavyHex: '5-1/4"',
    },
    '3-1/2': {
      regularHex: '5-1/4"',
      heavyHex: '5-5/8"',
    },
    '3-3/4': {
      regularHex: '5-5/8"',
      heavyHex: '6"',
    },
    '4': {
      regularHex: '6"',
      heavyHex: '6-1/2"',
    },
    '4-1/4': {
      regularHex: '6-3/8"',
      heavyHex: '6-7/8"',
    },
    '4-1/2': {
      regularHex: '6-7/8"',
      heavyHex: '7-1/4"',
    },
  };

  return nutSizeMap[studSize] || null;
}
