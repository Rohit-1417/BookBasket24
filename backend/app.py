from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from routes.auth import router as auth
from routes.admin import router as admin

from database.database import check_database_connection

app = FastAPI(title="bookbasket24 API")

origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://bookbasket24.vercel.app/"
]

app.include_router(auth)
app.include_router(admin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.on_event("startup")
def startup():
    check_database_connection()

@app.get("/")
async def root():
    return {"message": "Book shop app backend"}

