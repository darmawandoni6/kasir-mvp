import createHttpError from 'http-errors';

import { TransactionStatus } from '@repo/database/enum';
import type { TransactionCreateInput, TransactionUpdateInput } from '@repo/database/model';
import { prisma } from '@repo/database/prisma';
import type {
  ItemSchema,
  ListTransactions,
  ParamsTransactionSchema,
  SuccessPaymentSchema,
  TransactionAggregate,
  TransactionReport,
  TransactionSchema,
  TransactionWithItems,
} from '@repo/utils/schema';

export class Repository {
  private static instance: Repository;
  private Transaction = prisma.transaction;
  private TransactionItem = prisma.transactionItem;

  private constructor() {}

  static getInstance(): Repository {
    if (!this.instance) {
      this.instance = new Repository();
    }
    return this.instance;
  }

  async create(data: TransactionCreateInput): Promise<TransactionSchema> {
    const res = await this.Transaction.create({ data });
    return res;
  }

  async payment(
    id: string,
    transaction: TransactionUpdateInput,
    items: Pick<ItemSchema, 'id' | 'stock'>[],
  ): Promise<SuccessPaymentSchema> {
    const res = await prisma.$transaction(async trx => {
      transaction.status = 'SUCCESS';
      const updateTransaction = trx.transaction.update({
        where: { id },
        data: transaction,
        include: {
          transaction_items: {
            select: {
              item_id: true,
              item_name: true,
              quantity: true,
              selling_price: true,
            },
          },
        },
      });

      const update = items.map(item =>
        trx.items.update({
          where: {
            id: item.id,
          },
          data: {
            stock: {
              decrement: item.stock,
            },
          },
        }),
      );
      const [res] = await Promise.all([updateTransaction, ...update]);
      return res;
    });

    return res;
  }

  async list({ cursor, limit, search }: ParamsTransactionSchema): Promise<ListTransactions> {
    const res = await this.Transaction.findMany({
      where: {
        status: 'SUCCESS',
        invoice_number: {
          contains: search ?? '',
        },
      },
      take: limit,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
      include: {
        transaction_items: true,
      },
      orderBy: {
        updated_at: 'desc',
      },
    });

    const next_cursor = res.length === limit ? res[res.length - 1].id : null;

    return {
      list: res,
      next_cursor,
    };
  }
  async getTransaction(id: string): Promise<TransactionWithItems> {
    const res = await this.Transaction.findUnique({
      where: { id, status: 'SUCCESS' },
      include: { transaction_items: true },
    });
    if (!res) throw createHttpError.NotFound(`trx:${id} is not found`);

    return res;
  }

  async report(): Promise<TransactionReport> {
    const transaction = this.Transaction.groupBy({
      by: ['payment_type'],
      where: {
        status: 'SUCCESS',
      },
      _sum: {
        total: true,
      },

      _count: {
        id: true,
      },
    });

    const items = this.TransactionItem.groupBy({
      by: ['item_id', 'item_name'],
      _sum: {
        quantity: true,
      },
      having: {
        quantity: {
          _sum: {
            gt: 5,
          },
        },
      },
      orderBy: {
        _sum: {
          quantity: 'desc',
        },
      },
    });

    const [t, i] = await Promise.all([transaction, items]);
    return { transitions: t, items: i };
  }

  async reportToday(): Promise<Omit<TransactionAggregate, 'payment_type'>> {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const transaction = await this.Transaction.aggregate({
      where: {
        status: 'SUCCESS',
        updated_at: {
          gte: start,
          lte: end,
        },
      },
      _sum: {
        total: true,
      },
      _count: {
        id: true,
      },
    });
    return transaction;
  }

  async transactionPending(): Promise<TransactionSchema[]> {
    const res = await this.Transaction.findMany({ where: { status: TransactionStatus.PENDING } });
    return res;
  }
}
