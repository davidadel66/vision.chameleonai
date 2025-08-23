'use client';
import { StockData } from '@/types/stock';
import { useEffect, useMemo, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi, ColorType, CandlestickSeries } from 'lightweight-charts';

interface CandlestickChartProps {
  data: StockData[];
  height?: number;
}

export default function CandlestickChart({ data, height = 0 }: CandlestickChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);

  const candles = useMemo(() => {
    return data
      .map(d => ({
        time: d.date.split('T')[0],
        open: d.open_price,
        high: d.high_price,
        low: d.low_price,
        close: d.close_price,
      }))
      .sort((a, b) => (a.time > b.time ? 1 : -1));
  }, [data]);

  useEffect(() => {
    if (!containerRef.current) return;
    const chartHeight = height || containerRef.current.clientHeight || 400;
    const chart = createChart(containerRef.current, {
      layout: { background: { type: ColorType.Solid, color: '#111827' }, textColor: '#D1D5DB' },
      width: containerRef.current.clientWidth,
      height: chartHeight,
      grid: { vertLines: { visible: false }, horzLines: { visible: false } },
      rightPriceScale: { borderColor: 'rgba(75,85,99,0.5)', scaleMargins: { top: 0.2, bottom: 0.15 } },
      timeScale: { borderColor: 'rgba(75,85,99,0.5)' },
      crosshair: { mode: 0 },
    });
    chartRef.current = chart;
    seriesRef.current = chart.addSeries(CandlestickSeries, {
      upColor: '#22C55E',
      downColor: '#ef4444',
      wickUpColor: '#22C55E',
      wickDownColor: '#ef4444',
      borderVisible: false,
    });
    const ro = new ResizeObserver(() => {
      if (!containerRef.current || !chartRef.current) return;
      const newHeight = height || containerRef.current.clientHeight || 400;
      chartRef.current.applyOptions({ width: containerRef.current.clientWidth, height: newHeight });
    });
    ro.observe(containerRef.current);
    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, [height]);

  useEffect(() => {
    if (!seriesRef.current || candles.length === 0) return;
    seriesRef.current.setData(candles);
    chartRef.current?.timeScale().fitContent();
  }, [candles]);

  return <div ref={containerRef} className="w-full h-full" style={{ minHeight: '300px' }} />;
}


