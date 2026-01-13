'use client';

import { TtCardData } from '@/lib/schema';
import { getStudData, getTorqueForLubricant } from '@/lib/ttCard';
import { formatTorque } from '@/lib/format';
import { ftLbsToNm } from '@/lib/units';
import { calculateClampLoad, formatClampLoad } from '@/lib/tension';

interface TtCardResultsPanelProps {
  ttCardData: TtCardData;
  selectedStudSize: string;
  selectedLubricant: string;
  yieldPercent: number;
}

export default function TtCardResultsPanel({
  ttCardData,
  selectedStudSize,
  selectedLubricant,
  yieldPercent,
}: TtCardResultsPanelProps) {
  const studData = getStudData(ttCardData, selectedStudSize);
  const torqueFtLbs = studData
    ? getTorqueForLubricant(studData, selectedLubricant, yieldPercent)
    : null;

  const hasTorqueData = torqueFtLbs !== null;
  const torqueNm = hasTorqueData ? ftLbsToNm(torqueFtLbs) : null;

  const selectedLubricantData = studData?.torquesByLubricant?.[selectedLubricant];
  
  // Calculate clamp load
  const studSizeClean = selectedStudSize.replace(/["\\]/g, '');
  const clampLoad = torqueFtLbs && selectedLubricantData
    ? calculateClampLoad(torqueFtLbs, studSizeClean, selectedLubricantData.f)
    : null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-600">
        Results
      </h2>

      {!hasTorqueData ? (
        <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4">
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Select a stud size with available torque data to see results.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4 border border-blue-200 dark:border-blue-700">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-white">
                  Torque Value (ft-lbs):
                </span>
                <span className="text-2xl font-bold text-blue-900 dark:text-blue-200">
                  {formatTorque(torqueFtLbs, 'ft-lbs', 0)}
                </span>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-white">
                  Torque Value (N·m):
                </span>
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatTorque(torqueNm!, 'N·m', 1)}
                </span>
              </div>
            </div>

            {clampLoad !== null && (
              <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-4 border border-green-200 dark:border-green-700">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-semibold text-gray-700 dark:text-white">
                    Bolt Tension (Clamp Load):
                  </span>
                  <span className="text-xl font-bold text-green-900 dark:text-green-200">
                    {formatClampLoad(clampLoad)}
                  </span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                  Calculated from torque using friction coefficient
                </p>
              </div>
            )}
          </div>

          {selectedLubricantData && (
            <div className="border-t border-gray-300 dark:border-gray-600 pt-4 space-y-2">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-white">
                Coefficient of Friction
              </h3>
              <div className="text-lg font-bold text-gray-900 dark:text-white">
                f = {selectedLubricantData.f.toFixed(3)}
              </div>
            </div>
          )}
        </>
      )}

      <div className="border-t border-gray-300 dark:border-gray-600 pt-4 space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-white">Data Source</h3>
        <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
          <div>
            <span className="font-semibold">Source:</span> {ttCardData.source}
          </div>
          <div>
            <span className="font-semibold">Brand:</span> {ttCardData.meta.brand}
          </div>
          <div>
            <span className="font-semibold">Stud Material:</span>{' '}
            {ttCardData.meta.studMaterial}
          </div>
          <div>
            <span className="font-semibold">Yield %:</span> {yieldPercent}%
          </div>
        </div>
      </div>
    </div>
  );
}
