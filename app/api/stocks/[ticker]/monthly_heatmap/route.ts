import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;
  console.log(`Monthly heatmap requested for ticker: ${ticker}`)

  if (!ticker) {
    return NextResponse.json(
      { error: 'Ticker is required' },
      { status: 400 }
    )
  }

  try {
    const backendURL = `http://localhost:8000/stocks/${ticker}/monthly_heatmap`
    const response = await fetch(backendURL)

    if (!response.ok) {
      throw new Error(`Backend responded with ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error calling backend for monthly heatmap:', error)
    return NextResponse.json(
      { error: 'Failed to fetch monthly heatmap data' },
      { status: 500 }
    )
  }
}