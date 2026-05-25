import { useCallback, useState } from 'react';

import useAPI from '@hooks/useAPI';
import type { ListTransactions, ParamsTransactionSchema } from '@repo/utils/schema';
import { TransactionAPI } from '@services/transaction/api';

const defaultState: ListTransactions = {
  list: [],
  next_cursor: null,
};

const useList = () => {
  const [firstLoad, setFirstLoad] = useState(true);
  const [data, setData] = useState<ListTransactions>(defaultState);

  const [state, action] = useAPI({ asyncFn: TransactionAPI.list, defaultState, loadingPage: true });

  const fetchData = useCallback(
    async (params: Partial<ParamsTransactionSchema> = {}) => {
      params.limit = 10;

      const isSearch = !!params.search;
      if (isSearch) {
        setData(defaultState);
      }
      const res = await action.fetchData({
        limit: params.limit,
        cursor: params.cursor,
        search: params.search,
      });

      setFirstLoad(false);
      setData(prev => ({
        next_cursor: res.next_cursor,
        list: isSearch ? res.list : [...prev.list, ...res.list],
      }));
    },
    [action],
  );

  return { data, firstLoad, isLoading: state.isLoading, fetchData };
};

export default useList;
