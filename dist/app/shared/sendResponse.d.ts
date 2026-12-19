import type { Response } from "express";
interface IRequestData<T> {
    httpStatusCode: number;
    success?: boolean;
    message?: string;
    data?: T | null;
    meta?: {
        page?: number;
        limit?: number;
        total?: number;
        totalPage?: number;
    };
}
export declare const sendResponse: <T>(res: Response, responseData: IRequestData<T>) => void;
export {};
//# sourceMappingURL=sendResponse.d.ts.map