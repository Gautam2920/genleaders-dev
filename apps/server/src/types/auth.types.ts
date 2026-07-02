import { JwtPayload } from "jsonwebtoken";

export interface AuthPayload extends JwtPayload {
    sub: string;
    email: string;
}