from fastapi import HTTPException, APIRouter,Body
from models.auth_model import RegistrationModel, LoginModel
from database.database import user_collection
from utils.jwt_handler import (
    create_access_token,
    create_refresh_token
)

from utils.session_manager import create_user_session
from fastapi import Response

from utils.security import password_hash, password_verify
from fastapi import Depends
from utils.auth_dependency import get_current_user

router = APIRouter(
    tags=["auth"],
    prefix="/api/v1/auth"
)


@router.post("/login")
async def user_login(
    response: Response,
    user: LoginModel = Body(...)
):
    """User login route"""

    email = user.email

    # Find user in database
    user_ = await user_collection.find_one({"email": email})

    if not user_:
        raise HTTPException(
            status_code=404,
            detail="email not found"
        )

    # Verify password
    if not password_verify(user.password, user_.get("password")):
        raise HTTPException(
            status_code=401,
            detail="Incorrect Password"
        )

    # Generate access token
    access_token = create_access_token(str(user_["_id"]))

    # Generate refresh token
    refresh_token = create_refresh_token(str(user_["_id"]))

    # Save session in MongoDB
    await create_user_session(
        str(user_["_id"]),
        refresh_token
    )

    # Store refresh token in HttpOnly cookie
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=True,
        samesite="none",
        max_age=7 * 24 * 60 * 60,
        path="/"
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "username": user_.get("username"),
        "userphone": user_.get("phonenumber"),
        "useremail": user_.get("email"),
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



    


@router.get("/test-auth")
async def test_auth(current_user = Depends(get_current_user)):

    return {
        "message": "Authentication successful!",
        "username": current_user.get("username"),
        "email": current_user.get("email")
    }