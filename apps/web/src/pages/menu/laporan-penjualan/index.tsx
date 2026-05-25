import { useEffect } from 'react';

import PageLoader from '@components/page-loader';
import { Badge } from '@components/ui/badge';
import { Card, CardContent } from '@components/ui/card';
import useAPI from '@hooks/useAPI';
import { number } from '@libs/number';
import type { ListTransactionReport } from '@repo/utils/schema';
import { TransactionAPI } from '@services/transaction/api';

const defaultState: ListTransactionReport = {
  total_income: 0,
  total_transaction: 0,
  omzet_tunai: 0,
  best_selling_product: [],
};

const SalesReport = () => {
  const [state, action] = useAPI({ asyncFn: TransactionAPI.report, defaultState, loadingPage: true });

  useEffect(() => {
    action.fetchData();
  }, []);

  return (
    <PageLoader loading={state.isLoading} className="-mx-4 flex h-full flex-1 flex-col space-y-4 overflow-auto px-4">
      <div className="grid grid-cols-2 gap-2">
        <Card>
          <CardContent className="text-center">
            <p className="text-mid mb-1 text-xs">Total Pendapatan</p>
            <p className="text-primary text-base font-bold">{number(state.data.total_income).toRupiah()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <p className="text-mid mb-1 text-xs">Total Transaksi</p>
            <p className="text-dark text-base font-bold">{number(state.data.total_transaction).formatRibuan()}</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardContent className="flex items-center justify-between">
          <p className="text-mid text-xs">Omzet Tunai</p>
          <p className="text-mid text-base font-bold">{number(state.data.omzet_tunai).toRupiah()}</p>
        </CardContent>
      </Card>
      <section>
        <h3 className="mb-3 text-sm font-semibold">Produk Paling Laku</h3>
        <div className="space-y-3">
          {state.data.best_selling_product.length === 0 && (
            <Card>
              <CardContent>
                <p className="text-mid text-center">Belum ada data penjualan item.</p>
              </CardContent>
            </Card>
          )}
          {state.data.best_selling_product.map(item => (
            <Card key={item.item_id}>
              <CardContent className="flex items-center justify-between">
                <p className="text-sm font-semibold capitalize">{item.item_name}</p>
                <Badge variant="secondary">{`${number(item.total).formatRibuan()} terjual`}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </PageLoader>
  );
};

export default SalesReport;
