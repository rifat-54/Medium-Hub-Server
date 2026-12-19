import { Prisma } from "../../generated/prisma/client.js";
import type { IErrorResponse } from "../interface/error.interface.js";
export declare const handlePrismaClientKnownRequestError: (error: Prisma.PrismaClientKnownRequestError) => {
    success: boolean;
    statusCode: number;
    message: string;
    errorSource: {
        path: string;
        message: string;
    }[];
};
export declare const handlePrismaClientUnknownRequestError: (error: Prisma.PrismaClientUnknownRequestError) => {
    success: boolean;
    statusCode: 500;
    message: string;
    errorSources: {
        path: string;
        message: string;
    }[];
};
export declare const handlePrismaClientValidationError: (error: Prisma.PrismaClientValidationError) => {
    success: boolean;
    statusCode: 400;
    message: string;
    errorSources: {
        path: string | undefined;
        message: string;
    }[];
};
export declare const handlerPrismaClientInitializationError: (error: Prisma.PrismaClientInitializationError) => IErrorResponse;
export declare const handlerPrismaClientRustPanicError: () => IErrorResponse;
//# sourceMappingURL=handlePrismaErrors.d.ts.map