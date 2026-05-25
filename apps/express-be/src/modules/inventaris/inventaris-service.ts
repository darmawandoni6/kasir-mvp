import type { InventoryStockCreateSchema, ItemsList } from '@repo/utils/schema';

import { Repository } from './inventaris-repository';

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

  async create(payload: InventoryStockCreateSchema): Promise<ItemsList> {
    const res = await this.repository.create(payload);
    return res;
  }
}
