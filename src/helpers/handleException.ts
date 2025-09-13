import { HttpException } from '../exceptions/httpException';
import { isHttpException } from '../exceptions/isHttpException';
import { HttpStatus } from './common';

export function handleAsHttpException(
  error: unknown,
  message = 'An unexpected error occurred'
) {
  if (isHttpException(error)) {
    throw error;
  }

  const err = error as Error;

  throw new HttpException(err?.message || message, HttpStatus.BAD_REQUEST, {
    errorData: [{ error: err.message }],
  });
}
