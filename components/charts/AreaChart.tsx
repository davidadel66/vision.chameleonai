import { StockData } from '@/types/stock';
import { useRef, useEffect } from 'react';
import { createChart, IChartApi, ISeriesApi, ColorType, LineStyle, AreaSeries } from 'lightweight-charts';


interface AreaChartProps {
  data: StockData[]
  height?: number
};

export const AreaChart = ({ data, height = 0 }: AreaChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Area"> | null>(null);

  const transformData = (stockData: StockData[]) => {
    // Transform and deduplicate data
    const dataMap = new Map<string, number>();
    
    stockData.forEach(item => {
      const date = item.date.split('T')[0];
      // If duplicate date exists, keep the latest value
      dataMap.set(date, item.close_price);
    });
    
    // Convert back to array and sort by date
    return Array.from(dataMap.entries())
      .map(([time, value]) => ({ time, value }))
      .sort((a, b) => a.time.localeCompare(b.time));
  }

  useEffect(() => {
    if (!containerRef.current || !data.length) return;

    const chartHeight = height || containerRef.current.clientHeight || 400;

    chartRef.current = createChart(containerRef.current, {
      layout: {
        textColor: '#D1D5DB',
        background: { type: ColorType.Solid, color: '#111827' },
        fontSize: 11,
      },
      width: containerRef.current.clientWidth,
      height: chartHeight,
      grid: {
        vertLines: {
          color: 'rgba(75, 85, 99, 0.3)',
          visible: false,
        },
        horzLines: {
          color: 'rgba(75, 85, 99, 0.3)',
          visible: false,
        },
      },
      crosshair: {
        mode: 0,
        vertLine: {
          color: 'rgba(209, 213, 219, 0.5)',
          style: LineStyle.Solid,
          width: 1,
        },
        horzLine: {
          color: 'rgba(209, 213, 219, 0.5)',
          style: LineStyle.Solid,
          width: 1,
        },
      },
      rightPriceScale: {
        borderColor: 'rgba(75, 85, 99, 0.5)',
      },
      timeScale: {
        borderColor: 'rgba(75, 85, 99, 0.5)',
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
      },
      handleScale: {
        axisPressedMouseMove: true,
        mouseWheel: true,
        pinch: true,
      },
    })

    // Clean area series with trendy green gradient
    seriesRef.current = chartRef.current.addSeries(AreaSeries, {
      topColor: 'rgba(34, 197, 94, 0.4)',
      bottomColor: 'rgba(34, 197, 94, 0.02)',
      lineColor: '#22C55E',
      lineWidth: 2,
      crosshairMarkerVisible: false,
      lastValueVisible: false,
      priceLineVisible: false,
    });

    const transformedData = transformData(data)
    if (seriesRef.current) {
      seriesRef.current.setData(transformedData);
    }

    chartRef.current.timeScale().fitContent();

    // Handle resize
    const handleResize = () => {
      if (chartRef.current && containerRef.current) {
        const newHeight = height || containerRef.current.clientHeight || 400;
        chartRef.current.applyOptions({
          width: containerRef.current.clientWidth,
          height: newHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (chartRef.current) {
        chartRef.current.remove();
      }
    };
  }, [data, height]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full"
      style={{ 
        minHeight: '300px',
      }} 
    />
  )
}
