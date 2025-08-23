from typing import Optional, List
from sqlalchemy import String, DateTime, DECIMAL, BigInteger, ForeignKey, UniqueConstraint, Float
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
from datetime import datetime

class Base(DeclarativeBase):
    id: Mapped[int] = mapped_column(primary_key=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Stock(Base):
    __tablename__ = "stocks"
    ticker: Mapped[str] = mapped_column(String(10), unique=True, index=True)
    company_name: Mapped[str] = mapped_column(String(255))
    last_sale: Mapped[Optional[float]] = mapped_column(Float)
    net_change: Mapped[Optional[float]] = mapped_column(Float)
    volume: Mapped[Optional[int]] = mapped_column(BigInteger)  
    sector: Mapped[str] = mapped_column(String(100))
    industry: Mapped[str] = mapped_column(String(100))
    market_cap: Mapped[Optional[int]] = mapped_column(BigInteger)  
    last_update_date: Mapped[Optional[datetime]] = mapped_column(DateTime)
    shares_outstanding: Mapped[Optional[int]] = mapped_column(BigInteger)
    forward_pe_ratio: Mapped[Optional[float]] = mapped_column(Float)
    trailing_pe_ratio: Mapped[Optional[float]] = mapped_column(Float)
    book_value: Mapped[Optional[float]] = mapped_column(Float)
    price_to_book: Mapped[Optional[float]] = mapped_column(Float)
    dividend_yield: Mapped[Optional[float]] = mapped_column(Float)
    beta: Mapped[Optional[float]] = mapped_column(Float)
    country: Mapped[Optional[str]] = mapped_column(String(100))
    daily_bars: Mapped[List["DailyBar"]] = relationship(back_populates="stock") 


class DailyBar(Base):
    __tablename__ = "daily_bars"
    stock_id: Mapped[int] = mapped_column(ForeignKey("stocks.id"))
    date: Mapped[datetime] = mapped_column(DateTime, index=True)
    open_price: Mapped[float] = mapped_column(DECIMAL(10,2))
    close_price: Mapped[float] = mapped_column(DECIMAL(10,2))
    high_price: Mapped[float] = mapped_column(DECIMAL(10,2))
    low_price: Mapped[float] = mapped_column(DECIMAL(10,2))
    volume: Mapped[int] = mapped_column(BigInteger)
    stock: Mapped["Stock"] = relationship(back_populates="daily_bars")
    __table_args__ = (UniqueConstraint("stock_id", "date"),)



