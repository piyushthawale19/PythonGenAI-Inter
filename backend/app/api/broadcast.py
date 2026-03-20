from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import get_db
from app.core.deps import get_current_user
from app.services.ai import generate_linkedin_caption

router = APIRouter()

@router.post("/", response_model=schemas.BroadcastResponse)
def broadcast_news(
    request: schemas.BroadcastRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    news_item = db.query(models.NewsItem).filter(models.NewsItem.id == request.news_item_id).first()
    if not news_item:
        raise HTTPException(status_code=404, detail="News item not found")

    platform = request.platform.lower()
    generated_content = None

    if platform == "email":
        # Mock Email Sending
        message = f"Successfully emailed out: {news_item.title}"
    elif platform == "whatsapp":
        # Mock WhatsApp API Sending
        message = f"Successfully sent WhatsApp message for: {news_item.title}"
    elif platform == "linkedin":
        # Generate LinkedIn Caption using AI
        try:
            generated_content = generate_linkedin_caption(news_item.title, news_item.summary)
            message = "Successfully generated LinkedIn caption and dispatched mock broadcast"
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"AI generation failed: {str(e)}")
    else:
        raise HTTPException(status_code=400, detail="Invalid platform. Choose email, whatsapp, or linkedin.")

    # Log broadcast
    log_entry = models.BroadcastLog(
        user_id=current_user.id,
        news_item_id=news_item.id,
        platform=platform,
        status="success"
    )
    db.add(log_entry)
    db.commit()

    return schemas.BroadcastResponse(
        message=message,
        platform=platform,
        generated_content=generated_content
    )
