from pydantic import BaseModel, EmailStr, Field
class RegistrationModel(BaseModel):
    username : str
    email: EmailStr
    phonenumber: int
    password: str 