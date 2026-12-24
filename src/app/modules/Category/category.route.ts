import express from 'express';
import { categoryController } from './category.controller.js';
import { checkAuth } from '../../middleware/checkAuth.js';
import { UserRole } from '../../../generated/prisma/enums.ts';

const router = express.Router();

router.post("/", checkAuth(UserRole.ADMIN, UserRole.USER), categoryController.createCategory)
router.get("/", categoryController.getAllCategory)
router.get("/all", categoryController.getAllCategoriesWithSearchFeature)
router.patch("/:id", checkAuth(UserRole.ADMIN), categoryController.updateCategory)
router.delete("/:id", checkAuth(UserRole.ADMIN), categoryController.deleteCategory)

export const CategoryRoutes = router;
