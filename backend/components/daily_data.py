import yfinance as yf
import pandas as pd
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from backend.services.stocks import StockGlobal
from backend.models.stocks import HistoricalBars, DailyBarResponse
from typing import List
import uvicorn
import datetime as dt
from backend.database.connection import get_db
from backend.models.database import Stock, DailyBar
import os
from dotenv import load_dotenv
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

async def fetch_daily_data(
    ticker:str, 
    start_date: str,
    end_date:str,
    db: Session = Depends(get_db)) -> List[DailyBarResponse]:
   
    stock = db.query(Stock).filter(Stock.ticker == ticker).first()
    if not stock:
        try:
            yf_ticker = yf.Ticker(ticker)
            info = yf_ticker.info 
            stock = Stock(
                ticker=ticker,
                company_name=info.get('longName', ticker),
                sector=info.get('sector', 'N/A'),
                industry=info.get('industry', 'N/A'),
                market_cap=info.get('marketCap'),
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
            db.add(stock)
            db.commit()
            print(f"Created new stock record for {ticker}")
        except Exception as e:
            print(f"Error creating stock record for {ticker}: {e}")
            # Create a minimal stock record
            stock = Stock(
                ticker=ticker,
                company_name=ticker,
                sector='N/A',
                industry='N/A'
            )
            db.add(stock)
            db.commit()
            print(f"Created minimal stock record for {ticker}")

    query = db.query(DailyBar).filter(
        DailyBar.stock_id == stock.id,
        DailyBar.date >= start_date,
        DailyBar.date <= end_date
    ).order_by(DailyBar.date).all()

    requested_dates = set(pd.date_range(start_date, end_date).date)
    existing_dates = set([bar.date.date() if hasattr(bar.date, 'date') else bar.date for bar in query])
    missing_dates = requested_dates - existing_dates
    print(f"Requested dates: {len(requested_dates)}, Existing: {len(existing_dates)}, Missing: {len(missing_dates)}")
    if missing_dates:
        missing_dates_list = sorted(list(missing_dates))
        start_missing = missing_dates_list[0].strftime('%Y-%m-%d')
        end_missing = missing_dates_list[-1].strftime('%Y-%m-%d')
        try:
            alpaca_client = StockGlobal(ticker)
            data = alpaca_client.historicalBar(start_missing, end_missing)
            print(f"Fetched {len(data)} bars from Alpaca for {ticker}")
            
            new_bars = []
            for day_data in data:
                try:
                    bar_date = dt.datetime.strptime(day_data['t'], '%Y-%m-%dT%H:%M:%SZ').date()
                    if bar_date in missing_dates:
                        new_bars.append(DailyBar(
                            stock_id = stock.id,
                            date=bar_date,
                            open_price=day_data['o'],
                            high_price=day_data['h'],
                            low_price=day_data['l'],
                            close_price=day_data['c'],
                            volume=day_data['v']
                        ))
                except Exception as e:
                    print(f"Error processing bar data: {e}, data: {day_data}")

            if new_bars:
                try:
                    db.add_all(new_bars)
                    db.commit()
                    print(f"Successfully added {len(new_bars)} new bars for {ticker}")
                except Exception as e:
                    print(f"Database error: {e}")
                    db.rollback()
                    raise
            else:
                print(f"No new bars to add for {ticker}")

        except Exception as e:
            print(f"Error fetching data from Alpaca: {e}")
            raise

        query = db.query(DailyBar).filter(
                DailyBar.stock_id == stock.id,
                DailyBar.date >= start_date,
                DailyBar.date <= end_date
            ).order_by(DailyBar.date).all()

    return [DailyBarResponse.model_validate(bar) for bar in query]




