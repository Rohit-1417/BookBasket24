from fastapi import HTTPException, APIRouter,Body
from models.auth_model import RegistrationModel
from database.database import user_collection

router = APIRouter(
    tags=["auth"],
    prefix="/api/v1/auth"
)

@router.post("/login")
async def user_login():
    return {
        "user":"login"
    }


@router.post("/register")
async def user_register(user: RegistrationModel = Body(...)):
    """new user registration route"""

    # check existing user
    existing_user = await user_collection.find_one({"email": user.email})
    if existing_user:
        return HTTPException(
            status_code=404,
            detail="email already register"
        )
    
    user_data = user.model_dump()
    try:
        result = await user_collection.insert_one(user_data)
        return {
            "message": "User registered successfully",
        }

    except Exception as e:
        pass


    
