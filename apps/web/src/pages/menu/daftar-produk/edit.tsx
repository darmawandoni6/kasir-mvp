import { useCallback } from 'react';

import useAPI from '@hooks/useAPI';
import useProduct from '@hooks/useProduct';
import { string } from '@libs/string';
import type { ItemUpdateSchema } from '@repo/utils/schema';
import { ProductAPI } from '@services/product/api';

import Form from './components/form';
import type { ItemForm } from './types';

const EditProduct = () => {
  const [, action] = useAPI({ asyncFn: ProductAPI.update });

  const product = useProduct();

  const onSubmit = useCallback(async (data: ItemForm) => {
    try {
      const payload: ItemUpdateSchema = {
        id: data.id!,
        name: data.name,
        selling_price: string(data.selling_price).toNumber(),
        buying_price: string(data.buying_price).toNumber(),
        minimum_stock: string(data.minimum_stock).toNumber(),
        status: data.status,
        category_id: data.category,
      };

      const res = await action.fetchData(payload);

      product.onUpdate(res);
      action.toastMessage('success update items');
    } catch (error) {
      action.toastMessage((error as Error).message, 'error');
    }
  }, []);

  return (
    <div className="flex-1">
      <Form row={product.detail} onSubmit={onSubmit} />
    </div>
  );
};

export default EditProduct;
