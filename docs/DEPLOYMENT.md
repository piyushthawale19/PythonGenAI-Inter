# Deployment Setup - AI News Dashboard

The application is fully containerized, making it production-ready and easily deployable via Docker and Docker Compose.

## 🐳 Docker Components

### 1. Backend Dockerfile
- **Base Image:** `python:3.11-slim`
- **Exposed Port:** `8000`
- **Runtime:** `uvicorn` with auto-reload option for development.
- **Environment:** Dedicated `.env` support for DB secrets and OpenAI keys.

### 2. Frontend Dockerfile
- **Base Image:** `node:20-alpine`
- **Exposed Port:** `3000`
- **Build Mode:** Supports `next build && next start` for production or `next dev` for testing.

---

## 🏗️ Docker Compose Configuration

The `docker-compose.yml` orchestrates three primary services:

### 1. `db` (PostgreSQL)
- **Image:** `postgres:15-alpine`
- **Volume Persistence:** Stores data in `./postgres_data` to survive container restarts.
- **Health Check:** Ensures the database is ready before the backend starts up.

### 2. `backend` (FastAPI)
- **Dependencies:** Waits for `db` to be healthy.
- **Auto-Migrations:** Runs `models.Base.metadata.create_all()` on startup to ensure a consistent schema.
- **Scheduler:** Initializes a background `APScheduler` for hourly news ingestion.

### 3. `frontend` (Next.js)
- **Environment:** Configured with `NEXT_PUBLIC_API_URL` to point to the backend service.
- **Interactive:** Allows real-time viewing of logs and health status.

---

## 🚀 Running Instructions

### Production Mode
1.  **Clone the Repo.**
2.  **Environment Setup:** Add `OPENAI_API_KEY` to `docker-compose.yml`.
3.  **Command:**
    ```bash
    docker-compose up --build -d
    ```

### Local Dev (No Docker)
1.  **Backend:**
    ```bash
    cd backend && pip install -r requirements.txt
    uvicorn app.main:app --reload
    ```
2.  **Frontend:**
    ```bash
    cd frontend && npm install
    npm run dev
    ```
