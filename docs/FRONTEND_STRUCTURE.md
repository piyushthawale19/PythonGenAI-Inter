# Frontend Dashboard Structure - AI News Dashboard

The frontend is a modern, single-page application (SPA) built with Next.js and optimized for rapid delivery and smooth user experience.

## 📄 Pages

- **Login / Signup:** 
  - Validated forms using **React Hook Form** and **Zod**.
  - Controlled inputs strictly managed via `Controller` for high state reliability.
- **Dashboard (Feed):** 
  - Dynamic discovery of the latest AI news with live search and source filtering.
  - Infinite scroll/pagination via **TanStack Query**.
- **Favorites:** 
  - Dedicated view that pulls user-specific saved articles directly from the backend.
- **Settings:** 
  - Placeholder for future user profile management and preferences.

---

## 🏗️ Components

### 1. Layout Components
- **Sidebar:** Navigation and category links.
- **Navbar:** Identity, breadcrumbs, and notification toggles.
- **Layout:** Higher-order component that handles authentication-state hydration and auth-gating using `useEffect`.

### 2. UI Components
- **NewsCard:** The core display unit. Shows source, date, title, and summary with star toggles for favoriting.
- **Broadcast Modal:** Interactive modal allowing users to select platform (LinkedIn, Email, etc.) and preview AI-generated captions.
- **Skeleton Loaders:** Prevents layout shift during data fetching.

---

## 🧠 State Management & API

### Zustand (Client State)
Used for lightweight, global UI states like:
- `searchTerm`: Stored globally for cross-page persistence.
- `sourceFilter`: Filtering logic for the news feed.
- `authStore`: Manages JWT tokens and basic user metadata in `localStorage`.

### TanStack Query (Server State)
The "brain" of data fetching:
- **`useNewsFeed`**: Pulls the 50 most recent articles from `/api/news`.
- **`useFavorites`**: Pulls stored items from `/api/news/favorites`.
- **`useToggleFavorite`**: Implements **Optimistic Updates**. The star icon fills/unfills immediately, and if the API call fails, the cache is automatically reverted to the last known good state.

---

## 🎨 Professional UI Design
- **Color Palette:** Clean high-contrast dark-mode friendly palette with Indigo/Violet primary accents.
- **Animations:** Uses `framer-motion` for smooth list transitions and modal pop-ins.
- **Responsiveness:** Mobile-first design with a grid that scales from 1 column to 3 columns.
