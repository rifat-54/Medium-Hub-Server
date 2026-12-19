import type { ICreateBookmarkPayload } from "./bookmark.interface.js";
declare const createBookmark: (payload: ICreateBookmarkPayload, userId: string) => Promise<{
    id: string;
    userId: string;
    blogId: string;
    createdAt: Date;
}>;
declare const getMyBookmark: (userId: string) => Promise<({
    blog: {
        author: {
            id: string;
            name: string;
        };
        category: {
            id: string;
            name: string;
        } | null;
        id: string;
        title: string;
    };
} & {
    id: string;
    userId: string;
    blogId: string;
    createdAt: Date;
})[]>;
export declare const bookmarkService: {
    createBookmark: typeof createBookmark;
    getMyBookmark: typeof getMyBookmark;
};
export {};
//# sourceMappingURL=bookmark.service.d.ts.map