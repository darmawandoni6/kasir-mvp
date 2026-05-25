import { Link } from 'react-router-dom';

import { Badge } from '@components/ui/badge';
import { Card, CardContent } from '@components/ui/card';
import Search from '@components/ui/search';
import { number } from '@libs/number';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';

const Product = () => {
  const data = useStore(state => state.items);

  return (
    <div className="flex h-full flex-1 flex-col gap-3">
      <Search placeholder="Cari nama produk..." />
      <div className="-mx-4 flex-1 overflow-hidden">
        <div className="h-full flex-1 space-y-3 overflow-auto px-4">
          {data.length === 0 && (
            <Card>
              <CardContent>
                <p className="text-mid text-center">Belum ada data.</p>
              </CardContent>
            </Card>
          )}
          {data.map(item => (
            <Card key={item.id}>
              <Link to={`/menu/daftar-produk/edit/${item.id}`}>
                <CardContent className="flex items-center">
                  <section className="flex flex-1 flex-col">
                    <p className="font-semibold capitalize">{item.name}</p>
                    <p className="text-mid text-xs capitalize">{`Kat: ${item.categories.name}`}</p>
                    <Badge
                      variant={item.status ? 'default' : 'destructive'}
                      className={cn('mt-2', {
                        'bg-green-50 font-bold text-green-700 dark:bg-green-950 dark:text-green-300': item.status,
                      })}
                    >
                      {item.status ? 'Aktif' : 'Tidak Aktif'}
                    </Badge>
                  </section>
                  <section>
                    <span className="text-primary font-bold">{number(item.selling_price).toRupiah()}</span>
                  </section>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
