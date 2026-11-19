from dotenv import load_dotenv
import os
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from google.oauth2 import id_token
from google.auth.transport import requests

from database.database import user_collection

load_dotenv()

router = APIRouter(tags=["auth"],
                   prefix="/api/v1/auth")

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
SECRET_KEY = os.getenv("GOOGLE_CLIENT_SECRET")



class GoogleLoginRequest(BaseModel):
    credential: str


@router.post("/google")
async def google_login(request_data: GoogleLoginRequest):

    try:
        # 1. Verify Google ID token
        google_user = id_token.verify_oauth2_token(
            request_data.credential,
            requests.Request(),
            GOOGLE_CLIENT_ID
        )

        # 2. Get Google account information
        google_id = google_user.get("sub")
        email = google_user.get("email")
        name = google_user.get("name", "")
        profile_image = google_user.get("picture", "")

        if not google_user.get("email_verified"):
            raise HTTPException(
                status_code=401,
                detail="Google email is not verified"
            )

        # 3. Find existing Google account
        user = await user_collection.find_one({
            "google_id": google_id
        })

        if not user:

            # 4. Check whether email already exists
            user = await user_collection.find_one({
                "email": email
            })

            if user:
                # Link Google account to existing account
                await user_collection.update_one(
                    {"_id": user["_id"]},
                    {"$set": {
                        "google_id": google_id,
                        "profile_image": profile_image
                    }}
                )

                user = await user_collection.find_one({
                    "_id": user["_id"]
                })

            else:
                # 5. Create a new MongoDB user
                new_user = {
                    "google_id": google_id,
                    "username": name,
                    "email": email,
                    "profile_image": profile_image,
                    "provider": "google",
                    "role": "user",
                    "created_at": datetime.now(timezone.utc)
                }

                result = await user_collection.insert_one(new_user)

                user = await user_collection.find_one({
                    "_id": result.inserted_id
                })



        # 7. Return user information
        if user is None:
            raise HTTPException(
                status_code=500,
                detail="Google authentication failed"
            )

        return {
            "message": "Google login successful",
           
            "user": {
                "id": str(user["_id"]),
                "name": user["username"],
                "email": user["email"],
                "profile_image": user.get("profile_image", ""),
                "provider": user.get("provider", "google"),
                "role": user.get("role", "user")
            }
        }

    except HTTPException:
        raise

    except ValueError:
        raise HTTPException(
            status_code=401,
            detail="Invalid Google credential"
        )

    except Exception as e:
        print("Google login error:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Google authentication failed"
        )
