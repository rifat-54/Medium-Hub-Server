import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes.js";
import { CategoryRoutes } from "../modules/Category/category.route.js";
import { blogRoutes } from "../modules/Blog/blog.route.js";
import { reactionRoutes } from "../modules/Reaction/reaction.route.js";
import { bookmarkRoutes } from "../modules/Bookmark/bookmark.route.js";
import { userRoutes } from "../modules/user/auth.routes.js";
const router = Router();
router.use("/auth", authRoutes);
router.use("/category", CategoryRoutes);
router.use("/blog", blogRoutes);
router.use("/reaction", reactionRoutes);
router.use("/bookmark", bookmarkRoutes);
router.use("/user", userRoutes);
export const IndexRoutes = router;
//# sourceMappingURL=index.js.map