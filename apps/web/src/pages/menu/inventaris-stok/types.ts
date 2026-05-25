import type { TypeInventorySchema } from '@repo/utils/schema';

export interface ItemAdjustmentForm {
  type: TypeInventorySchema;
  item_id: string;
  quantity: string;
  note: string;

  name: string;
  minimum_stock: string;
  stock: string;
}
