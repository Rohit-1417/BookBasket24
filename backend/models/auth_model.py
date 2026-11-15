from pydantic import BaseModel, EmailStr, Field
class RegistrationModel(BaseModel):
    username : str
    email: EmailStr
    phonenumber: int
    password: str 
    
class LoginModel(BaseModel):
    email: EmailStr
    password: str

