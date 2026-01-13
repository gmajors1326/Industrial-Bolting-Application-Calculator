import { TorqueTableData } from './schema';

/**
 * Get torque value in ft-lbs from the data table
 * 
 * Table-driven lookup with yield percentage scaling.
 * Base values are for 50% yield strength. Other yield percentages
 * are calculated by linear scaling: T_new = T_50 * (yield_new / 50)
 * 
 * @param params - Lookup parameters
 * @param params.studSize - Stud size key (e.g., "1-1/4")
 * @param params.lubricantKey - Lubricant key (e.g., "moly_paste")
 * @param params.yieldPercent - Yield percentage (10-100)
 * @param params.torqueTable - The loaded torque table data
 * @returns Torque value in ft-lbs, or null if not found
 */
export function getTorqueFtLbs(params: {
  studSize: string;
  lubricantKey: string;
  yieldPercent: number;
  torqueTable: TorqueTableData;
}): number | null {
  const { studSize, lubricantKey, yieldPercent, torqueTable } = params;

  // Validate yield percentage range
  if (yieldPercent < 10 || yieldPercent > 100) {
    return null;
  }

  // Validate that table is for 50% yield (base values)
  if (torqueTable.yieldPercent !== 50) {
    return null;
  }

  // Lookup in table
  const studData = torqueTable.data[studSize];
  if (!studData) {
    return null;
  }

  const baseTorqueValue = studData[lubricantKey];
  if (baseTorqueValue === undefined || baseTorqueValue === null) {
    return null;
  }

  // Scale torque based on yield percentage
  // Linear relationship: torque is proportional to yield strength
  const scaleFactor = yieldPercent / 50;
  const scaledTorque = baseTorqueValue * scaleFactor;

  // Round to nearest integer
  return Math.round(scaledTorque);
}
