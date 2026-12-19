import "dotenv/config";
interface EnvConfig {
    NODE_ENV: 'development' | 'production';
    FRONTEND_URL: string;
    BETTER_AUTH_URL: string;
    ACCESS_TOKEN_SECRET: string;
    REFRESH_TOKEN_SECRET: string;
    ACCESS_TOKEN_EXPIRE_IN: string;
    REFRESH_TOKEN_EXPIRE_IN: string;
    ADMIN: {
        email: string;
        pass: string;
    };
}
export declare const envVariables: EnvConfig;
export {};
//# sourceMappingURL=env.d.ts.map