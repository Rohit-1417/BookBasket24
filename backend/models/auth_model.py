from pydantic import BaseModel, EmailStr, Field
from datetime import datetime

class RegistrationModel(BaseModel):
    username : str
    email: EmailStr
    password: str
    role:str=Field(default="user")
    created_at: datetime = Field(default_factory=datetime.now)

    
class LoginModel(BaseModel):
    email: EmailStr
    password: str

