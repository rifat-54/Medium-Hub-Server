import { Router } from "express";
import { authController } from "./auth.controller.js";
import { checkAuth } from "../../middleware/checkAuth.js";
import { UserRole } from "../../../generated/prisma/enums.js";
const router = Router();
router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
router.get("/all-users", checkAuth(UserRole.ADMIN), authController.getAllUsers);
router.post("/new-token", authController.getNewtoken);
router.get("/check", checkAuth(), (req, res, next) => {
    res.status(200).json({
        success: true,
        message: "Authenticated",
        data: "user"
    });
});
export const authRoutes = router;
//# sourceMappingURL=auth.routes.js.map