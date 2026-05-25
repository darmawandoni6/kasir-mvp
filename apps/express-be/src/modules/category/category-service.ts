import type { CategoriesCreateInput } from '@repo/database/model';
import type { CategoryList, CategorySchema, CategoryUpdateSchema } from '@repo/utils/schema';

import { Repository } from './category-repository';

export class Service {
  private static instance: Service;
  private repository: Repository;

  private constructor() {
    this.repository = Repository.getInstance();
  }

  static getInstance(): Service {
    if (!this.instance) {
      this.instance = new Service();
    }
    return this.instance;
  }

  async getAllList(): Promise<CategoryList[]> {
    const res = await this.repository.getAll();
    return res;
  }

  async create(data: CategoriesCreateInput): Promise<CategorySchema> {
    const res = await this.repository.create(data);
    return res;
  }

  async update({ id, ...data }: CategoryUpdateSchema): Promise<CategorySchema> {
    const res = await this.repository.update(id, data);
    return res;
  }
}
