import Jwt, { Secret, SignOptions } from 'jsonwebtoken';
import type { StringValue } from 'ms';

export interface IAuthorization {
  userId: number;
  companyId: number;
  roleId: number;
  roleName?: string;
}

export const signJwt = async (
  data: IAuthorization,
  secret: Secret,
  expireTime: StringValue
) => {
  try {
    const options: SignOptions = {
      expiresIn: expireTime,
    };
    return Jwt.sign(data, secret, options);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const verifyJwt = async (token: string, secret: Secret) => {
  return new Promise((resolve, reject) => {
    Jwt.verify(token, secret, (err, decoded) => {
      if (err) {
        if (err.name === 'TokenExpiredError') {
          resolve(null);
        } else {
          reject(new Error('Your token is invalid'));
        }
      } else {
        resolve(decoded);
      }
    });
  });
};