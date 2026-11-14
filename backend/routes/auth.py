from fastapi import HTTPException, APIRouter

router = APIRouter(
    tags=["auth"],
    prefix="/api/v1/auth"
)

@router.post("/login")
async def user_login():
    return {
        "user":"login"
    }