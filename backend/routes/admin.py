from fastapi import APIRouter, HTTPException, Body, UploadFile, File, Form
from datetime import datetime, timezone
from bson import ObjectId
import cloudinary.uploader
from config import cloudinary_config

from models.create_book import CreateBook
from database.database import book_collection


router = APIRouter(tags=["Admin"], prefix="/api/v1/admin")


@router.post("/create-book")
async def create_book(
    title:str=Form(...),
    author:str=Form(...),
    publisher:str=Form(...),
    description:str=Form(...),
    mrp:float=Form(...),
    discount_price:float=Form(...),
    category:str=Form(...),
    stock:int=Form(0),
    language:str=Form(...),
    cover:UploadFile=File(...)
):
    # Validate image type
    if cover.content_type not in [
        "image/jpeg",
        "image/png",
        "image/webp"
    ]:
        raise HTTPException(
            status_code=400,
            detail="Only jpeg and png images are allowed"
        )
    try:
        # read image
        image_data = await cover.read()

        if not image_data:
            raise HTTPException(
                status_code=400,
                detail="Please select a cover image"
            )

        # check image file size
        if len(image_data) > 1 * 1024 * 1024:
            raise HTTPException(
                status_code=400,
                detail="Image must be smaller then 1 MB"
            )

        # upload image to Cloudinary
        upload_result = cloudinary.uploader.upload(
            image_data,
            folders="home/bookshop/",
            resource_type="image"
        )

        image_url = upload_result["secure_url"]

        # save book information into database
        book_data = {
            "title":title,
            "author":author,
            "publisher":publisher,
            "description":description,
            "mrp":mrp,
            "discount_price":discount_price,
            "category":category,
            "stock":stock,
            "language": language,
            "cover_image":image_url,
            "cloudinary_public_id": upload_result["public_id"],
            "is_active":True,
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)               
            }
        result = await book_collection.insert_one(book_data)

        return{
                "messages":"Book add successfully",
                "book_id":str(result.inserted_id)
            }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to add book: {e}"
        )

   

    
    

@router.get("/get-books")
async def get_books():

    books = await book_collection.find({"is_active": True}).to_list(length=None)

    for book in books:
        book["id"] = str(book.pop("_id"))

    return{
        "total":len(books),
        "books": books
    }
