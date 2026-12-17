import jwt from "jsonwebtoken";

interface JwtPayload {
    userId: string;
    email: string;
}

const JWT_SECRET = process.env.JWT_SECRET as string;

export function signJwt(payload: JwtPayload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export function verifyJwt(token: string) {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
}