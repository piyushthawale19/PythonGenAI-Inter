# AI News Aggregation & Broadcasting Dashboard

A high-performance, production-ready SaaS system for aggregating, intelligently deduplicating, and broadcasting the latest AI breakthroughs. This application serves as a central hub for researchers, developers, and AI enthusiasts.

---

## 🏗️ System Architecture

The project follows a modern **Decoupled Architecture** with a FastAPI backend and a Next.js (App Router) frontend, orchestrated via Docker.

```mermaid
graph TD
    subgraph Ingestion_Layer [Sources Layer]
        S[20+ AI News Feeds / RSS / APIs]
    end

    subgraph Backend_App [FastAPI Backend]
        F[Fetcher Service]
        D[Semantic Deduplication Engine]
        A[REST API / JWT Auth]
    end

    subgraph Data_Storage [Storage Layer]
        DB[(PostgreSQL)]
    end

    subgraph Frontend_App [Next.js Frontend]
        UI[Dashboard / Feed / Favorites]
        RQ[React Query Server-State Mgt]
    end

    %% Flow connections
    S -->|RSS Pull| F
    F -->|Raw XML| D
    D -->|TF-IDF Similarity| DB
    A <-->|REST API / JWT| UI
    UI -->|Broadcasting Trigger| A
```

**[Read full Architecture Documentation →](./docs/ARCHITECTURE.md)**

---

## 🚀 Key Features

- **20+ Automated Ingestion Sources:** Pulls directly from OpenAI, Google DeepMind, Anthropic, Meta AI, arXiv, and more.
- **Intelligent Semantic Deduplication:** Uses TF-IDF vectorization and Cosine Similarity to hide redundant news across multiple platforms.
- **User Persistence & Favorites:** Secure authentication system with "Favorites" sync across devices.
- **AI-Powered Broadcasting:** Uses GPT-4 to generate professional LinkedIn captions and platform-specific summaries.
- **Modern Dashboard UI:** Fully responsive, dark-mode-ready interface with real-time search and source filtering.
- **Enterprise-Ready Deployment:** Fully containerized via Docker and Docker Compose.

---

## 🛠️ Technical Stack

- **Backend:** Python (FastAPI), SQLAlchemy (ORM), APScheduler, JWT for Auth, bcrypt.
- **Frontend:** TypeScript (Next.js 15+), TailwindCSS 4, TanStack React Query 5 (Caching/Optimistic Updates), Zustand 5, Framer Motion (Animations).
- **Database:** PostgreSQL 15.
- **Infrastructure:** Docker, Docker Compose.

---

## 🌐 News Ingestion Sources

The system monitors 20+ specialized feeds including:
- **Major Labs:** OpenAI Blog, Google DeepMind, Meta AI, Anthropic News, Stability AI, Microsoft AI.
- **Research Domains:** arXiv (cs.AI, cs.CL, cs.LG), PapersWithCode.
- **Tech Journals:** TechCrunch AI, VentureBeat, Wired, MIT Technology Review.
- **Communities:** Hugging Face Blog, Product Hunt AI, Hacker News AI keywords, r/MachineLearning.

**[Full Source List & Ingestion Logic →](./docs/AI_SOURCES.md)**

---

## 🐳 Quick Start (Docker)

1.  **Clone the Repository**
2.  **Configure Environment:**
    Ensure you add your `OPENAI_API_KEY` in the `backend` section of the `docker-compose.yml` file.
3.  **Run the entire stack:**
    ```bash
    docker-compose up --build -d
    ```
4.  **Access points:**
    - **Frontend Dashboard:** `http://localhost:3000`
    - **Interactive API Docs:** `http://localhost:8000/docs`

---

## 💻 Local Development (No Docker)

### Backend
1.  Navigate to `backend/`.
2.  Install dependencies: `pip install -r requirements.txt`.
3.  Run migrations/setup: `uvicorn app.main:app --reload`.

### Frontend
1.  Navigate to `frontend/`.
2.  Install dependencies: `npm install`.
3.  Run dev server: `npm run dev`.

---

## 📜 Full Documentation Links
- [Architecture & Flow](./docs/ARCHITECTURE.md)
- [Database Schema (SQL)](./docs/DATABASE_SCHEMA.sql)
- [API Design Specification](./docs/API_DESIGN.md)
- [Frontend Structure & UI/UX](./docs/FRONTEND_STRUCTURE.md)
- [Deployment & Docker Setup](./docs/DEPLOYMENT.md)
- [AI Sources & Deduplication Logic](./docs/AI_SOURCES.md)

---

### 🛡️ Core Reliability Rules
- **Authentication:** All private routes are protected by stateless JWT middleware.
- **Persistence:** Favorites are written directly to PostgreSQL with strict constraint enforcement.
- **Real-Time UI:** Optimistic updates allow the interface to stay responsive during network latency.
- **Data Integrity:** bcrypt is used for all password handling; never storing plain text.

