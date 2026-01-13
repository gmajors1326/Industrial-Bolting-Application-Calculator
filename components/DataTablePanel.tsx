'use client';

import { useState } from 'react';
import { StudSize, Lubricant, TorqueTableData } from '@/lib/schema';
import { formatTorque } from '@/lib/format';

interface DataTablePanelProps {
  studSizes: StudSize[];
  lubricants: Lubricant[];
  torqueTable: TorqueTableData;
}

export default function DataTablePanel({
  studSizes,
  lubricants,
  torqueTable,
}: DataTablePanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex justify-between items-center text-left px-4 py-3 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 active:bg-gray-200 dark:active:bg-gray-500 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
        aria-expanded={isExpanded}
      >
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          View Data Table
        </h2>
        <span className="text-gray-600 dark:text-gray-300 text-lg">
          {isExpanded ? '▼' : '▶'}
        </span>
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-4">
          <div className="text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-3 rounded">
            <p>
              <span className="font-semibold">Source:</span> {torqueTable.source}
            </p>
            <p>
              <span className="font-semibold">Yield %:</span> {torqueTable.yieldPercent}%
            </p>
            {torqueTable.notes && (
              <p className="mt-1">
                <span className="font-semibold">Notes:</span> {torqueTable.notes}
              </p>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left font-semibold text-gray-700 dark:text-white">
                    Stud Size
                  </th>
                  {lubricants.map((lubricant) => (
                    <th
                      key={lubricant.key}
                      className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left font-semibold text-gray-700 dark:text-white"
                    >
                      <div>{lubricant.display}</div>
                      <div className="text-xs font-normal text-gray-500 dark:text-gray-400">
                        f = {lubricant.f.toFixed(3)}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {studSizes.map((studSize) => {
                  const studData = torqueTable.data[studSize.key];
                  return (
                    <tr key={studSize.key} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 font-semibold text-gray-900 dark:text-white">
                        {studSize.display}
                      </td>
                      {lubricants.map((lubricant) => {
                        const torqueValue = studData?.[lubricant.key];
                        return (
                          <td
                            key={lubricant.key}
                            className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-300"
                          >
                            {torqueValue !== undefined
                              ? formatTorque(torqueValue, 'ft-lbs', 0)
                              : '—'}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
