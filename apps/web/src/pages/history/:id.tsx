import { useEffect } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

import PageLoader from '@components/page-loader';
import { Card, CardContent, CardFooter } from '@components/ui/card';
import useAPI from '@hooks/useAPI';
import { formatDateTimeID } from '@libs/date';
import { number } from '@libs/number';
import { useStore } from '@libs/zustand';
import type { TransactionWithItems } from '@repo/utils/schema';
import { TransactionAPI } from '@services/transaction/api';

const defaultState: TransactionWithItems = {
  id: '',
  invoice_number: '',
  subtotal: 0,
  total: 0,
  payment_receive: 0,
  chance: 0,
  payment_type: 'CASH',
  payment_proof: '',
  status: 'PENDING',
  created_at: '',
  updated_at: '',
  transaction_items: [],
};

const DetailHistory = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [state, action] = useAPI({ asyncFn: TransactionAPI.getTrx, defaultState });

  const store = useStore(state => state.store);

  useEffect(() => {
    if (!location.state) return;

    action.fetchData(location.state).catch(err => {
      action.toastMessage((err as Error).message, 'error');
      navigate(-1);
    });
  }, []);

  return (
    <PageLoader loading={state.isLoading} className="flex justify-center">
      <Card className="h-fit flex-1">
        <CardContent>
          <h3 className="mb-2 text-center text-lg font-bold">{store.store}</h3>
          <section className="text-mid mb-4 text-center text-xs">
            <p>{formatDateTimeID(state.data.updated_at as string)}</p>
            <p>{`Metode: ${state.data.payment_type}`}</p>
          </section>
          <div className="space-y-2 [&>section:last-child]:border-none">
            {state.data.transaction_items.map(item => (
              <section className="flex justify-between border-b pb-2" key={item.id}>
                <p className="text-sm font-medium capitalize">{item.item_name}</p>
                <div className="flex flex-col items-end">
                  <span className="text-mid text-sm">{`${item.quantity} x ${number(item.selling_price).toRupiah()}`}</span>
                  <span className="text-sm font-semibold">{number(item.selling_price * item.quantity).toRupiah()}</span>
                </div>
              </section>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-dashed text-base font-bold">
          <p>TOTAL</p>
          <p className="text-primary">{number(state.data.total).toRupiah()}</p>
        </CardFooter>
      </Card>
    </PageLoader>
  );
};

export default DetailHistory;
