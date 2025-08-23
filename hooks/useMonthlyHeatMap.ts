import { useState, useEffect, useCallback } from 'react';
import { HeatmapData } from '@/types/heatmap'

export function useMonthlyHeatmap(ticker: string) {
  const [data, setData] = useState<HeatmapData | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)


  useEffect(() => {
    if (!ticker) return;

    const abortController = new AbortController();

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const url = `/api/stocks/${ticker}/monthly_heatmap`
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
  }, [ticker])

  const refetch = useCallback(async () => {
    if (!ticker) return;
    
    setLoading(true)
    setError(null)
    
    try {
      const url = `/api/stocks/${ticker}/monthly_heatmap`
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
  }, [ticker])

  return { data, loading, error, refetch }
}
