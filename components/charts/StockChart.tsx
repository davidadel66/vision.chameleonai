import { AreaChart } from './AreaChart';
import { StockChartProps } from '@/types/chart';
import dynamic from 'next/dynamic';

const CandlestickChart = dynamic(() => import('./CandlestickChart'), { ssr: false });

export const StockChart = ({ data, type, height }: StockChartProps) => {
  if (type === 'AREA') return <AreaChart data={data} height={height} />;
  if (type === 'CANDLESTICK') return <CandlestickChart data={data} height={height} />;
  return null;
};



