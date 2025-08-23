'use client';
import { HeatmapData } from '@/types/heatmap';
import { memo, useMemo } from 'react';

interface MonthlyHeatmapChartProps {
  data: HeatmapData;
  ticker: string;
  height?: number;
}

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

function MonthlyHeatmapChartComponent({ data, ticker, height = 400 }: MonthlyHeatmapChartProps) {
  const years = useMemo(() => Object.keys(data).map(Number).sort(), [data]);
  
  const getReturnForMonth = useMemo(() => (year: number, month: number) => {
    const yearData = data[year] || [];
    const monthData = yearData.find(item => item.month === month);
    return monthData?.return || 0;
  }, [data]);

  const getColorForReturn = useMemo(() => (returnValue: number) => {
    if (returnValue === 0) return 'bg-gray-700';
    
    const intensity = Math.min(Math.abs(returnValue) / 10, 1);
    
    if (returnValue > 0) {
      if (intensity < 0.2) return 'bg-emerald-900';
      if (intensity < 0.4) return 'bg-emerald-800';
      if (intensity < 0.6) return 'bg-emerald-700';
      if (intensity < 0.8) return 'bg-emerald-600';
      return 'bg-emerald-500';
    } else {
      if (intensity < 0.2) return 'bg-red-900';
      if (intensity < 0.4) return 'bg-red-800';
      if (intensity < 0.6) return 'bg-red-700';
      if (intensity < 0.8) return 'bg-red-600';
      return 'bg-red-500';
    }
  }, []);

  return (
    <div className="p-4" style={{ height }}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">Monthly Returns Heatmap - {ticker}</h3>
      </div>
      
      <div className="w-full sm:w-3/4 md:w-2/3 lg:w-1/2 overflow-x-auto">
        <div className="inline-block min-w-max">
          <div className="grid grid-cols-13 gap-0.5 mb-2 text-xs font-medium text-gray-300">
            <div></div>
            {MONTH_NAMES.map(month => (
              <div key={month} className="h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center text-xs font-medium text-gray-300">
                {month}
              </div>
            ))}
          </div>
          
          {years.map(year => (
            <div key={year} className="grid grid-cols-13 gap-0.5 mb-0.5">
              <div className="h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-end pr-1 sm:pr-2 text-xs font-medium text-gray-300">
                {year}
              </div>
              {Array.from({ length: 12 }, (_, monthIndex) => {
                const month = monthIndex + 1;
                const returnValue = getReturnForMonth(year, month);
                const colorClass = getColorForReturn(returnValue);
                
                return (
                  <div
                    key={month}
                    className={`relative h-8 w-8 sm:h-10 sm:w-10 ${colorClass} rounded-md cursor-pointer hover:shadow-sm group transition-all`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-xs sm:text-xs font-medium">
                      {returnValue !== 0 ? returnValue.toFixed(1) : ''}
                    </div>
                    
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                      {MONTH_NAMES[monthIndex]} {year}: {returnValue.toFixed(2)}%
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const MonthlyHeatmapChart = memo(MonthlyHeatmapChartComponent);