CREATE TABLE linkedin_features (
    id BIGSERIAL PRIMARY KEY,

    title VARCHAR(255) NOT NULL,

    slug VARCHAR(255) NOT NULL UNIQUE,

    description TEXT NOT NULL,

    image TEXT NOT NULL,

    linkedin_url TEXT NOT NULL,

    author_id BIGINT NOT NULL,

    published BOOLEAN NOT NULL DEFAULT FALSE,

    published_at TIMESTAMP,

    created_at TIMESTAMP NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_linkedin_author
        FOREIGN KEY (author_id)
        REFERENCES admins(id)
        ON DELETE RESTRICT
);