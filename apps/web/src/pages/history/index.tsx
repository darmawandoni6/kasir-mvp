import { type KeyboardEvent, useEffect } from 'react';

import { Link } from 'react-router-dom';

import { initPath } from '@components/layout/utils/class-path';
import PageLoader from '@components/page-loader';
import Loader from '@components/page-loader/loader';
import { Badge } from '@components/ui/badge';
import { Button } from '@components/ui/button';
import { Card, CardContent } from '@components/ui/card';
import Search from '@components/ui/search';
import { formatDateTimeID } from '@libs/date';
import { number } from '@libs/number';

import useList from './hooks/useList';

const History = () => {
  const { data, fetchData, firstLoad, isLoading } = useList();

  useEffect(() => {
    fetchData();
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    fetchData({ search: e.currentTarget.value.trim() });
  };

  return (
    <PageLoader loading={firstLoad} className="-mx-4 flex h-full flex-1 flex-col space-y-4 overflow-auto px-4 pt-1">
      <Search placeholder="Cari ID Transaksi..." onKeyDown={handleKeyDown} />
      <section className="space-y-4">
        {data.list.length === 0 && !isLoading && (
          <Card>
            <CardContent>
              <p className="text-mid text-center">Belum ada data transaksi.</p>
            </CardContent>
          </Card>
        )}
        {data.list.map((item, i) => (
          <Card key={i}>
            <Link to={initPath('HISTORY_DETAIL', item.invoice_number).pathById} state={item.id}>
              <CardContent className="flex items-center justify-between gap-2">
                <section className="flex-1">
                  <p className="text-primary text-xs font-bold">{item.invoice_number}</p>
                  <p className="text-dark text-sm font-bold">{formatDateTimeID(new Date(item.updated_at ?? ''))}</p>
                  <p className="text-mid text-xs">
                    {item.transaction_items.reduce((acc, curr) => (acc += curr.quantity), 0)}
                  </p>
                </section>
                <section className="flex flex-col items-end">
                  <p className="text-base font-bold">{number(item.total).toRupiah()}</p>
                  <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                    {item.payment_type}
                  </Badge>
                </section>
              </CardContent>
            </Link>
          </Card>
        ))}
        {isLoading && <Loader />}
        {data.next_cursor && (
          <Button
            variant="outline"
            className="w-full"
            loading={isLoading}
            onClick={() => fetchData({ cursor: data.next_cursor ?? undefined, search: '' })}
          >
            Load More
          </Button>
        )}
      </section>
    </PageLoader>
  );
};

export default History;
