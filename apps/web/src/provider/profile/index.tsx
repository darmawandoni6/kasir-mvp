import { type ComponentProps, type FC, useEffect } from 'react';

import PageLoader from '@components/page-loader';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';

import useProfile from './useProfile';

const ProfileProvider: FC<ComponentProps<'div'>> = ({ className, ...props }) => {
  const data = useStore(state => state.store);

  const isRefresh = !data.email;
  const store = useProfile(isRefresh);

  useEffect(() => {
    store.fetchData(isRefresh);
  }, [isRefresh]);

  return <PageLoader loading={store.isLoading} className={cn('flex flex-col', className)} {...props} />;
};

export default ProfileProvider;
