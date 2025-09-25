import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';

type TJwtPayload = {
  userId: Types.ObjectId;
  email: string;
  role: string;
};

export const createToken = (
  jwtPayload: TJwtPayload,
  secretKey: string,
  expiresIn: string,
) => {
  return jwt.sign(jwtPayload, secretKey, {
    expiresIn,
  } as jwt.SignOptions);
};
