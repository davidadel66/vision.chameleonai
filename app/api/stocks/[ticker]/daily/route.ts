import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;
  console.log(`Ticker Requested is ${ticker}`)

  if (!ticker) {
    return NextResponse.json(
      { error: 'Ticker is required' },
      { status: 400 }
    )
  }

  const { searchParams } = new URL(request.url)
  const startDate = searchParams.get('start_date')
  const endDate = searchParams.get('end_date')

  if (!startDate || !endDate) {
    return NextResponse.json(
      { error: 'start_date and end_date are required' },
      { status: 400 }
    )
  }

  console.log(`Dates Requested: ${startDate} to ${endDate}`)

  try {
    const backendURL = `http://localhost:8000/stocks/${ticker}/daily`
    const params = new URLSearchParams({
      start_date: startDate,
      end_date: endDate
    })

    const response = await fetch(`${backendURL}?${params}`)

    if (!response.ok) {
      throw new Error(`Backend responded with ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error calling backend:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stock data' },
      { status: 500 }
    )
  }
}
