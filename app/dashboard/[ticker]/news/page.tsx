'use client';
import { use } from 'react';

export default function News({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = use(params);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Latest News</h1>
      <div className="space-y-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors cursor-pointer">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Breaking: Major Development for {ticker}</h3>
            <p className="text-gray-600 mb-3">
              Placeholder news article content about {ticker}. This would contain actual news content, 
              sentiment analysis, and market impact information.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>2 hours ago</span>
              <span>•</span>
              <span>MarketWatch</span>
              <span>•</span>
              <span className="text-green-600 font-medium">Bullish</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
