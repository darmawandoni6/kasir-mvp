import { useEffect, useMemo } from 'react';

import { IoWarningOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';

import { Card, CardContent } from '@components/ui/card';
import { useStore } from '@libs/zustand';

const StockAlert = () => {
  const data = useStore(state => state.items);

  const alert = useMemo(() => {
    return data.filter(item => item.status && item.stock <= item.minimum_stock);
  }, [data]);

  useEffect(() => {
    console.log('StockAlert');
  });
  return (
    <div className="space-y-2">
      <section className="flex items-center justify-between">
        <h3 className="text-base font-bold">Peringatan Stok</h3>
        <Link to="/menu/inventaris-stok" className="text-primary text-xs font-bold">
          Lihat Semua
        </Link>
      </section>

      <section className="space-y-3">
        {alert.length === 0 && (
          <Card>
            <CardContent>
              <div className="flex items-center justify-center space-x-2">
                <IoWarningOutline size={18} />
                <h3 className="text-base font-bold">Tidak ada peringatan stok</h3>
              </div>
            </CardContent>
          </Card>
        )}
        {alert.map(item => (
          <Link
            to={`/menu/inventaris-stok/${item.id}`}
            className="bg-background flex items-center gap-3 rounded-xl border px-4 py-3"
            key={item.id}
          >
            <div className="flex h-7 w-7 rounded-lg bg-[#ffebee]">
              <IoWarningOutline size={18} className="text-destructive m-auto" />
            </div>
            <div>
              <p className="text-sm font-semibold capitalize">{item.name}</p>
              <p className="text-dark text-xs">
                Sisa stok: <b className="text-destructive">{item.stock}</b>
              </p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
};

export default StockAlert;
