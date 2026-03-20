import openai
from app.core.config import settings

client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)

def generate_linkedin_caption(title: str, summary: str) -> str:
    if not settings.OPENAI_API_KEY:
        return f"🔥 Exciting news in AI: {title}\n\nHere is a quick summary: {summary}\n\n#AI #TechNews #Innovation [MOCK GENERATED CONTENT - API KEY MISSING]"

    prompt = f"Write an engaging, professional LinkedIn post caption for a news article with the title '{title}' and the following summary: '{summary}'. Include relevant hashtags. Keep it under 3 paragraphs."
    
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "You are a professional social media manager specializing in tech and AI."},
            {"role": "user", "content": prompt}
        ],
        max_tokens=150
    )
    return response.choices[0].message.content.strip()

def summarize_text(text: str) -> str:
    if not settings.OPENAI_API_KEY:
        return text[:200] + "... [MOCK SUMMARY]"

    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "You are a specialized AI assistant that summarizes news articles concisely."},
            {"role": "user", "content": f"Summarize the following AI news in 2-3 sentences:\n\n{text}"}
        ],
        max_tokens=100
    )
    return response.choices[0].message.content.strip()
