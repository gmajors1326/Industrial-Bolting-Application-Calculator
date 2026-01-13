'use client';

import { formatTorque } from '@/lib/format';
import { ftLbsToNm } from '@/lib/units';
import { Lubricant } from '@/lib/schema';
import { calculateClampLoad, formatClampLoad } from '@/lib/tension';
import { getNutSizes } from '@/lib/nutSizes';

interface ResultsPanelProps {
  torqueFtLbs: number | null;
  studSize: string;
  lubricant: Lubricant | null;
  source: string;
  yieldPercent: number;
  onCopyResults: () => void;
  onPrint?: () => void;
}

export default function ResultsPanel({
  torqueFtLbs,
  studSize,
  lubricant,
  source,
  yieldPercent,
  onCopyResults,
  onPrint,
}: ResultsPanelProps) {
  const torqueNm = torqueFtLbs !== null ? ftLbsToNm(torqueFtLbs) : null;
  const hasError = torqueFtLbs === null;
  const nutSizes = getNutSizes(studSize);
  
  const clampLoad = torqueFtLbs && lubricant
    ? calculateClampLoad(torqueFtLbs, studSize, lubricant.f)
    : null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-600">
        Results
      </h2>

      {hasError ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-semibold">
            No torque value available for this stud size + lubricant combination.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {/* Bolt Size Display */}
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 border-2 border-gray-300 dark:border-gray-600">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-white uppercase tracking-wide">
                  Bolt/Stud Size:
                </span>
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {studSize}
                </span>
              </div>
              {nutSizes && (
                <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-400 dark:border-gray-600">
                  <div>
                    <div className="text-xs text-gray-600 dark:text-gray-300 mb-1">Regular Hex Nut:</div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white">{nutSizes.regularHex}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 dark:text-gray-300 mb-1">Heavy Hex Nut:</div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white">{nutSizes.heavyHex}</div>
                  </div>
                </div>
              )}
            </div>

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

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onCopyResults}
              className="bg-green-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-green-600 active:bg-green-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
            >
              Copy Results
            </button>
            {onPrint && (
              <button
                onClick={onPrint}
                className="bg-blue-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
              >
                Print View
              </button>
            )}
          </div>
        </>
      )}

      <div className="border-t border-gray-300 dark:border-gray-600 pt-4 space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-white">Trace Information</h3>
        <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
          <div>
            <span className="font-semibold">Bolt/Stud Size:</span> {studSize}
          </div>
          {nutSizes && (
            <div>
              <span className="font-semibold">Nut Size (Heavy Hex):</span> {nutSizes.heavyHex}
            </div>
          )}
          {lubricant && (
            <div>
              <span className="font-semibold">Lubricant:</span> {lubricant.display}
            </div>
          )}
          {lubricant && (
            <div>
              <span className="font-semibold">f value:</span> {lubricant.f.toFixed(3)}
            </div>
          )}
          <div>
            <span className="font-semibold">Table Source:</span> {source}
          </div>
          <div>
            <span className="font-semibold">Yield %:</span> {yieldPercent}%
          </div>
        </div>
      </div>
    </div>
  );
}
