import type { ICreateReactionPayload } from "./reaction.interface.js";
import { ReactionType } from "../../../generated/prisma/enums.ts";
declare const createReaction: (payload: ICreateReactionPayload, userId: string) => Promise<{
    id: string;
    userId: string;
    blogId: string;
    type: ReactionType;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const reactionService: {
    createReaction: typeof createReaction;
};
export {};
//# sourceMappingURL=reaction.service.d.ts.map