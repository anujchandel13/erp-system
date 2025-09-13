import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { Request, Response, NextFunction } from 'express';
import { translate } from '../../helpers/multilingual';
import * as commonMethods from '../../helpers/common';
const {
  response: {
    statuses: { error: errorStatus },
    create: createResponse,
  },
  HttpStatus,
} = commonMethods;

const validateDTO = (
  DTOClass: any,
  source: 'body' | 'params' | 'query',
  errorMessageKey: string
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dtoInstance = plainToInstance(DTOClass, req[source], {
        excludeExtraneousValues: true,
        enableImplicitConversion: true,
      });
      
      
      const translateObj = translate(req.headers.lang);

      if (!dtoInstance) {
        return createResponse(
          res,
          errorStatus,
          {},
          translateObj.__('INVALID_REQUEST'),
          HttpStatus.BAD_REQUEST
        );
      }
      
      const errors = await validate(dtoInstance);

      if (errors.length > 0) {
        const uniqueErrors = extractErrors(errors, source, translateObj);

        return createResponse(
          res,
          errorStatus,
          {},
          translateObj.__(errorMessageKey),
          HttpStatus.UNPROCESSABLE_ENTITY,
          Array.from(uniqueErrors.values())
        );
      }

      if (source === 'query') {
        for (const key of Object.keys(req.query)) {
          delete (req.query as any)[key];
        }
        Object.assign(req.query, dtoInstance);
      } else {
        req[source] = dtoInstance;
      }
      
      next();
    } catch (error: any) {
      
      return createResponse(
        res,
        errorStatus,
        {},
        error.message ?? 'Please try again',
        error.code ?? HttpStatus.BAD_REQUEST,
        error.errorData ?? []
      );
    }
  };
};

const extractErrors = (
  errors: any[],
  source: 'body' | 'params' | 'query',
  translateObj: any,
  parentPath = ''
) => {
  const extracted = new Map();

  const processError = (error: any, currentPath: string) => {
    const fullPath = currentPath
      ? `${currentPath}.${error.property}`
      : error.property;

    if (error.constraints && !extracted.has(fullPath)) {
      const firstMessage = Object.values(error.constraints)[0];
      extracted.set(fullPath, {
        type: source === 'body' ? 'field' : source,
        value: error.value ?? '',
        msg: translateObj.__(firstMessage),
        path: fullPath,
        location: source,
      });
    }

    if (Array.isArray(error.children)) {
      for (const child of error.children) {
        processError(child, fullPath);
      }
    }
  };

  for (const error of errors) {
    processError(error, parentPath);
  }

  return extracted;
};

export const validateBodyDTO = (DTOClass: any) =>
  validateDTO(DTOClass, 'body', 'HEADERS_MISSING');

export const validateParamsDTO = (DTOClass: any) =>
  validateDTO(DTOClass, 'params', 'HEADERS_MISSING');

export const validateQueryDTO = (DTOClass: any) =>
  validateDTO(DTOClass, 'query', 'HEADERS_MISSING');
