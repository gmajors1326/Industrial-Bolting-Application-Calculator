export default function AssumptionsPanel() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-900 border-b pb-2">
        Assumptions & Notes
      </h2>

      <div className="space-y-3 text-sm text-gray-700">
        <div>
          <p className="font-semibold mb-1">Thread Specifications:</p>
          <ul className="list-disc list-inside ml-2 space-y-1">
            <li>UNC-8 thread pitch</li>
            <li>Heavy hex nut</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-1">Lubrication:</p>
          <ul className="list-disc list-inside ml-2 space-y-1">
            <li>Lubricant applied to threads AND nut faces</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-1">Coefficient of Friction:</p>
          <p className="ml-2">
            &quot;f&quot; represents coefficient of friction.
          </p>
        </div>

        <div>
          <p className="font-semibold mb-1">Yield Strength:</p>
          <p className="ml-2">
            Base values calculated for 50% of yield strength. Torque values scale linearly with yield percentage for proper engagement.
          </p>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
        <p className="text-yellow-800 text-sm font-semibold">
          ⚠️ Warning: Always verify against project specs, flange standards, and OEM procedure.
        </p>
      </div>
    </div>
  );
}
