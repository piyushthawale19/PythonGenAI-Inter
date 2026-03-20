# System Architecture - AI News Dashboard

## 🧠 Architecture Overview

The system follows a modern decoupled architecture with a focus on automated ingestion, intelligent deduplication, and real-time broadcasting.

```mermaid
graph TD
    subgraph Ingestion_Layer [Sources Layer]
        S1[OpenAI Blog]
        S2[arXiv cs.AI]
        S3[Google AI Blog]
        S4[20+ RSS Feeds]
    end

    subgraph Backend_App [FastAPI Backend]
        F[Fetcher Service]
        D[Deduplication Engine]
        L[LLM Summarizer]
        A[API Router]
    end

    subgraph Data_Storage [Storage Layer]
        DB[(PostgreSQL)]
    end

    subgraph Frontend_App [Next.js Frontend]
        UI[Dashboard UI]
        ST[Zustand State]
        RQ[React Query Cache]
    end

    subgraph Delivery [Broadcast Services]
        EM[Email SMTP]
        LI[LinkedIn Creator]
        WA[WhatsApp Gateway]
    end

    %% Flow connections
    Ingestion_Layer -->|RSS Pull| F
    F -->|Raw XML| D
    D -->|TF-IDF Vectorization| DB
    DB -->|Metadata| L
    A <-->|REST API / JWT| UI
    UI -->|Broadcasting Trigger| A
    A -->|Mock/API Logic| Delivery
```

---

## 🏗️ Layer Breakdown

### 1. Ingestion Layer
*   **RSS Puller:** Uses `feedparser` to asynchronously ingest XML feeds from 20+ top-tier AI institutions and journals.
*   **Normalization:** Converts various XML formats (Atom, RSS 2.0) into a standard internal `NewsItem` entity.

### 2. Processing Layer (Backend)
*   **Deduplication Engine:** Implements a TF-IDF vectorization and Cosine Similarity check. It compares incoming titles against the last 1000 items in the database to prevent redundant "breakthrough" news from showing up multiple times.
*   **LLM Summarizer:** Integrated with OpenAI API (GPT-4) to generate concise summaries and platform-specific captions (e.g., professional tone for LinkedIn).

### 3. Storage Layer
*   **PostgreSQL:** Relational database chosen for strict schema enforcement (critical for user-article associations) and high-performance indexing on `published_at` and `is_duplicate`.

### 4. API Layer
*   **FastAPI:** High-performance asynchronous API framework using Pydantic for strict request/response validation.
*   **Security:** JWT-based stateless authentication with `bcrypt` password hashing.

### 5. Frontend & State
*   **Next.js (App Router):** Server-side branding with client-side interactivity.
*   **Zustand:** Lightweight global state for UI mods (Search, Filters, Modal states).
*   **TanStack Query:** Handles server-state caching, optimistic updates for favorites, and automatic background refetching.

### 6. Broadcast Layer
*   **LinkedIn/WhatsApp/Email:** Provides a bridge between static news content and social engagement. Uses AI to tailor the voice of the shared content based on the target platform.
