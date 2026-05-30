export interface AppError extends Error {
  statusCode?: number;
  code?: string;
  data?: unknown;
}

export class HttpError extends Error implements AppError {
  constructor(
    message: string,
    public code: string,
    public statusCode: number,
    public data?: unknown,
  ) {
    super(message);

    this.name = "HttpError";

    // wichtig für instanceof checks
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}
