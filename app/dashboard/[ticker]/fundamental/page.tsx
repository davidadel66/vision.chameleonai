'use client';
import { use } from 'react';

export default function Fundamental({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = use(params);
  console.log(ticker); // Using ticker to avoid unused variable warning

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Fundamental Analysis</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Key Metrics</h2>
          <p className="text-gray-600">Placeholder for financial ratios, P/E, EPS, revenue growth, etc.</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Balance Sheet</h2>
          <p className="text-gray-600">Placeholder for assets, liabilities, debt-to-equity, etc.</p>
        </div>
        <div className="col-span-1 md:col-span-2 bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Financial Health</h2>
          <p className="text-gray-600">Placeholder for cash flow, profitability analysis, growth trends, etc.</p>
        </div>
      </div>
    </div>
  );
}
