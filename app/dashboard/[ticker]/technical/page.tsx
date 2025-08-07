'use client';
import { use, useState } from 'react'

interface Event {
  ticker: string
};


export default function Technical({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker: paramsTicker } = use(params)
  const [ticker, setTicker] = useState(paramsTicker)

  const handleChange = (event: Event) => {
    setTicker(event.ticker)
  }


  return (
    <p>Technical analysis for: {ticker}</p>
  )
}
