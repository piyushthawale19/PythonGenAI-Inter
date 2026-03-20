# AI Integration & Sources Guide - AI News Dashboard

## 📰 AI News Sources (20+ Top-Tier Feeds)

The system automatically pulls from 20+ specialized AI news sources to ensure comprehensive coverage.

| Source Name | Ingestion Type | Category |
| ----------- | --------------- | -------- |
| **OpenAI Blog** | RSS / API | Institutional |
| **Google AI Blog** | RSS Feed | Institutional |
| **DeepMind Blog** | RSS Feed | Institutional |
| **Meta AI Blog** | RSS Feed | Institutional |
| **Anthropic News** | RSS / XML | Institutional |
| **Hugging Face Blog** | RSS / API | Community |
| **TechCrunch AI** | RSS Feed | Tech Journalism |
| **VentureBeat AI** | RSS Feed | Business AI |
| **The Verge AI** | RSS Feed | Consumer Tech |
| **Wired AI** | RSS Feed | General Tech |
| **MIT Tech Review** | RSS Feed | Academic/Research |
| **Stability AI** | RSS Feed | Open Source |
| **Microsoft AI Blog** | RSS Feed | Business AI |
| **Y Combinator Blog** | RSS Feed | Startups |
| **arXiv (cs.AI)** | RSS / API | Research Papers |
| **arXiv (cs.CL)** | RSS / API | NLP Research |
| **arXiv (cs.LG)** | RSS / API | Machine Learning |
| **PapersWithCode** | RSS Feed | Applied AI |
| **Product Hunt - AI**| RSS Feed | AI SaaS |
| **Hacker News - AI** | RSS / XML | Tech Community |
| **r/MachineLearning**| RSS Feed | Discussions |

---

## 🧠 AI Integration Breakdown

### 1. LLM Summarization (GPT-4)
The backend service processes long-form content and generates a **Concise, Professional Summary**. 
- **Goal:** Allow users to get the key takeaways in under 15 seconds.
- **Tone:** Professional, objective, and information-dense.

### 2. LinkedIn & Social Creator
For every favorited news item, the user can trigger a **Social Caption Generator**.
- **Process:** The LLM takes the title and summary and drafts a platform-specific post.
- **Optimization:** Includes relevant hashtags (e.g., `#AI #MachineLearning #SaaS`) and an engaging "hook" for LinkedIn professionals.

### 3. Semantic Deduplication Logic
To keep the dashboard high-signal, we implement a **Smarter-than-URL Deduction Logic**:
- **Algorithm:** TF-IDF (Term Frequency-Inverse Document Frequency).
- **Process:** We vectorize incoming article titles and calculate **Cosine Similarity** against the last 1000 items in the DB.
- **Deduplication:** If two articles from different sources have a similarity score > 0.85, the newest one is marked `is_duplicate=True` and hidden from the primary feed.
