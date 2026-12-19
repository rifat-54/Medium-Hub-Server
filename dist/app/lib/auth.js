import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma.js";
import { UserRole } from "../../generated/prisma/enums.js";
// your prisma client instance
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "sqlite", ...etc
    }),
    emailAndPassword: {
        enabled: true,
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                // input: false,
                defaultValue: UserRole.USER, // default role for new users
            },
        }
    }
});
//# sourceMappingURL=auth.js.map