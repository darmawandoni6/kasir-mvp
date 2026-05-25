import { type SubmitHandler, useForm } from 'react-hook-form';

import useAPI from '@hooks/useAPI';
import useCategories from '@hooks/useCategories';
import CategoryProvider from '@provider/category';
import type { CategoryCreateSchema } from '@repo/utils/schema';
import { CategoriesAPI } from '@services/categories/api';

import Form from './components/form';
import type { CategoryForm } from './types';

const CategoryAdd = () => {
  const [, action] = useAPI({ asyncFn: CategoriesAPI.create });

  const form = useForm<CategoryForm>({
    defaultValues: {
      name: '',
      status: true,
    },
  });

  const category = useCategories();

  const onSubmit: SubmitHandler<CategoryForm> = async data => {
    try {
      const payload: CategoryCreateSchema = {
        name: data.name,
        status: data.status,
      };
      const res = await action.fetchData(payload);
      action.toastMessage('Success create');
      category.onUpdate(res);
    } catch (error) {
      action.toastMessage((error as Error).message, 'error');
    }
  };

  return (
    <CategoryProvider>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Form control={form.control} isLoading={false} />
      </form>
    </CategoryProvider>
  );
};

export default CategoryAdd;
