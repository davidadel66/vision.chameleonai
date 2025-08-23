export interface StockData {
  date: string
  open_price: number
  close_price: number
  high_price: number
  low_price: number
  volume: number
}

export interface ApiResonse {
  data: StockData[]
  ticker: string
}
export interface StockChartProps {
  data: StockData[]
  type: 'LINE' | 'CANDLESTICK'
  height?: number
  showVolume?: boolean
  ticker: string
}


export interface TechnicalIndicator {
  type: 'SMA' | 'EMA' | 'RSI' | 'MACD'
  period: number
  color: string
}



