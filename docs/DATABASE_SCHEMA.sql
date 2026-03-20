-- PostgreSQL Schema for AI News Dashboard

-- 1. Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Sources Table
CREATE TABLE sources (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    url VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. News Items Table
CREATE TABLE news_items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(512) NOT NULL,
    summary TEXT,
    url VARCHAR(512) UNIQUE NOT NULL,
    published_at TIMESTAMP WITH TIME ZONE,
    is_duplicate BOOLEAN DEFAULT FALSE,
    source_id INTEGER REFERENCES sources(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Favorites Table
CREATE TABLE favorites (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    news_item_id INTEGER REFERENCES news_items(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT _user_news_fav_uc UNIQUE (user_id, news_item_id)
);

-- 5. Broadcast Logs Table
CREATE TABLE broadcast_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    news_item_id INTEGER REFERENCES news_items(id) ON DELETE CASCADE,
    platform VARCHAR(50) NOT NULL, -- 'email', 'linkedin', 'whatsapp'
    status VARCHAR(50) DEFAULT 'success',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_news_published_at ON news_items(published_at DESC);
CREATE INDEX idx_news_source ON news_items(source_id);
CREATE INDEX idx_fav_user ON favorites(user_id);
