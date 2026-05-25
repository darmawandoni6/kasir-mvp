import type { FC, ReactNode } from 'react';

import { Badge } from '@components/ui/badge';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardTitle } from '@components/ui/card';
import { number } from '@libs/number';
import { string } from '@libs/string';
import type { ItemsList } from '@repo/utils/schema';

interface Props {
  data: ItemsList[];
  footer: (item: ItemsList) => ReactNode;
}

const ProductItems: FC<Props> = ({ data, footer }) => {
  return (
    <div className="flex-1 overflow-auto px-4 pb-4">
      <div className="grid w-full grid-cols-2 gap-3">
        {data.length === 0 && (
          <Card className="col-span-2">
            <CardContent>
              <p className="text-mid text-center">Belum ada data items.</p>
            </CardContent>
          </Card>
        )}
        {data.map((item, i) => (
          <Card className="relative mx-auto w-full max-w-sm pt-0" key={i}>
            <div className="flex aspect-video bg-[#f0efff]">
              <span className="text-primary m-auto text-3xl font-bold">{string(item.name).toAlias()}</span>
            </div>
            <CardDescription className="px-4">
              <CardAction className="absolute top-2 right-2">
                <Badge variant={item.stock <= item.minimum_stock ? 'destructive' : 'secondary'}>
                  {number(item.stock).formatRibuan()}
                </Badge>
              </CardAction>

              <CardTitle className="truncate capitalize">{item.name}</CardTitle>
              <CardDescription className="text-xs capitalize">{item.categories.name}</CardDescription>
              <CardDescription className="text-mid text-sm font-bold">
                {number(item.selling_price).toRupiah()}
              </CardDescription>
            </CardDescription>
            <CardFooter>{footer(item)}</CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProductItems;
