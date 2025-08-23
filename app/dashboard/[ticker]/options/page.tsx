'use client';
import { use } from 'react';

export default function Options({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = use(params);
  console.log(ticker); // Using ticker to avoid unused variable warning

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Options Chain</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Call Options</h2>
          <p className="text-gray-600">Placeholder for call options data, strike prices, premiums, etc.</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Put Options</h2>
          <p className="text-gray-600">Placeholder for put options data, strike prices, premiums, etc.</p>
        </div>
        <div className="col-span-1 lg:col-span-2 bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Options Activity</h2>
          <p className="text-gray-600">Placeholder for unusual options activity, volume, open interest, etc.</p>
        </div>
      </div>
    </div>
  );
}
