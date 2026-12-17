
export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;

    constructor(statusCode: number, message: string, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class BadRequest extends AppError {
    constructor(message = "Bad request") {
        super(400, message);
    }
}

export class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized") {
        super(401, message);
    }
}

export class ForbiddenError extends AppError {
    constructor(message = "Forbidden") {
        super(403, message);
    }
}

export class NotFoundError extends AppError {
    constructor(message = "Not found") {
        super(404, message)
    }
}

export class ConflictError extends AppError {
    constructor(message = "Conflict") {
        super(409, message)
    }
}

export class InternalServerError extends AppError {
    constructor(message = "Server error") {
        super(500, message)
    }
}