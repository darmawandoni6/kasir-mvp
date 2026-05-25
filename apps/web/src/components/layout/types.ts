// constants/path.ts
import type { ReactNode } from 'react';

export type IconAction = 'back' | 'add' | 'close' | 'refresh';
export interface AppIcon {
  icon: ReactNode;
  type: 'back' | 'add' | 'refresh' | '';
}

export const PATH = {
  DASHBOARD: '/',
  KASIR: '/kasir',

  MENU: '/menu',

  PRODUCT_LIST: '/menu/daftar-produk',
  PRODUCT_ADD: '/menu/daftar-produk/add',
  PRODUCT_EDIT: '/menu/daftar-produk/edit/:id',

  CATEGORY_LIST: '/menu/kategori',
  CATEGORY_ADD: '/menu/kategori/add',
  CATEGORY_EDIT: '/menu/kategori/edit/:id',

  SALES_REPORT: '/menu/laporan-penjualan',

  STOCK_INVENTORY: '/menu/inventaris-stok',
  STOCK_ADJUSTMENT: '/menu/inventaris-stok/:id',

  STORE_SETTING: '/menu/pengaturan-toko',

  HISTORY: '/history',
  HISTORY_DETAIL: '/history/:id',
} as const;

export type PathKey = keyof typeof PATH;
export type PathValue = (typeof PATH)[PathKey];

export interface MenuItem {
  path: PathValue;
  label: string;

  iconLeft?: AppIcon;
  iconRight?: AppIcon;
}
