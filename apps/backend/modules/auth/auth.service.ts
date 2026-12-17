import { prisma } from "../../../../packages/db";
import { ConflictError, UnauthorizedError } from "../../lib/errors";
import { signJwt } from "../../lib/jwt";
import { comparePassword, hashPassword } from "../../lib/password";
import type { LoginInput, SignupInput } from "./auth.schema";

export async function signup(input: SignupInput) {
    const { email, password, firstName, lastName } = input;

    const existingUser = await prisma.user.findUnique({
        where: {
            email
        }
    })

    if(existingUser) {
        throw new ConflictError("An account with this email already exists");
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            firstName,
            lastName
        }
    })

    return { user: toSafeUser(user) };

}

export async function login(input: LoginInput) {
    const { email, password } = input;

    const user = await prisma.user.findUnique({
        where: {
            email
        }
    })

    if(!user) {
        throw new UnauthorizedError("Invalid email or password");
    }

    const isValid = comparePassword(password, user.password);

    if(!isValid) {
        throw new UnauthorizedError("Invalid email or password");
    }

    const token = signJwt({ userId: user.id, email: user.email });

    return { user: toSafeUser(user), token }
}

export async function getCurrentUser(userId: string) {
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        }
    })

    if(!user) {
        throw new UnauthorizedError("User does not exists");
    }

    return toSafeUser(user);
}

function toSafeUser(user: { password: string;  [key: string]: unknown }) {
    const { password, ...safe } = user;
    return safe;
}