
import { UserRole, type UserStatus } from "../../../generated/prisma/enums.ts";
import AppError from "../../errorHelpers/appError.js";
import { prisma } from "../../lib/prisma.js";
import status from "http-status";


const getMe=async(email:string)=>{
    const user=await prisma.user.findUnique({
      where:{
        email
      }
    })
    if(!user){
      throw new AppError(status.NOT_FOUND,"User not found")
    }
    console.log("Current user => ",user)
    return user;
}

const getAllUsers = async () => {
  const data = await prisma.user.findMany()

  return data;
}


const updateUserStatus = async (userId: string, userStatus: UserStatus, ownerId: string) => {

  if (userId === ownerId) {
    throw new AppError(status.FORBIDDEN, "You cannot update your own status");
  }
  
  const data = await prisma.user.update({
    where: { id: userId },
    data: { status: userStatus }
  })

  return data;
}



const getAdminDashboardStats = async () => {
  const [
    totalUsers,
    activeUsers,
    suspendedUsers,
    totalBlogs,
    publishedBlogs,
    draftBlogs,
    archivedBlogs,
    rejectedBlogs,
    bannedBlogs,
    totalComments,
    totalCategories,
    totalReactions,
    totalBookmarks,
  ] = await Promise.all([
    prisma.user.count({
      where: { isDeleted: false },
    }),

    prisma.user.count({
      where: {
        status: "ACTIVE",
        isDeleted: false,
      },
    }),

    prisma.user.count({
      where: {
        status: "SUSPENDED",
        isDeleted: false,
      },
    }),

    prisma.blog.count(),

    prisma.blog.count({
      where: { status: "PUBLISHED" },
    }),

    prisma.blog.count({
      where: { status: "DRAFT" },
    }),

    prisma.blog.count({
      where: { status: "ARCHIVED" },
    }),

    prisma.blog.count({
      where: { status: "REJECTED" },
    }),

    prisma.blog.count({
      where: { status: "BANNED" },
    }),

    prisma.comment.count(),

    prisma.category.count(),

    prisma.reaction.count({
      where: { type: "LIKE" },
    }),

    prisma.bookmark.count(),
  ]);

  return {
    users: {
      total: totalUsers,
      active: activeUsers,
      suspended: suspendedUsers,
    },

    blogs: {
      total: totalBlogs,
      published: publishedBlogs,
      draft: draftBlogs,
      archived: archivedBlogs,
      rejected: rejectedBlogs,
      banned: bannedBlogs,
    },

    engagement: {
      totalComments,
      totalLikes: totalReactions,
      totalBookmarks,
    },

    categories: {
      total: totalCategories,
    },
  };
};

const getUserDashboardStats = async (userId: string) => {
  const [
    totalBlogs,
    publishedBlogs,
    draftBlogs,
    archivedBlogs,
    totalLikes,
    totalCommentsReceived,
    totalCommentsMade,
    totalBookmarks,
  ] = await Promise.all([
    // Total blogs created by user
    prisma.blog.count({
      where: {
        authorId: userId,
      },
    }),

    // Published blogs
    prisma.blog.count({
      where: {
        authorId: userId,
        status: "PUBLISHED",
      },
    }),

    // Draft blogs
    prisma.blog.count({
      where: {
        authorId: userId,
        status: "DRAFT",
      },
    }),

    // Archived blogs
    prisma.blog.count({
      where: {
        authorId: userId,
        status: "ARCHIVED",
      },
    }),

    // Total likes received on user's blogs
    prisma.reaction.count({
      where: {
        type: "LIKE",
        blog: {
          authorId: userId,
        },
      },
    }),

    // Total comments received on user's blogs
    prisma.comment.count({
      where: {
        blog: {
          authorId: userId,
        },
      },
    }),

    // Total comments made by user
    prisma.comment.count({
      where: {
        authorId: userId,
      },
    }),

    // Total bookmarks saved by user
    prisma.bookmark.count({
      where: {
        userId,
      },
    }),
  ]);

  return {
    blogs: {
      total: totalBlogs,
      published: publishedBlogs,
      draft: draftBlogs,
      archived: archivedBlogs,
    },

    engagement: {
      totalLikes,
      totalCommentsReceived,
    },

    activity: {
      totalCommentsMade,
      totalBookmarks,
    },
  };
};


const getStats = async (userId: string, userRole: UserRole) => {
  if (userRole === UserRole.ADMIN) {
    return await getAdminDashboardStats();
  }

  if (userRole === UserRole.USER) {
    return await getUserDashboardStats(userId);
  }

  throw new AppError(status.FORBIDDEN, "Unauthorized access");
};


const getPublicStats = async () => {
  const [
    totalWriters,
    totalBlogs,
    totalCategories,
    totalComments,
    totalLikes,
  ] = await Promise.all([
    prisma.user.count({
      where: {
        role: "USER",
        status: "ACTIVE",
        isDeleted: false,
      },
    }),

    prisma.blog.count({
      where: {
        status: "PUBLISHED",
      },
    }),

    prisma.category.count({
      where: {
        blogs: {
          some: {
            status: "PUBLISHED",
          },
        },
      },
    }),

    prisma.comment.count({
      where: {
        blog: {
          status: "PUBLISHED",
        },
      },
    }),

    prisma.reaction.count({
      where: {
        type: "LIKE",
        blog: {
          status: "PUBLISHED",
        },
      },
    }),
  ]);

  return {
    totalWriters,
    totalBlogs,
    totalCategories,
    totalComments,
    totalLikes,
  };
};



export const userServices = {
  getAdminDashboardStats,
  getMe,
  getAllUsers,
  updateUserStatus,
  getStats,
  getPublicStats
};