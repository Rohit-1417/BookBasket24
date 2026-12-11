from fastapi import Depends, HTTPException
from utils.jwt_handler import verify_access_token
from database.database import user_collection

from fastapi.security import HTTPBearer

security = HTTPBearer()



async def get_current_user(
    credentials = Depends(security)
):
    token = credentials.credentials

    # Verify access token
    payload = verify_access_token(token)

    if not payload:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # Get user ID from token
    user_id = payload.get("sub")

    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    # Find user in MongoDB
    from bson import ObjectId
    from bson.errors import InvalidId

    try:
        user = await user_collection.find_one(
            {"_id": ObjectId(user_id)}
        )
    except (InvalidId, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Invalid user ID"
        )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user

