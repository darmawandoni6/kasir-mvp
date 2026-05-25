import jwt from 'jsonwebtoken';

import { env } from './env';

export const generateToken = (data: object): string => {
  const exp: number = Number(env.EXP_TOKEN);

  const token = jwt.sign(data, env.ACCESS_TOKEN, { expiresIn: `${exp}D` });
  return token;
};
