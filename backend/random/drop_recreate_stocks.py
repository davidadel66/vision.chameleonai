import sys
import os
from backend.database.connection import engine
from backend.models.database import Base, Stock, DailyBar

def drop_and_recreate_stocks():
    print("Dropping existing tables...")
    # Drop dependent table first, then stocks table
    DailyBar.__table__.drop(engine, checkfirst=True)
    Stock.__table__.drop(engine, checkfirst=True)

    print("Creating new tables with updated schema...")
    # Recreate all tables
    Base.metadata.create_all(engine)
    print("✅ Tables dropped and recreated successfully with BigInteger fields")

if __name__ == "__main__":
    drop_and_recreate_stocks()
