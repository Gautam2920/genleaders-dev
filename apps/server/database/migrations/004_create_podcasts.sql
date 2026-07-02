CREATE TABLE podcasts (
    id BIGSERIAL PRIMARY KEY,

    title VARCHAR(255) NOT NULL,

    slug VARCHAR(255) UNIQUE NOT NULL,

    description TEXT NOT NULL,

    thumbnail TEXT,

    youtube_url TEXT,

    spotify_url TEXT,

    apple_url TEXT,

    duration INTEGER NOT NULL,

    published_at TIMESTAMP,

    created_at TIMESTAMP NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_podcasts_slug
ON podcasts(slug);

CREATE INDEX idx_podcasts_published
ON podcasts(published_at DESC);