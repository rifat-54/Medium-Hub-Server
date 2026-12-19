import status from "http-status";
import { prisma } from "../../lib/prisma.js";
import AppError from "../../errorHelpers/appError.js";
import { ReactionType } from "../../../generated/prisma/enums.js";
const createReaction = async (payload, userId) => {
    console.log("reaction payload", payload, userId);
    const { blogId, type } = payload;
    const blog = await prisma.blog.findUnique({
        where: {
            id: blogId
        }
    });
    if (!blog) {
        throw new AppError(status.BAD_REQUEST, "Blog not found");
    }
    const existingReaction = await prisma.reaction.findFirst({
        where: {
            blogId: blogId,
            userId: userId
        }
    });
    if (existingReaction) {
        if (existingReaction.type === type) {
            const data = await prisma.reaction.update({
                where: {
                    userId_blogId: {
                        blogId,
                        userId,
                    }
                },
                data: {
                    type: ReactionType.NONE
                }
            });
            return data;
        }
        else {
            const data = await prisma.reaction.update({
                where: {
                    userId_blogId: {
                        blogId,
                        userId,
                    }
                },
                data: {
                    type: type
                }
            });
            return data;
        }
    }
    const data = await prisma.reaction.create({
        data: {
            blogId,
            userId,
            type: type
        }
    });
    return data;
};
export const reactionService = {
    createReaction,
};
//# sourceMappingURL=reaction.service.js.map