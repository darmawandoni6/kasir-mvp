import { prisma as prismaClient } from '@repo/database/prisma';
import type { InventoryStockCreateSchema, ItemsList } from '@repo/utils/schema';

export class Repository {
  private static instance: Repository;
  private prisma = prismaClient;

  private constructor() {}

  static getInstance(): Repository {
    if (!this.instance) {
      this.instance = new Repository();
    }
    return this.instance;
  }
  async create(data: InventoryStockCreateSchema): Promise<ItemsList> {
    const itemId = data.item_id;
    const quantity = data.quantity;

    const res = await this.prisma.$transaction(async tx => {
      const item = await tx.items.findUnique({
        where: { id: itemId },
      });

      if (!item) {
        throw new Error('Item not found');
      }

      let newStock = item.stock;

      if (data.type === 'ADD') {
        newStock += quantity;
      } else if (data.type === 'DIFF') {
        newStock -= quantity;
        if (newStock < 0) {
          throw new Error('Insufficient stock for this adjustment');
        }
      }

      // Update Item Stock
      const items = tx.items.update({
        where: { id: itemId },
        data: { stock: newStock },
        include: {
          categories: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });

      // Create Inventory Stock Record
      const inventoryStock = tx.inventoryStock.create({
        data: {
          quantity: data.quantity,
          note: data.note,
          type: data.type,
          item_id: data.item_id,
        },
      });

      const [res] = await Promise.all([items, inventoryStock]);
      return res;
    });

    return res;
  }
}
