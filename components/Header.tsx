import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gray-900 text-white py-4 px-6 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">The Torq King</h1>
          <p className="text-gray-300 text-sm mt-1">
            Industrial Bolting Application Calculator
          </p>
        </div>
        <nav className="flex gap-4">
          <Link
            href="/calculator"
            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            Legacy Calculator
          </Link>
          <Link
            href="/tt-card"
            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            TT Torque Card
          </Link>
        </nav>
      </div>
    </header>
  );
}
