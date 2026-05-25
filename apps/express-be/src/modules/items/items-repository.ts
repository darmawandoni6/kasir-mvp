import type { ItemsCreateInput, ItemsUpdateInput, ItemsWhereInput } from '@repo/database/model';
import { prisma } from '@repo/database/prisma';
import type { ItemSchema, ItemsList } from '@repo/utils/schema';

export class Repository {
  private static instance: Repository;
  private items = prisma.items;

  private constructor() {}

  static getInstance(): Repository {
    if (!this.instance) {
      this.instance = new Repository();
    }
    return this.instance;
  }

  async create(data: ItemsCreateInput): Promise<ItemsList> {
    const res = await this.items.create({
      data,
      include: { categories: { select: { id: true, name: true } } },
    });
    return res;
  }

  async getAll(where: ItemsWhereInput = {}): Promise<ItemsList[]> {
    const res = await this.items.findMany({
      where,
      include: {
        categories: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        updated_at: 'desc',
      },
    });
    return res;
  }

  async update(id: string, data: ItemsUpdateInput): Promise<ItemSchema> {
    const res = await this.items.update({
      where: { id },
      data,
      include: { categories: { select: { id: true, name: true } } },
    });
    return res;
  }

  async minimumStock(): Promise<ItemSchema[]> {
    const res = await this.items.findMany({
      where: {
        stock: {
          lt: this.items.fields.minimum_stock,
        },
      },
      orderBy: {
        stock: 'asc',
      },
    });
    return res;
  }
}
