/* Error types */

/**
 * Represents a generic application error.
 */
export class AppError extends Error {
  constructor(public message: string, public code: number) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * Represents a not found error.
 */
export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}

/**
 * Represents an unauthorized error.
 */
export class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(message, 401);
    this.name = 'UnauthorizedError';
  }
}