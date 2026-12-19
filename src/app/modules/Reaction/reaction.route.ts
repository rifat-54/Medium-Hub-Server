import express from 'express';
import { reactionController } from './reaction.controller.js';
import { checkAuth } from '../../middleware/checkAuth.js';
import { UserRole } from '../../../generated/prisma/enums.ts';
import { validateRequest } from '../../middleware/validateRequest.js';
import reactionValidation from './reaction.validation.js';


const router = express.Router();

router.post("/", checkAuth(UserRole.USER, UserRole.ADMIN), validateRequest(reactionValidation.reactionZodSchema), reactionController.createReaction);

export const reactionRoutes = router;
