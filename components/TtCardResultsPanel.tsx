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
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 border-b pb-2">
        Results
      </h2>

      {!hasTorqueData ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600 text-sm">
            Select a stud size with available torque data to see results.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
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

          {selectedLubricantData && (
            <div className="border-t pt-4 space-y-2">
              <h3 className="text-sm font-semibold text-gray-700">
                Coefficient of Friction
              </h3>
              <div className="text-lg font-bold text-gray-900">
                f = {selectedLubricantData.f.toFixed(3)}
              </div>
            </div>
          )}
        </>
      )}

      <div className="border-t pt-4 space-y-2">
        <h3 className="text-sm font-semibold text-gray-700">Data Source</h3>
        <div className="text-xs text-gray-600 space-y-1">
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
