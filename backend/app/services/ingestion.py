import feedparser
from datetime import datetime
from email.utils import parsedate_to_datetime
from sqlalchemy.orm import Session
from app import models
from app.services.dedup import is_duplicate
import logging

import re
import logging
from app.services.dedup import is_duplicate


logger = logging.getLogger(__name__)

def clean_html(raw_html):
    """Remove HTML tags from a string."""
    if not raw_html:
        return ""
    cleanr = re.compile('<.*?>')
    cleantext = re.sub(cleanr, '', raw_html)
    # Also handle common entities or extra whitespace
    cleantext = cleantext.replace('&nbsp;', ' ').replace('&hellip;', '...')
    return " ".join(cleantext.split())


# List of 20+ AI news RSS feeds and APIs for ingestion
RSS_FEEDS = [
    {"name": "OpenAI Blog", "url": "https://openai.com/blog/rss.xml"},
    {"name": "Google AI Blog", "url": "https://blog.google/technology/ai/rss/"},
    {"name": "Meta AI", "url": "https://ai.meta.com/blog/rss/"},
    {"name": "Anthropic News", "url": "https://www.anthropic.com/news.xml"},
    {"name": "DeepMind", "url": "https://deepmind.google/blog/rss.xml"},
    {"name": "Hugging Face Blog", "url": "https://huggingface.co/blog/feed.xml"},
    {"name": "TechCrunch AI", "url": "https://techcrunch.com/category/artificial-intelligence/feed/"},
    {"name": "VentureBeat AI", "url": "https://venturebeat.com/category/ai/feed/"},
    {"name": "The Verge Tech", "url": "https://www.theverge.com/ai-artificial-intelligence/rss/index.xml"},
    {"name": "Wired AI", "url": "https://www.wired.com/feed/category/ai/latest"},
    {"name": "MIT Technology Review", "url": "https://www.technologyreview.com/topic/artificial-intelligence/feed/"},
    {"name": "Y Combinator Blog", "url": "https://blog.ycombinator.com/rss/"},
    {"name": "arXiv cs.AI", "url": "https://rss.arxiv.org/rss/cs.AI"},
    {"name": "arXiv cs.CL", "url": "https://rss.arxiv.org/rss/cs.CL"},
    {"name": "arXiv cs.LG", "url": "https://rss.arxiv.org/rss/cs.LG"},
    {"name": "PapersWithCode", "url": "https://paperswithcode.com/rss/"},
    {"name": "Product Hunt (AI tag)", "url": "https://www.producthunt.com/feed?category=artificial-intelligence"},
    {"name": "Hacker News (AI keywords)", "url": "https://hnrss.org/newest?q=AI"},
    {"name": "Two Minute Papers (YouTube)", "url": "https://www.youtube.com/feeds/videos.xml?channel_id=UCbfYPyITQ-7l4upoX8nvctg"},
    {"name": "Reddit r/MachineLearning", "url": "https://www.reddit.com/r/MachineLearning/.rss"},
    {"name": "Microsoft AI Blog", "url": "https://blogs.microsoft.com/ai/feed/"},
    {"name": "Stability AI Blog", "url": "https://stability.ai/blog?format=rss"}
]


def fetch_and_store_news(db: Session):
    # Ensure sources exist in DB
    sources_map = {}
    for feed in RSS_FEEDS:
        db_source = db.query(models.Source).filter(models.Source.url == feed["url"]).first()
        if not db_source:
            db_source = models.Source(name=feed["name"], url=feed["url"])
            db.add(db_source)
            db.commit()
            db.refresh(db_source)
        sources_map[feed["url"]] = db_source

    # Get recent existing titles for deduplication (last 1000 items)
    recent_items = db.query(models.NewsItem.title).order_by(models.NewsItem.id.desc()).limit(1000).all()
    existing_titles = [item[0] for item in recent_items]

    new_items_count = 0
    duplicates_count = 0

    for feed in RSS_FEEDS:
        try:
            logger.info(f"Fetching feed: {feed['name']}")
            parsed_feed = feedparser.parse(feed["url"])
            source_id = sources_map[feed["url"]].id

            # Process top 5 entries to avoid overwhelming on first run
            for entry in parsed_feed.entries[:5]: 
                title = entry.get('title', '')
                link = entry.get('link', '')
                summary = entry.get('summary', '') or entry.get('description', '')
                
                # Check for exact URL match first (fastest)
                if db.query(models.NewsItem).filter(models.NewsItem.url == link).first():
                    continue

                # Parse publication date
                pub_date = datetime.utcnow()
                if 'published_parsed' in entry and entry.published_parsed:
                    pub_date = datetime(*entry.published_parsed[:6])
                elif 'updated_parsed' in entry and entry.updated_parsed:
                    pub_date = datetime(*entry.updated_parsed[:6])

                # Deduplication logic
                duplicate_flag = is_duplicate(title, existing_titles)
                if duplicate_flag:
                    duplicates_count += 1
                else:
                    existing_titles.append(title)

                # Clean the summary and title
                clean_summary = clean_html(summary)
                clean_title = clean_html(title)

                news_item = models.NewsItem(
                    title=clean_title,
                    summary=clean_summary[:500], # Truncate for DB safety
                    url=link,
                    published_at=pub_date,
                    is_duplicate=duplicate_flag,
                    source_id=source_id
                )

                db.add(news_item)
                new_items_count += 1
                
            db.commit() # Commit per feed for partial success
        except Exception as e:
            logger.error(f"Error processing feed {feed['name']}: {str(e)}")
            db.rollback()
            continue

    logger.info(f"Ingestion complete. Added: {new_items_count}, Duplicates marked: {duplicates_count}")
    return new_items_count, duplicates_count

