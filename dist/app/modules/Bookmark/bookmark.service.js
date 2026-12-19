import { prisma } from "../../lib/prisma.js";
const createBookmark = async (payload, userId) => {
    const { blogId } = payload;
    console.log("payload:", payload);
    const existingBookmark = await prisma.bookmark.findFirst({
        where: {
            blogId,
            userId,
        },
    });
    if (existingBookmark) {
        const data = await prisma.bookmark.delete({
            where: {
                userId_blogId: {
                    blogId,
                    userId,
                },
            },
        });
        return data;
    }
    const bookmark = await prisma.bookmark.create({
        data: {
            blogId,
            userId,
        },
    });
    return bookmark;
};
const getMyBookmark = async (userId) => {
    const bookmarks = await prisma.bookmark.findMany({
        where: {
            userId,
        },
        include: {
            blog: {
                select: {
                    id: true,
                    title: true,
                    author: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                    category: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            },
        },
    });
    console.log("My Bookmarks:", bookmarks);
    return bookmarks;
};
export const bookmarkService = {
    createBookmark,
    getMyBookmark,
};
//# sourceMappingURL=bookmark.service.js.map