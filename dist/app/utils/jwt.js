import jwt, {} from "jsonwebtoken";
const createToken = (payload, secret, { expiresIn }) => {
    if (!expiresIn) {
        throw new Error("expiresIn is required");
    }
    const token = jwt.sign(payload, secret, { expiresIn });
    return token;
};
const verifyToken = (token, secret) => {
    try {
        const decoded = jwt.verify(token, secret);
        return {
            success: true,
            data: decoded
        };
    }
    catch (error) {
        return {
            success: false,
            message: error.message,
            data: null
        };
    }
};
const decodeToken = (token) => {
    try {
        const decoded = jwt.decode(token);
        return decoded;
    }
    catch (error) {
        return null;
    }
};
export const jwtUtils = {
    createToken,
    verifyToken,
    decodeToken
};
//# sourceMappingURL=jwt.js.map