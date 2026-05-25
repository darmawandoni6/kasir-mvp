import { useEffect, useMemo } from 'react';

import useAPI from '@hooks/useAPI';
import { useStore } from '@libs/zustand';
import { TransactionAPI } from '@services/transaction/api';

const usePOS = () => {
  const [, order] = useAPI({ asyncFn: TransactionAPI.getData });
  const [, create] = useAPI({ asyncFn: TransactionAPI.create });

  const transaction = useStore(state => state.transaction);
  const items = useStore(state => state.items);
  const setCheckout = useStore(state => state.setCheckout);
  const initOrder = useStore(state => state.initOrder);

  const list = useMemo(() => items.filter(item => item.status && item.stock > 0), [items]);
  const listCheckout = useMemo(
    () => list.filter(item => transaction.checkout.has(item.id)),
    [list, transaction.checkout],
  );

  useEffect(() => {
    if (transaction.order) return;

    order.fetchData().then(res => {
      if (res.length > 0) initOrder(res[0]);
      else create.fetchData().then(res => initOrder(res));
    });
  }, [transaction.order]);

  const onCheckout = (itemId: string, quantity: number) => {
    setCheckout(itemId, quantity);
  };

  return { list, listCheckout, onCheckout };
};

export default usePOS;
