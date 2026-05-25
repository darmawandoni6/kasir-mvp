import { useEffect } from 'react';

import { Outlet } from 'react-router-dom';

import PageLoader from '@components/page-loader';
import useItems from '@provider/items/useItems';

import Footer from './components/footer';
import Header from './components/header';
import usePage from './hooks/usePage';

const MainWrapper = () => {
  const { page, activePage } = usePage();

  const item = useItems(true);

  useEffect(() => {
    item.fetchData(true);
  }, []);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f8f9fa]">
      <Header page={page} />
      <PageLoader loading={item.isLoading} className="relative flex min-h-0 px-4 py-2">
        <Outlet />
      </PageLoader>
      <Footer activePage={activePage} />
    </div>
  );
};

export default MainWrapper;
