import { NotFoundError } from "../../shared/errors/NotFoundError.js";
import { ValidationError } from "../../shared/errors/ValidationError.js";

import { CategoryRepository } from "../category/category.repository.js";

import { ArticleRepository } from "./article.repository.js";
import {
    CreateArticleDto,
    UpdateArticleDto,
} from "./article.validation.js";

export class ArticleService {
    constructor(
        private readonly repository = new ArticleRepository(),
        private readonly categoryRepository = new CategoryRepository(),
    ) { }

    async getPublishedArticles() {
        return this.repository.findPublished();
    }

    async getArticleBySlug(slug: string) {
        const article = await this.repository.findBySlug(slug);

        if (!article || article.status !== "published") {
            throw new NotFoundError("Article");
        }

        return article;
    }

    async createArticle(
        dto: CreateArticleDto,
        authorId: number,
    ) {
        const category =
            await this.categoryRepository.findById(
                dto.category_id,
            );

        if (!category) {
            throw new ValidationError(
                "Category does not exist.",
            );
        }

        const existing =
            await this.repository.findBySlug(dto.slug);

        if (existing) {
            throw new ValidationError(
                "Slug already exists.",
            );
        }

        const publishedAt =
            dto.status === "published"
                ? new Date()
                : null;

        return this.repository.create(
            dto,
            authorId,
            publishedAt,
        );
    }

    async updateArticle(
        id: number,
        dto: UpdateArticleDto,
    ) {
        const article =
            await this.repository.findById(id);

        if (!article) {
            throw new NotFoundError("Article");
        }

        const updated = {
            ...article,
            ...dto,
        };

        if (
            dto.category_id &&
            dto.category_id !== article.category_id
        ) {
            const category =
                await this.categoryRepository.findById(
                    dto.category_id,
                );

            if (!category) {
                throw new ValidationError(
                    "Category does not exist.",
                );
            }
        }

        if (
            dto.slug &&
            dto.slug !== article.slug
        ) {
            const existing =
                await this.repository.findBySlug(
                    dto.slug,
                );

            if (
                existing &&
                existing.id !== article.id
            ) {
                throw new ValidationError(
                    "Slug already exists.",
                );
            }
        }

        if (
            article.status === "draft" &&
            updated.status === "published" &&
            !article.published_at
        ) {
            updated.published_at = new Date();
        }

        return this.repository.update(updated);
    }

    async deleteArticle(id: number) {
        const article = await this.repository.findById(id);

        if (!article) {
            throw new NotFoundError("Article");
        }

        const deleted = await this.repository.delete(id);

        if (!deleted) {
            throw new ValidationError(
                "Failed to delete article.",
            );
        }
    }

    async getAllArticles() {
        return this.repository.findAllForAdmin();
    }

    async getArticleById(id: number) {
        const article = await this.repository.findById(id);

        if (!article) {
            throw new NotFoundError("Article");
        }

        return article;
    }
}