import { useState, useEffect, useCallback } from 'react';
import { StockData } from '@/types/stock'

export function useStockData(ticker: string, startDate: string, endDate: string) {

  const [data, setData] = useState<StockData[] | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!ticker || !startDate || !endDate) return;

    const abortController = new AbortController();

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const url = `/api/stocks/${ticker}/daily?start_date=${startDate}&end_date=${endDate}`
        const response = await fetch(url, { signal: abortController.signal })

        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }

        const result = await response.json()

        if (!abortController.signal.aborted) {
          setData(result)
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!abortController.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      abortController.abort()
    }
  }, [ticker, startDate, endDate])

  const refetch = useCallback(async () => {
    if (!ticker || !startDate || !endDate) return;
    
    setLoading(true)
    setError(null)
    
    try {
      const url = `/api/stocks/${ticker}/daily?start_date=${startDate}&end_date=${endDate}`
      const response = await fetch(url)
      
      if (!response.ok) {
        throw new Error('Failed to fetch data')
      }
      
      const result = await response.json()
      setData(result)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [ticker, startDate, endDate])

  return { data, loading, error, refetch }
}
