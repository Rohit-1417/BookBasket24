from fastapi import APIRouter, HTTPException, Body
from datetime import datetime, timezone
from bson import ObjectId

from models.create_book import CreateBook
from database.database import book_collection


router = APIRouter(tags=["Admin"], prefix="/api/v1/admin")


@router.post("/create-book")
async def create_book(book:CreateBook = Body(...)):

    book_data = book.model_dump()
    book_data["created_at"] = datetime.now(timezone.utc)
    book_data["updated_at"] = datetime.now(timezone.utc)

    result = await book_collection.insert_one(book_data)
    
    return{
        "messages":"Book add successfully",
        "book_id":str(result.inserted_id)
    }

@router.get("/get-books")
async def get_books():

    books = await book_collection.find({"is_active": True}).to_list(length=None)

    for book in books:
        book["id"] = str(book.pop("_id"))

    return{
        "total":len(books),
        "books": books
    }
