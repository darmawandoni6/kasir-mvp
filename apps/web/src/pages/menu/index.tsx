import { ChevronRight, Settings } from 'lucide-react';
import { MdCategory, MdInventory2, MdOutlineAssessment, MdShelves } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { PATH } from '@components/layout/types';
import { Card, CardContent } from '@components/ui/card';
import { string } from '@libs/string';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';
import ProfileProvider from '@provider/profile';

const Menu = () => {
  const data = useStore(state => state.store);

  return (
    <ProfileProvider className="-mx-4 gap-4 overflow-auto px-4">
      <Card className="shrink-0">
        <CardContent className="flex flex-col items-center">
          <div className="mb-3 flex h-16 w-16 rounded-full bg-[#fff4e5]">
            <h1 className="text-primary m-auto text-2xl font-bold">{string(data.store).toAlias()}</h1>
          </div>
          <h2 className="text-dark text-lg font-semibold">{data.store}</h2>
          <p className="text-mid text-sm">{data.address}</p>
        </CardContent>
      </Card>
      <section>
        <h3 className="text-light mb-2 font-semibold uppercase">Manajemen Toko</h3>
        <div className="space-y-3">
          {[
            {
              icon: <MdInventory2 size={26} className="text-primary" />,
              name: 'Produk & Item',
              to: PATH.PRODUCT_LIST,
            },
            {
              icon: <MdCategory size={26} className="text-primary" />,
              name: 'Kategori',
              to: PATH.CATEGORY_LIST,
            },
            {
              icon: <MdShelves size={26} className="text-primary" />,
              name: 'Inventaris Stok',
              to: PATH.STOCK_INVENTORY,
            },
          ].map(item => (
            <Card key={item.to}>
              <Link to={item.to}>
                <CardContent className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f0efff]">{item.icon}</div>
                    <p className="text-base font-semibold">{item.name}</p>
                  </div>
                  <ChevronRight size={24} className="text-light" />
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </section>
      <section>
        <h3 className="text-light mb-2 font-semibold uppercase">Sistem</h3>
        <div className="space-y-3">
          {[
            {
              icon: <MdOutlineAssessment size={26} className="text-[#2e7d32]" />,
              bg: 'bg-[#e8f5e9]',
              name: 'Laporan Penjualan',
              to: PATH.SALES_REPORT,
            },
            {
              icon: <Settings size={26} className="text-[#e65100]" />,
              bg: 'bg-[#fff4e5]',
              name: 'Pengaturan Aplikasi',
              to: PATH.STORE_SETTING,
            },
          ].map(item => (
            <Card key={item.to}>
              <Link to={item.to}>
                <CardContent className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', item.bg)}>
                      {item.icon}
                    </div>
                    <p className="text-base font-semibold">{item.name}</p>
                  </div>
                  <ChevronRight size={24} className="text-light" />
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </ProfileProvider>
  );
};

export default Menu;
