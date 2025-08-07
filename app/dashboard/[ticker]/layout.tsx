import { use } from 'react'

export default function TickerLayout({ params }: {params: Promise<{ticker: string}>}) {
    const { ticker: paramsTicker } = use(params)
    
}