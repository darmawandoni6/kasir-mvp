import http from 'http';

import { env } from '@common/utils/env';
import { Prisma } from '@repo/database/prisma';

import { initApp } from './app';

const isProd = env.NODE_ENV === 'production';
const port = env.PORT || 3000;

const app = initApp(isProd);
const server = http.createServer(app);

server.listen(port, async () => {
  await Prisma.connection();
  console.log(`🚀 Server ready at http://localhost:${port}`);
});

const shutdown = async () => {
  await Prisma.shutdown();
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
