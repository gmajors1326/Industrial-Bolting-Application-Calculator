'use client';

import { useState, useMemo, useEffect } from 'react';
import { TtCardData } from '@/lib/schema';
import { getStudSizeKeys, getStudData, getAvailableLubricants } from '@/lib/ttCard';
import TtCardInputsPanel from './TtCardInputsPanel';
import TtCardResultsPanel from './TtCardResultsPanel';

interface TtCardCardProps {
  ttCardData: TtCardData;
}

export default function TtCardCard({ ttCardData }: TtCardCardProps) {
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

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h2 className="text-lg font-bold text-blue-900 mb-2">
          TT Torque Card (Digital)
        </h2>
        <p className="text-sm text-blue-800">
          {ttCardData.meta.notes || 'Quinn Titan Tools torque calculator data.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TtCardInputsPanel
          ttCardData={ttCardData}
          selectedStudSize={selectedStudSize}
          onStudSizeChange={setSelectedStudSize}
          selectedLubricant={selectedLubricant}
          onLubricantChange={setSelectedLubricant}
          yieldPercent={yieldPercent}
          onYieldPercentChange={setYieldPercent}
        />

        <TtCardResultsPanel
          ttCardData={ttCardData}
          selectedStudSize={selectedStudSize}
          selectedLubricant={selectedLubricant}
          yieldPercent={yieldPercent}
        />
      </div>
    </div>
  );
}
