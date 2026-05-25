import { useEffect } from 'react';

import { Outlet } from 'react-router-dom';

import PageLoader from '@components/page-loader';
import useProduct from '@hooks/useProduct';

const ItemsWrapper = () => {
  const product = useProduct(true);

  useEffect(() => {
    product.fetchData();
  }, []);

  return (
    <PageLoader loading={product.state.isLoading} className="flex justify-center">
      <Outlet />
    </PageLoader>
  );
};

export default ItemsWrapper;
