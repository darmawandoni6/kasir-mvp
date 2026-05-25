import type { TransactionCreateInput, TransactionUpdateInput } from '@repo/database/model';
import type {
  ItemSchema,
  ListTransactionReport,
  ListTransactions,
  ParamsTransactionSchema,
  PaymentSetrukSchema,
  PaymentTransactionSchema,
  TransactionSchema,
  TransactionWithItems,
} from '@repo/utils/schema';

import { Repository } from './transaction-repository';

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

  private generateInvoiceNumber(prefix: string = 'INV'): string {
    const date = new Date();
    const datePart = date.toISOString().split('T')[0].replace(/-/g, '');
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();

    return `${prefix}-${datePart}-${randomPart}`;
  }

  async create(): Promise<TransactionSchema> {
    const data: TransactionCreateInput = {
      invoice_number: this.generateInvoiceNumber(),
      subtotal: 0,
      total: 0,
      payment_type: 'CASH',
    };

    const res = await this.repository.create(data);
    return res;
  }

  async payment({ transaction, items }: PaymentTransactionSchema): Promise<PaymentSetrukSchema> {
    let subtotal = 0;

    const update_items: Pick<ItemSchema, 'id' | 'stock'>[] = [];
    const data: TransactionUpdateInput = {
      payment_type: transaction.payment_type,
      invoice_number: transaction.invoice_number,
      subtotal: 0,
      total: 0,
      payment_receive: transaction.payment_receive,
      chance: 0,
      status: transaction.status,

      transaction_items: {
        createMany: {
          data: items.map(item => {
            const subtotalItems = item.selling_price * item.quantity;
            subtotal += subtotalItems;
            update_items.push({ id: item.item_id, stock: item.quantity });
            return {
              item_name: item.item_name,
              selling_price: item.selling_price,
              buying_price: item.buying_price,
              quantity: item.quantity,
              subtotal,
              item_id: item.item_id,
            };
          }),
        },
      },
    };

    data.subtotal = subtotal;
    data.total = subtotal;

    data.chance = transaction.payment_receive - subtotal;

    const res = this.repository.payment(transaction.id, data, update_items);
    return res;
  }

  async list(params: ParamsTransactionSchema): Promise<ListTransactions> {
    const res = await this.repository.list(params);
    return res;
  }

  async getTransaction(id: string): Promise<TransactionWithItems> {
    const res = await this.repository.getTransaction(id);

    return res;
  }

  async listPending(): Promise<TransactionSchema[]> {
    const res = await this.repository.transactionPending();
    return res;
  }

  async report(): Promise<ListTransactionReport> {
    const res = await this.repository.report();

    const best_selling_product: ListTransactionReport['best_selling_product'] = res.items.map(item => ({
      item_id: item.item_id,
      item_name: item.item_name,
      total: item._sum.quantity ?? 0,
    }));

    const total = res.transitions.reduce(
      (acc, curr) => {
        const income = curr._sum.total ?? 0;
        acc.total_income += income;
        acc.total_transaction += curr._count.id;
        if (curr.payment_type === 'CASH') {
          acc.omzet_tunai += income;
        }
        return acc;
      },
      {
        total_income: 0,
        total_transaction: 0,
        omzet_tunai: 0,
      },
    );

    const data: ListTransactionReport = {
      total_income: total.total_income,
      total_transaction: total.total_transaction,
      omzet_tunai: total.omzet_tunai,
      best_selling_product: best_selling_product,
    };

    return data;
  }

  async reportToday(): Promise<Pick<ListTransactionReport, 'total_transaction' | 'total_income'>> {
    const res = await this.repository.reportToday();
    return {
      total_income: res._sum.total ?? 0,
      total_transaction: res._count.id,
    };
  }
}
