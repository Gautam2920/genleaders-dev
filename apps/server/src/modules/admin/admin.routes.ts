import { Router } from "express";

import { authenticate } from "../../middleware/auth/authenticate.js";
import { asyncHandler } from "../../shared/utils/asyncHandler.js";

import { AdminController } from "./admin.controller.js";

import { updateArticleSchema } from "../article/article.validation.js";

import { validate } from "../../middleware/validate.js";

const router = Router();

const controller = new AdminController();

router.use(authenticate);

router.get(
    "/articles",
    asyncHandler(controller.getArticles),
);

router.get(
    "/articles/:id",
    asyncHandler(controller.getArticle),
);

router.patch(
    "/articles/:id",
    validate(updateArticleSchema),
    asyncHandler(controller.updateArticle),
);

router.delete(
    "/articles/:id",
    asyncHandler(controller.deleteArticle),
);

export default router;