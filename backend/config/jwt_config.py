import os
from dotenv import load_dotenv
from datetime import timedelta

load_dotenv()

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

if not JWT_SECRET_KEY:
    raise RuntimeError("JWT_SECRET_KEY is missing from .env")

JWT_ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE = timedelta(minutes=30)

REFRESH_TOKEN_EXPIRE = timedelta(days=7)