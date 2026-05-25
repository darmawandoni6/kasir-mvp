import { useCallback, useMemo } from 'react';

import { useParams } from 'react-router-dom';

import useAPI from '@hooks/useAPI';
import { useStore } from '@libs/zustand';
import type { ItemsList } from '@repo/utils/schema';
import { ProductAPI } from '@services/product/api';

const useItems = (loadingPage: boolean = false) => {
  const { id } = useParams();

  const items = useStore(state => state.items);
  const setData = useStore(state => state.setData);

  const [state, action] = useAPI({ asyncFn: ProductAPI.getAll, defaultState: [], loadingPage });

  const row = useMemo(() => {
    return items.find(item => item.id === id);
  }, [items]);

  const fetchData = useCallback(async (isRefresh: boolean = false) => {
    if (!isRefresh) return;

    const value = await action.fetchData();
    setData({ key: 'items', value });
  }, []);

  const onUpdate = useCallback(
    (value: ItemsList) => {
      const newItems: ItemsList[] = [value, ...items.filter(items => items.id !== value.id)];
      setData({ key: 'items', value: newItems });
    },
    [items],
  );

  const onSearch = useCallback(
    (q: string) => {
      return state.data.filter(item => {
        const match = q ? q.trim().toLowerCase() : '';
        return item.name.includes(match);
      });
    },
    [state.data],
  );

  return {
    ...state,
    row,
    onUpdate,
    fetchData,
    onSearch,
  };
};

export default useItems;
