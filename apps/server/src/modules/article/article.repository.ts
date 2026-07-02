import { BaseRepository } from "../../shared/utils/BaseRepository.js";

import { Article } from "./article.types.js";
import {
    CreateArticleDto,
    UpdateArticleDto,
} from "./article.validation.js";

export class ArticleRepository extends BaseRepository {

    async findAll(): Promise<Article[]> {
        const result =
            await this.db.query<Article>(
                `
                SELECT *
                FROM articles
                ORDER BY created_at DESC
                `,
            );

        return result.rows;
    }

    async findPublished(): Promise<Article[]> {
        const result =
            await this.db.query<Article>(
                `
                SELECT *
                FROM articles
                WHERE status = 'published'
                ORDER BY published_at DESC
                `,
            );

        return result.rows;
    }

    async findById(
        id: number,
    ): Promise<Article | null> {
        return this.queryOne<Article>(
            `
            SELECT *
            FROM articles
            WHERE id = $1
            `,
            [id],
        );
    }

    async findBySlug(
        slug: string,
    ): Promise<Article | null> {
        return this.queryOne<Article>(
            `
            SELECT *
            FROM articles
            WHERE slug = $1
            `,
            [slug],
        );
    }

    async create(
        data: CreateArticleDto,
        authorId: number,
        publishedAt?: Date | null,
    ): Promise<Article> {
        return this.queryOne<Article>(
            `
            INSERT INTO articles (
                title,
                slug,
                excerpt,
                content,
                cover_image,
                author_id,
                category_id,
                reading_time,
                is_featured,
                status
            )
            VALUES (
                $1,$2,$3,$4,$5,$6,$7,$8,$9,$10
            )
            RETURNING *
            `,
            [
                data.title,
                data.slug,
                data.excerpt,
                JSON.stringify(data.content),
                data.cover_image ?? null,
                authorId,
                data.category_id,
                data.reading_time,
                data.is_featured,
                data.status,
            ],
        ) as Promise<Article>;
    }

    async update(article: Article): Promise<Article> {
        const result = await this.db.query<Article>(
            `
        UPDATE articles
        SET
            title = $1,
            slug = $2,
            excerpt = $3,
            content = $4,
            cover_image = $5,
            category_id = $6,
            reading_time = $7,
            is_featured = $8,
            status = $9,
            published_at = $10,
            updated_at = NOW()
        WHERE id = $11
        RETURNING *
        `,
            [
                article.title,
                article.slug,
                article.excerpt,
                article.content,
                article.cover_image,
                article.category_id,
                article.reading_time,
                article.is_featured,
                article.status,
                article.published_at,
                article.id,
            ],
        );

        return result.rows[0];
    }

    async delete(id: number): Promise<boolean> {
        const result = await this.db.query(
            `
        DELETE FROM articles
        WHERE id = $1
        `,
            [id],
        );

        return result.rowCount === 1;
    }

    async findAllForAdmin(): Promise<Article[]> {
        const result = await this.db.query<Article>(`
        SELECT *
        FROM articles
        ORDER BY updated_at DESC
    `);

        return result.rows;
    }

}