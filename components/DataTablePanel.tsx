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
    <div className="bg-white rounded-lg shadow-md p-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex justify-between items-center text-left"
        aria-expanded={isExpanded}
      >
        <h2 className="text-xl font-bold text-gray-900">
          View Data Table
        </h2>
        <span className="text-gray-500">
          {isExpanded ? '▼' : '▶'}
        </span>
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-4">
          <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded">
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
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-700">
                    Stud Size
                  </th>
                  {lubricants.map((lubricant) => (
                    <th
                      key={lubricant.key}
                      className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-700"
                    >
                      <div>{lubricant.display}</div>
                      <div className="text-xs font-normal text-gray-500">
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
                    <tr key={studSize.key} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-3 py-2 font-semibold text-gray-900">
                        {studSize.display}
                      </td>
                      {lubricants.map((lubricant) => {
                        const torqueValue = studData?.[lubricant.key];
                        return (
                          <td
                            key={lubricant.key}
                            className="border border-gray-300 px-3 py-2 text-gray-700"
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
