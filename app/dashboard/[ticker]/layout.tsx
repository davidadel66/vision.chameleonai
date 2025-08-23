import { use } from 'react'
import DashboardNav from '@/components/DashboardNav'

export default function TickerLayout({ children, params }: { 
    children: React.ReactNode 
    params: Promise<{ticker: string}>
}) {
    const { ticker } = use(params)

    return (
        <div className="min-h-screen">
            <DashboardNav ticker={ticker} />
            <main className=" mx-auto px-8 py-6">
                {children}
            </main>
        </div>
    )
    
}