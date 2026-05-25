import { type ComponentProps, type FC, useEffect } from 'react';

import PageLoader from '@components/page-loader';
import useCategories from '@hooks/useCategories';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';

const CategoryProvider: FC<ComponentProps<'div'>> = ({ className, ...props }) => {
  const data = useStore(state => state.categories);

  const isRefresh = data.length === 0;
  const store = useCategories(isRefresh);

  useEffect(() => {
    store.fetchData(isRefresh);
  }, [isRefresh]);

  return <PageLoader loading={store.isLoading} className={cn('flex flex-col', className)} {...props} />;
};

export default CategoryProvider;
