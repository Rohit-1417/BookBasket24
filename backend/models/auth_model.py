from pydantic import BaseModel, EmailStr, Field, field_validator
from datetime import datetime

class RegistrationModel(BaseModel):
    username : str
    email: EmailStr
    password:str =  Field(min_length=8, max_length=128)
    role:str=Field(default="user")
    created_at: datetime = Field(default_factory=datetime.now)

    @field_validator("password")
    @classmethod
    def validate_password(cls, value:str) -> str:

        if not any(char.isupper() for char in value):
            raise ValueError(
                "Password must contian an uppercase letter"
            )

        if not any( chat.islower() for chat in value):
            raise ValueError(
                "Pasword must contain a lowercase letter"
            )
        if not any( char.isdigit() for char in value):
            raise ValueError(
                "Password must contain a number"
            )

        if not any(not char.isalnum() for char in value):
            raise ValueError(
                "Password must contain a special character"
            )

        return value


    
class LoginModel(BaseModel):
    email: EmailStr
    password: str

