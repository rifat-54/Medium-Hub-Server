import { Router } from "express";
import { checkAuth } from "../../middleware/checkAuth.js";
import { UserRole } from "../../../generated/prisma/enums.js";
import { userController } from "./auth.controller.js";
const router = Router();
router.get("/all-users", checkAuth(UserRole.ADMIN), userController.getAllUsers);
router.patch("/update-status", checkAuth(UserRole.ADMIN), userController.updateUserStatus);
export const userRoutes = router;
//# sourceMappingURL=auth.routes.js.map