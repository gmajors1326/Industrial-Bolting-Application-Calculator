import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import TtCardUnified from '@/components/TtCardUnified';
import { TtCardDataSchema } from '@/lib/schema';
import ttCardDataRaw from '@/data/ttCardData.seed.json';

function loadTtCardData() {
  try {
    // Validate data with Zod (fail loudly in dev)
    const ttCardData = TtCardDataSchema.parse(ttCardDataRaw);

    return ttCardData;
  } catch (error) {
    console.error('Failed to load or validate TT Card data:', error);
    if (process.env.NODE_ENV === 'development') {
      throw error;
    }
    notFound();
  }
}

export default function TtCardPage() {
  const ttCardData = loadTtCardData();

  return (
    <div className="min-h-screen bg-black dark:bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TtCardUnified ttCardData={ttCardData} />
      </main>
    </div>
  );
}
