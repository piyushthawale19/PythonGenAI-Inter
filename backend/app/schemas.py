from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    name: Optional[str] = None
    password: str


class UserResponse(UserBase):
    id: int
    name: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class SourceResponse(BaseModel):
    id: int
    name: str
    url: str
    class Config:
        from_attributes = True

class NewsItemResponse(BaseModel):
    id: int
    title: str
    summary: Optional[str] = None
    url: str
    published_at: Optional[datetime] = None
    tags: Optional[str] = None
    is_duplicate: bool
    source_id: int
    source: SourceResponse
    created_at: datetime
    is_favorite: bool = False

    class Config:
        from_attributes = True


class FavoriteResponse(BaseModel):
    id: int
    user_id: int
    news_item: NewsItemResponse
    created_at: datetime

    class Config:
        from_attributes = True

class FavoriteCreate(BaseModel):
    news_item_id: int

class BroadcastRequest(BaseModel):

    news_item_id: int
    platform: str # email, linkedin, whatsapp

class BroadcastResponse(BaseModel):
    message: str
    platform: str
    generated_content: Optional[str] = None
