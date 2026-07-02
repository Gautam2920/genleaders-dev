import { Router } from "express";
import categoryRoutes from "../modules/category/category.routes.js";
import authRoutes from "../modules/auth/auth.routes.js";
import articleRoutes from "../modules/article/article.routes.js";
import adminRoutes from "../modules/admin/admin.routes.js";

const router = Router();

router.get("/health", (_, res) => {
    res.json({
        success: true,
        message: "GenLeaders API running",
    });
});

router.use("/categories", categoryRoutes);

router.use("/auth", authRoutes);

router.use("/articles", articleRoutes);

router.use("/admin", adminRoutes);

export default router;