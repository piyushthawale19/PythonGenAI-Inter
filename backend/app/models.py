from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=True)
    hashed_password = Column(String, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    favorites = relationship("Favorite", back_populates="user")
    broadcasts = relationship("BroadcastLog", back_populates="user")

class Source(Base):
    __tablename__ = "sources"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    url = Column(String, unique=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    news_items = relationship("NewsItem", back_populates="source")

class NewsItem(Base):
    __tablename__ = "news_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    summary = Column(Text, nullable=True)
    url = Column(String, unique=True, nullable=False)
    published_at = Column(DateTime(timezone=True), nullable=True)
    tags = Column(String, nullable=True) # Stored as comma separated or JSON string MVP
    is_duplicate = Column(Boolean, default=False)
    source_id = Column(Integer, ForeignKey("sources.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    source = relationship("Source", back_populates="news_items")
    favorites = relationship("Favorite", back_populates="news_item")
    broadcasts = relationship("BroadcastLog", back_populates="news_item")

class Favorite(Base):
    __tablename__ = "favorites"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    news_item_id = Column(Integer, ForeignKey("news_items.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="favorites")
    news_item = relationship("NewsItem", back_populates="favorites")

    __table_args__ = (UniqueConstraint('user_id', 'news_item_id', name='_user_news_fav_uc'),)


class BroadcastLog(Base):
    __tablename__ = "broadcast_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    news_item_id = Column(Integer, ForeignKey("news_items.id"))
    platform = Column(String, nullable=False) # 'email', 'linkedin', 'whatsapp'
    status = Column(String, default="success")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="broadcasts")
    news_item = relationship("NewsItem", back_populates="broadcasts")
