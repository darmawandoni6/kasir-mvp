import * as dotenv from 'dotenv';

dotenv.config({
  path: '../../.env',
});

export const env = {
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.BACKEND_PORT,
  ACCESS_TOKEN: process.env.ACCESS_TOKEN || '',
  EXP_TOKEN: process.env.EXP_TOKEN || '',
};
