# Backend API Design - AI News Dashboard

The backend is built with FastAPI and follows RESTful principles with JWT-based authentication.

## 🔒 Authentication

### POST /api/auth/register
Registers a new user.
- **Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "strongpassword123"
}
```
- **Response (200 OK):**
```json
{
  "access_token": "jwt_token_here",
  "token_type": "bearer",
  "user": { "id": 1, "name": "Jane Doe", "email": "jane@example.com" }
}
```

### POST /api/auth/login
Authenticates a user.
- **Request Body (form-data):**
```
username: email@example.com
password: password123
```
- **Response (200 OK):**
```json
{
  "access_token": "jwt_token_here",
  "token_type": "bearer"
}
```

---

## 📰 News Feed

### GET /api/news
Fetches current news items with pagination.
- **Query Params:** `skip=0`, `limit=50`
- **Response (200 OK):**
```json
[
  {
    "id": 101,
    "title": "OpenAI Unveils Sora Updates",
    "summary": "Full text summary...",
    "url": "https://openai.com/...",
    "published_at": "2024-03-20T12:00:00Z",
    "source": { "id": 1, "name": "OpenAI Blog" },
    "is_favorite": true,
    "is_duplicate": false
  }
]
```

### GET /api/news/{id}
Fetches a single news item.

---

## ⭐ Favorites

### GET /api/news/favorites
Returns current user's favorite articles.

### POST /api/news/favorites
Adds a news item to favorites.
- **Request Body:**
```json
{ "news_item_id": 101 }
```

### DELETE /api/news/favorites/{id}
Removes a favorite by its `news_item_id`.

---

## 🚀 Broadcasting

### POST /api/broadcast
Trigger a broadcast (mocked for MVP).
- **Request Body:**
```json
{
  "platform": "linkedin",
  "news_item_id": 101
}
```
- **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Broadcasted to linkedin",
  "generated_content": "Check out this amazing news about Sora from OpenAI! #AI #Innovation"
}
```
