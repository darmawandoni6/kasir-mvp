import type { ChangeEvent } from 'react';

import { Edit } from 'lucide-react';
import { MdOutlineWarningAmber } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { initPath } from '@components/layout/utils/class-path';
import { Card, CardContent } from '@components/ui/card';
import Search from '@components/ui/search';
import { number } from '@libs/number';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';
import useItems from '@provider/items/useItems';

const StockInventory = () => {
  const data = useStore(state => state.items);

  const item = useItems();

  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    item.onSearch(e.target.value);
  };

  return (
    <div className="flex h-full flex-1 flex-col gap-3">
      <Search placeholder="Cari nama produk..." onChange={onSearch} />
      <div className="-mx-4 flex-1 overflow-hidden">
        <div className="h-full flex-1 space-y-3 overflow-auto px-4">
          {data.map(item => {
            const alert = item.stock <= item.minimum_stock;
            const path = initPath('STOCK_ADJUSTMENT', item.id).pathById;
            return (
              <Card key={item.id}>
                <Link to={path}>
                  <CardContent className="flex items-center">
                    <section className="flex flex-1 flex-col">
                      <p className="font-semibold capitalize">{item.name}</p>
                      <p className="text-mid text-xs">{`Min. stok: ${item.minimum_stock}`}</p>
                    </section>
                    <section className="flex items-center gap-3">
                      {alert && <MdOutlineWarningAmber size={16} className="text-destructive" />}
                      <span
                        className={cn('text-lg font-bold', {
                          'text-destructive': alert,
                        })}
                      >
                        {number(item.stock).formatRibuan()}
                      </span>
                      <Edit size={24} className="text-light" />
                    </section>
                  </CardContent>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StockInventory;
