import type { PaymentTypeSchema } from '@dto/transaction';

export const PAYMENT_METHOD: PaymentTypeSchema[] = ['CASH', 'EWALLET', 'QRIS', 'TRANSFER'] as const;
