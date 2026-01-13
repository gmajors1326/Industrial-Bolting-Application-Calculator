'use client';

import { formatTorque } from '@/lib/format';
import { ftLbsToNm } from '@/lib/units';
import { Lubricant } from '@/lib/schema';
import { calculateClampLoad, formatClampLoad } from '@/lib/tension';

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
  
  const clampLoad = torqueFtLbs && lubricant
    ? calculateClampLoad(torqueFtLbs, studSize, lubricant.f)
    : null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 border-b pb-2">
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
            <div className="bg-gray-100 rounded-lg p-4 border-2 border-gray-300">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Bolt/Stud Size:
                </span>
                <span className="text-2xl font-bold text-gray-900">
                  {studSize}
                </span>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700">
                  Torque Value (ft-lbs):
                </span>
                <span className="text-2xl font-bold text-blue-900">
                  {formatTorque(torqueFtLbs, 'ft-lbs', 0)}
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700">
                  Torque Value (N·m):
                </span>
                <span className="text-xl font-bold text-gray-900">
                  {formatTorque(torqueNm!, 'N·m', 1)}
                </span>
              </div>
            </div>

            {clampLoad !== null && (
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-semibold text-gray-700">
                    Bolt Tension (Clamp Load):
                  </span>
                  <span className="text-xl font-bold text-green-900">
                    {formatClampLoad(clampLoad)}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Calculated from torque using friction coefficient
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onCopyResults}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Copy Results
            </button>
            {onPrint && (
              <button
                onClick={onPrint}
                className="bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Print View
              </button>
            )}
          </div>
        </>
      )}

      <div className="border-t pt-4 space-y-2">
        <h3 className="text-sm font-semibold text-gray-700">Trace Information</h3>
        <div className="text-xs text-gray-600 space-y-1">
          <div>
            <span className="font-semibold">Bolt/Stud Size:</span> {studSize}
          </div>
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
