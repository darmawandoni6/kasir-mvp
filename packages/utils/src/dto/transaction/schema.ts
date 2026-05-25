import z from 'zod';

import { PaymentType, TransactionStatus } from '@repo/database/enum';

import { dateSchema } from '../shared/all';

export const paymentType = z
  .enum([PaymentType.CASH, PaymentType.EWALLET, PaymentType.QRIS, PaymentType.TRANSFER], 'Payment type is invalid')
  .default(PaymentType.CASH);

export const transactionStatus = z
  .enum(
    [TransactionStatus.CANCELLED, TransactionStatus.PENDING, TransactionStatus.SUCCESS],
    'Transaction status is invalid',
  )
  .default(TransactionStatus.PENDING);

export const transactionSchema = z
  .object({
    id: z.uuid('Transaction id must be a valid UUID'),
    invoice_number: z.string().min(1, 'Invoice number cannot be empty'),
    subtotal: z.number().int('Subtotal must be an integer').min(0, 'Subtotal cannot be negative').default(0),
    total: z.number().int('Total must be an integer').min(0, 'Total cannot be negative').default(0),
    payment_receive: z
      .number()
      .int('Payment receive must be an integer')
      .min(0, 'Payment receive cannot be negative')
      .default(0),
    chance: z.number().int('Chance must be an integer').min(0, 'Chance cannot be negative').default(0),
    payment_type: paymentType,
    payment_proof: z.string().optional().nullable(),
    status: transactionStatus,
  })
  .extend(dateSchema.shape);

export const transactionItemSchema = z
  .object({
    id: z.uuid('Transaction item id must be a valid UUID'),
    item_name: z.string().min(1, 'Item name cannot be empty'),
    selling_price: z.number().int('Selling price must be an integer').min(0, 'Selling price cannot be negative'),
    buying_price: z.number().int('Buying price must be an integer').min(0, 'Buying price cannot be negative'),
    quantity: z.number().int('Quantity must be an integer').min(1, 'Quantity must be at least 1'),
    subtotal: z.number().int('Subtotal must be an integer').min(0, 'Subtotal cannot be negative'),
    transaction_id: z.uuid('Transaction id must be a valid UUID'),
    item_id: z.uuid('Item id must be a valid UUID'),
  })
  .extend(dateSchema.shape);

export const successPaymentSchema = transactionSchema.extend({
  transaction_items: transactionItemSchema
    .pick({
      item_id: true,
      item_name: true,
      quantity: true,
      selling_price: true,
    })
    .array()
    .default([]),
});

export const paymentSetrukObjectSchema = successPaymentSchema.nullish().transform(data =>
  successPaymentSchema
    .extend({
      id: successPaymentSchema.shape.id.optional().default(''),
      invoice_number: successPaymentSchema.shape.invoice_number.optional().default(''),
    })
    .parse(data ?? {}),
);

export const paramsTransactionSchema = z.object({
  query: z.object({
    limit: z.coerce.number(),
    cursor: z.string().optional(),
    search: z.string().optional(),
  }),
});

export const paymentTransactionSchema = z.object({
  body: z.object({
    transaction: transactionSchema
      .omit({
        subtotal: true,
        total: true,
        created_at: true,
        updated_at: true,
      })
      .refine(data => data.status === 'PENDING', {
        message: "Transaction status must be 'Pending'",
        path: ['status'], // Error will be attached to status field
      }),
    items: z
      .array(
        transactionItemSchema.omit({
          transaction_id: true,
          updated_at: true,
          created_at: true,
          id: true,
          subtotal: true,
        }),
      )
      .min(1),
  }),
});
