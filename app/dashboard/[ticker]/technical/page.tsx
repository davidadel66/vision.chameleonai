'use client';
import { use, useState, useMemo, useCallback } from 'react'
import { useStockData } from '@/hooks/useStockData'
import { useMonthlyHeatmap } from '@/hooks/useMonthlyHeatMap'
import { StockChart, MonthlyHeatmapChart } from '@/components/charts'

export default function Technical({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = use(params)

  const [mode, setMode] = useState<'AREA' | 'CANDLESTICK'>('AREA')
  
  // Memoize date calculation to prevent recalculation on every render
  const today = useMemo(() => {
    const currDate = new Date()
    const year = currDate.getFullYear()
    const month = currDate.getMonth()
    const day = currDate.getDate()
    return `${year}-${month + 1}-${day}`
  }, [])

  // Memoize mode handlers
  const handleAreaMode = useCallback(() => setMode('AREA'), [])
  const handleCandlestickMode = useCallback(() => setMode('CANDLESTICK'), [])

  const { data, loading, error } = useStockData(ticker, '2018-01-01', today)
  const { data: heatmapData, loading: heatmapLoading, error: heatmapError } = useMonthlyHeatmap(ticker)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-white/80">Loading stock data...</div>
      </div>
    )
  }


  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-red-400">Error: {error}</div>
      </div>
    )
  }

  if (data) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleAreaMode}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${mode === 'AREA'
                ? 'bg-white/20 text-white border border-white/50'
                : 'text-white/70 hover:text-white hover:bg-white/10 border border-white/30'
                }`}
            >
              Area
            </button>
            <button
              onClick={handleCandlestickMode}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${mode === 'CANDLESTICK'
                ? 'bg-white/20 text-white border border-white/50'
                : 'text-white/70 hover:text-white hover:bg-white/10 border border-white/30'
                }`}
            >
              Candlestick
            </button>
          </div>
        </div>
        <div className="rounded-lg bg-gray-900 h-64 sm:h-80 md:h-96 lg:h-[500px]">
          <StockChart data={data} type={mode} ticker={ticker} height={0} />
        </div>
        
        {/* Monthly Returns Heatmap */}
        <div className="rounded-lg bg-gray-900">
          {heatmapLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-gray-300">Loading heatmap data...</div>
            </div>
          ) : heatmapError ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-red-400">Error loading heatmap: {heatmapError}</div>
            </div>
          ) : heatmapData ? (
            <MonthlyHeatmapChart data={heatmapData} ticker={ticker} height={400} />
          ) : (
            <div className="flex items-center justify-center py-12">
              <div className="text-gray-300">No heatmap data available</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-white/80">No data available</div>
    </div>
  )
}
