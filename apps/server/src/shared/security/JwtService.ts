import jwt from "jsonwebtoken";

import { env } from "../../config/env.js";

export class JwtService {
    generateAccessToken(
        adminId: number,
        email: string,
    ): string {
        return jwt.sign(
            {
                sub: adminId,
                email,
            },
            env.JWT_SECRET,
            {
                expiresIn: env.JWT_EXPIRES_IN,
            },
        );
    }
}

export const jwtService = new JwtService();