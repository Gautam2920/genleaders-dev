import { Request, Response } from "express";

import { ApiResponse } from "../../shared/utils/ApiResponse.js";
import { ArticleService } from "../article/article.service.js";

export class AdminController {
    constructor(
        private readonly articleService = new ArticleService(),
    ) { }

    getArticles = async (_: Request, res: Response) => {
        const articles =
            await this.articleService.getAllArticles();

        return res.json(
            ApiResponse.success(
                "Articles fetched successfully.",
                articles,
            ),
        );
    };

    getArticle = async (
        req: Request,
        res: Response,
    ) => {
        const id = Number(req.params.id);

        const article =
            await this.articleService.getArticleById(id);

        return res.json(
            ApiResponse.success(
                "Article fetched successfully.",
                article,
            ),
        );
    };

    updateArticle = async (
        req: Request,
        res: Response,
    ) => {
        const id = Number(req.params.id);

        const article =
            await this.articleService.updateArticle(
                id,
                req.body,
            );

        return res.json(
            ApiResponse.success(
                "Article updated successfully.",
                article,
            ),
        );
    };

    deleteArticle = async (
        req: Request,
        res: Response,
    ) => {
        const id = Number(req.params.id);

        await this.articleService.deleteArticle(id);

        return res.json(
            ApiResponse.success(
                "Article deleted successfully.",
            ),
        );
    };
}