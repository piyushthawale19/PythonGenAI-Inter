from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import models, schemas
from app.database import get_db
from app.core.deps import get_current_user

router = APIRouter()

@router.get("/", response_model=List[schemas.NewsItemResponse])
def get_news(
    skip: int = 0, 
    limit: int = 50, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    news = db.query(models.NewsItem).filter(models.NewsItem.is_duplicate == False).order_by(models.NewsItem.published_at.desc()).offset(skip).limit(limit).all()
    
    # Get all favorite news_item_ids for the current user
    fav_ids = set(r[0] for r in db.query(models.Favorite.news_item_id).filter(models.Favorite.user_id == current_user.id).all())
    
    # Set is_favorite on each news item for RHF to use it
    for item in news:
        item.is_favorite = item.id in fav_ids
        
    return news

@router.post("/{news_id}/favorite", deprecated=True)
def toggle_favorite_legacy(
    news_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    # This endpoint is kept for backward compatibility during transition
    news_item = db.query(models.NewsItem).filter(models.NewsItem.id == news_id).first()
    if not news_item:
        raise HTTPException(status_code=404, detail="News item not found")
        
    existing_fav = db.query(models.Favorite).filter(
        models.Favorite.user_id == current_user.id,
        models.Favorite.news_item_id == news_id
    ).first()
    
    if existing_fav:
        db.delete(existing_fav)
        db.commit()
        return {"is_favorite": False, "news_id": news_id}
    else:
        new_fav = models.Favorite(user_id=current_user.id, news_item_id=news_id)
        db.add(new_fav)
        db.commit()
        return {"is_favorite": True, "news_id": news_id}


@router.get("/favorites", response_model=List[schemas.NewsItemResponse])
def get_favorites(
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    news_items = db.query(models.NewsItem).join(models.Favorite).filter(models.Favorite.user_id == current_user.id).all()
    for item in news_items:
        item.is_favorite = True
    return news_items

@router.post("/favorites", response_model=schemas.NewsItemResponse)
def add_favorite(
    payload: schemas.FavoriteCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Check if exists
    news_item = db.query(models.NewsItem).filter(models.NewsItem.id == payload.news_item_id).first()
    if not news_item:
        raise HTTPException(status_code=404, detail="News item not found")
        
    existing_fav = db.query(models.Favorite).filter(
        models.Favorite.user_id == current_user.id,
        models.Favorite.news_item_id == payload.news_item_id
    ).first()
    
    if not existing_fav:
        new_fav = models.Favorite(user_id=current_user.id, news_item_id=payload.news_item_id)
        db.add(new_fav)
        db.commit()
    
    # Return item with favorite status
    news_item.is_favorite = True
    return news_item

@router.delete("/favorites/{news_id}")
def remove_favorite(
    news_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    fav = db.query(models.Favorite).filter(
        models.Favorite.news_item_id == news_id, 
        models.Favorite.user_id == current_user.id
    ).first()
    if not fav:
        raise HTTPException(status_code=404, detail="Favorite not found")
    
    db.delete(fav)
    db.commit()
    return {"detail": "Favorite removed", "is_favorite": False, "news_id": news_id}


