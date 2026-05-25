import * as dotenv from 'dotenv';

import { PrismaPg } from '@prisma/adapter-pg';
import { logger } from '@repo/utils/helper';

import { PrismaClient } from '../generated/client/client';

dotenv.config({
  path: '../../.env',
});

class PrismaConfig {
  private static instance: PrismaConfig;
  private prismaClient: PrismaClient;

  private constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });

    this.prismaClient = new PrismaClient({
      adapter,
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'event', level: 'error' },
      ],
      transactionOptions: { maxWait: 5000, timeout: 15000 },
    });
  }

  static getInstance(): PrismaConfig {
    if (!this.instance) {
      this.instance = new PrismaConfig();
    }

    return this.instance;
  }

  get PrismaClient(): PrismaClient {
    return this.prismaClient;
  }

  async connection() {
    await this.prismaClient.$connect();
    logger.info('✅ Database connected...');
  }

  async shutdown() {
    await this.prismaClient.$disconnect();
    logger.info('🛑 Database disconnected...');
  }
}

export const Prisma = PrismaConfig.getInstance();
export const prisma = Prisma.PrismaClient;
