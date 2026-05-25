import { useCallback, useMemo } from 'react';

import { useParams } from 'react-router-dom';

import useAPI from '@hooks/useAPI';
import { useStore } from '@libs/zustand';
import type { CategoryList } from '@repo/utils/schema';
import { CategoriesAPI } from '@services/categories/api';

const useCategories = (loadingPage: boolean = false) => {
  const { id } = useParams();

  const [state, action] = useAPI({ asyncFn: CategoriesAPI.getAll, loadingPage });

  const categories = useStore(state => state.categories);
  const setData = useStore(state => state.setData);

  const options: Options[] = useMemo(
    () => [
      { label: 'Semua', value: '' },
      ...categories
        .filter(item => item.status && item._count.items > 0)
        .map(item => ({ label: item.name, value: item.id })),
    ],
    [categories],
  );

  const row = useMemo(() => {
    return categories.find(item => item.id === id);
  }, [categories]);

  const fetchData = useCallback(async (refresh: boolean) => {
    if (!refresh) return;
    const value = await action.fetchData();
    setData({ key: 'categories', value });
  }, []);

  const onUpdate = useCallback(
    (value: CategoryList) => {
      const list: CategoryList[] = [value, ...categories.filter(item => item.id !== value.id)];
      setData({ key: 'categories', value: list });
    },
    [categories],
  );

  return { ...state, row, options, fetchData, onUpdate };
};

export default useCategories;
