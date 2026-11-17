from pydantic import BaseModel, Field
from typing import Optional

class CreateBook(BaseModel):
    title:str=Field(min_length=1)
    author:str
    description:str
    price:float=Field(gt=0)
    category:str
    language:str
    stock:int =Field(default=0, ge=0)
    cover_iamge:Optional[str] =None
    is_active:bool=True

