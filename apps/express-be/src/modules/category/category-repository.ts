import type { CategoriesCreateInput, CategoriesUpdateInput, CategoriesWhereInput } from '@repo/database/model';
import { prisma } from '@repo/database/prisma';
import type { CategoryList, CategorySchema } from '@repo/utils/schema';

export class Repository {
  private static instance: Repository;
  private categories = prisma.categories;

  private constructor() {}

  static getInstance(): Repository {
    if (!this.instance) {
      this.instance = new Repository();
    }
    return this.instance;
  }

  async create(data: CategoriesCreateInput): Promise<CategorySchema> {
    const res = await this.categories.create({ data });
    return res;
  }

  async getAllPOS(where: CategoriesWhereInput = {}): Promise<CategorySchema[]> {
    const res = await this.categories.findMany({
      where,
    });
    return res;
  }
  async getAll(): Promise<CategoryList[]> {
    const res = await this.categories.findMany({
      include: {
        _count: {
          select: {
            items: true,
          },
        },
      },
      orderBy: {
        updated_at: 'desc',
      },
    });
    return res;
  }

  async update(id: string, data: CategoriesUpdateInput): Promise<CategorySchema> {
    const res = await this.categories.update({ where: { id }, data });
    return res;
  }
}
