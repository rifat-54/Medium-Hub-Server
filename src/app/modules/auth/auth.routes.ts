import { Router } from "express";
import { authController } from "./auth.controller.js";
import { checkAuth } from "../../middleware/checkAuth.js";
import type { NextFunction, Request, Response } from "express";
import { UserRole } from "../../../generated/prisma/enums.ts";

const router = Router()

router.post("/register", authController.registerUser)
router.post("/login", authController.loginUser)
router.post("/logout",checkAuth(UserRole.ADMIN,UserRole.USER),authController.logOut)

router.get("/all-users", checkAuth(UserRole.ADMIN), authController.getAllUsers)

router.post("/new-token", authController.getNewtoken)

router.get("/check", checkAuth(), (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({
        success: true,
        message: "Authenticated",
        data: "user"
    })
})

export const authRoutes = router;