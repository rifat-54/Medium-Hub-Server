import type { UserStatus } from "../../../generated/prisma/enums.ts";
declare const getAllUsers: () => Promise<{
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string | null;
    role: import("../../../generated/prisma/enums.ts").UserRole;
    bio: string | null;
    status: UserStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}[]>;
declare const updateUserStatus: (userId: string, userStatus: UserStatus, ownerId: string) => Promise<{
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string | null;
    role: import("../../../generated/prisma/enums.ts").UserRole;
    bio: string | null;
    status: UserStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const userServices: {
    getAllUsers: typeof getAllUsers;
    updateUserStatus: typeof updateUserStatus;
};
export {};
//# sourceMappingURL=auth.services.d.ts.map