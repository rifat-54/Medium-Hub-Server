import type { ILoginUserPayload, IRegisterUserPayload } from "./auth.interface.js";
declare const getAllUsers: () => Promise<{
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string | null;
    role: import("../../../generated/prisma/enums.ts").UserRole;
    bio: string | null;
    status: import("../../../generated/prisma/enums.ts").UserStatus;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}[]>;
declare const registerUser: (payload: IRegisterUserPayload) => Promise<{
    user: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        emailVerified: boolean;
        name: string;
        image?: string | null | undefined;
        role: string | null | undefined;
    };
    access_token: string;
    refresh_token: string;
    token: string | null;
} | {
    user: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        emailVerified: boolean;
        name: string;
        image?: string | null | undefined;
        role: string | null | undefined;
    };
    access_token: string;
    refresh_token: string;
    token: string | null;
}>;
declare const loginUser: (payload: ILoginUserPayload) => Promise<{
    redirect: boolean;
    url?: string | undefined;
    user: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        emailVerified: boolean;
        name: string;
        image?: string | null | undefined;
        role: string | null | undefined;
    };
    access_token: string;
    refresh_token: string;
    token: string;
}>;
declare const getNewtoken: (refreshToken: string, sessionToken: string) => Promise<{
    access_token: string;
    refresh_token: string;
    token: string;
}>;
export declare const authServices: {
    registerUser: typeof registerUser;
    loginUser: typeof loginUser;
    getAllUsers: typeof getAllUsers;
    getNewtoken: typeof getNewtoken;
};
export {};
//# sourceMappingURL=auth.services.d.ts.map