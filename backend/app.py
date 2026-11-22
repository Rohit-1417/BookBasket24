from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from routes.auth import router as auth
from routes.admin import router as admin
from routes.google_auth import router as google_auth

from database.database import check_database_connection

app = FastAPI(title="bookbasket24 API")

origins = [
     "https://bookbasket24.vercel.app",
    "http://localhost:5173",
]

app.include_router(auth)
app.include_router(admin)
app.include_router(google_auth)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.on_event("startup")
def startup():
    check_database_connection()

@app.get("/")
async def root():
    return {"message": "Book shop app backend"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}



