import { HttpException } from './httpException';

export function isHttpException(error: unknown): error is HttpException {
  return error instanceof HttpException;
}
