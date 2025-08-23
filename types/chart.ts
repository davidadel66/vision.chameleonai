import { StockData } from './stock'

export interface StockChartProps {
  data: StockData[]
  type: 'AREA' | 'CANDLESTICK' | 'BASIC'
  height?: number
  showVolume?: boolean
  ticker: string
}


