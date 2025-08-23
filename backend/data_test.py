import os
from sqlalchemy import create_engine, text
from dotenv import load_dotenv

load_dotenv()

engine = create_engine(os.getenv("DATABASE_URL"))

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT version()"))
        print('Database Connected')
        print(f'PostgreSQL version: {result.fetchone()[0]}')
except Exception as e:
    print(str(e))
