import type z from 'zod';

import type {
  paramsTransactionSchema,
  paymentTransactionSchema,
  paymentType,
  successPaymentSchema,
  transactionItemSchema,
  transactionSchema,
  transactionStatus,
} from './schema';

export type TransactionSchema = z.infer<typeof transactionSchema>;
export type TransactionItemSchema = z.infer<typeof transactionItemSchema>;
export type PaymentType = z.infer<typeof paymentType>;
export type TransactionStatus = z.infer<typeof transactionStatus>;
export type SuccessPaymentSchema = z.infer<typeof successPaymentSchema>;
export type ParamsTransactionSchema = z.infer<typeof paramsTransactionSchema>['query'];
export type PaymentTransactionSchema = z.infer<typeof paymentTransactionSchema>['body'];

export type TransactionWithItems = TransactionSchema & {
  transaction_items: TransactionItemSchema[];
};
export interface ListTransactions {
  list: TransactionWithItems[];
  next_cursor: string | null;
}
export type TransactionAggregate = Pick<TransactionSchema, 'payment_type'> & {
  _sum: {
    total: number | null;
  };
  _count: {
    id: number;
  };
};
export type ItemsAggregate = Pick<TransactionItemSchema, 'item_id' | 'item_name'> & {
  _sum: {
    quantity: number | null;
  };
};
export interface TransactionReport {
  transitions: TransactionAggregate[];
  items: ItemsAggregate[];
}
export interface ListTransactionReport {
  total_income: number;
  total_transaction: number;
  omzet_tunai: number;
  best_selling_product: {
    item_id: string;
    item_name: string;
    total: number;
  }[];
}
