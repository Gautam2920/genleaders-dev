import { Router } from "express";

import { asyncHandler } from "../../shared/utils/asyncHandler.js";
import { validate } from "../../middleware/validate.js";

import { CategoryController } from "./category.controller.js";
import { createCategorySchema } from "./category.validation.js";

import { authenticate } from "../../middleware/auth/authenticate.js";

const router = Router();

const controller = new CategoryController();

router.get("/", asyncHandler(controller.getAll));

router.get("/:id", asyncHandler(controller.getById));

router.post(
    "/",
    authenticate,
    validate(createCategorySchema),
    asyncHandler(controller.create),
);

router.patch(
    "/:id",
    authenticate,
    validate(createCategorySchema),
    asyncHandler(controller.update),
);

router.delete(
    "/:id",
    authenticate,
    asyncHandler(controller.delete),
);

export default router;