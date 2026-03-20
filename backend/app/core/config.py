import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI News Dashboard"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://ai_news_user:ai_news_password@localhost:5432/ai_news_db")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "super_secret_jwt_key_develop_only")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

    class Config:
        case_sensitive = True

settings = Settings()
