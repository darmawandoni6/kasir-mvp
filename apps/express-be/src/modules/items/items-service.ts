import type { ItemsCreateInput } from '@repo/database/model';
import type { ItemCreateSchema, ItemSchema, ItemUpdateSchema, ItemsList } from '@repo/utils/schema';

import { Repository } from './items-repository';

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

  async getAllList(): Promise<ItemsList[]> {
    const res = await this.repository.getAll();
    return res;
  }

  async create(data: ItemCreateSchema): Promise<ItemsList> {
    const payload: ItemsCreateInput = {
      name: data.name,
      selling_price: data.selling_price,
      buying_price: data.buying_price,
      stock: data.stock,
      minimum_stock: data.minimum_stock,
      status: data.status,
      categories: {
        connect: {
          id: data.category_id,
        },
      },
    };
    const res = await this.repository.create(payload);
    return res;
  }

  async update({ id, ...data }: ItemUpdateSchema): Promise<ItemSchema> {
    const res = await this.repository.update(id, data);
    return res;
  }

  async minimumStock(): Promise<ItemSchema[]> {
    const res = await this.repository.minimumStock();
    return res;
  }
}
