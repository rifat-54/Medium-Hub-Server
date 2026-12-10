import { Router } from "express";

import { checkAuth } from "../../middleware/checkAuth";

import { UserRole } from "../../../../generated/prisma/enums";
import { userController } from "./auth.controller";

const router = Router()


router.get("/all-users", checkAuth(UserRole.ADMIN), userController.getAllUsers)
router.patch("/update-status", checkAuth(UserRole.ADMIN), userController.updateUserStatus)


export const userRoutes = router;