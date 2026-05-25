import { type ReactNode, Suspense, lazy } from 'react';

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { PATH } from '@components/layout/types';
import PageLoader from '@components/page-loader';
import Login from '@pages/login';

const MainWrapper = lazy(() => import('@components/layout/main-wrapper'));

const Dashboard = lazy(() => import('@pages/dashboard'));
const History = lazy(() => import('@pages/history'));
const DetailHistory = lazy(() => import('@pages/history/:id'));
const Kasir = lazy(() => import('@pages/kasir'));
const Menu = lazy(() => import('@pages/menu'));
const Product = lazy(() => import('@pages/menu/daftar-produk'));
const AddProduct = lazy(() => import('@pages/menu/daftar-produk/add'));
const EditProduct = lazy(() => import('@pages/menu/daftar-produk/edit'));
const StockInventory = lazy(() => import('@pages/menu/inventaris-stok'));
const StockAdjustment = lazy(() => import('@pages/menu/inventaris-stok/:id'));
const Category = lazy(() => import('@pages/menu/kategori'));
const CategoryAdd = lazy(() => import('@pages/menu/kategori/add'));
const CategoryEdit = lazy(() => import('@pages/menu/kategori/edit'));
const SalesReport = lazy(() => import('@pages/menu/laporan-penjualan'));
const StoreSettings = lazy(() => import('@pages/menu/pengaturan-toko/pengaturan-toko'));

const App = () => {
  const withSuspense = (Component: ReactNode) => (
    <Suspense fallback={<PageLoader loading className="flex justify-center" />}>{Component}</Suspense>
  );
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <Suspense fallback={<PageLoader loading className="flex h-screen flex-col overflow-hidden bg-[#f8f9fa]" />}>
              <MainWrapper />
            </Suspense>
          }
        >
          <Route path="/" element={withSuspense(<Dashboard />)} />
          <Route path={PATH.KASIR} element={withSuspense(<Kasir />)} />

          <Route path={PATH.HISTORY} element={withSuspense(<History />)} />
          <Route path={PATH.HISTORY_DETAIL} element={withSuspense(<DetailHistory />)} />

          <Route path={PATH.MENU} element={withSuspense(<Menu />)} />
          <Route path={PATH.PRODUCT_LIST} element={withSuspense(<Product />)} />
          <Route path={PATH.PRODUCT_ADD} element={withSuspense(<AddProduct />)} />
          <Route path={PATH.PRODUCT_EDIT} element={withSuspense(<EditProduct />)} />
          <Route path={PATH.STOCK_INVENTORY} element={withSuspense(<StockInventory />)} />
          <Route path={PATH.STOCK_ADJUSTMENT} element={withSuspense(<StockAdjustment />)} />
          <Route path={PATH.SALES_REPORT} element={withSuspense(<SalesReport />)} />
          <Route path={PATH.CATEGORY_LIST} element={withSuspense(<Category />)} />
          <Route path={PATH.CATEGORY_EDIT} element={withSuspense(<CategoryEdit />)} />
          <Route path={PATH.CATEGORY_ADD} element={withSuspense(<CategoryAdd />)} />
          <Route path={PATH.STORE_SETTING} element={withSuspense(<StoreSettings />)} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
