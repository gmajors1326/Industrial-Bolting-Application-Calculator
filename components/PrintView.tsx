'use client';

import { StudSize, Lubricant } from '@/lib/schema';
import { formatClampLoad } from '@/lib/tension';
import { getNutSizes } from '@/lib/nutSizes';

interface PrintViewProps {
  studSize: StudSize | null;
  lubricant: Lubricant | null;
  torqueFtLbs: number | null;
  torqueNm: number | null;
  clampLoad: number | null;
  yieldPercent: number;
  source: string;
  timestamp: string;
}

export default function PrintView({
  studSize,
  lubricant,
  torqueFtLbs,
  torqueNm,
  clampLoad,
  yieldPercent,
  source,
  timestamp,
}: PrintViewProps) {
  const nutSizes = studSize ? getNutSizes(studSize.key) : null;

  return (
    <div className="print-view bg-white p-8 max-w-4xl mx-auto">
      <style jsx>{`
        @media print {
          .no-print {
            display: none !important;
          }
          .print-view {
            padding: 0;
            max-width: 100%;
          }
          body {
            background: white;
          }
        }
      `}</style>

      <div className="border-2 border-gray-900 p-6 space-y-4">
        {/* Header */}
        <div className="text-center border-b-2 border-gray-900 pb-4">
          <h1 className="text-3xl font-bold mb-2">THE TORQ KING</h1>
          <p className="text-lg">Torque Calculation Results</p>
          <p className="text-sm text-gray-600 mt-1">{timestamp}</p>
        </div>

        {/* Input Parameters */}
        <div className="border border-gray-600 p-4">
          <h2 className="font-bold text-lg mb-3 border-b border-gray-600 pb-1">
            INPUT PARAMETERS
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-semibold">Bolt/Stud Size:</span>{' '}
              {studSize?.display || '—'}
            </div>
            <div>
              <span className="font-semibold">Yield %:</span> {yieldPercent}%
            </div>
            {nutSizes && (
              <>
                <div>
                  <span className="font-semibold">Regular Hex Nut:</span>{' '}
                  {nutSizes.regularHex}
                </div>
                <div>
                  <span className="font-semibold">Heavy Hex Nut:</span>{' '}
                  {nutSizes.heavyHex}
                </div>
              </>
            )}
            <div>
              <span className="font-semibold">Lubricant:</span>{' '}
              {lubricant?.display || '—'}
            </div>
            {lubricant && (
              <div>
                <span className="font-semibold">Coefficient of Friction (f):</span>{' '}
                {lubricant.f.toFixed(3)}
              </div>
            )}
            {lubricant?.tempLimitF && (
              <div className="col-span-2">
                <span className="font-semibold">Temperature Limit:</span>{' '}
                {lubricant.tempLimitF.toLocaleString()}°F
                {lubricant.description && ` (${lubricant.description})`}
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {torqueFtLbs !== null && (
          <div className="border-2 border-gray-900 p-4 bg-gray-50">
            <h2 className="font-bold text-lg mb-3 border-b border-gray-900 pb-1">
              CALCULATED RESULTS
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-lg">
                <span className="font-semibold">Torque (ft-lbs):</span>
                <span className="font-bold text-2xl">{torqueFtLbs.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span className="font-semibold">Torque (N·m):</span>
                <span className="font-bold text-xl">
                  {torqueNm?.toLocaleString('en-US', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  }) || '—'}
                </span>
              </div>
              {clampLoad !== null && (
                <div className="flex justify-between items-center text-lg border-t border-gray-600 pt-3 mt-3">
                  <span className="font-semibold">Bolt Tension (Clamp Load):</span>
                  <span className="font-bold text-xl text-green-900">
                    {formatClampLoad(clampLoad)}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Assumptions */}
        <div className="border border-gray-600 p-4 text-xs">
          <h3 className="font-bold mb-2">ASSUMPTIONS:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>UNC-8 thread pitch</li>
            <li>Heavy hex nut</li>
            <li>Lubricant applied to threads AND nut faces</li>
            <li>Base values for 50% yield strength (scaled to {yieldPercent}%)</li>
            {clampLoad !== null && (
              <li>Clamp load calculated using simplified torque-tension relationship</li>
            )}
          </ul>
        </div>

        {/* Warning */}
        <div className="border-2 border-yellow-600 bg-yellow-50 p-3 text-xs">
          <p className="font-bold mb-1">⚠️ WARNING:</p>
          <p>
            Always verify against project specs, flange standards, and OEM procedure.
            Values are for reference only.
          </p>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-600 border-t border-gray-600 pt-3">
          <p>Source: {source}</p>
          <p className="mt-1">The Torq King - Bolt Load Calculator</p>
        </div>
      </div>
    </div>
  );
}
