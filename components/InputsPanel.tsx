'use client';

import { StudSize, Lubricant } from '@/lib/schema';
import { getNutSizes } from '@/lib/nutSizes';

interface InputsPanelProps {
  studSizes: StudSize[];
  lubricants: Lubricant[];
  selectedStudSize: string;
  selectedLubricant: string;
  yieldPercent: number;
  onStudSizeChange: (key: string) => void;
  onLubricantChange: (key: string) => void;
  onYieldPercentChange: (percent: number) => void;
}

export default function InputsPanel({
  studSizes,
  lubricants,
  selectedStudSize,
  selectedLubricant,
  yieldPercent,
  onStudSizeChange,
  onLubricantChange,
  onYieldPercentChange,
}: InputsPanelProps) {
  const selectedLubricantData = lubricants.find(
    (l) => l.key === selectedLubricant
  );
  const nutSizes = getNutSizes(selectedStudSize);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-600">
        Input Parameters
      </h2>

      <div>
        <label
          htmlFor="stud-size"
          className="block text-sm font-semibold text-gray-700 dark:text-white mb-2"
        >
          Bolt/Stud Size
        </label>
        <select
          id="stud-size"
          value={selectedStudSize}
          onChange={(e) => onStudSizeChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          {studSizes.map((size) => (
            <option key={size.key} value={size.key}>
              {size.display}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">
          Select the bolt or stud diameter size
        </p>
      </div>

      {nutSizes && (
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-white mb-2">
            Nut Size Across Flats
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
              <div className="text-xs text-gray-600 dark:text-gray-300 mb-1">Regular Hex</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">
                {nutSizes.regularHex}
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
              <div className="text-xs text-gray-600 dark:text-gray-300 mb-1">Heavy Hex</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">
                {nutSizes.heavyHex}
              </div>
            </div>
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="yield-percent"
          className="block text-sm font-semibold text-gray-700 dark:text-white mb-2"
        >
          Target Yield %
        </label>
        <div className="flex items-center gap-2">
          <input
            id="yield-percent"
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
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white flex-1"
          />
          <span className="text-gray-600 dark:text-gray-300 font-medium">%</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Common values: 50% (standard), 75% (high engagement), 90% (maximum)
        </p>
      </div>

      <div>
        <label
          htmlFor="lubricant"
          className="block text-sm font-semibold text-gray-700 dark:text-white mb-2"
        >
          Lubricant Type
        </label>
        <select
          id="lubricant"
          value={selectedLubricant}
          onChange={(e) => onLubricantChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          {lubricants.map((lubricant) => (
            <option key={lubricant.key} value={lubricant.key}>
              {lubricant.display}
            </option>
          ))}
        </select>
      </div>

      {selectedLubricantData && (
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-white">
              Coefficient of Friction (f):
            </span>
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              {selectedLubricantData.f.toFixed(3)}
            </span>
          </div>
          {selectedLubricantData.tempLimitF && (
            <div className="flex justify-between items-center pt-2 border-t border-gray-300 dark:border-gray-600">
              <span className="text-sm font-semibold text-gray-700 dark:text-white">
                Temperature Limit:
              </span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">
                {selectedLubricantData.tempLimitF.toLocaleString()}°F
              </span>
            </div>
          )}
          {selectedLubricantData.description && (
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
              {selectedLubricantData.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
