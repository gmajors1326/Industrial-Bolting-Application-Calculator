'use client';

import { TtCardData } from '@/lib/schema';
import { getStudSizeKeys, getStudData, getAvailableLubricants } from '@/lib/ttCard';
import { getLubricantDisplayName } from '@/lib/lubricantNames';

interface TtCardInputsPanelProps {
  ttCardData: TtCardData;
  selectedStudSize: string;
  onStudSizeChange: (studSize: string) => void;
  selectedLubricant: string;
  onLubricantChange: (lubricant: string) => void;
  yieldPercent: number;
  onYieldPercentChange: (percent: number) => void;
}

export default function TtCardInputsPanel({
  ttCardData,
  selectedStudSize,
  onStudSizeChange,
  selectedLubricant,
  onLubricantChange,
  yieldPercent,
  onYieldPercentChange,
}: TtCardInputsPanelProps) {
  const studSizeKeys = getStudSizeKeys(ttCardData);
  const studData = getStudData(ttCardData, selectedStudSize);
  const availableLubricants = getAvailableLubricants(studData);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 border-b pb-2">
        Input Parameters
      </h2>

      <div>
        <label
          htmlFor="tt-stud-size"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Stud Size
        </label>
        <select
          id="tt-stud-size"
          value={selectedStudSize}
          onChange={(e) => onStudSizeChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
        >
          {studSizeKeys.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      {studData && (
        <>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nut Size Across Flats
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-600 mb-1">Regular Hex</div>
                <div className="text-lg font-bold text-gray-900">
                  {studData.nutAcrossFlats.regularHex}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-600 mb-1">Heavy Hex</div>
                <div className="text-lg font-bold text-gray-900">
                  {studData.nutAcrossFlats.heavyHex}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Quinn Titan Tool Model (Low Profile)
            </label>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="text-lg font-bold text-blue-900">
                {studData.toolModel}
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="tt-yield-percent"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Target Yield %
            </label>
            <div className="flex items-center gap-2">
              <input
                id="tt-yield-percent"
                type="number"
                min="10"
                max="100"
                step="1"
                value={yieldPercent}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  if (!isNaN(value) && value >= 10 && value <= 100) {
                    onYieldPercentChange(value);
                  }
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 flex-1"
              />
              <span className="text-gray-600 font-medium">%</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Common values: 50% (standard), 75% (high engagement), 90% (maximum)
            </p>
          </div>

          {availableLubricants.length > 0 ? (
            <div>
              <label
                htmlFor="tt-lubricant"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Lubricant Type
              </label>
              <select
                id="tt-lubricant"
                value={selectedLubricant}
                onChange={(e) => onLubricantChange(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
              >
                {availableLubricants.map((lub) => (
                  <option key={lub.key} value={lub.key}>
                    {getLubricantDisplayName(lub.key)} (f = {lub.f.toFixed(3)})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 text-sm font-semibold">
                {studData.notes || 'Torque table not captured for this stud size yet.'}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
