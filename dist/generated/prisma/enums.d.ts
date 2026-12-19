export declare const UserRole: {
    readonly USER: 'USER';
    readonly ADMIN: 'ADMIN';
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export declare const UserStatus: {
    readonly ACTIVE: 'ACTIVE';
    readonly SUSPENDED: 'SUSPENDED';
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const BlogStatus: {
    readonly DRAFT: 'DRAFT';
    readonly PUBLISHED: 'PUBLISHED';
    readonly ARCHIVED: 'ARCHIVED';
    readonly REJECTED: 'REJECTED';
    readonly BANNED: 'BANNED';
};
export type BlogStatus = (typeof BlogStatus)[keyof typeof BlogStatus];
export declare const ReactionType: {
    readonly LIKE: 'LIKE';
    readonly DISLIKE: 'DISLIKE';
    readonly NONE: 'NONE';
};
export type ReactionType = (typeof ReactionType)[keyof typeof ReactionType];
//# sourceMappingURL=enums.d.ts.map