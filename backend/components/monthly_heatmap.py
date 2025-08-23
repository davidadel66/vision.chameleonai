# This feature takes in StockGlobal class to get the raw monthly bars and preprocesses it to return the monthly returns for a given stock
from backend.services.stocks import StockGlobal
import datetime as dt
import pandas as pd

TODAY = dt.date.today().strftime('%Y-%m-%d')

async def fetch_monthly_heatmap(ticker: str, 
                      start: str = "2018-01-01", 
                      end: str = TODAY):
    try:
        data = StockGlobal(ticker)
        monthlyBars = data.historicalBar(startDate=start, endDate=end, timeframe="1Month")
        monthlyReturns = {}
        
        for bar in monthlyBars:
            date = pd.to_datetime(bar['t'])
            year = date.year
            month = date.month
            monthlyReturn = (bar['c'] - bar['o']) / bar['o']
            
            if year not in monthlyReturns:
                monthlyReturns[year] = []

            monthlyReturns[year].append({
                'month': month,
                'return': round(monthlyReturn * 100, 2)
            })
                        
        return monthlyReturns
    except Exception as e:
        print(f'Error Retrieving monthly bars: {e}')
        return {}

