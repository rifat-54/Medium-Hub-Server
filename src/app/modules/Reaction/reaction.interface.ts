import type { ReactionType } from "../../../generated/prisma/enums.ts";

export interface ICreateReactionPayload {
    blogId: string;
    type: ReactionType;
}


