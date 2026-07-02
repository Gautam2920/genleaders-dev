import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { env } from "../../config/env.js";

import { JwtPayload } from "jsonwebtoken";

interface AuthPayload extends JwtPayload {
    sub: string;
    email: string;
}

export function authenticate(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication required.",
        });
    }

    const token = authHeader.substring(7);

    try {
        const payload = jwt.verify(
            token,
            env.JWT_SECRET,
        ) as AuthPayload;

        req.user = {
            id: Number(payload.sub),
            email: payload.email,
        };

        next();
    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token.",
        });
    }
}