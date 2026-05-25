import { useCallback, useMemo } from 'react';

import { MdAdd, MdArrowBack, MdClose, MdRefresh } from 'react-icons/md';
import { matchPath, useLocation, useParams } from 'react-router-dom';

import type { AppIcon, IconAction, MenuItem } from '../types';

const icon: Record<IconAction, AppIcon> = {
  refresh: {
    icon: <MdRefresh size={26} />,
    type: 'refresh',
  },
  back: {
    icon: <MdArrowBack size={26} />,
    type: 'back',
  },
  add: {
    icon: <MdAdd size={26} />,
    type: 'add',
  },
  close: {
    icon: <MdClose size={26} />,
    type: '',
  },
} satisfies Record<IconAction, AppIcon>;

const list: MenuItem[] = [
  { path: '/', label: 'Dashboard', iconRight: icon.refresh },
  { path: '/kasir', label: 'Kasir', iconRight: icon.refresh },
  { path: '/menu', label: 'Menu Utama', iconRight: icon.refresh },
  { path: '/menu/daftar-produk', label: 'Daftar Produk', iconRight: icon.add, iconLeft: icon.back },
  { path: '/menu/daftar-produk/add', label: 'Tambah Produk', iconLeft: icon.back },
  { path: '/menu/daftar-produk/edit/:id', label: 'Edit Produk', iconLeft: icon.back },
  { path: '/menu/kategori', label: 'Kategori', iconRight: icon.add, iconLeft: icon.back },
  { path: '/menu/kategori/add', label: 'Kategori Baru', iconLeft: icon.back },
  { path: '/menu/kategori/edit/:id', label: 'Edit Kategori', iconLeft: icon.back },
  { path: '/menu/laporan-penjualan', label: 'Laporan Penjualan', iconLeft: icon.back, iconRight: icon.refresh },
  { path: '/menu/inventaris-stok', label: 'Inventaris Stok', iconLeft: icon.back, iconRight: icon.refresh },
  { path: '/menu/inventaris-stok/:id', label: 'Penyesuaian Stok', iconLeft: icon.back },
  { path: '/menu/pengaturan-toko', label: 'Pengaturan Toko', iconLeft: icon.back },
  { path: '/history', label: 'Riwayat', iconRight: icon.refresh },
  { path: '/history/:id', label: ':id', iconLeft: icon.back },
];

const usePage = () => {
  const location = useLocation();
  const { id } = useParams();

  const pageActive: MenuItem = useMemo(() => {
    const res: MenuItem = { path: '/', label: 'Dashboard', iconRight: icon.refresh };

    const find = list.find(item => matchPath({ path: item.path, end: true }, location.pathname));

    if (!find) {
      return res;
    }

    if (id && find.label.includes(':id')) {
      find.label = id;
    }
    return find;
  }, [id, location.pathname]);

  const activePage = useCallback(
    (path: string) => {
      return !!matchPath({ path, end: path === '/' }, location.pathname);
    },
    [location.pathname],
  );

  return { page: pageActive, activePage };
};
export default usePage;
