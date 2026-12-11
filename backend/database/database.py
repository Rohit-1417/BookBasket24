import os
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv()

client = AsyncIOMotorClient(os.getenv("MONGO_URI"))
db = client["bookshop_database"]

user_collection = db["users"]
book_collection = db["books"]
session_collection = db["user_sessions"]


# check database connection
def check_database_connection():
    try:
        client.admin.command("ping")
        print("MongoDb connected successfully")
    except Exception as e:
        print(f"MongoDB connection failed: {e}")
        raise