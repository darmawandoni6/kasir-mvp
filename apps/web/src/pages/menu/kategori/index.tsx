import { Link } from 'react-router-dom';

import { Badge } from '@components/ui/badge';
import { Card, CardContent } from '@components/ui/card';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';
import CategoryProvider from '@provider/category';

const Category = () => {
  const categories = useStore(state => state.categories);
  return (
    <CategoryProvider className="gap-3">
      <div className="-mx-4 flex-1 overflow-hidden">
        <div className="h-full flex-1 space-y-3 overflow-auto px-4">
          {categories.length === 0 && (
            <Card>
              <CardContent>
                <p className="text-mid text-center">Belum ada data kategori.</p>
              </CardContent>
            </Card>
          )}
          {categories.map(item => (
            <Card key={item.id}>
              <Link to={`/menu/kategori/edit/${item.id}`}>
                <CardContent className="flex items-center">
                  <section className="flex flex-1 flex-col">
                    <p className="font-semibold capitalize">{item.name}</p>
                    <p className="text-mid text-xs">{`${item._count.items} Produk`}</p>
                  </section>
                  <Badge
                    variant="destructive"
                    className={cn('mt-2', {
                      'bg-green-50 font-bold text-green-700 dark:bg-green-950 dark:text-green-300': item.status,
                    })}
                  >
                    {item.status ? 'Aktif' : 'Tidak Aktif'}
                  </Badge>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </CategoryProvider>
  );
};

export default Category;
