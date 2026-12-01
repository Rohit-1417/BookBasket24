from fastapi import HTTPException, APIRouter,Body
from models.auth_model import RegistrationModel, LoginModel
from database.database import user_collection

from utils.security import password_hash, password_verify

router = APIRouter(
    tags=["auth"],
    prefix="/api/v1/auth"
)

@router.post("/login")
async def user_login(user:LoginModel = Body(...)):
    """user login route"""
    email = user.email
    password = user.password
    # check user in database
    user_ = await user_collection.find_one({"email":email})

    if not user_:
        raise HTTPException(
            status_code=404,
            detail="email not found"
        )

    # check password
    if not password_verify(user.password, user_.get("password")):
        raise HTTPException(
            status_code=401,
            detail="Incorrect Password"
        )
    
    return {
        "username": user_.get("username"),
        "userphone":user_.get("phonenumber"),
        "useremail":user_.get("email"),
        "role": user_.get("role", "user")
    }


@router.post("/register")
async def user_register(user: RegistrationModel = Body(...)):
    """new user registration route"""

    # check existing user
    existing_user = await user_collection.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(
            status_code=404,
            detail="email already register"
        )

    
    user_data = user.model_dump()
    # hashed password
    user_data["password"] = password_hash(user.password)

    try:
        result = await user_collection.insert_one(user_data)
        return {
            "message": "User registered successfully",
        }

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"error: {e}"
        )


    
