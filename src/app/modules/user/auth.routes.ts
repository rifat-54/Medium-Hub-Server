import { Router } from "express";

import { checkAuth } from "../../middleware/checkAuth.js";

import { UserRole } from "../../../generated/prisma/enums.ts";
import { userController } from "./auth.controller.js";

const router = Router()

router.get("/me",checkAuth(UserRole.ADMIN,UserRole.USER),userController.getMe)
router.get("/getstats",checkAuth(UserRole.ADMIN,UserRole.USER),userController.getStats)

router.get("/getpublicstats",userController.getPublicStats)

router.get("/all-users", checkAuth(UserRole.ADMIN), userController.getAllUsers)
router.patch("/update-status", checkAuth(UserRole.ADMIN), userController.updateUserStatus)


export const userRoutes = router;