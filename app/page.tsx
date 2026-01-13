import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 text-center">
          The Torq King
        </h1>
        <p className="text-gray-600 mb-8 text-center">
          Industrial torque calculator for bolting applications
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/calculator"
            className="bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
          >
            Legacy Calculator
          </Link>
          <Link
            href="/tt-card"
            className="bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
          >
            TT Torque Card
          </Link>
        </div>
      </div>
    </div>
  );
}
