import { HttpStatus } from '../helpers/common';

class HttpException extends Error {
  errorData?: unknown;
  code: number;

  constructor(
    message: string,
    statusCode: HttpStatus,
    options?: {
      errorData?: any;
      cause?: unknown;
    }
  ) {
    super(message);
    this.name = this.constructor.name;
    this.errorData = options?.errorData;
    this.code = statusCode;
    Object.setPrototypeOf(this, HttpException.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { HttpException };
