import type { TypeInventorySchema } from '@repo/utils/schema';

import type { ItemAdjustmentForm } from './types';

export const defaultValues: ItemAdjustmentForm = {
  type: 'ADD',
  item_id: '',
  quantity: '',
  note: '',
  name: '',
  minimum_stock: '',
  stock: '',
} as const;

export const adjustmentOption: Options<TypeInventorySchema>[] = [
  { label: 'Tambah (+)', value: 'ADD' },
  { label: 'Kurangi (-)', value: 'DIFF' },
] as const;
