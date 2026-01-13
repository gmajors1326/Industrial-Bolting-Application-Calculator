'use client';

import { useState, useMemo, useEffect } from 'react';
import { TtCardData } from '@/lib/schema';
import { getStudSizeKeys, getStudData, getAvailableLubricants, getTorqueForLubricant } from '@/lib/ttCard';
import { getLubricantDisplayName } from '@/lib/lubricantNames';
import { formatTorque } from '@/lib/format';
import { ftLbsToNm } from '@/lib/units';
import { calculateClampLoad, formatClampLoad } from '@/lib/tension';

interface TtCardUnifiedProps {
  ttCardData: TtCardData;
}

export default function TtCardUnified({ ttCardData }: TtCardUnifiedProps) {
  const studSizeKeys = getStudSizeKeys(ttCardData);
  const [selectedStudSize, setSelectedStudSize] = useState(
    studSizeKeys[0] || ''
  );

  const studData = useMemo(
    () => getStudData(ttCardData, selectedStudSize),
    [ttCardData, selectedStudSize]
  );

  const availableLubricants = useMemo(
    () => getAvailableLubricants(studData),
    [studData]
  );

  const [selectedLubricant, setSelectedLubricant] = useState(() => {
    const initialStudData = getStudData(ttCardData, studSizeKeys[0] || '');
    const initialLubricants = getAvailableLubricants(initialStudData);
    return initialLubricants.length > 0 ? initialLubricants[0].key : '';
  });
  const [yieldPercent, setYieldPercent] = useState(50);

  // Update selected lubricant when stud size changes
  useEffect(() => {
    if (availableLubricants.length > 0) {
      const currentLubExists = availableLubricants.some(
        (l) => l.key === selectedLubricant
      );
      if (!currentLubExists) {
        setSelectedLubricant(availableLubricants[0].key);
      }
    } else {
      setSelectedLubricant('');
    }
  }, [availableLubricants, selectedLubricant]);

  const selectedTorqueFtLbs = studData
    ? getTorqueForLubricant(studData, selectedLubricant, yieldPercent)
    : null;
  const selectedTorqueNm =
    selectedTorqueFtLbs !== null ? ftLbsToNm(selectedTorqueFtLbs) : null;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">QUINN TITAN TOOLS</h1>
            <p className="text-blue-100 text-lg italic">
              Superior Bolting Solutions, Superior Service
            </p>
            <p className="text-2xl font-bold mt-2">TORQUE CALCULATOR</p>
          </div>
          <div className="text-right text-sm text-blue-100">
            <div>B7 STUD</div>
            <div className="font-bold text-lg">{yieldPercent}% YIELD STRENGTH</div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Stud Size, Nut Sizes, Tool Model */}
        <div className="lg:col-span-1 space-y-6">
          {/* Stud Size Selection */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg -mx-6 -mt-6 mb-4">
              <h2 className="text-lg font-bold">STUD SIZE</h2>
            </div>
            <div className="relative">
              <div className="absolute left-2 top-1/2 -translate-y-1/2 text-blue-600 text-2xl pointer-events-none z-10">
                ◀
              </div>
              <select
                value={selectedStudSize}
                onChange={(e) => {
                  const newSize = e.target.value;
                  setSelectedStudSize(newSize);
                }}
                className="w-full px-10 py-4 border-2 border-blue-600 dark:border-blue-400 rounded-lg text-xl font-bold text-center bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none cursor-pointer"
              >
                {studSizeKeys.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-600 text-2xl pointer-events-none z-10">
                ▶
              </div>
            </div>
            <div className="mt-4 bg-blue-50 border-2 border-blue-200 rounded-lg p-3 text-center">
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Yield Strength</div>
              <input
                type="number"
                min="10"
                max="100"
                step="1"
                value={yieldPercent}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  if (!isNaN(value) && value >= 10 && value <= 100) {
                    setYieldPercent(value);
                  }
                }}
                className="text-xl font-bold text-blue-900 dark:text-blue-200 bg-transparent border-none text-center w-20 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              />
              <span className="text-xl font-bold text-blue-900 dark:text-blue-200">%</span>
            </div>
          </div>

          {/* Nut Size Across Flats */}
          {studData ? (
            <>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg -mx-6 -mt-6 mb-4">
                  <h2 className="text-lg font-bold text-white">NUT SIZE ACROSS FLAT</h2>
                </div>
                <div className="space-y-4">
                  <div className="bg-pink-50 border-2 border-pink-200 rounded-lg p-4">
                    <div className="text-sm font-semibold text-gray-700 dark:text-white mb-2">
                      REGULAR HEX SIZE
                    </div>
                    <div className="bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg p-3 text-center text-gray-900 dark:text-white">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {studData.nutAcrossFlats?.regularHex || '—'}
                      </div>
                    </div>
                  </div>
                  <div className="bg-pink-50 border-2 border-pink-200 rounded-lg p-4">
                    <div className="text-sm font-semibold text-gray-700 dark:text-white mb-2">
                      HEAVY HEX SIZE
                    </div>
                    <div className="bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg p-3 text-center text-gray-900 dark:text-white">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {studData.nutAcrossFlats?.heavyHex || '—'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tool Model */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg -mx-6 -mt-6 mb-4">
                  <h2 className="text-lg font-bold">QUINN TITAN TOOL MODEL</h2>
                </div>
                <div className="bg-pink-50 border-2 border-pink-200 rounded-lg p-4">
                  <div className="bg-white border-2 border-gray-300 rounded-lg p-3 text-center mb-2">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {studData.toolModel || '—'}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-gray-700 dark:text-white text-center">
                    LOW PROFILE TOOL
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 text-sm font-semibold">
                No data available for selected stud size.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Torque Values Table */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg -mx-6 -mt-6 mb-6">
              <h2 className="text-lg font-bold">QUINN TITAN TOOLS LUBRICANT*</h2>
            </div>

            {!studData || availableLubricants.length === 0 ? (
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-center">
                <p className="text-yellow-800 font-semibold text-lg">
                  {studData?.notes ||
                    'Torque table not captured for this stud size yet.'}
                </p>
              </div>
            ) : (
              <>
                {/* Lubricant Selection */}
                <div className="mb-6">
                  <label
                    htmlFor="lubricant-select"
                    className="block text-sm font-semibold text-gray-700 dark:text-white mb-2"
                  >
                    Select Lubricant:
                  </label>
                  <select
                    id="lubricant-select"
                    value={selectedLubricant}
                    onChange={(e) => setSelectedLubricant(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg"
                  >
                    {availableLubricants.map((lub) => (
                      <option key={lub.key} value={lub.key}>
                        {getLubricantDisplayName(lub.key)} (f = {lub.f.toFixed(3)})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Torque Value Display */}
                {selectedTorqueFtLbs !== null && (
                  <div className="space-y-4 mb-6">
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                          Selected Lubricant: {getLubricantDisplayName(selectedLubricant)}
                        </div>
                        <div className="text-4xl font-bold text-blue-900 dark:text-blue-200 mb-2">
                          {formatTorque(selectedTorqueFtLbs, 'ft-lbs', 0)}
                        </div>
                        <div className="text-xl text-gray-700 dark:text-white">
                          {formatTorque(selectedTorqueNm!, 'N·m', 1)}
                        </div>
                        {studData.torquesByLubricant?.[selectedLubricant] && (
                          <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                            Coefficient of Friction: f ={' '}
                            {studData.torquesByLubricant[selectedLubricant].f.toFixed(3)}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Clamp Load */}
                    {(() => {
                      const studSizeClean = selectedStudSize.replace(/["\\]/g, '');
                      const clampLoad = studData.torquesByLubricant?.[selectedLubricant]
                        ? calculateClampLoad(
                            selectedTorqueFtLbs,
                            studSizeClean,
                            studData.torquesByLubricant[selectedLubricant].f
                          )
                        : null;
                      
                      return clampLoad !== null ? (
                        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                          <div className="text-center">
                            <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                              Bolt Tension (Clamp Load)
                            </div>
                            <div className="text-2xl font-bold text-green-900 dark:text-green-200">
                              {formatClampLoad(clampLoad)}
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                              Calculated from torque using friction coefficient
                            </p>
                          </div>
                        </div>
                      ) : null;
                    })()}
                  </div>
                )}

                {/* Full Torque Table */}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100 dark:bg-gray-700">
                        <th className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-bold text-gray-900 dark:text-white">
                          Lubricant
                        </th>
                        <th className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-bold text-gray-900 dark:text-white">
                          f
                        </th>
                        <th className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-bold text-gray-900 dark:text-white">
                          Torque (ft-lbs)
                        </th>
                        <th className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-bold text-gray-900 dark:text-white">
                          Torque (N·m)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {availableLubricants.map((lub, index) => {
                        // Scale torque based on yield percentage
                        const baseYield = studData?.yieldPercent || 50;
                        const scaleFactor = yieldPercent / baseYield;
                        const torqueFtLbs = Math.round(lub.torqueFtLbs * scaleFactor);
                        const torqueNm = ftLbsToNm(torqueFtLbs);
                        const isSelected = lub.key === selectedLubricant;
                        return (
                          <tr
                            key={lub.key}
                            onClick={() => setSelectedLubricant(lub.key)}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-blue-100 dark:bg-blue-900 font-bold'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                            }`}
                          >
                            <td className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-900 dark:text-white">
                              {getLubricantDisplayName(lub.key)}
                            </td>
                            <td className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-center text-gray-700 dark:text-gray-300">
                              {lub.f.toFixed(3)}
                            </td>
                            <td className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-semibold text-gray-900 dark:text-white">
                              {formatTorque(torqueFtLbs, 'ft-lbs', 0)}
                            </td>
                            <td className="border-2 border-gray-300 dark:border-gray-600 px-4 py-3 text-center text-gray-700 dark:text-gray-300">
                              {formatTorque(torqueNm, 'N·m', 1)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 text-xs text-gray-600 space-y-2">
                  <p>
                    <strong>NOTE:</strong> "f" represents coefficient of friction.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded p-3">
                    <p className="font-semibold mb-2 text-blue-900">
                      QUINN TITAN TOOLS LUBRICANTS - Temperature Limits:
                    </p>
                    <ul className="space-y-1 text-blue-800">
                      <li>Moly Paste, temp limit 700°F</li>
                      <li>Anti-Seize, heavy duty, temp limit 2400°F</li>
                      <li>Copper Anti-Seize, high purity, temp limit 1800°F</li>
                      <li>Nickel Anti-Seize, high purity, temp limit 2600°F</li>
                      <li>Copper-Graphite Anti-Seize, temp limit 1800°F</li>
                    </ul>
                    <p className="mt-2 text-blue-900">
                      <strong>*</strong> Consult with QTT to select the best lubricant
                      for your application.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Assumptions and Notes */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Torque Value Based On:</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
          <li>UNC-8 thread pitch</li>
          <li>Heavy hex nut</li>
          <li>Lubricant applied to threads and faces</li>
          <li>Base values for 50% yield strength (scaled to {yieldPercent}% for proper engagement)</li>
        </ul>
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm font-semibold mb-2">
            ⚠️ Calculations based on actual and laboratory conditions. Various factors
            and conditions may affect the values suggested. Consult bolt manufacturer
            for recommended torque values.
          </p>
          <p className="text-yellow-800 text-sm">
            <strong>NOTE:</strong> Loosening torque will vary due to a variety of
            conditions. Rust and water corrosion requires up to 2 times the
            tightening force for loosening. Chemical and sea water corrosion requires
            up to 2 1/2 times the tightening force for loosening. Heat corrosion
            requires up to 3 times the tightening force for loosening.
          </p>
        </div>
      </div>

      {/* Data Source */}
      <div className="bg-gray-50 rounded-lg p-4 text-xs text-gray-600">
        <div className="flex justify-between items-center">
          <div>
            <span className="font-semibold">Source:</span> {ttCardData.source} |{' '}
            <span className="font-semibold">Brand:</span> {ttCardData.meta.brand} |{' '}
            <span className="font-semibold">Stud Material:</span>{' '}
            {ttCardData.meta.studMaterial}
          </div>
          <div>
            {studData?.yieldPercent && (
              <span>
                <span className="font-semibold">Yield:</span> {studData.yieldPercent}%
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
