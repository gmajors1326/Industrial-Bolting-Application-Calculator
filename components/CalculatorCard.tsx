'use client';

import { useState, useMemo } from 'react';
import { StudSize, Lubricant, TorqueTableData } from '@/lib/schema';
import { getTorqueFtLbs } from '@/lib/torque';
import { ftLbsToNm } from '@/lib/units';
import { formatTorque } from '@/lib/format';
import { calculateClampLoad, formatClampLoad } from '@/lib/tension';
import { getNutSizes } from '@/lib/nutSizes';
import InputsPanel from './InputsPanel';
import ResultsPanel from './ResultsPanel';
import AssumptionsPanel from './AssumptionsPanel';
import DataTablePanel from './DataTablePanel';
import PrintView from './PrintView';

interface CalculatorCardProps {
  studSizes: StudSize[];
  lubricants: Lubricant[];
  torqueTable: TorqueTableData;
}

export default function CalculatorCard({
  studSizes,
  lubricants,
  torqueTable,
}: CalculatorCardProps) {
  const [selectedStudSize, setSelectedStudSize] = useState(
    studSizes[0]?.key || ''
  );
  const [selectedLubricant, setSelectedLubricant] = useState(
    lubricants[0]?.key || ''
  );
  const [yieldPercent, setYieldPercent] = useState(50);

  const torqueFtLbs = useMemo(() => {
    return getTorqueFtLbs({
      studSize: selectedStudSize,
      lubricantKey: selectedLubricant,
      yieldPercent,
      torqueTable,
    });
  }, [selectedStudSize, selectedLubricant, yieldPercent, torqueTable]);

  const selectedLubricantData = useMemo(() => {
    return lubricants.find((l) => l.key === selectedLubricant) || null;
  }, [lubricants, selectedLubricant]);

  const torqueNm = useMemo(() => {
    return torqueFtLbs !== null ? ftLbsToNm(torqueFtLbs) : null;
  }, [torqueFtLbs]);

  const clampLoad = useMemo(() => {
    return torqueFtLbs && selectedLubricantData
      ? calculateClampLoad(torqueFtLbs, selectedStudSize, selectedLubricantData.f)
      : null;
  }, [torqueFtLbs, selectedStudSize, selectedLubricantData]);

  const selectedStudSizeData = useMemo(() => {
    return studSizes.find((s) => s.key === selectedStudSize) || null;
  }, [studSizes, selectedStudSize]);

  const [showPrintView, setShowPrintView] = useState(false);

  const handleCopyResults = () => {
    if (torqueFtLbs === null) {
      return;
    }

    const torqueNm = ftLbsToNm(torqueFtLbs);
    const studSizeDisplay = studSizes.find((s) => s.key === selectedStudSize)?.display || selectedStudSize;
    const lubricantDisplay = selectedLubricantData?.display || selectedLubricant;
    const fValue = selectedLubricantData?.f || 0;
    const nutSizes = getNutSizes(selectedStudSize);
    const tempLimit = selectedLubricantData?.tempLimitF ? `${selectedLubricantData.tempLimitF}°F` : 'N/A';

    const resultText = `THE TORQ KING RESULTS
========================
Bolt/Stud Size: ${studSizeDisplay}
${nutSizes ? `Regular Hex Nut: ${nutSizes.regularHex}\nHeavy Hex Nut: ${nutSizes.heavyHex}\n` : ''}Lubricant: ${lubricantDisplay}
Coefficient of Friction (f): ${fValue.toFixed(3)}
Temperature Limit: ${tempLimit}
Target Yield: ${yieldPercent}%

Torque Value: ${formatTorque(torqueFtLbs, 'ft-lbs', 0)}
Torque Value: ${formatTorque(torqueNm, 'N·m', 1)}
${clampLoad !== null ? `Bolt Tension (Clamp Load): ${formatClampLoad(clampLoad)}` : ''}

Table Source: ${torqueTable.source}
Base Yield: 50% (scaled to ${yieldPercent}%)

ASSUMPTIONS:
- UNC-8 thread pitch
- Heavy hex nut
- Lubricant applied to threads AND nut faces
- Values scaled from 50% base yield strength

⚠️ Always verify against project specs, flange standards, and OEM procedure.`;

    navigator.clipboard.writeText(resultText).catch((err) => {
      console.error('Failed to copy results:', err);
      alert('Failed to copy results to clipboard');
    });
  };

  const timestamp = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  if (showPrintView) {
    return (
      <>
        <div className="no-print fixed top-4 right-4 z-50">
          <button
            onClick={() => setShowPrintView(false)}
            className="bg-gray-300 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-400 active:bg-gray-500 shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Close Print View
          </button>
        </div>
        <PrintView
          studSize={selectedStudSizeData}
          lubricant={selectedLubricantData}
          torqueFtLbs={torqueFtLbs}
          torqueNm={torqueNm}
          clampLoad={clampLoad}
          yieldPercent={yieldPercent}
          source={torqueTable.source}
          timestamp={timestamp}
        />
      </>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6">
        <div className="space-y-6 order-1">
          <InputsPanel
            studSizes={studSizes}
            lubricants={lubricants}
            selectedStudSize={selectedStudSize}
            selectedLubricant={selectedLubricant}
            yieldPercent={yieldPercent}
            onStudSizeChange={setSelectedStudSize}
            onLubricantChange={setSelectedLubricant}
            onYieldPercentChange={setYieldPercent}
          />
          <div className="hidden lg:block">
            <AssumptionsPanel />
          </div>
        </div>

        <div className="space-y-6 order-2">
          <ResultsPanel
            torqueFtLbs={torqueFtLbs}
            studSize={selectedStudSize}
            lubricant={selectedLubricantData}
            source={torqueTable.source}
            yieldPercent={yieldPercent}
            onCopyResults={handleCopyResults}
            onPrint={() => setShowPrintView(true)}
          />
        </div>
      </div>

      <div className="lg:hidden order-3">
        <AssumptionsPanel />
      </div>

      <DataTablePanel
        studSizes={studSizes}
        lubricants={lubricants}
        torqueTable={torqueTable}
      />
    </div>
  );
}
