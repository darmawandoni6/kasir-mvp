import { useEffect } from 'react';

import { Card, CardContent } from '@components/ui/card';
import useAPI from '@hooks/useAPI';
import { number } from '@libs/number';
import { type ListTransactionReport } from '@repo/utils/schema';
import { TransactionAPI } from '@services/transaction/api';

const defaultState: Pick<ListTransactionReport, 'total_income' | 'total_transaction'> = {
  total_income: 0,
  total_transaction: 0,
};

const DataSummary = () => {
  const [state, action] = useAPI({ asyncFn: TransactionAPI.reportToday, defaultState });

  useEffect(() => {
    console.log('DataSummary');

    action.fetchData();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-3">
      <Card className="bg-primary text-white">
        <CardContent>
          <p className="text-sm opacity-90">Penjualan Hari Ini</p>
          <p className="mt-2 text-2xl font-bold">{number(state.data.total_income).toRupiah()}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <p className="text-sm opacity-90">Total Transaksi</p>
          <p className="mt-2 text-2xl font-bold">{number(state.data.total_transaction).formatRibuan()}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataSummary;
