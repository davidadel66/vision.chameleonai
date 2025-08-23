from sqlalchemy import create_engine
from dotenv import load_dotenv
from backend.models.database import Base, Stock
from sqlalchemy.orm import Session
import yfinance as yf
import requests
import time
import os
load_dotenv()

DATABASE_URL = os.getenv('DATABASE_URL')
engine = create_engine(DATABASE_URL)
Base.metadata.create_all(bind=engine)

def get_nasdaq_tickers():
    """Fetch all NASDAQ tickers from the official listing file"""
    print("Fetching NASDAQ tickers...")
    
    url = "https://www.nasdaqtrader.com/dynamic/symdir/nasdaqlisted.txt"
    
    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()
        
        lines = response.text.strip().split('\n')[1:]  # Skip header
        ticker_data = []
        
        for line in lines:
            if line.strip():
                parts = line.split('|')
                if len(parts) >= 7:
                    symbol = parts[0].strip()
                    security_name = parts[1].strip()
                    is_etf = parts[6].strip() == 'Y'
                    is_test = parts[3].strip() == 'Y'
                    
                    if not is_etf and not is_test:
                        ticker_data.append({
                            "symbol": symbol,
                            "name": security_name
                        })
        
        print(f"Found {len(ticker_data)} tickers")
        return ticker_data
        
    except Exception as e:
        print(f"Error: {e}")
        return []

def update_tickers(limit=None):
    """Update database with NASDAQ tickers"""    
    nasdaq_tickers = get_nasdaq_tickers()
    if not nasdaq_tickers:
        return
    
    if limit:
        nasdaq_tickers = nasdaq_tickers[:limit]
        print(f"Processing first {limit} tickers")
    
    with Session(engine) as session:
        processed = 0
        skipped = 0
        
        for i, ticker_data in enumerate(nasdaq_tickers, 1):
            symbol = ticker_data['symbol']
            company_name = ticker_data['name']
            
            if i % 50 == 0:
                print(f"Progress: {i}/{len(nasdaq_tickers)}")
            
            try:
                ticker = yf.Ticker(symbol)
                info = ticker.info
                
                market_cap = info.get('marketCap')
                if not market_cap or market_cap <= 0:
                    skipped += 1
                    continue
                
                stock = Stock(
                    ticker=symbol,
                    company_name=company_name,
                    sector=info.get('sector', 'N/A'),
                    industry=info.get('industry', 'N/A'),
                    market_cap=market_cap,
                    country=info.get('country', 'N/A'),
                    volume=info.get('volume'),
                    net_change=info.get('regularMarketChange', 0),
                    last_sale=info.get('regularMarketPrice', 0),
                    forward_pe_ratio=info.get('forwardPE'),
                    trailing_pe_ratio=info.get('trailingPE'),
                    dividend_yield=info.get('dividendYield'),
                    shares_outstanding=info.get('sharesOutstanding'),
                    book_value=info.get('bookValue'),
                    price_to_book=info.get('priceToBook'),
                )
                
                session.add(stock)
                session.commit()
                processed += 1
                
                time.sleep(0.1)
                
            except Exception as e:
                if "duplicate key" in str(e).lower():
                    skipped += 1
                else:
                    print(f"Error with {symbol}: {e}")
                session.rollback()
                continue
        
        print(f"\nSummary: {processed} processed, {skipped} skipped")

if __name__ == "__main__":
    import sys
    
    if len(sys.argv) > 1:
        if sys.argv[1] == "test":
            update_tickers(limit=10)
        elif sys.argv[1].isdigit():
            update_tickers(limit=int(sys.argv[1]))
        else:
            print("Usage: python fill_stocks.py [test|number]")
    else:
        update_tickers()


