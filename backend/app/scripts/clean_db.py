import re
from app.database import SessionLocal
from app.models import NewsItem

def clean_html(raw_html):
    if not raw_html:
        return ""
    cleanr = re.compile('<.*?>')
    cleantext = re.sub(cleanr, '', raw_html)
    cleantext = cleantext.replace('&nbsp;', ' ').replace('&hellip;', '...')
    return " ".join(cleantext.split())

def main():
    db = SessionLocal()
    try:
        items = db.query(NewsItem).all()
        print(f"Cleaning {len(items)} news items...")
        for item in items:
            item.summary = clean_html(item.summary)[:500]
            item.title = clean_html(item.title)
        db.commit()
        print("Success: DB cleaned.")
    except Exception as e:
        print(f"Error: {str(e)}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    main()
