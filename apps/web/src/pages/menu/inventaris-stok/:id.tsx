import { useEffect } from 'react';

import { type SubmitHandler, useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Card, CardContent } from '@components/ui/card';
import useAPI from '@hooks/useAPI';
import useProduct from '@hooks/useProduct';
import { number } from '@libs/number';
import { string } from '@libs/string';
import type { InventoryStockCreateSchema } from '@repo/utils/schema';
import { InventarisAPI } from '@services/inventaris/api';

import Form from './components/form';
import { defaultValues } from './constants';
import type { ItemAdjustmentForm } from './types';

const StockAdjustment = () => {
  const navigate = useNavigate();

  const [state, action] = useAPI({ asyncFn: InventarisAPI.create });
  const product = useProduct();

  const form = useForm<ItemAdjustmentForm>({
    defaultValues,
  });
  const watch = useWatch({ control: form.control });

  useEffect(() => {
    const row = product.detail;

    if (!row) {
      navigate(-1);
      return;
    }

    form.reset({
      item_id: row.id,
      name: row.name,
      minimum_stock: number(row.minimum_stock).formatRibuan(),
      stock: number(row.stock).formatRibuan(),
    });
  }, [product.detail]);

  const onSubmit: SubmitHandler<ItemAdjustmentForm> = async data => {
    try {
      const payload: InventoryStockCreateSchema = {
        type: data.type,
        quantity: string(data.quantity).toNumber(),
        item_id: data.item_id,
        note: data.note,
      };

      const res = await action.fetchData(payload);
      action.toastMessage('Success update items');
      product.onUpdate(res);
      navigate(-1);
    } catch (error) {
      action.toastMessage((error as Error).message, 'error');
    }
  };

  return (
    <div className="-mx-4 flex h-full flex-1 flex-col gap-4 overflow-auto px-4">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="shrink-0">
          <CardContent className="flex flex-col items-center">
            <h2 className="text-dark text-lg font-semibold capitalize">{watch.name}</h2>
            <p className="text-mid text-sm">{`Stok min: ${watch.minimum_stock}`}</p>

            <div className="mt-3 text-center">
              <h1 className="text-primary m-auto text-4xl font-bold">{watch.stock}</h1>
              <p className="text-mid text-xs">Stok Saat Ini</p>
            </div>
          </CardContent>
        </Card>
        <Form control={form.control} isLoading={state.isLoading} />
      </form>
    </div>
  );
};

export default StockAdjustment;
