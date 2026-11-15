from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from routes.auth import router as auth



app = FastAPI()

origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://bookbasket24.vercel.app/"
]

app.include_router(auth)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
async def root():
    return {"message": "Book shop app backend"}

