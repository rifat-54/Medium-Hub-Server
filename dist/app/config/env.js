import "dotenv/config";
const loadEnvVariables = () => {
    const requiredEnvVariables = [
        'NODE_ENV',
        'FRONTEND_URL',
        'BETTER_AUTH_URL',
        'ACCESS_TOKEN_SECRET',
        'REFRESH_TOKEN_SECRET',
        'ACCESS_TOKEN_EXPIRE_IN',
        'REFRESH_TOKEN_EXPIRE_IN',
        'ADMIN_EMAIL',
        'ADMIN_PASS'
    ];
    requiredEnvVariables.forEach((variable) => {
        if (!process.env[variable]) {
            throw new Error(`Missing required environment variable: ${variable}`);
        }
    });
    return {
        NODE_ENV: process.env.NODE_ENV,
        FRONTEND_URL: process.env.FRONTEND_URL,
        BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
        ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
        REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
        ACCESS_TOKEN_EXPIRE_IN: process.env.ACCESS_TOKEN_EXPIRE_IN,
        REFRESH_TOKEN_EXPIRE_IN: process.env.REFRESH_TOKEN_EXPIRE_IN,
        ADMIN: {
            email: process.env.ADMIN_EMAIL,
            pass: process.env.ADMIN_PASS
        }
    };
};
export const envVariables = loadEnvVariables();
//# sourceMappingURL=env.js.map