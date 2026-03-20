from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
from contextlib import asynccontextmanager

from app.database import engine, get_db, SessionLocal
from app import models
from app.api import auth, news, broadcast
from app.services.ingestion import fetch_and_store_news

models.Base.metadata.create_all(bind=engine)

def pull_news_job():
    db = SessionLocal()
    try:
        fetch_and_store_news(db)
    finally:
        db.close()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Start scheduler
    scheduler = BackgroundScheduler()
    # Pull news every hour
    scheduler.add_job(pull_news_job, CronTrigger(minute='0'))
    scheduler.start()
    
    yield
    
    # Shutdown
    scheduler.shutdown()

app = FastAPI(title="AI News Dashboard MVP", lifespan=lifespan)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For MVP
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(news.router, prefix="/api/news", tags=["News"])
app.include_router(broadcast.router, prefix="/api/broadcast", tags=["Broadcast"])

@app.get("/")
def health_check():
    return {"status": "ok", "message": "FastAPI is running"}

@app.post("/api/admin/refresh-feeds")
def manual_refresh():
    # Admin endpoint to trigger a news pull immediately (for MVP demoing)
    pull_news_job()
    return {"status": "ok", "message": "Triggered news refresh successfully"}
