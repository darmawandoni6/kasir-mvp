import { useCallback, useMemo } from 'react';

import useAPI from '@hooks/useAPI';
import { useStore } from '@libs/zustand';
import { CategoriesAPI } from '@services/categories/api';

const useCategories = () => {
  const categories = useStore(state => state.categories);
  const setData = useStore(state => state.setData);

  const [, action] = useAPI({ asyncFn: CategoriesAPI.getAll });

  const options: Options[] = useMemo(
    () => [
      { label: 'Semua', value: '' },
      ...categories
        .filter(item => item.status && item._count.items > 0)
        .map(item => ({ label: item.name, value: item.id })),
    ],
    [categories],
  );

  const fetchData = useCallback(async (refresh: boolean) => {
    if (!refresh) return;
    const value = await action.fetchData();
    setData({ key: 'categories', value });
  }, []);

  return { options, fetchData };
};

export default useCategories;
