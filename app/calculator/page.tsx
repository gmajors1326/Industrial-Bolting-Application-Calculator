import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import CalculatorCard from '@/components/CalculatorCard';
import {
  StudSizesDataSchema,
  LubricantsDataSchema,
  TorqueTableDataSchema,
} from '@/lib/schema';
import studSizesData from '@/data/studSizes.seed.json';
import lubricantsData from '@/data/lubricants.seed.json';
import torqueTableData from '@/data/torqueTable.seed.json';

function loadData() {
  try {
    // Validate data with Zod (fail loudly in dev)
    const studSizes = StudSizesDataSchema.parse(studSizesData);
    const lubricants = LubricantsDataSchema.parse(lubricantsData);
    const torqueTable = TorqueTableDataSchema.parse(torqueTableData);

    return {
      studSizes: studSizes.studSizes,
      lubricants: lubricants.lubricants,
      torqueTable,
    };
  } catch (error) {
    console.error('Failed to load or validate data:', error);
    if (process.env.NODE_ENV === 'development') {
      throw error;
    }
    notFound();
  }
}

export default function CalculatorPage() {
  const { studSizes, lubricants, torqueTable } = loadData();

  return (
    <div className="min-h-screen bg-black dark:bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CalculatorCard
          studSizes={studSizes}
          lubricants={lubricants}
          torqueTable={torqueTable}
        />
      </main>
    </div>
  );
}
