import httpFetch from '@libs/http-fetch';
import type {
  ListTransactionReport,
  ListTransactions,
  ParamsTransactionSchema,
  PaymentTransactionSchema,
  SuccessPaymentSchema,
  TransactionSchema,
  TransactionWithItems,
} from '@repo/utils/schema';

export const TransactionAPI = {
  getData: async (): Promise<TransactionSchema[]> => {
    const { data } = await httpFetch.get('/transaction');
    return data.data;
  },

  create: async (): Promise<TransactionSchema> => {
    const { data } = await httpFetch.post('/transaction');
    return data.data;
  },

  payment: async (payload: PaymentTransactionSchema): Promise<SuccessPaymentSchema> => {
    const { data } = await httpFetch.post('/transaction/payment', payload);
    return data.data;
  },

  report: async (): Promise<ListTransactionReport> => {
    const { data } = await httpFetch.get('/transaction/report');
    return data.data;
  },
  reportToday: async (): Promise<Pick<ListTransactionReport, 'total_income' | 'total_transaction'>> => {
    const { data } = await httpFetch.get('/transaction/report-today');
    return data.data;
  },

  list: async (params: ParamsTransactionSchema): Promise<ListTransactions> => {
    const { data } = await httpFetch.get('/transaction/history', { params });

    return data.data;
  },

  getTrx: async (id: string): Promise<TransactionWithItems> => {
    const { data } = await httpFetch.get(`/transaction/history/${id}`);

    return data.data;
  },
};
