# https://docs.sqlalchemy.org/en/20/orm/queryguide/
# docs.sqlalchemy.org/en/20/orm/session_basics.html
import pandas as pd
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from backend.models.stocks import DailyBarResponse
from backend.components.daily_data import fetch_daily_data
from backend.components.monthly_heatmap import fetch_monthly_heatmap
from typing import List
import uvicorn
import datetime as dt
from backend.database.connection import get_db
import os
from dotenv import load_dotenv
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
VERSION = "1.0.0"

app = FastAPI(
    title="VisionAI",
    description="Personal Quant Assistant",
    version=VERSION
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:3000'],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "VisionAI",
        "version": VERSION
    }

@app.get("/stocks/{ticker}/daily", response_model=List[DailyBarResponse])
async def get_daily_endpoint(
    ticker: str,
    start_date: str,
    end_date: str,
    db: Session = Depends(get_db)
):
    return await fetch_daily_data(ticker, start_date, end_date, db)
    

@app.get("/stocks/{ticker}/monthly_heatmap")
async def get_monthly_heatmap_endpoint(
    ticker: str
):
    return await fetch_monthly_heatmap(ticker)


 


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)


