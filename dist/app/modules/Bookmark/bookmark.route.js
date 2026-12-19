import express from 'express';
import { bookmarkController } from './bookmark.controller.js';
import { checkAuth } from '../../middleware/checkAuth.js';
import { UserRole } from '../../../generated/prisma/enums.js';
const router = express.Router();
router.get("/", checkAuth(UserRole.USER, UserRole.ADMIN), bookmarkController.getMyBookmark);
router.post("/", checkAuth(UserRole.USER), bookmarkController.createBookmark);
export const bookmarkRoutes = router;
//# sourceMappingURL=bookmark.route.js.map