import { useCallback } from 'react';

import useAPI from '@hooks/useAPI';
import { string } from '@libs/string';
import useItems from '@provider/items/useItems';
import type { ItemCreateSchema } from '@repo/utils/schema';
import { ProductAPI } from '@services/product/api';

import Form from './components/form';
import type { ItemForm } from './types';

const AddProduct = () => {
  const [, action] = useAPI({ asyncFn: ProductAPI.create });

  const items = useItems();

  const onSubmit = useCallback(async (data: ItemForm) => {
    try {
      const payload: ItemCreateSchema = {
        name: data.name,
        selling_price: string(data.selling_price).toNumber(),
        buying_price: string(data.buying_price).toNumber(),
        stock: string(data.stock).toNumber(),
        minimum_stock: string(data.minimum_stock).toNumber(),
        status: data.status,
        category_id: data.category,
      };

      const res = await action.fetchData(payload);

      items.onUpdate(res);
      action.toastMessage('success create items');
    } catch (error) {
      action.toastMessage((error as Error).message, 'error');
    }
  }, []);

  return (
    <div className="flex-1">
      <Form onSubmit={onSubmit} />
    </div>
  );
};

export default AddProduct;
