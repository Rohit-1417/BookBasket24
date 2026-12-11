from datetime import datetime, timezone

from database.database import session_collection
from utils.security import hash_refresh_token
from config.jwt_config import REFRESH_TOKEN_EXPIRE


async def create_user_session(user_id: str, refresh_token: str):

    now = datetime.now(timezone.utc)

    session_data = {
        "user_id": user_id,
        "refresh_token_hash": hash_refresh_token(refresh_token),
        "created_at": now,
        "expires_at": now + REFRESH_TOKEN_EXPIRE,
        "revoked": False
    }

    await session_collection.insert_one(session_data)



async def get_active_session(refresh_token: str):

    now = datetime.now(timezone.utc)

    token_hash = hash_refresh_token(refresh_token)

    session = await session_collection.find_one({
        "refresh_token_hash": token_hash,
        "revoked": False,
        "expires_at": {"$gt": now}
    })

    return session






async def rotate_user_session(old_token: str, new_token: str):

    now = datetime.now(timezone.utc)

    old_hash = hash_refresh_token(old_token)
    new_hash = hash_refresh_token(new_token)

    result = await session_collection.update_one(
        {
            "refresh_token_hash": old_hash,
            "revoked": False,
            "expires_at": {"$gt": now}
        },
        {
            "$set": {
                "refresh_token_hash": new_hash,
                "expires_at": now + REFRESH_TOKEN_EXPIRE,
                "updated_at": now
            }
        }
    )

    return result.modified_count == 1





async def revoke_user_session(refresh_token: str):

    token_hash = hash_refresh_token(refresh_token)

    result = await session_collection.update_one(
        {
            "refresh_token_hash": token_hash,
            "revoked": False
        },
        {
            "$set": {
                "revoked": True,
                "revoked_at": datetime.now(timezone.utc)
            }
        }
    )

    return result.modified_count == 1

