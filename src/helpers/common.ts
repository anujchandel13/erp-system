export const response = {
  statuses: {
    success: 'success',
    error: 'error',
  },
  create(
    res: any,
    status: string,
    data: any,
    message: string = '',
    code: number = HttpStatus.OK,
    technicalDetails?: any
  ) {
    if (code) {
      res.status(code);
    }
    return res.json({ status, data, message, technicalDetails });
  },
};

export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  INTERNAL_SERVER_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
}
